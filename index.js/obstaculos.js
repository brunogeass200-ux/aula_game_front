// Obstaculos: criacao, movimento, colisoes e mudancas de velocidade.
var obstaculos = {
    _obs: [],
    tempInsere: 0,
    somaPulo: 0,
    avisoNivel: 0,
    velocidades: [8, 9, 10, 11, 12,13, 14],
    tipos: [
        {
            imagem: "img/obstaculos/caixa_madeira.png",
            larguraImagem: 114,
            alturaImagem: 148,
            alturaDesenho: 80,
            margemLateral: 6,
            margemSuperior: 4
        },
        {
            imagem: "img/obstaculos/caixa_metalica.png",
            larguraImagem: 112,
            alturaImagem: 148,
            alturaDesenho: 80,
            margemLateral: 7,
            margemSuperior: 5
        },
        {
            imagem: "img/obstaculos/barril.png",
            larguraImagem: 91,
            alturaImagem: 149,
            alturaDesenho: 78,
            margemLateral: 8,
            margemSuperior: 5
        },
        {
            imagem: "img/obstaculos/espinho.png",
            larguraImagem: 125,
            alturaImagem: 120,
            alturaDesenho: 64,
            margemLateral: 10,
            margemSuperior: 18
        },
        {
            imagem: "img/obstaculos/obstaculo.png",
            larguraImagem: 171,
            alturaImagem: 139,
            alturaDesenho: 82,
            margemLateral: 9,
            margemSuperior: 8
        }
    ],
    imagens: {},

    insere: function () {
        var tipo = this.tipos[
            Math.floor(this.tipos.length * Math.random())
        ];
        var altura = tipo.alturaDesenho;
        var larguraVisual = Math.round(
            altura * tipo.larguraImagem / tipo.alturaImagem
        );

        this._obs.push({
            x: largura,
            altura: altura,
            largura: larguraVisual,
            tipo: tipo,
            velocidade: velocidade
        });

        this.tempInsere = 25 + Math.floor(50 * Math.random());
    },

    atualiza: function () {
        if (this.tempInsere == 0) {
            this.insere();
        } else {
            this.tempInsere--;
        }

        for (var i = 0; i < this._obs.length; i++) {
            var obs = this._obs[i];
            obs.x = obs.x - obs.velocidade;

            var margemLateral = Math.round(obs.largura * obs.tipo.margemLateral / 100);
            var margemSuperior = Math.round(obs.altura * obs.tipo.margemSuperior / 100);
            var colisaoX = obs.x + margemLateral;
            var colisaoLargura = obs.largura - margemLateral * 2;
            var colisaoY = chao.y - obs.altura + margemSuperior;
            var colisaoAltura = obs.altura - margemSuperior;

            if (bloco.x < colisaoX + colisaoLargura
                && bloco.x + bloco.largura >= colisaoX
                && bloco.y + bloco.altura >= colisaoY) {
                estadoAtual = estadoDaTela.final;
                paraMusica();
                reproduzEfeito("colisao");
            } else if (obs.x + obs.largura < 0) {
                bloco.score++;
                this._obs.splice(i, 1);
                this.somaPulo++;
                i--;
            }

            if (this.somaPulo > 10) {
                var velocidadesDisponiveis = this.velocidades.filter(function (item) {
                    return item !== velocidade;
                });

                velocidade = velocidadesDisponiveis[
                    Math.floor(Math.random() * velocidadesDisponiveis.length)
                ];

                this.somaPulo = 0;
                this.avisoNivel = 90;
            }
        }
    },

    limpa: function () {
        this._obs = [];
    },

    desenha: function () {
        for (var i = 0, total = this._obs.length; i < total; i++) {
            var obs = this._obs[i];
            var imagem = this.imagens[obs.tipo.imagem];

            if (imagem && imagem.complete) {
                ctx.drawImage(
                    imagem,
                    obs.x,
                    chao.y - obs.altura + 15,
                    obs.largura,
                    obs.altura
                );
            }
        }
    }
};

for (var i = 0; i < obstaculos.tipos.length; i++) {
    var caminho = obstaculos.tipos[i].imagem;
    var imagem = new Image();
    imagem.src = caminho;
    obstaculos.imagens[caminho] = imagem;
}