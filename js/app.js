/* Sabor Acessível: App Logic v2
   Impeccable: animate, delight, polish, harden, overdrive applied */

const recipes = [
  { id:1, image:"assets/images/bolo-cenoura.png", title:"Bolo de Cenoura com Cobertura de Chocolate", category:"Bolos",
    time:"1 hora", servings:"10 porções", difficulty:"Fácil",
    description:"Um clássico da cozinha brasileira: bolo fofinho de cenoura coberto com uma calda generosa de chocolate.",
    ingredients:["3 cenouras médias descascadas e picadas","4 ovos","1 xícara de óleo vegetal","2 xícaras de açúcar","2 e meia xícaras de farinha de trigo","1 colher de sopa de fermento em pó"],
    steps:["Pré-aqueça o forno a 180 graus.","Bata no liquidificador as cenouras, os ovos e o óleo até ficar homogêneo.","Despeje em uma tigela e misture o açúcar e a farinha delicadamente.","Adicione o fermento por último e misture suavemente.","Despeje em uma forma untada e enfarinhada.","Asse por 40 minutos ou até dourar.","Para a cobertura, derreta 3 colheres de chocolate em pó com 1 colher de manteiga e 1 xícara de açúcar em fogo baixo.","Despeje a cobertura sobre o bolo ainda quente."],
    cobertura:{ ingredients:["3 colheres de sopa de chocolate em pó","1 colher de sopa de manteiga","1 xícara de açúcar","Meio copo de leite"] }
  },
  { id:2, image:"assets/images/sopa-abobora.png", title:"Sopa Cremosa de Abóbora", category:"Sopas",
    time:"45 minutos", servings:"6 porções", difficulty:"Fácil",
    description:"Sopa quentinha e aveludada, perfeita para dias frios. Nutritiva e reconfortante.",
    ingredients:["1 abóbora cabotiá média descascada e picada","1 batata média descascada e picada","1 cebola picada","2 dentes de alho picados","1 litro de caldo de legumes","Sal e pimenta-do-reino a gosto","1 colher de sopa de azeite","Salsinha picada para decorar"],
    steps:["Aqueça o azeite em uma panela grande.","Refogue a cebola e o alho até dourar levemente.","Adicione a abóbora e a batata picadas.","Cubra com o caldo de legumes e deixe cozinhar por 25 minutos até os legumes ficarem macios.","Bata tudo no liquidificador até ficar cremoso.","Volte para a panela, ajuste o sal e a pimenta.","Sirva quente, decorando com salsinha picada."]
  },
  { id:3, image:"assets/images/omelete-queijo.png", title:"Omelete de Queijo e Ervas", category:"Café da Manhã",
    time:"15 minutos", servings:"1 porção", difficulty:"Fácil",
    description:"Rápido, nutritivo e saboroso. Perfeito para começar o dia com energia.",
    ingredients:["3 ovos","2 colheres de sopa de leite","Meio xícara de queijo mussarela ralado","1 colher de sopa de manteiga","Sal e pimenta a gosto","Salsinha e cebolinha picadas"],
    steps:["Quebre os ovos em uma tigela e bata com o leite, sal e pimenta.","Aqueça a manteiga em uma frigideira antiaderente em fogo médio.","Despeje a mistura de ovos na frigideira.","Quando as bordas começarem a firmar, adicione o queijo e as ervas de um lado.","Dobre o omelete ao meio com cuidado.","Cozinhe por mais 1 minuto e sirva imediatamente."]
  },
  { id:4, image:"assets/images/arroz-doce.png", title:"Arroz Doce Cremoso", category:"Sobremesas",
    time:"40 minutos", servings:"8 porções", difficulty:"Fácil",
    description:"Sobremesa tradicional, doce e perfumada com canela. Conforto em cada colherada.",
    ingredients:["1 xícara de arroz","2 xícaras de água","3 xícaras de leite","1 xícara de açúcar","1 lata de leite condensado","Canela em pau e em pó","Casca de 1 limão"],
    steps:["Cozinhe o arroz na água com a canela em pau e a casca de limão até secar.","Retire a canela e a casca de limão.","Adicione o leite e o açúcar, mexendo sempre.","Cozinhe em fogo baixo por 15 minutos, mexendo para não grudar.","Adicione o leite condensado e mexa por mais 5 minutos.","Despeje em um refratário e polvilhe canela em pó por cima.","Sirva quente ou frio, como preferir."]
  },
  { id:5, image:"assets/images/salada-graodebico.png", title:"Salada Nutritiva de Grão-de-Bico", category:"Saladas",
    time:"20 minutos", servings:"4 porções", difficulty:"Fácil",
    description:"Salada fresca, rica em proteínas e fibras. Ótima para uma refeição leve e completa.",
    ingredients:["2 xícaras de grão-de-bico cozido e escorrido","1 pepino picado em cubos","2 tomates picados em cubos","Meia cebola roxa picada fina","1 punhado de salsinha picada","Suco de 1 limão","3 colheres de sopa de azeite","Sal e pimenta a gosto"],
    steps:["Em uma tigela grande, misture o grão-de-bico, o pepino, os tomates e a crudicidade da cebola.","Adicione a salsinha picada.","Tempere com o suco de limão, azeite, sal e pimenta.","Misture delicadamente para não amassar o grão-de-bico.","Deixe descansar na geladeira por 10 minutos antes de servir."]
  },
  { id:6, image:"assets/images/cha-camomila.png", title:"Chá de Camomila com Mel e Limão", category:"Bebidas",
    time:"10 minutos", servings:"2 xícaras", difficulty:"Fácil",
    description:"Bebida calmante e reconfortante, perfeita para relaxar no final do dia.",
    ingredients:["2 saquinhos de chá de camomila","2 xícaras de água quente","2 colheres de chá de mel","Suco de meio limão","Folhinhas de hortelã (opcional)"],
    steps:["Ferva a água e desligue o fogo.","Coloque os saquinhos de camomila na água quente.","Deixe em infusão por 5 minutos.","Retire os saquinhos e adicione o mel, mexendo bem.","Esprema o limão e adicione o suco.","Decore com folhinhas de hortelã se desejar.","Sirva morno."]
  }
];

