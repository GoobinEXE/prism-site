import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { inflateRawSync } from "node:zlib";

const readZipEntry = (zip, wanted) => {
  const from = Math.max(0, zip.length - 65557);
  let eocd = -1;
  for (let i = zip.length - 22; i >= from; i--) {
    if (zip.readUInt32LE(i) === 0x06054b50) {
      eocd = i;
      break;
    }
  }
  if (eocd < 0) throw new Error("ZIP sem diretório central.");
  const count = zip.readUInt16LE(eocd + 10);
  let p = zip.readUInt32LE(eocd + 16);
  for (let n = 0; n < count; n++) {
    if (zip.readUInt32LE(p) !== 0x02014b50) throw new Error("diretório central corrompido.");
    const method = zip.readUInt16LE(p + 10);
    const compSize = zip.readUInt32LE(p + 20);
    const nameLen = zip.readUInt16LE(p + 28);
    const extraLen = zip.readUInt16LE(p + 30);
    const commentLen = zip.readUInt16LE(p + 32);
    const local = zip.readUInt32LE(p + 42);
    const name = zip.toString("utf8", p + 46, p + 46 + nameLen);
    if (name === wanted) {
      const start = local + 30 + zip.readUInt16LE(local + 26) + zip.readUInt16LE(local + 28);
      const data = zip.subarray(start, start + compSize);
      if (method === 0) return data;
      if (method === 8) return inflateRawSync(data);
      throw new Error(`compressão ${method} não suportada em ${wanted}.`);
    }
    p += 46 + nameLen + extraLen + commentLen;
  }
  throw new Error(`${wanted} não encontrado no APK.`);
};

const readStringPool = (buf, at) => {
  const headerSize = buf.readUInt16LE(at + 2);
  const count = buf.readUInt32LE(at + 8);
  const utf8 = (buf.readUInt32LE(at + 16) & 0x100) !== 0;
  const stringsStart = at + buf.readUInt32LE(at + 20);
  const strings = [];
  for (let i = 0; i < count; i++) {
    let p = stringsStart + buf.readUInt32LE(at + headerSize + i * 4);
    if (utf8) {
      p += buf[p] & 0x80 ? 2 : 1;
      let len = buf[p];
      if (len & 0x80) {
        len = ((len & 0x7f) << 8) | buf[p + 1];
        p += 2;
      } else {
        p += 1;
      }
      strings.push(buf.toString("utf8", p, p + len));
    } else {
      let len = buf.readUInt16LE(p);
      if (len & 0x8000) {
        len = ((len & 0x7fff) << 16) | buf.readUInt16LE(p + 2);
        p += 4;
      } else {
        p += 2;
      }
      strings.push(buf.toString("utf16le", p, p + len * 2));
    }
  }
  return strings;
};

const ATTR_IDS = {
  0x0101021b: "versionCode",
  0x0101021c: "versionName",
  0x0101020c: "minSdkVersion",
};

const parseManifest = (buf) => {
  if (buf.readUInt16LE(0) !== 0x0003) throw new Error("AndroidManifest.xml não é XML binário.");
  let strings = [];
  let resIds = [];
  const found = {};
  let p = buf.readUInt16LE(2);
  while (p < buf.length) {
    const type = buf.readUInt16LE(p);
    const headerSize = buf.readUInt16LE(p + 2);
    const size = buf.readUInt32LE(p + 4);
    if (type === 0x0001) strings = readStringPool(buf, p);
    else if (type === 0x0180) {
      for (let i = p + headerSize; i < p + size; i += 4) resIds.push(buf.readUInt32LE(i));
    } else if (type === 0x0102) {
      const element = strings[buf.readUInt32LE(p + 20)];
      const attrStart = buf.readUInt16LE(p + 24);
      const attrSize = buf.readUInt16LE(p + 26);
      const attrCount = buf.readUInt16LE(p + 28);
      for (let a = 0; a < attrCount; a++) {
        const q = p + 16 + attrStart + a * attrSize;
        const nameIdx = buf.readUInt32LE(q + 4);
        const name = ATTR_IDS[resIds[nameIdx]] ?? strings[nameIdx];
        const raw = buf.readUInt32LE(q + 8);
        const dataType = buf[q + 15];
        const data = buf.readUInt32LE(q + 16);
        let value;
        if (raw !== 0xffffffff) value = strings[raw];
        else if (dataType === 0x03) value = strings[data];
        else if (dataType === 0x10 || dataType === 0x11) value = data;
        else value = null;
        const key = `${element}.${name}`;
        if (!(key in found)) found[key] = value;
      }
    }
    p += size;
  }
  return {
    package: found["manifest.package"] ?? null,
    versionName: found["manifest.versionName"] ?? null,
    versionCode: found["manifest.versionCode"] != null ? Number(found["manifest.versionCode"]) : null,
    minSdk: found["uses-sdk.minSdkVersion"] != null ? Number(found["uses-sdk.minSdkVersion"]) : null,
  };
};

export const readApk = (path) => {
  const zip = readFileSync(path);
  if (zip.toString("latin1", 0, 2) !== "PK") throw new Error("o arquivo não parece um APK (assinatura ZIP ausente).");
  return {
    ...parseManifest(readZipEntry(zip, "AndroidManifest.xml")),
    sizeBytes: zip.length,
    sha256: createHash("sha256").update(zip).digest("hex"),
  };
};

const SDK_TO_ANDROID = {
  21: "5.0", 22: "5.1", 23: "6.0", 24: "7.0", 25: "7.1", 26: "8.0", 27: "8.1", 28: "9",
  29: "10", 30: "11", 31: "12", 32: "12L", 33: "13", 34: "14", 35: "15", 36: "16", 37: "17",
};

export const androidFromSdk = (sdk) => SDK_TO_ANDROID[sdk] ?? null;

const findApksigner = () => {
  const roots = [process.env.ANDROID_HOME, process.env.ANDROID_SDK_ROOT, join(homedir(), "Library/Android/sdk")];
  for (const root of roots) {
    if (!root) continue;
    const tools = join(root, "build-tools");
    if (!existsSync(tools)) continue;
    const versions = readdirSync(tools).sort((a, b) => b.localeCompare(a, undefined, { numeric: true }));
    for (const v of versions) {
      const bin = join(tools, v, "apksigner");
      if (existsSync(bin)) return bin;
    }
  }
  return null;
};

export const signerCertSha256 = (path) => {
  const bin = findApksigner();
  if (!bin) return { missing: true, error: "apksigner não encontrado (Android SDK build-tools)." };
  try {
    const out = execFileSync(bin, ["verify", "--print-certs", path], { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
    // build-tools 36 escreve "Signer #1 certificate"; o 37 passou a escrever "V2 Signer: certificate".
    const match = out.match(/^(?:Signer #1|V\d+(?:\.\d+)? Signer:) certificate SHA-256 digest:\s*([0-9a-f]{64})/im);
    if (!match) return { missing: false, error: "apksigner não devolveu o certificado." };
    return { value: match[1].toUpperCase().match(/../g).join(":") };
  } catch (e) {
    return { missing: false, error: `APK não passou no apksigner verify: ${(e.stderr || e.message).trim().split("\n")[0]}` };
  }
};
