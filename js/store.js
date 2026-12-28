/* ==========================================================================
   BLACKPINK ARCHIVE — STATE STORE & LOCAL CMS PERSISTENCE
   Manages Favorites, Personal Playlist, Active Player Track, and Admin CRUD
   ========================================================================== */

(function () {
  var STORAGE_FAVS = 'bp_archive_favorites_v1';
  var STORAGE_CMS = 'bp_archive_cms_v1';

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadJson(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function saveJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.warn('No se pudo guardar en localStorage:', e);
    }
  }

  // Build mutable working dataset merged with any saved CMS additions/edits
  var defaultContent = {
    songs: clone(window.BP_DATA.songs),
    news: clone(window.BP_DATA.news),
    videos: clone(window.BP_DATA.videos),
    gallery: clone(window.BP_DATA.gallery)
  };

  var savedCms = loadJson(STORAGE_CMS, null);
  var content = savedCms && savedCms.songs && savedCms.news && savedCms.videos && savedCms.gallery
    ? savedCms
    : clone(defaultContent);

  var savedFavs = loadJson(STORAGE_FAVS, ['go', 'pink-venom', 'ddu-du', 'apt']);

  window.BP_STORE = {
    state: {
      route: 'inicio',
      subroute: null,
      favorites: Array.isArray(savedFavs) ? savedFavs : [],
      currentSongId: content.songs[0] ? content.songs[0].id : 'go',
      isPlaying: false,
      shuffle: false,
      repeat: false,
      playerTab: 'all', // 'all' | 'favorites'
      timelineSelectedId: window.BP_DATA.timeline[window.BP_DATA.timeline.length - 1].id,
      discographyFilter: 'Todos',
      librarySearch: '',
      libraryAlbum: 'Todos',
      libraryYear: 'Todos',
      libraryType: 'Todos',
      libraryFavOnly: false,
      videoCategory: 'Todos',
      activeVideoId: content.videos[0] ? content.videos[0].id : 'vid-go',
      galleryFilter: 'Todas',
      awardsFilter: 'Todos',
      newsFilter: 'Todas',
      lightstickGlow: true,
      quizIndex: 0,
      quizScore: 0,
      quizAnswered: null,
      cmsTab: 'news'
    },

    getSongs: function () { return content.songs; },
    getNews: function () { return content.news; },
    getVideos: function () { return content.videos; },
    getGallery: function () { return content.gallery; },

    getSongById: function (id) {
      return content.songs.find(function (s) { return s.id === id; }) || content.songs[0];
    },

    isFavorite: function (songId) {
      return this.state.favorites.indexOf(songId) !== -1;
    },

    toggleFavorite: function (songId) {
      var idx = this.state.favorites.indexOf(songId);
      if (idx === -1) {
        this.state.favorites.push(songId);
      } else {
        this.state.favorites.splice(idx, 1);
      }
      saveJson(STORAGE_FAVS, this.state.favorites);
      return idx === -1;
    },

    /* --- CMS CRUD Operations --- */
    addItem: function (collection, item) {
      if (!content[collection]) return;
      content[collection].unshift(item);
      saveJson(STORAGE_CMS, content);
    },

    deleteItem: function (collection, id) {
      if (!content[collection]) return;
      content[collection] = content[collection].filter(function (x) { return x.id !== id; });
      saveJson(STORAGE_CMS, content);
    },

    exportData: function () {
      return JSON.stringify({
        exportedAt: new Date().toISOString(),
        favorites: this.state.favorites,
        content: content
      }, null, 2);
    },

    importData: function (jsonString) {
      var parsed = JSON.parse(jsonString);
      var incoming = parsed.content || parsed;
      if (!incoming.songs || !incoming.news || !incoming.videos || !incoming.gallery) {
        throw new Error('Formato JSON inválido: faltan colecciones requeridas.');
      }
      content = incoming;
      if (Array.isArray(parsed.favorites)) {
        this.state.favorites = parsed.favorites;
        saveJson(STORAGE_FAVS, this.state.favorites);
      }
      saveJson(STORAGE_CMS, content);
    },

    resetAll: function () {
      content = clone(defaultContent);
      saveJson(STORAGE_CMS, content);
    }
  };
})();
