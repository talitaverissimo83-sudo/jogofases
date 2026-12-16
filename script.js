
const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const pegar = id => document.getElementById(id);

const fases = [
    {
        nome: "O que é um projeto?",
        cristais: [
            "Um projeto é um esforço temporário para criar um produto, serviço ou resultado único.",
            "Um projeto possui início, planejamento, execução e encerramento.",
            "Imagine criar um aplicativo para uma escola. O aplicativo é o resultado do projeto!"
        ],
        missao: "Encontre o portal e lembre-se: todo projeto precisa ter um objetivo."
    },
    {
        nome: "Identificando problemas",
        cristais: [
            "Antes de desenvolver um sistema, precisamos entender qual problema ele vai resolver.",
            "Observar a rotina das pessoas ajuda a descobrir dificuldades e necessidades.",
            "Pense em uma escola que usa papel para controlar notas. Um sistema pode facilitar esse processo."
        ],
        missao: "Ative o terminal pensando em qual problema seu sistema pretende resolver."
    },
    {
        nome: "Levantamento de requisitos",
        cristais: [
            "Requisitos são as necessidades e funções que um sistema deve atender.",
            "Requisitos funcionais descrevem o que o sistema faz, como cadastrar um aluno.",
            "Requisitos não funcionais indicam condições, como segurança, desempenho e facilidade de uso."
        ],
        missao: "Lembre-se: uma função do sistema precisa atender a uma necessidade real."
    },
    {
        nome: "Planejamento",
        cristais: [
            "Planejar é decidir o que será feito, como será feito e quem será responsável.",
            "Um cronograma organiza as atividades e os prazos do projeto.",
            "Dividir uma tarefa grande em tarefas menores facilita o acompanhamento."
        ],
        missao: "Organize mentalmente as etapas antes de seguir para o portal."
    },
    {
        nome: "Kanban",
        cristais: [
            "Kanban é uma ferramenta visual para acompanhar o andamento das tarefas.",
            "As colunas mais comuns são A Fazer, Fazendo e Concluído.",
            "Uma tarefa só deve ir para Concluído depois que o trabalho estiver finalizado."
        ],
        missao: "Imagine mover uma tarefa pelas três etapas do Kanban."
    },
    {
        nome: "Trabalho em equipe",
        cristais: [
            "Projetos de software geralmente são desenvolvidos por equipes.",
            "Cada integrante pode assumir responsabilidades diferentes.",
            "Compartilhar informações evita tarefas duplicadas e problemas de comunicação."
        ],
        missao: "Pense em como dividir as responsabilidades de uma equipe."
    },
    {
        nome: "Comunicação com o cliente",
        cristais: [
            "O cliente apresenta necessidades e expectativas sobre o sistema.",
            "Perguntar e confirmar informações evita desenvolver algo diferente do solicitado.",
            "Registrar as decisões ajuda a equipe a lembrar o que foi combinado."
        ],
        missao: "Antes de desenvolver, confirme se entendeu o que o cliente precisa."
    },
    {
        nome: "Metodologia Scrum",
        cristais: [
            "Scrum é uma forma de organizar o desenvolvimento de produtos complexos.",
            "O trabalho é organizado em ciclos curtos chamados Sprints.",
            "O Scrum incentiva colaboração, acompanhamento e melhoria contínua."
        ],
        missao: "Pense em como uma equipe pode dividir um projeto em ciclos."
    },
    {
        nome: "Sprint",
        cristais: [
            "Sprint é um período de tempo definido para realizar um conjunto de atividades.",
            "No início da Sprint, a equipe planeja o que consegue desenvolver.",
            "Ao final, o resultado é analisado para identificar melhorias."
        ],
        missao: "Imagine que sua equipe precisa entregar uma parte do sistema nesta Sprint."
    },
    {
        nome: "Wireframe",
        cristais: [
            "Wireframe é um esboço da estrutura de uma tela.",
            "Ele mostra onde ficam menus, botões, textos e imagens.",
            "Planejar a tela antes de programar ajuda a organizar a experiência do usuário."
        ],
        missao: "Imagine o desenho de uma tela de login antes de escrever o código."
    },
    {
        nome: "Interface do usuário",
        cristais: [
            "Interface é a parte do sistema com a qual o usuário interage.",
            "Botões, menus, campos e mensagens fazem parte da interface.",
            "Uma boa interface precisa ser clara e fácil de utilizar."
        ],
        missao: "Pense em como deixar uma tela simples para alguém que nunca usou o sistema."
    },
    {
        nome: "Banco de dados",
        cristais: [
            "Banco de dados é usado para armazenar informações de forma organizada.",
            "Um sistema pode guardar clientes, produtos, pedidos e usuários.",
            "Os dados podem ser consultados, cadastrados, alterados e excluídos."
        ],
        missao: "Imagine quais informações seu sistema precisaria guardar."
    },
    {
        nome: "Tabelas e relacionamentos",
        cristais: [
            "Uma tabela organiza informações em linhas e colunas.",
            "A chave primária identifica cada registro de maneira única.",
            "A chave estrangeira conecta uma tabela a outra."
        ],
        missao: "Pense em como uma tabela de pedidos pode se relacionar com clientes."
    },
    {
        nome: "Backlog",
        cristais: [
            "O Product Backlog reúne funcionalidades, melhorias e correções do produto.",
            "Os itens podem ser organizados por prioridade.",
            "O backlog pode mudar conforme novas necessidades aparecem."
        ],
        missao: "Imagine escolher primeiro a função mais importante para o usuário."
    },
    {
        nome: "Ferramentas de projeto",
        cristais: [
            "Ferramentas digitais ajudam a equipe a organizar atividades.",
            "Quadros de tarefas permitem acompanhar responsáveis e prazos.",
            "Git e GitHub ajudam a controlar versões e compartilhar código."
        ],
        missao: "Pense em como sua equipe pode acompanhar as tarefas em um quadro."
    },
    {
        nome: "Testes de software",
        cristais: [
            "Testes verificam se o sistema está funcionando corretamente.",
            "Testar diferentes situações ajuda a encontrar erros.",
            "Depois de encontrar um erro, a equipe pode corrigir e testar novamente."
        ],
        missao: "Imagine testar um formulário com campos vazios e dados preenchidos."
    },
    {
        nome: "Segurança",
        cristais: [
            "Segurança protege informações e recursos de um sistema.",
            "Senhas fortes e controle de acesso ajudam a impedir acessos indevidos.",
            "Cada usuário deve ter acesso somente ao que precisa utilizar."
        ],
        missao: "Pense em como proteger os dados dos usuários do seu sistema."
    },
    {
        nome: "Documentação",
        cristais: [
            "Documentação registra informações importantes sobre o projeto.",
            "Ela pode explicar como instalar, executar e utilizar um sistema.",
            "Um README ajuda outras pessoas a entenderem o projeto no GitHub."
        ],
        missao: "Imagine que outra pessoa precisa abrir seu projeto sem sua ajuda."
    },
    {
        nome: "Entrega do projeto",
        cristais: [
            "A entrega apresenta o resultado desenvolvido pela equipe.",
            "Antes de entregar, é importante revisar as funcionalidades e realizar testes.",
            "Uma demonstração ajuda a mostrar como o sistema resolve o problema inicial."
        ],
        missao: "Prepare mentalmente uma apresentação mostrando o funcionamento do sistema."
    },
    {
        nome: "Manutenção e evolução",
        cristais: [
            "A manutenção acontece depois que o software já foi entregue.",
            "Ela pode corrigir erros, melhorar funções e adaptar o sistema.",
            "Um software pode continuar evoluindo conforme as necessidades dos usuários."
        ],
        missao: "Parabéns! Pense em uma melhoria que poderia ser feita no sistema no futuro."
    }
];

