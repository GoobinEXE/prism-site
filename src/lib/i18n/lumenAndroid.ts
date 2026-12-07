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
      "Tela inicial do Lumen em um smartphone, sobre a onda teal do símbolo, ao lado do avião de papel laranja",
    lead: "O Lumen reúne rotina, humor, foco, medicação e sono em um único aplicativo. Antes de cada consulta, ele organiza um resumo do que você registrou. Todos os dados permanecem armazenados exclusivamente no seu aparelho.",
    version: "Versão {version} · {date}",
    pendingVersion: "Versão {version} · em breve",
    download: "Baixar o Lumen para Android",
    soon: "Em breve",
    soonNote:
      "O arquivo de instalação será disponibilizado em breve nesta página.",
    requirement: "Requer Android 8.0 ou superior.",
    apkTop: "Disponível para",
    apkTopSoon: "Em breve para",
  },
  desktop: {
    title: "Instale pelo seu aparelho Android",
    body: "Aponte a câmera do aparelho para o código QR para abrir esta página e seguir as instruções de instalação.",
    qrAlt: "Código QR com o endereço desta página",
  },
  ios: {
    title: "Lumen para iPhone",
    body: "No iPhone, o Lumen está disponível na App Store, onde a instalação e as atualizações são feitas automaticamente.",
    cta: "Baixar na App Store",
    noLink:
      "O link da App Store será disponibilizado em breve. Enquanto isso, procure por “Lumen” na App Store.",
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
      done: "O Lumen passará a constar na sua lista de aplicativos. Se preferir, desative novamente a opção “Permitir desta fonte” nas configurações do Chrome.",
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
            text: "Acesse Configurações › Segurança e privacidade e verifique se o Bloqueador automático está ativado. Quando ativo, ele impede a instalação de aplicativos obtidos fora da loja. Desative-o, instale o Lumen e, se desejar, ative-o novamente em seguida.",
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
          body: "Em alguns aparelhos, o sistema solicita o acesso à conta Xiaomi para autorizar a instalação ou a desativação do “Modo de segurança” nas configurações de privacidade. Atenda apenas ao necessário para instalar o Lumen; as demais proteções podem permanecer ativas.",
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
    lead: "Sempre que uma nova versão for lançada, o Lumen exibirá um aviso e direcionará você para esta página.",
    steps: [
      "Baixe a nova versão pelo botão no início desta página.",
      "Instale-a sobre a versão atual do aplicativo.*",
    ],
    footnote:
      "* Não é necessário desinstalar a versão anterior. A desinstalação remove do aparelho todos os dados armazenados no Lumen.",
    conflict:
      "Caso seja exibida a mensagem “conflito com um pacote existente”, consulte as",
    conflictLink: "Perguntas frequentes",
  },
  problems: {
    title: "Perguntas frequentes",
    items: [
      {
        q: "É seguro instalar o Lumen por esta página?",
        a: "Sim. Esta é a página oficial de distribuição do Lumen para Android. Como o arquivo é fornecido diretamente fora da Google Play Store, o navegador e o sistema exibem alertas padrão de segurança. Para confirmar a autenticidade do arquivo baixado, compare o código SHA-256 dele com o valor publicado na seção Verificação de integridade.",
      },
      {
        q: "Onde ficam armazenados os meus dados e como faço backup?",
        a: "Todos os registros feitos no Lumen ficam armazenados exclusivamente no seu dispositivo. Antes de trocar de aparelho, restaurar o sistema ou desinstalar o aplicativo, exporte uma cópia dos seus dados em Ajustes › Exportar dados.",
      },
      {
        q: "Preciso desinstalar o Lumen para instalar uma atualização?",
        a: "Não. Basta baixar a nova versão nesta página e instalá-la sobre o aplicativo atual. Desinstalar o Lumen remove permanentemente os dados salvos no dispositivo.",
      },
      {
        q: "Como fico sabendo quando há uma nova versão disponível?",
        a: "Quando uma atualização é lançada, o próprio Lumen exibe um aviso e direciona você para esta página. Caso prefira não receber esse alerta, é possível desativá-lo em Ajustes.",
      },
      {
        q: "O Lumen está disponível para iPhone?",
        a: "Sim. No iPhone, o Lumen é distribuído oficialmente pela App Store, onde a instalação e as atualizações ocorrem de forma automática.",
      },
      {
        q: "Quais versões do Android são compatíveis com o Lumen?",
        a: "O Lumen requer Android 8.0 ou superior. Versões anteriores do sistema não são suportadas.",
      },
      {
        q: "Por que aparece “App não instalado” ou “conflito com um pacote existente”?",
        a: "Essa mensagem aparece quando já existe no dispositivo uma versão do Lumen instalada por outra origem, como a Play Store. Para substituí-la pela versão oficial desta página, exporte seus dados em Ajustes › Exportar dados, desinstale a versão anterior e faça a nova instalação.",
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
    commandLead:
      "Em um computador, abra o terminal na pasta em que o arquivo foi salvo e execute o comando correspondente ao seu sistema:",
    linux: "Linux",
    mac: "macOS",
    pending: "O código será exibido assim que o arquivo for publicado.",
  },
  notes: { title: "Novidades da versão {version}" },
  footer: {
    madeBy: "Lumen é um aplicativo Prism.",
    privacy: "Política de privacidade do Lumen",
    notMedical:
      "O Lumen não é um dispositivo médico. O aplicativo auxilia na organização das informações registradas e não substitui a orientação de profissionais de saúde.",
  },
};

const en: LumenAndroidMessages = {
  hero: {
    bannerAlt:
      "Lumen's Home screen on a smartphone, over the teal wave of the logo, beside the orange paper plane",
    lead: "Lumen brings routine, mood, focus, medication and sleep together in a single app. Before each appointment, it prepares a summary of what you have recorded. All data is stored exclusively on your device.",
    version: "Version {version} · {date}",
    pendingVersion: "Version {version} · coming soon",
    download: "Download Lumen for Android",
    soon: "Coming soon",
    soonNote: "The installation file will be available on this page soon.",
    requirement: "Requires Android 8.0 or later.",
    apkTop: "Get it for",
    apkTopSoon: "Coming soon for",
  },
  desktop: {
    title: "Install from your Android device",
    body: "Point your device's camera at the QR code to open this page and follow the installation instructions.",
    qrAlt: "QR code with this page's address",
  },
  ios: {
    title: "Lumen for iPhone",
    body: "On iPhone, Lumen is available on the App Store, where installation and updates are handled automatically.",
    cta: "Download on the App Store",
    noLink:
      "The App Store link will be available soon. In the meantime, search for “Lumen” on the App Store.",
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
      done: "Lumen will then appear in your app list. If you prefer, disable “Allow from this source” in Chrome's settings again.",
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
            text: "Go to Settings › Security and privacy and check whether Auto Blocker is enabled. When active, it prevents the installation of apps obtained outside the store. Disable it, install Lumen and, if you wish, enable it again afterwards.",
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
          body: "On some devices, the system asks you to sign in to a Xiaomi account to authorize the installation, or to disable “Security mode” in the privacy settings. Complete only what is required to install Lumen; your other protections may remain active.",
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
    lead: "Whenever a new version is released, Lumen will display a notice and direct you to this page.",
    steps: [
      "Download the new version using the button at the top of this page.",
      "Install it over the current version of the app.*",
    ],
    footnote:
      "* There is no need to uninstall the previous version. Uninstalling removes all data stored in Lumen from the device.",
    conflict:
      "If the message “conflicts with an existing package” appears, see the",
    conflictLink: "Frequently asked questions",
  },
  problems: {
    title: "Frequently asked questions",
    items: [
      {
        q: "Is it safe to install Lumen from this page?",
        a: "Yes. This is the official Android distribution page for Lumen. Because the file is provided directly outside the Google Play Store, your browser and operating system display standard security warnings. To verify the authenticity of the downloaded file, compare its SHA-256 hash with the value published in the Integrity check section.",
      },
      {
        q: "Where is my data stored and how do I back it up?",
        a: "All records you create in Lumen are stored exclusively on your device. Before switching devices, resetting your phone, or uninstalling the app, export a copy of your data in Settings › Export data.",
      },
      {
        q: "Do I need to uninstall Lumen to install an update?",
        a: "No. Download the new version from this page and install it over the existing app. Uninstalling Lumen permanently removes all data saved on your device.",
      },
      {
        q: "How will I know when a new version is available?",
        a: "When an update is released, Lumen displays a notice inside the app and directs you to this page. If you prefer not to receive update alerts, you can disable them in Settings.",
      },
      {
        q: "Is Lumen available for iPhone?",
        a: "Yes. On iPhone, Lumen is distributed officially through the App Store, where installation and updates are handled automatically.",
      },
      {
        q: "Which Android versions are supported by Lumen?",
        a: "Lumen requires Android 8.0 or later. Earlier versions of Android are not supported.",
      },
      {
        q: "Why does it say “App not installed” or “conflicts with an existing package”?",
        a: "This message appears when a version of Lumen installed from another source, such as the Play Store, is already on your device. To switch to the official version from this page, export your data in Settings › Export data, uninstall the existing version, and install again.",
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
    commandLead:
      "On a computer, open the terminal in the folder where the file was saved and run the command for your system:",
    linux: "Linux",
    mac: "macOS",
    pending: "The code will be displayed as soon as the file is published.",
  },
  notes: { title: "What's new in version {version}" },
  footer: {
    madeBy: "Lumen is a Prism app.",
    privacy: "Lumen privacy policy",
    notMedical:
      "Lumen is not a medical device. The app helps organize the information you record and does not replace guidance from health professionals.",
  },
};

export const lumenAndroidMessages: Record<Locale, LumenAndroidMessages> = {
  en,
  pt,
};

export const fill = (template: string, values: Record<string, string>) =>
  template.replace(/\{(\w+)\}/g, (_, key: string) => values[key] ?? `{${key}}`);
