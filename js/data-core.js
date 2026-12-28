/* ==========================================================================
   BLACKPINK ARCHIVE — CORE DATA (Historia, Integrantes, Universo BLINK)
   ========================================================================== */

window.BP_DATA = window.BP_DATA || {};

window.BP_DATA.ytThumb = function (id, quality) {
  return 'https://i.ytimg.com/vi/' + id + '/' + (quality || 'hqdefault') + '.jpg';
};

window.BP_DATA.groupInfo = {
  name: 'BLACKPINK',
  stylized: 'BLΛƆKPIИK',
  tagline: 'BLACKPINK IN YOUR AREA',
  editorialQuote: '“La belleza no lo es todo: talento, fuerza escénica e identidad global en negro y rosa.”',
  intro:
    'Formado por YG Entertainment en Seúl y debutado el 8 de agosto de 2016, BLACKPINK —integrado por JISOO, JENNIE, ROSÉ y LISA— redefinió los límites del pop contemporáneo, la alta costura y el entretenimiento global.',
  officialLinks: {
    spotify: 'https://open.spotify.com/artist/41MozSoPIsD1dJM0CLPjVJ',
    youtube: 'https://www.youtube.com/@BLACKPINK',
    appleMusic: 'https://music.apple.com/artist/blackpink/1141774019',
    instagram: 'https://www.instagram.com/blackpinkofficial/',
    weverse: 'https://weverse.io/blackpink'
  }
};

