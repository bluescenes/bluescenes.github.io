// tab switch
const tabs   = document.querySelectorAll('[data-tab]');
const panels = document.querySelectorAll('[data-panel]');

function activateTab(name, sub){
  panels.forEach(p => p.hidden = p.dataset.panel !== name);
  document.querySelectorAll('.tab[role="tab"]').forEach(t=>{
    t.setAttribute('aria-selected', t.dataset.tab === name ? 'true' : 'false');
  });
  if(sub){
    const panel = document.querySelector(`[data-panel="${name}"]`);
    const subBtns = panel?.querySelectorAll('.sub-tab');
    const subPanels = panel?.querySelectorAll('.sub-panel');
    subBtns?.forEach(b => b.setAttribute('aria-selected', b.dataset.subPanel === sub ? 'true':'false'));
    subPanels?.forEach(sp => sp.hidden = sp.dataset.sub !== sub);
  }
  history.replaceState(null, '', '#' + name + (sub ? '/' + sub : ''));
  updateAllScrollThumbs();
}

tabs.forEach(t => t.addEventListener('click', () => activateTab(t.dataset.tab, t.dataset.sub)));

document.querySelectorAll('.sub-tab').forEach(btn=>{
  btn.addEventListener('click', () => {
    const panel = btn.closest('.panel');
    panel.querySelectorAll('.sub-tab').forEach(b=>b.setAttribute('aria-selected', b===btn ? 'true':'false'));
    panel.querySelectorAll('.sub-panel').forEach(sp=> sp.hidden = sp.dataset.sub !== btn.dataset.subPanel);
    updateAllScrollThumbs();
  });
});

// on index.html, load tab in URL
const initial = location.hash.replace('#','').split('/');
if(initial[0] && document.querySelector(`[data-panel="${initial[0]}"]`)){
  activateTab(initial[0], initial[1]);
}

// custom scrollbars (Ideas/PoCs)
function updateAllScrollThumbs(){
  document.querySelectorAll('.ideas-pane-wrap').forEach(wrap=>{
    const pane  = wrap.querySelector('[data-scroll-pane]');
    const track = wrap.querySelector('.scroll-track');
    const thumb = wrap.querySelector('[data-scroll-thumb]');
    if(!pane || pane.offsetParent === null) return;
    const trackH = track.clientHeight;

    const ratio  = Math.min(pane.clientHeight / pane.scrollHeight, 1);
    const pad    = 3;
    const usable = trackH - pad * 2;
    const thumbH = Math.max(ratio * usable, 28);
    const maxScroll = pane.scrollHeight - pane.clientHeight;
    const scrollRatio = maxScroll > 0 ? pane.scrollTop / maxScroll : 0;
    thumb.style.height = thumbH + 'px';
    thumb.style.top = (pad + scrollRatio * (usable - thumbH)) + 'px';
  });
}
document.querySelectorAll('[data-scroll-pane]').forEach(p => p.addEventListener('scroll', updateAllScrollThumbs));
window.addEventListener('resize', updateAllScrollThumbs);
updateAllScrollThumbs();

// pengu quotes
const quotes = [
  "Life won't give you a speeding ticket. It knows your biggest struggle is getting your spark plugs to fire in the first place.",
  "A life marked by failure is still a life worth living.",
  "If you run into a bunch of strangers who think the world of you and sweet-talk you excessively, run. Don't fall for their marketing trap.",
  "What's beyond the starry sky? Could it be an even bigger starry sky?",
  "It's on the detours that you'll find the most unexpected scenery.",
  "A human life span of eighty years, compared to the immortal life, everyone sees it as a fleeting moment. Yeah, right. With the way we live now, everything changes every decade. Eighty years feels like an absolute eternity, okay?",
  "Living in a world of ice and snow has one very obvious perk: you'll never have mosquitoes around.",
  "The desire for longevity is innate to all life. With the slow increase in universal total entropy, short-lived species will become increasingly common, much as annual plants possess an evolutionary edge over perennials.",
  "Good day! Are you a pessimist? Then a perfect coffee is your best reward. An optimist? Then you need coffee all the more!",
  "Owowow",
  "People not knowing what they're doing? That's just par for the course. If they actually knew, they wouldn't do nearly as much.",
  "When you find your shoes, you'll find your way.",
  "When you feel like you have to tear down a wall just to breathe, maybe try shifting your perspective first.",
  "I understand why old people type like this...... it's so addicting...... like a bitch just be trailing off...... ominously.... who knows.."
];
let qIndex = 0;
const qText = document.getElementById('quoteText');
const mascot = document.getElementById('quoteMascot');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if(qText && mascot){
  function nextQuote(){
    qIndex = (qIndex + 1) % quotes.length;
    qText.textContent = quotes[qIndex];
  }
  mascot.addEventListener('click', nextQuote);
  if(!prefersReducedMotion){ setInterval(nextQuote, 7000); }
}