const mundos = [
    {
        nome: "ILHAS CELESTIAIS",
        ceu: "#252044",
        brilho: "#ffd5fa",
        plataforma: "#604a75",
        topo: "#a9e8ce"
    },
    {
        nome: "FLORESTA MÍSTICA",
        ceu: "#101c35",
        brilho: "#65f4e8",
        plataforma: "#244c49",
        topo: "#7ed5a4"
    },
    {
        nome: "MUNDO CYBER",
        ceu: "#100b30",
        brilho: "#35eaff",
        plataforma: "#172b68",
        topo: "#43dfff"
    }
];

let faseAtual = 0;
let vidas = 3;
let cristais = 0;
let camera = 0;
let tempo = 0;
let pausado = true;
let terminalAtivado = false;

let teclas = {
    esquerda: false,
    direita: false,
    pular: false
};

let jogador = {
    x: 55,
    y: 300,
    largura: 25,
    altura: 34,
    vx: 0,
    vy: 0,
    noChao: false
};

let plataformas = [];
let cristaisMapa = [];
let perigos = [];
let portal = { x: 0, y: 0 };
let terminal = { x: 0, y: 0 };

const larguraMundo = 1700;

// Identifica o mundo atual
function mundoAtual() {
    if (faseAtual < 7) return 0;
    if (faseAtual < 14) return 1;
    return 2;
}

