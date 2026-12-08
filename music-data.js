/* =====================================================
   MUSIC DATA
   Edit this file to change the Wrapped list, the eras
   or the albums.
   ===================================================== */

/* ---------- Spotify Wrapped ----------
   One image per year in images/wrapped/, named by year. */
const WRAPPED_DIR = "images/wrapped/";
const WRAPPED = [2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026];

/* ---------- Timeline ----------
   "when" places something on the arrow. The whole number is the
   year; the decimal is how far into that year:
     .0 = January   .25 = spring   .5 = summer   .75 = fall   .9 = December
   Two albums with close numbers sit close together. */
const TIMELINE_START = 2010;
const TIMELINE_END = 2027;   // where the arrow ends

const TIMELINE_JUMPS = [
  [2011.5, 2014.0]
];

/* ---------- Eras ----------
   start: where the era's title sits on the arrow.
   years: the label shown. text: the description (can be empty ``). */
const ERAS = [
  { start: 2010.0,  years: "Avant 2014", name: "Katy Perry dans Firework was peak", text: `` },
  { start: 2014.0,  years: "2014–2015", name: "Early years",
    text: `Très influencé par mon père.` },
  { start: 2016.0,  years: "2016–2018", name: "Sad boy era/basic rap",
    text: `` },
  { start: 2019.0,  years: "2019–2020", name: "Happy happy",
    text: `White girl music era.` },
  { start: 2020.38, years: "2020–2021", name: "Vinyles et classic rock",
    text: `Vinyles avec le reuf pendant covid, beaucoup de rock classique.` },
  { start: 2021.5,  years: "2022–2024", name: "Rap revolution",
    text: `Mon frère m'a put on le rap français et je découvre my goat Jay-Z.` },
  { start: 2025.0,  years: "2025–2026", name: "Slow shift vers l'electronic music",
    text: `` }
];

/* ---------- Albums ----------
   side: optional, "left" or "right" to force which side of the arrow.
   cover: the album art. get-covers.ps1 downloads these for you;
          to use your own image instead, replace the file with the same name.
   note: optional, a line or two about the album. */
