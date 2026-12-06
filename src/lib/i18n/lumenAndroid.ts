import type { Locale } from "@/lib/i18n/locale";

export type LumenBrand = "all" | "samsung" | "xiaomi" | "others";

export const LUMEN_BRANDS: LumenBrand[] = ["all", "samsung", "xiaomi", "others"];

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
    platform: string;
    bannerAlt: string;
    lead: string;
    version: string;
    pendingVersion: string;
    download: string;
    soon: string;
    soonNote: string;
    iphone: string;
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
  before: {
    title: string;
    cards: { title: string; body: string; tone?: "warn" }[];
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
    platform: "para Android",
    bannerAlt: "Celular com a tela Início do Lumen encaixado na onda teal do símbolo, com o aviãozinho laranja ao lado",
    lead: "Rotina, humor, foco, remédios e sono num lugar só, com um resumo pronto para levar à consulta. Tudo fica no seu celular.",
    version: "Versão {version} · {date}",
    pendingVersion: "Versão {version} · em breve",
    download: "Baixar o APK",
    soon: "Em breve",
    soonNote: "O APK ainda não foi publicado. Esta página muda sozinha quando ele sair.",
    iphone: "Tem iPhone? Baixe na App Store",
  },
  desktop: {
    title: "Ou abra no celular",
    body: "Aponte a câmera do celular Android para o QR. Ele abre esta página lá, com o passo a passo.",
    qrAlt: "QR code com o endereço desta página",
  },
  ios: {
    title: "No iPhone, o Lumen sai pela App Store",
    body: "Este APK é só para Android. No iPhone, a instalação e as atualizações vêm pela loja da Apple.",
    cta: "Abrir na App Store",
    noLink: "O link da App Store entra aqui em breve. Por enquanto, procure “Lumen” na App Store.",
    androidAnyway: "Ver o tutorial do Android",
  },
  screens: {
    title: "Por dentro do app",
    labels: { home: "Início", day: "Dia", meds: "Remédios", clinical: "Pasta clínica" },
    alt: "Tela {screen} do Lumen",
  },
  before: {
    title: "Antes de baixar",
    cards: [
      {
        title: "Fica no seu celular",
        body: "O que você registra fica só no aparelho. O Lumen não pede conta e não manda nada para a nuvem.",
      },
      {
        title: "Atualize por cima",
        body: "Quando sair versão nova, instale por cima, sem desinstalar. Desinstalar apaga os seus dados.",
        tone: "warn",
      },
      {
        title: "Android 8.0 ou mais novo",
        body: "Em versões mais antigas do Android, o Lumen não roda.",
      },
    ],
  },
  install: {
    title: "Como instalar",
    lead: "Escolha a marca do seu celular. Os nomes dos botões mudam um pouco entre versões do Android, então procure o botão com o nome igual ou parecido.",
    tabsLabel: "Marca do celular",
    detected: "Parece ser o seu",
    stepsLabel: "Passo a passo",
    steps: {
      download:
        "Toque em “Baixar o APK”. O Chrome pode avisar que o arquivo pode ser perigoso: toque em “Baixar mesmo assim”. Esse aviso aparece para todo APK baixado fora da loja.",
      open: "Abra o arquivo pela notificação de download ou pelo app Arquivos, na pasta Downloads.",
      allow:
        "Se o Android disser que não pode instalar apps dessa origem, toque em “Configurações”, ligue “Permitir desta fonte” (ou parecido) e volte.",
      install: "Toque em “Instalar”.",
      protect:
        "Se o Play Protect mostrar “App desconhecido” ou “Instalação bloqueada”, toque em “Mais detalhes” e depois em “Instalar mesmo assim”. O aviso aparece porque o app não veio da Play Store. Para conferir o arquivo, compare com o SHA-256 publicado aqui.",
      done: "Pronto. Se quiser, desligue de novo o “Permitir desta fonte” do Chrome.",
    },
    brands: {
      all: {
        label: "Todos os Android",
        intro: "O caminho padrão, com o Chrome. Serve para quase todo celular.",
      },
      samsung: {
        label: "Samsung",
        intro: "Nos Galaxy com One UI, tem um passo a mais antes de começar.",
        before: [
          {
            id: "autoblocker",
            text: "Confira o Bloqueador automático. Em alguns Galaxy ele vem ligado e impede qualquer instalação de fora da loja. Vá em Configurações › Segurança e privacidade › Bloqueador automático e desligue. Depois de instalar o Lumen, ligue de novo se quiser.",
          },
        ],
        open: "Abra o arquivo pela notificação de download ou em Meus arquivos › Downloads.",
      },
      xiaomi: {
        label: "Xiaomi, Redmi e POCO",
        intro: "No HyperOS e no MIUI, o sistema faz uma verificação própria antes de instalar.",
        open: "Abra o arquivo pela notificação de download ou pelo Gerenciador de arquivos › Downloads.",
        afterInstall: [
          {
            id: "scan",
            text: "O sistema roda uma verificação de segurança e pode mostrar uma contagem regressiva. Espere terminar e toque em “Continuar” ou “Instalar mesmo assim”.",
          },
        ],
        note: {
          title: "Se o sistema pedir mais",
          body: "Em alguns aparelhos, a Xiaomi pede login na conta Xiaomi para liberar instalação de fonte desconhecida, ou pede para desligar o “Modo de segurança” nas configurações de privacidade. Faça só o que ele pedir para instalar o Lumen. As outras proteções podem ficar como estão.",
        },
      },
      others: {
        label: "Motorola, Pixel e outros",
        intro: "Motorola, Google Pixel e a maioria das outras marcas seguem o caminho padrão, sem passo extra.",
      },
    },
  },
  update: {
    title: "Como atualizar",
    lead: "Quando sair versão nova, o Lumen avisa e abre esta página.",
    steps: [
      "Baixe o APK novo aqui.",
      "Instale por cima, sem desinstalar. Seus dados continuam lá.",
    ],
    conflict: "Se aparecer “conflito com um pacote existente”, veja",
    conflictLink: "Problemas comuns",
  },
  problems: {
    title: "Problemas comuns",
    items: [
      {
        q: "“App não instalado” ou “conflito com um pacote existente”",
        a: "Já existe um Lumen no celular assinado de outro jeito, por exemplo um que veio da Play Store. Para trocar, desinstale o outro antes, e isso apaga os dados. Antes de desinstalar, abra o Lumen e vá em Ajustes › Exportar dados.",
      },
      {
        q: "O download saiu como .bin ou sem extensão",
        a: "Baixe de novo pelo Chrome. O navegador interno de outros apps, como Instagram e WhatsApp, costuma estragar o arquivo. Copie o link desta página e abra no Chrome.",
      },
      {
        q: "O Play Protect removeu o app depois",
        a: "Instale de novo pelo passo a passo. Quando o aviso aparecer, escolha manter o app.",
      },
      {
        q: "Meu Android é anterior ao 8.0",
        a: "O Lumen não roda nesse aparelho. Ele precisa do Android 8.0 ou mais novo.",
      },
      {
        q: "Não aparece o botão de instalar",
        a: "Na Samsung, confira o Bloqueador automático. Na Xiaomi, o Modo de segurança. Os dois estão nas abas de Como instalar.",
      },
    ],
  },
  verify: {
    title: "Verificar o arquivo",
    lead: "Quer ter certeza de que o APK baixado é o mesmo publicado aqui? Compare o SHA-256 dele com este.",
    hashLabel: "SHA-256 da versão {version}",
    commandLead: "No computador, rode o comando na pasta onde o APK foi salvo:",
    linux: "Linux",
    mac: "macOS",
    pending: "O SHA-256 aparece aqui quando o APK for publicado.",
  },
  notes: { title: "Novidades da versão {version}" },
  footer: {
    madeBy: "Lumen é um app do Prism.",
    privacy: "Política de privacidade do Lumen",
    notMedical:
      "O Lumen não é dispositivo médico. Ele organiza o que você registra e não substitui a orientação de quem cuida de você.",
  },
};

