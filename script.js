const slides = document.querySelectorAll('.bannerImg');
const textoBanner = document.getElementById('bannerTexto');
const subtitulo = document.getElementById('bannerSubtitulo');
const banner = document.querySelector('.banner');
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");

let currentSlide = 0;
let startX = 0;
let isDragging = false;


// Selecione os dots no topo do arquivo
const dots = document.querySelectorAll('.dot');

// 1. Crie a função para atualizar a aparência das bolinhas
function updateDots() {
  dots.forEach((dot, index) => {
    if (index === currentSlide) {
      dot.classList.add('active');
      dot.src = './img/ativo.webp'
    } else {
      dot.classList.remove('active');
      dot.src = './img/marcaBanner.webp'
    }
  });
}

// 2. Crie a função para clicar na bolinha e ir direto para o slide
function jumpToSlide(index) {
  currentSlide = index;
  updateContent();
  updateDots();
  resetTimer();
}


function updateContent() {
  // 1. Controle de opacidade das imagens
  slides.forEach(s => s.classList.remove('active'));
  slides[currentSlide].classList.add('active');

  // 2. DETECTAR SE É MOBILE (Largura menor ou igual a 768px)
  const isMobile = window.innerWidth <= 768;
 


  // 3. Reset básico
  subtitulo.style.display = 'block';

  // --- Lógica de Textos ---
  
  if (currentSlide === 0) {
    textoBanner.innerHTML = 'Conheça os nossos<br><span class="partners">partners</span>';
    subtitulo.innerHTML = ''; 
    subtitulo.style.display = 'none';

    // Slide 1: Centralizado tanto no mobile quanto no desktop
    textoBanner.style.top = '50%';
    // Dica: Se no mobile ficar ruim, mude para: isMobile ? '40%' : '50%';
  } 
  else {
    // Definindo valores dinâmicos para os slides de pessoas (1, 2 e 3)
    // No Mobile usamos %, no Desktop mantemos seus PX originais
    const titleTop = isMobile ? '20%' : '120px'; 
    const subTop = isMobile ? '25%' : '140px';
    

    if (currentSlide === 1) {
      textoBanner.innerHTML = 'João Simões';
      subtitulo.innerHTML = 'Founder, Head Comercial e Head Pedagógico do instituto; professor certificado pela Cambridge University na qualificação CELTA, e treinado em Cambridge pela Bell School, com foco em Creativity in the classroom.';
    } 
    else if (currentSlide === 2) {
      textoBanner.innerHTML = 'Alexandre Sales';
      subtitulo.innerHTML = 'Partner, Head Financeiro, parte do time comercial e parte do time pedagógico de Eagles do instituto.';
    }
    else if (currentSlide === 3) {
      textoBanner.innerHTML = 'Isabella Oliveira';
      subtitulo.innerHTML = '<span class="partners">Partner</span>, Head de Marketing e Head responsável pelo setor de Customer & Team Experience do instituto.';
    }

    // Aplica os estilos calculados na variável acima
    textoBanner.style.top = titleTop;
    subtitulo.style.top = subTop;
 ;
  }
  
  updateDots();
}

// Funções de Navegação
function nextSlide() {
  currentSlide = (currentSlide + 1) % slides.length;
  updateContent();
}

function prevSlide() {
  currentSlide = (currentSlide - 1 + slides.length) % slides.length;
  updateContent();
}

// --- LÓGICA DE ARRASTAR (SWIPE) ---

// Mouse
banner.addEventListener('mousedown', (e) => {
  startX = e.pageX;
  isDragging = true;
  // Impede o navegador de tentar arrastar a imagem como arquivo
  e.preventDefault(); 
});

window.addEventListener('mouseup', (e) => { // Melhor usar window para detectar soltura fora do banner
  if (!isDragging) return;
  const endX = e.pageX;
  const diff = startX - endX;

  if (Math.abs(diff) > 50) { // Sensibilidade
    if (diff > 0) nextSlide();
    else prevSlide();
  }
  
  isDragging = false;
  resetTimer();
});

// Touch (Mobile)
banner.addEventListener('touchstart', (e) => {
  startX = e.touches[0].clientX;
}, {passive: true});

banner.addEventListener('touchend', (e) => {
  const endX = e.changedTouches[0].clientX;
  const diff = startX - endX;

  if (Math.abs(diff) > 50) {
    if (diff > 0) nextSlide();
    else prevSlide();
  }
  
  resetTimer();
}, {passive: true});

// Automação
let autoPlay = setInterval(nextSlide, 4000);

function resetTimer() {
  clearInterval(autoPlay);
  autoPlay = setInterval(nextSlide, 4000);
}

hamburger.addEventListener("click", () => {
    // Alterna a classe 'active' no botão e no menu
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");
});

// Fecha o menu quando clicar em um link (boa prática de UX)
document.querySelectorAll(".nav-menu li a").forEach(n => n.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navMenu.classList.remove("active");
}));



const bannerImagesData = [
  {
    desktop: './img/truebanner_1x.webp',
    mobile: './img/truebannerMobile.webp' // Crie essa imagem vertical
  },
  {
    desktop: './img/joaoBanner.webp',
    mobile: './img/joaomobile.webp' // Crie essa imagem vertical
  },
  {
    desktop: './img/aleBanner.webp',
    mobile: './img/alemobile.webp'  // Crie essa imagem vertical
  },
  {
    desktop: './img/isaBanner.webp',
    mobile: './img/isaMobileBanner.webp'  // Crie essa imagem vertical
  }
];

// 2. Função que faz a mágica
function adjustBannerImages() {
  const isMobile = window.innerWidth <= 480; // Verifica se é celular
  const bannerElements = document.querySelectorAll('.bannerImg'); // Pega todas as imgs do banner

  bannerElements.forEach((img, index) => {
    // Segurança: verifica se existe dados para essa imagem no array
    if (bannerImagesData[index]) {
      const newSrc = isMobile ? bannerImagesData[index].mobile : bannerImagesData[index].desktop;
      
      // Só troca se o src for diferente (para evitar piscar a tela sem necessidade)
      // O 'getAttribute' pega o valor exato escrito no HTML para comparar
      if (img.getAttribute('src') !== newSrc) {
        img.src = newSrc;
      }
    }
  });
}

// 3. Executar a função
// Roda assim que a página carrega
document.addEventListener('DOMContentLoaded', adjustBannerImages);

// Roda sempre que a tela muda de tamanho (ex: virar o celular)
window.addEventListener('resize', adjustBannerImages);






