async function animateYears(element, onComplete) {
  // Never paint fallback digits or start the roll before the counter face is loaded.
  try {
    const faces = await document.fonts.load('200 100px "Google Sans Counter"', '19992023');
    if (!faces.length) throw new Error('Counter font unavailable');
  } catch {
    onComplete();
    return;
  }
  if (!element.isConnected) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const firstYear = 1999;
  const lastYear = 2023;
  element.replaceChildren();
  element.dir = 'ltr';
  // Each column rolls forwards through its own carry sequence, like an odometer.
  const reels = [1000, 100, 10, 1].map((place, column) => {
    const first = Math.floor(firstYear / place);
    const last = Math.floor(lastYear / place);
    const window = document.createElement('span');
    window.className = 'year-digit';
    const reel = document.createElement('span');
    reel.className = 'year-reel';
    for (let value = first; value <= last; value++) {
      const item = document.createElement('span');
      item.textContent = value % 10;
      reel.append(item);
    }
    window.append(reel);
    element.append(window);
    return { reel, steps: last - first, delay: [400, 0, 100, 0][column] };
  });
  element.classList.add('counter-font-ready');
  if (reduced) {
    reels.forEach(({ reel, steps }) => { reel.style.transform = `translateY(-${steps * 1.2}em)`; });
    setTimeout(onComplete, 300);
    return;
  }
  // Reference timing: a one-second hold, slower four-and-a-half-second roll, staggered carries.
  setTimeout(() => {
    if (!element.isConnected) return;
    reels.forEach(({ reel, steps, delay }) => {
      reel.style.transition = `transform 4500ms cubic-bezier(.77,0,.175,1) ${delay}ms`;
      reel.style.transform = `translateY(-${steps * 1.2}em)`;
    });
  }, 1000);
  setTimeout(onComplete, 6400);
}

const homeVideo = document.querySelector('.home-page > main > .hero video');
const heroTitle = document.querySelector('.home-hero-title');
let startHomeVideo = () => {};
if (homeVideo && heroTitle) {
  heroTitle.classList.add('awaiting-video');
  homeVideo.removeAttribute('autoplay');
  homeVideo.loop = false;
  homeVideo.pause();
  const reveal = () => {
    heroTitle.classList.add('is-visible');
    heroTitle.classList.remove('awaiting-video');
  };
  const revealAfterFifteenSeconds = () => {
    if (homeVideo.currentTime < 15) return;
    reveal();
    homeVideo.removeEventListener('timeupdate', revealAfterFifteenSeconds);
  };
  homeVideo.addEventListener('timeupdate', revealAfterFifteenSeconds);
  homeVideo.addEventListener('ended', () => {
    reveal();
    homeVideo.pause();
  }, { once: true });
  homeVideo.addEventListener('error', reveal, { once: true });
  startHomeVideo = () => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      reveal();
      return;
    }
    homeVideo.currentTime = 0;
    homeVideo.play().catch(() => {
      homeVideo.controls = true;
    });
  };
}

const introSessionKey = 'ilay-intro-seen';
let hasSeenIntro = false;
try {
  hasSeenIntro = sessionStorage.getItem(introSessionKey) === 'true';
  sessionStorage.setItem(introSessionKey, 'true');
} catch {
  // Continue normally when the browser blocks session storage.
}

const year = document.querySelector('.year');
if (year) {
  if (hasSeenIntro) location.replace('home.html?intro=done');
  else animateYears(year, () => location.replace('home.html?intro=done'));
} else if (homeVideo) {
  const params = new URLSearchParams(location.search);
  if (hasSeenIntro || params.get('intro') === 'done') {
    params.delete('intro');
    history.replaceState(null, '', location.pathname + (params.size ? '?' + params : '') + location.hash);
    startHomeVideo();
  } else {
    const intro = document.createElement('div');
    intro.className = 'home-intro';
    intro.setAttribute('aria-label', 'שנות חייו של עילי, 1999 עד 2023');
    const counter = document.createElement('div');
    counter.className = 'year';
    counter.dir = 'ltr';
    counter.setAttribute('aria-hidden', 'true');
    intro.append(counter);
    document.body.append(intro);
    document.documentElement.classList.add('intro-pending');
    let complete = false;
    const finish = () => {
      if (complete) return;
      complete = true;
      intro.remove();
      document.documentElement.classList.remove('intro-pending');
      startHomeVideo();
    };
    animateYears(counter, finish);
  }
}

