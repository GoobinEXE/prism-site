import type { Locale } from "@/lib/i18n/locale";

export type LimboosBrand = "all" | "samsung" | "xiaomi" | "others";

export const LIMBOOS_BRANDS: LimboosBrand[] = ["all", "samsung", "xiaomi", "others"];

export type LimboosStep = { id: string; text: string };

export type LimboosBrandGuide = {
  label: string;
  intro: string;
  before?: LimboosStep[];
  open?: string;
  afterInstall?: LimboosStep[];
  note?: { title: string; body: string };
};

export type LimboosAndroidMessages = {
  studio: string;
  hero: {
    bannerAlt: string;
    kind: string;
    lead: string;
    download: string;
    soon: string;
    soonNote: string;
    requirement: string;
    apkTop: string;
    apkTopSoon: string;
    published: string;
    pending: string;
  };
  spec: {
    title: string;
    version: string;
    build: string;
    date: string;
    size: string;
    android: string;
    waiting: string;
  };
  nav: {
    label: string;
    notes: string;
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
    web: string;
    androidAnyway: string;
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
    brands: Record<LimboosBrand, LimboosBrandGuide>;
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
    certLabel: string;
    commandLead: string;
    linux: string;
    mac: string;
    pending: string;
  };
  notes: { title: string };
  footer: {
    madeBy: string;
    linksLabel: string;
    privacy: string;
    terms: string;
    support: string;
    web: string;
  };
};