/* ---------- 3. HISTORIA CRONOLÓGICA INTERACTIVA (2011 - 2026) ---------- */
window.BP_DATA.timeline = [
  {
    id: 'tl-2011',
    year: '2010 — 2015',
    date: 'Etapa Pre-Debut',
    era: 'Formación',
    title: 'Audiciones y formación del proyecto Pink Punk',
    shortDesc: 'Jennie, Lisa, Jisoo y Rosé se reúnen como aprendices en YG Entertainment durante años de intenso entrenamiento vocal, rap y danza.',
    fullDesc:
      'Jennie ingresó a YG Entertainment en 2010 tras regresar de Nueva Zelanda; Lisa se convirtió en la primera aprendiz extranjera del sello en 2011 tras ganar las audiciones en Tailandia; Jisoo se unió en 2011 y destacó temprano en videos musicales y cameos; y Rosé completó la alineación en 2012 tras quedar primera entre cientos de aspirantes en las audiciones de Sídney, Australia.',
    image: 'assets/images/vinyl-crown.jpg',
    highlights: [
      'Años de preparación intensiva en coreografía, idiomas (coreano, inglés, japonés y tailandés) y presencia escénica.',
      'Jennie participó en temas de G-Dragon ("Black") y Lee Hi antes del debut oficial.',
      'Rosé grabó la voz destacada en "Without You" de G-Dragon en 2012.',
      'El 29 de junio de 2016 YG reveló oficialmente el nombre BLACKPINK y la alineación final de cuatro integrantes.'
    ],
    songId: 'whistle'
  },
  {
    id: 'tl-2016',
    year: '2016',
    date: '8 de agosto de 2016',
    era: 'Debut Oficial',
    title: 'Debut histórico con SQUARE ONE y SQUARE TWO',
    shortDesc: 'Lanzamiento simultáneo de "WHISTLE" y "BOOMBAYAH", logrando un "Perfect All-Kill" inmediato en Corea y el #1 en Billboard World Digital Song Sales.',
    fullDesc:
      'Con apenas horas desde su debut, BLACKPINK rompió récords al convertirse en el grupo femenino más rápido en obtener una victoria en un programa musical surcoreano (Inkigayo, a solo 13 días del debut). En noviembre del mismo año consolidaron su versatilidad con SQUARE TWO, integrando el enérgico "Playing With Fire" y la balada acústica "Stay".',
    image: 'https://i.ytimg.com/vi/bwmSjveL3Lc/maxresdefault.jpg',
    highlights: [
      'Debut doble con "WHISTLE" (hip-hop minimalista) y "BOOMBAYAH" (EDM explosivo).',
      'Ganadoras de premios a Mejor Artista Nuevo en los MelOn Music Awards, Golden Disc Awards y Seoul Music Awards.',
      'Presentación de su sonido característico: la dualidad entre el concepto "Black" (fiero, hip-hop) y "Pink" (melódico, pop).'
    ],
    songId: 'boombayah'
  },
  {
    id: 'tl-2017',
    year: '2017',
    date: 'Junio — Agosto 2017',
    era: 'Expansión Asiática',
    title: '"As If It’s Your Last" y debut oficial en Japón',
    shortDesc: 'Un sencillo veraniego explosivo seguido de un showcase multitudinario en el Nippon Budokan de Tokio.',
    fullDesc:
      'El 22 de junio de 2017 lanzaron "As If It’s Your Last", un himno synth-pop que superó las 13 millones de vistas en 24 horas y se consolidó como uno de sus temas más queridos. Semanas después debutaron en Japón con un showcase agotado en el legendario Nippon Budokan ante 14,000 asistentes, seguido por su primer EP japonés homónimo que alcanzó el #1 en Oricon.',
    image: 'https://i.ytimg.com/vi/Amq-qlqbjYA/maxresdefault.jpg',
    highlights: [
      'Consolidación oficial del nombre del fandom: BLINK (anunciado en enero de 2017).',
      'Debut japonés en el #1 de la lista diaria y semanal de Oricon.',
      'Inicio de colaboraciones mediáticas internacionales y presencia editorial en revistas de moda.'
    ],
    songId: 'aaiyl'
  },
  {
    id: 'tl-2018',
    year: '2018',
    date: 'Junio — Noviembre 2018',
    era: 'Explosión Global',
    title: 'SQUARE UP, "DDU-DU DDU-DU" y el fenómeno internacional',
    shortDesc: 'Su primer miniálbum coreano las catapultó al Top 40 del Billboard 200 y al Billboard Hot 100, marcando un antes y un después.',
    fullDesc:
      'El lanzamiento de SQUARE UP en junio de 2018 desató un fenómeno planetario con "DDU-DU DDU-DU", que posteriormente se convirtió en el primer video musical de un grupo K-pop en superar los 1,000 millones y luego los 2,000 millones de vistas en YouTube. Ese mismo año firmaron con Interscope Records, colaboraron con Dua Lipa en "Kiss and Make Up" y Jennie inauguró la etapa solista con "SOLO".',
    image: 'https://i.ytimg.com/vi/IHNzOHi8sJs/maxresdefault.jpg',
    highlights: [
      'Firma global con Interscope Records / Universal Music Group para expansión en Estados Unidos y Europa.',
      'Colaboración bilingüe "Kiss and Make Up" junto a Dua Lipa.',
      'Lanzamiento de "SOLO" de Jennie en noviembre de 2018 y arranque del In Your Area World Tour en Seúl.'
    ],
    songId: 'ddu-du'
  },
  {
    id: 'tl-2019',
    year: '2019',
    date: 'Abril 2019',
    era: 'Coachella & Gira Mundial',
    title: 'Kill This Love y el debut histórico en Coachella',
    shortDesc: 'BLACKPINK se convirtió en el primer grupo femenino de K-pop en actuar en el Festival de Coachella en California.',
    fullDesc:
      'El 5 de abril de 2019 publicaron el EP Kill This Love, cuya canción principal rompió récords de estreno en YouTube. Una semana más tarde ofrecieron una presentación electrizante con banda en vivo en el escenario Sahara de Coachella, aclamada por la crítica internacional y recordada como el punto de inflexión definitivo para el K-pop en festivales occidentales.',
    image: 'https://i.ytimg.com/vi/2S24-y0Ij3Y/maxresdefault.jpg',
    highlights: [
      'Aclamación unánime por su show con banda en directo en Coachella 2019.',
      'El In Your Area World Tour recorrió 4 continentes, 23 ciudades y 36 fechas con entradas agotadas.',
      'Inclusión en la lista TIME 100 Next y portada histórica en Forbes Korea Power Celebrity.'
    ],
    songId: 'kill-this-love'
  },
  {
    id: 'tl-2020',
    year: '2020',
    date: 'Junio — Octubre 2020',
    era: 'THE ALBUM',
    title: 'Primer álbum de estudio, colaboraciones estelares y documental en Netflix',
    shortDesc: 'Lanzamiento de THE ALBUM, precedido por "How You Like That" e "Ice Cream" (con Selena Gomez), más "Sour Candy" con Lady Gaga.',
    fullDesc:
      'El 2 de octubre de 2020 vio la luz THE ALBUM, convirtiendo a BLACKPINK en el primer grupo femenino surcoreano en superar el millón de copias vendidas con un álbum de estudio y debutando en el #2 del Billboard 200. Ese mismo mes Netflix estrenó el documental "BLACKPINK: Light Up The Sky", acercando su proceso creativo y vulnerabilidad al público global.',
    image: 'https://i.ytimg.com/vi/dyRsYk0LyA8/maxresdefault.jpg',
    highlights: [
      '"How You Like That" estableció cinco récords Guinness el día de su estreno.',
      'Colaboraciones de alto perfil: Lady Gaga ("Sour Candy"), Selena Gomez ("Ice Cream") y Cardi B ("Bet You Wanna").',
      'Premio a Grupo del Año por Variety Hitmakers y estreno global de Light Up The Sky en Netflix.'
    ],
    songId: 'lovesick-girls'
  },
  {
    id: 'tl-2021',
    year: '2021',
    date: 'Enero — Diciembre 2021',
    era: 'Expansión Individual y 5.º Aniversario',
    title: 'THE SHOW, debuts solistas de Rosé y Lisa, y defensa ante la ONU',
    shortDesc: 'Concierto virtual global, lanzamientos récord "-R-" y "LALISA", y nombramiento como Defensoras de los ODS de las Naciones Unidas.',
    fullDesc:
      'El año comenzó con el concierto transmitido en vivo THE SHOW y continuó con hitos solistas: Rosé debutó con "-R-" ("On The Ground" y "Gone") y Lisa arrasó a escala mundial con "LALISA" y el éxito viral "MONEY". Además, las cuatro integrantes fueron nombradas Defensoras de los Objetivos de Desarrollo Sostenible de la ONU y embajadoras de la cumbre climática COP26.',
    image: 'https://i.ytimg.com/vi/awkkyBH2zEo/maxresdefault.jpg',
    highlights: [
      'Rosé alcanzó el #1 en Billboard Global 200 con "On The Ground".',
      'Lisa rompió récords Guinness de visualizaciones en 24h para un solista con "LALISA" y superó mil millones de streams con "MONEY".',
      'Jisoo protagonizó el K-drama "Snowdrop" y el grupo celebró su 5.º aniversario con la película documental BLACKPINK: The Movie.'
    ],
    songId: 'on-the-ground'
  },
  {
    id: 'tl-2022',
    year: '2022',
    date: 'Agosto — Octubre 2022',
    era: 'BORN PINK',
    title: '#1 en Billboard 200 y arranque de la gira femenina más grande de la historia',
    shortDesc: '"Pink Venom", "Shut Down" y el segundo álbum de estudio BORN PINK coronaron las listas de Estados Unidos y Reino Unido.',
    fullDesc:
      'En septiembre de 2022, BORN PINK hizo historia al convertir a BLACKPINK en el primer grupo femenino asiático en alcanzar el #1 simultáneo en el Billboard 200 de EE. UU. y en la Official Albums Chart del Reino Unido. Con el sample clásico de Paganini en "Shut Down", dieron paso al monumental Born Pink World Tour en estadios de todo el mundo.',
    image: 'https://i.ytimg.com/vi/POe9SOEKotk/maxresdefault.jpg',
    highlights: [
      'Doble millón de copias vendidas en Corea del Sur (primer grupo femenino en lograrlo).',
      'Premiadas como "Artista del Año" (Entertainer of the Year) por la revista TIME en diciembre de 2022.',
      'Actuación histórica en los MTV Video Music Awards 2022 interpretando "Pink Venom".'
    ],
    songId: 'pink-venom'
  },
  {
    id: 'tl-2023',
    year: '2023',
    date: 'Abril — Noviembre 2023',
    era: 'Corona Cultural Global',
    title: 'Headliners en Coachella, BST Hyde Park y condecoración MBE en Buckingham',
    shortDesc: 'Jisoo debuta con "ME", BLACKPINK encabeza Coachella y Hyde Park, gana Grupo del Año en los VMAs y recibe la Orden del Imperio Británico.',
    fullDesc:
      '2023 consolidó a BLACKPINK en el panteón cultural mundial. Jisoo debutó como solista en marzo con "FLOWER"; en abril encabezaron Coachella como el primer acto asiático de la historia en ser headliner; en julio hicieron lo propio en BST Hyde Park de Londres; cerraron el Born Pink World Tour ante más de 1.8 millones de espectadores; y en noviembre el Rey Carlos III les otorgó títulos honoríficos MBE en el Palacio de Buckingham.',
    image: 'assets/images/world-tour.jpg',
    highlights: [
      'Primer acto asiático en encabezar Coachella (abril) y primer grupo K-pop en encabezar BST Hyde Park (julio).',
      'Ganadoras de "Grupo del Año" y "Mejor Coreografía" en los MTV VMAs 2023.',
      'Investidura oficial como Miembros Honorarios de la Orden del Imperio Británico (MBE) por el Rey Carlos III.',
      'Renovación de contratos grupales con YG Entertainment anunciada en diciembre de 2023.'
    ],
    songId: 'flower'
  },
  {
    id: 'tl-2024-2025',
    year: '2024 — 2025',
    date: 'Independencia Creativa',
    era: 'Era Solista Global',
    title: 'Sellos propios y cuatro álbumes solistas históricos: rosie, AMORTAGE, Alter Ego y Ruby',
    shortDesc: 'Cada integrante lanzó su propia empresa y presentó proyectos solistas que dominaron las listas internacionales y los grandes escenarios.',
    fullDesc:
      'Tras fundar sus compañías individuales —ODD ATELIER (Jennie), LLOUD (Lisa), BLISSOO (Jisoo)— y firmar con THEBLACKLABEL/Atlantic Records (Rosé), las cuatro integrantes vivieron una explosión creativa sin precedentes. Rosé batió récords planetarios con "APT." junto a Bruno Mars y el álbum "rosie"; Jisoo lanzó el miniálbum "AMORTAGE" ("earthquake"); Lisa debutó su álbum "Alter Ego" y actuó en The White Lotus; y Jennie conquistó crítica y listas con su álbum "Ruby" ("Mantra", "like JENNIE").',
    image: 'https://i.ytimg.com/vi/ekr2nIex040/maxresdefault.jpg',
    highlights: [
      'Rosé lanzó "rosie" (dic. 2024) impulsado por el fenómeno mundial "APT." con Bruno Mars.',
      'Jisoo presentó "AMORTAGE" (14 feb. 2025) liderado por "earthquake", además de protagonizar la serie "Newtopia".',
      'Lisa publicó "Alter Ego" (28 feb. 2025) con "Rockstar" y "New Woman" (ft. Rosalía) y debutó como actriz en HBO.',
      'Jennie editó "Ruby" (mar. 2025) con "Mantra", "like JENNIE" y colaboraciones con Dua Lipa, Childish Gambino y Doechii.'
    ],
    songId: 'apt'
  },
  {
    id: 'tl-2025-2026',
    year: '2025 — 2026',
    date: 'Julio 2025 — Febrero 2026',
    era: 'DEADLINE Era',
    title: 'Regreso grupal con "JUMP", gira de estadios DEADLINE y el EP DEADLINE',
    shortDesc: 'El cuarteto se reunió para conquistar los estadios del planeta y estrenar su tercer miniálbum grupal, liderado por "GO".',
    fullDesc:
      'El 11 de julio de 2025, BLACKPINK regresó como grupo completo con el potente sencillo digital "JUMP" (뛰어), coincidiendo con el arranque del DEADLINE World Tour en el Goyang Stadium de Corea del Sur —una gira exclusivamente de estadios por Asia, Norteamérica y Europa que culminó en enero de 2026 en Hong Kong—. El 27 de febrero de 2026 lanzaron su tercer miniálbum, DEADLINE (con el tema principal "GO"), rompiendo récords de ventas de primera semana y debutando en el Top 10 del Billboard 200.',
    image: 'https://i.ytimg.com/vi/2GJfWMYCWY0/maxresdefault.jpg',
    highlights: [
      'Sencillo de regreso "JUMP" (julio 2025) como preludio a la nueva etapa grupal.',
      'DEADLINE World Tour (julio 2025 – enero 2026): gira de estadios de escala mundial culminada en el Kai Tak Stadium.',
      'Lanzamiento de DEADLINE (3.er Miniálbum, 27 feb. 2026) con 5 pistas incluyendo "GO" y "JUMP", superando 1.7 millones de copias.'
    ],
    songId: 'go'
  }
];