const dialog = document.querySelector('dialog');
if (dialog) {
  const enlarged = dialog.querySelector('img');
  document.querySelectorAll('.gallery a').forEach(link => {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      enlarged.src = link.href;
      enlarged.alt = link.querySelector('img').alt;
      dialog.showModal();
    });
  });
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
}

const language = new URLSearchParams(location.search).get('lang');
const labels = {
  en: ['Fish in a Bag', 'Cairns', 'The Vibe', 'On the Web', 'From the Heart', 'Moments', 'Dates'],
  es: ['El pez en la bolsa', 'Montículos', 'La vibra', 'En la red', 'Desde el corazón', 'Momentos', 'Fechas'],
};
if (Object.prototype.hasOwnProperty.call(labels, language)) {
  const nav = document.querySelector('header nav[aria-label="תפריט ראשי"]');
  if (nav) {
    nav.lang = language;
    nav.querySelectorAll('a').forEach((link, index) => {
      const label = link.querySelector('.nav-label');
      (label || link).textContent = labels[language][index];
      link.href += '?lang=' + language;
    });
    document.querySelector('.brand').href += '?lang=' + language;
  }
}

const wordLoop = document.querySelector('.word-loop');
if (wordLoop) {
  const toggleWordLoop = () => {
    const paused = wordLoop.classList.toggle('is-paused');
    wordLoop.setAttribute('aria-pressed', String(paused));
  };
  wordLoop.addEventListener('click', toggleWordLoop);
  wordLoop.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      toggleWordLoop();
    }
  });
}

const fabricCollage = document.querySelector('.fabric-collage');
if (fabricCollage) {
  const images = Array.from(fabricCollage.querySelectorAll('img'));
  const fabrics = images.map(image => ({
    src: image.getAttribute('src'), alt: image.alt,
    width: image.width, height: image.height
  }));
  for (let i = fabrics.length - 1; i > 0; i--) {
    const other = Math.floor(Math.random() * (i + 1));
    [fabrics[i], fabrics[other]] = [fabrics[other], fabrics[i]];
  }
  images.forEach((image, index) => {
    const fabric = fabrics[index];
    image.src = fabric.src;
    image.alt = fabric.alt;
    image.width = fabric.width;
    image.height = fabric.height;
  });
}

