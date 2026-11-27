// ========================================
// ELEMENTOS DO LIVRO
// ========================================

const paginas = document.querySelectorAll(".pagina");

const anterior = document.getElementById("anterior");
const proximo = document.getElementById("proximo");
const contador = document.getElementById("contador");
const abrir = document.getElementById("abrir");

let paginaAtual = 0;


// ========================================
// NAVEGAÇÃO DO LIVRO
// ========================================

function atualizarLivro() {
    paginas.forEach(function(pagina, indice) {
        pagina.classList.remove("ativa");

        if (indice === paginaAtual) {
            pagina.classList.add("ativa");
        }
    });

    if (anterior) {
        anterior.disabled = paginaAtual === 0;
    }

    if (proximo) {
        proximo.disabled = paginaAtual === paginas.length - 1;
    }

    if (contador) {
        contador.textContent =
            (paginaAtual + 1) + " / " + paginas.length;
    }
}

function avancarPagina() {
    if (paginaAtual < paginas.length - 1) {
        paginaAtual++;
        atualizarLivro();
    }
}

function voltarPagina() {
    if (paginaAtual > 0) {
        paginaAtual--;
        atualizarLivro();
    }
}

if (proximo) {
    proximo.addEventListener("click", avancarPagina);
}

if (anterior) {
    anterior.addEventListener("click", voltarPagina);
}

if (abrir) {
    abrir.addEventListener("click", avancarPagina);
}


// ========================================
// PLAYER DE MÚSICA
// ========================================

const musicas = [
    {
        nome: "No One Noticed",
        artista: "The Marías",
        arquivo: "musica/trilha.opus"
    },
    {
        nome: "In a Good Way",
        artista: "Faye Webster",
        arquivo: "musica/msc1.opus"
    },
    {
        nome: "Kingston",
        artista: "Faye Webster",
        arquivo: "musica/msc2.opus"
    },
    {
        nome: "Over the Moon",
        artista: "The Marías",
        arquivo: "musica/msc3.m4a"
    },
    {
        nome: "Bags",
        artista: "Clairo",
        arquivo: "musica/msc4.opus"
    },
    {
        nome: "Show Me How",
        artista: "Men I Trust",
        arquivo: "musica/msc5.opus"
    },
    {
        nome: "My Love Mine All Mine",
        artista: "Mitski",
        arquivo: "musica/msc6.opus"
    },
    {
        nome: "Glue Song",
        artista: "beabadoobee",
        arquivo: "musica/msc7.opus"
    },
    {
        nome: "Mrs Magic",
        artista: "Strawberry Guy",
        arquivo: "musica/msc8.opus"
    },
    {
        nome: "Let Her Go",
        artista: "Mac DeMarco",
        arquivo: "musica/msc9.opus"
    },
    {
        nome: "Infrunami",
        artista: "Steve Lacy",
        arquivo: "musica/msc10.opus"
    },
    {
        nome: "Stolen From Each Other",
        artista: "Nova Charisma",
        arquivo: "musica/msc11.opus"
    }
];

const musica = document.getElementById("musica");
const controleMusica = document.getElementById("controle-musica");
const nomeMusica = document.getElementById("nome-musica");
const artistaMusica = document.getElementById("artista-musica");

const anteriorMusica = document.getElementById("anterior-musica");
const proximaMusica = document.getElementById("proxima-musica");

const progressoMusica = document.getElementById("progresso-musica");
const tempoMusica = document.getElementById("tempo-musica");

let indiceMusica = 0;

function formatarTempo(segundos) {
    if (!Number.isFinite(segundos)) {
        return "0:00";
    }

    const minutos = Math.floor(segundos / 60);
    const restante = Math.floor(segundos % 60);

    return `${minutos}:${String(restante).padStart(2, "0")}`;
}

function atualizarBotao() {
    if (!controleMusica || !musica) return;

    controleMusica.textContent = musica.paused ? "▶" : "Ⅱ";

    controleMusica.setAttribute(
        "aria-label",
        musica.paused ? "Tocar música" : "Pausar música"
    );
}

// Abrir e fechar o painel do mini player
const botaoMenuMusica = document.getElementById("menu-musica");
const painelMiniMusica = document.getElementById("painel-musica");

if (botaoMenuMusica && painelMiniMusica) {
    botaoMenuMusica.addEventListener("click", () => {
        const vaiAbrir = painelMiniMusica.hidden;

        painelMiniMusica.hidden = !vaiAbrir;
        botaoMenuMusica.textContent = vaiAbrir ? "×" : "⋮";
        botaoMenuMusica.setAttribute("aria-expanded", String(vaiAbrir));
    });
}

