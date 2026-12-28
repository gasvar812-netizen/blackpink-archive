/* ==========================================================================
   BLACKPINK ARCHIVE — VIEW & COMPONENT RENDERERS
   Pure template builders for all 13 sections + Individual Member Pages + Modals + CMS
   ========================================================================== */

(function () {
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  window.BP_IMG_FALLBACK = function (img, fallback) {
    if (!img) return;
    var step = Number(img.dataset.fbStep || '0');
    if (step === 0 && img.src.indexOf('maxresdefault.jpg') !== -1) {
      img.dataset.fbStep = '1';
      img.src = img.src.replace('maxresdefault.jpg', 'hqdefault.jpg');
      return;
    }
    if (step < 2) {
      img.dataset.fbStep = '2';
      img.src = fallback || 'assets/images/vinyl-crown.jpg';
    }
  };

  window.BP_IMG_LOAD_CHECK = function (img, fallback) {
    if (img && img.naturalWidth === 120 && img.naturalHeight === 90) {
      window.BP_IMG_FALLBACK(img, fallback);
    }
  };

  function imgTag(src, alt, fallback, extraClass) {
    var fb = fallback || 'assets/images/vinyl-crown.jpg';
    return (
      '<img src="' + esc(src) + '" alt="' + esc(alt) + '" loading="lazy"' +
      (extraClass ? ' class="' + esc(extraClass) + '"' : '') +
      ' onload="window.BP_IMG_LOAD_CHECK(this, \'' + esc(fb) + '\')"' +
      ' onerror="window.BP_IMG_FALLBACK(this, \'' + esc(fb) + '\')" />'
    );
  }

  function formatDate(iso) {
    if (!iso) return '';
    var parts = iso.split('-');
    if (parts.length !== 3) return iso;
    var months = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
    return parts[2] + ' ' + (months[Number(parts[1]) - 1] || parts[1]) + ' ' + parts[0];
  }

  var ICONS = {
    play: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>',
    pause: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>',
    prev: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><polygon points="19 20 9 12 19 4 19 20"/><line x1="5" y1="19" x2="5" y2="5" stroke="currentColor" stroke-width="2.2"/></svg>',
    next: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 4 15 12 5 20 5 4"/><line x1="19" y1="5" x2="19" y2="19" stroke="currentColor" stroke-width="2.2"/></svg>',
    heart: '<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>',
    heartOutline: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>',
    close: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
    search: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
    ext: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>',
    shuffle: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/></svg>',
    repeat: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>',
    arrowLeft: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="15 18 9 12 15 6"/></svg>',
    arrowRight: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="9 18 15 12 9 6"/></svg>'
  };

  /* ========================================================================
     1 & 2. PÁGINA PRINCIPAL (PORTADA ESPECTACULAR)
     ======================================================================== */
  function renderHome() {
    var g = window.BP_DATA.groupInfo;
    var songs = window.BP_STORE.getSongs();
    var popularSongs = songs.filter(function (s) { return s.popular; }).slice(0, 6);
    var featuredAlbums = window.BP_DATA.albums.slice(0, 4);
    var latestNews = window.BP_STORE.getNews().slice(0, 3);
    var featuredVideos = window.BP_STORE.getVideos().slice(0, 3);

    var portals = [
      { route: '#historia', num: '01', title: 'Historia', desc: 'Línea temporal 2010–2026' },
      { route: '#integrantes', num: '02', title: 'Integrantes', desc: 'Jisoo, Jennie, Rosé y Lisa' },
      { route: '#discografia', num: '03', title: 'Discografía', desc: 'Álbumes, EPs y solistas' },
      { route: '#biblioteca', num: '04', title: 'Biblioteca', desc: 'Buscador + Favoritas' },
      { route: '#reproductor', num: '05', title: 'Reproductor', desc: 'Experiencia estilo Spotify' },
      { route: '#videos', num: '06', title: 'Videoteca', desc: 'MVs, Dance & Coachella' },
      { route: '#galeria', num: '07', title: 'Galería', desc: 'Editoriales y conciertos' },
      { route: '#giras', num: '08', title: 'Giras', desc: 'In Your Area → DEADLINE' },
      { route: '#premios', num: '09', title: 'Premios', desc: 'Récords Guinness & MBE' },
      { route: '#noticias', num: '10', title: 'Noticias', desc: 'Actualidad verificada' },
      { route: '#blink', num: '11', title: 'Zona BLINK', desc: 'Lightstick, lore y Quiz' }
    ];

    return (
      '<div class="view-enter">' +
      /* HERO */
      '<section class="hero">' +
        '<div class="hero-bg">' +
          imgTag('assets/images/hero-stage.jpg', 'BLACKPINK Stadium Pink Ocean Stage', 'assets/images/world-tour.jpg') +
        '</div>' +
        '<div class="container hero-content">' +
          '<div>' +
            '<div class="hero-kicker"><span class="dot"></span> Edición Editorial Interactiva · 2016 — 2026</div>' +
            '<h1 class="hero-title">' + esc(g.stylized) + '<br><span class="text-gradient">ARCHIVE</span></h1>' +
            '<p class="hero-quote">“' + esc(g.tagline) + '”</p>' +
            '<p class="hero-desc">' + esc(g.intro) + '</p>' +
            '<div class="hero-cta-row">' +
              '<a href="#reproductor" class="btn btn-primary">' + ICONS.play + ' Abrir Reproductor</a>' +
              '<a href="#discografia" class="btn btn-outline">Explorar Discografía</a>' +
              '<a href="#historia" class="btn btn-ghost">Línea del Tiempo →</a>' +
            '</div>' +
          '</div>' +
          '<div class="hero-feature-card">' +
            '<div style="display:flex; align-items:center; justify-content:space-between; gap:0.5rem; margin-bottom:0.85rem;">' +
              '<span class="badge badge-pink">Lanzamiento Destacado 2026</span>' +
              '<span style="font-family:var(--font-mono); font-size:0.72rem; color:var(--text-muted);">3.ER MINIÁLBUM</span>' +
            '</div>' +
            '<div style="display:flex; gap:1rem; align-items:center;">' +
              '<div style="width:82px; height:82px; border-radius:12px; overflow:hidden; flex-shrink:0; border:1px solid var(--pink-border);">' +
                imgTag('https://i.ytimg.com/vi/2GJfWMYCWY0/maxresdefault.jpg', 'DEADLINE EP', 'assets/images/world-tour.jpg') +
              '</div>' +
              '<div>' +
                '<h3 style="font-family:var(--font-display); font-size:1.3rem;">DEADLINE — EP</h3>' +
                '<p style="font-size:0.82rem; color:var(--text-silver); margin:0.2rem 0 0.6rem;">Incluye "GO" y "JUMP (뛰어)" · Top 10 Billboard 200</p>' +
                '<button class="btn btn-primary btn-sm" data-play-song="go">' + ICONS.play + ' Escuchar "GO"</button>' +
              '</div>' +
            '</div>' +
            '<div class="hero-stats-grid">' +
              '<div class="hero-stat"><strong>95M+</strong><span>Suscriptores YouTube</span></div>' +
              '<div class="hero-stat"><strong>20+</strong><span>Récords Guinness</span></div>' +
              '<div class="hero-stat"><strong>4</strong><span>Íconos Globales</span></div>' +
              '<div class="hero-stat"><strong>10 Años</strong><span>De Legado (2016–2026)</span></div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* ACCESOS DIRECTOS */
      '<section class="page-section">' +
        '<div class="container">' +
          '<div class="section-header">' +
            '<div><span class="eyebrow">Navegación Curada</span><h2>Explora el Universo <span class="serif-accent text-pink">Blackpink</span></h2></div>' +
          '</div>' +
          '<div class="quick-portals">' +
            portals.map(function (p) {
              return (
                '<a href="' + p.route + '" class="portal-card">' +
                  '<span class="portal-num">' + p.num + '</span>' +
                  '<h3>' + esc(p.title) + '</h3>' +
                  '<p>' + esc(p.desc) + '</p>' +
                '</a>'
              );
            }).join('') +
          '</div>' +
        '</div>' +
      '</section>' +

      /* LAS CUATRO INTEGRANTES */
      '<section class="page-section">' +
        '<div class="container">' +
          '<div class="section-header">' +
            '<div>' +
              '<span class="eyebrow">Retratos Editoriales</span>' +
              '<h2>Las Cuatro <span class="serif-accent text-pink">Integrantes</span></h2>' +
              '<p class="section-subtitle">Selecciona a cada integrante para abrir su expediente individual con biografía, discografía solista, proyectos de cine y moda, galería y curiosidades.</p>' +
            '</div>' +
            '<a href="#integrantes" class="btn btn-outline btn-sm">Ver todas →</a>' +
          '</div>' +
          '<div class="members-grid">' +
            window.BP_DATA.members.map(renderMemberCard).join('') +
          '</div>' +
        '</div>' +
      '</section>' +

      /* ÁLBUMES DESTACADOS */
      '<section class="page-section">' +
        '<div class="container">' +
          '<div class="section-header">' +
            '<div>' +
              '<span class="eyebrow">Catálogo Esencial</span>' +
              '<h2>Álbumes <span class="serif-accent text-pink">Destacados</span></h2>' +
            '</div>' +
            '<a href="#discografia" class="btn btn-outline btn-sm">Discografía Completa →</a>' +
          '</div>' +
          '<div class="albums-grid">' +
            featuredAlbums.map(renderAlbumCard).join('') +
          '</div>' +
        '</div>' +
      '</section>' +

      /* CANCIONES POPULARES */
      '<section class="page-section">' +
        '<div class="container">' +
          '<div class="section-header">' +
            '<div>' +
              '<span class="eyebrow">Imprescindibles</span>' +
              '<h2>Canciones <span class="serif-accent text-pink">Populares</span></h2>' +
            '</div>' +
            '<a href="#biblioteca" class="btn btn-outline btn-sm">Ir a Biblioteca Musical →</a>' +
          '</div>' +
          '<div class="song-table-wrap">' +
            popularSongs.map(function (s, idx) { return renderSongRow(s, idx); }).join('') +
          '</div>' +
        '</div>' +
      '</section>' +

      /* VIDEOS MUSICALES DESTACADOS */
      '<section class="page-section">' +
        '<div class="container">' +
          '<div class="section-header">' +
            '<div>' +
              '<span class="eyebrow">Videoteca Oficial</span>' +
              '<h2>Videos Musicales <span class="serif-accent text-pink">Destacados</span></h2>' +
            '</div>' +
            '<a href="#videos" class="btn btn-outline btn-sm">Ver Videoteca Completa →</a>' +
          '</div>' +
          '<div class="videos-grid">' +
            featuredVideos.map(renderVideoCard).join('') +
          '</div>' +
        '</div>' +
      '</section>' +

      /* ÚLTIMAS NOTICIAS VERIFICADAS */
      '<section class="page-section">' +
        '<div class="container">' +
          '<div class="section-header">' +
            '<div>' +
              '<span class="eyebrow">Redacción Verificada</span>' +
              '<h2>Últimas <span class="serif-accent text-pink">Noticias</span></h2>' +
            '</div>' +
            '<a href="#noticias" class="btn btn-outline btn-sm">Todas las Noticias →</a>' +
          '</div>' +
          '<div class="news-grid">' +
            latestNews.map(renderNewsCard).join('') +
          '</div>' +
        '</div>' +
      '</section>' +
      '</div>'
    );
  }

  /* ========================================================================
     3. HISTORIA INTERACTIVA
     ======================================================================== */
  function renderHistoria() {
    var list = window.BP_DATA.timeline;
    var activeId = window.BP_STORE.state.timelineSelectedId;
    var active = list.find(function (t) { return t.id === activeId; }) || list[list.length - 1];

    return (
      '<section class="page-section view-enter">' +
        '<div class="container">' +
          '<div class="section-header">' +
            '<div>' +
              '<span class="eyebrow">Crónica 2010 — 2026</span>' +
              '<h2>Historia de <span class="serif-accent text-pink">BLACKPINK</span></h2>' +
              '<p class="section-subtitle">Selecciona cualquier acontecimiento de la línea cronológica para explorar su contexto histórico, imágenes, hitos clave y música representativa.</p>' +
            '</div>' +
          '</div>' +

          '<div class="timeline-layout">' +
            '<div class="timeline-rail">' +
              list.map(function (item) {
                var isAct = item.id === active.id;
                return (
                  '<button type="button" class="timeline-node ' + (isAct ? 'active' : '') + '" data-select-timeline="' + esc(item.id) + '">' +
                    '<div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem;">' +
                      '<span class="timeline-year">' + esc(item.year) + '</span>' +
                      '<span class="badge ' + (isAct ? 'badge-pink' : '') + '">' + esc(item.era) + '</span>' +
                    '</div>' +
                    '<h3>' + esc(item.title) + '</h3>' +
                    '<p>' + esc(item.shortDesc) + '</p>' +
                  '</button>'
                );
              }).join('') +
            '</div>' +

            '<article class="timeline-detail-card">' +
              '<div class="timeline-detail-media">' +
                imgTag(active.image, active.title, 'assets/images/hero-stage.jpg') +
              '</div>' +
              '<div class="timeline-detail-body">' +
                '<div style="display:flex; flex-wrap:wrap; gap:0.5rem; margin-bottom:0.85rem;">' +
                  '<span class="badge badge-pink">' + esc(active.year) + '</span>' +
                  '<span class="badge">' + esc(active.date) + '</span>' +
                  '<span class="badge">' + esc(active.era) + '</span>' +
                '</div>' +
                '<h3 class="display-title" style="font-size:1.6rem; margin-bottom:0.85rem;">' + esc(active.title) + '</h3>' +
                '<p style="color:var(--text-silver); font-size:0.96rem;">' + esc(active.fullDesc) + '</p>' +
                '<h4 style="font-family:var(--font-mono); font-size:0.74rem; letter-spacing:0.15em; text-transform:uppercase; color:var(--pink-soft); margin-top:1.4rem;">Hitos Destacados</h4>' +
                '<ul class="timeline-highlights">' +
                  active.highlights.map(function (h) { return '<li>' + esc(h) + '</li>'; }).join('') +
                '</ul>' +
                '<div style="display:flex; flex-wrap:wrap; gap:0.75rem; margin-top:1.25rem;">' +
                  '<button class="btn btn-primary btn-sm" data-play-song="' + esc(active.songId) + '">' + ICONS.play + ' Escuchar canción de esta era</button>' +
                  '<a href="#discografia" class="btn btn-outline btn-sm">Ver Discografía</a>' +
                '</div>' +
              '</div>' +
            '</article>' +
          '</div>' +
        '</div>' +
      '</section>'
    );
  }

  /* ========================================================================
     4. LAS CUATRO INTEGRANTES (VISTA GENERAL + PÁGINAS INDIVIDUALES)
     ======================================================================== */
  function renderMemberCard(m) {
    return (
      '<article class="member-card" data-open-member="' + esc(m.id) + '">' +
        imgTag(m.portrait, m.stageName, 'assets/images/vinyl-crown.jpg') +
        '<div class="member-card-content">' +
          '<span class="badge badge-pink" style="margin-bottom:0.65rem;">' + esc(m.nationality) + '</span>' +
          '<h3 class="member-card-name">' + esc(m.stageName) + '</h3>' +
          '<div class="member-card-realname">' + esc(m.fullName) + '</div>' +
          '<p class="member-card-role">' + esc(m.position) + '</p>' +
          '<span class="btn btn-outline btn-sm">Ver perfil completo →</span>' +
        '</div>' +
      '</article>'
    );
  }

  function renderIntegrantes(memberId) {
    if (memberId) {
      var m = window.BP_DATA.members.find(function (x) { return x.id === memberId; });
      if (m) return renderMemberDetailPage(m);
    }

    return (
      '<section class="page-section view-enter">' +
        '<div class="container">' +
          '<div class="section-header">' +
            '<div>' +
              '<span class="eyebrow">Perfil Artístico</span>' +
              '<h2>Las Cuatro <span class="serif-accent text-pink">Integrantes</span></h2>' +
              '<p class="section-subtitle">Cuatro personalidades magnéticas, cuatro carreras solistas exitosas y una química inigualable. Haz clic en cualquiera para entrar a su página dedicada.</p>' +
            '</div>' +
          '</div>' +
          '<div class="members-grid">' +
            window.BP_DATA.members.map(renderMemberCard).join('') +
          '</div>' +
        '</div>' +
      '</section>'
    );
  }

  function renderMemberDetailPage(m) {
    var songs = window.BP_STORE.getSongs().filter(function (s) {
      return m.featuredSongIds.indexOf(s.id) !== -1 || s.artist.toUpperCase().indexOf(m.stageName) !== -1;
    });

    return (
      '<section class="page-section view-enter">' +
        '<div class="container">' +
          '<div class="member-switcher">' +
            '<a href="#integrantes" class="btn btn-ghost btn-sm">← Todas</a>' +
            window.BP_DATA.members.map(function (other) {
              var active = other.id === m.id;
              return '<a href="#integrantes/' + esc(other.id) + '" class="filter-pill ' + (active ? 'active' : '') + '">' + esc(other.stageName) + '</a>';
            }).join('') +
          '</div>' +

          /* MEMBER HERO DOSSIER */
          '<div class="member-hero">' +
            '<div class="member-portrait-wrap">' +
              imgTag(m.portrait, m.stageName, 'assets/images/vinyl-crown.jpg') +
            '</div>' +
            '<div>' +
              '<span class="eyebrow">Expediente Individual</span>' +
              '<h2 class="display-title" style="font-size:clamp(2.4rem, 5vw, 4.2rem); margin:0.4rem 0 0.25rem;">' + esc(m.stageName) + '</h2>' +
              '<p class="serif-accent text-pink" style="font-size:1.45rem; margin-bottom:0.85rem;">' + esc(m.fullName) + '</p>' +
              '<p style="color:var(--text-silver); font-size:0.98rem;">' + esc(m.bio) + '</p>' +
              '<p style="margin-top:0.85rem; font-family:var(--font-serif); font-style:italic; font-size:1.18rem; color:var(--pink-soft);">' + esc(m.signatureQuote) + '</p>' +

              '<div class="member-meta-grid">' +
                '<div class="meta-box"><label>Nacimiento</label><span>' + esc(m.birthDate) + '</span></div>' +
                '<div class="meta-box"><label>Nacionalidad</label><span>' + esc(m.nationality) + '</span></div>' +
                '<div class="meta-box"><label>Posición en BLACKPINK</label><span>' + esc(m.position) + '</span></div>' +
                '<div class="meta-box"><label>Sello / Agencia</label><span>' + esc(m.agency) + '</span></div>' +
              '</div>' +

              '<div style="display:flex; flex-wrap:wrap; gap:0.5rem;">' +
                m.fashionHouses.map(function (fh) { return '<span class="badge badge-pink">✦ ' + esc(fh) + '</span>'; }).join('') +
              '</div>' +
            '</div>' +
          '</div>' +

          /* DOSSIER PANELS */
          '<div class="member-dossier-grid">' +
            '<div class="dossier-panel">' +
              '<h3><span class="text-pink">01</span> Rol en BLACKPINK & Carrera Solista</h3>' +
              '<p style="color:var(--text-silver); font-size:0.92rem; margin-bottom:1rem;">' + esc(m.groupRoleDetails) + '</p>' +
              '<ul class="dossier-list">' +
                m.soloMusic.map(function (sm) {
                  return '<li><strong>' + esc(sm.title) + ' (' + esc(sm.year) + ')</strong><br>' + esc(sm.details) + '</li>';
                }).join('') +
              '</ul>' +
            '</div>' +

            '<div class="dossier-panel">' +
              '<h3><span class="text-pink">02</span> Actuación, Moda & Proyectos Especiales</h3>' +
              '<ul class="dossier-list">' +
                m.actingProjects.map(function (ap) {
                  return '<li><strong>' + esc(ap.title) + ' (' + esc(ap.year) + ')</strong><br>' + esc(ap.role) + '</li>';
                }).join('') +
                m.specialProjects.map(function (sp) {
                  return '<li>' + esc(sp) + '</li>';
                }).join('') +
              '</ul>' +
            '</div>' +
          '</div>' +

          /* CANCIONES DE LA INTEGRANTE */
          (songs.length ? (
            '<div style="margin-top:2.25rem;">' +
              '<h3 class="display-title" style="font-size:1.5rem; margin-bottom:1rem;">Música Solista de <span class="text-pink">' + esc(m.stageName) + '</span></h3>' +
              '<div class="song-table-wrap">' +
                songs.map(function (s, idx) { return renderSongRow(s, idx); }).join('') +
              '</div>' +
            '</div>'
          ) : '') +

          /* GALERÍA INDIVIDUAL */
          '<div style="margin-top:2.25rem;">' +
            '<h3 class="display-title" style="font-size:1.5rem; margin-bottom:1rem;">Momentos & Galería de <span class="text-pink">' + esc(m.stageName) + '</span></h3>' +
            '<div class="videos-grid">' +
              m.gallery.map(function (g) {
                return (
                  '<div class="video-card" data-quick-zoom="' + esc(g.url) + '" data-quick-title="' + esc(g.title) + '">' +
                    '<div class="video-thumb-wrap">' + imgTag(g.url, g.title, 'assets/images/vinyl-crown.jpg') + '</div>' +
                    '<div class="video-card-body">' +
                      '<span class="badge badge-pink">' + esc(g.tag) + '</span>' +
                      '<h3>' + esc(g.title) + '</h3>' +
                    '</div>' +
                  '</div>'
                );
              }).join('') +
            '</div>' +
          '</div>' +

          /* CURIOSIDADES */
          '<div class="dossier-panel" style="margin-top:2.25rem;">' +
            '<h3><span class="text-pink">✦</span> Curiosidades de ' + esc(m.stageName) + '</h3>' +
            '<ul class="dossier-list">' +
              m.curiosities.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') +
            '</ul>' +
          '</div>' +
        '</div>' +
      '</section>'
    );
  }

  /* ========================================================================
     5. DISCOGRAFÍA COMPLETA + MODAL DE ÁLBUM
     ======================================================================== */
  function renderAlbumCard(a) {
    return (
      '<article class="album-card" data-open-album="' + esc(a.id) + '">' +
        '<div class="album-cover-wrap">' +
          imgTag(a.cover, a.title, a.fallbackCover) +
          '<span class="album-type-tag">' + esc(a.category) + '</span>' +
          '<span class="album-play-fab" aria-hidden="true">' + ICONS.play + '</span>' +
        '</div>' +
        '<div class="album-card-body">' +
          '<div class="album-card-meta"><span>' + esc(a.artist) + '</span><span>' + esc(a.year) + ' · ' + a.tracks.length + ' pistas</span></div>' +
          '<h3>' + esc(a.title) + '</h3>' +
          '<p style="font-size:0.83rem; color:var(--text-silver); margin-top:0.2rem;">' + esc(a.overview.slice(0, 105)) + '…</p>' +
        '</div>' +
      '</article>'
    );
  }

  function renderDiscografia() {
    var categories = ['Todos', 'Estudio', 'Miniálbum (EP)', 'Sencillo', 'Promocional', 'Colaboraciones', 'Japonés', 'Solista'];
    var activeCat = window.BP_STORE.state.discographyFilter;
    var filtered = window.BP_DATA.albums.filter(function (a) {
      return activeCat === 'Todos' || a.category === activeCat;
    });

    return (
      '<section class="page-section view-enter">' +
        '<div class="container">' +
          '<div class="section-header">' +
            '<div>' +
              '<span class="eyebrow">Catálogo Oficial 2016 — 2026</span>' +
              '<h2>Discografía <span class="serif-accent text-pink">Completa</span></h2>' +
              '<p class="section-subtitle">Explora álbumes de estudio, miniálbumes, sencillos, lanzamientos japoneses, colaboraciones y proyectos individuales. Haz clic en cualquier portada para abrir la ficha detallada.</p>' +
            '</div>' +
          '</div>' +

          '<div class="filter-bar">' +
            categories.map(function (c) {
              return '<button type="button" class="filter-pill ' + (c === activeCat ? 'active' : '') + '" data-discog-filter="' + esc(c) + '">' + esc(c) + '</button>';
            }).join('') +
          '</div>' +

          '<div class="albums-grid">' +
            filtered.map(renderAlbumCard).join('') +
          '</div>' +
        '</div>' +
      '</section>'
    );
  }

  function renderAlbumModal(album) {
    var allSongs = window.BP_STORE.getSongs();
    return (
      '<div class="modal-window">' +
        '<button type="button" class="btn-icon modal-close" data-close-modal aria-label="Cerrar">' + ICONS.close + '</button>' +
        '<div class="album-modal-grid">' +
          '<div>' +
            '<div style="border-radius:18px; overflow:hidden; border:1px solid var(--pink-border); aspect-ratio:1/1; margin-bottom:1rem;">' +
              imgTag(album.cover, album.title, album.fallbackCover) +
            '</div>' +
            '<div style="display:flex; flex-direction:column; gap:0.55rem;">' +
              '<a href="' + esc(album.links.spotify) + '" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Escuchar en Spotify ' + ICONS.ext + '</a>' +
              '<a href="' + esc(album.links.youtubeMusic) + '" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">YouTube Music ' + ICONS.ext + '</a>' +
              '<a href="' + esc(album.links.appleMusic) + '" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">Apple Music ' + ICONS.ext + '</a>' +
            '</div>' +
          '</div>' +

          '<div>' +
            '<div style="display:flex; flex-wrap:wrap; gap:0.5rem; margin-bottom:0.75rem;">' +
              '<span class="badge badge-pink">' + esc(album.category) + '</span>' +
              '<span class="badge">' + esc(formatDate(album.releaseDate)) + '</span>' +
              '<span class="badge">' + album.tracks.length + ' canciones</span>' +
            '</div>' +
            '<h2 class="display-title" style="font-size:2rem;">' + esc(album.title) + '</h2>' +
            '<p class="serif-accent text-pink" style="font-size:1.2rem; margin-bottom:1rem;">' + esc(album.artist) + '</p>' +
            '<p style="color:var(--text-silver); font-size:0.94rem; margin-bottom:1rem;">' + esc(album.overview) + '</p>' +
            '<div style="padding:1rem; border-radius:12px; background:rgba(255,42,133,0.08); border:1px solid var(--pink-border); margin-bottom:1.35rem;">' +
              '<strong style="font-family:var(--font-mono); font-size:0.7rem; letter-spacing:0.14em; text-transform:uppercase; color:var(--pink-soft); display:block; margin-bottom:0.35rem;">Concepto Visual y Sonoro</strong>' +
              '<p style="font-size:0.88rem; color:var(--text-ivory);">' + esc(album.concept) + '</p>' +
            '</div>' +

            '<h4 style="font-family:var(--font-mono); font-size:0.74rem; letter-spacing:0.15em; text-transform:uppercase; color:var(--text-muted); margin-bottom:0.65rem;">Lista de Canciones</h4>' +
            '<div class="song-table-wrap">' +
              album.tracks.map(function (trackName, i) {
                var matched = allSongs.find(function (s) {
                  return trackName.toLowerCase().indexOf(s.title.toLowerCase().split(' (')[0]) !== -1;
                });
                return (
                  '<div style="display:flex; align-items:center; justify-content:space-between; gap:0.75rem; padding:0.72rem 1rem; border-bottom:1px solid var(--border-subtle);">' +
                    '<div style="display:flex; align-items:center; gap:0.75rem;">' +
                      '<span style="font-family:var(--font-mono); font-size:0.75rem; color:var(--pink-soft); width:22px;">' + String(i + 1).padStart(2, '0') + '</span>' +
                      '<span style="font-size:0.92rem; font-weight:600;">' + esc(trackName) + '</span>' +
                    '</div>' +
                    (matched
                      ? '<button type="button" class="btn btn-primary btn-sm" data-play-song="' + esc(matched.id) + '" data-close-modal>' + ICONS.play + ' Reproducir</button>'
                      : '<a href="' + esc(album.links.spotify) + '" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-sm">Spotify ↗</a>') +
                  '</div>'
                );
              }).join('') +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  /* ========================================================================
     6. BIBLIOTECA MUSICAL + FAVORITOS
     ======================================================================== */
  function renderSongRow(s, idx) {
    var st = window.BP_STORE.state;
    var isCurrent = st.currentSongId === s.id;
    var isFav = window.BP_STORE.isFavorite(s.id);

    return (
      '<div class="song-row ' + (isCurrent ? 'playing' : '') + '">' +
        '<div class="song-col-idx" style="font-family:var(--font-mono); font-size:0.78rem; color:var(--text-muted); text-align:center;">' +
          (isCurrent && st.isPlaying
            ? '<span class="eq-bars"><i></i><i></i><i></i></span>'
            : String(idx + 1).padStart(2, '0')) +
        '</div>' +
        '<div data-play-song="' + esc(s.id) + '" title="Reproducir ' + esc(s.title) + '">' +
          imgTag(s.cover, s.title, 'assets/images/vinyl-crown.jpg', 'song-thumb') +
        '</div>' +
        '<div class="song-title-cell">' +
          '<h4 data-play-song="' + esc(s.id) + '">' + esc(s.title) + '</h4>' +
          '<p>' + esc(s.artist) + ' · <span style="color:var(--pink-soft);">' + esc(s.genre) + '</span></p>' +
          '<p style="font-size:0.75rem; color:var(--text-muted); margin-top:2px;">' + esc(s.description) + '</p>' +
        '</div>' +
        '<div class="song-col-album" style="font-size:0.84rem; color:var(--text-silver);">' +
          '<strong>' + esc(s.album) + '</strong><br>' +
          '<span style="font-family:var(--font-mono); font-size:0.72rem; color:var(--text-muted);">' + esc(formatDate(s.releaseDate)) + '</span>' +
        '</div>' +
        '<div class="song-col-duration" style="font-family:var(--font-mono); font-size:0.8rem; color:var(--text-muted);">' + esc(s.duration) + '</div>' +
        '<div style="display:flex; align-items:center; gap:0.35rem;">' +
          '<button type="button" class="btn-icon" style="width:34px; height:34px;" data-play-song="' + esc(s.id) + '" title="Reproducir">' + ICONS.play + '</button>' +
          '<button type="button" class="fav-heart-btn ' + (isFav ? 'active' : '') + '" data-toggle-fav="' + esc(s.id) + '" title="' + (isFav ? 'Quitar de favoritos' : 'Añadir a favoritos') + '">' +
            (isFav ? ICONS.heart : ICONS.heartOutline) +
          '</button>' +
          '<a href="' + esc(s.spotifyUrl) + '" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-sm" title="Abrir en Spotify">Spotify</a>' +
        '</div>' +
      '</div>'
    );
  }

  function renderBiblioteca() {
    var st = window.BP_STORE.state;
    var songs = window.BP_STORE.getSongs();

    var albumsSet = ['Todos'];
    var yearsSet = ['Todos'];
    var typesSet = ['Todos'];
    songs.forEach(function (s) {
      if (albumsSet.indexOf(s.album) === -1) albumsSet.push(s.album);
      if (yearsSet.indexOf(String(s.year)) === -1) yearsSet.push(String(s.year));
      if (typesSet.indexOf(s.type) === -1) typesSet.push(s.type);
    });
    yearsSet.sort(function (a, b) { return a === 'Todos' ? -1 : b === 'Todos' ? 1 : Number(b) - Number(a); });

    var q = st.librarySearch.trim().toLowerCase();
    var filtered = songs.filter(function (s) {
      if (st.libraryFavOnly && !window.BP_STORE.isFavorite(s.id)) return false;
      if (st.libraryAlbum !== 'Todos' && s.album !== st.libraryAlbum) return false;
      if (st.libraryYear !== 'Todos' && String(s.year) !== st.libraryYear) return false;
      if (st.libraryType !== 'Todos' && s.type !== st.libraryType) return false;
      if (q) {
        var hay = (s.title + ' ' + s.artist + ' ' + s.album + ' ' + s.genre + ' ' + s.description).toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });

    return (
      '<section class="page-section view-enter">' +
        '<div class="container">' +
          '<div class="section-header">' +
            '<div>' +
              '<span class="eyebrow">Catálogo Interactivo</span>' +
              '<h2>Biblioteca <span class="serif-accent text-pink">Musical</span></h2>' +
              '<p class="section-subtitle">Busca canciones por título, álbum, género o año, escúchalas al instante en el reproductor y arma tu propia lista de favoritas BLINK.</p>' +
            '</div>' +
            '<div style="display:flex; gap:0.6rem;">' +
              '<button type="button" class="btn ' + (st.libraryFavOnly ? 'btn-primary' : 'btn-outline') + ' btn-sm" id="toggleLibraryFavOnly">' +
                ICONS.heart + ' Mi Lista Favorita (' + st.favorites.length + ')' +
              '</button>' +
            '</div>' +
          '</div>' +

          '<div class="library-controls">' +
            '<div class="input-group">' +
              ICONS.search +
              '<input type="search" id="libSearchInput" class="field" placeholder="Buscar canción, integrante, género o álbum..." value="' + esc(st.librarySearch) + '" />' +
            '</div>' +
            '<select id="libAlbumSelect" class="select-field" aria-label="Filtrar por álbum">' +
              albumsSet.map(function (a) { return '<option value="' + esc(a) + '"' + (a === st.libraryAlbum ? ' selected' : '') + '>Álbum: ' + esc(a) + '</option>'; }).join('') +
            '</select>' +
            '<select id="libYearSelect" class="select-field" aria-label="Filtrar por año">' +
              yearsSet.map(function (y) { return '<option value="' + esc(y) + '"' + (y === st.libraryYear ? ' selected' : '') + '>Año: ' + esc(y) + '</option>'; }).join('') +
            '</select>' +
            '<select id="libTypeSelect" class="select-field" aria-label="Filtrar por tipo">' +
              typesSet.map(function (t) { return '<option value="' + esc(t) + '"' + (t === st.libraryType ? ' selected' : '') + '>Tipo: ' + esc(t) + '</option>'; }).join('') +
            '</select>' +
            '<button type="button" class="btn btn-ghost btn-sm" id="resetLibFilters">Limpiar</button>' +
          '</div>' +

          '<div id="libraryResultsContainer">' +
            renderLibraryResults() +
          '</div>' +
        '</div>' +
      '</section>'
    );
  }

  function renderLibraryResults() {
    var st = window.BP_STORE.state;
    var songs = window.BP_STORE.getSongs();
    var q = st.librarySearch.trim().toLowerCase();
    var filtered = songs.filter(function (s) {
      if (st.libraryFavOnly && !window.BP_STORE.isFavorite(s.id)) return false;
      if (st.libraryAlbum !== 'Todos' && s.album !== st.libraryAlbum) return false;
      if (st.libraryYear !== 'Todos' && String(s.year) !== st.libraryYear) return false;
      if (st.libraryType !== 'Todos' && s.type !== st.libraryType) return false;
      if (q) {
        var hay = (s.title + ' ' + s.artist + ' ' + s.album + ' ' + s.genre + ' ' + s.description).toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });
    return filtered.length
      ? '<div class="song-table-wrap">' + filtered.map(function (s, i) { return renderSongRow(s, i); }).join('') + '</div>'
      : '<div class="empty-state"><h3>Sin coincidencias</h3><p>Prueba ajustando los filtros o agrega canciones a tu lista de favoritas con el ícono de corazón.</p></div>';
  }

  /* ========================================================================
     7. REPRODUCTOR MUSICAL ESTILO SPOTIFY + DOCK PERSISTENTE
     ======================================================================== */
  function renderReproductor() {
    var st = window.BP_STORE.state;
    var song = window.BP_STORE.getSongById(st.currentSongId);
    var songs = window.BP_STORE.getSongs();
    var queue = st.playerTab === 'favorites'
      ? songs.filter(function (s) { return window.BP_STORE.isFavorite(s.id); })
      : songs;
    var isFav = window.BP_STORE.isFavorite(song.id);
    var embedUrl = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(song.youtubeId) + '?rel=0&modestbranding=1' + (st.isPlaying ? '&autoplay=1' : '');

    return (
      '<section class="page-section view-enter">' +
        '<div class="container">' +
          '<div class="section-header">' +
            '<div>' +
              '<span class="eyebrow">Experiencia de Escucha Oficial</span>' +
              '<h2>Reproductor <span class="serif-accent text-pink">Musical</span></h2>' +
              '<p class="section-subtitle">Interfaz inspirada en plataformas de streaming impulsada exclusivamente por integraciones oficiales de YouTube y enlaces directos autorizados a Spotify y Apple Music.</p>' +
            '</div>' +
          '</div>' +

          '<div class="spotify-shell">' +
            '<div class="now-playing-stage">' +
              '<div class="player-embed-box">' +
                '<iframe src="' + embedUrl + '" title="' + esc(song.title) + ' — Reproductor Oficial" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>' +
              '</div>' +

              '<div style="display:flex; align-items:flex-start; justify-content:space-between; gap:1rem;">' +
                '<div>' +
                  '<span class="badge badge-pink" style="margin-bottom:0.45rem;">' + esc(song.album) + ' · ' + esc(song.year) + '</span>' +
                  '<h3 class="display-title" style="font-size:clamp(1.5rem, 3vw, 2.15rem);">' + esc(song.title) + '</h3>' +
                  '<p style="color:var(--text-silver); font-size:0.95rem;">' + esc(song.artist) + ' · ' + esc(song.genre) + ' · ' + esc(song.duration) + '</p>' +
                '</div>' +
                '<button type="button" class="fav-heart-btn ' + (isFav ? 'active' : '') + '" data-toggle-fav="' + esc(song.id) + '" style="width:44px; height:44px; border:1px solid var(--border-medium);">' +
                  (isFav ? ICONS.heart : ICONS.heartOutline) +
                '</button>' +
              '</div>' +

              '<p style="margin-top:0.75rem; font-size:0.88rem; color:var(--text-muted);">' + esc(song.description) + '</p>' +

              '<div class="player-controls-row">' +
                '<div class="player-transport">' +
                  '<button type="button" class="btn-icon" id="playerShuffleBtn" title="Aleatorio" style="' + (st.shuffle ? 'background:var(--pink-core);border-color:var(--pink-core);' : '') + '">' + ICONS.shuffle + '</button>' +
                  '<button type="button" class="btn-icon" data-player-prev title="Anterior">' + ICONS.prev + '</button>' +
                  '<button type="button" class="play-main-btn" data-player-toggle title="Reproducir / Pausar">' + (st.isPlaying ? ICONS.pause : ICONS.play) + '</button>' +
                  '<button type="button" class="btn-icon" data-player-next title="Siguiente">' + ICONS.next + '</button>' +
                  '<button type="button" class="btn-icon" id="playerRepeatBtn" title="Repetir" style="' + (st.repeat ? 'background:var(--pink-core);border-color:var(--pink-core);' : '') + '">' + ICONS.repeat + '</button>' +
                '</div>' +
                '<div style="display:flex; flex-wrap:wrap; gap:0.5rem;">' +
                  '<a href="' + esc(song.spotifyUrl) + '" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Spotify ' + ICONS.ext + '</a>' +
                  '<a href="' + esc(song.youtubeUrl) + '" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">YouTube Music ' + ICONS.ext + '</a>' +
                  '<a href="' + esc(song.appleUrl) + '" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">Apple Music ' + ICONS.ext + '</a>' +
                '</div>' +
              '</div>' +
            '</div>' +

            '<div class="queue-panel">' +
              '<div style="display:flex; align-items:center; justify-content:space-between; gap:0.5rem;">' +
                '<h3 style="font-family:var(--font-display); font-size:1.15rem; text-transform:uppercase;">Cola de Reproducción</h3>' +
                '<div style="display:flex; gap:0.4rem;">' +
                  '<button type="button" class="filter-pill ' + (st.playerTab === 'all' ? 'active' : '') + '" data-player-tab="all" style="padding:0.35rem 0.85rem; font-size:0.75rem;">Todas (' + songs.length + ')</button>' +
                  '<button type="button" class="filter-pill ' + (st.playerTab === 'favorites' ? 'active' : '') + '" data-player-tab="favorites" style="padding:0.35rem 0.85rem; font-size:0.75rem;">Favoritas (' + st.favorites.length + ')</button>' +
                '</div>' +
              '</div>' +

              '<div class="queue-list">' +
                (queue.length
                  ? queue.map(function (item) {
                      var act = item.id === song.id;
                      var fav = window.BP_STORE.isFavorite(item.id);
                      return (
                        '<div class="queue-item ' + (act ? 'active' : '') + '" data-play-song="' + esc(item.id) + '">' +
                          imgTag(item.cover, item.title, 'assets/images/vinyl-crown.jpg') +
                          '<div style="flex:1; min-width:0;">' +
                            '<strong style="display:block; font-size:0.9rem; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; color:' + (act ? 'var(--pink-vivid)' : '#fff') + ';">' + esc(item.title) + '</strong>' +
                            '<span style="font-size:0.76rem; color:var(--text-muted);">' + esc(item.artist) + ' · ' + esc(item.album) + '</span>' +
                          '</div>' +
                          '<span style="font-family:var(--font-mono); font-size:0.74rem; color:var(--text-muted);">' + esc(item.duration) + '</span>' +
                          '<button type="button" class="fav-heart-btn ' + (fav ? 'active' : '') + '" data-toggle-fav="' + esc(item.id) + '" style="width:30px;height:30px;">' + (fav ? ICONS.heart : ICONS.heartOutline) + '</button>' +
                        '</div>'
                      );
                    }).join('')
                  : '<div class="empty-state" style="padding:2rem 1rem;"><p>No tienes canciones favoritas aún. Toca el corazón en cualquier canción.</p></div>') +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>'
    );
  }

  function renderStickyPlayer() {
    var st = window.BP_STORE.state;
    var song = window.BP_STORE.getSongById(st.currentSongId);
    if (!song) return '';
    var isFav = window.BP_STORE.isFavorite(song.id);

    return (
      '<div class="sticky-player-inner">' +
        '<div class="sp-track" data-go-player title="Abrir reproductor completo">' +
          imgTag(song.cover, song.title, 'assets/images/vinyl-crown.jpg') +
          '<div class="sp-track-info">' +
            '<strong>' + esc(song.title) + '</strong>' +
            '<span>' + esc(song.artist) + ' · ' + esc(song.album) + '</span>' +
          '</div>' +
        '</div>' +

        '<div class="sp-center">' +
          '<button type="button" class="btn-icon" style="width:34px;height:34px;" data-player-prev aria-label="Canción anterior">' + ICONS.prev + '</button>' +
          '<button type="button" class="btn-icon" style="width:42px;height:42px;background:var(--pink-core);border-color:var(--pink-core);" data-player-toggle aria-label="Reproducir o pausar">' + (st.isPlaying ? ICONS.pause : ICONS.play) + '</button>' +
          '<button type="button" class="btn-icon" style="width:34px;height:34px;" data-player-next aria-label="Siguiente canción">' + ICONS.next + '</button>' +
          '<button type="button" class="fav-heart-btn ' + (isFav ? 'active' : '') + '" data-toggle-fav="' + esc(song.id) + '" aria-label="Favorito">' + (isFav ? ICONS.heart : ICONS.heartOutline) + '</button>' +
        '</div>' +

        '<div class="sticky-player-links">' +
          '<a href="#reproductor" class="btn btn-outline btn-sm">Abrir Reproductor</a>' +
          '<a href="' + esc(song.spotifyUrl) + '" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-sm">Spotify ↗</a>' +
        '</div>' +
      '</div>'
    );
  }

  /* ========================================================================
     8. VIDEOTECA OFICIAL
     ======================================================================== */
  function renderVideoCard(v) {
    return (
      '<article class="video-card" data-select-video="' + esc(v.id) + '">' +
        '<div class="video-thumb-wrap">' +
          imgTag('https://i.ytimg.com/vi/' + v.youtubeId + '/maxresdefault.jpg', v.title, 'assets/images/hero-stage.jpg') +
          '<div class="video-play-overlay"><span class="video-play-circle">' + ICONS.play + '</span></div>' +
        '</div>' +
        '<div class="video-card-body">' +
          '<div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem;">' +
            '<span class="badge badge-pink">' + esc(v.category) + '</span>' +
            '<span style="font-family:var(--font-mono); font-size:0.72rem; color:var(--text-muted);">' + esc(formatDate(v.date)) + '</span>' +
          '</div>' +
          '<h3>' + esc(v.title) + '</h3>' +
          '<p>' + esc(v.description) + '</p>' +
        '</div>' +
      '</article>'
    );
  }

  function renderVideos() {
    var st = window.BP_STORE.state;
    var videos = window.BP_STORE.getVideos();
    var cats = [
      'Todos',
      'Videos musicales (MVs)',
      'Dance practices',
      'Presentaciones en vivo',
      'Teasers y tráilers',
      'Entrevistas',
      'Documentales y detrás de cámaras'
    ];
    var filtered = videos.filter(function (v) { return st.videoCategory === 'Todos' || v.category === st.videoCategory; });
    var activeVid = videos.find(function (v) { return v.id === st.activeVideoId; }) || filtered[0] || videos[0];

    return (
      '<section class="page-section view-enter">' +
        '<div class="container">' +
          '<div class="section-header">' +
            '<div>' +
              '<span class="eyebrow">Reproductores Oficiales YouTube</span>' +
              '<h2>Videos Musicales & <span class="serif-accent text-pink">Presentaciones</span></h2>' +
              '<p class="section-subtitle">MVs oficiales, prácticas de baile legendarias, shows en vivo como Coachella, entrevistas y documentales.</p>' +
            '</div>' +
          '</div>' +

          (activeVid ? (
            '<div class="video-featured-stage">' +
              '<div class="player-embed-box" style="margin-bottom:0;">' +
                '<iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(activeVid.youtubeId) + '?rel=0&modestbranding=1" title="' + esc(activeVid.title) + '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>' +
              '</div>' +
              '<div>' +
                '<div style="display:flex; gap:0.5rem; flex-wrap:wrap; margin-bottom:0.85rem;">' +
                  '<span class="badge badge-pink">' + esc(activeVid.category) + '</span>' +
                  '<span class="badge">' + esc(formatDate(activeVid.date)) + '</span>' +
                '</div>' +
                '<h3 class="display-title" style="font-size:1.55rem; margin-bottom:0.75rem;">' + esc(activeVid.title) + '</h3>' +
                '<p style="color:var(--text-silver); font-size:0.95rem; margin-bottom:1.25rem;">' + esc(activeVid.description) + '</p>' +
                '<a href="https://www.youtube.com/watch?v=' + encodeURIComponent(activeVid.youtubeId) + '" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Ver en YouTube Oficial ' + ICONS.ext + '</a>' +
              '</div>' +
            '</div>'
          ) : '') +

          '<div class="filter-bar">' +
            cats.map(function (c) {
              return '<button type="button" class="filter-pill ' + (c === st.videoCategory ? 'active' : '') + '" data-video-filter="' + esc(c) + '">' + esc(c) + '</button>';
            }).join('') +
          '</div>' +

          '<div class="videos-grid">' +
            filtered.map(renderVideoCard).join('') +
          '</div>' +
        '</div>' +
      '</section>'
    );
  }

  /* ========================================================================
     9. GALERÍA FOTOGRÁFICA + LIGHTBOX
     ======================================================================== */
  function renderGaleria() {
    var st = window.BP_STORE.state;
    var items = window.BP_STORE.getGallery();
    var filters = [
      'Todas', 'Grupal', 'Jisoo', 'Jennie', 'Rosé', 'Lisa',
      'Sesiones fotográficas', 'Conciertos', 'Eventos', 'Alfombras rojas', 'Editoriales de moda'
    ];
    var filtered = items.filter(function (g) {
      if (st.galleryFilter === 'Todas') return true;
      return g.member === st.galleryFilter || g.category === st.galleryFilter;
    });

    return (
      '<section class="page-section view-enter">' +
        '<div class="container">' +
          '<div class="section-header">' +
            '<div>' +
              '<span class="eyebrow">Archivo Fotográfico Editorial</span>' +
              '<h2>Galería <span class="serif-accent text-pink">Fotográfica</span></h2>' +
              '<p class="section-subtitle">Haz clic en cualquier fotografía para ampliarla en pantalla completa y navegar entre ellas con las flechas del teclado.</p>' +
            '</div>' +
          '</div>' +

          '<div class="filter-bar">' +
            filters.map(function (f) {
              return '<button type="button" class="filter-pill ' + (f === st.galleryFilter ? 'active' : '') + '" data-gallery-filter="' + esc(f) + '">' + esc(f) + '</button>';
            }).join('') +
          '</div>' +

          '<div class="gallery-grid">' +
            filtered.map(function (item, idx) {
              return (
                '<figure class="gallery-item" data-open-lightbox="' + idx + '">' +
                  imgTag(item.url, item.title, item.fallback) +
                  '<figcaption class="gallery-caption">' +
                    '<span>' + esc(item.member) + ' · ' + esc(item.category) + ' · ' + esc(item.year) + '</span>' +
                    '<strong>' + esc(item.title) + '</strong>' +
                  '</figcaption>' +
                '</figure>'
              );
            }).join('') +
          '</div>' +
        '</div>' +
      '</section>'
    );
  }

  /* ========================================================================
     10. GIRAS Y CONCIERTOS MUNDIALES
     ======================================================================== */
  function renderGiras() {
    return (
      '<section class="page-section view-enter">' +
        '<div class="container">' +
          '<div class="section-header">' +
            '<div>' +
              '<span class="eyebrow">Escenarios del Mundo</span>' +
              '<h2>Giras y <span class="serif-accent text-pink">Conciertos</span></h2>' +
              '<p class="section-subtitle">Desde su primera gira internacional por arenas hasta conquistar los mayores estadios del planeta en el Born Pink World Tour y el DEADLINE World Tour.</p>' +
            '</div>' +
          '</div>' +

          '<div class="tours-grid">' +
            window.BP_DATA.tours.map(function (t) {
              return (
                '<article class="tour-card">' +
                  '<div class="tour-poster">' +
                    imgTag(t.poster, t.name, 'assets/images/world-tour.jpg') +
                    '<span class="album-type-tag">' + esc(t.years) + '</span>' +
                  '</div>' +
                  '<div class="tour-body">' +
                    '<div style="display:flex; flex-wrap:wrap; gap:0.5rem;">' +
                      '<span class="badge badge-pink">' + esc(t.status) + '</span>' +
                      '<span class="badge">' + esc(t.attendance) + '</span>' +
                    '</div>' +
                    '<h3 class="display-title" style="font-size:1.65rem;">' + esc(t.name) + '</h3>' +
                    '<p style="color:var(--text-silver); font-size:0.94rem;">' + esc(t.summary) + '</p>' +

                    '<div>' +
                      '<strong style="font-family:var(--font-mono); font-size:0.7rem; letter-spacing:0.14em; text-transform:uppercase; color:var(--pink-soft); display:block; margin-bottom:0.5rem;">Momentos Destacados</strong>' +
                      '<ul class="timeline-highlights" style="margin:0;">' +
                        t.highlights.map(function (h) { return '<li>' + esc(h) + '</li>'; }).join('') +
                      '</ul>' +
                    '</div>' +

                    '<div>' +
                      '<strong style="font-family:var(--font-mono); font-size:0.7rem; letter-spacing:0.14em; text-transform:uppercase; color:var(--text-muted); display:block; margin-bottom:0.5rem;">Ciudades y Sedes Clave</strong>' +
                      '<div class="tour-cities-wrap">' +
                        t.cities.map(function (c) { return '<span class="city-chip">' + esc(c) + '</span>'; }).join('') +
                      '</div>' +
                    '</div>' +

                    '<div style="margin-top:0.35rem;">' +
                      '<button type="button" class="btn btn-primary btn-sm" data-watch-tour-yt="' + esc(t.videoId) + '" data-watch-tour-title="' + esc(t.name) + '">' + ICONS.play + ' Ver video oficial de la era</button>' +
                    '</div>' +
                  '</div>' +
                '</article>'
              );
            }).join('') +
          '</div>' +
        '</div>' +
      '</section>'
    );
  }

  /* ========================================================================
     11. PREMIOS, NOMINACIONES Y RÉCORDS VERIFICABLES
     ======================================================================== */
  function renderPremios() {
    var st = window.BP_STORE.state;
    var types = ['Todos', 'Premio obtenido', 'Nominación destacada', 'Récord Guinness', 'Festival internacional', 'Reconocimiento cultural'];
    var filtered = window.BP_DATA.achievements.filter(function (a) {
      return st.awardsFilter === 'Todos' || a.type === st.awardsFilter;
    });

    return (
      '<section class="page-section view-enter">' +
        '<div class="container">' +
          '<div class="section-header">' +
            '<div>' +
              '<span class="eyebrow">Palmarés Verificado</span>' +
              '<h2>Premios y <span class="serif-accent text-pink">Reconocimientos</span></h2>' +
              '<p class="section-subtitle">Distinción clara y verificable entre premios obtenidos, nominaciones oficiales, récords Guinness, festivales encabezados y honores culturales.</p>' +
            '</div>' +
          '</div>' +

          '<div class="stats-banner">' +
            window.BP_DATA.awardsStats.map(function (s) {
              return (
                '<div class="stat-card">' +
                  '<div class="stat-card-num text-gradient">' + esc(s.value) + '</div>' +
                  '<div class="stat-card-label">' + esc(s.label) + '</div>' +
                '</div>'
              );
            }).join('') +
          '</div>' +

          '<div class="filter-bar">' +
            types.map(function (t) {
              return '<button type="button" class="filter-pill ' + (t === st.awardsFilter ? 'active' : '') + '" data-awards-filter="' + esc(t) + '">' + esc(t) + '</button>';
            }).join('') +
          '</div>' +

          '<div class="awards-grid">' +
            filtered.map(function (a) {
              var badgeCls = a.type === 'Premio obtenido'
                ? 'badge-gold'
                : a.type === 'Récord Guinness'
                  ? 'badge-pink'
                  : a.type === 'Reconocimiento cultural'
                    ? 'badge-verified'
                    : '';
              return (
                '<article class="award-card">' +
                  '<div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem;">' +
                    '<span class="badge ' + badgeCls + '">' + esc(a.type) + '</span>' +
                    '<span style="font-family:var(--font-mono); font-size:0.74rem; color:var(--text-muted);">' + esc(a.year) + '</span>' +
                  '</div>' +
                  '<h3 style="font-family:var(--font-display); font-size:1.15rem; line-height:1.25;">' + esc(a.title) + '</h3>' +
                  '<div style="font-size:0.82rem; font-weight:700; color:var(--pink-soft);">' + esc(a.organization) + '</div>' +
                  '<p style="font-size:0.87rem; color:var(--text-silver);">' + esc(a.detail) + '</p>' +
                '</article>'
              );
            }).join('') +
          '</div>' +

          '<div class="metric-bar-wrap">' +
            '<span class="eyebrow" style="margin-bottom:0.5rem;">Impacto en Plataformas Digitales</span>' +
            '<h3 class="display-title" style="font-size:1.45rem; margin-bottom:1.35rem;">Hitos Históricos de <span class="text-pink">Streaming y Video</span></h3>' +
            window.BP_DATA.digitalMetrics.map(function (m) {
              return (
                '<div class="metric-row">' +
                  '<div class="metric-row-head"><strong>' + esc(m.label) + '</strong><span style="font-family:var(--font-mono); color:var(--pink-soft);">' + esc(m.value) + '</span></div>' +
                  '<div class="metric-track"><div class="metric-fill" style="width:' + m.pct + '%;"></div></div>' +
                '</div>'
              );
            }).join('') +
          '</div>' +
        '</div>' +
      '</section>'
    );
  }

  /* ========================================================================
     12. NOTICIAS Y ACTUALIZACIONES VERIFICADAS
     ======================================================================== */
  function renderNewsCard(n) {
    return (
      '<article class="news-card">' +
        '<div class="news-thumb">' +
          imgTag(n.image, n.title, 'assets/images/hero-stage.jpg') +
          '<span class="album-type-tag">' + esc(n.category) + '</span>' +
        '</div>' +
        '<div class="news-body">' +
          '<div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem;">' +
            '<span class="badge badge-verified">✓ Confirmado</span>' +
            '<span style="font-family:var(--font-mono); font-size:0.74rem; color:var(--text-muted);">' + esc(formatDate(n.date)) + '</span>' +
          '</div>' +
          '<h3>' + esc(n.title) + '</h3>' +
          '<p>' + esc(n.summary) + '</p>' +
          '<div class="news-footer">' +
            '<span style="color:var(--text-muted);">Fuente: ' + esc(n.sourceName) + '</span>' +
            '<a href="' + esc(n.sourceUrl) + '" target="_blank" rel="noopener noreferrer" style="color:var(--pink-vivid); font-weight:700;">Leer fuente ' + ICONS.ext + '</a>' +
          '</div>' +
        '</div>' +
      '</article>'
    );
  }

  function renderNoticias() {
    var st = window.BP_STORE.state;
    var cats = ['Todas', 'Noticias del grupo', 'Lanzamientos musicales', 'Actividades individuales', 'Conciertos', 'Colaboraciones', 'Eventos especiales'];
    var news = window.BP_STORE.getNews().filter(function (n) {
      return st.newsFilter === 'Todas' || n.category === st.newsFilter;
    });

    return (
      '<section class="page-section view-enter">' +
        '<div class="container">' +
          '<div class="section-header">' +
            '<div>' +
              '<span class="eyebrow">Cobertura Oficial Sin Rumores</span>' +
              '<h2>Noticias y <span class="serif-accent text-pink">Actualizaciones</span></h2>' +
              '<p class="section-subtitle">Publicaciones verificadas con enlace directo a fuentes oficiales. Puedes publicar nuevas noticias en cualquier momento desde el panel CMS.</p>' +
            '</div>' +
            '<button type="button" class="btn btn-outline btn-sm" data-open-cms-tab="news">+ Publicar Noticia</button>' +
          '</div>' +

          '<div class="filter-bar">' +
            cats.map(function (c) {
              return '<button type="button" class="filter-pill ' + (c === st.newsFilter ? 'active' : '') + '" data-news-filter="' + esc(c) + '">' + esc(c) + '</button>';
            }).join('') +
          '</div>' +

          (news.length
            ? '<div class="news-grid">' + news.map(renderNewsCard).join('') + '</div>'
            : '<div class="empty-state"><h3>Sin publicaciones en esta categoría</h3><p>Agrega una nueva publicación desde el botón CMS.</p></div>') +
        '</div>' +
      '</section>'
    );
  }

  /* ========================================================================
     13. CURIOSIDADES Y CONTENIDO BLINK
     ======================================================================== */
  function renderBlink() {
    var bz = window.BP_DATA.blinkZone;
    var st = window.BP_STORE.state;
    var q = bz.quiz[st.quizIndex];
    var finished = st.quizIndex >= bz.quiz.length;

    return (
      '<section class="page-section view-enter">' +
        '<div class="container">' +
          '<div class="section-header">' +
            '<div>' +
              '<span class="eyebrow">Comunidad & Cultura Fandom</span>' +
              '<h2>Curiosidades y <span class="serif-accent text-pink">Zona BLINK</span></h2>' +
              '<p class="section-subtitle">El significado detrás de BLACKPINK y BLINK, la historia del lightstick oficial, momentos legendarios y un desafío interactivo para poner a prueba tu conocimiento.</p>' +
            '</div>' +
          '</div>' +

          /* SIGNIFICADOS */
          '<div class="blink-lore-grid">' +
            '<div class="lore-card">' +
              '<span class="badge badge-pink">Identidad</span>' +
              '<h3>' + esc(bz.blackpinkMeaning.title) + '</h3>' +
              '<p class="serif-accent text-pink" style="font-size:1.15rem; margin-bottom:0.65rem;">' + esc(bz.blackpinkMeaning.subtitle) + '</p>' +
              '<p style="color:var(--text-silver); font-size:0.95rem;">' + esc(bz.blackpinkMeaning.text) + '</p>' +
            '</div>' +
            '<div class="lore-card">' +
              '<span class="badge badge-pink">Fandom Oficial</span>' +
              '<h3>' + esc(bz.blinkMeaning.title) + '</h3>' +
              '<p class="serif-accent text-pink" style="font-size:1.15rem; margin-bottom:0.65rem;">' + esc(bz.blinkMeaning.subtitle) + '</p>' +
              '<p style="color:var(--text-silver); font-size:0.95rem;">' + esc(bz.blinkMeaning.text) + '</p>' +
            '</div>' +
          '</div>' +

          /* LIGHTSTICK INTERACTIVO */
          '<div class="lightstick-showcase">' +
            '<div class="lightstick-visual ' + (st.lightstickGlow ? 'glowing' : '') + '">' +
              imgTag(bz.lightstick.image, bz.lightstick.name, 'assets/images/lightstick.jpg') +
            '</div>' +
            '<div>' +
              '<span class="eyebrow">Ícono del Océano Rosa</span>' +
              '<h3 class="display-title" style="font-size:clamp(1.65rem, 3.2vw, 2.4rem); margin:0.45rem 0 0.75rem;">' + esc(bz.lightstick.name) + '</h3>' +
              '<p style="color:var(--text-silver); font-size:0.95rem; margin-bottom:1.15rem;">' + esc(bz.lightstick.story) + '</p>' +
              '<ul class="dossier-list" style="margin-bottom:1.25rem;">' +
                bz.lightstick.versions.map(function (v) {
                  return '<li><strong>' + esc(v.ver) + '</strong> — ' + esc(v.desc) + '</li>';
                }).join('') +
              '</ul>' +
              '<button type="button" class="btn ' + (st.lightstickGlow ? 'btn-primary' : 'btn-outline') + ' btn-sm" id="toggleLightstickGlow">' +
                (st.lightstickGlow ? '✦ Modo Concierto Encendido (Apagar)' : '✦ Encender Océano Rosa') +
              '</button>' +
            '</div>' +
          '</div>' +

          /* DATOS DEL GRUPO & MOMENTOS ICÓNICOS */
          '<div class="member-dossier-grid" style="margin-bottom:2.5rem;">' +
            '<div class="dossier-panel">' +
              '<h3><span class="text-pink">✦</span> Datos Fascinantes del Grupo</h3>' +
              '<ul class="dossier-list">' +
                bz.groupFunFacts.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('') +
              '</ul>' +
            '</div>' +
            '<div class="dossier-panel">' +
              '<h3><span class="text-pink">★</span> Momentos Icónicos de BLACKPINK</h3>' +
              '<ul class="dossier-list">' +
                bz.iconicMoments.map(function (m) {
                  return '<li><strong>' + esc(m.year) + ' · ' + esc(m.title) + '</strong><br>' + esc(m.desc) + '</li>';
                }).join('') +
              '</ul>' +
            '</div>' +
          '</div>' +

          /* QUIZ INTERACTIVO BLINK */
          '<div class="quiz-card">' +
            '<span class="eyebrow">Desafío Interactivo</span>' +
            '<h3 class="display-title" style="font-size:1.75rem; margin:0.4rem 0 0.75rem;">Quiz Oficial <span class="text-pink">BLINK</span></h3>' +
            (finished
              ? '<div>' +
                  '<p style="font-size:1.15rem; margin-bottom:0.5rem;">¡Completaste el desafío con <strong class="text-pink">' + st.quizScore + ' de ' + bz.quiz.length + '</strong> respuestas correctas!</p>' +
                  '<p style="color:var(--text-silver); margin-bottom:1.25rem;">' +
                    (st.quizScore === bz.quiz.length
                      ? 'Nivel: VIP BLINK Leyenda — dominas toda la historia de BLACKPINK.'
                      : st.quizScore >= 3
                        ? 'Nivel: BLINK Experto — conoces muy bien la trayectoria del grupo.'
                        : 'Nivel: Nuevo BLINK — ¡explora la línea temporal y vuelve a intentarlo!') +
                  '</p>' +
                  '<button type="button" class="btn btn-primary btn-sm" id="restartQuizBtn">Jugar de Nuevo</button>' +
                '</div>'
              : '<div>' +
                  '<div style="display:flex; justify-content:space-between; font-family:var(--font-mono); font-size:0.78rem; color:var(--pink-soft); margin-bottom:0.65rem;">' +
                    '<span>Pregunta ' + (st.quizIndex + 1) + ' de ' + bz.quiz.length + '</span>' +
                    '<span>Puntaje: ' + st.quizScore + '</span>' +
                  '</div>' +
                  '<p style="font-size:1.12rem; font-weight:700;">' + esc(q.question) + '</p>' +
                  '<div class="quiz-options">' +
                    q.options.map(function (opt, idx) {
                      var cls = '';
                      if (st.quizAnswered !== null) {
                        if (idx === q.answer) cls = 'correct';
                        else if (idx === st.quizAnswered) cls = 'wrong';
                      }
                      return '<button type="button" class="quiz-option ' + cls + '" data-quiz-opt="' + idx + '"' + (st.quizAnswered !== null ? ' disabled' : '') + '>' + esc(opt) + '</button>';
                    }).join('') +
                  '</div>' +
                  (st.quizAnswered !== null
                    ? '<div style="margin-top:1.15rem; display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:1rem; padding:0.95rem 1.15rem; border-radius:12px; background:rgba(255,255,255,0.04); border:1px solid var(--border-subtle);">' +
                        '<p style="font-size:0.9rem; color:var(--text-silver);">' + esc(q.explanation) + '</p>' +
                        '<button type="button" class="btn btn-primary btn-sm" id="nextQuizBtn">' + (st.quizIndex + 1 < bz.quiz.length ? 'Siguiente Pregunta →' : 'Ver Resultado') + '</button>' +
                      '</div>'
                    : '') +
                '</div>') +
          '</div>' +
        '</div>' +
      '</section>'
    );
  }

  /* ========================================================================
     ADMIN CMS MODAL (GESTIÓN Y ACTUALIZACIÓN DE CONTENIDO)
     ======================================================================== */
  function renderCmsModal() {
    var tab = window.BP_STORE.state.cmsTab;
    var items = tab === 'news'
      ? window.BP_STORE.getNews()
      : tab === 'songs'
        ? window.BP_STORE.getSongs()
        : tab === 'videos'
          ? window.BP_STORE.getVideos()
          : window.BP_STORE.getGallery();

    var formHtml = '';
    if (tab === 'news') {
      formHtml =
        '<form id="cmsAddForm" data-collection="news">' +
          '<div class="cms-form-grid">' +
            '<input class="field" name="title" placeholder="Título de la noticia *" required />' +
            '<select class="select-field" name="category">' +
              '<option>Noticias del grupo</option><option>Lanzamientos musicales</option><option>Actividades individuales</option><option>Conciertos</option><option>Colaboraciones</option><option>Eventos especiales</option>' +
            '</select>' +
            '<input class="field" type="date" name="date" value="2026-12-27" required />' +
            '<input class="field" name="sourceName" placeholder="Fuente oficial (ej. YG / Billboard) *" required />' +
            '<input class="field" name="sourceUrl" placeholder="URL de la fuente (https://...)" value="https://weverse.io/blackpink" />' +
            '<input class="field" name="image" placeholder="URL de imagen (opcional)" value="assets/images/hero-stage.jpg" />' +
          '</div>' +
          '<textarea class="field" name="summary" rows="2" placeholder="Resumen verificado de la noticia *" required style="margin-bottom:0.9rem;"></textarea>' +
          '<button type="submit" class="btn btn-primary btn-sm">+ Agregar Noticia</button>' +
        '</form>';
    } else if (tab === 'songs') {
      formHtml =
        '<form id="cmsAddForm" data-collection="songs">' +
          '<div class="cms-form-grid">' +
            '<input class="field" name="title" placeholder="Nombre de la canción *" required />' +
            '<input class="field" name="artist" placeholder="Artista (ej. BLACKPINK / JISOO)" value="BLACKPINK" required />' +
            '<input class="field" name="album" placeholder="Álbum *" value="DEADLINE" required />' +
            '<input class="field" name="year" type="number" placeholder="Año" value="2026" required />' +
            '<input class="field" name="duration" placeholder="Duración (ej. 3:12)" value="3:10" />' +
            '<input class="field" name="genre" placeholder="Género musical" value="K-Pop / Pop" />' +
            '<input class="field" name="youtubeId" placeholder="ID oficial de YouTube (11 caracteres) *" value="2GJfWMYCWY0" required />' +
            '<input class="field" name="spotifyUrl" placeholder="URL oficial Spotify" value="https://open.spotify.com/artist/41MozSoPIsD1dJM0CLPjVJ" />' +
          '</div>' +
          '<textarea class="field" name="description" rows="2" placeholder="Descripción breve de la canción *" required style="margin-bottom:0.9rem;"></textarea>' +
          '<button type="submit" class="btn btn-primary btn-sm">+ Agregar Canción</button>' +
        '</form>';
    } else if (tab === 'videos') {
      formHtml =
        '<form id="cmsAddForm" data-collection="videos">' +
          '<div class="cms-form-grid">' +
            '<input class="field" name="title" placeholder="Título del video *" required />' +
            '<select class="select-field" name="category">' +
              '<option>Videos musicales (MVs)</option><option>Dance practices</option><option>Presentaciones en vivo</option><option>Teasers y tráilers</option><option>Entrevistas</option><option>Documentales y detrás de cámaras</option>' +
            '</select>' +
            '<input class="field" name="youtubeId" placeholder="ID oficial de YouTube (ej. POe9SOEKotk) *" required />' +
            '<input class="field" type="date" name="date" value="2026-12-27" required />' +
          '</div>' +
          '<textarea class="field" name="description" rows="2" placeholder="Descripción del video *" required style="margin-bottom:0.9rem;"></textarea>' +
          '<button type="submit" class="btn btn-primary btn-sm">+ Agregar Video</button>' +
        '</form>';
    } else {
      formHtml =
        '<form id="cmsAddForm" data-collection="gallery">' +
          '<div class="cms-form-grid">' +
            '<input class="field" name="title" placeholder="Título / pie de foto *" required />' +
            '<select class="select-field" name="member">' +
              '<option>Grupal</option><option>Jisoo</option><option>Jennie</option><option>Rosé</option><option>Lisa</option>' +
            '</select>' +
            '<select class="select-field" name="category">' +
              '<option>Sesiones fotográficas</option><option>Conciertos</option><option>Eventos</option><option>Alfombras rojas</option><option>Editoriales de moda</option>' +
            '</select>' +
            '<input class="field" name="year" placeholder="Año" value="2026" />' +
            '<input class="field" name="url" placeholder="URL de la fotografía *" required />' +
            '<input class="field" name="credit" placeholder="Crédito / fuente" value="Archivo Oficial" />' +
          '</div>' +
          '<button type="submit" class="btn btn-primary btn-sm">+ Agregar Fotografía</button>' +
        '</form>';
    }

    return (
      '<div class="modal-window" style="padding:clamp(1.25rem, 3vw, 2.25rem);">' +
        '<button type="button" class="btn-icon modal-close" style="position:absolute; top:1rem; right:1rem; margin:0;" data-close-modal aria-label="Cerrar">' + ICONS.close + '</button>' +
        '<span class="eyebrow">Panel de Administración Dinámico</span>' +
        '<h2 class="display-title" style="font-size:1.75rem; margin:0.35rem 0 0.5rem;">Gestor de Contenido <span class="text-pink">CMS</span></h2>' +
        '<p style="font-size:0.88rem; color:var(--text-silver); margin-bottom:1.25rem;">Agrega, elimina, exporta o importa contenido directamente. Todos los cambios se guardan automáticamente en tu navegador.</p>' +

        '<div class="cms-tabs">' +
          '<button type="button" class="filter-pill ' + (tab === 'news' ? 'active' : '') + '" data-cms-tab="news">Noticias (' + window.BP_STORE.getNews().length + ')</button>' +
          '<button type="button" class="filter-pill ' + (tab === 'songs' ? 'active' : '') + '" data-cms-tab="songs">Canciones (' + window.BP_STORE.getSongs().length + ')</button>' +
          '<button type="button" class="filter-pill ' + (tab === 'videos' ? 'active' : '') + '" data-cms-tab="videos">Videos (' + window.BP_STORE.getVideos().length + ')</button>' +
          '<button type="button" class="filter-pill ' + (tab === 'gallery' ? 'active' : '') + '" data-cms-tab="gallery">Galería (' + window.BP_STORE.getGallery().length + ')</button>' +
        '</div>' +

        formHtml +

        '<div class="cms-item-list">' +
          items.map(function (it) {
            return (
              '<div class="cms-item-row">' +
                '<div style="min-width:0;">' +
                  '<strong style="display:block; font-size:0.9rem; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">' + esc(it.title) + '</strong>' +
                  '<span style="font-size:0.74rem; color:var(--text-muted);">' + esc(it.category || it.album || it.member || '') + ' · ' + esc(it.date || it.year || '') + '</span>' +
                '</div>' +
                '<button type="button" class="btn btn-outline btn-sm" style="border-color:rgba(255,71,105,0.45); color:#ff7490;" data-cms-delete="' + esc(it.id) + '" data-cms-col="' + esc(tab) + '">Eliminar</button>' +
              '</div>'
            );
          }).join('') +
        '</div>' +

        '<div style="display:flex; flex-wrap:wrap; gap:0.65rem; justify-content:space-between; align-items:center; margin-top:1.35rem; padding-top:1rem; border-top:1px solid var(--border-subtle);">' +
          '<div style="display:flex; flex-wrap:wrap; gap:0.55rem;">' +
            '<button type="button" class="btn btn-outline btn-sm" id="cmsExportBtn">Exportar JSON</button>' +
            '<label class="btn btn-outline btn-sm" style="cursor:pointer;">Importar JSON <input type="file" id="cmsImportInput" accept=".json" style="display:none;" /></label>' +
          '</div>' +
          '<button type="button" class="btn btn-ghost btn-sm" id="cmsResetBtn" style="color:#ff7490;">Restaurar datos originales</button>' +
        '</div>' +
      '</div>'
    );
  }

  /* Export Renderers */
  window.BP_VIEWS = {
    esc: esc,
    ICONS: ICONS,
    inicio: renderHome,
    historia: renderHistoria,
    integrantes: renderIntegrantes,
    discografia: renderDiscografia,
    biblioteca: renderBiblioteca,
    libraryResults: renderLibraryResults,
    reproductor: renderReproductor,
    videos: renderVideos,
    galeria: renderGaleria,
    giras: renderGiras,
    premios: renderPremios,
    noticias: renderNoticias,
    blink: renderBlink,
    stickyPlayer: renderStickyPlayer,
    albumModal: renderAlbumModal,
    cmsModal: renderCmsModal
  };
})();
