import type { Locale } from "@/lib/i18n/locale";

export type LumenBrand = "all" | "samsung" | "xiaomi" | "others";

export const LUMEN_BRANDS: LumenBrand[] = [
  "all",
  "samsung",
  "xiaomi",
  "others",
];

export type LumenStep = { id: string; text: string };

export type LumenBrandGuide = {
  label: string;
  intro: string;
  before?: LumenStep[];
  open?: string;
  afterInstall?: LumenStep[];
  note?: { title: string; body: string };
};

export type LumenAndroidMessages = {
  hero: {
    bannerAlt: string;
    lead: string;
    version: string;
    pendingVersion: string;
    download: string;
    soon: string;
    soonNote: string;
    requirement: string;
    apkTop: string;
    apkTopSoon: string;
  };
  desktop: {
    title: string;
    body: string;
    qrAlt: string;
  };
  ios: {
    title: string;
    body: string;
    cta: string;
    noLink: string;
    androidAnyway: string;
  };
  screens: {
    title: string;
    labels: Record<"home" | "day" | "meds" | "clinical", string>;
    alt: string;
  };
  install: {
    title: string;
    lead: string;
    tabsLabel: string;
    detected: string;
    stepsLabel: string;
    steps: {
      download: string;
      open: string;
      allow: string;
      install: string;
      protect: string;
      done: string;
    };
    brands: Record<LumenBrand, LumenBrandGuide>;
  };
  update: {
    title: string;
    lead: string;
    steps: string[];
    footnote: string;
    conflict: string;
    conflictLink: string;
  };
  problems: {
    title: string;
    items: { q: string; a: string }[];
  };
  verify: {
    title: string;
    lead: string;
    hashLabel: string;
    commandLead: string;
    linux: string;
    mac: string;
    pending: string;
  };
  notes: { title: string };
  footer: {
    madeBy: string;
    privacy: string;
    notMedical: string;
  };
};