const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);

/* ═══════════════════════════════════════════
   TTS Engine: Enhanced Voice Selection
   ═══════════════════════════════════════════ */
class TTSEngine {
  constructor() {
    this.synth = window.speechSynthesis;
    this.utterance = null;
    this.isPlaying = false;
    this.isPaused = false;
    this.preferredVoice = null;
    this.voicesLoaded = false;
    this._loadVoices();
  }

  _loadVoices() {
    const tryLoad = () => {
      const voices = this.synth.getVoices();
      if (voices.length === 0) return;
      this.voicesLoaded = true;
      // Priority order for clear Portuguese voices:
      // 1. Google PT-BR female (clearest)
      // 2. Microsoft female PT-BR voices
      // 3. Any PT-BR female voice
      // 4. Any PT voice
      const priorities = [
        v => v.lang === 'pt-BR' && v.name.includes('Google') && v.name.includes('feminino'),
        v => v.lang === 'pt-BR' && v.name.includes('Google'),
        v => v.lang === 'pt-BR' && /female|feminino|francisca|fernanda|maria/i.test(v.name),
        v => v.lang === 'pt-BR' && /microsoft/i.test(v.name) && /female|feminino|francisca|fernanda/i.test(v.name),
        v => v.lang === 'pt-BR' && /microsoft/i.test(v.name),
        v => v.lang === 'pt-BR',
        v => v.lang.startsWith('pt') && /female|feminino/i.test(v.name),
        v => v.lang.startsWith('pt'),
      ];
      for (const test of priorities) {
        const match = voices.find(test);
        if (match) { this.preferredVoice = match; break; }
      }
      console.log('[TTS] Voz selecionada:', this.preferredVoice?.name || 'padrão do sistema');
    };
    tryLoad();
    if (!this.voicesLoaded) {
      this.synth.addEventListener('voiceschanged', tryLoad);
    }
  }

  speak(text) {
    this.stop();
    // Re-check voices if not loaded yet
    if (!this.voicesLoaded) this._loadVoices();

    this.utterance = new SpeechSynthesisUtterance(text);
    this.utterance.lang = 'pt-BR';
    this.utterance.rate = 0.82;   // Slightly slower for clarity with elderly users
    this.utterance.pitch = 1.05;  // Slightly higher for warmth
    this.utterance.volume = 1;

    if (this.preferredVoice) {
      this.utterance.voice = this.preferredVoice;
    }

    this.utterance.onend = () => {
      this.isPlaying = false;
      this.isPaused = false;
      this.updateUI();
    };
    this.utterance.onerror = () => {
      this.isPlaying = false;
      this.isPaused = false;
      this.updateUI();
    };

    // Chrome workaround: long texts get cut off. Break into chunks.
    this.synth.speak(this.utterance);
    this.isPlaying = true;
    this.isPaused = false;
    this.updateUI();
  }

