// Controles, inicio e loop principal do jogo.
var imagemRecorde = new Image();
imagemRecorde.src = "img/interface/recorde.png";
var imagemInicio = new Image();
imagemInicio.src = "img/interface/inicio.png";
var imagemFim = new Image();
imagemFim.src = "img/interface/fim.png";
var imagemNovoRecorde = new Image();
imagemNovoRecorde.src = "img/interface/novo_recorde.png";
var passoSimulacao = 1000 / 60;
var maxAtualizacoesPorQuadro = 5;
var acumuladorSimulacao = 0;
var ultimoQuadro = null;

var coletaveis = {
    itens: [],
    largura: 42,
    altura: 79,
    espera: 45,
    tipos: [
        { caminho: "img/itens/moeda.png", pontos: 1, imagem: null },
        { caminho: "img/itens/diamante.png", pontos: 5, imagem: null },
        { caminho: "img/itens/estrela.png", pontos: 3, imagem: null },
        { caminho: "img/itens/coracao.png", pontos: 2, imagem: null }
    ],

    carrega: function () {
        for (var i = 0; i < this.tipos.length; i++) {
            this.tipos[i].imagem = new Image();
            this.tipos[i].imagem.src = this.tipos[i].caminho;
        }
    },

    reinicia: function () {
        this.itens = [];
        this.espera = 45;
    },

    atualiza: function () {
        this.espera--;
        if (this.espera <= 0) {
            var tipo = this.tipos[Math.floor(Math.random() * this.tipos.length)];
            var alturas = [355, 395, 435];
            this.itens.push({
                tipo: tipo,
                x: largura,
                y: alturas[Math.floor(Math.random() * alturas.length)],
                velocidade: velocidade
            });
            this.espera = 75 + Math.floor(Math.random() * 46);
        }

        for (var i = this.itens.length - 1; i >= 0; i--) {
            var item = this.itens[i];
            if (!Number.isFinite(item.x)
                || !Number.isFinite(item.y)
                || !Number.isFinite(item.velocidade)
                || item.velocidade <= 0) {
                this.itens.splice(i, 1);
                continue;
            }

            item.x -= item.velocidade;
            if (!Number.isFinite(item.x) || item.x + this.largura < 0) {
                this.itens.splice(i, 1);
                continue;
            }

            // A área de contato acompanha o ícone visível dentro do PNG vertical.
            var itemX = item.x + 5;
            var itemY = item.y + 27;
            var itemLargura = this.largura - 10;
            var itemAltura = 34;
            var colidiu = bloco.x < itemX + itemLargura
                && bloco.x + bloco.largura > itemX
                && bloco.y < itemY + itemAltura
                && bloco.y + bloco.altura > itemY;

            if (colidiu) {
                bloco.score += item.tipo.pontos;
                this.itens.splice(i, 1);
            }
        }
    },

    desenha: function () {
        for (var i = 0; i < this.itens.length; i++) {
            var item = this.itens[i];
            if (item.tipo.imagem && item.tipo.imagem.complete) {
                ctx.drawImage(
                    item.tipo.imagem,
                    item.x,
                    item.y,
                    this.largura,
                    this.altura
                );
            }
        }
    }
};

function desenhaRecorde(valor, y) {
    if (!imagemRecorde.complete || !imagemRecorde.naturalWidth) {
        return;
    }

    var x = (largura - imagemRecorde.naturalWidth) / 2;
    ctx.drawImage(imagemRecorde, x, y);

    // A arte já traz um zero ilustrativo; esta área recebe o valor armazenado.
    ctx.fillStyle = "#001441";
    ctx.fillRect(x + 190, y + 37, 36, 21);
    ctx.fillStyle = "white";
    ctx.font = "bold 15px Arial";
    ctx.textAlign = "center";
    ctx.fillText(String(valor), x + 208, y + 55);
    ctx.textAlign = "left";
}

function desenhaImagemCentralizada(imagem, y) {
    if (!imagem.complete || !imagem.naturalWidth) {
        return false;
    }

    ctx.drawImage(imagem, (largura - imagem.naturalWidth) / 2, y);
    return true;
}

function iniciaJogo() {
    velocidade = obstaculos.velocidades[
        Math.floor(obstaculos.velocidades.length * Math.random())
    ];
    estadoAtual = estadoDaTela.jogando;
    obstaculos.limpa();
    coletaveis.reinicia();
    iniciaMusica();
}