/* ---------- 4. LAS CUATRO INTEGRANTES (PERFILES COMPLETOS) ---------- */
window.BP_DATA.members = [
  {
    id: 'jisoo',
    stageName: 'JISOO',
    fullName: 'Kim Ji-soo (김지수)',
    birthDate: '3 de enero de 1995',
    birthPlace: 'Gunpo, Provincia de Gyeonggi, Corea del Sur',
    nationality: 'Surcoreana',
    position: 'Vocalista principal (Lead Vocalist) & Visual',
    agency: 'BLISSOO (solista) / YG Entertainment (grupo)',
    fashionHouses: ['Dior (Embajadora Global de Moda y Belleza)', 'Cartier (Embajadora Global)', 'Tommy Hilfiger'],
    signatureQuote: '“Quiero ser alguien que siempre brille con calidez y determinación propia.”',
    portrait: 'https://i.ytimg.com/vi/YudHcBIxlYw/maxresdefault.jpg',
    bannerImage: 'https://i.ytimg.com/vi/2V6lvCUPT8I/maxresdefault.jpg',
    bio:
      'Reconocida por su timbre vocal profundo, cálido y emotivo, JISOO aporta estabilidad, elegancia clásica y un carisma magnético dentro de BLACKPINK. Además de su trayectoria musical en el grupo y como solista bajo su sello propio BLISSOO, ha consolidado una sólida carrera como actriz protagonista y referente indiscutible de la alta costura internacional.',
    groupRoleDetails:
      'Su registro contralto y estabilidad vocal en directo equilibran los tonos agudos del cuarteto, creando armonías distintivas en canciones como "Stay", "Lovesick Girls", "The Happiest Girl" y "GO". También es celebrada por su humor ingenioso y cercanía constante con BLINK.',
    soloMusic: [
      { title: 'ME (Single Album)', year: '2023', details: 'Incluye "FLOWER (꽃)" y "All Eyes on Me". Superó el millón de copias vendidas, récord histórico para una solista femenina coreana.' },
      { title: 'AMORTAGE (Mini Album / EP)', year: '2025', details: 'Publicado el 14 de febrero de 2025 vía BLISSOO y Warner Records. Incluye "earthquake", "Your Love", "TEARS" y "Hugs & Kisses".' }
    ],
    actingProjects: [
      { title: 'Snowdrop (JTBC / Disney+)', year: '2021–2022', role: 'Eun Young-ro — Primer rol protagónico en drama televisivo; ganadora de Outstanding Korean Actress en los Seoul International Drama Awards.' },
      { title: 'Dr. Cheon and Lost Talisman', year: '2023', role: 'Aparición especial como hada tradicional coreana.' },
      { title: 'Newtopia (Coupang Play / Prime Video)', year: '2025', role: 'Kang Young-joo — Protagonista de esta serie de acción y comedia dramática.' },
      { title: 'Omniscient Reader (Película)', year: '2025', role: 'Lee Ji-hye — Superproducción cinematográfica de fantasía y acción.' }
    ],
    specialProjects: [
      'Fundadora de su propio sello y empresa de entretenimiento BLISSOO (2024).',
      'Canal personal de YouTube "행복지수 103%" (Happiness Index 103%), cuyas ganancias iniciales fueron destinadas a organizaciones benéficas.',
      'Protagonista de campañas globales de Dior Couture, Dior Beauty y la colección Panthère de Cartier.'
    ],
    featuredSongIds: ['earthquake', 'flower'],
    gallery: [
      { title: 'JISOO — Era AMORTAGE ("earthquake")', url: 'https://i.ytimg.com/vi/2V6lvCUPT8I/maxresdefault.jpg', tag: 'Solista 2025' },
      { title: 'JISOO — "FLOWER (꽃)" Editorial Visual', url: 'https://i.ytimg.com/vi/YudHcBIxlYw/maxresdefault.jpg', tag: 'Debut Solista 2023' },
      { title: 'JISOO en escenario con BLACKPINK', url: 'https://i.ytimg.com/vi/POe9SOEKotk/maxresdefault.jpg', tag: 'Era Born Pink' }
    ],
    curiosities: [
      'Su nombre de canal de YouTube "103%" combina su fecha de nacimiento (3 de enero = 1/03) con su filosofía de felicidad.',
      'Es conocida por su habilidad para equilibrar botellas y objetos sobre los hombros y la cabeza durante transmisiones en vivo.',
      'Es la mayor del grupo, pero suele bromear y jugar con la energía de la menor en el backstage.',
      'Tiene un perro bichón maltés llamado Dalgom, muy querido por todo el fandom BLINK.',
      'Aprende guiones y coreografías con gran disciplina y fue MC fija del programa musical Inkigayo entre 2017 y 2018.'
    ]
  },
  {
    id: 'jennie',
    stageName: 'JENNIE',
    fullName: 'Kim Jennie (김제니)',
    birthDate: '16 de enero de 1996',
    birthPlace: 'Seúl, Corea del Sur (criada parcialmente en Auckland, Nueva Zelanda)',
    nationality: 'Surcoreana',
    position: 'Rapera principal (Main Rapper) & Vocalista (Lead Vocalist)',
    agency: 'ODD ATELIER / OA (solista) / YG Entertainment (grupo)',
    fashionHouses: ['Chanel (Embajadora Global desde 2017)', 'Calvin Klein', 'Gentle Monster (Colecciones Jentle Home / Salon)', 'Jacquemus & Adidas'],
    signatureQuote: '“No temo reinventarme: cada etapa es una nueva forma de contar mi propia historia.”',
    portrait: 'https://i.ytimg.com/vi/JSFG-IE8n_c/maxresdefault.jpg',
    bannerImage: 'https://i.ytimg.com/vi/bB3-CUMERIU/maxresdefault.jpg',
    bio:
      'Ícono global de la música y la moda contemporánea, JENNIE combina un rap afilado y carismático con una voz sensual y versátil. Primera integrante de BLACKPINK en debutar en solitario y fundadora del sello ODD ATELIER (OA), su álbum "Ruby" (2025) consolidó su estatura creativa a nivel mundial.',
    groupRoleDetails:
      'Marca el pulso y la actitud escénica de BLACKPINK en versos icónicos como "DDU-DU DDU-DU", "Kill This Love", "Pink Venom" y "Shut Down". Su dominio bilingüe del coreano y el inglés la convierte en una comunicadora natural sobre el escenario.',
    soloMusic: [
      { title: 'SOLO (Single)', year: '2018', details: 'Debut solista histórico; primera solista femenina de K-pop en superar los 1,000 millones de vistas en YouTube.' },
      { title: 'You & Me (Special Single)', year: '2023', details: 'Presentado originalmente durante el Born Pink World Tour y lanzado oficialmente por petición masiva de los fans.' },
      { title: 'Ruby (Álbum de Estudio)', year: '2025', details: 'Publicado vía ODD ATELIER / Columbia Records. Incluye éxitos como "Mantra", "like JENNIE", "Love Hangover" (ft. Dominic Fike), "ExtraL" (ft. Doechii) y "Handlebars" (ft. Dua Lipa).' }
    ],
    actingProjects: [
      { title: 'The Idol (HBO)', year: '2023', role: 'Dyanne — Debut actoral en televisión estadounidense, presentado en el Festival de Cine de Cannes.' },
      { title: 'Apartment 404 (tvN / Prime Video)', year: '2024', role: 'Miembro principal del elenco de entretenimiento.' }
    ],
    specialProjects: [
      'Fundadora de ODD ATELIER (OA) en noviembre de 2023 para dirigir sus actividades individuales.',
      'Colaboraciones globales como "One of the Girls" (con The Weeknd y Lily-Rose Depp — certificación platino y más de mil millones de streams en Spotify) y "SPOT!" junto a Zico.',
      'Diseñadora colaboradora con Gentle Monster ("Jentle Home", "Jentle Garden", "Jentle Salon") y cápsula exclusiva con Calvin Klein.',
      'Apodada "Human Chanel" por la prensa internacional tras ser musa de Karl Lagerfeld y Virginie Viard.'
    ],
    featuredSongIds: ['like-jennie', 'mantra', 'solo'],
    gallery: [
      { title: 'JENNIE — "like JENNIE" (Era Ruby)', url: 'https://i.ytimg.com/vi/JSFG-IE8n_c/maxresdefault.jpg', tag: 'Álbum Ruby 2025' },
      { title: 'JENNIE — "Mantra" Visual Conceptual', url: 'https://i.ytimg.com/vi/bB3-CUMERIU/maxresdefault.jpg', tag: 'Single 2024' },
      { title: 'JENNIE — "SOLO" Clásico Solista', url: 'https://i.ytimg.com/vi/b73BI9eUkjM/maxresdefault.jpg', tag: 'Debut 2018' }
    ],
    curiosities: [
      'Estudió cinco años en Auckland, Nueva Zelanda, donde aprendió inglés fluido y desarrolló su amor por el pop alternativo.',
      'Fue la primera integrante revelada oficialmente por YG Entertainment en junio de 2016.',
      'Es apasionada de la fotografía analógica y suele compartir sus capturas con cámara de película en su cuenta secundaria.',
      'Fue invitada a la Met Gala en Nueva York vistiendo diseños de archivo y alta costura de Chanel.',
      'Su álbum "Ruby" toma inspiración simbólica del teatro y las siete etapas de la vida descritas por Shakespeare.'
    ]
  },
  {
    id: 'rose',
    stageName: 'ROSÉ',
    fullName: 'Roseanne Park / Park Chae-young (박채영)',
    birthDate: '11 de febrero de 1997',
    birthPlace: 'Auckland, Nueva Zelanda (criada en Melbourne, Australia)',
    nationality: 'Neozelandesa y surcoreana',
    position: 'Vocalista principal (Main Vocalist) & Bailarina guía (Lead Dancer)',
    agency: 'THEBLACKLABEL / Atlantic Records (solista) / YG Entertainment (grupo)',
    fashionHouses: ['Saint Laurent (Primera Embajadora Global de la casa)', 'Tiffany & Co. (Embajadora Global)', 'Rimowa & Puma'],
    signatureQuote: '“La música siempre ha sido mi diario personal; cuando canto con honestidad, el mundo entero escucha.”',
    portrait: 'https://i.ytimg.com/vi/ekr2nIex040/maxresdefault.jpg',
    bannerImage: 'https://i.ytimg.com/vi/CKZvWhCqx1s/maxresdefault.jpg',
    bio:
      'Poseedora de una de las voces más inconfundibles y expresivas del pop mundial, ROSÉ fusiona la sensibilidad de cantautora indie con el poder escénico de estadio. Su álbum solista "rosie" (2024) y el fenómeno global "APT." junto a Bruno Mars marcaron un hito sin precedentes para una artista coreana en las listas internacionales.',
    groupRoleDetails:
      'Como vocalista principal, su timbre cristalino y emotivo define los puentes y estribillos más memorables de BLACKPINK. Su fluidez corporal en coreografías y su capacidad para interpretar versiones acústicas en vivo la destacan en cada gira.',
    soloMusic: [
      { title: '-R- (Single Album)', year: '2021', details: 'Incluye "On The Ground" (#1 en Billboard Global 200) y "Gone", demostrando su faceta de compositora.' },
      { title: 'rosie (Álbum de Estudio)', year: '2024', details: 'Publicado el 6 de diciembre de 2024 vía THEBLACKLABEL / Atlantic Records. Incluye el megaéxito global "APT." (con Bruno Mars), "number one girl" y "toxic till the end".' }
    ],
    actingProjects: [
      { title: 'Bandas sonoras y proyectos audiovisuales', year: '2024–2025', role: 'Participación en proyectos musicales de cine internacional y sesiones acústicas en directo (BBC Live Lounge, NPR/First Take).' }
    ],
    specialProjects: [
      'Instrumentos y habilidades musicales: toca guitarra acústica, guitarra eléctrica y piano desde su infancia; coescribió íntegramente las letras de "rosie".',
      'Primera embajadora global de Saint Laurent bajo la dirección creativa de Anthony Vaccarello y rostro mundial de Tiffany & Co. (colecciones HardWear y Lock).',
      '"APT." con Bruno Mars rompió múltiples récords de velocidad en YouTube y Spotify, dominando los charts globales durante meses.',
      'Fue la primera solista coreana en asistir a la Met Gala (2021) invitada por Saint Laurent.'
    ],
    featuredSongIds: ['apt', 'on-the-ground', 'number-one-girl'],
    gallery: [
      { title: 'ROSÉ & Bruno Mars — "APT." Fenómeno Mundial', url: 'https://i.ytimg.com/vi/ekr2nIex040/maxresdefault.jpg', tag: 'Álbum rosie 2024' },
      { title: 'ROSÉ — "On The Ground" Editorial', url: 'https://i.ytimg.com/vi/CKZvWhCqx1s/maxresdefault.jpg', tag: 'Single Album -R-' },
      { title: 'ROSÉ — Era Lovesick Girls', url: 'https://i.ytimg.com/vi/dyRsYk0LyA8/maxresdefault.jpg', tag: 'BLACKPINK' }
    ],
    curiosities: [
      'Audicionó para YG en Australia en 2012 a sugerencia de su padre, obteniendo el primer lugar entre aproximadamente 700 candidatos.',
      'Es zurda y aprendió a tocar el piano y la guitarra mientras crecía cantando en el coro de su comunidad en Melbourne.',
      'Adoptó a su famoso perro Hank en diciembre de 2020; Hank cuenta con millones de seguidores en redes sociales.',
      'Su nombre artístico ROSÉ deriva de su nombre inglés Roseanne, y su álbum "rosie" refleja el apodo con el que la llaman sus amigos cercanos y familia.',
      'Es amante de la gastronomía (especialmente el kimchi stew y el mango) y fue la última integrante en ser presentada en 2016.'
    ]
  },
  {
    id: 'lisa',
    stageName: 'LISA',
    fullName: 'Lalisa Manobal (ลลิษา มโนบาล)',
    birthDate: '27 de marzo de 1997',
    birthPlace: 'Provincia de Buriram, Tailandia (criada en Bangkok)',
    nationality: 'Tailandesa',
    position: 'Bailarina principal (Main Dancer), Rapera guía (Lead Rapper), Subvocalista & Maknae',
    agency: 'LLOUD / RCA Records (solista) / YG Entertainment (grupo)',
    fashionHouses: ['Louis Vuitton (Embajadora de la Casa desde 2024)', 'Bvlgari (Embajadora Global)', 'Celine (ex embajadora global histórica)'],
    signatureQuote: '“Cuando subo al escenario quiero que cada movimiento cuente una historia inolvidable.”',
    portrait: 'https://i.ytimg.com/vi/hbcGx4MGUMg/maxresdefault.jpg',
    bannerImage: 'https://i.ytimg.com/vi/awkkyBH2zEo/maxresdefault.jpg',
    bio:
      'Considerada una de las bailarinas y performers más influyentes de su generación, LISA irradia precisión coreográfica, carisma arrollador y una presencia internacional única. Fundadora de LLOUD, su álbum debut "Alter Ego" (2025) y su debut actoral en la serie de HBO "The White Lotus" ampliaron su alcance cultural a todo el planeta.',
    groupRoleDetails:
      'Como bailarina principal y maknae (integrante menor), lidera los momentos de dance break más explosivos de BLACKPINK y aporta un estilo de rap rítmico y magnético. Su capacidad para memorizar coreografías complejas al instante es legendaria en la industria.',
    soloMusic: [
      { title: 'LALISA (Single Album)', year: '2021', details: 'Incluye "LALISA" y "MONEY". Ganó Best K-Pop en los MTV VMAs y MTV EMAs 2022; "MONEY" superó los 1,000 millones de streams en Spotify.' },
      { title: 'Alter Ego (Álbum de Estudio)', year: '2025', details: 'Lanzado el 28 de febrero de 2025 vía LLOUD / RCA Records con 15 pistas. Incluye "Rockstar", "New Woman" (ft. Rosalía), "Moonlit Floor", "Born Again" (ft. Doja Cat & RAYE) y colaboraciones con Future y Megan Thee Stallion.' }
    ],
    actingProjects: [
      { title: 'The White Lotus — Temporada 3 (HBO)', year: '2025', role: 'Mook — Debut oficial como actriz en la aclamada serie internacional filmada en Tailandia.' },
      { title: 'Youth With You (Temporadas 2 y 3)', year: '2020–2021', role: 'Mentora de baile internacional, elogiada por su rigor técnico y calidez pedagógica.' }
    ],
    specialProjects: [
      'Fundadora de su compañía de gestión artística LLOUD (febrero de 2024) en alianza discográfica con RCA Records.',
      'Canal "Lilifilm Official", donde ha publicado icónicas piezas de danza contemporánea y urbana que acumulan cientos de millones de vistas.',
      'Primera artista K-pop en actuar en los Premios Óscar (2025) y ganadora múltiple en los MTV Video Music Awards.',
      'Colaboraciones con DJ Snake, Ozuna & Megan Thee Stallion ("SG"), Taeyang ("Shoong!"), Rosalía ("New Woman") y Doja Cat & RAYE ("Born Again").'
    ],
    featuredSongIds: ['rockstar', 'lalisa', 'money'],
    gallery: [
      { title: 'LISA — "Rockstar" (Era Alter Ego)', url: 'https://i.ytimg.com/vi/hbcGx4MGUMg/maxresdefault.jpg', tag: 'Álbum Alter Ego' },
      { title: 'LISA — "LALISA" Identidad Tailandesa', url: 'https://i.ytimg.com/vi/awkkyBH2zEo/maxresdefault.jpg', tag: 'Debut Solista 2021' },
      { title: 'LISA — "MONEY" Performance Video', url: 'https://i.ytimg.com/vi/dNCWe_6HAM8/maxresdefault.jpg', tag: 'Récord Spotify' }
    ],
    curiosities: [
      'Es políglota: habla con fluidez tailandés, coreano, inglés y tiene conocimientos avanzados de japonés y mandarín básico.',
      'Antes de mudarse a Corea del Sur con 14 años, formó parte del equipo de baile infantil We Zaa Cool en Tailandia.',
      'Posee múltiples récords Guinness, entre ellos ser la artista de K-pop más seguida en Instagram.',
      'Es famosa por su "familia L" de mascotas: los gatos Leo, Luca, Lily, Louis, Lego y su perro dóberman Love.',
      'Su padrastro es el chef suizo Marco Brüschweiler, reconocido internacionalmente por la cocina tailandesa.'
    ]
  }
];

