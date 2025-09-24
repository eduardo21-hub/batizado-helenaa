// Abrir porta
const portas = document.querySelectorAll('.porta');
const conteudo = document.getElementById('conteudo');
const portaContainer = document.getElementById('porta');
const confeteContainer = document.getElementById('confete-container');

portas.forEach(p => p.addEventListener('click', () => {
  portas[0].classList.add('aberta');
  portas[1].classList.add('aberta');
  setTimeout(() => {
    portaContainer.style.display = 'none';
    conteudo.style.opacity = 1;
    soltarConfete();
    document.body.style.overflow = "auto";
  }, 1500);
}));

// Confete
function soltarConfete() {
  for (let i = 0; i < 150; i++) {
    const confete = document.createElement('div');
    confete.classList.add('confete');
    confete.style.left = Math.random() * 100 + 'vw';
    confete.style.top = -10 + 'px';
    confete.style.backgroundColor = `hsl(${Math.random() * 360}, 70%, 60%)`;
    confete.style.animationDuration = (Math.random() * 3 + 2) + 's';
    confeteContainer.appendChild(confete);

    setTimeout(() => confete.remove(), 5000);
  }
}

// Formulário
const form = document.getElementById('form');
const respostaMensagem = document.getElementById('respostaMensagem');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  respostaMensagem.textContent = "Obrigado por confirmar!";
});