// Cria o cenário da fase
function criarFase() {
    camera = 0;
    cristais = 0;
    terminalAtivado = false;

    jogador = {
        x: 55,
        y: 300,
        largura: 25,
        altura: 34,
        vx: 0,
        vy: 0,
        noChao: false
    };

    // O percurso muda um pouco em cada fase
    let variacao = (faseAtual % 4) * 12;

    plataformas = [
        { x: 0, y: 440, largura: 230, altura: 100 },
        { x: 290, y: 365 - variacao, largura: 135, altura: 20 },
        { x: 490, y: 300 + variacao, largura: 135, altura: 20 },
        { x: 690, y: 370 - variacao, largura: 140, altura: 20 },
        { x: 900, y: 295 + variacao, largura: 135, altura: 20 },
        { x: 1110, y: 365 - variacao, largura: 145, altura: 20 },
        { x: 1340, y: 300 + variacao, largura: 150, altura: 20 },
        { x: 1550, y: 440, largura: 150, altura: 100 }
    ];

    cristaisMapa = [
        {
            x: 350,
            y: plataformas[1].y - 35,
            coletado: false,
            indice: 0
        },
        {
            x: 960,
            y: plataformas[4].y - 35,
            coletado: false,
            indice: 1
        },
        {
            x: 1400,
            y: plataformas[6].y - 35,
            coletado: false,
            indice: 2
        }
    ];

    perigos = [
        { x: 235, y: 425, largura: 48 },
        { x: 640, y: 425, largura: 45 },
        { x: 1060, y: 425, largura: 45 },
        { x: 1280, y: 425, largura: 45 }
    ];

    portal = {
        x: 1600,
        y: 350,
        largura: 45,
        altura: 90
    };

    terminal = {
        x: 1490,
        y: 390,
        largura: 35,
        altura: 50
    };

    pegar("fase").textContent =
        String(faseAtual + 1).padStart(2, "0") + " / 20";

    pegar("cristais").textContent = "0 / 3";
    pegar("vidas").textContent = "♥ ".repeat(vidas).trim();

    pegar("mundo").textContent = mundos[mundoAtual()].nome;

    pegar("objetivo").textContent =
        "Colete 3 cristais e ative o terminal com E.";
}

// Desenha um retângulo
function bloco(x, y, largura, altura, cor) {
    ctx.fillStyle = cor;
    ctx.fillRect(
        Math.round(x),
        Math.round(y),
        largura,
        altura
    );
}