const pt: LumenAndroidMessages = {
  hero: {
    bannerAlt:
      "Celular com a tela Início do Lumen encaixado na onda teal do símbolo, com o aviãozinho laranja ao lado",
    lead: "O Lumen junta num lugar só a sua rotina, o humor, o foco, os remédios e o sono. Na hora da consulta, ele monta um resumo com o que você registrou, e tudo fica guardado no seu celular.",
    version: "Versão {version} · {date}",
    pendingVersion: "Versão {version} · em breve",
    download: "Baixar o APK do Lumen para Android",
    soon: "Em breve",
    soonNote:
      "O arquivo ainda não foi publicado. Quando sair, o botão passa a funcionar aqui mesmo.",
    requirement: "Funciona no Android 8.0 ou mais novo.",
    apkTop: "Baixar para",
    apkTopSoon: "Em breve para",
  },
  desktop: {
    title: "Ou abra no celular",
    body: "Aponte a câmera do seu Android para o código e esta página abre no celular, junto com o passo a passo da instalação.",
    qrAlt: "QR code com o endereço desta página",
  },
  ios: {
    title: "No iPhone, o Lumen está na App Store",
    body: "Este arquivo é só para Android. No iPhone, você instala o app e recebe as atualizações pela própria loja da Apple.",
    cta: "Baixar na App Store",
    noLink:
      "O link da App Store entra aqui em breve. Por enquanto, procure por “Lumen” na App Store.",
    androidAnyway: "Ver como instalar no Android",
  },
  screens: {
    title: "Por dentro do app",
    labels: {
      home: "Início",
      day: "Dia",
      meds: "Remédios",
      clinical: "Pasta clínica",
    },
    alt: "Tela {screen} do Lumen",
  },
  install: {
    title: "Como instalar",
    lead: "Escolha a marca do seu celular para ver o passo a passo. Os nomes dos botões podem mudar um pouco de uma versão do Android para outra, então, se não achar o nome exato, procure por um parecido.",
    tabsLabel: "Marca do celular",
    detected: "Parece ser o seu",
    stepsLabel: "Passo a passo",
    steps: {
      download:
        "Toque no botão “Baixar para Android”, no topo desta página. Como o arquivo vem de fora da loja, o Chrome pode avisar que ele é perigoso. Nesse caso, toque em “Baixar mesmo assim”.",
      open: "Quando o download terminar, abra o arquivo pela notificação ou pelo app Arquivos, na pasta Downloads.",
      allow:
        "Se o Android disser que não pode instalar apps dessa origem, toque em “Configurações”, ative a opção “Permitir desta fonte” e volte para a instalação.",
      install: "Toque em “Instalar” e espere a instalação terminar.",
      protect:
        "Se o Play Protect mostrar “App desconhecido” ou “Instalação bloqueada”, toque em “Mais detalhes” e depois em “Instalar mesmo assim”. O aviso aparece porque o app não veio da Play Store.",
      done: "Pronto, o Lumen já está na sua lista de apps. Se quiser, você pode desativar de novo a opção “Permitir desta fonte” do Chrome.",
    },
    brands: {
      all: {
        label: "Todos os Android",
        intro:
          "Este é o caminho padrão, usando o Chrome, e funciona na maioria dos celulares.",
      },
      samsung: {
        label: "Samsung",
        intro:
          "Nos celulares Galaxy, confira uma configuração de segurança da Samsung antes de começar.",
        before: [
          {
            id: "autoblocker",
            text: "Em Configurações › Segurança e privacidade, veja se o Bloqueador automático está ligado. Quando está, ele impede a instalação de qualquer app de fora da loja. Desligue, instale o Lumen e, se quiser, ligue de novo depois.",
          },
        ],
        open: "Quando o download terminar, abra o arquivo pela notificação ou pelo app Meus arquivos, na pasta Downloads.",
      },
      xiaomi: {
        label: "Xiaomi, Redmi e POCO",
        intro:
          "No HyperOS e no MIUI, o próprio sistema faz uma verificação antes de instalar o app.",
        open: "Quando o download terminar, abra o arquivo pela notificação ou pelo Gerenciador de arquivos, na pasta Downloads.",
        afterInstall: [
          {
            id: "scan",
            text: "A Xiaomi vai rodar uma verificação de segurança, que às vezes mostra uma contagem regressiva. Espere até o fim e toque em “Continuar” ou em “Instalar mesmo assim”.",
          },
        ],
        note: {
          title: "Se a Xiaomi pedir mais alguma coisa",
          body: "Alguns aparelhos pedem que você entre na conta Xiaomi para liberar a instalação, ou que desative o “Modo de segurança” nas configurações de privacidade. Faça só o que o sistema pedir para instalar o Lumen; as outras proteções podem continuar como estão.",
        },
      },
      others: {
        label: "Motorola, Pixel e outros",
        intro:
          "Na Motorola, no Google Pixel e na maioria das outras marcas, o caminho é o padrão, sem nenhum passo a mais.",
      },
    },
  },
  update: {
    title: "Como atualizar",
    lead: "Quando sair uma versão nova, o próprio Lumen avisa e abre esta página.",
    steps: [
      "Baixe o APK novo pelo botão do topo desta página.",
      "Instale por cima da versão que já está no celular.*",
    ],
    footnote:
      "* Não precisa desinstalar antes. Se você desinstalar, o Android apaga junto tudo o que estava salvo no Lumen.",
    conflict:
      "Se aparecer a mensagem “conflito com um pacote existente”, veja em",
    conflictLink: "Problemas comuns",
  },
  problems: {
    title: "Problemas comuns",
    items: [
      {
        q: "Preciso desinstalar o Lumen para atualizar?",
        a: "Não. Basta instalar a versão nova por cima da antiga. Se você desinstalar, o Android apaga junto tudo o que estava salvo no app.",
      },
      {
        q: "Apareceu “App não instalado” ou “conflito com um pacote existente”",
        a: "Isso acontece quando já existe no celular um Lumen que veio de outro lugar, como a Play Store. Para trocar por este, é preciso desinstalar o outro primeiro, o que apaga os dados dele. Por isso, antes de desinstalar, abra o Lumen e use Ajustes › Exportar dados.",
      },
      {
        q: "O download saiu como .bin ou sem extensão",
        a: "Isso costuma acontecer quando a página é aberta dentro de outro app, como o Instagram ou o WhatsApp. Copie o link desta página, abra no Chrome e baixe de novo por lá.",
      },
      {
        q: "O Play Protect removeu o app depois de instalado",
        a: "Instale de novo seguindo o passo a passo e, quando o aviso aparecer, escolha manter o app.",
      },
      {
        q: "Meu Android é mais antigo que o 8.0",
        a: "Nesse caso o Lumen não vai funcionar, porque ele precisa do Android 8.0 ou de uma versão mais nova.",
      },
      {
        q: "O botão de instalar não aparece",
        a: "Na Samsung, confira se o Bloqueador automático está desligado. Na Xiaomi, veja o Modo de segurança. Os dois casos estão explicados nas abas de Como instalar.",
      },
    ],
  },
  verify: {
    title: "Verificar o arquivo",
    lead: "Se quiser confirmar que o APK que você baixou é o mesmo publicado aqui, compare o código SHA-256 dele com o código abaixo.",
    hashLabel: "SHA-256 da versão {version}",
    commandLead:
      "No computador, abra o terminal na pasta onde o arquivo foi salvo e rode o comando do seu sistema:",
    linux: "Linux",
    mac: "macOS",
    pending: "O código aparece aqui assim que o APK for publicado.",
  },
  notes: { title: "Novidades da versão {version}" },
  footer: {
    madeBy: "O Lumen é um app do Prism.",
    privacy: "Política de privacidade do Lumen",
    notMedical:
      "O Lumen não é um dispositivo médico. Ele ajuda você a organizar o que registra, mas não substitui a orientação de quem cuida da sua saúde.",
  },
};