/* ---------- 13. CURIOSIDADES, SIGNIFICADOS, LIGHTSTICK Y QUIZ BLINK ---------- */
window.BP_DATA.blinkZone = {
  blackpinkMeaning: {
    title: 'Significado de BLACKPINK',
    subtitle: 'Más allá de la apariencia',
    text:
      'El nombre BLACKPINK contradice la percepción convencional del color rosa. Mientras el rosa suele asociarse únicamente con la belleza y la delicadeza, combinarlo con el negro transmite un mensaje poderoso: “lo bonito no lo es todo”. Representa a un equipo que posee tanto atractivo visual como talento musical, actitud y fuerza artística.'
  },
  blinkMeaning: {
    title: 'Significado de BLINK',
    subtitle: 'El principio y el final juntos',
    text:
      'Anunciado oficialmente el 14 de enero de 2017, BLINK nace de combinar las primeras letras de BLack y las últimas de pINK. En inglés significa “parpadeo” o “destello”, simbolizando cómo BLACKPINK y sus seguidores comienzan y terminan cada etapa juntos, iluminándose mutuamente en cada escenario.'
  },
  lightstick: {
    name: 'BI-Ping-Bong (Official Lightstick)',
    image: 'assets/images/lightstick.jpg',
    story:
      'Diseñado directamente con ideas de las cuatro integrantes en 2018, el lightstick oficial tiene forma de un martillo negro con dos corazones rosa translúcidos. Las integrantes buscaban un diseño divertido pero icónico que representara tanto el lado "Black" (firmeza y actitud) como el lado "Pink" (ternura y energía). Incluso emite un ligero sonido de juguete al golpearse suavemente, ¡aunque en conciertos se sincroniza vía Bluetooth para crear el famoso "Océano Rosa"!',
    versions: [
      { ver: 'Versión 1 (2018)', desc: 'Debutó previo al primer miniálbum SQUARE UP. Incluye modo luz fija, parpadeo y reacción al ritmo de los graves en conciertos.' },
      { ver: 'Versión 2 — Limited & Standard (2020)', desc: 'Lanzada en la era THE ALBUM con conectividad Bluetooth oficial vía app, mayor luminosidad LED, base de exhibición y respuesta sincronizada a videos musicales.' },
      { ver: 'Edición Especial de Gira (2022–2026)', desc: 'Compatibilidad con mapas de asientos en estadios del Born Pink World Tour y DEADLINE World Tour para crear coreografías de luz masivas.' }
    ]
  },
  groupFunFacts: [
    'BLACKPINK no tiene una líder oficial designada: las cuatro integrantes deciden en consenso apoyándose en las fortalezas de cada una.',
    'La frase insignia “BLACKPINK in your area” fue concebida en estudio con Teddy Park y se convirtió en una de las firmas sonoras más reconocidas del pop del siglo XXI.',
    'Las cuatro integrantes han sido embajadoras globales simultáneas de las cuatro mayores casas de lujo del mundo: Dior, Chanel, Saint Laurent y Louis Vuitton/Celine.',
    'En 2023 fueron invitadas de honor al Banquete de Estado en el Palacio de Buckingham antes de ser condecoradas por el Rey Carlos III.',
    'Su canal oficial de YouTube superó los 95 millones de suscriptores, consolidándolas como el acto musical con más suscriptores de la plataforma.'
  ],
  iconicMoments: [
    { year: '2019', title: '“Coachella, are you ready for tonight?!”', desc: 'La energía eléctrica del debut en el Sahara Tent con banda en vivo que conquistó a millones vía streaming global.' },
    { year: '2020', title: 'La escena de los trajes hanbok modernos en "How You Like That"', desc: 'Reinterpretaciones vanguardistas del hanbok tradicional coreano que inspiraron tendencias globales de moda.' },
    { year: '2023', title: 'Escenario principal de Coachella con arquitectura hanok', desc: 'Una escenografía monumental inspirada en palacios tradicionales coreanos encabezando el festival más influyente del mundo.' },
    { year: '2025', title: 'Reencuentro en el Estadio de Goyang con "JUMP"', desc: 'Tras el histórico año solista de las cuatro integrantes, el regreso conjunto desató un océano rosa inolvidable.' }
  ],
  quiz: [
    {
      question: '¿En qué fecha exacta debutó oficialmente BLACKPINK con SQUARE ONE?',
      options: ['8 de agosto de 2016', '29 de junio de 2016', '1 de noviembre de 2016', '14 de enero de 2017'],
      answer: 0,
      explanation: 'BLACKPINK debutó el 8 de agosto de 2016 con el doble sencillo "WHISTLE" y "BOOMBAYAH".'
    },
    {
      question: '¿Qué pieza de música clásica es sampleada en "Shut Down" (2022)?',
      options: ['La Campanella de Niccolò Paganini', 'Para Elisa de Beethoven', 'Las Cuatro Estaciones de Vivaldi', 'Nocturno Op. 9 de Chopin'],
      answer: 0,
      explanation: '"Shut Down" fusiona el famoso motivo de violín de "La Campanella" de Paganini con una base de hip-hop moderno.'
    },
    {
      question: '¿Cuál de estas combinaciones de sello solista e integrante es correcta?',
      options: [
        'Jisoo — BLISSOO | Jennie — ODD ATELIER | Lisa — LLOUD',
        'Jisoo — LLOUD | Jennie — BLISSOO | Lisa — ODD ATELIER',
        'Rosé — LLOUD | Jisoo — ODD ATELIER | Jennie — BLISSOO',
        'Lisa — BLISSOO | Rosé — ODD ATELIER | Jisoo — LLOUD'
      ],
      answer: 0,
      explanation: 'Jisoo fundó BLISSOO, Jennie fundó ODD ATELIER (OA), Lisa fundó LLOUD y Rosé firmó con THEBLACKLABEL / Atlantic Records.'
    },
    {
      question: '¿Qué condecoración recibieron las cuatro integrantes en el Palacio de Buckingham en noviembre de 2023?',
      options: [
        'Miembros Honorarios de la Orden del Imperio Británico (MBE)',
        'Medalla de Oro del Parlamento Británico',
        'Orden de las Artes y las Letras',
        'Premio Británico de Música Clásica'
      ],
      answer: 0,
      explanation: 'El Rey Carlos III otorgó a Jisoo, Jennie, Rosé y Lisa el título honorífico MBE por su labor como defensoras climáticas de la COP26 y los ODS.'
    },
    {
      question: '¿Cómo se llama el tercer miniálbum grupal lanzado por BLACKPINK en febrero de 2026?',
      options: ['DEADLINE', 'BORN PINK', 'SQUARE UP', 'THE SHOW'],
      answer: 0,
      explanation: 'DEADLINE fue publicado el 27 de febrero de 2026, liderado por el sencillo "GO" e incluyendo "JUMP".'
    }
  ]
};
