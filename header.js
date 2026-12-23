document.getElementById('site-header').innerHTML = `
<header class="fixed inset-x-0 top-0 z-50 bg-ink/95 backdrop-blur border-b border-white/10">
  <nav class="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-x-4 px-4">
    <a href="index.html" class="font-display uppercase leading-none py-3 md:py-5">
      <span class="block text-xl md:text-2xl font-bold text-white">JC TEAM</span>
      <span class="block text-[11px] md:text-sm text-gold">Brazilian Jiu-Jitsu</span>
    </a>

    <div class="order-last md:order-none w-full md:w-auto md:ml-auto md:mr-4 flex items-center justify-center gap-4 sm:gap-6 pb-2 md:pb-0">
      <a href="index.html" class="font-display uppercase text-gold">
        <img src="img/leao-dourado.webp" alt="Início" width="40" height="40" fetchpriority="high" decoding="async" class="h-10 w-auto" onerror="this.replaceWith('Início')">
      </a>

      <div class="relative group" data-dropdown>
        <button id="academia-btn" type="button" aria-expanded="false" aria-controls="academia-menu" class="font-display uppercase text-zinc-300 hover:text-gold py-2 text-sm sm:text-base">A Academia ▾</button>
        <div id="academia-menu" class="hidden [@media(hover:hover)]:group-hover:block absolute left-1/2 -translate-x-1/2 top-full pt-2 md:pt-5 w-60">
          <ul class="bg-coal border border-white/10 shadow-xl py-1 font-display uppercase">
            <li><a href="agenda.html" class="block px-5 py-3 text-zinc-300 hover:bg-gold hover:text-ink">Agenda</a></li>
            <li><a href="sobre.html" class="block px-5 py-3 text-zinc-300 hover:bg-gold hover:text-ink">Sobre Nós</a></li>
            <li><a href="instrutores.html" class="block px-5 py-3 text-zinc-300 hover:bg-gold hover:text-ink">O Professor</a></li>
            <li><a href="galeria.html" class="block px-5 py-3 text-zinc-300 hover:bg-gold hover:text-ink">Galeria de Fotos</a></li>
            <li><a href="noticias.html" class="block px-5 py-3 text-zinc-300 hover:bg-gold hover:text-ink">Notícias e Eventos</a></li>
          </ul>
        </div>
      </div>

      <div class="relative group" data-dropdown>
        <button id="programas-btn" type="button" aria-expanded="false" aria-controls="programas-menu" class="font-display uppercase text-zinc-300 hover:text-gold py-2 text-sm sm:text-base">Programas ▾</button>
        <div id="programas-menu" class="hidden [@media(hover:hover)]:group-hover:block absolute left-1/2 -translate-x-1/2 top-full pt-2 md:pt-5 w-60">
          <ul class="bg-coal border border-white/10 shadow-xl py-1 font-display uppercase">
            <li><a href="index.html#jiu-jitsu" class="block px-5 py-3 text-zinc-300 hover:bg-gold hover:text-ink">O que é Jiu-Jitsu</a></li>
            <li><a href="programas.html#kids" class="block px-5 py-3 text-zinc-300 hover:bg-gold hover:text-ink">Jiu-Jitsu Kids</a></li>
            <li><a href="programas.html#adulto" class="block px-5 py-3 text-zinc-300 hover:bg-gold hover:text-ink">Jiu-Jitsu Adulto</a></li>
            <li><a href="programas.html#open-mat" class="block px-5 py-3 text-zinc-300 hover:bg-gold hover:text-ink">Open Mat</a></li>
          </ul>
        </div>
      </div>

      <div class="relative group" data-dropdown>
        <button id="treine-btn" type="button" aria-expanded="false" aria-controls="treine-menu" class="font-display uppercase text-zinc-300 hover:text-gold py-2 text-sm sm:text-base">Treine Conosco ▾</button>
        <div id="treine-menu" class="hidden [@media(hover:hover)]:group-hover:block absolute left-1/2 -translate-x-1/2 top-full pt-2 md:pt-5 w-60">
          <ul class="bg-coal border border-white/10 shadow-xl py-1 font-display uppercase">
            <li><a href="index.html#contato" class="block px-5 py-3 text-zinc-300 hover:bg-gold hover:text-ink">Contato e Localização</a></li>
            <li><a href="primeira-aula.html" class="block px-5 py-3 text-zinc-300 hover:bg-gold hover:text-ink">Primeira Aula</a></li>
            <li><a href="faq.html" class="block px-5 py-3 text-zinc-300 hover:bg-gold hover:text-ink">Perguntas Frequentes</a></li>
          </ul>
        </div>
      </div>
    </div>

    <a href="https://wa.me/5551991396508?text=Ol%C3%A1!%20Quero%20agendar%20uma%20aula." target="_blank" rel="noopener" class="bg-gold hover:bg-amber2 text-ink font-bold text-sm md:text-base px-4 md:px-5 py-2.5 rounded-sm transition">Agende sua aula</a>
  </nav>
</header>`;

(() => {
  const dropdowns = [...document.querySelectorAll('[data-dropdown]')];
  const fecharTodos = () => {
    dropdowns.forEach(d => {
      d.querySelector('button').setAttribute('aria-expanded', 'false');
      d.querySelector('div').classList.add('hidden');
    });
  };
  dropdowns.forEach(d => {
    const btn = d.querySelector('button'), menu = d.querySelector('div');
    btn.addEventListener('click', () => {
      const abrir = menu.classList.contains('hidden');
      fecharTodos();
      menu.classList.toggle('hidden', !abrir);
      btn.setAttribute('aria-expanded', String(abrir));
    });
  });
  document.addEventListener('click', e => {
    if (!dropdowns.some(d => d.contains(e.target))) fecharTodos();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') fecharTodos();
  });
  const atual = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('header nav a').forEach(a => {
    if (a.getAttribute('href') === atual) {
      a.classList.replace('text-zinc-300', 'text-gold');
      a.setAttribute('aria-current', 'page');
    }
  });
})();