const pt: LimboosAndroidMessages = {
  studio: "Catálogo da Dark Room",
  hero: {
    bannerAlt:
      "LimboOS aberto em um smartphone: uma fita cassete no topo da tela e uma conversa em terminal verde logo abaixo, sobre faixas laranja",
    kind: "Jogo · Mobile",
    lead: "Companheiro para sessões de RPG de mesa e ARG construído como um sistema operacional antigo. Navegue pelas pastas, consulte os arquivos da campanha e jogue diretamente na interface.",
    download: "Baixar o LimboOS para Android",
    soon: "Em breve",
    soonNote: "O arquivo de instalação será disponibilizado em breve nesta página.",
    requirement: "Requer Android {minAndroid} ou superior.",
    apkTop: "Disponível para",
    apkTopSoon: "Em breve para",
    published: "Publicado",
    pending: "Em breve",
  },
  spec: {
    title: "limboos.apk",
    version: "Versão",
    build: "Build",
    date: "Data",
    size: "Tamanho",
    android: "Android",
    waiting: "aguardando",
  },
  nav: {
    label: "Seções da página",
    notes: "Novidades",
  },
  desktop: {
    title: "Instale pelo seu aparelho Android",
    body: "Aponte a câmera do aparelho para o código QR para abrir esta página e seguir as instruções de instalação.",
    qrAlt: "Código QR com o endereço desta página",
  },
  ios: {
    title: "LimboOS para iPhone",
    body: "No iPhone, o LimboOS está disponível na App Store, onde a instalação e as atualizações são feitas automaticamente.",
    cta: "Baixar na App Store",
    web: "Abrir no navegador",
    androidAnyway: "Ver instruções de instalação no Android",
  },
  install: {
    title: "Instalação",
    lead: "Selecione o fabricante do seu aparelho para consultar as instruções correspondentes. A nomenclatura dos botões pode variar conforme a versão do Android; caso não encontre o termo exato, procure a opção equivalente.",
    tabsLabel: "Fabricante do aparelho",
    detected: "Seu aparelho",
    stepsLabel: "Instruções",
    steps: {
      download:
        "Toque em “Disponível para Android”, no início desta página. Por se tratar de um arquivo obtido fora da loja, o Chrome poderá exibir um alerta de segurança; nesse caso, toque em “Baixar mesmo assim”.",
      open: "Concluído o download, abra o arquivo pela notificação ou pelo aplicativo Arquivos, na pasta Downloads.",
      allow:
        "Caso o Android informe que não é possível instalar aplicativos desta origem, toque em “Configurações”, ative a opção “Permitir desta fonte” e retorne à instalação.",
      install: "Toque em “Instalar” e aguarde a conclusão.",
      protect:
        "Se o Play Protect exibir “App desconhecido” ou “Instalação bloqueada”, toque em “Mais detalhes” e, em seguida, em “Instalar mesmo assim”. O alerta é exibido porque o aplicativo não foi obtido pela Play Store.",
      done: "O LimboOS passará a constar na sua lista de aplicativos. Abra-o e acesse a sua conta. Se preferir, desative novamente a opção “Permitir desta fonte” nas configurações do Chrome.",
    },
    brands: {
      all: {
        label: "Todos os fabricantes",
        intro:
          "Procedimento padrão, realizado pelo Chrome e compatível com a maioria dos aparelhos Android.",
      },
      samsung: {
        label: "Samsung",
        intro:
          "Nos aparelhos Galaxy, verifique uma configuração de segurança da Samsung antes de iniciar a instalação.",
        before: [
          {
            id: "autoblocker",
            text: "Acesse Configurações › Segurança e privacidade e verifique se o Bloqueador automático está ativado. Quando ativo, ele impede a instalação de aplicativos obtidos fora da loja. Desative-o, instale o LimboOS e, se desejar, ative-o novamente em seguida.",
          },
        ],
        open: "Concluído o download, abra o arquivo pela notificação ou pelo aplicativo Meus arquivos, na pasta Downloads.",
      },
      xiaomi: {
        label: "Xiaomi, Redmi e POCO",
        intro:
          "No HyperOS e no MIUI, o sistema realiza uma verificação própria antes de concluir a instalação.",
        open: "Concluído o download, abra o arquivo pela notificação ou pelo Gerenciador de arquivos, na pasta Downloads.",
        afterInstall: [
          {
            id: "scan",
            text: "O sistema executará uma verificação de segurança, que pode incluir uma contagem regressiva. Aguarde o término e toque em “Continuar” ou em “Instalar mesmo assim”.",
          },
        ],
        note: {
          title: "Solicitações adicionais do sistema",
          body: "Em alguns aparelhos, o sistema solicita o acesso à conta Xiaomi para autorizar a instalação ou a desativação do “Modo de segurança” nas configurações de privacidade. Atenda apenas ao necessário para instalar o LimboOS; as demais proteções podem permanecer ativas.",
        },
      },
      others: {
        label: "Motorola, Pixel e outros",
        intro:
          "Aparelhos Motorola, Google Pixel e da maioria dos demais fabricantes seguem o procedimento padrão, sem etapas adicionais.",
      },
    },
  },
  update: {
    title: "Atualizações",
    lead: "Sempre que uma nova versão for lançada, o LimboOS exibirá um aviso e direcionará você para esta página.",
    steps: [
      "Baixe a nova versão pelo botão no início desta página.",
      "Instale-a diretamente sobre a versão atual do aplicativo, sem desinstalar a anterior.",
    ],
    footnote:
      "O seu progresso fica salvo na conta e permanece preservado mesmo em caso de reinstalação. Ainda assim, o procedimento recomendado para atualizar é instalar a nova versão sobre a atual, o que preserva a sessão ativa, as permissões e as notificações no Android.",
    conflict: "Caso seja exibida a mensagem “conflito com um pacote existente”, consulte as",
    conflictLink: "Perguntas frequentes",
  },
  problems: {
    title: "Perguntas frequentes",
    items: [
      {
        q: "É seguro instalar o LimboOS por esta página?",
        a: "Sim. Esta é a página oficial de distribuição do LimboOS para Android. Como o arquivo é fornecido diretamente fora da Google Play Store, o navegador e o sistema exibem alertas padrão de segurança. Para confirmar a autenticidade do arquivo baixado, compare o código SHA-256 dele com o valor publicado na seção Verificação de integridade.",
      },
      {
        q: "Perco o meu progresso se desinstalar o aplicativo?",
        a: "Não. O progresso fica vinculado à sua conta e é sincronizado novamente ao fazer login. Para atualizar o aplicativo, porém, basta instalar a nova versão sobre a atual, sem desinstalar.",
      },
      {
        q: "Como fico sabendo quando há uma nova versão disponível?",
        a: "Quando uma atualização é lançada, o próprio LimboOS exibe um aviso e direciona você para esta página.",
      },
      {
        q: "O LimboOS está disponível para iPhone?",
        a: "Sim. No iPhone, o LimboOS é distribuído oficialmente pela App Store, onde a instalação e as atualizações ocorrem de forma automática. Também é possível utilizá-lo pelo navegador em limboos.web.app, com a mesma conta.",
      },
      {
        q: "Quais versões do Android são compatíveis com o LimboOS?",
        a: "O LimboOS requer Android {minAndroid} ou superior. Versões anteriores do sistema não são suportadas.",
      },
      {
        q: "Por que aparece “App não instalado” ou “conflito com um pacote existente”?",
        a: "Essa mensagem aparece quando já existe no dispositivo uma versão do LimboOS assinada com outra chave, como uma compilação de teste. Desinstale a versão anterior e instale o arquivo desta página. O progresso permanece salvo na sua conta e será restaurado ao entrar novamente.",
      },
      {
        q: "O arquivo foi baixado com a extensão .bin ou sem extensão. Como resolver?",
        a: "Navegadores internos de aplicativos como Instagram e WhatsApp podem alterar o formato do arquivo durante o download. Copie o endereço desta página, abra-o diretamente no Google Chrome e refaça o download.",
      },
      {
        q: "O Google Play Protect bloqueou ou removeu o aplicativo. O que fazer?",
        a: "O alerta ocorre porque o aplicativo foi obtido fora da Play Store. Repita a instalação seguindo o guia acima e, quando o aviso do Play Protect for exibido, toque em “Mais detalhes” e confirme em “Instalar mesmo assim” ou selecione a opção para manter o aplicativo.",
      },
      {
        q: "A opção de instalar não aparece ou está bloqueada. Como resolver?",
        a: "Alguns fabricantes ativam travas extras para instalações fora da loja. Em dispositivos Samsung, desative temporariamente o Bloqueador automático em Configurações › Segurança e privacidade. Em dispositivos Xiaomi, Redmi e POCO, verifique o Modo de segurança nas configurações de privacidade. O procedimento detalhado está na seção Instalação.",
      },
    ],
  },
  verify: {
    title: "Verificação de integridade",
    lead: "Para confirmar que o arquivo obtido corresponde ao publicado nesta página, compare o código SHA-256 do arquivo com o valor abaixo.",
    hashLabel: "SHA-256 da versão {version}",
    certLabel: "Certificado de assinatura (SHA-256)",
    commandLead:
      "Em um computador, abra o terminal na pasta em que o arquivo foi salvo e execute o comando correspondente ao seu sistema:",
    linux: "Linux",
    mac: "macOS",
    pending: "O código será exibido assim que o arquivo for publicado.",
  },
  notes: { title: "Novidades da versão {version}" },
  footer: {
    madeBy: "LimboOS é um jogo da Dark Room.",
    linksLabel: "Links do LimboOS",
    privacy: "Privacidade",
    terms: "Termos",
    support: "Suporte",
    web: "Usar no navegador",
  },
};