const momentsGrid = document.querySelector('.moments-grid');
if (momentsGrid) {
  const photos = Array.from(momentsGrid.children);
  let visiblePhotos = [...photos];
  let activeIndex = 0;
  let previousOverflow = '';
  let opener;
  const lightbox = document.querySelector('.moment-dialog');
  lightbox.classList.add('moment-dialog-fixed');
  const fullImage = lightbox.querySelector('img');
  const mediaView = document.createElement('div');
  mediaView.className = 'moment-media-view';
  fullImage.before(mediaView);
  mediaView.append(fullImage);
  const fullVideo = document.createElement('video');
  fullVideo.controls = true;
  fullVideo.playsInline = true;
  fullVideo.hidden = true;
  mediaView.append(fullVideo);
  const shuffle = items => {
    for (let i = items.length - 1; i > 0; i--) {
      const other = Math.floor(Math.random() * (i + 1));
      [items[i], items[other]] = [items[other], items[i]];
    }
    return items;
  };
  function layoutMoments() {
    const width = momentsGrid.clientWidth;
    if (!width) return;
    const isPlaces = momentsGrid.classList.contains('places-gallery');
    if (!isPlaces) {
      // Unequal masonry columns keep natural photo proportions and staggered edges.
      const count = width < 520 ? 1 : width < 900 ? 2 : 3;
      const weights = count === 3 ? [1.12, .86, 1.02] : count === 2 ? [1.08, .92] : [1];
      const widths = weights.map(weight => width * weight / count);
      const heights = Array(count).fill(0);
      const offsets = widths.map((_, index) => widths.slice(0, index).reduce((sum, value) => sum + value, 0));
      visiblePhotos.forEach(photo => {
        const img = photo.querySelector('img, video');
        const ratio = Number(img.dataset.width) / Number(img.dataset.height);
        const column = heights.indexOf(Math.min(...heights));
        const isLoveVideo = photo.dataset.media === 'video' && photo.dataset.category === 'אהבה';
        const tileWidth = widths[column] * (isLoveVideo ? .86 : 1);
        const inset = (widths[column] - tileWidth) / 2;
        const height = tileWidth / ratio;
        Object.assign(photo.style, {
          width: tileWidth + 'px', height: height + 'px',
          top: heights[column] + 'px', right: (offsets[column] + inset) + 'px'
        });
        heights[column] += height;
      });
      momentsGrid.style.height = Math.max(0, ...heights) + 'px';
      return;
    }
    const gap = width < 650 ? 16 : 24;
    const columns = width < 480 ? 1 : 2;
    const tileWidth = (width - gap * (columns - 1)) / columns;
    const tileHeight = tileWidth * 4 / 3;
    let top = 0, column = 0;
    visiblePhotos.forEach(photo => {
      const wide = /place-(5|13)\.jpg(?:\.webp)?$/.test(photo.getAttribute('href'));
      if (wide && column) { top += tileHeight + gap; column = 0; }
      const img = photo.querySelector('img');
      const height = wide ? width * Number(img.dataset.height) / Number(img.dataset.width) : tileHeight;
      Object.assign(photo.style, { width: (wide ? width : tileWidth) + 'px', height: height + 'px', top: top + 'px', right: (wide ? 0 : column * (tileWidth + gap)) + 'px' });
      if (wide) top += height + gap;
      else if (++column === columns) { top += height + gap; column = 0; }
    });
    if (column) top += tileHeight + gap;
    momentsGrid.style.height = Math.max(0, top - gap) + 'px';
  }
  new ResizeObserver(layoutMoments).observe(momentsGrid);
  function showMoments(category) {
    visiblePhotos = category
      ? photos.filter(photo => photo.dataset.category === category)
      : momentsGrid.dataset.order === 'fixed' ? [...photos] : shuffle([...photos]);
    photos.forEach(photo => { photo.hidden = true; });
    visiblePhotos.forEach((photo, index) => {
      photo.hidden = false;
      photo.classList.toggle('moment-large', index % 7 === 0);
      momentsGrid.append(photo);
    });
    layoutMoments();
  }
  document.querySelectorAll('.moment-filters button').forEach(button => {
    button.setAttribute('aria-pressed', 'false');
    button.addEventListener('click', () => {
      const category = button.getAttribute('aria-pressed') === 'true' ? null : button.dataset.category;
      document.querySelectorAll('.moment-filters button').forEach(filter => {
        filter.setAttribute('aria-pressed', String(category === filter.dataset.category));
      });
      showMoments(category);
    });
  });
  momentsGrid.querySelectorAll('video').forEach(video => {
    const updateSize = () => {
      if (!video.videoWidth || !video.videoHeight) return;
      video.dataset.width = video.videoWidth;
      video.dataset.height = video.videoHeight;
      layoutMoments();
    };
    video.addEventListener('loadedmetadata', updateSize);
    if (video.readyState >= 1) updateSize();
  });
  showMoments(null);
  const count = lightbox.querySelector('.moment-count');
  function fitEnlargedMedia() {
    const ratio = parseFloat(mediaView.style.getPropertyValue('--media-ratio')) || 1;
    const mobile = innerWidth <= 850;
    const maxWidth = mobile ? innerWidth - 120 : Math.min(innerWidth * .94, 1240) - 112;
    const maxHeight = mobile ? innerHeight - 160 : innerHeight * .94 - 112;
    const width = Math.max(1, Math.min(maxWidth, maxHeight * ratio));
    mediaView.style.width = width + 'px';
    mediaView.style.height = (width / ratio) + 'px';
  }
  window.addEventListener('resize', fitEnlargedMedia);
  fullImage.addEventListener('load', () => {
    if (!mediaView.classList.contains('is-cropped') && fullImage.naturalHeight) {
      mediaView.style.setProperty('--media-ratio', fullImage.naturalWidth / fullImage.naturalHeight);
      fitEnlargedMedia();
    }
  });
  function displayPhoto(index) {
    activeIndex = (index + visiblePhotos.length) % visiblePhotos.length;
    const photo = visiblePhotos[activeIndex];
    const preview = photo.querySelector('img, video');
    const video = photo.dataset.media === 'video';
    fullVideo.pause();
    fullVideo.removeAttribute('src');
    fullVideo.load();
    fullImage.hidden = video;
    fullVideo.hidden = !video;
    mediaView.classList.toggle('is-cropped', !video && photo.classList.contains('moment-cropped'));
    mediaView.style.cssText = '';
    mediaView.style.setProperty('--media-ratio', (Number(preview.dataset.width) / Number(preview.dataset.height)) || 1);
    ['--crop-width', '--crop-height', '--crop-left', '--crop-top', '--crop-rotate'].forEach(property => {
      const value = photo.style.getPropertyValue(property);
      if (value) mediaView.style.setProperty(property, value);
    });
    if (video) {
      fullImage.removeAttribute('src');
      fullVideo.src = photo.href;
      fullVideo.setAttribute('aria-label', preview.getAttribute('aria-label') || 'סרטון של עילי');
      fullVideo.play().catch(() => {});
    } else {
      fullImage.src = photo.href;
      fullImage.alt = preview.alt;
    }
    fitEnlargedMedia();
    count.textContent = (activeIndex + 1) + ' / ' + visiblePhotos.length;
  }
  momentsGrid.addEventListener('click', event => {
    const photo = event.target.closest('.moment-photo');
    if (!photo || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    opener = photo;
    displayPhoto(visiblePhotos.indexOf(photo));
    previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    lightbox.showModal();
  });
  lightbox.querySelector('.moment-previous').addEventListener('click', () => displayPhoto(activeIndex - 1));
  lightbox.querySelector('.moment-next').addEventListener('click', () => displayPhoto(activeIndex + 1));
  lightbox.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      displayPhoto(activeIndex - 1);
    }
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      displayPhoto(activeIndex + 1);
    }
  });
  lightbox.addEventListener('close', () => {
    document.body.style.overflow = previousOverflow;
    fullVideo.pause();
    fullVideo.removeAttribute('src');
    fullVideo.load();
    if (opener) opener.focus();
  });
}