// Fundo das Ilhas Celestiais
function desenharIlhas() {
    let gradiente = ctx.createLinearGradient(0, 0, 0, 540);

    gradiente.addColorStop(0, "#282044");
    gradiente.addColorStop(0.55, "#a77cae");
    gradiente.addColorStop(1, "#f5b9cf");

    ctx.fillStyle = gradiente;
    ctx.fillRect(0, 0, 960, 540);

    // Lua
    ctx.fillStyle = "#fff0e7";
    ctx.beginPath();
    ctx.arc(790, 95, 48, 0, Math.PI * 2);
    ctx.fill();

    // Estrelas
    for (let i = 0; i < 65; i++) {
        let x = (i * 137 + tempo * 0.1) % 960;
        let y = (i * 71) % 260;

        bloco(x, y, 3, 3, "#fff4ff");
    }

    // Nuvens
    for (let i = 0; i < 7; i++) {
        let x = (i * 180 - camera * 0.15) % 1100;

        ctx.fillStyle = "#f9d3ed";
        ctx.beginPath();
        ctx.arc(x, 180 + i % 2 * 30, 30, 0, Math.PI * 2);
        ctx.arc(x + 30, 165 + i % 2 * 30, 36, 0, Math.PI * 2);
        ctx.arc(x + 65, 185 + i % 2 * 30, 25, 0, Math.PI * 2);
        ctx.fill();
    }

    // Ilhas ao fundo
    for (let i = 0; i < 5; i++) {
        let x = (i * 250 - camera * 0.25) % 1200;

        ctx.fillStyle = "#57466f";
        ctx.beginPath();
        ctx.moveTo(x, 360);
        ctx.lineTo(x + 110, 360);
        ctx.lineTo(x + 70, 445);
        ctx.lineTo(x + 45, 445);
        ctx.closePath();
        ctx.fill();

        bloco(x + 10, 355, 90, 8, "#a7d9c6");

        // Árvores rosas
        bloco(x + 45, 290, 8, 70, "#65435e");

        ctx.fillStyle = "#efa7d1";
        ctx.beginPath();
        ctx.arc(x + 48, 275, 30, 0, Math.PI * 2);
        ctx.fill();
    }

    // Cachoeiras
    ctx.fillStyle = "#71e7ed";
    ctx.fillRect(160 - camera * 0.25, 365, 13, 150);
    ctx.fillRect(170 - camera * 0.25, 365, 5, 150);
}

// Fundo da Floresta Mística
function desenharFloresta() {
    let gradiente = ctx.createLinearGradient(0, 0, 0, 540);

    gradiente.addColorStop(0, "#101a38");
    gradiente.addColorStop(0.6, "#183b4b");
    gradiente.addColorStop(1, "#111d36");

    ctx.fillStyle = gradiente;
    ctx.fillRect(0, 0, 960, 540);

    // Troncos gigantes
    for (let i = 0; i < 10; i++) {
        let x = (i * 150 - camera * 0.2) % 1100;

        bloco(x, 80, 35, 450, "#101d32");
        bloco(x + 8, 100, 7, 320, "#1e3444");

        // Galhos
        ctx.strokeStyle = "#152b3b";
        ctx.lineWidth = 13;
        ctx.beginPath();
        ctx.moveTo(x + 20, 180);
        ctx.lineTo(x + 80, 110);
        ctx.stroke();
    }

    // Pontos de luz
    for (let i = 0; i < 45; i++) {
        let x = (i * 83 + Math.sin(tempo * 0.03 + i) * 15) % 960;
        let y = (i * 53) % 500;

        ctx.shadowBlur = 15;
        ctx.shadowColor = i % 2 ? "#52ffe5" : "#c37aff";
        bloco(x, y, 4, 4, i % 2 ? "#61ffe5" : "#c37aff");
        ctx.shadowBlur = 0;
    }

    // Cogumelos brilhantes
    for (let i = 0; i < 12; i++) {
        let x = (i * 105 - camera * 0.35) % 1000;
        let y = 430 - (i % 3) * 35;

        ctx.shadowBlur = 18;
        ctx.shadowColor = "#4af6ff";

        bloco(x + 10, y, 7, 23, "#d8faff");

        ctx.fillStyle = "#43dff0";
        ctx.beginPath();
        ctx.arc(x + 14, y, 15, Math.PI, 0);
        ctx.fill();

        ctx.shadowBlur = 0;
    }

    // Plantas no chão
    for (let i = 0; i < 25; i++) {
        let x = (i * 48 - camera * 0.4) % 1000;

        ctx.strokeStyle = "#54bfa5";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(x, 500);
        ctx.lineTo(x - 10, 470);
        ctx.moveTo(x, 500);
        ctx.lineTo(x + 12, 465);
        ctx.stroke();
    }
}