  pause() {
    if (this.isPlaying && !this.isPaused) {
      this.synth.pause();
      this.isPaused = true;
      this.updateUI();
    }
  }
  resume() {
    if (this.isPaused) {
      this.synth.resume();
      this.isPaused = false;
      this.updateUI();
    }
  }
  stop() {
    this.synth.cancel();
    this.isPlaying = false;
    this.isPaused = false;
    this.updateUI();
  }
  toggle() {
    if (!this.isPlaying) return;
    this.isPaused ? this.resume() : this.pause();
  }
  updateUI() {
    const play = $('#tts-play'), pause = $('#tts-pause'), status = $('#tts-status');
    if (!play) return;
    play.classList.toggle('active', this.isPlaying && !this.isPaused);
    pause.classList.toggle('active', this.isPaused);
    if (this.isPlaying && !this.isPaused) {
      status.textContent = '🔊 Lendo receita em voz alta...';
    } else if (this.isPaused) {
      status.textContent = '⏸️ Leitura pausada. Clique para continuar.';
    } else {
      status.textContent = 'Clique em "Ouvir Receita" para escutar';
    }
  }
}
const tts = new TTSEngine();

/* ═══════════════════════════════════════════
   Mode Toggle
   ═══════════════════════════════════════════ */
function initMode() {
  const m = localStorage.getItem('sabor-mode') || 'normal';
  document.documentElement.setAttribute('data-mode', m);
  updateModeLabel(m);
}
function toggleMode() {
  const c = document.documentElement.getAttribute('data-mode');
  const n = c === 'inclusion' ? 'normal' : 'inclusion';
  document.documentElement.setAttribute('data-mode', n);
  localStorage.setItem('sabor-mode', n);
  updateModeLabel(n);
  announce(n === 'inclusion'
    ? 'Modo inclusão ativado. Alto contraste e fontes maiores.'
    : 'Modo normal ativado.');
}
function updateModeLabel(m) {
  const l = $('#mode-label'), i = $('#mode-icon'), b = $('#hero-mode-btn');
  if (l) l.textContent = m === 'inclusion' ? 'Modo Inclusão' : 'Modo Normal';
  if (i) i.textContent = m === 'inclusion' ? '♿' : '👁️';
  if (b) b.textContent = m === 'inclusion' ? 'Desativar Modo Inclusão' : 'Ativar Modo Inclusão';
  const tog = $('#mode-toggle');
  if (tog) tog.setAttribute('aria-pressed', m === 'inclusion' ? 'true' : 'false');
}
function announce(msg) {
  const a = $('#sr-announce');
  if (a) { a.textContent = ''; requestAnimationFrame(() => { a.textContent = msg; }); }
}

$('#mode-toggle')?.addEventListener('click', toggleMode);
$('#hero-mode-btn')?.addEventListener('click', toggleMode);

/* ═══════════════════════════════════════════
   Render Recipe Cards: with real photos
   ═══════════════════════════════════════════ */
function renderRecipes(filter = 'Todas') {
  const grid = $('#recipe-grid');
  if (!grid) return;
  grid.innerHTML = '';
  const list = filter === 'Todas' ? recipes : recipes.filter(r => r.category === filter);

  list.forEach((r, i) => {
    const card = document.createElement('article');
    card.className = 'recipe-card reveal stagger';
    card.style.setProperty('--i', i);
    card.setAttribute('role', 'article');
    card.setAttribute('aria-label', r.title);

    card.innerHTML = `
      <a href="#" class="recipe-card__link" data-recipe-id="${r.id}"
         aria-label="Abrir receita: ${r.title}">
        <div class="recipe-card__image">
          <img src="${r.image}" alt="Foto da receita: ${r.title}" loading="lazy" />
        </div>
        <div class="recipe-card__content">
          <h3 class="recipe-card__title">${r.title}</h3>
          <div class="recipe-card__meta">
            <span>⏱️ ${r.time}</span>
            <span>👥 ${r.servings}</span>
          </div>
          <p class="recipe-card__desc">${r.description}</p>
        </div>
      </a>`;

    card.querySelector('a').addEventListener('click', e => {
      e.preventDefault();
      openRecipeModal(r);
    });
    grid.appendChild(card);
  });
  observeReveals();
}

/* ═══════════════════════════════════════════
   Recipe Modal
   ═══════════════════════════════════════════ */