const eventsGrid = document.querySelector('.events-grid');
if (eventsGrid) {
  const eventDialog = document.querySelector('.event-dialog');
  eventsGrid.addEventListener('click', event => {
    const button = event.target.closest('.event-details');
    if (!button) return;
    const card = button.closest('.event-card');
    eventDialog.querySelector('h2').textContent = card.querySelector('h2').textContent;
    ['time', 'place', 'quote'].forEach(field => {
      eventDialog.querySelector('.event-dialog-' + field).textContent = card.querySelector('.event-' + field).textContent;
    });
    eventDialog.querySelector('.event-dialog-description').textContent = card.dataset.description || '';
    eventDialog.querySelector('iframe').src = 'https://maps.google.com/maps?q=' +
      encodeURIComponent(card.dataset.map || card.querySelector('.event-place').textContent) + '&output=embed';
    eventDialog.showModal();
  });
  eventDialog.addEventListener('click', event => {
    if (event.target === eventDialog) eventDialog.close();
  });
}

const remembranceDialog = document.querySelector('.remembrance-dialog');
if (remembranceDialog) {
  const full = remembranceDialog.querySelector('.remembrance-full');
  const image = full.querySelector('img');
  const photos = Array.from(document.querySelectorAll('.remembrance-photo'));
  let memoryOpener, activeMemory = 0;
  remembranceDialog.removeAttribute('aria-labelledby');
  remembranceDialog.setAttribute('aria-label', 'תמונה מוגדלת');
  remembranceDialog.querySelector('#remembrance-caption')?.remove();
  const previous = document.createElement('button');
  previous.type = 'button'; previous.className = 'remembrance-previous';
  previous.setAttribute('aria-label', 'התמונה הקודמת'); previous.textContent = '›';
  const next = document.createElement('button');
  next.type = 'button'; next.className = 'remembrance-next';
  next.setAttribute('aria-label', 'התמונה הבאה'); next.textContent = '‹';
  const memoryCount = document.createElement('p');
  memoryCount.className = 'moment-count remembrance-count';
  memoryCount.setAttribute('aria-live', 'polite'); memoryCount.dir = 'ltr';
  remembranceDialog.append(previous, next, memoryCount);
  function sizeMemory() {
    if (!image.naturalWidth) return;
    const ratio = image.naturalWidth / image.naturalHeight;
    const displayRatio = full.classList.contains('is-sideways') ? 1 / ratio : ratio;
    full.style.setProperty('--memory-ratio', displayRatio);
    const mobile = innerWidth <= 850;
    const maxWidth = mobile ? innerWidth - 120 : Math.min(innerWidth * .94,1240) - 112;
    const maxHeight = mobile ? innerHeight - 160 : innerHeight * .94 - 112;
    const width = Math.max(1, Math.min(maxWidth, maxHeight * displayRatio));
    full.style.width = width + 'px';
    full.style.height = width / displayRatio + 'px';
  }
  image.addEventListener('load', sizeMemory);
  window.addEventListener('resize', sizeMemory);
  previous.hidden = next.hidden = photos.length < 2;
  function showMemory(index) {
    activeMemory = (index + photos.length) % photos.length;
    const photo = photos[activeMemory];
    image.src = photo.href;
    image.alt = photo.dataset.caption || photo.querySelector('img')?.alt || '';
    full.classList.toggle('is-sideways', photo.dataset.rotate === 'true');
    memoryCount.textContent = `${activeMemory + 1} / ${photos.length}`;
    sizeMemory();
    const preload = new Image(); preload.src = photos[(activeMemory + 1) % photos.length].href;
  }
  photos.forEach((photo,index) => {
    photo.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault(); memoryOpener = photo;
      showMemory(index); remembranceDialog.showModal();
    });
  });
  previous.addEventListener('click', () => showMemory(activeMemory - 1));
  next.addEventListener('click', () => showMemory(activeMemory + 1));
  remembranceDialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight') { event.preventDefault(); showMemory(activeMemory - 1); }
    if (event.key === 'ArrowLeft') { event.preventDefault(); showMemory(activeMemory + 1); }
  });
  remembranceDialog.addEventListener('click', event => {
    if (event.target === remembranceDialog) remembranceDialog.close();
  });
  remembranceDialog.addEventListener('close', () => memoryOpener?.focus());
}