/* ---------- dim the mascot when text is under it ---------- */
const widget = document.getElementById('quoteWidget');
if (widget) {
  const textEls = document.querySelectorAll('main p, main h1, main h2, main li');
  const overlapping = new Set();

  if (textEls.length) {
    const cornerObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) overlapping.add(entry.target);
        else overlapping.delete(entry.target);
      });
      widget.classList.toggle('near-text', overlapping.size > 0);
    }, { rootMargin: '-70% 0% 0% -70%', threshold: 0 });

    textEls.forEach(el => cornerObserver.observe(el));
  }
}

//pengu pause video
const penguVideo = document.getElementById('pengu-drawing');
const penguTimestamp = document.getElementById('pengu-timestamp');

if (penguVideo && penguTimestamp) {
  penguTimestamp.addEventListener('click', (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    penguVideo.currentTime = 18;
  });
}

// gallery view toggle (Projects section)
const galleryToggle = document.getElementById('galleryToggle');
if (galleryToggle) {
  galleryToggle.addEventListener('click', () => {
    const projectsPanel = document.querySelector('[data-panel="projects"]');
    const isOn = galleryToggle.getAttribute('aria-pressed') === 'true';
    galleryToggle.setAttribute('aria-pressed', String(!isOn));
    projectsPanel.classList.toggle('gallery-mode');
    updateAllScrollThumbs();
  });
}

// slideshow attempt ------------- remove
let slideIndex = 1;
showSlides(slideIndex);

function plusSlides(n) {
  showSlides(slideIndex += n);
}

function currentSlide(n) {
  showSlides(slideIndex = n);
}

function showSlides(n) {
  let slides = document.getElementsByClassName("mySlides");
  if (!slides.length) return; // stops errors on pages that don't have a slideshow
  let dots = document.getElementsByClassName("demo");
  let captionText = document.getElementById("caption");
  if (n > slides.length) {slideIndex = 1}
  if (n < 1) {slideIndex = slides.length}
  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  for (let i = 0; i < dots.length; i++) {
    dots[i].className = dots[i].className.replace(" active", "");
  }
  slides[slideIndex-1].style.display = "block";
  if (dots[slideIndex-1]) dots[slideIndex-1].className += " active";
  if (captionText && dots[slideIndex-1]) captionText.innerHTML = dots[slideIndex-1].alt;
}



// yanagi
const mainBladeViewer = document.getElementById('mainBladeViewer');
if (mainBladeViewer) {
  const bladeCaption = document.getElementById('bladeCaption');
  const spinBtn = document.getElementById('toggleSpin');
  const resetBtn = document.getElementById('resetCam');

  const bladeSources = {
    v2: { src: '../assets/retractable-naginata/yanagi_render.glb', label: 'second iteration' },
    v1: { src: '../assets/retractable-naginata/blade_attempt1.glb', label: 'first iteration' }
  };

  document.querySelectorAll('[data-blade]').forEach(btn => {
    btn.addEventListener('click', () => {
      const pick = bladeSources[btn.dataset.blade];
      if (!pick) return;
      mainBladeViewer.src = pick.src;
      if (bladeCaption) bladeCaption.textContent = pick.label;
      document.querySelectorAll('[data-blade]').forEach(b =>
          b.setAttribute('aria-pressed', String(b === btn))
      );
    });
  });

  if (spinBtn) {
    spinBtn.addEventListener('click', () => {
      const on = mainBladeViewer.hasAttribute('auto-rotate');
      if (on) mainBladeViewer.removeAttribute('auto-rotate');
      else mainBladeViewer.setAttribute('auto-rotate', '');
      spinBtn.setAttribute('aria-pressed', String(!on));
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      mainBladeViewer.cameraOrbit = 'auto auto auto';
      mainBladeViewer.fieldOfView = 'auto';
    });
  }
}



// 4 images selector
const poaImg = document.getElementById('poaImg');
if (poaImg) {
  const poaCaption = document.getElementById('poaCaption');
  const poaViews = {
    front:  { src: '../assets/matrix-visors/front2.jpg',  caption: "desired front placeholder"},
    side:   { src: '../assets/matrix-visors/side.jpg',   caption: "gap in between likely fits a battery"},
    back:   { src: '../assets/matrix-visors/strap.jpg',   caption: "BOA"},
    detail: { src: '../assets/matrix-visors/frontVisor.jpg', caption: "Misc"}
  };

  document.querySelectorAll('[data-view]').forEach(btn => {
    btn.addEventListener('click', () => {
      const v = poaViews[btn.dataset.view];
      if (!v) return;
      poaImg.src = v.src;
      poaImg.alt = 'Matrix visor PoA — ' + btn.dataset.view + ' view';
      if (poaCaption) poaCaption.textContent = v.caption;
      document.querySelectorAll('[data-view]').forEach(b =>
          b.setAttribute('aria-pressed', String(b === btn))
      );
    });
  });
}