function carregarMusica(indice, tocar = false) {
    if (!musica) return;

    indiceMusica = indice;

    const atual = musicas[indice];

    musica.pause();

    musica.src = atual.arquivo;
    musica.load();

    if (nomeMusica) {
        nomeMusica.textContent = atual.nome;
    }

    if (artistaMusica) {
        artistaMusica.textContent = atual.artista;
    }

    if (progressoMusica) {
        progressoMusica.value = 0;
    }

    if (tempoMusica) {
        tempoMusica.textContent = "0:00 / 0:00";
    }

    atualizarBotao();

    if (tocar) {
        musica.play()
            .then(atualizarBotao)
            .catch(erro => {
                console.log("Erro ao reproduzir:", erro);
                atualizarBotao();
            });
    }
}

// Tocar e pausar

if (controleMusica && musica) {
    controleMusica.addEventListener("click", async () => {
        if (musica.paused) {
            try {
                await musica.play();
            } catch (erro) {
                console.log("Erro ao reproduzir:", erro);
            }
        } else {
            musica.pause();
        }

        atualizarBotao();
    });
}

// Trocar músicas

function trocarMusica(direcao) {
    const estavaTocando = musica && !musica.paused;

    const novoIndice =
        (indiceMusica + direcao + musicas.length) % musicas.length;

    carregarMusica(novoIndice, estavaTocando);
}

if (anteriorMusica) {
    anteriorMusica.addEventListener("click", () => {
        trocarMusica(-1);
    });
}

if (proximaMusica) {
    proximaMusica.addEventListener("click", () => {
        trocarMusica(1);
    });
}

// Atualizar duração e progresso

if (musica) {
    musica.addEventListener("loadedmetadata", () => {
        if (tempoMusica) {
            tempoMusica.textContent =
                `0:00 / ${formatarTempo(musica.duration)}`;
        }
    });

    musica.addEventListener("timeupdate", () => {
        if (!Number.isFinite(musica.duration)) return;

        if (progressoMusica) {
            progressoMusica.value =
                (musica.currentTime / musica.duration) * 100;
        }

        if (tempoMusica) {
            tempoMusica.textContent =
                `${formatarTempo(musica.currentTime)} / ${formatarTempo(musica.duration)}`;
        }
    });

    // Avançar pela barra de progresso

    if (progressoMusica) {
        progressoMusica.addEventListener("input", () => {
            if (!Number.isFinite(musica.duration)) return;

            musica.currentTime =
                (progressoMusica.value / 100) * musica.duration;
        });
    }

    // Próxima música automaticamente

    musica.addEventListener("ended", () => {
        const proxima = (indiceMusica + 1) % musicas.length;

        carregarMusica(proxima, true);
    });

    musica.addEventListener("error", () => {
        console.log("Erro ao carregar música:", musica.src);
    });

    carregarMusica(0);
}


// ========================================
// CONTAGEM REGRESSIVA
// ========================================

const bloqueio = document.getElementById("bloqueio");

const elementoDias = document.getElementById("dias");
const elementoHoras = document.getElementById("horas");
const elementoMinutos = document.getElementById("minutos");

// 8 de dezembro de 2026, à meia-noite
const aniversario = new Date(2026, 11, 8, 0, 0, 0);

function atualizarContagem() {
    const agora = new Date();

    const diferenca = aniversario.getTime() - agora.getTime();

    // O aniversário chegou!

    if (diferenca <= 0) {
        if (bloqueio) {
            bloqueio.style.display = "none";
        }

        return;
    }

    const dias = Math.floor(
        diferenca / (1000 * 60 * 60 * 24)
    );

    const horas = Math.floor(
        (diferenca / (1000 * 60 * 60)) % 24
    );

    const minutos = Math.floor(
        (diferenca / (1000 * 60)) % 60
    );

    if (elementoDias) {
        elementoDias.textContent =
            String(dias).padStart(2, "0");
    }

    if (elementoHoras) {
        elementoHoras.textContent =
            String(horas).padStart(2, "0");
    }

    if (elementoMinutos) {
        elementoMinutos.textContent =
            String(minutos).padStart(2, "0");
    }
}


// ========================================
// INICIALIZAÇÃO
// ========================================

atualizarLivro();
atualizarContagem();

setInterval(atualizarContagem, 1000);

console.log("Site carregado!");
console.log("Data atual:", new Date());
console.log("Data do aniversário:", aniversario);
console.log("Músicas cadastradas:", musicas.length);