const en: LimboosAndroidMessages = {
  studio: "Dark Room catalog",
  hero: {
    bannerAlt:
      "LimboOS open on a smartphone: a cassette tape at the top of the screen and a green terminal conversation below it, over orange stripes",
    kind: "Game · Mobile",
    lead: "A companion for tabletop RPG and ARG sessions built as a vintage operating system. Browse folders, inspect campaign files and play directly inside the interface.",
    download: "Download LimboOS for Android",
    soon: "Coming soon",
    soonNote: "The installation file will be available on this page soon.",
    requirement: "Requires Android {minAndroid} or later.",
    apkTop: "Get it for",
    apkTopSoon: "Coming soon for",
    published: "Published",
    pending: "Coming soon",
  },
  spec: {
    title: "limboos.apk",
    version: "Version",
    build: "Build",
    date: "Date",
    size: "Size",
    android: "Android",
    waiting: "pending",
  },
  nav: {
    label: "Page sections",
    notes: "What's new",
  },
  desktop: {
    title: "Install from your Android device",
    body: "Point your device's camera at the QR code to open this page and follow the installation instructions.",
    qrAlt: "QR code with this page's address",
  },
  ios: {
    title: "LimboOS for iPhone",
    body: "On iPhone, LimboOS is available on the App Store, where installation and updates are handled automatically.",
    cta: "Download on the App Store",
    web: "Open in browser",
    androidAnyway: "View Android installation instructions",
  },
  install: {
    title: "Installation",
    lead: "Select your device's manufacturer to view the corresponding instructions. Button labels may vary by Android version; if you cannot find the exact term, look for the equivalent option.",
    tabsLabel: "Device manufacturer",
    detected: "Your device",
    stepsLabel: "Instructions",
    steps: {
      download:
        "Tap “Get it for Android” at the top of this page. Because the file is obtained outside the store, Chrome may display a security alert; if so, tap “Download anyway”.",
      open: "Once the download is complete, open the file from the notification or from the Files app, in the Downloads folder.",
      allow:
        "If Android reports that apps from this source cannot be installed, tap “Settings”, enable “Allow from this source” and return to the installation.",
      install: "Tap “Install” and wait for the installation to complete.",
      protect:
        "If Play Protect displays “Unknown app” or “Install blocked”, tap “More details” and then “Install anyway”. The alert appears because the app was not obtained from the Play Store.",
      done: "LimboOS will then appear in your app list. Open it and sign in to your account. If you prefer, disable “Allow from this source” in Chrome's settings again.",
    },
    brands: {
      all: {
        label: "All manufacturers",
        intro:
          "The standard procedure, carried out in Chrome and compatible with most Android devices.",
      },
      samsung: {
        label: "Samsung",
        intro:
          "On Galaxy devices, check one of Samsung's security settings before starting the installation.",
        before: [
          {
            id: "autoblocker",
            text: "Go to Settings › Security and privacy and check whether Auto Blocker is enabled. When active, it prevents the installation of apps obtained outside the store. Disable it, install LimboOS and, if you wish, enable it again afterwards.",
          },
        ],
        open: "Once the download is complete, open the file from the notification or from the My Files app, in the Downloads folder.",
      },
      xiaomi: {
        label: "Xiaomi, Redmi and POCO",
        intro:
          "On HyperOS and MIUI, the system performs its own check before completing the installation.",
        open: "Once the download is complete, open the file from the notification or from File Manager, in the Downloads folder.",
        afterInstall: [
          {
            id: "scan",
            text: "The system will run a security check, which may include a countdown. Wait for it to finish and tap “Continue” or “Install anyway”.",
          },
        ],
        note: {
          title: "Additional system requests",
          body: "On some devices, the system asks you to sign in to a Xiaomi account to authorize the installation, or to disable “Security mode” in the privacy settings. Complete only what is required to install LimboOS; your other protections may remain active.",
        },
      },
      others: {
        label: "Motorola, Pixel and others",
        intro:
          "Motorola, Google Pixel and most other manufacturers follow the standard procedure, with no additional steps.",
      },
    },
  },
  update: {
    title: "Updates",
    lead: "Whenever a new version is released, LimboOS will display a notice and direct you to this page.",
    steps: [
      "Download the new version using the button at the top of this page.",
      "Install it directly over the current version of the app, without uninstalling the previous one.",
    ],
    footnote:
      "Your progress is saved to your account and remains intact even if you reinstall. Installing the new version over the existing app is still the recommended update procedure, which preserves your active session, permissions, and notifications on Android.",
    conflict: "If the message “conflicts with an existing package” appears, see the",
    conflictLink: "Frequently asked questions",
  },
  problems: {
    title: "Frequently asked questions",
    items: [
      {
        q: "Is it safe to install LimboOS from this page?",
        a: "Yes. This is the official Android distribution page for LimboOS. Because the file is provided directly outside the Google Play Store, your browser and operating system display standard security warnings. To verify the authenticity of the downloaded file, compare its SHA-256 hash with the value published in the Integrity check section.",
      },
      {
        q: "Do I lose my progress if I uninstall the app?",
        a: "No. Your progress is tied to your account and syncs back when you sign in again. To update the app, however, simply install the new version over the existing one without uninstalling.",
      },
      {
        q: "How will I know when a new version is available?",
        a: "When an update is released, LimboOS displays a notice inside the app and directs you to this page.",
      },
      {
        q: "Is LimboOS available for iPhone?",
        a: "Yes. On iPhone, LimboOS is distributed officially through the App Store, where installation and updates are handled automatically. You can also use it in your browser at limboos.web.app with the same account.",
      },
      {
        q: "Which Android versions are supported by LimboOS?",
        a: "LimboOS requires Android {minAndroid} or later. Earlier versions of Android are not supported.",
      },
      {
        q: "Why does it say “App not installed” or “conflicts with an existing package”?",
        a: "This message appears when a build of LimboOS signed with a different key, such as a test build, is already installed on your device. Uninstall the existing version and install the file from this page. Your progress remains saved to your account and will return once you sign in.",
      },
      {
        q: "The file was downloaded as .bin or without an extension. How do I fix it?",
        a: "In-app browsers such as Instagram's or WhatsApp's can alter the file format during download. Copy this page's link, open it directly in Google Chrome, and download the file again.",
      },
      {
        q: "Google Play Protect blocked or removed the app. What should I do?",
        a: "This alert appears because the app was obtained outside the Play Store. Repeat the installation using the guide above and, when the Play Protect prompt appears, tap “More details” and confirm “Install anyway”, or select the option to keep the app.",
      },
      {
        q: "The install option does not appear or is blocked. How do I fix it?",
        a: "Some manufacturers enable extra restrictions for apps installed outside the store. On Samsung devices, temporarily disable Auto Blocker in Settings › Security and privacy. On Xiaomi, Redmi, and POCO devices, check Security mode in privacy settings. Full instructions are available in the Installation section.",
      },
    ],
  },
  verify: {
    title: "Integrity check",
    lead: "To confirm that the file you obtained matches the one published on this page, compare its SHA-256 code with the value below.",
    hashLabel: "SHA-256 for version {version}",
    certLabel: "Signing certificate (SHA-256)",
    commandLead:
      "On a computer, open the terminal in the folder where the file was saved and run the command for your system:",
    linux: "Linux",
    mac: "macOS",
    pending: "The code will be displayed as soon as the file is published.",
  },
  notes: { title: "What's new in version {version}" },
  footer: {
    madeBy: "LimboOS is a Dark Room game.",
    linksLabel: "LimboOS links",
    privacy: "Privacy",
    terms: "Terms",
    support: "Support",
    web: "Use in browser",
  },
};

export const limboosAndroidMessages: Record<Locale, LimboosAndroidMessages> = {
  en,
  pt,
};
