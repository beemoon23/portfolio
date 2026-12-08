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
const dialogSections = document.querySelector("#dialog-sections");
const dialogLink = document.querySelector("#dialog-link");

const detailContent = {talents: {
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
  projects:{"luna":{"kicker":"MISSÃO 01 / AUTOMAÇÃO","title":"Luna — Assistente de atendimento","description":"Assistente de atendimento interno pelo WhatsApp, integrada ao GLPI. O projeto organiza a abertura de solicitações e dá continuidade ao acompanhamento até a resolução, reduzindo a fragmentação entre conversa e registro de suporte. Também alerta a equipe sobre avaliações baixas (notas 1 ou 2) e chamados críticos, com verificação de SLA e avaliação de 1 a 5 após a resolução.","facts":["Node.js 20+","WhatsApp com Baileys","GLPI REST API","Armazenamento JSON e serviço Linux","Alertas de avaliações baixas (notas 1 e 2)","Alertas de chamados críticos e SLA"],"sections":[{"title":"Contexto","body":"Solicitações recebidas por mensagens podem ficar dispersas e difíceis de acompanhar. A Luna foi concebida para transformar a conversa em um fluxo de atendimento estruturado."},{"title":"Abordagem","body":"A pessoa percorre um fluxo guiado no WhatsApp. A aplicação registra a solicitação no GLPI, organiza informações de categoria e área e oferece consultas e acompanhamento de status."},{"title":"Componentes","body":"Integração com a API REST do GLPI, camada de conversa via Baileys, regras de roteamento e execução contínua em Linux com systemd."},{"title":"Aprendizados","body":"Integração entre sistemas, desenho de fluxos conversacionais, controle de acesso, resiliência de processos e organização de filas de atendimento."}],"link":"","linkLabel":"Projeto interno · repositório privado"},"netwatch":{"kicker":"MISSÃO 02 / INFRAESTRUTURA","title":"Netwatch — Monitoramento de rede","description":"Painel de monitoramento para acompanhar disponibilidade e instabilidade de dispositivos e serviços. Reúne verificações de conectividade, testes TCP e visualização de eventos em uma interface web.","facts":["Node.js 18+","ICMP e TCP","Dashboard web integrado","Topologia com relações de uplink"],"sections":[{"title":"Contexto","body":"Em uma infraestrutura distribuída, uma queda de conectividade pode gerar vários sintomas simultâneos. É importante distinguir falhas reais de perdas pontuais e identificar a origem provável."},{"title":"Abordagem","body":"O monitor combina rodadas de verificação, limiares de falha e estado de instabilidade. Uma verificação de referência ajuda a evitar que uma falha de conectividade do próprio monitor seja interpretada como queda geral."},{"title":"Componentes","body":"Monitor ICMP, checagens TCP para serviços, painel web, histórico de eventos e relações pai/filho entre equipamentos para representar dependências de uplink."},{"title":"Aprendizados","body":"Observabilidade de infraestrutura, tratamento de falsos positivos, modelagem de dependências, monitoramento de serviços e construção de dashboards operacionais."}],"link":"https://github.com/beemoon23/netwatch","linkLabel":"Abrir repositório público do Netwatch"},"battery":{"kicker":"MISSÃO 03 / WINDOWS","title":"BatteryTray — Monitor de bateria","description":"Protótipo de aplicativo para Windows 11, desenvolvido em .NET, com foco em exibir informações de bateria de dispositivos e periféricos conectados.","facts":["C# e .NET 8","Windows 11 x64","Aplicação na área de notificação","Protótipo em desenvolvimento"],"sections":[{"title":"Contexto","body":"Alguns periféricos conectados por receptores USB não disponibilizam o nível de bateria por interfaces padronizadas do Windows, o que torna a detecção um desafio."},{"title":"Abordagem","body":"O projeto investiga os caminhos de identificação e leitura de informações expostas pelo sistema e pelos dispositivos, respeitando as limitações de cada fabricante."},{"title":"Estado atual","body":"É um protótipo pessoal. A compatibilidade varia conforme o dispositivo e as informações que ele disponibiliza; não é apresentada como compatibilidade universal."},{"title":"Aprendizados","body":"Desenvolvimento desktop em .NET, integração com recursos do Windows e investigação de dispositivos HID."}],"link":"https://github.com/beemoon23/BatteryTray","linkLabel":"Abrir repositório do BatteryTray"},"enchantdesk":{"kicker":"MISSÃO 04 / SUPORTE REMOTO","title":"EnchantDesk — Suporte remoto","description":"Ferramenta de suporte remoto com agente na máquina atendida, servidor intermediário e aplicativo visualizador. A conexão exige consentimento explícito antes de iniciar a captura e o controle.","facts":["Node.js","Electron","WebSocket","Consentimento obrigatório","Transferência de arquivos e clipboard"],"sections":[{"title":"Arquitetura","body":"O agente estabelece comunicação com um hub Linux. O visualizador desktop conecta ao hub e solicita acesso à máquina identificada."},{"title":"Privacidade e controle","body":"A pessoa na máquina atendida precisa aceitar a solicitação antes de qualquer captura de tela começar."},{"title":"Recursos","body":"Streaming de tela, controle de mouse e teclado, transferência de arquivos nos dois sentidos, sincronização de área de transferência e registro de conexões."},{"title":"Aprendizados","body":"Comunicação em tempo real, arquitetura cliente-servidor, aplicações desktop e desenho de fluxos de acesso com consentimento."}],"link":"https://github.com/beemoon23/enchantdesk","linkLabel":"Abrir repositório público do EnchantDesk"},"snowtoolkit":{"kicker":"MISSÃO 05 / ADMINISTRAÇÃO WINDOWS","title":"SnowToolkit — Caixa de ferramentas","description":"Aplicativo Windows em Go que reúne monitoramento do sistema, diagnóstico, reparo, gerenciamento de espaço e ferramentas de administração em uma interface desktop.","facts":["Go","WebView2","18 páginas de ferramentas","Modo Simular e ponto de restauração","Build e releases automatizados"],"sections":[{"title":"Objetivo","body":"Concentrar tarefas comuns de diagnóstico e manutenção do Windows em uma ferramenta única, com interface acessível."},{"title":"Recursos","body":"Painel de CPU, memória, disco e rede; mapa de espaço; ferramentas de rede e segurança; reparo SFC/DISM e opções de otimização."},{"title":"Cuidados","body":"O projeto documenta modo Simular, ponto de restauração e avisos para operações que alteram o sistema. Algumas ações não têm desfazer, portanto exigem atenção."},{"title":"Aprendizados","body":"Go para desktop, integração com WebView2, automação de build e publicação de releases."}],"link":"https://github.com/beemoon23/SnowToolkit","linkLabel":"Abrir repositório público do SnowToolkit"},"snowdownloader":{"kicker":"MISSÃO 06 / MÍDIA & CONVERSÃO","title":"SnowDownloader — Downloads e conversão","description":"Aplicativo Windows com interface própria para organizar downloads de fontes compatíveis e converter arquivos locais entre formatos de vídeo e áudio.","facts":["Go","yt-dlp","FFmpeg","Fila e histórico","Instalador e versão portátil"],"sections":[{"title":"Recursos","body":"Fila de downloads, histórico, opções avançadas, notificações, operação em segundo plano pela bandeja e conversão de arquivos locais."},{"title":"Arquitetura","body":"A interface desktop coordena o yt-dlp para downloads e o FFmpeg para conversão, com ferramentas auxiliares obtidas pelo próprio aplicativo."},{"title":"Distribuição","body":"O GitHub Actions compila o executável e o instalador e publica os artefatos nas releases do projeto."},{"title":"Uso responsável","body":"O aplicativo deve ser usado apenas com conteúdo próprio ou cujo download esteja autorizado, respeitando direitos e termos das plataformas."}],"link":"https://github.com/beemoon23/SnowDownloader","linkLabel":"Abrir repositório público do SnowDownloader"},"snowshot":{"kicker":"MISSÃO 07 / PRODUTIVIDADE","title":"SnowShot — Captura de tela","description":"Aplicativo Windows para capturar regiões, monitores ou a janela ativa, com atalhos globais, editor de marcações, histórico e integração com a bandeja do sistema.","facts":["Go","Windows API","Atalhos globais","Editor de marcações","Instalador e versão portátil"],"sections":[{"title":"Recursos","body":"Captura de área, tela inteira e janela ativa; cópia para a área de transferência; salvamento em PNG e atalhos globais."},{"title":"Editor","body":"Ferramentas para setas, retângulos, destaque, desfoque, texto e numeração, com desfazer e refazer."},{"title":"Distribuição","body":"Build automatizado para gerar executável e instalador Windows e publicar releases."},{"title":"Aprendizados","body":"Integração com APIs do Windows, captura de tela, atalhos globais, edição de imagem e experiência desktop."}],"link":"https://github.com/beemoon23/SnowShot","linkLabel":"Abrir repositório público do SnowShot"}}};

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
  if (dialogSections) {
    dialogSections.replaceChildren(...(data.sections || []).map(section => {
      const article = document.createElement("section");
      article.className = "dialog-section";
      const heading = document.createElement("h3");
      heading.textContent = section.title;
      const paragraph = document.createElement("p");
      paragraph.textContent = section.body;
      article.append(heading, paragraph);
      return article;
    }));
  }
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
