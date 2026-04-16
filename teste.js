
// Intro Coração:
const coracao = document.querySelector(".coracao");
const intro = document.getElementById("intro");
const conteudo = document.getElementById("conteudo");

coracao.addEventListener("click", () => {
    coracao.classList.add("abrir");

    setTimeout(() => {
        intro.style.display ="none";
        conteudo.classList.add("mostrar");
        conteudo.style.display = "block";
    }, 500);
});

// Botão fugitivo
const nao = document.getElementById("nao");
const limite = document.getElementById("limite");

nao.addEventListener("mouseover",() => {
    const largura = limite.clientWidth;
    const altura = limite.clientHeight;

    const x = Math.random() * (largura - nao.offsetWidth);
    const y = Math.random() * (altura - nao.offsetHeight);

    nao.style.left = x + "px";
    nao.style.top = y + "px";
});

//carrossel
const carrossel = document.querySelector(".carrossel");
const imagens = document.querySelectorAll(".carrossel img");

let indice = 0;
let startX = 0;
let endX = 0;
let intervalo;

// --- FUNÇÕES ---

function mostrarImagem(i) {
  imagens.forEach(img => img.classList.remove("ativo"));
  imagens[i].classList.add("ativo");
}

function proxima() {
  indice = (indice + 1) % imagens.length;
  mostrarImagem(indice);
}

function anterior() {
  indice = (indice - 1 + imagens.length) % imagens.length;
  mostrarImagem(indice);
}

// --- AUTO PLAY ---

function iniciarAuto() {
  intervalo = setInterval(proxima, 3000);
}

function resetAuto() {
  clearInterval(intervalo);
  iniciarAuto();
}

// --- SWIPE (CELULAR) ---

carrossel.addEventListener("touchstart", (e) => {
  startX = e.touches[0].clientX;
});

carrossel.addEventListener("touchend", (e) => {
  endX = e.changedTouches[0].clientX;
  handleSwipe();
});

// --- SWIPE (PC) ---

carrossel.addEventListener("pointerdown", (e) => {
  startX = e.clientX;
});

carrossel.addEventListener("pointerup", (e) => {
  endX = e.clientX;
  handleSwipe();
});

// --- DETECTAR DIREÇÃO ---

function handleSwipe() {
  const distancia = startX - endX;

  if (distancia > 50) {
    proxima();
    resetAuto();
  } else if (distancia < -50) {
    anterior();
    resetAuto();
  }
}

// --- INICIAR ---

mostrarImagem(indice);
iniciarAuto();
//esconder as perguntas

const surpresa = document.getElementById("surpresa");
const mostrar = document.getElementById("mostrar");

surpresa.style.display = "none";

mostrar.addEventListener("click", function(){
    surpresa.style.display = "block";
});

//calculo datas

const dataInicial = new Date("2025-09-04");
const dataAgora = new Date();
const diferença = dataAgora - dataInicial;
const dias = Math.floor(diferença/(1000*60*60*24));

document.getElementById("contador").textContent = `Estamos juntos há ${dias} dias 💖`;

//botao fugitivo celular

function moverBotao (e){
    e.preventDefault();
}

nao.addEventListener("touchstart", moverBotao);