// Fundo do Mundo Cyber
function desenharCyber() {
    ctx.fillStyle = "#100b30";
    ctx.fillRect(0, 0, 960, 540);

    // Grade digital
    ctx.strokeStyle = "#294b9c";
    ctx.lineWidth = 1;

    for (let x = 0; x < 960; x += 40) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, 540);
        ctx.stroke();
    }

    for (let y = 0; y < 540; y += 40) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(960, y);
        ctx.stroke();
    }

    // Circuitos
    ctx.strokeStyle = "#24bce9";
    ctx.lineWidth = 3;

    for (let i = 0; i < 10; i++) {
        let x = (i * 130 - camera * 0.2) % 1100;
        let y = 100 + (i % 4) * 90;

        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + 55, y);
        ctx.lineTo(x + 55, y + 35);
        ctx.lineTo(x + 100, y + 35);
        ctx.stroke();

        ctx.fillStyle = "#56efff";
        ctx.fillRect(x + 95, y + 30, 10, 10);
    }

    // Torres de energia
    for (let i = 0; i < 8; i++) {
        let x = (i * 150 - camera * 0.3) % 1100;

        ctx.shadowBlur = 20;
        ctx.shadowColor = "#00d9ff";

        bloco(x, 260, 28, 180, "#172d70");
        bloco(x + 8, 280, 5, 110, "#45eaff");
        bloco(x + 18, 300, 5, 90, "#a56bff");

        ctx.shadowBlur = 0;
    }

    // Estrelas digitais
    for (let i = 0; i < 35; i++) {
        let x = (i * 91 + tempo * 0.2) % 960;
        let y = (i * 67) % 500;

        bloco(x, y, 3, 3, "#b3faff");
    }
}

// Escolhe o cenário
function desenharFundo() {
    if (mundoAtual() === 0) desenharIlhas();
    if (mundoAtual() === 1) desenharFloresta();
    if (mundoAtual() === 2) desenharCyber();
}

// Desenha as plataformas
function desenharPlataformas() {
    let mundo = mundos[mundoAtual()];

    plataformas.forEach(p => {
        let x = p.x - camera;

        bloco(x, p.y, p.largura, p.altura, mundo.plataforma);
        bloco(x, p.y, p.largura, 6, mundo.topo);

        // Detalhes pixelados
        for (let i = 12; i < p.largura - 8; i += 25) {
            bloco(x + i, p.y + 12, 8, 3, "#ffffff30");
        }

        // Cachoeiras nas ilhas
        if (mundoAtual() === 0 && p.largura > 120) {
            ctx.fillStyle = "#60dce8";
            ctx.globalAlpha = 0.7;
            ctx.fillRect(x + 30, p.y + 7, 7, 65);
            ctx.globalAlpha = 1;
        }

        // Raízes na floresta
        if (mundoAtual() === 1) {
            ctx.strokeStyle = "#152e2c";
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.moveTo(x + 20, p.y + 5);
            ctx.lineTo(x + 12, p.y + 23);
            ctx.stroke();
        }

        // Luzes no cyber
        if (mundoAtual() === 2) {
            ctx.shadowBlur = 10;
            ctx.shadowColor = "#35eaff";
            bloco(x + 10, p.y + 9, 5, 5, "#54eaff");
            ctx.shadowBlur = 0;
        }
    });
}

// Desenha a personagem
function desenharJogador() {
    let x = jogador.x - camera;
    let y = jogador.y;

    // Sombra
    ctx.fillStyle = "#05051088";
    ctx.fillRect(x + 3, y + 34, 25, 5);

    // Cabelo
    bloco(x + 4, y + 1, 18, 8, "#633b75");
    bloco(x + 2, y + 6, 7, 10, "#633b75");

    // Rosto
    bloco(x + 6, y + 8, 15, 13, "#ffd1d9");

    // Olhos
    bloco(x + 17, y + 12, 3, 3, "#352344");

    // Roupa
    bloco(x + 5, y + 21, 18, 12, "#ff83c5");
    bloco(x + 8, y + 22, 11, 4, "#c77cff");

    // Pernas
    bloco(x + 7, y + 31, 5, 6, "#39264e");
    bloco(x + 17, y + 31, 5, 6, "#39264e");

    // Sapatos
    bloco(x + 4, y + 36, 8, 3, "#fff0f8");
    bloco(x + 16, y + 36, 8, 3, "#fff0f8");

    // Brilho na roupa no mundo cyber
    if (mundoAtual() === 2) {
        ctx.shadowBlur = 12;
        ctx.shadowColor = "#55faff";
        bloco(x + 12, y + 25, 5, 3, "#8bffff");
        ctx.shadowBlur = 0;
    }
}