const ALBUMS = [
  // childhood
  { when: 2010.55, title: "Teenage Dream", artist: "Katy Perry", cover: "images/albums/katy-perry--teenage-dream.jpg" },
  { when: 2011.3,  title: "Minecraft – Volume Alpha", artist: "C418", cover: "images/albums/c418--minecraft-volume-alpha.jpg" },

  // 2014: Queen first, then RHCP for the summer
  { when: 2014.12, title: "A Night at the Opera", artist: "Queen", cover: "images/albums/queen--a-night-at-the-opera.jpg" },
  { when: 2014.22, title: "The Works", artist: "Queen", cover: "images/albums/queen--the-works.jpg" },
  { when: 2014.32, title: "Jazz", artist: "Queen", cover: "images/albums/queen--jazz.jpg" },
  { when: 2014.55, title: "Californication", artist: "Red Hot Chili Peppers", cover: "images/albums/red-hot-chili-peppers--californication.jpg" },
  { when: 2014.65, title: "By the Way", artist: "Red Hot Chili Peppers", cover: "images/albums/red-hot-chili-peppers--by-the-way.jpg" },

  // 2015: classic rock fades into indie, summer psychedelia
  { when: 2015.08, title: "Breakfast in America", artist: "Supertramp", cover: "images/albums/supertramp--breakfast-in-america.jpg" },
  { when: 2015.25, title: "Demon Days", artist: "Gorillaz", cover: "images/albums/gorillaz--demon-days.jpg" },
  { when: 2015.35, title: "AM", artist: "Arctic Monkeys", cover: "images/albums/arctic-monkeys--am.jpg" },
  { when: 2015.45, title: "Melophobia", artist: "Cage the Elephant", cover: "images/albums/cage-the-elephant--melophobia.jpg" },
  { when: 2015.58, title: "Currents", artist: "Tame Impala", cover: "images/albums/tame-impala--currents.jpg" },
  { when: 2015.68, title: "Walking on a Dream", artist: "Empire of the Sun", cover: "images/albums/empire-of-the-sun--walking-on-a-dream.jpg" },

  // 2016–2017: first rap
  { when: 2016.35, title: "Bonhomme pendu, chapitre 2", artist: "Lost", cover: "images/albums/lost--bonhomme-pendu-chapitre-2.jpg" },
  { when: 2017.7,  title: "17", artist: "XXXTentacion", cover: "images/albums/xxxtentacion--17.jpg" },

  // 2018: emo rap, then Kanye, then Post Malone leading into pop
  { when: 2018.18, title: "?", artist: "XXXTentacion", cover: "images/albums/xxxtentacion--question-mark.jpg" },
  { when: 2018.28, title: "Goodbye & Good Riddance", artist: "Juice WRLD", cover: "images/albums/juice-wrld--goodbye-good-riddance.jpg" },
  { when: 2018.4,  title: "Graduation", artist: "Kanye West", cover: "images/albums/kanye-west--graduation.jpg" },
  { when: 2018.5,  title: "My Beautiful Dark Twisted Fantasy", artist: "Kanye West", cover: "images/albums/kanye-west--my-beautiful-dark-twisted-fantasy.jpg" },
  { when: 2018.58, title: "Kids See Ghosts", artist: "Kanye West & Kid Cudi", cover: "images/albums/kanye-west-kid-cudi--kids-see-ghosts.jpg" },
  { when: 2018.72, title: "Stoney", artist: "Post Malone", cover: "images/albums/post-malone--stoney.jpg" },
  { when: 2018.8,  title: "Beerbongs & Bentleys", artist: "Post Malone", cover: "images/albums/post-malone--beerbongs-bentleys.jpg" },
  { when: 2018.9,  title: "Blurryface", artist: "Twenty One Pilots", cover: "images/albums/twenty-one-pilots--blurryface.jpg" },

  // 2019: Post Malone, then pop, Taylor last before Dua Lipa
  { when: 2019.15, title: "Hollywood's Bleeding", artist: "Post Malone", cover: "images/albums/post-malone--hollywood-s-bleeding.jpg" },
  { when: 2019.7,  title: "1989", artist: "Taylor Swift", cover: "images/albums/taylor-swift--1989.jpg" },
  { when: 2019.85, title: "Fearless", artist: "Taylor Swift", cover: "images/albums/taylor-swift--fearless.jpg" },
  { when: 2020.2,  title: "Future Nostalgia", artist: "Dua Lipa", cover: "images/albums/dua-lipa--future-nostalgia.jpg" },

  // 2020: the vinyls
  { when: 2020.5,  title: "The Dark Side of the Moon", artist: "Pink Floyd", cover: "images/albums/pink-floyd--the-dark-side-of-the-moon.jpg" },
  { when: 2020.6,  title: "Wish You Were Here", artist: "Pink Floyd", cover: "images/albums/pink-floyd--wish-you-were-here.jpg" },
  { when: 2020.7,  title: "The Wall", artist: "Pink Floyd", cover: "images/albums/pink-floyd--the-wall.jpg" },
  { when: 2020.8,  title: "Even in the Quietest Moments…", artist: "Supertramp", cover: "images/albums/supertramp--even-in-the-quietest-moments.jpg" },
  { when: 2020.82,  title: "Famous Last Words", artist: "Supertramp", cover: "images/albums/supertramp--famous-last-words.jpg" },
  { when: 2020.9,  title: "The Getaway", artist: "Red Hot Chili Peppers", cover: "images/albums/red-hot-chili-peppers--the-getaway.jpg" },

  // 2021: Astroworld at the end, rap is coming
  { when: 2021.85, title: "Astroworld", artist: "Travis Scott", cover: "images/albums/travis-scott--astroworld.jpg" },

  // 2022: last rock, then rap
  { when: 2022.2,  title: "Trench", artist: "Twenty One Pilots", cover: "images/albums/twenty-one-pilots--trench.jpg" },
  { when: 2022.38, title: "The College Dropout", artist: "Kanye West", cover: "images/albums/kanye-west--the-college-dropout.jpg" },
  { when: 2022.48, title: "Late Registration", artist: "Kanye West", cover: "images/albums/kanye-west--late-registration.jpg" },
  { when: 2022.6,  title: "K.I.D.S.", artist: "Mac Miller", cover: "images/albums/mac-miller--k-i-d-s.jpg" },
  { when: 2022.78, title: "2014 Forest Hills Drive", artist: "J. Cole", cover: "images/albums/j-cole--2014-forest-hills-drive.jpg" },

  // 2023: French rap
  { when: 2023.2,  title: "Feu", artist: "Nekfeu", cover: "images/albums/nekfeu--feu.jpg" },
  { when: 2023.32, title: "Cyborg", artist: "Nekfeu", cover: "images/albums/nekfeu--cyborg.jpg" },
  { when: 2023.45, title: "Les Étoiles vagabondes", artist: "Nekfeu", cover: "images/albums/nekfeu--les-etoiles-vagabondes.jpg" },
  { when: 2023.62, title: "Destin", artist: "Ninho", cover: "images/albums/ninho--destin.jpg" },
  { when: 2023.78, title: "Ipséité", artist: "Damso", cover: "images/albums/damso--ipseite.jpg" },

  // 2024: Kanye into Jay-Z, Mac Miller for the summer
  { when: 2024.08, title: "Ye", artist: "Kanye West", cover: "images/albums/kanye-west--ye.jpg" },
  { when: 2024.17, title: "Watch the Throne", artist: "Jay-Z & Kanye West", cover: "images/albums/jay-z-kanye-west--watch-the-throne.jpg" },
  { when: 2024.28, title: "Reasonable Doubt", artist: "Jay-Z", cover: "images/albums/jay-z--reasonable-doubt.jpg" },
  { when: 2024.36, title: "Vol. 2… Hard Knock Life", artist: "Jay-Z", cover: "images/albums/jay-z--vol-2-hard-knock-life.jpg" },
  { when: 2024.44, title: "The Blueprint", artist: "Jay-Z", cover: "images/albums/jay-z--the-blueprint.jpg" },
  { when: 2024.55, title: "Blue Slide Park", artist: "Mac Miller", cover: "images/albums/mac-miller--blue-slide-park.jpg" },
  { when: 2024.68, title: "The Black Album", artist: "Jay-Z", cover: "images/albums/jay-z--the-black-album.jpg" },
  { when: 2024.78, title: "The Blueprint 3", artist: "Jay-Z", cover: "images/albums/jay-z--the-blueprint-3.jpg" },

  // 2025: Daft Punk, then summer dance-pop
  { when: 2025.2,  title: "Discovery", artist: "Daft Punk", cover: "images/albums/daft-punk--discovery.jpg" },
  { when: 2025.32, title: "Random Access Memories", artist: "Daft Punk", cover: "images/albums/daft-punk--random-access-memories.jpg" },
  { when: 2025.55, title: "Dua Lipa", artist: "Dua Lipa", cover: "images/albums/dua-lipa--dua-lipa.jpg" },

  // 2026: electronic, summer festival sound
  { when: 2026.18, title: "Bloom", artist: "RÜFÜS DU SOL", cover: "images/albums/rufus-du-sol--bloom.jpg" },
  { when: 2026.28, title: "Solace", artist: "RÜFÜS DU SOL", cover: "images/albums/rufus-du-sol--solace.jpg" },
  { when: 2026.42, title: "Live from Joshua Tree", artist: "RÜFÜS DU SOL", cover: "images/albums/rufus-du-sol--live-from-joshua-tree.jpg" },
  { when: 2026.52, title: "Less Is More", artist: "Lost Frequencies", cover: "images/albums/lost-frequencies--less-is-more.jpg" },
  { when: 2026.65, title: "Paradise Again (Live)", artist: "Swedish House Mafia", cover: "images/albums/swedish-house-mafia--paradise-again-live.jpg" }
];
