// Controles, inicio e loop principal do jogo.
function clique(event) {
    if (estadoAtual == estadoDaTela.jogando) {
        bloco.pula();
    } else if (estadoAtual == estadoDaTela.jogar) {
        velocidade = obstaculos.velocidades[
            Math.floor(obstaculos.velocidades.length * Math.random())
        ];
        estadoAtual = estadoDaTela.jogando;
        obstaculos.limpa();
        iniciaMusica();
    } else if (estadoAtual == estadoDaTela.final) {
        estadoAtual = estadoDaTela.jogar;
        bloco.reset();
    }
}

function teclaEspaco(event) {
    if (event.code == "Space") {
        event.preventDefault();
        clique(event);
    }
}

function main() {
    altura = window.innerHeight;
    largura = window.innerWidth;

    if (largura >= 500) {
        largura = 600;
        altura = 600;
    }

    canvas = document.createElement("canvas");
    canvas.width = largura;
    canvas.height = altura;
    canvas.style.border = "1px solid #000";

    ctx = canvas.getContext("2d");
    document.body.appendChild(canvas);
    document.addEventListener("keydown", teclaEspaco);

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
    
    img = new Image();
    img.src = "img/spritesheet_novo.png";

    fundoCenario = new Image();
    fundoCenario.src = "img/cenario/fundo.png";

    chaoCenario = new Image();
    chaoCenario.src = "img/cenario/chao.png";

    roda();
}

function roda() {
    frames++;
    atualiza();
    desenha();
    window.requestAnimationFrame(roda);
}

function atualiza() {
    if (estadoAtual == estadoDaTela.jogando) {
        obstaculos.atualiza();
    }

    if (obstaculos.avisoNivel > 0) {
        obstaculos.avisoNivel--;
    }

    chao.atualiza();
    bloco.atualiza();
}

function desenha() {
    if (fundoCenario && fundoCenario.complete) {
        ctx.drawImage(fundoCenario, 0, 0, 600, 600);
    } else {
        bg.desenha(0, 0);
    }
    if (estadoAtual == estadoDaTela.jogando) {
        ctx.fillStyle = "white";// Desenha o score do jogador.
        ctx.font = "50px arial";
        ctx.fillText(bloco.score, 30, 40);
    }

    if (estadoAtual == estadoDaTela.jogar) {
        inicioSprite.desenha(80, 205);


    } else if (estadoAtual == estadoDaTela.final) {
       
        if (bloco.score > record) {
            novoRecordSprite.desenha(80, 205);
        } else {
            fimSprite.desenha(80, 100);
            recordSprite.desenha(80, 350);
        }

        
    }

    if (estadoAtual == estadoDaTela.jogando || estadoAtual == estadoDaTela.final) {
        obstaculos.desenha();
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