// Desenha os cristais
function desenharCristais() {
    cristaisMapa.forEach(g => {
        if (g.coletado) return;

        let x = g.x - camera;
        let y = g.y + Math.sin(tempo * 0.06 + g.x) * 5;

        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(Math.PI / 4);

        ctx.shadowBlur = 22;
        ctx.shadowColor = mundos[mundoAtual()].brilho;

        ctx.fillStyle = "#ffffff";
        ctx.fillRect(-9, -9, 18, 18);

        ctx.fillStyle = mundos[mundoAtual()].brilho;
        ctx.fillRect(-6, -6, 12, 12);

        ctx.restore();
        ctx.shadowBlur = 0;
    });
}

// Desenha os perigos
function desenharPerigos() {
    perigos.forEach(p => {
        let x = p.x - camera;

        if (mundoAtual() === 0) {
            // Espinhos de pedra
            ctx.fillStyle = "#61476e";

            for (let i = 0; i < p.largura; i += 15) {
                ctx.beginPath();
                ctx.moveTo(x + i, p.y + 15);
                ctx.lineTo(x + i + 8, p.y);
                ctx.lineTo(x + i + 15, p.y + 15);
                ctx.fill();
            }
        }

        if (mundoAtual() === 1) {
            // Plantas perigosas
            ctx.fillStyle = "#5ce4a1";

            for (let i = 0; i < p.largura; i += 14) {
                ctx.beginPath();
                ctx.arc(x + i + 6, p.y + 8, 7, Math.PI, 0);
                ctx.fill();
            }
        }

        if (mundoAtual() === 2) {
            // Energia elétrica
            ctx.shadowBlur = 15;
            ctx.shadowColor = "#3beaff";
            bloco(x, p.y + 7, p.largura, 7, "#44eaff");
            ctx.shadowBlur = 0;
        }
    });
}

// Desenha o terminal
function desenharTerminal() {
    let x = terminal.x - camera;

    ctx.fillStyle = terminalAtivado ? "#4dffcf" : "#4a5a9c";
    ctx.fillRect(x, terminal.y, 30, 48);

    ctx.fillStyle = "#11152e";
    ctx.fillRect(x + 5, terminal.y + 6, 20, 15);

    ctx.fillStyle = terminalAtivado ? "#ffffff" : "#64eaff";
    ctx.fillRect(x + 10, terminal.y + 11, 10, 5);

    ctx.fillStyle = "#9ba9ff";
    ctx.fillRect(x + 7, terminal.y + 29, 16, 4);
}