function openRecipeModal(r) {
  const mc = $('#recipe-modal-content'), mb = $('#recipe-modal-backdrop');
  if (!mc || !mb) return;
  const extra = r.cobertura
    ? `<h3>Ingredientes da Cobertura</h3><ul>${r.cobertura.ingredients.map(i => `<li>${i}</li>`).join('')}</ul>`
    : '';

  mc.innerHTML = `
    <button class="recipe-modal__close" id="modal-close-btn" aria-label="Fechar receita">✕</button>
    <div class="recipe-modal__hero">
      <img src="${r.image}" alt="Foto da receita: ${r.title}" class="recipe-modal__photo" />
    </div>
    <h2 class="recipe-modal__title" id="modal-title">${r.title}</h2>
    <div class="recipe-modal__meta">
      <span>⏱️ ${r.time}</span>
      <span>👥 ${r.servings}</span>
      <span>📊 ${r.difficulty}</span>
    </div>
    <div class="tts-controls" role="toolbar" aria-label="Controles de leitura em voz alta">
      <button class="tts-btn" id="tts-play" aria-label="Ouvir receita em voz alta">
        ▶️ Ouvir Receita
      </button>
      <button class="tts-btn" id="tts-pause" aria-label="Pausar ou continuar leitura">
        ⏸️ Pausar
      </button>
      <button class="tts-btn" id="tts-stop" aria-label="Parar leitura">
        ⏹️ Parar
      </button>
      <span class="tts-status" id="tts-status" aria-live="polite">
        Clique em "Ouvir Receita" para escutar
      </span>
    </div>
    <h3>Ingredientes</h3>
    <ul>${r.ingredients.map(i => `<li>${i}</li>`).join('')}</ul>
    ${extra}
    <h3>Modo de Preparo</h3>
    <ol>${r.steps.map(s => `<li>${s}</li>`).join('')}</ol>`;

  mb.classList.add('open');
  document.body.style.overflow = 'hidden';

  const cb = $('#modal-close-btn');
  cb?.focus();
  cb?.addEventListener('click', closeRecipeModal);

  const txt = buildTTSText(r);
  $('#tts-play')?.addEventListener('click', () => tts.speak(txt));
  $('#tts-pause')?.addEventListener('click', () => tts.toggle());
  $('#tts-stop')?.addEventListener('click', () => tts.stop());

  $('main')?.setAttribute('inert', '');
  announce(`Receita aberta: ${r.title}`);
}

function closeRecipeModal() {
  tts.stop();
  $('#recipe-modal-backdrop')?.classList.remove('open');
  document.body.style.overflow = '';
  $('main')?.removeAttribute('inert');
}

function buildTTSText(r) {
  let t = `Receita: ${r.title}. `;
  t += `Tempo de preparo: ${r.time}. `;
  t += `Rendimento: ${r.servings}. `;
  t += `Dificuldade: ${r.difficulty}. `;
  t += `\n\nIngredientes. `;
  r.ingredients.forEach((ing, i) => { t += `${i + 1}: ${ing}. `; });
  if (r.cobertura) {
    t += `\n\nIngredientes da cobertura. `;
    r.cobertura.ingredients.forEach((ing, i) => { t += `${i + 1}: ${ing}. `; });
  }
  t += `\n\nModo de preparo. `;
  r.steps.forEach((s, i) => { t += `Passo ${i + 1}: ${s} ... `; });
  return t + `\n\nFim da receita. Bom apetite!`;
}

/* ═══════════════════════════════════════════
   Events
   ═══════════════════════════════════════════ */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && $('#recipe-modal-backdrop')?.classList.contains('open')) {
    closeRecipeModal();
  }
});
$('#recipe-modal-backdrop')?.addEventListener('click', e => {
  if (e.target === e.currentTarget) closeRecipeModal();
});

$$('.category-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    $$('.category-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderRecipes(btn.dataset.category);
    announce(btn.dataset.category === 'Todas'
      ? 'Mostrando todas as receitas'
      : `Mostrando receitas de ${btn.dataset.category}`);
  });
});

/* ═══════════════════════════════════════════
   Scroll Progress Bar
   ═══════════════════════════════════════════ */
function updateScrollProgress() {
  const bar = $('#scroll-progress');
  if (!bar) return;
  const h = document.documentElement.scrollHeight - window.innerHeight;
  bar.style.transform = `scaleX(${h > 0 ? (window.scrollY / h).toFixed(4) : 0})`;
}

/* ═══════════════════════════════════════════
   Scroll Reveal (IntersectionObserver)
   ═══════════════════════════════════════════ */
function observeReveals() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
  $$('.reveal:not(.visible)').forEach(el => obs.observe(el));
}

/* ═══════════════════════════════════════════
   Init
   ═══════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  initMode();
  renderRecipes();
  observeReveals();
  window.addEventListener('scroll', updateScrollProgress, { passive: true });
  updateScrollProgress();
});
