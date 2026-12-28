/* ==========================================================================
   BLACKPINK ARCHIVE — APPLICATION CONTROLLER, ROUTER & INTERACTIVITY
   ========================================================================== */

(function () {
  var appRoot = document.getElementById('appRoot');
  var stickyPlayerEl = document.getElementById('stickyPlayer');
  var modalBackdrop = document.getElementById('modalBackdrop');
  var modalContainer = document.getElementById('modalContainer');
  var mobileDrawer = document.getElementById('mobileDrawer');
  var mobileNavGrid = document.getElementById('mobileNavGrid');
  var navFavCount = document.getElementById('navFavCount');
  var toastContainer = document.getElementById('toastContainer');
  var navbar = document.getElementById('navbar');

  var lightboxState = { open: false, items: [], index: 0 };

  var NAV_ITEMS = [
    { key: 'inicio', num: '01', label: 'Inicio' },
    { key: 'historia', num: '02', label: 'Historia' },
    { key: 'integrantes', num: '03', label: 'Integrantes' },
    { key: 'discografia', num: '04', label: 'Discografía' },
    { key: 'biblioteca', num: '05', label: 'Biblioteca' },
    { key: 'reproductor', num: '06', label: 'Reproductor' },
    { key: 'videos', num: '07', label: 'Videos' },
    { key: 'galeria', num: '08', label: 'Galería' },
    { key: 'giras', num: '09', label: 'Giras' },
    { key: 'premios', num: '10', label: 'Premios' },
    { key: 'noticias', num: '11', label: 'Noticias' },
    { key: 'blink', num: '12', label: 'Zona BLINK' }
  ];

  function toast(msg) {
    var el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    toastContainer.appendChild(el);
    setTimeout(function () {
      el.style.opacity = '0';
      el.style.transform = 'translateY(8px)';
      el.style.transition = 'opacity 0.25s, transform 0.25s';
      setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 260);
    }, 2800);
  }

  /* ---------- ROUTING ---------- */
  function parseHash() {
    var raw = (window.location.hash || '#inicio').replace(/^#\/?/, '');
    var parts = raw.split('/');
    var route = parts[0] || 'inicio';
    var subroute = parts[1] || null;
    if (!window.BP_VIEWS[route]) {
      route = 'inicio';
      subroute = null;
    }
    return { route: route, subroute: subroute };
  }

  function updateNavHighlight(route) {
    document.querySelectorAll('.nav-link[data-nav]').forEach(function (a) {
      a.classList.toggle('active', a.dataset.nav === route);
    });
    mobileNavGrid.innerHTML = NAV_ITEMS.map(function (it) {
      return (
        '<a href="#' + it.key + '" class="mobile-nav-item ' + (it.key === route ? 'active' : '') + '">' +
          '<span>' + it.num + '</span><strong>' + it.label + '</strong>' +
        '</a>'
      );
    }).join('');
  }

  function renderSticky() {
    stickyPlayerEl.innerHTML = window.BP_VIEWS.stickyPlayer();
    navFavCount.textContent = String(window.BP_STORE.state.favorites.length);
  }

  function renderApp(scrollTop) {
    var parsed = parseHash();
    window.BP_STORE.state.route = parsed.route;
    window.BP_STORE.state.subroute = parsed.subroute;

    updateNavHighlight(parsed.route);
    var renderer = window.BP_VIEWS[parsed.route];
    appRoot.innerHTML = renderer(parsed.subroute);
    renderSticky();

    if (scrollTop) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  /* ---------- MODALS & LIGHTBOX ---------- */
  function openModal(html) {
    modalContainer.innerHTML = html;
    modalBackdrop.classList.add('open');
    modalBackdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modalBackdrop.classList.remove('open');
    modalBackdrop.setAttribute('aria-hidden', 'true');
    modalContainer.innerHTML = '';
    lightboxState.open = false;
    document.body.style.overflow = '';
  }

  function renderLightbox() {
    var item = lightboxState.items[lightboxState.index];
    if (!item) return;
    var esc = window.BP_VIEWS.esc;
    var I = window.BP_VIEWS.ICONS;
    openModal(
      '<div class="lightbox-window">' +
        '<div style="width:100%; display:flex; justify-content:space-between; align-items:center;">' +
          '<span class="badge badge-pink">' + (lightboxState.index + 1) + ' / ' + lightboxState.items.length + ' · ' + esc(item.category || 'Galería') + '</span>' +
          '<button type="button" class="btn-icon" data-close-modal aria-label="Cerrar">' + I.close + '</button>' +
        '</div>' +
        '<div class="lightbox-stage">' +
          (lightboxState.items.length > 1
            ? '<button type="button" class="btn-icon lightbox-nav prev" data-lb-step="-1" aria-label="Anterior">' + I.arrowLeft + '</button>'
            : '') +
          '<img src="' + esc(item.url) + '" alt="' + esc(item.title) + '" onerror="window.BP_IMG_FALLBACK(this, \'' + esc(item.fallback || 'assets/images/hero-stage.jpg') + '\')" />' +
          (lightboxState.items.length > 1
            ? '<button type="button" class="btn-icon lightbox-nav next" data-lb-step="1" aria-label="Siguiente">' + I.arrowRight + '</button>'
            : '') +
        '</div>' +
        '<div style="text-align:center;">' +
          '<h3 style="font-family:var(--font-display); font-size:1.2rem;">' + esc(item.title) + '</h3>' +
          '<p style="font-size:0.84rem; color:var(--text-silver);">' + esc(item.credit || '') + (item.year ? ' · ' + esc(item.year) : '') + '</p>' +
        '</div>' +
      '</div>'
    );
    lightboxState.open = true;
  }

  function openVideoModal(youtubeId, title) {
    var esc = window.BP_VIEWS.esc;
    var I = window.BP_VIEWS.ICONS;
    openModal(
      '<div class="modal-window" style="padding:1.5rem;">' +
        '<div style="display:flex; justify-content:space-between; align-items:center; gap:1rem; margin-bottom:1rem;">' +
          '<h3 class="display-title" style="font-size:1.2rem;">' + esc(title) + '</h3>' +
          '<button type="button" class="btn-icon" data-close-modal aria-label="Cerrar">' + I.close + '</button>' +
        '</div>' +
        '<div class="player-embed-box" style="margin-bottom:0;">' +
          '<iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(youtubeId) + '?autoplay=1&rel=0&modestbranding=1" title="' + esc(title) + '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>' +
        '</div>' +
      '</div>'
    );
  }

  /* ---------- PLAYER QUEUE LOGIC ---------- */
  function getActiveQueue() {
    var st = window.BP_STORE.state;
    var songs = window.BP_STORE.getSongs();
    if (st.playerTab === 'favorites') {
      var favs = songs.filter(function (s) { return window.BP_STORE.isFavorite(s.id); });
      if (favs.length) return favs;
    }
    return songs;
  }

  function playSong(songId, navigateToPlayer) {
    var song = window.BP_STORE.getSongById(songId);
    if (!song) return;
    window.BP_STORE.state.currentSongId = song.id;
    window.BP_STORE.state.isPlaying = true;
    toast('Reproduciendo: ' + song.title + ' — ' + song.artist);
    if (navigateToPlayer && window.BP_STORE.state.route !== 'reproductor') {
      window.location.hash = '#reproductor';
      return;
    }
    renderApp(false);
  }

  function stepTrack(delta) {
    var st = window.BP_STORE.state;
    var queue = getActiveQueue();
    if (!queue.length) return;
    var nextSong;
    if (st.repeat) {
      nextSong = window.BP_STORE.getSongById(st.currentSongId);
    } else if (st.shuffle && queue.length > 1) {
      var pool = queue.filter(function (s) { return s.id !== st.currentSongId; });
      nextSong = pool[Math.floor(Math.random() * pool.length)];
    } else {
      var idx = queue.findIndex(function (s) { return s.id === st.currentSongId; });
      var nextIdx = (idx + delta + queue.length) % queue.length;
      nextSong = queue[nextIdx];
    }
    if (nextSong) {
      st.currentSongId = nextSong.id;
      st.isPlaying = true;
      renderApp(false);
    }
  }

  /* ---------- GLOBAL EVENT DELEGATION ---------- */
  document.addEventListener('click', function (e) {
    var target = e.target;

    /* Close modal */
    if (target === modalBackdrop || target.closest('[data-close-modal]')) {
      var playBtnInsideClose = target.closest('[data-play-song]');
      if (playBtnInsideClose) {
        var sid = playBtnInsideClose.dataset.playSong;
        closeModal();
        playSong(sid, true);
        return;
      }
      closeModal();
      return;
    }

    /* Open CMS */
    var openCmsTab = target.closest('[data-open-cms-tab]');
    if (openCmsTab || target.closest('#openCmsBtn') || target.closest('#footerOpenCms')) {
      if (openCmsTab) window.BP_STORE.state.cmsTab = openCmsTab.dataset.openCmsTab;
      openModal(window.BP_VIEWS.cmsModal());
      return;
    }

    /* Switch CMS Tab */
    var cmsTabBtn = target.closest('[data-cms-tab]');
    if (cmsTabBtn) {
      window.BP_STORE.state.cmsTab = cmsTabBtn.dataset.cmsTab;
      openModal(window.BP_VIEWS.cmsModal());
      return;
    }

    /* CMS Delete */
    var cmsDelBtn = target.closest('[data-cms-delete]');
    if (cmsDelBtn) {
      window.BP_STORE.deleteItem(cmsDelBtn.dataset.cmsCol, cmsDelBtn.dataset.cmsDelete);
      toast('Elemento eliminado correctamente.');
      openModal(window.BP_VIEWS.cmsModal());
      renderApp(false);
      return;
    }

    /* CMS Export */
    if (target.closest('#cmsExportBtn')) {
      var blob = new Blob([window.BP_STORE.exportData()], { type: 'application/json' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = 'blackpink-archive-backup.json';
      a.click();
      URL.revokeObjectURL(url);
      toast('Base de datos exportada a JSON.');
      return;
    }

    /* CMS Reset */
    if (target.closest('#cmsResetBtn')) {
      window.BP_STORE.resetAll();
      toast('Contenido restaurado a los valores originales.');
      openModal(window.BP_VIEWS.cmsModal());
      renderApp(false);
      return;
    }

    /* Quick Favorites Nav */
    if (target.closest('#openFavsQuick')) {
      window.BP_STORE.state.libraryFavOnly = true;
      window.location.hash = '#biblioteca';
      renderApp(true);
      return;
    }

    /* Mobile Drawer */
    if (target.closest('#openMobileMenu')) {
      mobileDrawer.classList.add('open');
      mobileDrawer.setAttribute('aria-hidden', 'false');
      return;
    }
    if (target.closest('#closeMobileMenu') || target.closest('.mobile-nav-item')) {
      mobileDrawer.classList.remove('open');
      mobileDrawer.setAttribute('aria-hidden', 'true');
      return;
    }

    /* Toggle Favorite */
    var favBtn = target.closest('[data-toggle-fav]');
    if (favBtn) {
      e.stopPropagation();
      var added = window.BP_STORE.toggleFavorite(favBtn.dataset.toggleFav);
      toast(added ? 'Añadida a tus canciones favoritas ♥' : 'Eliminada de favoritas.');
      renderApp(false);
      return;
    }

    /* Play Song */
    var playBtn = target.closest('[data-play-song]');
    if (playBtn) {
      e.stopPropagation();
      var goToPlayer = window.BP_STORE.state.route !== 'reproductor' && window.BP_STORE.state.route !== 'biblioteca';
      playSong(playBtn.dataset.playSong, goToPlayer);
      return;
    }

    /* Sticky track click -> Player */
    if (target.closest('[data-go-player]')) {
      window.location.hash = '#reproductor';
      return;
    }

    /* Player controls */
    if (target.closest('[data-player-toggle]')) {
      window.BP_STORE.state.isPlaying = !window.BP_STORE.state.isPlaying;
      if (window.BP_STORE.state.isPlaying && window.BP_STORE.state.route !== 'reproductor') {
        window.location.hash = '#reproductor';
        return;
      }
      renderApp(false);
      return;
    }
    if (target.closest('[data-player-prev]')) { stepTrack(-1); return; }
    if (target.closest('[data-player-next]')) { stepTrack(1); return; }
    if (target.closest('#playerShuffleBtn')) {
      window.BP_STORE.state.shuffle = !window.BP_STORE.state.shuffle;
      toast(window.BP_STORE.state.shuffle ? 'Modo aleatorio activado' : 'Modo aleatorio desactivado');
      renderApp(false);
      return;
    }
    if (target.closest('#playerRepeatBtn')) {
      window.BP_STORE.state.repeat = !window.BP_STORE.state.repeat;
      toast(window.BP_STORE.state.repeat ? 'Repetición de pista activada' : 'Repetición desactivada');
      renderApp(false);
      return;
    }
    var pTab = target.closest('[data-player-tab]');
    if (pTab) {
      window.BP_STORE.state.playerTab = pTab.dataset.playerTab;
      renderApp(false);
      return;
    }

    /* Timeline Selection */
    var tlNode = target.closest('[data-select-timeline]');
    if (tlNode) {
      window.BP_STORE.state.timelineSelectedId = tlNode.dataset.selectTimeline;
      renderApp(false);
      return;
    }

    /* Member Profile Navigation */
    var memCard = target.closest('[data-open-member]');
    if (memCard) {
      window.location.hash = '#integrantes/' + memCard.dataset.openMember;
      return;
    }

    /* Discography Filter & Album Modal */
    var discogFilter = target.closest('[data-discog-filter]');
    if (discogFilter) {
      window.BP_STORE.state.discographyFilter = discogFilter.dataset.discogFilter;
      renderApp(false);
      return;
    }
    var albumCard = target.closest('[data-open-album]');
    if (albumCard) {
      var alb = window.BP_DATA.albums.find(function (a) { return a.id === albumCard.dataset.openAlbum; });
      if (alb) openModal(window.BP_VIEWS.albumModal(alb));
      return;
    }

    /* Library Filters */
    if (target.closest('#toggleLibraryFavOnly')) {
      window.BP_STORE.state.libraryFavOnly = !window.BP_STORE.state.libraryFavOnly;
      renderApp(false);
      return;
    }
    if (target.closest('#resetLibFilters')) {
      window.BP_STORE.state.librarySearch = '';
      window.BP_STORE.state.libraryAlbum = 'Todos';
      window.BP_STORE.state.libraryYear = 'Todos';
      window.BP_STORE.state.libraryType = 'Todos';
      window.BP_STORE.state.libraryFavOnly = false;
      renderApp(false);
      return;
    }

    /* Videos */
    var vFilter = target.closest('[data-video-filter]');
    if (vFilter) {
      window.BP_STORE.state.videoCategory = vFilter.dataset.videoFilter;
      renderApp(false);
      return;
    }
    var vCard = target.closest('[data-select-video]');
    if (vCard) {
      window.BP_STORE.state.activeVideoId = vCard.dataset.selectVideo;
      if (window.BP_STORE.state.route !== 'videos') {
        window.location.hash = '#videos';
      } else {
        renderApp(true);
      }
      return;
    }

    /* Tour Video Modal */
    var tourVid = target.closest('[data-watch-tour-yt]');
    if (tourVid) {
      openVideoModal(tourVid.dataset.watchTourYt, tourVid.dataset.watchTourTitle);
      return;
    }

    /* Gallery Filters & Lightbox */
    var gFilter = target.closest('[data-gallery-filter]');
    if (gFilter) {
      window.BP_STORE.state.galleryFilter = gFilter.dataset.galleryFilter;
      renderApp(false);
      return;
    }
    var lbTrigger = target.closest('[data-open-lightbox]');
    if (lbTrigger) {
      var gf = window.BP_STORE.state.galleryFilter;
      var filteredGallery = window.BP_STORE.getGallery().filter(function (g) {
        return gf === 'Todas' || g.member === gf || g.category === gf;
      });
      lightboxState.items = filteredGallery;
      lightboxState.index = Number(lbTrigger.dataset.openLightbox) || 0;
      renderLightbox();
      return;
    }
    var qZoom = target.closest('[data-quick-zoom]');
    if (qZoom) {
      lightboxState.items = [{ url: qZoom.dataset.quickZoom, title: qZoom.dataset.quickTitle, category: 'Retrato Individual' }];
      lightboxState.index = 0;
      renderLightbox();
      return;
    }
    var lbStep = target.closest('[data-lb-step]');
    if (lbStep && lightboxState.open) {
      var len = lightboxState.items.length;
      lightboxState.index = (lightboxState.index + Number(lbStep.dataset.lbStep) + len) % len;
      renderLightbox();
      return;
    }

    /* Awards & News Filters */
    var aFilter = target.closest('[data-awards-filter]');
    if (aFilter) {
      window.BP_STORE.state.awardsFilter = aFilter.dataset.awardsFilter;
      renderApp(false);
      return;
    }
    var nFilter = target.closest('[data-news-filter]');
    if (nFilter) {
      window.BP_STORE.state.newsFilter = nFilter.dataset.newsFilter;
      renderApp(false);
      return;
    }

    /* BLINK Lightstick & Quiz */
    if (target.closest('#toggleLightstickGlow')) {
      window.BP_STORE.state.lightstickGlow = !window.BP_STORE.state.lightstickGlow;
      renderApp(false);
      return;
    }
    var qOpt = target.closest('[data-quiz-opt]');
    if (qOpt) {
      var choice = Number(qOpt.dataset.quizOpt);
      var currentQ = window.BP_DATA.blinkZone.quiz[window.BP_STORE.state.quizIndex];
      window.BP_STORE.state.quizAnswered = choice;
      if (choice === currentQ.answer) {
        window.BP_STORE.state.quizScore += 1;
        toast('¡Respuesta correcta! ✦');
      }
      renderApp(false);
      return;
    }
    if (target.closest('#nextQuizBtn')) {
      window.BP_STORE.state.quizIndex += 1;
      window.BP_STORE.state.quizAnswered = null;
      renderApp(false);
      return;
    }
    if (target.closest('#restartQuizBtn')) {
      window.BP_STORE.state.quizIndex = 0;
      window.BP_STORE.state.quizScore = 0;
      window.BP_STORE.state.quizAnswered = null;
      renderApp(false);
      return;
    }
  });

  /* ---------- INPUT & SELECT EVENTS (LIBRARY + CMS IMPORT) ---------- */
  document.addEventListener('input', function (e) {
    if (e.target.id === 'libSearchInput') {
      window.BP_STORE.state.librarySearch = e.target.value;
      var container = document.getElementById('libraryResultsContainer');
      if (container) {
        container.innerHTML = window.BP_VIEWS.libraryResults();
      }
    }
  });

  document.addEventListener('change', function (e) {
    if (e.target.id === 'libAlbumSelect') { window.BP_STORE.state.libraryAlbum = e.target.value; renderApp(false); }
    if (e.target.id === 'libYearSelect') { window.BP_STORE.state.libraryYear = e.target.value; renderApp(false); }
    if (e.target.id === 'libTypeSelect') { window.BP_STORE.state.libraryType = e.target.value; renderApp(false); }
    if (e.target.id === 'cmsImportInput' && e.target.files && e.target.files[0]) {
      var reader = new FileReader();
      reader.onload = function () {
        try {
          window.BP_STORE.importData(reader.result);
          toast('Base de datos importada correctamente.');
          openModal(window.BP_VIEWS.cmsModal());
          renderApp(false);
        } catch (err) {
          toast('Error al importar JSON: ' + err.message);
        }
      };
      reader.readAsText(e.target.files[0]);
    }
  });

  /* ---------- CMS FORM SUBMIT ---------- */
  document.addEventListener('submit', function (e) {
    if (e.target.id !== 'cmsAddForm') return;
    e.preventDefault();
    var form = e.target;
    var col = form.dataset.collection;
    var fd = new FormData(form);
    var id = 'custom-' + Date.now();

    if (col === 'news') {
      window.BP_STORE.addItem('news', {
        id: id,
        title: fd.get('title'),
        category: fd.get('category'),
        date: fd.get('date'),
        image: fd.get('image') || 'assets/images/hero-stage.jpg',
        summary: fd.get('summary'),
        sourceName: fd.get('sourceName'),
        sourceUrl: fd.get('sourceUrl') || 'https://weverse.io/blackpink',
        verified: true
      });
    } else if (col === 'songs') {
      var yt = String(fd.get('youtubeId') || '2GJfWMYCWY0').trim();
      window.BP_STORE.addItem('songs', {
        id: id,
        title: fd.get('title'),
        artist: fd.get('artist') || 'BLACKPINK',
        album: fd.get('album') || 'Sencillo',
        albumId: 'custom',
        releaseDate: (fd.get('year') || '2026') + '-01-01',
        year: Number(fd.get('year')) || 2026,
        type: 'Personalizada',
        duration: fd.get('duration') || '3:00',
        genre: fd.get('genre') || 'K-Pop',
        popular: true,
        youtubeId: yt,
        cover: 'https://i.ytimg.com/vi/' + yt + '/maxresdefault.jpg',
        description: fd.get('description'),
        spotifyUrl: fd.get('spotifyUrl') || 'https://open.spotify.com/artist/41MozSoPIsD1dJM0CLPjVJ',
        youtubeUrl: 'https://www.youtube.com/watch?v=' + yt,
        appleUrl: 'https://music.apple.com/artist/blackpink/1141774019'
      });
    } else if (col === 'videos') {
      window.BP_STORE.addItem('videos', {
        id: id,
        title: fd.get('title'),
        category: fd.get('category'),
        date: fd.get('date'),
        youtubeId: String(fd.get('youtubeId') || '').trim(),
        description: fd.get('description')
      });
    } else if (col === 'gallery') {
      window.BP_STORE.addItem('gallery', {
        id: id,
        title: fd.get('title'),
        member: fd.get('member'),
        category: fd.get('category'),
        year: fd.get('year') || '2026',
        url: fd.get('url'),
        fallback: 'assets/images/hero-stage.jpg',
        credit: fd.get('credit') || 'Archivo Personalizado'
      });
    }

    toast('Nuevo elemento guardado en la plataforma ✦');
    openModal(window.BP_VIEWS.cmsModal());
    renderApp(false);
  });

  /* ---------- KEYBOARD & SCROLL ---------- */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modalBackdrop.classList.contains('open')) {
      closeModal();
    } else if (lightboxState.open && e.key === 'ArrowRight') {
      lightboxState.index = (lightboxState.index + 1) % lightboxState.items.length;
      renderLightbox();
    } else if (lightboxState.open && e.key === 'ArrowLeft') {
      lightboxState.index = (lightboxState.index - 1 + lightboxState.items.length) % lightboxState.items.length;
      renderLightbox();
    }
  });

  window.addEventListener('scroll', function () {
    navbar.classList.toggle('scrolled', window.scrollY > 24);
  }, { passive: true });

  window.addEventListener('hashchange', function () {
    renderApp(true);
  });

  /* ---------- INIT ---------- */
  renderApp(false);
})();