const heartDialog = document.querySelector('.heart-dialog');
if (heartDialog) {
  let heartOpener;
  let heartOverflow;
  document.querySelectorAll('.heart-card').forEach(card => {
    card.addEventListener('click', () => {
      heartOpener = card;
      const cardImage = card.querySelector('img');
      if (cardImage) {
        const size = cardImage.getBoundingClientRect();
        heartDialog.style.setProperty('--heart-card-photo-width', size.width + 'px');
        heartDialog.style.setProperty('--heart-card-photo-height', size.height + 'px');
      }
      heartOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      const story = document.getElementById(card.dataset.heartStory);
      heartDialog.querySelector('.heart-dialog-body').replaceChildren(story.content.cloneNode(true));
      heartDialog.showModal();
      heartDialog.scrollTop = 0;
    });
  });
  heartDialog.addEventListener('click', event => {
    if (event.target === heartDialog) heartDialog.close();
  });
  heartDialog.addEventListener('close', () => {
    document.body.style.overflow = heartOverflow;
    heartOpener?.focus();
  });
}

if (fabricCollage) {
  const lightbox = document.createElement('dialog');
  lightbox.className = 'moment-dialog fabric-dialog';
  lightbox.setAttribute('aria-label', 'תמונה מוגדלת');
  lightbox.innerHTML = '<form method="dialog"><button aria-label="סגירת תמונה">×</button></form><button type="button" class="moment-previous" aria-label="התמונה הקודמת">›</button><img alt="צבע מהעולם של עילי"><button type="button" class="moment-next" aria-label="התמונה הבאה">‹</button>';
  document.body.append(lightbox);
  const images = Array.from(fabricCollage.querySelectorAll('img'));
  const fullImage = lightbox.querySelector('img');
  let active = 0, opener, previousOverflow;
  function display(index) {
    active = (index + images.length) % images.length;
    fullImage.src = images[active].src;
  }
  images.forEach(image => {
    const tile = document.createElement('button');
    tile.type = 'button';
    tile.className = 'fabric-tile';
    tile.style.gridArea = image.style.gridArea;
    tile.style.gridColumn = image.style.gridColumn;
    tile.style.gridRow = image.style.gridRow;
    image.removeAttribute('style');
    image.alt = 'צבע מהעולם של עילי';
    tile.setAttribute('aria-label', 'הגדלת תמונה');
    image.replaceWith(tile);
    tile.append(image);
    tile.addEventListener('click', () => {
      opener = tile;
      display(images.indexOf(image));
      previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      lightbox.showModal();
    });
  });
  lightbox.querySelector('.moment-previous').addEventListener('click', () => display(active - 1));
  lightbox.querySelector('.moment-next').addEventListener('click', () => display(active + 1));
  lightbox.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      display(active + (event.key === 'ArrowRight' ? -1 : 1));
    }
  });
  lightbox.addEventListener('close', () => {
    document.body.style.overflow = previousOverflow;
    opener?.focus();
  });
}

