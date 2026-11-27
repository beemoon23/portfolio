const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
toggle?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});
nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  toggle?.setAttribute("aria-expanded", "false");
}));
const yearNode = document.querySelector("#year");
if (yearNode) yearNode.textContent = new Date().getFullYear();
const observer = "IntersectionObserver" in window ? new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 }) : null;
document.querySelectorAll(".reveal").forEach(item => {
  if (observer) observer.observe(item);
  else item.classList.add("visible");
});

// Interações da interface SoutoTech: árvore de talentos e diário de missões.
const detailDialog = document.querySelector("#detail-dialog");
const dialogTitle = document.querySelector("#dialog-title");
const dialogKicker = document.querySelector("#dialog-kicker");
const dialogDescription = document.querySelector("#dialog-description");
const dialogFacts = document.querySelector("#dialog-facts");
const dialogLink = document.querySelector("#dialog-link");

const detailContent = {
  talents: {
    support: {
      kicker: "ESPECIALIZAÇÃO / 01",
      title: "Suporte & Operações",
      description: "Atuação voltada a manter pessoas e ambientes de tecnologia funcionando: entender o problema, investigar a causa e orientar a solução.",
      facts: ["Atendimento e suporte a usuários", "Diagnóstico de hardware e software", "Rotinas de sustentação de ambientes", "Windows e ferramentas de linha de comando"]
    },
    network: {
      kicker: "ESPECIALIZAÇÃO / 02",
      title: "Redes & Infraestrutura",
      description: "Interesse e prática em conectividade, disponibilidade de serviços e acompanhamento de infraestrutura.",
      facts: ["Fundamentos TCP/IP, DNS e DHCP", "Monitoramento de dispositivos e serviços", "Diagnóstico de conectividade", "Projeto relacionado: Netwatch"]
    },
    automation: {
      kicker: "ESPECIALIZAÇÃO / 03",
      title: "Automação & Integração",
      description: "Construção de ferramentas que conectam sistemas e simplificam processos operacionais.",
      facts: ["Node.js e JavaScript", "Integrações por APIs REST", "Integração WhatsApp e GLPI no projeto Luna", "Automação de rotinas"]
    },
    development: {
      kicker: "ESPECIALIZAÇÃO / 04",
      title: "Desenvolvimento",
      description: "Desenvolvimento de projetos próprios para resolver necessidades reais, explorando aplicações web e desktop.",
      facts: ["JavaScript, HTML e CSS", "C# e .NET", "Git e GitHub", "Docker em ambientes de desenvolvimento"]
    }
  },
  projects: {
    luna: {
      kicker: "MISSÃO 01 / AUTOMAÇÃO",
      title: "Luna — Assistente de atendimento",
      description: "Bot de WhatsApp integrado ao GLPI para apoiar a abertura e o acompanhamento de chamados. O projeto trabalha com fluxos de atendimento, integração via API e regras de encaminhamento.",
      facts: ["Node.js", "WhatsApp / Baileys", "GLPI 11 e API", "Projeto em evolução contínua"],
      link: "https://github.com/beemoon23/botglpiwhatsapp",
      linkLabel: "Abrir repositório da Luna"
    },
    netwatch: {
      kicker: "MISSÃO 02 / INFRAESTRUTURA",
      title: "Netwatch — Monitor de rede",
      description: "Painel de monitoramento para acompanhar dispositivos e serviços da infraestrutura, combinando verificações de conectividade, testes TCP e visualização de eventos.",
      facts: ["Node.js", "Verificações ICMP e TCP", "Dashboard web", "Projeto em evolução"],
      link: "https://github.com/beemoon23/netwatch",
      linkLabel: "Abrir repositório do Netwatch"
    },
    enchantdesk: {
      kicker: "MISSÃO 04 / SUPORTE REMOTO",
      title: "EnchantDesk — Suporte remoto",
      description: "Ferramenta de suporte remoto com três componentes: agente na máquina atendida, servidor hub e visualizador desktop. O acesso exige que a pessoa na máquina remota aceite a solicitação antes de iniciar a captura e o controle. O README também documenta transferência de arquivos e compartilhamento de área de transferência.",
      facts: ["Node.js", "Electron", "WebSocket", "Consentimento explícito", "Transferência de arquivos"],
      link: "https://github.com/beemoon23/enchantdesk",
      linkLabel: "Abrir repositório do EnchantDesk"
    },
    snowtoolkit: {
      kicker: "MISSÃO 05 / ADMINISTRAÇÃO WINDOWS",
      title: "SnowToolkit — Caixa de ferramentas",
      description: "Aplicativo Windows criado por Guilherme Souto, com painel de CPU, memória, disco e rede; ferramentas de diagnóstico, reparo, gerenciamento de espaço e otimização. O projeto documenta modo Simular, ponto de restauração e avisos para operações que alteram o sistema.",
      facts: ["Go", "WebView2", "Windows", "18 páginas de ferramentas", "Build e releases automatizados"],
      link: "https://github.com/beemoon23/SnowToolkit/releases/latest",
      linkLabel: "Ver releases do SnowToolkit"
    },
    snowdownloader: {
      kicker: "MISSÃO 06 / MÍDIA & CONVERSÃO",
      title: "SnowDownloader — Downloads e conversão",
      description: "Aplicativo Windows com interface própria para gerenciar downloads de fontes compatíveis e converter arquivos locais entre formatos de vídeo e áudio. Utiliza yt-dlp e FFmpeg, com fila, histórico, opções avançadas e atualização automática. Use somente para conteúdo próprio ou cujo download você esteja autorizado a realizar.",
      facts: ["Go", "yt-dlp", "FFmpeg", "Fila de downloads", "Conversão de formatos"],
      link: "https://github.com/beemoon23/SnowDownloader/releases/latest",
      linkLabel: "Ver releases do SnowDownloader"
    },
    snowshot: {
      kicker: "MISSÃO 07 / PRODUTIVIDADE",
      title: "SnowShot — Captura de tela",
      description: "Aplicativo Windows para capturar regiões, monitores ou a janela ativa. Inclui atalhos globais, editor com setas, retângulos, destaque, desfoque, texto e numeração, além de bandeja do sistema e histórico de capturas.",
      facts: ["Go", "Windows API", "Atalhos globais", "Editor de imagens", "Bandeja do sistema"],
      link: "https://github.com/beemoon23/SnowShot/releases/latest",
      linkLabel: "Ver releases do SnowShot"
    },
    battery: {
      kicker: "MISSÃO 03 / WINDOWS",
      title: "BatteryTray — Monitor de bateria",
      description: "Aplicativo para Windows 11 desenvolvido em .NET, com foco em exibir o estado de bateria de dispositivos e periféricos. A compatibilidade depende das informações que cada dispositivo disponibiliza ao sistema.",
      facts: ["C# e .NET 8", "Windows 11 x64", "Aplicação na área de notificação", "Protótipo em desenvolvimento"],
      link: "https://github.com/beemoon23",
      linkLabel: "Ver perfil e repositórios"
    }
  }
};

function openDetail(data, category) {
  if (!detailDialog || !data) return;
  dialogKicker.textContent = data.kicker || category;
  dialogTitle.textContent = data.title;
  dialogDescription.textContent = data.description;
  dialogFacts.replaceChildren(...data.facts.map(item => {
    const fact = document.createElement("span");
    fact.className = "dialog-fact";
    fact.textContent = item;
    return fact;
  }));
  dialogLink.href = data.link || "#";
  dialogLink.hidden = !data.link;
  dialogLink.textContent = data.linkLabel || "Ver projetos no GitHub ↗";
  if (typeof detailDialog.showModal === "function") detailDialog.showModal();
  else detailDialog.setAttribute("open", "");
}

document.querySelectorAll("[data-talent]").forEach(button => {
  button.addEventListener("click", () => openDetail(detailContent.talents[button.dataset.talent], "ESPECIALIZAÇÃO"));
});
document.querySelectorAll("[data-project]").forEach(button => {
  button.addEventListener("click", () => openDetail(detailContent.projects[button.dataset.project], "MISSÃO"));
});
document.querySelector(".dialog-close")?.addEventListener("click", () => detailDialog?.close());
detailDialog?.addEventListener("click", event => {
  if (event.target === detailDialog) detailDialog.close();
});
