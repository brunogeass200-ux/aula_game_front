// Valores e elementos compartilhados pelos outros arquivos.
var canvas;
var ctx;
var altura;
var largura;
var frames = 0;
var maxPulos = 3;
var velocidade = 8;
var record;
var estadoAtual;
var img;
var fundoCenario;
var chaoCenario;
var audioDoJogo;

function iniciaAudio() {
    var volumeMusica = localStorage.getItem("volumeMusica");
    var volumeEfeitos = localStorage.getItem("volumeEfeitos");
    var silenciado = localStorage.getItem("audioSilenciado");

    audioDoJogo = {
        musica: new Audio("img/som/musica.mp3"),
        pulo: new Audio("img/som/som de pulo.mp3"),
        queda: new Audio("img/som/queda.mp3"),
        colisao: new Audio("img/som/colição.mp3"),
        silenciado: silenciado == "true"
    };

    audioDoJogo.musica.loop = true;
    audioDoJogo.musica.volume = volumeMusica == null ? 0.5 : Number(volumeMusica);
    audioDoJogo.pulo.volume = volumeEfeitos == null ? 0.7 : Number(volumeEfeitos);
    audioDoJogo.queda.volume = volumeEfeitos == null ? 0.7 : Number(volumeEfeitos);
    audioDoJogo.colisao.volume = volumeEfeitos == null ? 0.7 : Number(volumeEfeitos);
}

function iniciaMusica() {
    if (!audioDoJogo || audioDoJogo.silenciado) {
        return;
    }

    audioDoJogo.musica.play().catch(function () {});
}

function paraMusica() {
    if (!audioDoJogo) {
        return;
    }

    audioDoJogo.musica.pause();
    audioDoJogo.musica.currentTime = 0;
}

function reproduzEfeito(nome) {
    if (!audioDoJogo || audioDoJogo.silenciado) {
        return;
    }

    if (nome == "queda") {
        audioDoJogo.pulo.pause();
        audioDoJogo.pulo.currentTime = 0;
    }

    var efeito = audioDoJogo[nome];
    if (!efeito) {
        return;
    }

    efeito.currentTime = 0;
    efeito.play().catch(function () {});
}

var estadoDaTela = {
    jogar: 0,
    jogando: 1,
    final: 2
};

// Chao desenhado na parte inferior do canvas.
var chao = {
    y: 550,
    x: 0,
    altura: 50,
    cor: "#ffdf70",

    atualiza: function () {
        this.x = this.x - velocidade;
        if (this.x <= -chaoSprite.largura) {
            this.x = 0;
        }

    },

    desenha: function () {
        if (chaoCenario && chaoCenario.complete) {
            ctx.drawImage(chaoCenario, this.x, this.y, 600, this.altura);
            ctx.drawImage(chaoCenario, this.x + 600, this.y, 600, this.altura);
        } else {
            chaoSprite.desenha(this.x, this.y);
            chaoSprite.desenha(this.x + chaoSprite.largura, this.y);
        }
    }
};