const accessibilityControls = document.querySelector('.accessibility-controls');
if (accessibilityControls) {
  const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
  const video = document.querySelector('.home-hero-video');

  function setReducedMotion(reduced) {
    document.documentElement.classList.toggle('reduce-site-motion', reduced);
    if (!video) return;
    if (reduced) video.pause();
    else video.play().catch(() => {});
  }

  const motionButton = accessibilityControls.querySelector('[data-motion]');
  motionButton.setAttribute('aria-pressed', String(motionPreference.matches));
  if (motionPreference.matches) setReducedMotion(true);
  motionButton.addEventListener('click', () => {
    const reduced = motionButton.getAttribute('aria-pressed') === 'false';
    motionButton.setAttribute('aria-pressed', String(reduced));
    setReducedMotion(reduced);
  });
  const textButton = accessibilityControls.querySelector('[data-reading-size]');
  textButton.addEventListener('click', () => {
    const enlarged = document.documentElement.classList.toggle('large-reading-text');
    textButton.setAttribute('aria-pressed', String(enlarged));
  });
}


const contactDialog = document.querySelector('.contact-dialog');
const contactMailButton = document.querySelector('.contact-mail-button');
if (contactDialog && contactMailButton) {
  contactMailButton.addEventListener('click', () => contactDialog.showModal());
  contactDialog.addEventListener('click', event => {
    if (event.target === contactDialog) contactDialog.close();
  });
  contactDialog.addEventListener('close', () => contactMailButton.focus());
  const contactForm = contactDialog.querySelector('.contact-form');
  const contactStatus = contactForm.querySelector('.contact-status');
  const contactSubmit = contactForm.querySelector('[type="submit"]');
  const contactFallback = document.createElement('a');
  contactFallback.className = 'contact-email-fallback';
  contactFallback.hidden = true;
  contactFallback.textContent = 'פתיחת מייל עם ההודעה שמילאת';
  contactStatus.after(contactFallback);
  const updateContactFallback = () => {
    const values = new FormData(contactForm);
    const body = String(values.get('message') || '') + '\n\n' + String(values.get('name') || '') + '\n' + String(values.get('email') || '');
    contactFallback.href = 'mailto:yifatkn@gmail.com?subject=' + encodeURIComponent(String(values.get('subject') || '')) + '&body=' + encodeURIComponent(body);
  };
  contactForm.addEventListener('input', updateContactFallback);
  let contactSending = false;
  contactForm.addEventListener('submit', async event => {
    event.preventDefault();
    if (contactSending || !contactForm.reportValidity()) return;
    const fields = new FormData(contactForm);
    if (fields.get('_honey')) return;
    contactFallback.hidden = true;
    contactSending = true;
    contactSubmit.disabled = true;
    contactForm.setAttribute('aria-busy', 'true');
    contactStatus.textContent = 'שולחת את ההודעה…';
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 25000);
    try {
      const response = await fetch(contactForm.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          name: fields.get('name'), email: fields.get('email'),
          message: fields.get('message'),
          _subject: 'פנייה מהאתר של עילי: ' + fields.get('subject'),
          _template: 'table', _honey: fields.get('_honey'),
          _url: location.origin + location.pathname
        })
      });
      const result = await response.json();
      if (!response.ok || !(result.success === true || result.success === 'true')) {
        const failure = new Error('Submission not accepted');
        if (/activat/i.test(String(result.message || ''))) failure.name = 'FormActivationRequired';
        throw failure;
      }
      contactForm.reset();
      contactStatus.textContent = 'תודה, ההודעה התקבלה לשליחה ליפעת.';
    } catch (error) {
      updateContactFallback();
      contactFallback.hidden = false;
      contactStatus.textContent = error.name === 'FormActivationRequired'
        ? 'כתובת היעד ממתינה לאישור במייל. עד להפעלת הטופס אפשר לכתוב ל־yifatkn@gmail.com.'
        : error.name === 'AbortError'
        ? 'שירות השליחה לא אישר את הבקשה בזמן. הפרטים נשמרו; אפשר לפתוח מייל עם ההודעה באמצעות הקישור למטה. לא ידוע אם הבקשה התקבלה בשירות.'
        : 'ההודעה לא נשלחה. הפרטים נשמרו בטופס; אפשר לנסות שוב או לכתוב ל־yifatkn@gmail.com.';
    } finally {
      clearTimeout(timeout);
      contactSending = false;
      contactSubmit.disabled = false;
      contactForm.removeAttribute('aria-busy');
    }
  });
}