const en: LumenAndroidMessages = {
  hero: {
    platform: "for Android",
    bannerAlt: "Phone showing Lumen's Home screen, tucked into the teal wave of the logo, with the orange paper plane beside it",
    lead: "Routine, mood, focus, meds and sleep in one place, with a summary ready to take to your appointment. Everything stays on your phone.",
    version: "Version {version} · {date}",
    pendingVersion: "Version {version} · coming soon",
    download: "Download the APK",
    soon: "Coming soon",
    soonNote: "The APK isn't out yet. This page updates on its own when it is.",
    iphone: "On iPhone? Get it on the App Store",
  },
  desktop: {
    title: "Or open it on your phone",
    body: "Point your Android phone's camera at the QR code. It opens this page there, with the steps.",
    qrAlt: "QR code with this page's address",
  },
  ios: {
    title: "On iPhone, Lumen comes from the App Store",
    body: "This APK is Android only. On iPhone, you install and update through Apple's store.",
    cta: "Open in the App Store",
    noLink: "The App Store link lands here soon. For now, search for “Lumen” on the App Store.",
    androidAnyway: "See the Android guide",
  },
  screens: {
    title: "Inside the app",
    labels: { home: "Home", day: "Day", meds: "Meds", clinical: "Clinical folder" },
    alt: "Lumen's {screen} screen",
  },
  before: {
    title: "Before you download",
    cards: [
      {
        title: "It stays on your phone",
        body: "What you log stays on the device. Lumen doesn't ask for an account and sends nothing to the cloud.",
      },
      {
        title: "Update over the top",
        body: "When a new version comes out, install it over the current one. Don't uninstall: that erases your data.",
        tone: "warn",
      },
      {
        title: "Android 8.0 or newer",
        body: "Lumen doesn't run on older Android versions.",
      },
    ],
  },
  install: {
    title: "How to install",
    lead: "Pick your phone's brand. Button names change a bit between Android versions, so look for the same or a similar name.",
    tabsLabel: "Phone brand",
    detected: "Looks like yours",
    stepsLabel: "Steps",
    steps: {
      download:
        "Tap “Download the APK”. Chrome may warn that the file might be harmful: tap “Download anyway”. That warning shows up for every APK downloaded outside the store.",
      open: "Open the file from the download notification or from the Files app, in Downloads.",
      allow:
        "If Android says it can't install apps from this source, tap “Settings”, turn on “Allow from this source” (or similar) and go back.",
      install: "Tap “Install”.",
      protect:
        "If Play Protect shows “Unknown app” or “Install blocked”, tap “More details” and then “Install anyway”. The warning shows up because the app didn't come from the Play Store. To check the file, compare it with the SHA-256 published here.",
      done: "Done. If you want, turn Chrome's “Allow from this source” back off.",
    },
    brands: {
      all: {
        label: "All Android",
        intro: "The standard path, using Chrome. Works on almost every phone.",
      },
      samsung: {
        label: "Samsung",
        intro: "Galaxy phones with One UI have one extra step before you start.",
        before: [
          {
            id: "autoblocker",
            text: "Check Auto Blocker. Some Galaxy phones ship with it on, and it blocks any install from outside the store. Go to Settings › Security and privacy › Auto Blocker and turn it off. Once Lumen is installed, turn it back on if you want.",
          },
        ],
        open: "Open the file from the download notification or in My Files › Downloads.",
      },
      xiaomi: {
        label: "Xiaomi, Redmi and POCO",
        intro: "On HyperOS and MIUI, the system runs its own check before installing.",
        open: "Open the file from the download notification or in File Manager › Downloads.",
        afterInstall: [
          {
            id: "scan",
            text: "The system runs a security scan and may show a countdown. Wait for it to finish and tap “Continue” or “Install anyway”.",
          },
        ],
        note: {
          title: "If the system asks for more",
          body: "On some phones, Xiaomi asks you to sign in to a Xiaomi account to allow installs from unknown sources, or to turn off “Security mode” in the privacy settings. Do only what it asks to install Lumen. Your other protections can stay as they are.",
        },
      },
      others: {
        label: "Motorola, Pixel and others",
        intro: "Motorola, Google Pixel and most other brands follow the standard path, no extra step.",
      },
    },
  },
  update: {
    title: "How to update",
    lead: "When a new version comes out, Lumen lets you know and opens this page.",
    steps: [
      "Download the new APK here.",
      "Install it over the top, without uninstalling. Your data stays put.",
    ],
    conflict: "If you see “conflicts with an existing package”, check",
    conflictLink: "Common problems",
  },
  problems: {
    title: "Common problems",
    items: [
      {
        q: "“App not installed” or “conflicts with an existing package”",
        a: "There's already a Lumen on the phone signed a different way, for example one from the Play Store. To switch, uninstall the other one first, and that erases its data. Before uninstalling, open Lumen and go to Settings › Export data.",
      },
      {
        q: "The download came out as .bin or with no extension",
        a: "Download it again in Chrome. In-app browsers, like Instagram's and WhatsApp's, often break the file. Copy this page's link and open it in Chrome.",
      },
      {
        q: "Play Protect removed the app later",
        a: "Install it again with the steps above. When the warning shows up, choose to keep the app.",
      },
      {
        q: "My Android is older than 8.0",
        a: "Lumen doesn't run on that phone. It needs Android 8.0 or newer.",
      },
      {
        q: "There's no install button",
        a: "On Samsung, check Auto Blocker. On Xiaomi, check Security mode. Both are covered in the How to install tabs.",
      },
    ],
  },
  verify: {
    title: "Check the file",
    lead: "Want to be sure the APK you downloaded is the one published here? Compare its SHA-256 with this one.",
    hashLabel: "SHA-256 for version {version}",
    commandLead: "On a computer, run this in the folder where the APK was saved:",
    linux: "Linux",
    mac: "macOS",
    pending: "The SHA-256 shows up here once the APK is published.",
  },
  notes: { title: "What's new in {version}" },
  footer: {
    madeBy: "Lumen is a Prism app.",
    privacy: "Lumen privacy policy",
    notMedical:
      "Lumen isn't a medical device. It organizes what you log and doesn't replace advice from the people who care for you.",
  },
};

export const lumenAndroidMessages: Record<Locale, LumenAndroidMessages> = { en, pt };

export const fill = (template: string, values: Record<string, string>) =>
  template.replace(/\{(\w+)\}/g, (_, key: string) => values[key] ?? `{${key}}`);