function teclaEnter(event) {
    if (event.code != "Enter" || estadoAtual == estadoDaTela.jogando) {
        return;
    }

    event.preventDefault();
    if (estadoAtual == estadoDaTela.final) {
        bloco.reset();
    }
    iniciaJogo();
}

function teclaEspaco(event) {
    if (event.code == "Space" && estadoAtual == estadoDaTela.jogando) {
        event.preventDefault();
        bloco.pula();
    }
}

function controlePorToque(event) {
    event.preventDefault();

    if (estadoAtual == estadoDaTela.jogando) {
        bloco.pula();
        return;
    }

    if (estadoAtual == estadoDaTela.final) {
        bloco.reset();
    }
    iniciaJogo();
}

function ajustaCanvas() {
    var controles = document.getElementById("controleAudio");
    var margemSuperior = controles.getBoundingClientRect().bottom + 12;
    var alturaDisponivel = window.innerHeight - margemSuperior - 12;
    var larguraDisponivel = window.innerWidth - 16;
    var tamanho = Math.max(1, Math.min(600, larguraDisponivel, alturaDisponivel));

    canvas.style.width = tamanho + "px";
    canvas.style.height = tamanho + "px";
    canvas.style.top = margemSuperior + Math.max(0, (alturaDisponivel - tamanho) / 2) + "px";
}

function main() {
    altura = 600;
    largura = 600;

    canvas = document.createElement("canvas");
    canvas.width = 600;
    canvas.height = 600;
    canvas.setAttribute("aria-label", "Jogo. Toque para jogar ou pular.");

    ctx = canvas.getContext("2d");
    ctx.imageSmoothingEnabled = false;
    document.body.appendChild(canvas);
    document.addEventListener("keydown", teclaEnter);
    document.addEventListener("keydown", teclaEspaco);
    canvas.addEventListener("pointerdown", controlePorToque);
    window.addEventListener("resize", ajustaCanvas);
    window.addEventListener("orientationchange", ajustaCanvas);
    document.addEventListener("visibilitychange", reiniciaRelogioSimulacao);
    ajustaCanvas();

    estadoAtual = estadoDaTela.jogar;
    record = localStorage.getItem("record");

    if (record == null) {
        record = 0;
    }

    iniciaAudio();

    document.getElementById("volumeMusica").addEventListener("input", function (event) {
        audioDoJogo.musica.volume = Number(event.target.value);
        localStorage.setItem("volumeMusica", event.target.value);
    });

    document.getElementById("volumeEfeitos").addEventListener("input", function (event) {
        var volume = Number(event.target.value);
        audioDoJogo.pulo.volume = volume;
        audioDoJogo.queda.volume = volume;
        audioDoJogo.colisao.volume = volume;
        localStorage.setItem("volumeEfeitos", event.target.value);
    });

    document.getElementById("botaoSilenciar").addEventListener("click", function () {
        audioDoJogo.silenciado = !audioDoJogo.silenciado;
        localStorage.setItem("audioSilenciado", audioDoJogo.silenciado);
        document.getElementById("botaoSilenciar").textContent =
            audioDoJogo.silenciado ? "Ativar áudio" : "Silenciar";

        if (audioDoJogo.silenciado) {
            paraMusica();
        } else if (estadoAtual == estadoDaTela.jogando) {
            iniciaMusica();
        }
    });

    document.getElementById("volumeMusica").value =
        audioDoJogo.musica.volume;
    document.getElementById("volumeEfeitos").value =
        audioDoJogo.pulo.volume;
    document.getElementById("botaoSilenciar").textContent =
        audioDoJogo.silenciado ? "Ativar áudio" : "Silenciar";
    
    fundoCenario = new Image();
    fundoCenario.src = "img/cenario/fundo.png";

    chaoCenario = new Image();
    chaoCenario.src = "img/cenario/chao.png";

    coletaveis.carrega();
    window.requestAnimationFrame(roda);
}

function reiniciaRelogioSimulacao() {
    acumuladorSimulacao = 0;
    ultimoQuadro = null;
}

