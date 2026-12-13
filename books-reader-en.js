// One cover or one internal page is visible at a time, in the supplied order.
document.querySelectorAll('.folio-reader').forEach(reader => {
  const pages = JSON.parse(reader.dataset.pages);
  const book = reader.closest('.memory-book');
  const stage = reader.querySelector('.folio-stage');
  const sheet = reader.querySelector('.folio-page');
  let image = sheet.querySelector('img');
  const lens = document.createElement('span');
  lens.className = 'folio-lens'; lens.setAttribute('aria-hidden','true');
  sheet.append(lens);
  const pageImages = new Map();
  let warmed = false;
  function warmPages() {
    if (warmed) return; warmed = true;
    [reader.dataset.cover,...pages.slice(0,1)].forEach(src => {
      const img = new Image(); img.src = src; img.draggable = false;
      pageImages.set(src,img); img.decode?.().catch(() => {});
    });
  }
  const previous = reader.querySelector('[data-folio-previous]');
  const next = reader.querySelector('[data-folio-next]');
  const count = reader.querySelector('.folio-count');
  const controls = reader.querySelector('.folio-controls');
  const toggle = book.querySelector('.folio-toggle');
  const title = book.querySelector('h3').textContent;
  toggle.addEventListener('pointerenter',warmPages,{once:true});
  toggle.addEventListener('focus',warmPages,{once:true});
  new IntersectionObserver((entries,observer) => {
    if (entries.some(e => e.isIntersecting)) { warmPages(); observer.disconnect(); }
  },{rootMargin:'800px'}).observe(book);

  const placeholder = document.createComment('book reader position');
  reader.before(placeholder);
  const popup = document.createElement('dialog');
  popup.className = 'book-popup';
  popup.setAttribute('aria-label', title);
  const close = document.createElement('button');
  close.type = 'button'; close.className = 'book-popup-close';
  close.textContent = '×'; close.setAttribute('aria-label','Close the book and return to the book page');
  popup.append(close);
  document.body.append(popup);
  toggle.setAttribute('aria-haspopup','dialog');
  let page = 0;
  function openBook() {
    if (popup.open) return;
    warmPages();
    popup.append(reader);
    showPage(0);
    toggle.setAttribute('aria-expanded','true');
    document.documentElement.classList.add('book-popup-open');
    popup.showModal();
    close.focus();

  }
  close.addEventListener('click',() => popup.close());
  popup.addEventListener('close',() => {
    showPage(0);
    controls.hidden = true;
    placeholder.after(reader);
    toggle.setAttribute('aria-expanded','false');
    document.documentElement.classList.remove('book-popup-open');
    toggle.focus();
  });
  popup.addEventListener('keydown',event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      showPage(page+(event.key === 'ArrowRight'?1:-1));
    }
  });
  let lensPoint = null;
  const resetZoom = () => {
    sheet.classList.remove('is-zoomed');
    lens.hidden = true; lensPoint = null;
    sheet.setAttribute('aria-pressed','false');
    sheet.setAttribute('aria-label',page ? 'Enlarge page ' + page : 'Enlarge cover: ' + title);
  };
  function showPage(value) {

    page = Math.max(0,Math.min(pages.length,value));
    resetZoom();
    const src = page ? pages[page-1] : reader.dataset.cover;
    const ready = pageImages.get(src);
    if (ready && ready !== image) { image.replaceWith(ready); image = ready; }
    else if (image.getAttribute('src') !== src) image.src = src;
    lens.style.backgroundImage = 'url("'+image.src+'")';
    image.alt = page ? title + ' — page ' + page : 'Cover: ' + title;
    stage.classList.toggle('is-closed',page === 0);
    controls.hidden = false;
    previous.disabled = page === 0;
    next.disabled = page === pages.length;
    previous.setAttribute('aria-label',page === 1 ? 'Back to the cover' : 'Previous page');
    next.setAttribute('aria-label',page ? 'Next page' : 'Open the book');
    count.textContent = page ? 'Page ' + page + ' of ' + pages.length : 'Cover';
    stage.classList.remove('is-turning','is-turning-back');
    const following = pages[page];
    if (following && !pageImages.has(following)) {
      const preload = new Image(); preload.src = following; preload.draggable = false;
      pageImages.set(following,preload); preload.decode?.().catch(() => {});
    }
  }

  previous.addEventListener('click',() => showPage(page-1));
  next.addEventListener('click',() => showPage(page+1));
  toggle.addEventListener('click',openBook);
  function positionLens(clientX,clientY) {
    const rect = sheet.getBoundingClientRect();
    const x = Math.max(0,Math.min(rect.width,clientX-rect.left));
    const y = Math.max(0,Math.min(rect.height,clientY-rect.top));
    lensPoint = {x:x/rect.width,y:y/rect.height};
    const diameter = Math.min(matchMedia('(max-width:760px)').matches ? 160 : 240,rect.width,rect.height);
    const left = Math.max(0,Math.min(rect.width-diameter,x-diameter/2));
    const top = Math.max(0,Math.min(rect.height-diameter,y-diameter/2));
    Object.assign(lens.style,{
      width:diameter+'px',height:diameter+'px',left:left+'px',top:top+'px',
      backgroundSize:(rect.width*3)+'px '+(rect.height*3)+'px',
      backgroundPosition:(diameter/2-x*3)+'px '+(diameter/2-y*3)+'px'
    });
  }
  let down = null,dragged = false;
  sheet.addEventListener('pointerdown',event => {
    down = {x:event.clientX,y:event.clientY}; dragged = false;
    if (sheet.classList.contains('is-zoomed')) {
      positionLens(event.clientX,event.clientY);
      if (event.pointerType !== 'mouse') sheet.setPointerCapture(event.pointerId);
    }
  });
  sheet.addEventListener('pointermove',event => {
    if (down && Math.hypot(event.clientX-down.x,event.clientY-down.y)>8) dragged = true;
    if (sheet.classList.contains('is-zoomed')) positionLens(event.clientX,event.clientY);
  });
  sheet.addEventListener('pointerup',() => { down = null; });
  sheet.addEventListener('pointercancel',() => { down = null; dragged = false; });
  sheet.addEventListener('click',event => {
    if (dragged) { dragged = false; return; }
    if (!popup.open) { openBook(); return; }
    const zoomed = sheet.classList.toggle('is-zoomed');
    lens.hidden = !zoomed;
    sheet.setAttribute('aria-pressed',String(zoomed));
    sheet.setAttribute('aria-label',(zoomed ? 'Zoom out: ' : 'Zoom in: ')+(page ? 'Page '+page : 'Cover'));
    if (zoomed) {
      const rect = sheet.getBoundingClientRect();
      positionLens(event.detail ? event.clientX : rect.left+rect.width/2,event.detail ? event.clientY : rect.top+rect.height/2);
    }
  });
  new ResizeObserver(() => {
    if (sheet.classList.contains('is-zoomed') && lensPoint) {
      const rect = sheet.getBoundingClientRect();
      positionLens(rect.left+lensPoint.x*rect.width,rect.top+lensPoint.y*rect.height);
    }
  }).observe(sheet);
  resetZoom();
});
