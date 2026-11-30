/**
 * AKIRA TORIYAMA (1955 – 2024) — TRIBUTE PAGE
 * - Barre de progression de lecture & animations au scroll (IntersectionObserver)
 * - Mode Sombre / Clair + Bilingue FR / EN (localStorage)
 * - Filtres de timeline & Mur de remerciements persistant (localStorage)
 * - Lecteur OST Goku SSJ4 (Sad Version) : lit assets/goku-ssj4-sad.mp3 si présent,
 *   avec repli automatique sur un arrangement piano mélancolique en Web Audio API.
 */

class ToriyamaTributeApp {
    constructor() {
        this.readingProgress = document.getElementById('readingProgress');
        this.themeToggleBtn = document.getElementById('themeToggleBtn');
        this.langButtons = document.querySelectorAll('.lang-btn');

        // Timeline & Remerciements
        this.filterButtons = document.querySelectorAll('.filter-btn');
        this.timelineCards = document.querySelectorAll('.timeline-card');
        this.tributeCandleBtn = document.getElementById('tributeCandleBtn');
        this.tributeCounter = document.getElementById('tributeCounter');
        this.tributeForm = document.getElementById('tributeForm');
        this.tributesWall = document.getElementById('tributesWall');

        // Lecteur Audio OST
        this.ostPlayer = document.getElementById('ostPlayer');
        this.ostPlayBtn = document.getElementById('ostPlayBtn');
        this.ostMuteBtn = document.getElementById('ostMuteBtn');
        this.headerAudioBtn = document.getElementById('headerAudioBtn');
        this.heroPlayOstBtn = document.getElementById('heroPlayOstBtn');
        this.ostStatus = document.getElementById('ostStatus');

        // État persistant
        this.currentTheme = localStorage.getItem('oibsip_tribute_theme') || 'dark';
        this.currentLang = localStorage.getItem('oibsip_tribute_lang') || 'fr';
        this.candleCount = parseInt(localStorage.getItem('oibsip_tribute_candles') || '1984', 10);
        this.userTributes = JSON.parse(localStorage.getItem('oibsip_tribute_messages') || '[]');

        // État Audio
        this.isPlaying = false;
        this.isMuted = false;
        this.audioFile = new Audio('assets/goku-ssj4-sad.mp3');
        this.audioFile.loop = true;
        this.useMp3File = false;
        this.audioCtx = null;
        this.synthTimer = null;
        this.noteIndex = 0;

        this.init();
    }

    init() {
        this.setupTheme();
        this.setupLanguage();
        this.setupScrollEffects();
        this.setupWorkModal();
        this.setupTimelineFilters();
        this.setupTributes();
        this.setupAudioPlayer();
    }

    /* ==========================================================================
       THÈME SOMBRE / CLAIR
       ========================================================================== */
    setupTheme() {
        this.applyTheme(this.currentTheme);
        this.themeToggleBtn.addEventListener('click', () => {
            const next = this.currentTheme === 'dark' ? 'light' : 'dark';
            this.applyTheme(next);
        });
    }

    applyTheme(theme) {
        this.currentTheme = theme === 'light' ? 'light' : 'dark';
        document.documentElement.dataset.theme = this.currentTheme;
        localStorage.setItem('oibsip_tribute_theme', this.currentTheme);

        const sun = this.themeToggleBtn.querySelector('.icon-sun');
        const moon = this.themeToggleBtn.querySelector('.icon-moon');
        if (this.currentTheme === 'light') {
            sun.classList.add('hidden');
            moon.classList.remove('hidden');
        } else {
            sun.classList.remove('hidden');
            moon.classList.add('hidden');
        }
    }

    /* ==========================================================================
       TRADUCTION FR / EN
       ========================================================================== */
    setupLanguage() {
        this.applyLanguage(this.currentLang);
        this.langButtons.forEach(btn => {
            btn.addEventListener('click', () => this.applyLanguage(btn.dataset.lang));
        });
    }