function roda(timestamp) {
    if (ultimoQuadro === null) {
        ultimoQuadro = timestamp;
    }

    var tempoDecorrido = Math.min(
        timestamp - ultimoQuadro,
        passoSimulacao * maxAtualizacoesPorQuadro
    );
    ultimoQuadro = timestamp;
    acumuladorSimulacao = Math.min(
        acumuladorSimulacao + tempoDecorrido,
        passoSimulacao * maxAtualizacoesPorQuadro
    );

    var atualizacoes = 0;
    while (acumuladorSimulacao + 0.000001 >= passoSimulacao
        && atualizacoes < maxAtualizacoesPorQuadro) {
        frames++;
        atualiza();
        acumuladorSimulacao = Math.max(0, acumuladorSimulacao - passoSimulacao);
        atualizacoes++;
    }

    desenha();
    window.requestAnimationFrame(roda);
}

function atualiza() {
    if (estadoAtual == estadoDaTela.jogando) {
        obstaculos.atualiza();
        if (estadoAtual == estadoDaTela.jogando) {
            coletaveis.atualiza();
        }
    }

    if (obstaculos.avisoNivel > 0) {
        obstaculos.avisoNivel--;
    }

    chao.atualiza();
    bloco.atualiza();
}

function desenha() {
    if (fundoCenario && fundoCenario.complete && fundoCenario.naturalWidth) {
        ctx.drawImage(fundoCenario, 0, 0, 600, 600);
    } else {
        ctx.fillStyle = "#071a3b";
        ctx.fillRect(0, 0, 600, 600);
    }
    if (estadoAtual == estadoDaTela.jogando) {
        ctx.fillStyle = "white";// Desenha o score do jogador.
        ctx.font = "50px arial";
        ctx.fillText(bloco.score, 30, 40);
    }

    if (estadoAtual == estadoDaTela.jogar) {
        desenhaImagemCentralizada(imagemInicio, 205);
        desenhaRecorde(record, 420);
        ctx.fillStyle = "white";
        ctx.font = "bold 18px Arial";
        ctx.textAlign = "center";
        ctx.fillText("TOQUE OU ENTER PARA JOGAR", largura / 2, 510);
        ctx.textAlign = "left";

    } else if (estadoAtual == estadoDaTela.final) {
        if (bloco.score > record) {
            if (desenhaImagemCentralizada(imagemNovoRecorde, 220)) {
                var xNovoRecorde = (largura - imagemNovoRecorde.naturalWidth) / 2;
                ctx.fillStyle = "#001441";
                ctx.fillRect(xNovoRecorde + 236, 277, 36, 22);
                ctx.fillStyle = "white";
                ctx.font = "bold 16px Arial";
                ctx.textAlign = "center";
                ctx.fillText(String(bloco.score), xNovoRecorde + 254, 294);
                ctx.font = "bold 20px Arial";
                ctx.fillText("TOQUE OU ENTER", largura / 2, 350);
                ctx.textAlign = "left";
            }
        } else {
            if (desenhaImagemCentralizada(imagemFim, (altura - imagemFim.naturalHeight) / 2)) {
                var xFim = (largura - imagemFim.naturalWidth) / 2;
                var yFim = (altura - imagemFim.naturalHeight) / 2;
                ctx.fillStyle = "#001441";
                ctx.fillRect(xFim + 260, yFim + 91, 40, 24);
                ctx.fillRect(xFim + 222, yFim + 127, 40, 24);
                ctx.fillStyle = "white";
                ctx.font = "bold 17px Arial";
                ctx.textAlign = "center";
                ctx.fillText(String(bloco.score), xFim + 280, yFim + 109);
                ctx.fillText(String(record), xFim + 242, yFim + 145);
                ctx.textAlign = "left";
            }
        }

        ctx.fillStyle = "white";
        ctx.font = "bold 16px Arial";
        ctx.textAlign = "center";
        ctx.fillText("TOQUE OU ENTER PARA JOGAR NOVAMENTE", largura / 2, 510);
        ctx.textAlign = "left";
    }

    if (estadoAtual == estadoDaTela.jogando || estadoAtual == estadoDaTela.final) {
        obstaculos.desenha();
    }

    if (estadoAtual == estadoDaTela.jogando) {
        coletaveis.desenha();
    }

    if (obstaculos.avisoNivel > 0) {
        ctx.fillStyle = "white";
        ctx.font = "30px Arial";
        ctx.textAlign = "center";
        ctx.fillText("Mudança de nível!", largura / 2, altura / 2);
        ctx.textAlign = "left";
    }

    chao.desenha();
    bloco.desenha();
}

main();