const en: LumenAndroidMessages = {
  hero: {
    bannerAlt:
      "Phone showing Lumen's Home screen, tucked into the teal wave of the logo, with the orange paper plane beside it",
    lead: "Lumen keeps your routine, mood, focus, meds and sleep in one place. When it's time for an appointment, it puts together a summary of what you logged, and all of it stays on your phone.",
    version: "Version {version} · {date}",
    pendingVersion: "Version {version} · coming soon",
    download: "Download the Lumen APK for Android",
    soon: "Coming soon",
    soonNote:
      "The file hasn't been published yet. Once it is, this button starts working right here.",
    requirement: "Works on Android 8.0 or newer.",
    apkTop: "Download for",
    apkTopSoon: "Coming soon for",
  },
  desktop: {
    title: "Or open it on your phone",
    body: "Point your Android phone's camera at the code and this page opens there, along with the install steps.",
    qrAlt: "QR code with this page's address",
  },
  ios: {
    title: "On iPhone, Lumen is on the App Store",
    body: "This file is for Android only. On iPhone, you install the app and get updates through Apple's own store.",
    cta: "Download on the App Store",
    noLink:
      "The App Store link will be here soon. For now, search for “Lumen” on the App Store.",
    androidAnyway: "See how to install on Android",
  },
  screens: {
    title: "Inside the app",
    labels: {
      home: "Home",
      day: "Day",
      meds: "Meds",
      clinical: "Clinical folder",
    },
    alt: "Lumen's {screen} screen",
  },
  install: {
    title: "How to install",
    lead: "Pick your phone's brand to see the steps. Button names can change a little from one Android version to another, so if you can't find the exact name, look for a similar one.",
    tabsLabel: "Phone brand",
    detected: "Looks like yours",
    stepsLabel: "Steps",
    steps: {
      download:
        "Tap the “Download for Android” button at the top of this page. Since the file comes from outside the store, Chrome may warn that it's harmful. If it does, tap “Download anyway”.",
      open: "When the download finishes, open the file from the notification or from the Files app, in the Downloads folder.",
      allow:
        "If Android says it can't install apps from this source, tap “Settings”, turn on “Allow from this source” and go back to the install.",
      install: "Tap “Install” and wait for it to finish.",
      protect:
        "If Play Protect shows “Unknown app” or “Install blocked”, tap “More details” and then “Install anyway”. The warning shows up because the app didn't come from the Play Store.",
      done: "That's it, Lumen is now in your app list. If you want, you can turn Chrome's “Allow from this source” back off.",
    },
    brands: {
      all: {
        label: "All Android",
        intro:
          "This is the standard path, using Chrome, and it works on most phones.",
      },
      samsung: {
        label: "Samsung",
        intro:
          "On Galaxy phones, check one of Samsung's security settings before you start.",
        before: [
          {
            id: "autoblocker",
            text: "In Settings › Security and privacy, see whether Auto Blocker is on. When it is, it blocks any app from outside the store. Turn it off, install Lumen and, if you want, turn it back on afterwards.",
          },
        ],
        open: "When the download finishes, open the file from the notification or from the My Files app, in the Downloads folder.",
      },
      xiaomi: {
        label: "Xiaomi, Redmi and POCO",
        intro:
          "On HyperOS and MIUI, the system runs its own check before installing the app.",
        open: "When the download finishes, open the file from the notification or from File Manager, in the Downloads folder.",
        afterInstall: [
          {
            id: "scan",
            text: "Xiaomi will run a security scan that sometimes shows a countdown. Wait until it ends and tap “Continue” or “Install anyway”.",
          },
        ],
        note: {
          title: "If Xiaomi asks for something else",
          body: "Some phones ask you to sign in to a Xiaomi account to allow the install, or to turn off “Security mode” in the privacy settings. Do only what the system asks to install Lumen; your other protections can stay as they are.",
        },
      },
      others: {
        label: "Motorola, Pixel and others",
        intro:
          "On Motorola, Google Pixel and most other brands, you follow the standard path with no extra steps.",
      },
    },
  },
  update: {
    title: "How to update",
    lead: "When a new version comes out, Lumen lets you know and opens this page.",
    steps: [
      "Download the new APK with the button at the top of this page.",
      "Install it over the version that's already on your phone.*",
    ],
    footnote:
      "* You don't need to uninstall first. If you do uninstall, Android deletes everything that was saved in Lumen along with it.",
    conflict:
      "If you see the message “conflicts with an existing package”, check",
    conflictLink: "Common problems",
  },
  problems: {
    title: "Common problems",
    items: [
      {
        q: "Do I need to uninstall Lumen to update it?",
        a: "No. Just install the new version over the old one. If you uninstall, Android deletes everything that was saved in the app along with it.",
      },
      {
        q: "I got “App not installed” or “conflicts with an existing package”",
        a: "This happens when there's already a Lumen on the phone that came from somewhere else, like the Play Store. To switch to this one, you have to uninstall the other first, which deletes its data. So before you uninstall, open Lumen and use Settings › Export data.",
      },
      {
        q: "The download came out as .bin or with no extension",
        a: "This usually happens when the page is opened inside another app, like Instagram or WhatsApp. Copy this page's link, open it in Chrome and download it again there.",
      },
      {
        q: "Play Protect removed the app after I installed it",
        a: "Install it again following the steps, and when the warning shows up, choose to keep the app.",
      },
      {
        q: "My Android is older than 8.0",
        a: "In that case Lumen won't work, because it needs Android 8.0 or a newer version.",
      },
      {
        q: "The install button doesn't show up",
        a: "On Samsung, check that Auto Blocker is off. On Xiaomi, check Security mode. Both cases are explained in the How to install tabs.",
      },
    ],
  },
  verify: {
    title: "Check the file",
    lead: "If you want to confirm that the APK you downloaded is the one published here, compare its SHA-256 code with the one below.",
    hashLabel: "SHA-256 for version {version}",
    commandLead:
      "On a computer, open the terminal in the folder where the file was saved and run the command for your system:",
    linux: "Linux",
    mac: "macOS",
    pending: "The code shows up here as soon as the APK is published.",
  },
  notes: { title: "What's new in {version}" },
  footer: {
    madeBy: "Lumen is a Prism app.",
    privacy: "Lumen privacy policy",
    notMedical:
      "Lumen isn't a medical device. It helps you organize what you log, but it doesn't replace advice from the people who look after your health.",
  },
};

export const lumenAndroidMessages: Record<Locale, LumenAndroidMessages> = {
  en,
  pt,
};

export const fill = (template: string, values: Record<string, string>) =>
  template.replace(/\{(\w+)\}/g, (_, key: string) => values[key] ?? `{${key}}`);