const languagePicker = document.querySelector('details.language-letters');
if (languagePicker) {
  const selectedLanguage = ['he', 'en', 'es'].includes(language) ? language : 'he';
  const labels = { he: 'עב', en: 'EN', es: 'ESP' };
  const names = { he: 'עברית', en: 'English', es: 'Español' };
  const selected = languagePicker.querySelector('.selected-language');
  selected.textContent = labels[selectedLanguage];
  selected.lang = selectedLanguage;
  const summary = languagePicker.querySelector('summary');
  summary.setAttribute('aria-label', 'בחירת שפה: ' + names[selectedLanguage]);
  languagePicker.querySelectorAll('a').forEach(option => {
    option.hidden = option.lang === selectedLanguage;
    const target = new URL(location.href);
    target.searchParams.set('lang', option.lang);
    option.href = target.href;
  });
  document.addEventListener('click', event => {
    if (!languagePicker.contains(event.target)) languagePicker.open = false;
  });
  languagePicker.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      languagePicker.open = false;
      summary.focus();
    }
  });
}

// Click an open page to toggle magnification; pointer movement pans the page in place.
document.querySelectorAll('.book-toggle').forEach(book => {
  const title = book.closest('.memory-book').querySelector('h3').textContent;
  const page = book.querySelector('.book-first-page');
  const image = page.querySelector('img');
  const magnification = document.createElement('span');
  magnification.className = 'book-inline-zoom';
  magnification.setAttribute('aria-hidden', 'true');
  magnification.style.backgroundImage = 'url("' + image.getAttribute('src') + '")';
  page.append(magnification);
  let zoomed = false;
  const positionZoom = event => {
    if (!image.naturalWidth || !image.naturalHeight) return;
    const scale = Math.min(page.clientWidth / image.naturalWidth, page.clientHeight / image.naturalHeight);
    const width = image.naturalWidth * scale;
    const height = image.naturalHeight * scale;
    const left = (page.clientWidth - width) / 2;
    const top = (page.clientHeight - height) / 2;
    Object.assign(magnification.style, { width: width + 'px', height: height + 'px', left: left + 'px', top: top + 'px' });
    const rect = page.getBoundingClientRect();
    const x = event ? Math.max(0, Math.min(100, (event.clientX - rect.left - left) / width * 100)) : 50;
    const y = event ? Math.max(0, Math.min(100, (event.clientY - rect.top - top) / height * 100)) : 50;
    magnification.style.backgroundPosition = x + '% ' + y + '%';
  };
  const setZoom = (value, event) => {
    zoomed = value;
    page.classList.toggle('is-magnified', zoomed);
    book.setAttribute('aria-label', (zoomed ? 'ביטול הגדלת הדף: ' : book.classList.contains('is-open') ? 'הגדלת הדף: ' : 'פתיחת הספר: ') + title);
    if (zoomed) positionZoom(event);
  };
  page.addEventListener('pointermove', event => { if (zoomed) positionZoom(event); });
  page.addEventListener('pointerenter', event => { page.classList.remove('is-pointer-outside'); if (zoomed) positionZoom(event); });
  page.addEventListener('pointerleave', () => page.classList.add('is-pointer-outside'));
  new ResizeObserver(() => { if (zoomed) positionZoom(); }).observe(page);
  book.addEventListener('keydown', event => {
    if (book.classList.contains('is-open') && event.key === 'Enter') {
      event.preventDefault(); page.classList.remove('is-pointer-outside'); setZoom(!zoomed);
    }
  });
  book.addEventListener('click', event => {
    if (book.classList.contains('is-open') && event.target.closest('.book-first-page')) {
      page.classList.remove('is-pointer-outside'); setZoom(!zoomed, event); return;
    }
    const opened = book.getAttribute('aria-expanded') !== 'true';
    book.classList.toggle('is-open', opened);
    book.setAttribute('aria-expanded', String(opened));
    setZoom(false);
    page.setAttribute('aria-hidden', String(!opened));
    book.querySelector('.book-action').textContent = opened ? 'לסגירת הספר' : 'לפתיחת הספר';
  });
});