// Desenha o portal
function desenharPortal() {
    let x = portal.x - camera;
    let y = portal.y;

    ctx.save();

    ctx.shadowBlur = 25;
    ctx.shadowColor = mundos[mundoAtual()].brilho;

    ctx.strokeStyle = mundos[mundoAtual()].brilho;
    ctx.lineWidth = 6;

    ctx.beginPath();
    ctx.ellipse(x + 22, y + 43, 20, 40, 0, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = "#ffffff25";
    ctx.beginPath();
    ctx.ellipse(x + 22, y + 43, 14, 32, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
}

// Desenha tudo
function desenhar() {
    desenharFundo();
    desenharPlataformas();
    desenharPerigos();
    desenharCristais();
    desenharTerminal();
    desenharPortal();
    desenharJogador();
}

// Mostra uma janela
function mostrarMensagem(tipo, titulo, mensagem, botao) {
    pausado = true;

    pegar("subtitulo").textContent = tipo;
    pegar("titulo").textContent = titulo;
    pegar("mensagem").textContent = mensagem;
    pegar("acao").textContent = botao;

    pegar("overlay").classList.remove("hidden");
}

// Fecha a janela
function continuar() {
    pegar("overlay").classList.add("hidden");
    pausado = false;
}

// Coleta um cristal e mostra seu conteúdo
function coletarCristal(g) {
    if (g.coletado) return;

    g.coletado = true;
    cristais++;

    pegar("cristais").textContent = cristais + " / 3";

    let conteudo = fases[faseAtual].cristais[g.indice];

    let titulos = [
        "DESCUBRA O CONCEITO",
        "APRENDA NA PRÁTICA",
        "HORA DE PENSAR"
    ];

    mostrarMensagem(
        "CRISTAL DO CONHECIMENTO",
        titulos[g.indice],
        conteudo,
        "CONTINUAR A AVENTURA"
    );
}

// Ativa o terminal perto do jogador
function interagir() {
    let distancia = Math.abs(
        (jogador.x + jogador.largura / 2) -
        (terminal.x + terminal.largura / 2)
    );

    if (distancia > 75) {
        pegar("dica").textContent = "Chegue perto do terminal para interagir.";
        return;
    }

    if (cristais < 3) {
        mostrarMensagem(
            "TERMINAL BLOQUEADO",
            "AINDA FALTAM CRISTAIS",
            "Explore a fase e encontre os três cristais de conhecimento. Você ainda precisa de " +
            (3 - cristais) + ".",
            "VOLTAR AO JOGO"
        );
        return;
    }

    if (!terminalAtivado) {
        terminalAtivado = true;

        mostrarMensagem(
            "MISSÃO PRÁTICA",
            "DESAFIO DA FASE",
            fases[faseAtual].missao,
            "MISSÃO CONCLUÍDA"
        );

        pegar("acao").onclick = () => {
            pegar("acao").onclick = proximaFase;
            continuar();
            pegar("objetivo").textContent =
                "Terminal ativado! Entre no portal.";
        };
    }
}

// Passa para a próxima fase
function proximaFase() {
    faseAtual++;

    if (faseAtual >= 20) {
        mostrarMensagem(
            "FIM DA AVENTURA",
            "VOCÊ É UMA LENDA!",
            "Você completou os 20 desafios de Projetos de Software e dominou os três mundos do MISSÃO DEV!",
            "JOGAR NOVAMENTE"
        );

        pegar("acao").onclick = () => {
            faseAtual = 0;
            vidas = 3;
            criarFase();
            pegar("acao").onclick = continuar;
            continuar();
        };

        return;
    }

    criarFase();
    pegar("acao").onclick = continuar;

    mostrarMensagem(
        "NOVO DESAFIO",
        "FASE " + (faseAtual + 1),
        fases[faseAtual].nome + ". Explore o cenário, encontre os cristais e complete a missão!",
        "ENTRAR NO MUNDO"
    );
}

// Perde uma vida
function perderVida() {
    if (pausado) return;

    vidas--;

    pegar("vidas").textContent =
        "♥ ".repeat(Math.max(0, vidas)).trim() || "—";

    if (vidas <= 0) {
        mostrarMensagem(
            "FIM DE JOGO",
            "NÃO DESISTA!",
            "Você pode tentar novamente. Cada tentativa é uma nova oportunidade de aprender.",
            "RECOMEÇAR"
        );

        pegar("acao").onclick = () => {
            vidas = 3;
            criarFase();
            pegar("acao").onclick = continuar;
            continuar();
        };
    } else {
        mostrarMensagem(
            "CUIDADO!",
            "VOCÊ PERDEU UMA VIDA",
            "Um obstáculo apareceu no caminho. Tente novamente!",
            "TENTAR DE NOVO"
        );

        pegar("acao").onclick = () => {
            criarFase();
            pegar("acao").onclick = continuar;
            continuar();
        };
    }
}

// Verifica as colisões com plataformas
function verificarPlataformas() {
    plataformas.forEach(p => {
        if (
            jogador.x + jogador.largura > p.x &&
            jogador.x < p.x + p.largura &&
            jogador.y + jogador.altura >= p.y &&
            jogador.y + jogador.altura <= p.y + 18 &&
            jogador.vy >= 0
        ) {
            jogador.y = p.y - jogador.altura;
            jogador.vy = 0;
            jogador.noChao = true;
        }
    });
}

// Verifica os perigos
function verificarPerigos() {
    perigos.forEach(p => {
        if (
            jogador.x + jogador.largura > p.x &&
            jogador.x < p.x + p.largura &&
            jogador.y + jogador.altura > p.y &&
            jogador.y < p.y + 20
        ) {
            perderVida();
        }
    });
}

// Verifica os cristais
function verificarCristais() {
    cristaisMapa.forEach(g => {
        if (
            !g.coletado &&
            Math.abs(jogador.x + 12 - g.x) < 25 &&
            Math.abs(jogador.y + 17 - g.y) < 27
        ) {
            coletarCristal(g);
        }
    });
}

// Verifica a entrada no portal
function verificarPortal() {
    if (
        jogador.x + jogador.largura > portal.x &&
        jogador.x < portal.x + portal.largura &&
        jogador.y + jogador.altura > portal.y
    ) {
        if (terminalAtivado) {
            mostrarMensagem(
                "PORTAL ABERTO",
                "FASE CONCLUÍDA!",
                "Você concluiu a missão e aprendeu: " + fases[faseAtual].nome,
                "PRÓXIMA FASE"
            );

            pegar("acao").onclick = proximaFase;
        } else {
            jogador.x = portal.x - 40;

            pegar("objetivo").textContent =
                "Ative o terminal antes de entrar no portal.";
        }
    }
}

// Atualiza o jogo
function atualizar() {
    if (!pausado) {
        tempo++;

        jogador.vx = 0;

        if (teclas.direita) jogador.vx = 3.5;
        if (teclas.esquerda) jogador.vx = -3.5;

        if (teclas.pular && jogador.noChao) {
            jogador.vy = -10.5;
            jogador.noChao = false;
        }

        jogador.vy += 0.45;

        jogador.x += jogador.vx;
        jogador.y += jogador.vy;

        jogador.noChao = false;

        verificarPlataformas();
        verificarPerigos();
        verificarCristais();
        verificarPortal();

        if (jogador.y > 590) {
            perderVida();
        }

        jogador.x = Math.max(
            0,
            Math.min(larguraMundo - jogador.largura, jogador.x)
        );

        camera = Math.max(
            0,
            Math.min(larguraMundo - 960, jogador.x - 300)
        );

        if (Math.abs(jogador.x - terminal.x) < 90) {
            pegar("dica").textContent =
                "Pressione E para ativar o terminal!";
        } else {
            pegar("dica").textContent =
                "A / D ou setas para andar · Espaço para pular";
        }
    }

    desenhar();
    requestAnimationFrame(atualizar);
}

// Botões de celular
function controlarBotao(id, tecla) {
    let botao = pegar(id);

    botao.addEventListener("pointerdown", evento => {
        evento.preventDefault();
        teclas[tecla] = true;
    });

    ["pointerup", "pointerleave", "pointercancel"].forEach(evento => {
        botao.addEventListener(evento, () => {
            teclas[tecla] = false;
        });
    });
}

controlarBotao("left", "esquerda");
controlarBotao("right", "direita");
controlarBotao("jump", "pular");

pegar("interact").addEventListener("click", interagir);

// Teclado
window.addEventListener("keydown", evento => {
    let tecla = evento.key.toLowerCase();

    if (["arrowleft", "arrowright", "arrowup", " "].includes(tecla)) {
        evento.preventDefault();
    }

    if (tecla === "a" || tecla === "arrowleft") {
        teclas.esquerda = true;
    }

    if (tecla === "d" || tecla === "arrowright") {
        teclas.direita = true;
    }

    if (tecla === " " || tecla === "arrowup" || tecla === "w") {
        teclas.pular = true;
    }

    if (tecla === "e" && !pausado) {
        interagir();
    }
});

window.addEventListener("keyup", evento => {
    let tecla = evento.key.toLowerCase();

    if (tecla === "a" || tecla === "arrowleft") {
        teclas.esquerda = false;
    }

    if (tecla === "d" || tecla === "arrowright") {
        teclas.direita = false;
    }

    if (tecla === " " || tecla === "arrowup" || tecla === "w") {
        teclas.pular = false;
    }
});

// Inicialização
pegar("acao").onclick = continuar;

criarFase();
atualizar();
