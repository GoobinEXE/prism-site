# public/lumen

Arquivos da página escondida `/lumen/android` (download do Lumen para Android).

## `latest.json` (contrato com o app)

O Lumen no Android lê este arquivo uma vez por dia e compara `build` com o instalado. Não mude nomes nem tipos de campo sem combinar com o repositório do app. A página lê o mesmo arquivo no build.

Enquanto `sizeBytes` for `0` ou `sha256` estiver vazio, a página mostra "Em breve" e não liga para o APK.

Para publicar uma versão:

```bash
npm run lumen:release -- <caminho.apk> <versão> <build> --notes-pt "item 1|item 2" --notes-en "item 1|item 2"
```

O script calcula tamanho e SHA-256, atualiza `latest.json` e imprime os comandos `gh release create` (repo `GoobinEXE/lumen-android`). Ele não publica nada. O APK nunca entra neste repositório.

## Ícone

`icon-foreground.png` e `icon-foreground-night.png` são o foreground do adaptive icon (`res/drawable-*xxxhdpi/ic_launcher_foreground.png`, 432 px). O fundo (`#F6F1DE` claro, `#16161A` escuro) vem do CSS. Aparece no rodapé da página.

O banner do topo é o cabeçalho da App Store do Lumen (`Design/store/app-store/cabecalho.png` no repo do app), exportado em `banner-2400.webp` e `banner-1280.webp` (`sips -Z` + `cwebp -q 82`). O fundo `#F6F1DE` da arte é o mesmo do hero, então as bordas somem. Mudou a arte, exporte de novo com o mesmo nome.

## Prints do app

As telas Início, Dia, Remédios e Pasta clínica em `screens/` vêm das capturas da App Store (`Design/store/app-store/telas` no repo do app, 1320×2868), reduzidas com `sips -Z 1180` e convertidas com `cwebp -q 80`. Os nomes estão em `lumenScreens` (`src/lib/lumen.ts`). Mudou a tela no app, exporte de novo com o mesmo nome.

## Prints do tutorial (opcionais)

Salve em `tutorial/` e registre em `lumenTutorialImages` (`src/lib/lumen.ts`) com `alt` em pt e en descrevendo o que tocar. A chave é `<marca>-<passo>` ou só `<passo>` (vale para todas as abas).

Marcas: `all`, `samsung`, `xiaomi`, `others`. Passos: `autoblocker` (Samsung), `download`, `open`, `allow`, `install`, `scan` (Xiaomi), `protect`, `done`.

Sem imagem, o passo aparece só em texto.

## Selos da App Store

`app-store-badge-pt.svg` e `app-store-badge-en.svg` são os selos oficiais da Apple, sem alteração, baixados de `toolbox.marketingtools.apple.com/api/badges/download-on-the-app-store/black/<pt-br|en-us>`. A página usa o selo do idioma ativo. O selo do APK ao lado é desenhado no CSS (`.lumen-apk`) no mesmo formato.
