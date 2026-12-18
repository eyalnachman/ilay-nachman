// Outlines from the existing counter font keep the same numerals without a font download.
const counterDigitOutlines = [{"path":"M648 -30Q407 -30 263.0 170.5Q119 371 119 716Q119 1061 263.0 1261.5Q407 1462 648 1462Q890 1462 1035.0 1261.5Q1180 1061 1180 716Q1180 371 1035.0 170.5Q890 -30 648 -30ZM649 65Q849 65 963.5 237.0Q1078 409 1078 717Q1078 1024 963.5 1195.5Q849 1367 649 1367Q450 1367 335.5 1195.5Q221 1024 221 716Q221 409 335.5 237.0Q450 65 649 65Z","offset":50.5},{"path":"M424 0Q424 0 424.0 0.0Q424 0 424 0V1293L134 1076Q134 1076 134.0 1076.0Q134 1076 134 1076L81 1155Q81 1155 81.0 1155.0Q81 1155 81 1155L459 1434Q459 1434 459.0 1434.0Q459 1434 459 1434H524Q524 1434 524.0 1434.0Q524 1434 524 1434V0Q524 0 524.0 0.0Q524 0 524 0Z","offset":347.5},{"path":"M101 0Q101 0 101.0 0.0Q101 0 101 0V101Q101 101 101.0 101.0Q101 101 101 101L644 700Q726 790 775.5 882.0Q825 974 825 1078Q825 1207 740.5 1287.0Q656 1367 520 1367Q404 1367 324.0 1309.0Q244 1251 191 1126Q191 1126 191.0 1126.0Q191 1126 191 1126L99 1162Q99 1162 99.0 1162.0Q99 1162 99 1162Q162 1317 266.0 1389.5Q370 1462 523 1462Q701 1462 814.5 1354.5Q928 1247 928 1076Q928 964 876.0 856.5Q824 749 718 635L225 100L227 96H950Q950 96 950.0 96.0Q950 96 950 96V0Q950 0 950.0 0.0Q950 0 950 0Z","offset":173.0},{"path":"M537 -30Q425 -30 341.0 9.5Q257 49 199.5 119.0Q142 189 94 331Q94 331 94.0 331.0Q94 331 94 331L187 369Q187 369 187.0 369.0Q187 369 187 369Q228 247 273.5 189.0Q319 131 385.0 98.0Q451 65 541 65Q689 65 780.5 158.0Q872 251 872 390Q872 542 777.0 623.0Q682 704 532 704H418Q418 704 418.0 704.0Q418 704 418 704V798Q418 798 418.0 798.0Q418 798 418 798H524Q660 798 742.0 875.0Q824 952 824 1085Q824 1214 744.0 1290.5Q664 1367 530 1367Q454 1367 396.5 1342.0Q339 1317 298.0 1272.5Q257 1228 210 1128Q210 1128 210.0 1128.0Q210 1128 210 1128L117 1168Q117 1168 117.0 1168.0Q117 1168 117 1168Q172 1289 227.0 1344.5Q282 1400 358.5 1431.0Q435 1462 534 1462Q712 1462 819.0 1361.5Q926 1261 926 1091Q926 959 862.0 871.5Q798 784 686 758V754Q818 726 896.0 630.5Q974 535 974 386Q974 204 850.5 87.0Q727 -30 537 -30Z","offset":158.5},{"path":"M771 0Q771 0 771.0 0.0Q771 0 771 0V388V420V1335L821 1282H767L206 445H808H839H1071Q1071 445 1071.0 445.0Q1071 445 1071 445V351Q1071 351 1071.0 351.0Q1071 351 1071 351H90Q90 351 90.0 351.0Q90 351 90 351V429Q90 429 90.0 429.0Q90 429 90 429L765 1438Q765 1438 765.0 1438.0Q765 1438 765 1438H871Q871 1438 871.0 1438.0Q871 1438 871 1438V0Q871 0 871.0 0.0Q871 0 871 0Z","offset":116.5},{"path":"M548 -31Q429 -31 341.5 16.0Q254 63 201.0 137.5Q148 212 104 342Q104 342 104.0 342.0Q104 342 104 342L195 378Q195 378 195.0 378.0Q195 378 195 378Q230 275 270.0 211.0Q310 147 379.5 105.5Q449 64 550 64Q700 64 795.5 166.0Q891 268 891 440Q891 605 798.5 702.5Q706 800 558 800Q461 800 382.5 760.0Q304 720 244 633Q244 633 244.0 633.0Q244 633 244 633L141 673Q141 673 141.0 673.0Q141 673 141 673L234 1432Q234 1432 234.0 1432.0Q234 1432 234 1432H915Q915 1432 915.0 1432.0Q915 1432 915 1432V1336Q915 1336 915.0 1336.0Q915 1336 915 1336H316L244 751L249 750Q300 815 383.5 854.5Q467 894 576 894Q757 894 875.0 768.5Q993 643 993 439Q993 232 867.5 100.5Q742 -31 548 -31Z","offset":150.0},{"path":"M575 -30Q372 -30 238.5 99.5Q105 229 105 435Q105 534 142.5 632.0Q180 730 263 848L695 1464Q695 1464 695.0 1464.0Q695 1464 695 1464L776 1408Q776 1408 776.0 1408.0Q776 1408 776 1408L361 825L364 822Q409 857 469.5 874.5Q530 892 599 892Q782 892 912.0 765.0Q1042 638 1042 442Q1042 240 908.0 105.0Q774 -30 575 -30ZM576 65Q734 65 837.5 169.0Q941 273 941 437Q941 595 837.0 698.0Q733 801 576 801Q416 801 311.0 700.0Q206 599 206 436Q206 272 312.0 168.5Q418 65 576 65Z","offset":132.5},{"path":"M174 24Q174 24 174.0 24.0Q174 24 174 24L852 1332L851 1336H75Q75 1336 75.0 1336.0Q75 1336 75 1336V1432Q75 1432 75.0 1432.0Q75 1432 75 1432H957Q957 1432 957.0 1432.0Q957 1432 957 1432V1330Q957 1330 957.0 1330.0Q957 1330 957 1330L265 -22Q265 -22 265.0 -22.0Q265 -22 265 -22Z","offset":185.5},{"path":"M550 -30Q354 -30 230.5 85.5Q107 201 107 384Q107 533 188.5 633.0Q270 733 404 763V767Q297 799 230.5 883.5Q164 968 164 1088Q164 1251 273.5 1356.5Q383 1462 551 1462Q719 1462 828.5 1356.5Q938 1251 938 1088Q938 967 868.0 880.5Q798 794 693 767V763Q830 733 911.5 633.0Q993 533 993 384Q993 200 869.5 85.0Q746 -30 550 -30ZM550 65Q701 65 796.0 153.0Q891 241 891 387Q891 534 796.5 625.0Q702 716 550 716Q401 716 305.0 627.0Q209 538 209 390Q209 245 304.0 155.0Q399 65 550 65ZM550 807Q676 807 756.5 887.0Q837 967 837 1091Q837 1211 756.5 1288.5Q676 1366 550 1366Q425 1366 345.0 1288.5Q265 1211 265 1091Q265 967 345.0 887.0Q425 807 550 807Z","offset":150.0},{"path":"M560 1462Q763 1462 896.5 1332.5Q1030 1203 1030 997Q1030 898 992.5 800.0Q955 702 871 584L440 -32Q440 -32 440.0 -32.0Q440 -32 440 -32L358 24Q358 24 358.0 24.0Q358 24 358 24L773 607L771 610Q726 575 665.0 557.5Q604 540 535 540Q353 540 222.5 667.0Q92 794 92 990Q92 1192 226.5 1327.0Q361 1462 560 1462ZM559 1367Q401 1367 297.0 1263.0Q193 1159 193 995Q193 837 297.5 734.0Q402 631 559 631Q718 631 823.5 732.0Q929 833 929 996Q929 1160 823.0 1263.5Q717 1367 559 1367Z","offset":132.5}];
function animateYears(element, onComplete) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  element.replaceChildren();
  element.dir = 'ltr';
  const reels = [1000, 100, 10, 1].map((place, column) => {
    const first = Math.floor(1999 / place);
    const last = Math.floor(2023 / place);
    const window = document.createElement('span');
    window.className = 'year-digit';
    const reel = document.createElement('span');
    reel.className = 'year-reel';
    for (let value = first; value <= last; value++) {
      const item = document.createElement('span');
      const outline = counterDigitOutlines[value % 10];
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('viewBox', '0 0 1400 2400');
      svg.setAttribute('aria-hidden', 'true');
      svg.style.cssText = 'display:block;width:100%;height:100%;overflow:visible';
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('d', outline.path);
      path.setAttribute('transform', `translate(${outline.offset} 1880) scale(1 -1)`);
      path.setAttribute('fill', 'currentColor');
      svg.append(path);
      item.append(svg);
      reel.append(item);
    }
    window.append(reel);
    element.append(window);
    return { reel, steps: last - first, delay: [400, 0, 100, 0][column] };
  });
  element.classList.add('counter-font-ready');
  let elapsed = 0;
  let previousFrame = null;
  let rolled = false;
  let finished = false;
  let frameHandle = null;
  const duration = reduced ? 3000 : 6400;
  const finish = () => {
    if (finished) return;
    finished = true;
    document.removeEventListener('visibilitychange', visibilityChanged);
    onComplete();
  };
  const scheduleFrame = () => { frameHandle = requestAnimationFrame(frame); };
  const frame = now => {
    frameHandle = null;
    if (finished || !element.isConnected) return;
    if (document.visibilityState === 'hidden') { previousFrame = null; return; }
    if (previousFrame !== null) elapsed += Math.min(now - previousFrame, 100);
    previousFrame = now;
    if (!rolled && elapsed >= 1000) {
      rolled = true;
      reels.forEach(({ reel, steps, delay }) => {
        if (!reduced) reel.style.transition = `transform 4500ms cubic-bezier(.77,0,.175,1) ${delay}ms`;
        reel.style.transform = `translateY(-${steps * 1.2}em)`;
      });
    }
    if (elapsed >= duration) finish();
    else scheduleFrame();
  };
  const visibilityChanged = () => {
    previousFrame = null;
    if (frameHandle !== null) cancelAnimationFrame(frameHandle);
    frameHandle = null;
    const hidden = document.visibilityState === 'hidden';
    element.getAnimations?.({ subtree:true }).forEach(animation => hidden ? animation.pause() : animation.play());
    if (!hidden && !finished) scheduleFrame();
  };
  document.addEventListener('visibilitychange', visibilityChanged);
  scheduleFrame();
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

