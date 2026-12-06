import { createHash } from "node:crypto";
import { createReadStream, readFileSync, statSync, writeFileSync, openSync, readSync, closeSync } from "node:fs";
import { basename, dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const LATEST = join(ROOT, "public/lumen/latest.json");
const RELEASE_REPO = "GoobinEXE/lumen-android";

const usage = `Uso:
  npm run lumen:release -- <caminho.apk> <versão> <build> [opções]

Opções:
  --notes-pt "item 1|item 2"     notas em pt-BR, separadas por |
  --notes-en "item 1|item 2"     notas em inglês, separadas por |
  --min-supported <build>        build mínimo suportado (padrão: mantém o atual)
  --date <AAAA-MM-DD>            data de lançamento (padrão: hoje)
  --dry-run                      mostra o JSON sem gravar

Exemplo:
  npm run lumen:release -- ~/Downloads/app-release.apk 1.0.1 21 --notes-pt "Corrige lembrete de remédio" --notes-en "Fixes medication reminder"`;

const fail = (message) => {
  console.error(`lumen:release: ${message}\n\n${usage}`);
  process.exit(1);
};

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    "notes-pt": { type: "string" },
    "notes-en": { type: "string" },
    "min-supported": { type: "string" },
    date: { type: "string" },
    "dry-run": { type: "boolean", default: false },
    help: { type: "boolean", short: "h", default: false },
  },
});

if (values.help) {
  console.log(usage);
  process.exit(0);
}

const [apkArg, version, buildArg] = positionals;
if (!apkArg || !version || !buildArg) fail("faltam argumentos.");

const apkPath = resolve(apkArg);
let stat;
try {
  stat = statSync(apkPath);
} catch {
  fail(`arquivo não encontrado: ${apkPath}`);
}
if (!stat.isFile()) fail(`não é um arquivo: ${apkPath}`);

const fd = openSync(apkPath, "r");
const magic = Buffer.alloc(2);
readSync(fd, magic, 0, 2, 0);
closeSync(fd);
if (magic.toString("latin1") !== "PK") fail("o arquivo não parece um APK (assinatura ZIP ausente).");

if (!/^\d+\.\d+\.\d+$/.test(version)) fail(`versão inválida: ${version} (use 1.0.1)`);

const build = Number(buildArg);
if (!Number.isInteger(build) || build <= 0) fail(`build inválido: ${buildArg}`);

const current = JSON.parse(readFileSync(LATEST, "utf8"));
const published = Boolean(current.sha256) && current.sizeBytes > 0;
if (published ? build <= current.build : build < current.build) {
  fail(`build ${build} precisa ser maior que o publicado (${current.build}).`);
}

const minSupportedBuild = values["min-supported"] ? Number(values["min-supported"]) : current.minSupportedBuild;
if (!Number.isInteger(minSupportedBuild) || minSupportedBuild > build) {
  fail(`--min-supported inválido: ${values["min-supported"]}`);
}

const releasedAt = values.date ?? new Date().toISOString().slice(0, 10);
if (!/^\d{4}-\d{2}-\d{2}$/.test(releasedAt)) fail(`data inválida: ${releasedAt}`);

const splitNotes = (raw) => raw.split("|").map((item) => item.trim()).filter(Boolean);
const notes = {
  pt: values["notes-pt"] ? splitNotes(values["notes-pt"]) : current.notes.pt,
  en: values["notes-en"] ? splitNotes(values["notes-en"]) : current.notes.en,
};
const keptNotes = !values["notes-pt"] || !values["notes-en"];

const sha256 = await new Promise((done, reject) => {
  const hash = createHash("sha256");
  createReadStream(apkPath)
    .on("data", (chunk) => hash.update(chunk))
    .on("end", () => done(hash.digest("hex")))
    .on("error", reject);
});

const tag = `v${version}`;
const assetName = `lumen-${version}-${build}.apk`;

const next = {
  schema: 1,
  app: current.app,
  version,
  build,
  releasedAt,
  minAndroid: current.minAndroid,
  minSdk: current.minSdk,
  minSupportedBuild,
  apkUrl: `https://github.com/${RELEASE_REPO}/releases/download/${tag}/${assetName}`,
  sizeBytes: stat.size,
  sha256,
  pageUrl: current.pageUrl,
  notes,
};

const json = `${JSON.stringify(next, null, 2)}\n`;

if (values["dry-run"]) {
  console.log(json);
} else {
  writeFileSync(LATEST, json);
  console.log(`latest.json atualizado: ${version} (${build}), ${(stat.size / 1048576).toFixed(1)} MB`);
}

if (keptNotes) {
  console.warn("\naviso: notas não informadas em algum idioma; mantive as da versão anterior.");
}

const quote = (value) => `'${String(value).replaceAll("'", "'\\''")}'`;
const staged = join(dirname(apkPath), assetName);
const notesBody = notes.pt.map((item) => `- ${item}`).join("\n");

console.log(`
Rode na ordem (o script não publica nada):

1. Copiar o APK com o nome final
   cp ${quote(apkPath)} ${quote(staged)}

2. Publicar no GitHub Releases
   gh release create ${tag} ${quote(staged)} --repo ${RELEASE_REPO} --title ${quote(`Lumen ${version} (${build})`)} --notes ${quote(`SHA-256: ${sha256}\n\n${notesBody}`)}

3. Conferir o link antes de publicar o site
   curl -sIL ${quote(next.apkUrl)} | grep -i '^HTTP\\|content-length'

4. Publicar o site
   git add public/lumen/latest.json && git commit -m ${quote(`chore(lumen): android ${version} (${build})`)} && git push

Arquivo: ${basename(apkPath)} → ${assetName}
SHA-256: ${sha256}`);
