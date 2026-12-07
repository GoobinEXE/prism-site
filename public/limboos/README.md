# public/limboos

Arquivos da página escondida `/dark-room/limboos/android` (download do LimboOS para Android, DR-001).

## `latest.json` (contrato com o app)

O app LimboOS e as Cloud Functions dele leem `https://goobinexe.github.io/prism-site/limboos/latest.json`. O arquivo fica aqui, fora de `/dark-room/`, de propósito: o caminho público não pode mudar. Não mude nomes, tipos nem o caminho sem combinar com o repositório do app. A página lê o mesmo arquivo no build, e o export copia o JSON como arquivo estático.

Enquanto `sizeBytes` for `0` ou `sha256` estiver vazio, a página mostra "Em breve" e não liga para o APK.

Para publicar uma versão:

```bash
npm run limboos:release -- <caminho.apk> <versão> <build> --notes-pt "item 1|item 2" --notes-en "item 1|item 2"
```

O script confere o APK (assinatura ZIP e certificado via `apksigner`), lê `package`, `versionName` (exige formato semântico `x.y.z`, ex.: `1.1.0`), `versionCode` (maior que o publicado) e `minSdk` diretamente do arquivo, calcula tamanho e SHA-256, valida o certificado contra `LIMBOOS_SIGNING_CERT_SHA256` quando preenchido, atualiza `latest.json` e imprime os comandos `gh release create` (repo `GoobinEXE/limboos-android`, arquivo `limboos-<versão>-<build>.apk`, tag `v<versão>`). Ele não publica nada. O APK nunca entra neste repositório.

## Certificado de assinatura

`LIMBOOS_SIGNING_CERT_SHA256` em `src/lib/limboos.ts` está vazio. TODO: preencher com a impressão digital SHA-256 da chave de release (`keytool -list -v -keystore <release.keystore> -alias <alias>`, linha `SHA256:`). Preenchido, ele aparece na seção "Verificação de integridade" da página. O mesmo valor vai no README do `GoobinEXE/limboos-android` (`docs/releases/limboos-android/README.md`).

## Ícone e banner

`icon-foreground.png` é o foreground do adaptive icon (`android/app/src/main/res/mipmap-xxxhdpi/ic_launcher_foreground.png`, 432 px, no repo do app). O fundo `#161512` vem do CSS (`ic_launcher_background` do app).

O banner é o cabeçalho da loja (`docs/app-store/cabecalho.png` no repo do app), exportado em `banner-2400.webp` e `banner-1280.webp` (`sips -Z` + `cwebp -q 82`). O laranja da arte é do app e não vira cor de interface da página. Mudou a arte, exporte de novo com o mesmo nome.

## Prints do tutorial (opcionais)

Salve em `tutorial/` e registre em `limboosTutorialImages` (`src/lib/limboos.ts`) com `alt` em pt e en descrevendo o que tocar. A chave é `<marca>-<passo>` ou só `<passo>` (vale para todas as abas).

Marcas: `all`, `samsung`, `xiaomi`, `others`. Passos: `autoblocker` (Samsung), `download`, `open`, `allow`, `install`, `scan` (Xiaomi), `protect`, `done`.

Sem imagem, o passo aparece só em texto.

## Selo da App Store

`app-store-badge-pt.svg` e `app-store-badge-en.svg` são os selos oficiais da Apple, sem alteração (cópia dos de `public/lumen/`). Ficam desligados até `LIMBOOS_APP_STORE_ENABLED` ser `true` e `LIMBOOS_APP_STORE_URL` ter o link, em `src/lib/limboos.ts`.