// External/direct entries show the intro; navigation within the site skips it.
let arrivedFromSite = false;
try {
  arrivedFromSite = Boolean(document.referrer) && new URL(document.referrer).origin === location.origin;
} catch {
  // An absent or invalid referrer is treated as a new entry.
}

const year = document.querySelector('.year');
if (year) {
  animateYears(year, () => location.replace('home.html?intro=done'));
} else if (homeVideo) {
  const params = new URLSearchParams(location.search);
  if (arrivedFromSite || params.get('intro') === 'done') {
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
    if (fields.get('botcheck')) return;
    if (!fields.get('access_key')) {
      updateContactFallback();
      contactFallback.hidden = false;
      contactStatus.textContent = 'הטופס החדש ממתין להפעלה. אפשר להשתמש בקישור המייל למטה.';
      return;
    }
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
          access_key: fields.get('access_key'),
          name: fields.get('name'), email: fields.get('email'),
          message: fields.get('message'),
          subject: 'פנייה מהאתר של עילי: ' + fields.get('subject'),
          from_name: 'Ilay Nachman Website',
          botcheck: false,
          website: location.origin + location.pathname
        })
      });
      const result = await response.json();
      if (!response.ok || !(result.success === true || result.success === 'true')) {
        const failure = new Error('Submission not accepted');
        throw failure;
      }
      contactForm.reset();
      contactStatus.textContent = 'תודה, ההודעה התקבלה לשליחה ליפעת.';
    } catch (error) {
      updateContactFallback();
      contactFallback.hidden = false;
      contactStatus.textContent = "לא התקבל אישור מהשירות. הפרטים נשמרו בטופס. כדאי לבדוק לפני שליחה חוזרת; אפשר גם לפתוח מייל באמצעות הקישור למטה.";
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