const playlistSurfVideo = document.querySelector('.playlist-surf-video');
if (playlistSurfVideo) {
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const syncVideo = () => {
    playlistSurfVideo.setAttribute('aria-label', playlistSurfVideo.paused ? 'ניגון הסרטון ללא קול' : 'עצירת הסרטון');
    playlistSurfVideo.setAttribute('aria-pressed', String(!playlistSurfVideo.paused));
  };
  const toggleVideo = () => {
    if (playlistSurfVideo.paused) playlistSurfVideo.play().catch(syncVideo);
    else playlistSurfVideo.pause();
  };
  playlistSurfVideo.muted = true;
  if (reducedMotion.matches) { playlistSurfVideo.autoplay = false; playlistSurfVideo.pause(); }
  playlistSurfVideo.addEventListener('click', toggleVideo);
  playlistSurfVideo.addEventListener('keydown', event => {
    if (event.key === ' ' || event.key === 'Enter') { event.preventDefault(); toggleVideo(); }
  });
  playlistSurfVideo.addEventListener('play', syncVideo);
  playlistSurfVideo.addEventListener('pause', syncVideo);
  document.querySelector('[data-motion]')?.addEventListener('click', () => playlistSurfVideo.pause());
  syncVideo();
}

// On small screens the accessibility circle can collapse to a labelled, reachable tab.
if (accessibilityControls) {
  const summary = accessibilityControls.querySelector('summary');
  const compactLabel = document.createElement('span');
  compactLabel.className = 'accessibility-tab-label';
  compactLabel.textContent = 'נגישות';
  summary.append(compactLabel);
  const minimize = document.createElement('button');
  minimize.type = 'button';
  minimize.className = 'accessibility-minimize';
  minimize.textContent = 'כווץ ללשונית נגישות';
  accessibilityControls.append(minimize);
  const preferenceKey = 'ilay-accessibility-minimized';
  try { accessibilityControls.classList.toggle('is-minimized',sessionStorage.getItem(preferenceKey) === 'true'); } catch (_) {}
  minimize.addEventListener('click',() => {
    accessibilityControls.open = false;
    accessibilityControls.classList.add('is-minimized');
    try { sessionStorage.setItem(preferenceKey,'true'); } catch (_) {}
    summary.focus();
  });
  summary.addEventListener('click',() => {
    accessibilityControls.classList.remove('is-minimized');
    try { sessionStorage.removeItem(preferenceKey); } catch (_) {}
  });
}
