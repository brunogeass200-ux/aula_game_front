// Jogador: movimento, pulos, pontuação e desenho.

function Sprite(x, y, largura, altura) {
	this.x = x;
	this.y = y;
	this.largura = largura;
	this.altura = altura;

	this.desenha = function(xCanvas, yCanvas) 
    {
	    ctx.drawImage(img, // de onde se origina a imagem
        this.x, this.y, this.largura, this.altura, // Origem

        xCanvas, yCanvas, this.largura, this.altura);// Destino
	                                }
}

var bg = new Sprite(0, 0, 600, 600)
var spriteBoneco = new Sprite(618, 16, 87, 87)
var chaoSprite = new Sprite(0, 600, 600, 50)
var inicioSprite = new Sprite(720, 0, 440, 190)
var fimSprite = new Sprite(720, 210, 440, 200)
var novoRecordSprite = new Sprite(600, 430, 440, 190)
var recordSprite = new Sprite(600, 640, 440, 80)

var quadrosCorrida = [];
var quadrosPulo = [];
var quadrosQueda = [];
var quadrosAterrissagem = [];

for (var i = 1; i <= 4; i++) {
    var quadroCorrida = new Image();
    quadroCorrida.src = "img/personagem/corrida/frame_" + i + ".png";
    quadrosCorrida.push(quadroCorrida);
}

for (var i = 1; i <= 2; i++) {
    var quadroPulo = new Image();
    quadroPulo.src = "img/personagem/pulo/frame_" + i + ".png";
    quadrosPulo.push(quadroPulo);

    var quadroQueda = new Image();
    quadroQueda.src = "img/personagem/queda/frame_" + i + ".png";
    quadrosQueda.push(quadroQueda);

    var quadroAterrissagem = new Image();
    quadroAterrissagem.src = "img/personagem/aterrissagem/frame_" + i + ".png";
    quadrosAterrissagem.push(quadroAterrissagem);
}



var bloco = {
	y: 50,
	x: 50,
	altura: 72,
	largura: 46,
	cor: "red",
	gravidade: 1.5,
	velocidade: 0,
	forcaDoPulo: 25,
	qdtpulos: 0,
	score: 0,
    contadorAterrissagem: 0,
    emQueda: false,
    yOriginalDoPulo: null,
    somQuedaAtivado: false,

	atualiza: function () {
        var estavaNoChao = this.y >= chao.y - this.altura;
        var yAntesDaAtualizacao = this.y;
		this.velocidade = this.gravidade + this.velocidade;
		this.y = this.y + this.velocidade;

        if (this.yOriginalDoPulo != null
            && !this.somQuedaAtivado
            && this.velocidade > 0
            && yAntesDaAtualizacao < this.yOriginalDoPulo
            && this.y >= this.yOriginalDoPulo) {
            this.somQuedaAtivado = true;
            reproduzEfeito("queda");
        }

		if (this.y > chao.y - this.altura && estadoAtual != estadoDaTela.final) {
			this.y = chao.y - this.altura;
			this.qdtpulos = 0;
			this.velocidade = 0;
            this.emQueda = false;
		}

        var estaNoChao = this.y >= chao.y - this.altura;
        if (!estavaNoChao && estaNoChao) {
            this.contadorAterrissagem = 18;
            this.emQueda = false;
        }

        if (this.contadorAterrissagem > 0) {
            this.contadorAterrissagem--;
        }
	},

	reset: function () {
		this.velocidade = 0;
		this.y = 0;
        this.contadorAterrissagem = 0;
        this.emQueda = false;
        this.yOriginalDoPulo = null;
        this.somQuedaAtivado = false;

		if (this.score > record) {
			localStorage.setItem("record", this.score);
			record = this.score;
		}

		this.score = 0;
	},

	pula: function () {
		if (this.qdtpulos < maxPulos) {
            if (this.qdtpulos == 0) {
                this.yOriginalDoPulo = this.y;
                this.somQuedaAtivado = false;
            }
			this.velocidade = -this.forcaDoPulo;
			this.qdtpulos += 1;
            reproduzEfeito("pulo");
		}
	},

	desenha: function () {
        var quadro;

        if (this.contadorAterrissagem > 0) {
            quadro = quadrosAterrissagem[Math.floor(this.contadorAterrissagem / 9) % 2];
        } else if (this.velocidade < 0) {
            quadro = quadrosPulo[0];
        } else if (this.velocidade > 0 && this.y < chao.y - this.altura) {
            quadro = quadrosQueda[Math.floor(frames / 8) % 2];
        } else if (estadoAtual == estadoDaTela.jogando) {
            quadro = quadrosCorrida[Math.floor(frames / 8) % quadrosCorrida.length];
        } else {
            quadro = quadrosCorrida[0];
        }

        if (!quadro) {
            return;
        }

        var alturaDesenho = 96;
        var larguraDesenho = Math.round(
            alturaDesenho * quadro.naturalWidth / quadro.naturalHeight
        );

        ctx.drawImage(
            quadro,
            this.x + this.largura / 2 - larguraDesenho / 2,
            this.y + this.altura - alturaDesenho + 10,
            larguraDesenho,
            alturaDesenho
        );
	}
};
 