    applyLanguage(lang) {
        const dict = {
            fr: {
                page_title: 'Akira Toriyama (1955 – 2024) — Hommage',
                nav_bio: 'Biographie',
                nav_impact: 'Animation',
                nav_works: 'Œuvres',
                nav_timeline: 'Parcours',
                nav_tributes: 'Remerciements',
                hero_dates: '5 AVRIL 1955 — 1 MARS 2024',
                hero_place: 'KIYOSU, AICHI',
                hero_subtitle: 'L\'architecte de nos enfances, le maître du mouvement.',
                hero_lead: 'Créateur de Dragon Ball et de Dr. Slump, il a transformé le manga et l\'animation japonaise par la clarté de son trait, son humour et sa mise en scène cinématographique.',
                hero_cta_ost: 'Écouter l\'hommage (SSJ4 Sad OST)',
                hero_cta_tribute: 'Laisser un mot',
                hero_caption: 'Hommage au fondateur de Bird Studio',
                fact_years: 'Années de carrière',
                fact_copies: 'Tomes de Dragon Ball vendus',
                fact_db: 'Début de Dragon Ball',
                fact_angouleme: 'Prix spécial d\'Angoulême',
                bio_title: 'Du dessin publicitaire à l\'immortalité',
                studio_caption: 'À la table à dessin : plume G-pen, encre de Chine et nuits blanches.',
                bio_p1: 'Né le 5 avril 1955 à Nagoya, Akira Toriyama débute dans une agence de publicité avant de démissionner à 23 ans par lassitude des horaires stricts. C\'est pour payer ses cigarettes et son café qu\'il envoie ses premières planches au magazine Weekly Shōnen Jump.',
                bio_p2: 'Sous l\'impulsion de son éditeur Kazuhiko Torishima, il affine son trait et explose en 1980 avec Dr. Slump. Quatre ans plus tard, il lance Dragon Ball — une série qui allait devenir le phénomène culturel le plus influent de l\'histoire du manga.',
                bio_p3: 'Loin du tumulte tokyoïte, il fonde Bird Studio dans sa région natale d\'Aichi. Passionné de maquettes, de motos et de cinéma d\'action, il insuffle à chaque planche une énergie brute, une économie de trait prodigieuse et une tendresse constante pour ses personnages.',
                bio_p4: 'Au fil des décennies suivantes, il continue de superviser de nouveaux films, de signer le design de jeux cultes et d\'imaginer Dragon Ball Daima. Lors de sa disparition le 1er mars 2024, des auteurs majeurs comme Eiichiro Oda et Masashi Kishimoto saluent unanimement celui qui leur a ouvert la voie.',
                craft_1: 'Plume G-Pen & Encre Sumi',
                craft_2: 'Bird Studio · Kiyosu',
                craft_3: 'Design Mécanique',
                craft_4: 'Découpage Cinématographique',
                bio_quote: '« Je dessine simplement ce que je trouve amusant. Si cela peut faire sourire ne serait-ce qu\'une personne, alors j\'ai réussi. »',
                impact_title: 'Ce qu\'il a apporté à l\'animation japonaise',
                impact_lead: 'Son découpage de manga ressemblait déjà à un storyboard d\'animation. La Toei et toute une génération de réalisateurs ont bâti le langage moderne de l\'anime sur ses planches.',
                impact_badge: 'HÉRITAGE VISUEL',
                impact_banner_title: 'De la case papier à l\'écran géant',
                impact_banner_desc: 'Peu d\'auteurs ont su transposer avec autant de naturel la tension d\'une double page vers le grand écran. De Dragon Ball Z à Battle of Gods puis Dragon Ball Super: Broly, son sens du rythme, des angles impossibles et de la chorégraphie martiale continue de guider les plus grands animateurs japonais.',
                imp1_title: 'La lisibilité absolue dans l\'action',
                imp1_desc: 'Toriyama maîtrisait les lignes de force et le placement de caméra comme un réalisateur. Même à pleine vitesse, l\'œil comprend instantanément chaque coup, chaque esquive et chaque trajectoire.',
                imp2_title: 'Les codes du combat animé',
                imp2_desc: 'Auras d\'énergie, ondes de choc, silences avant l\'impact et transformations : Dragon Ball Z a posé la grammaire visuelle reprise pendant quarante ans par tous les studios d\'animation.',
                imp3_title: 'Des silhouettes reconnaissables entre mille',
                imp3_desc: 'Un héros en kimono orange, des véhicules ronds ultra-détaillés, des monstres expressifs : son sens du character design a rendu ses personnages immédiatement lisibles à l\'écran.',
                imp4_title: 'L\'ouverture de l\'anime au monde entier',
                imp4_desc: 'Dans les années 90, Dragon Ball et Dragon Ball GT ont fait entrer l\'animation japonaise dans les foyers du monde entier, inspirant directement les créateurs de One Piece, Naruto et Bleach.',
                works_title: 'Ses créations emblématiques',
                works_hint: 'Cliquez sur n\'importe quelle œuvre pour ouvrir sa fiche détaillée, son histoire et son impact culturel.',
                work_more: 'Voir les détails →',
                modal_impact_label: 'Impact & Anecdote',
                work_type_manga: 'Manga & Anime',
                work_type_game: 'Jeu vidéo',
                work_type_anime: 'Anime',
                w1_desc: 'De la quête naïve des Dragon Balls aux combats cosmiques et aux transformations mythiques (du Super Saiyan au SSJ4 de GT), l\'œuvre qui a défini le shōnen moderne.',
                w2_desc: 'Une comédie culte portée par Arale Norimaki et le village Pingouin, où Toriyama libère son humour absurde et sa passion pour les inventions mécaniques.',
                w3_desc: 'Pendant près de quarante ans, il dessine les héros et monstres de la saga RPG nationale du Japon, dont le célèbre Slime bleu.',
                w4_desc: 'Chef-d\'œuvre de Squaresoft dont il signe le character design et les illustrations clés aux côtés de Hironobu Sakaguchi et Yuji Horii.',
                w5_desc: 'Une fable courte pleine d\'esprit et de chars blindés dessinés à la main, adaptée en film et en série animée peu avant sa disparition.',
                w6_desc: 'Son ultime cadeau aux fans : une histoire originale revenant à l\'esprit d\'aventure et de découverte de ses débuts.',
                tl_title: 'Repères chronologiques',
                tl_hint: 'Cliquez sur une étape pour lire le récit complet et son contexte historique.',
                filter_all: 'Tout',
                filter_manga: 'Manga',
                filter_games: 'Animation & Jeux',
                filter_honors: 'Distinctions',
                tl1_title: 'Débuts avec Wonder Island',
                tl1_desc: 'Première publication dans le Weekly Shōnen Jump après avoir quitté son emploi de graphiste.',
                tl2_title: 'Triomphe de Dr. Slump',
                tl2_desc: 'Succès immédiat de la série humoristique, récompensée par le Prix Shōgakukan en 1981.',
                tl3_title: 'Lancement de Dragon Ball',
                tl3_desc: 'Son Goku entame la quête des sept boules de cristal. L\'adaptation animée suit dès 1986.',
                tl4_title: 'Dragon Quest & Dragon Ball Z',
                tl4_desc: 'Il crée l\'identité visuelle de Dragon Quest tout en voyant son manga devenir un pilier de l\'animation mondiale.',
                tl5_title: 'Dragon Ball GT & Super Saiyan 4',
                tl5_desc: 'Bien qu\'il n\'ait pas écrit GT, il en dessine le logo et les designs initiaux, donnant naissance à l\'iconique SSJ4.',
                tl6_title: 'Prix spécial d\'Angoulême & Arts et Lettres',
                tl6_desc: 'Honoré au 40e Festival d\'Angoulême (2013), puis nommé Chevalier des Arts et des Lettres en France (2019).',
                tl7_title: '1er mars 2024 — Adieu au maître',
                tl7_desc: 'Le monde entier rend hommage à celui qui a appris à des millions d\'enfants à rêver plus grand.',
                trib_title: 'Messages de remerciements',
                tribute_btn: 'Allumer une bougie',
                msg_1: '« Merci d\'avoir rendu nos retours d\'école inoubliables. Chaque mercredi devant la télé, c\'était la fête grâce à Goku. »',
                msg_2: '« Vous avez prouvé qu\'avec du cœur, de l\'humour et une plume, on pouvait unir des enfants de tous les pays. »',
                msg_3: '« Le premier dessin que j\'ai essayé de recopier dans mon cahier de brouillon était un Super Saiyan. Merci pour la vocation. »',
                form_title: 'Écrire votre message',
                form_name_label: 'Votre nom ou pseudo',
                form_msg_label: 'Votre remerciement',
                form_submit: 'Publier l\'hommage',
                ost_paused: 'En pause · Cliquer pour écouter',
                ost_playing: 'Lecture en cours · Hommage',
                ost_muted: 'Son coupé',
                footer_desc: 'Page d\'hommage réalisée dans le cadre du programme Oasis Infobyte (OIBSIP — Développement Web, Niveau 2 · Tâche 2).',
                footer_nav: 'Chapitres',
                footer_proj: 'Projet',
                footer_repo: 'Dépôt GitHub (OIBSIP)',
                footer_profile: 'Profil @Moonligh226',
                footer_program: 'Programme Oasis Infobyte'
            },
            en: {
                page_title: 'Akira Toriyama (1955 – 2024) — Tribute',
                nav_bio: 'Biography',
                nav_impact: 'Animation',
                nav_works: 'Works',
                nav_timeline: 'Timeline',
                nav_tributes: 'Tributes',
                hero_dates: 'APRIL 5, 1955 — MARCH 1, 2024',
                hero_place: 'KIYOSU, AICHI',
                hero_subtitle: 'The architect of our childhoods, the master of motion.',
                hero_lead: 'Creator of Dragon Ball and Dr. Slump, he reshaped manga and Japanese animation with crystal-clear linework, humor, and cinematic framing.',
                hero_cta_ost: 'Play Tribute (SSJ4 Sad OST)',
                hero_cta_tribute: 'Leave a message',
                hero_caption: 'Tribute to the founder of Bird Studio',
                fact_years: 'Years creating',
                fact_copies: 'Dragon Ball copies sold',
                fact_db: 'Dragon Ball debut',
                fact_angouleme: 'Angoulême Special Award',
                bio_title: 'From advertising design to immortality',
                studio_caption: 'At the drawing desk: G-pen nib, sumi ink, and late nights.',
                bio_p1: 'Born on April 5, 1955 in Nagoya, Akira Toriyama started out at an advertising agency before quitting at 23 out of boredom with strict office hours. He sent his first pages to Weekly Shōnen Jump just to pay for coffee and cigarettes.',
                bio_p2: 'Guided by editor Kazuhiko Torishima, he sharpened his craft and broke through in 1980 with Dr. Slump. Four years later he launched Dragon Ball — a series that became the most influential cultural phenomenon in manga history.',
                bio_p3: 'Far from Tokyo’s rush, he founded Bird Studio in his native Aichi prefecture. A lifelong fan of model kits, motorcycles, and action cinema, he infused every page with raw energy, effortless line economy, and deep affection for his characters.',
                bio_p4: 'Across the decades that followed, he continued supervising feature films, designing iconic RPG casts, and crafting Dragon Ball Daima. When he passed away on March 1, 2024, fellow masters like Eiichiro Oda and Masashi Kishimoto paid heartfelt tribute to the pioneer who lit their path.',
                craft_1: 'G-Pen Nib & Sumi Ink',
                craft_2: 'Bird Studio · Kiyosu',
                craft_3: 'Mechanical Design',
                craft_4: 'Cinematic Paneling',
                bio_quote: '“I simply draw what I find fun. If it makes even one person smile, then I have succeeded.”',
                impact_title: 'What he gave to Japanese animation',
                impact_lead: 'His manga paneling already read like an animation storyboard. Toei and an entire generation of directors built modern anime visual language on his pages.',
                impact_badge: 'VISUAL LEGACY',
                impact_banner_title: 'From printed panels to the silver screen',
                impact_banner_desc: 'Few creators have translated the tension of a manga spread to cinema so naturally. From Dragon Ball Z to Battle of Gods and Dragon Ball Super: Broly, his sense of pacing, dynamic camera angles, and martial choreography still guides Japan’s finest animators.',
                imp1_title: 'Unmatched clarity in action',
                imp1_desc: 'Toriyama controlled lines of force and camera placement like a film director. Even at full speed, the viewer reads every punch, dodge, and trajectory effortlessly.',
                imp2_title: 'The visual grammar of anime battles',
                imp2_desc: 'Energy auras, shockwaves, quiet beats before impact, and transformations: Dragon Ball Z established the visual language echoed by anime studios for forty years.',
                imp3_title: 'Unmistakable silhouettes',
                imp3_desc: 'A hero in an orange gi, chunky round vehicles, expressive creatures: his character design genius made every figure instantly recognizable on screen.',
                imp4_title: 'Bringing anime to the world',
                imp4_desc: 'Throughout the 1990s, Dragon Ball and Dragon Ball GT carried Japanese animation into homes worldwide, directly inspiring the creators of One Piece, Naruto, and Bleach.',
                works_title: 'Landmark works',
                works_hint: 'Click any work card to open its detailed profile, story overview, and cultural legacy.',
                work_more: 'View details →',
                modal_impact_label: 'Legacy & Trivia',
                work_type_manga: 'Manga & Anime',
                work_type_game: 'Video Game',
                work_type_anime: 'Anime',
                w1_desc: 'From a lighthearted hunt for the Dragon Balls to cosmic battles and iconic forms (from Super Saiyan to GT’s SSJ4), the series that defined modern shōnen.',
                w2_desc: 'A beloved comedy starring Arale Norimaki and Penguin Village, showcasing Toriyama’s surreal humor and love for mechanical inventions.',
                w3_desc: 'For nearly forty years, he designed the heroes and monsters of Japan’s flagship RPG saga, including the iconic blue Slime.',
                w4_desc: 'Squaresoft’s timeless RPG masterpiece, featuring his character designs and key art alongside Hironobu Sakaguchi and Yuji Horii.',
                w5_desc: 'A witty short tale filled with hand-drawn tanks, adapted into an animated film and series shortly before his passing.',
                w6_desc: 'His final gift to fans: an original story returning to the spirit of adventure and wonder of his earliest days.',
                tl_title: 'Career milestones',
                tl_hint: 'Click any milestone to read the full story and historical context.',
                filter_all: 'All',
                filter_manga: 'Manga',
                filter_games: 'Animation & Games',
                filter_honors: 'Honors',
                tl1_title: 'Debut with Wonder Island',
                tl1_desc: 'First publication in Weekly Shōnen Jump after leaving his advertising job.',
                tl2_title: 'Breakthrough with Dr. Slump',
                tl2_desc: 'Instant hit comedy series, winning the Shogakukan Manga Award in 1981.',
                tl3_title: 'Launch of Dragon Ball',
                tl3_desc: 'Son Goku begins his quest for the seven Dragon Balls, followed by the anime in 1986.',
                tl4_title: 'Dragon Quest & Dragon Ball Z',
                tl4_desc: 'Shapes Dragon Quest’s visual identity while his manga becomes a global animation pillar.',
                tl5_title: 'Dragon Ball GT & Super Saiyan 4',
                tl5_desc: 'Though not written by him, he drew the GT logo and early character designs, paving the way for the iconic SSJ4.',
                tl6_title: 'Angoulême Special Award & Arts et Lettres',
                tl6_desc: 'Honored at the 40th Angoulême Festival (2013) and named Chevalier of Arts and Letters in France (2019).',
                tl7_title: 'March 1, 2024 — Farewell to the master',
                tl7_desc: 'Fans and creators worldwide pay tribute to the artist who taught millions of kids to dream bigger.',
                trib_title: 'Thank-you messages',
                tribute_btn: 'Light a candle',
                msg_1: '“Thank you for making our afternoons after school unforgettable. Every week in front of the TV felt magical because of Goku.”',
                msg_2: '“You proved that with heart, humor, and a pen, one artist could unite kids across every country.”',
                msg_3: '“The very first drawing I ever tried to copy in my notebook was a Super Saiyan. Thank you for the spark.”',
                form_title: 'Write your message',
                form_name_label: 'Your name or handle',
                form_msg_label: 'Your thank-you note',
                form_submit: 'Post tribute',
                ost_paused: 'Paused · Click to listen',
                ost_playing: 'Playing · Tribute audio',
                ost_muted: 'Muted',
                footer_desc: 'Tribute page created for the Oasis Infobyte Internship Program (OIBSIP — Web Development, Level 2 · Task 2).',
                footer_nav: 'Chapters',
                footer_proj: 'Project',
                footer_repo: 'GitHub Repository (OIBSIP)',
                footer_profile: '@Moonligh226 Profile',
                footer_program: 'Oasis Infobyte Program'
            }
        };

        this.currentLang = lang === 'en' ? 'en' : 'fr';
        this.translations = dict;
        const active = dict[this.currentLang];

        document.documentElement.lang = this.currentLang;
        document.title = active.page_title;
        localStorage.setItem('oibsip_tribute_lang', this.currentLang);

        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.dataset.i18n;
            if (active[key] !== undefined) {
                el.textContent = active[key];
            }
        });

        this.langButtons.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.lang === this.currentLang);
        });

        this.updateOstStatusLabel();
    }

    /* ==========================================================================
       SCROLL PROGRESS & REVEAL ANIMATIONS
       ========================================================================== */
    setupScrollEffects() {
        window.addEventListener('scroll', () => {
            const scrollTop = window.scrollY;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
            this.readingProgress.style.width = `${Math.min(100, Math.max(0, pct))}%`;
        }, { passive: true });

        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const reveals = document.querySelectorAll('.reveal');

        if (reducedMotion) {
            reveals.forEach(el => el.classList.add('visible'));
            return;
        }

        // GSAP + ScrollTrigger pour le Hero parallax & animations fluides
        if (window.gsap && window.ScrollTrigger) {
            window.gsap.registerPlugin(window.ScrollTrigger);

            // Entrée du Hero (sur le wrapper pour éviter tout conflit avec ScrollTrigger)
            window.gsap.from('.hero-copy > *', {
                y: 22,
                opacity: 0,
                duration: 0.7,
                stagger: 0.08,
                ease: 'power3.out',
                clearProps: 'transform'
            });

            window.gsap.from('#heroPortraitWrap', {
                scale: 0.96,
                opacity: 0,
                duration: 0.85,
                ease: 'power3.out',
                clearProps: 'transform'
            });

            // Au défilement : parallaxe douce réversible (revient toujours à 100% en haut)
            window.gsap.fromTo('#heroPortraitPanel',
                { y: 0, scale: 1, opacity: 1 },
                {
                    y: -48,
                    scale: 0.95,
                    opacity: 0.48,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: '.hero-section',
                        start: 'top top',
                        end: 'bottom top',
                        scrub: 0.6,
                        invalidateOnRefresh: true
                    }
                }
            );

            window.gsap.fromTo('#heroPortraitImg',
                { scale: 1 },
                {
                    scale: 1.08,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: '.hero-section',
                        start: 'top top',
                        end: 'bottom top',
                        scrub: 0.6
                    }
                }
            );

            // Parallaxe subtile des halos d'encre en arrière-plan
            window.gsap.to('.glow-1', {
                y: 120,
                ease: 'none',
                scrollTrigger: { trigger: 'body', start: 'top top', end: 'bottom bottom', scrub: 1 }
            });

            // Révélation fluide des sections et cartes
            reveals.forEach(el => el.classList.add('visible'));

            window.gsap.utils.toArray('.editorial-section').forEach(section => {
                const cards = section.querySelectorAll('.manga-panel');
                if (!cards.length) return;
                window.gsap.from(cards, {
                    y: 22,
                    opacity: 0,
                    duration: 0.55,
                    stagger: 0.08,
                    ease: 'power2.out',
                    clearProps: 'transform',
                    scrollTrigger: {
                        trigger: section,
                        start: 'top 84%',
                        toggleActions: 'play none none none'
                    }
                });
            });
            return;
        }

        // Fallback IntersectionObserver si GSAP n'est pas disponible
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });

        reveals.forEach(el => observer.observe(el));
    }

    /* ==========================================================================
       MODALE DÉTAILS DES ŒUVRES (CLIQUABLE)
       ========================================================================== */
    setupWorkModal() {
        this.workModal = document.getElementById('workModal');
        this.modalCloseBtn = document.getElementById('modalCloseBtn');
        if (!this.workModal) return;

        const worksData = {
            dragonball: {
                img: 'assets/work-dragonball.png',
                contain: false,
                title: 'Dragon Ball / Z / GT / Daima',
                year: '1984 – 1995 / 2024',
                fr: {
                    type: 'Manga & Anime',
                    role: 'Scénario, Dessin & Character Design',
                    synopsis: 'Publié de 1984 à 1995 dans Weekly Shōnen Jump sur 519 chapitres (42 tomes), Dragon Ball suit Son Goku de son enfance dans les montagnes jusqu\'aux tournois d\'arts martiaux et aux batailles intergalactiques. Adapté en séries cultes (Dragon Ball, Z, GT, Super, Daima), c\'est l\'un des piliers absolus de la culture pop mondiale.',
                    impact: 'Plus de 260 millions d\'exemplaires vendus. Toriyama a inventé la grammaire visuelle du combat shōnen moderne : transformations emblématiques, Kamehameha, et rythme fulgurant.'
                },
                en: {
                    type: 'Manga & Anime',
                    role: 'Story, Art & Character Design',
                    synopsis: 'Serialized from 1984 to 1995 in Weekly Shōnen Jump across 519 chapters (42 volumes), Dragon Ball follows Son Goku from his carefree mountain childhood to martial arts tournaments and cosmic battles. Adapted into beloved series (Dragon Ball, Z, GT, Super, Daima), it stands as a global pop-culture cornerstone.',
                    impact: 'Over 260 million copies sold worldwide. Toriyama forged the visual grammar of modern shōnen combat: iconic transformations, the Kamehameha, and kinetic paneling.'
                }
            },
            drslump: {
                img: 'assets/work-drslump.jpg',
                contain: false,
                title: 'Dr. Slump',
                year: '1980 – 1984',
                fr: {
                    type: 'Manga & Anime',
                    role: 'Créateur complet (Scénario & Dessin)',
                    synopsis: 'Avant Goku, il y avait Arale Norimaki, une petite fille androïde dotée d\'une force surhumaine créée par l\'inventeur Senbei Norimaki au village Pingouin. Pendant 18 tomes, Toriyama y déploie un humour burlesque irrésistible et un amour fou pour les machines loufoques.',
                    impact: 'Récompensé par le prestigieux Prix Shōgakukan en 1981, Dr. Slump a propulsé Akira Toriyama au rang de superstar nationale au Japon dès ses 25 ans.'
                },
                en: {
                    type: 'Manga & Anime',
                    role: 'Creator (Story & Art)',
                    synopsis: 'Before Goku came Arale Norimaki, a super-strong android girl built by eccentric inventor Senbei Norimaki in Penguin Village. Across 18 volumes, Toriyama unleashed infectious slapstick humor and his passion for whimsical mechanical gadgets.',
                    impact: 'Winner of the 1981 Shogakukan Manga Award, Dr. Slump made Akira Toriyama a household name across Japan at just 25 years old.'
                }
            },
            dragonquest: {
                img: 'assets/work-dragonquest.jpg',
                contain: false,
                title: 'Dragon Quest',
                year: '1986 – Présent',
                fr: {
                    type: 'Jeu vidéo RPG',
                    role: 'Character & Monster Designer',
                    synopsis: 'Aux côtés du créateur Yuji Horii et du compositeur Koichi Sugiyama, Toriyama forme le trio légendaire derrière Dragon Quest. Il donne vie à des centaines de monstres attachants et de héros chevaleresques pour tous les épisodes canoniques, du premier volet sur NES jusqu\'à Dragon Quest XI.',
                    impact: 'Le Slime bleu qu\'il a esquissé en 1986 est devenu l\'une des mascottes les plus reconnaissables de toute l\'histoire du jeu vidéo japonais.'
                },
                en: {
                    type: 'Video Game RPG',
                    role: 'Character & Monster Designer',
                    synopsis: 'Alongside creator Yuji Horii and composer Koichi Sugiyama, Toriyama formed the legendary trio behind Dragon Quest. He designed hundreds of charming monsters and heroic protagonists across the mainline saga, from the 1986 NES original to Dragon Quest XI.',
                    impact: 'The blue Slime he sketched in 1986 remains one of the most iconic mascots in Japanese video game history.'
                }
            },
            chronotrigger: {
                img: 'assets/work-chronotrigger.jpg',
                contain: false,
                title: 'Chrono Trigger',
                year: '1995',
                fr: {
                    type: 'Jeu vidéo RPG',
                    role: 'Character Designer & Illustrations clés',
                    synopsis: 'Fruit d\'une « Dream Team » réunissant Toriyama, Yuji Horii et Hironobu Sakaguchi (Final Fantasy), Chrono Trigger raconte une épopée à travers les époques, de la Préhistoire à un futur apocalyptique, portée par des héros inoubliables comme Crono, Marle, Lucca et Frog.',
                    impact: 'Considéré comme l\'un des plus grands jeux vidéo de tous les temps. Ses illustrations de boîtier et de campement autour du portail temporel sont entrées dans la légende.'
                },
                en: {
                    type: 'Video Game RPG',
                    role: 'Character Designer & Key Art',
                    synopsis: 'Created by a “Dream Team” uniting Toriyama, Yuji Horii, and Final Fantasy creator Hironobu Sakaguchi, Chrono Trigger weaves a timeless journey across eras—from Prehistory to a ruined future—led by Crono, Marle, Lucca, and Frog.',
                    impact: 'Widely hailed as one of the greatest video games ever made. Toriyama’s cover art and campfire illustrations remain legendary.'
                }
            },
            sandland: {
                img: 'assets/work-sandland.jpg',
                contain: false,
                title: 'Sand Land',
                year: '2000 / 2024',
                fr: {
                    type: 'Manga & Anime',
                    role: 'Créateur original',
                    synopsis: 'Dans un monde désertique où l\'eau est confisquée par un roi avide, le prince démon Beelzebub, le vieux shérif Rao et Thief partent à la recherche d\'une source légendaire à bord d\'un char d\'assaut de l\'armée royale.',
                    impact: 'Toriyama adorait tellement dessiner des chars et véhicules qu\'il a créé cette histoire courte sur mesure. Adaptée en film (2023), série (2024) et jeu vidéo juste avant son départ.'
                },
                en: {
                    type: 'Manga & Anime',
                    role: 'Original Creator',
                    synopsis: 'In a parched desert world where water is hoarded by a greedy king, Fiend Prince Beelzebub, old Sheriff Rao, and Thief set out to find a legendary spring aboard a stolen Royal Army tank.',
                    impact: 'Toriyama loved drawing tanks and mechanical details so much that he crafted this tight, joyful one-volume tale—later adapted into a 2023 film, 2024 series, and RPG.'
                }
            },
            daima: {
                img: 'assets/work-daima.png',
                contain: true,
                title: 'Dragon Ball Daima',
                year: '2024',
                fr: {
                    type: 'Série Anime',
                    role: 'Histoire originale & Character Designs',
                    synopsis: 'Impliqué personnellement dans le scénario, les mondes du Royaume des Démons et les designs des personnages rajeunis, Toriyama signe avec Daima un vibrant retour aux sources de l\'aventure, de la camaraderie et de l\'émerveillement.',
                    impact: 'Diffusée en octobre 2024 à titre posthume, la série est célébrée dans le monde entier comme son dernier grand message d\'amour aux fans de Dragon Ball.'
                },
                en: {
                    type: 'Anime Series',
                    role: 'Original Story & Character Designs',
                    synopsis: 'Deeply involved in the script, Demon Realm world-building, and designs, Toriyama crafted Dragon Ball Daima as a heartfelt return to pure adventure, humor, and sense of wonder.',
                    impact: 'Premiering posthumously in October 2024, the series is cherished worldwide as his final love letter to Dragon Ball fans.'
                }
            },
            m1978: {
                img: 'assets/tl-jump-1978.jpg',
                contain: false,
                title: 'Wonder Island — Weekly Shōnen Jump',
                year: '1978',
                fr: {
                    type: 'Repère · Manga',
                    role: 'Premiers pas professionnels chez Shūeisha',
                    synopsis: 'Après avoir quitté son poste de dessinateur publicitaire à 23 ans, Akira Toriyama participe à un concours amateur pour gagner un prix en espèces. S\'il ne remporte pas le concours, son éditeur Kazuhiko Torishima remarque immédiatement son trait unique et l\'encourage à persévérer jusqu\'à sa première publication, Wonder Island, en décembre 1978.',
                    impact: 'Toriyama racontait souvent que la flemme de se lever tôt pour le bureau et l\'envie de s\'acheter des cigarettes avaient déclenché sa carrière de mangaka.'
                },
                en: {
                    type: 'Milestone · Manga',
                    role: 'Professional Debut at Shueisha',
                    synopsis: 'After quitting his advertising job at 23, Akira Toriyama entered an amateur manga contest hoping for cash prize money. Though he didn\'t win, editor Kazuhiko Torishima spotted his unmistakable linework and pushed him forward until Wonder Island debuted in Weekly Shōnen Jump in December 1978.',
                    impact: 'Toriyama often joked that hating early morning commutes and needing cigarette money accidentally launched his career.'
                }
            },
            m1980: {
                img: 'assets/work-drslump.jpg',
                contain: false,
                title: 'Triomphe de Dr. Slump',
                year: '1980 – 1984',
                fr: {
                    type: 'Repère · Manga',
                    role: 'Première grande série culte',
                    synopsis: 'Lancée en janvier 1980, Dr. Slump met en scène Arale Norimaki, une jeune androïde espiègle et invincible. La série devient un phénomène national au Japon, propulsant son adaptation animée à plus de 36 % d\'audience télévisée en 1981.',
                    impact: 'Grâce aux revenus de Dr. Slump, Toriyama fonde officiellement Bird Studio et reçoit le 27e Prix Shōgakukan en 1981.'
                },
                en: {
                    type: 'Milestone · Manga',
                    role: 'First Megahit Series',
                    synopsis: 'Launching in January 1980, Dr. Slump starred Arale Norimaki, a cheerful yet super-strong android girl. The comedy became an overnight sensation across Japan, with its 1981 anime adaptation peaking above a 36% TV rating.',
                    impact: 'With Dr. Slump\'s success, Toriyama founded Bird Studio and won the 27th Shogakukan Manga Award in 1981.'
                }
            },
            m1984: {
                img: 'assets/work-dragonball.png',
                contain: false,
                title: 'Lancement de Dragon Ball',
                year: '1984',
                fr: {
                    type: 'Repère · Manga',
                    role: 'Naissance d\'un mythe mondial',
                    synopsis: 'Inspiré par Le Voyage en Occident et les films de Jackie Chan, Toriyama publie le chapitre 1 de Dragon Ball le 20 novembre 1984. Ce qui commence comme une aventure humoristique autour de Son Goku et Bulma évolue en une épopée d\'arts martiaux suivie sur toute la planète.',
                    impact: 'La série dure plus de dix ans (1984–1995) et redéfinit les standards du shōnen d\'action pour les générations futures.'
                },
                en: {
                    type: 'Milestone · Manga',
                    role: 'Birth of a Global Legend',
                    synopsis: 'Inspired by Journey to the West and Jackie Chan films, Toriyama published Chapter 1 of Dragon Ball on November 20, 1984. Starting as a whimsical adventure with Son Goku and Bulma, it grew into the world\'s most influential martial arts epic.',
                    impact: 'Running for over a decade (1984–1995), Dragon Ball set the blueprint for modern action shōnen.'
                }
            },
            m1986: {
                img: 'assets/tl-dq1-1986.jpg',
                contain: false,
                title: 'Dragon Quest & Dragon Ball Z',
                year: '1986 – 1989',
                fr: {
                    type: 'Repère · Jeux & Animation',
                    role: 'Pionnier du RPG & de l\'animation',
                    synopsis: 'En 1986, l\'adaptation animée de Dragon Ball démarre à la télévision tandis que sort Dragon Quest sur Famicom, dont Toriyama dessine tous les personnages et monstres. Trois ans plus tard, l\'anime entre dans l\'ère Dragon Ball Z, marquant l\'apogée de la popularité mondiale.',
                    impact: 'Son trait clair et expressif a permis à la fois au RPG japonais (JRPG) et à l\'anime d\'action de conquérir le grand public.'
                },
                en: {
                    type: 'Milestone · Games & Anime',
                    role: 'Pioneer of JRPG & Action Anime',
                    synopsis: 'In 1986, the Dragon Ball anime premiered alongside the original Dragon Quest on Famicom, featuring Toriyama\'s monsters and heroes. Three years later, Dragon Ball Z began airing, catapulting Japanese animation to global stardom.',
                    impact: 'His expressive, readable style helped both JRPGs and action anime win over mainstream audiences worldwide.'
                }
            },
            m1996: {
                img: 'assets/tl-gt-1996.png',
                contain: true,
                title: 'Dragon Ball GT & Super Saiyan 4',
                year: '1996',
                fr: {
                    type: 'Repère · Animation',
                    role: 'Logo, croquis initiaux & héritage visuel',
                    synopsis: 'Après la fin du manga en 1995, Toei Animation lance Dragon Ball GT. Toriyama conçoit le titre, le logo, les premiers designs de Goku, Pan et Trunks, et supervise l\'esprit d\'aventure spatiale qui mène ensuite à la transformation culte du Super Saiyan 4 et au thème mélancolique qui l\'accompagne.',
                    impact: 'Même en prenant du recul, ses croquis initiaux ont donné naissance à l\'une des formes les plus appréciées des fans.'
                },
                en: {
                    type: 'Milestone · Animation',
                    role: 'Logo, Early Designs & Visual Legacy',
                    synopsis: 'After the manga concluded in 1995, Toei Animation launched Dragon Ball GT. Toriyama designed the logo and early character concepts for Goku, Pan, and Trunks, setting the stage for the iconic Super Saiyan 4 transformation and its unforgettable melancholic score.',
                    impact: 'Even while stepping back, his early designs sparked one of the most beloved transformations in Dragon Ball history.'
                }
            },
            m2013: {
                img: 'assets/tl-angouleme-2013.jpg',
                contain: false,
                title: 'Angoulême & Arts et Lettres',
                year: '2013 / 2019',
                fr: {
                    type: 'Repère · Distinctions',
                    role: 'Reconnaissance culturelle internationale',
                    synopsis: 'En 2013, le 40e Festival International de la Bande Dessinée d\'Angoulême lui décerne son Prix spécial pour l\'ensemble de son œuvre. La même année, il revient au cinéma avec Dragon Ball Z : Battle of Gods. En 2019, la France le nomme Chevalier de l\'Ordre des Arts et des Lettres.',
                    impact: 'Ces distinctions consacrent l\'influence majeure du manga d\'Akira Toriyama sur la bande dessinée mondiale et la culture francophone.'
                },
                en: {
                    type: 'Milestone · Honors',
                    role: 'International Cultural Recognition',
                    synopsis: 'In 2013, the 40th Angoulême International Comics Festival awarded him its Special Prize for his lifetime achievements—the same year he returned to feature films with Battle of Gods. In 2019, France named him Chevalier of the Order of Arts and Letters.',
                    impact: 'These honors celebrated Toriyama\'s profound impact on global comics and French-speaking readers.'
                }
            },
            m2024: {
                img: 'assets/tl-dbz-bog.png',
                contain: false,
                title: '1er mars 2024 — Adieu au maître',
                year: '2024',
                fr: {
                    type: 'Repère · Hommage mondial',
                    role: 'Un héritage éternel',
                    synopsis: 'Akira Toriyama s\'éteint le 1er mars 2024 à l\'âge de 68 ans, laissant derrière lui des projets achevés comme Sand Land et Dragon Ball Daima. De Tokyo à Paris, de Mexico à Dakar, des millions de fans et de créateurs rendent hommage à celui qui a illuminé leur jeunesse.',
                    impact: '« Que votre œuvre continue d\'inspirer le monde pour l\'éternité. » — L\'hommage unanime de toute l\'industrie du manga et de l\'animation.'
                },
                en: {
                    type: 'Milestone · Global Tribute',
                    role: 'An Eternal Legacy',
                    synopsis: 'Akira Toriyama passed away on March 1, 2024 at age 68, leaving behind completed works including Sand Land and Dragon Ball Daima. From Tokyo to Paris, Mexico City to Dakar, millions of fans and creators honored the artist who brightened their childhoods.',
                    impact: '“May your creations continue to inspire the world forever.” — The unanimous tribute from the manga and anime community.'
                }
            }
        };

        const openModal = (workKey) => {
            const data = worksData[workKey];
            if (!data) return;
            const localized = data[this.currentLang] || data.fr;

            document.getElementById('modalImg').src = data.img;
            document.getElementById('modalImg').alt = data.title;
            document.getElementById('modalMediaWrap').classList.toggle('logo-contain', data.contain);
            document.getElementById('modalYear').textContent = data.year;
            document.getElementById('modalType').textContent = localized.type;
            document.getElementById('modalTitle').textContent = data.title;
            document.getElementById('modalRole').textContent = localized.role;
            document.getElementById('modalSynopsis').textContent = localized.synopsis;
            document.getElementById('modalImpact').textContent = localized.impact;

            this.workModal.classList.remove('hidden');
            document.body.style.overflow = 'hidden';

            if (window.gsap) {
                window.gsap.fromTo('.work-modal',
                    { y: 18, scale: 0.96, opacity: 0 },
                    { y: 0, scale: 1, opacity: 1, duration: 0.28, ease: 'power2.out' }
                );
            }
        };

        const closeModal = () => {
            this.workModal.classList.add('hidden');
            document.body.style.overflow = '';
        };

        document.querySelectorAll('.work-card[data-work], .timeline-card[data-milestone]').forEach(card => {
            const key = card.dataset.work || card.dataset.milestone;
            card.addEventListener('click', () => openModal(key));
            card.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openModal(key);
                }
            });
        });

        this.modalCloseBtn.addEventListener('click', closeModal);
        this.workModal.addEventListener('click', (e) => {
            if (e.target === this.workModal) closeModal();
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !this.workModal.classList.contains('hidden')) {
                closeModal();
            }
        });
    }

    /* ==========================================================================
       TIMELINE INTERACTIVE
       ========================================================================== */
    setupTimelineFilters() {
        this.filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const filter = btn.dataset.filter;
                this.filterButtons.forEach(b => b.classList.toggle('active', b === btn));

                this.timelineCards.forEach(card => {
                    const match = filter === 'all' || card.dataset.category === filter;
                    card.classList.toggle('hidden', !match);
                });
            });
        });
    }

    /* ==========================================================================
       MUR DE REMERCIEMENTS & BOUGIE D'HOMMAGE
       ========================================================================== */
    setupTributes() {
        this.tributeCounter.textContent = this.candleCount;
        this.tributeCandleBtn.addEventListener('click', () => {
            this.candleCount += 1;
            this.tributeCounter.textContent = this.candleCount;
            localStorage.setItem('oibsip_tribute_candles', String(this.candleCount));
        });

        this.userTributes.forEach(item => this.prependTributeCard(item.author, item.message));

        this.tributeForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const authorInput = document.getElementById('tributeAuthor');
            const messageInput = document.getElementById('tributeMessage');
            const author = authorInput.value.trim();
            const message = messageInput.value.trim();
            if (!author || !message) return;

            this.prependTributeCard(author, `« ${message} »`);
            this.userTributes.push({ author, message: `« ${message} »` });
            localStorage.setItem('oibsip_tribute_messages', JSON.stringify(this.userTributes));

            authorInput.value = '';
            messageInput.value = '';
        });
    }

    prependTributeCard(author, message) {
        const article = document.createElement('article');
        article.className = 'tribute-note manga-panel';

        const p = document.createElement('p');
        p.className = 'tribute-msg';
        p.textContent = message;

        const span = document.createElement('span');
        span.className = 'tribute-author';
        span.textContent = `— ${author}`;

        article.appendChild(p);
        article.appendChild(span);
        this.tributesWall.prepend(article);
    }

    /* ==========================================================================
       LECTEUR OST : GOKU SSJ4 SAD THEME (MP3 SI PRÉSENT + REPLI WEB AUDIO)
       ========================================================================== */
    setupAudioPlayer() {
        // Détecte le fichier MP3 local (assets/goku-ssj4-sad.mp3)
        this.useMp3File = true;
        this.audioFile.addEventListener('error', () => {
            this.useMp3File = false;
        }, { once: true });

        const togglePlay = () => {
            if (this.isPlaying) {
                this.stopOst();
            } else {
                this.playOst();
            }
        };

        this.ostPlayBtn.addEventListener('click', togglePlay);
        this.headerAudioBtn.addEventListener('click', togglePlay);
        this.heroPlayOstBtn.addEventListener('click', () => {
            if (!this.isPlaying) this.playOst();
        });

        this.ostMuteBtn.addEventListener('click', () => {
            this.isMuted = !this.isMuted;
            this.audioFile.muted = this.isMuted;
            this.updateAudioUI();
        });
    }

    playOst() {
        this.isPlaying = true;
        this.updateAudioUI();

        if (this.useMp3File) {
            this.audioFile.volume = 0.65;
            this.audioFile.muted = this.isMuted;
            this.audioFile.play().catch(() => {});
            return;
        }

        this.startSadPianoFallback();
    }

    stopOst() {
        this.isPlaying = false;
        this.audioFile.pause();
        if (this.synthTimer) {
            clearInterval(this.synthTimer);
            this.synthTimer = null;
        }
        this.updateAudioUI();
    }

    startSadPianoFallback() {
        try {
            if (!this.audioCtx) {
                const AudioContext = window.AudioContext || window.webkitAudioContext;
                this.audioCtx = new AudioContext();
            }
            if (this.audioCtx.state === 'suspended') {
                this.audioCtx.resume();
            }

            // Progression mélancolique lente en Ré mineur (Dm - Bb - Gm - A7)
            const melody = [
                293.66, 349.23, 440.00, 523.25,
                466.16, 440.00, 349.23, 293.66,
                392.00, 440.00, 466.16, 392.00,
                329.63, 293.66, 261.63, 220.00
            ];

            const playNote = () => {
                if (!this.isPlaying) return;
                if (this.isMuted) {
                    this.noteIndex = (this.noteIndex + 1) % melody.length;
                    return;
                }

                const freq = melody[this.noteIndex];
                this.noteIndex = (this.noteIndex + 1) % melody.length;

                const now = this.audioCtx.currentTime;
                const osc = this.audioCtx.createOscillator();
                const pad = this.audioCtx.createOscillator();
                const gain = this.audioCtx.createGain();

                osc.type = 'sine';
                osc.frequency.setValueAtTime(freq, now);

                pad.type = 'triangle';
                pad.frequency.setValueAtTime(freq * 0.5, now);

                gain.gain.setValueAtTime(0.001, now);
                gain.gain.linearRampToValueAtTime(0.075, now + 0.08);
                gain.gain.exponentialRampToValueAtTime(0.001, now + 1.35);

                osc.connect(gain);
                pad.connect(gain);
                gain.connect(this.audioCtx.destination);

                osc.start(now);
                pad.start(now);
                osc.stop(now + 1.4);
                pad.stop(now + 1.4);
            };

            playNote();
            this.synthTimer = setInterval(playNote, 900);
        } catch (err) {
            // Silencieux si AudioContext indisponible
        }
    }

    updateAudioUI() {
        this.ostPlayer.classList.toggle('playing', this.isPlaying);
        this.headerAudioBtn.classList.toggle('playing', this.isPlaying);

        const playIcon = this.ostPlayBtn.querySelector('.icon-play');
        const pauseIcon = this.ostPlayBtn.querySelector('.icon-pause');
        playIcon.classList.toggle('hidden', this.isPlaying);
        pauseIcon.classList.toggle('hidden', !this.isPlaying);

        const volOn = this.ostMuteBtn.querySelector('.icon-vol-on');
        const volOff = this.ostMuteBtn.querySelector('.icon-vol-off');
        volOn.classList.toggle('hidden', this.isMuted);
        volOff.classList.toggle('hidden', !this.isMuted);

        this.updateOstStatusLabel();
    }

    updateOstStatusLabel() {
        if (!this.translations) return;
        const active = this.translations[this.currentLang];
        if (this.isMuted) {
            this.ostStatus.textContent = active.ost_muted;
        } else if (this.isPlaying) {
            this.ostStatus.textContent = active.ost_playing;
        } else {
            this.ostStatus.textContent = active.ost_paused;
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new ToriyamaTributeApp();
});
