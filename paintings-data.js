/* =====================================================
   PAINTINGS DATA
   One block per work. The page sorts them by "sort"
   (a number for the year), so the order here doesn't matter.

   To add or edit notes, write between the backticks ` `.
   You can use simple HTML in notes:
     <br>            new line
     <em>text</em>   italics
     <p>text</p>     a new paragraph
   Leave notes as `` (empty) and the page shows
   "No notes yet."
   ===================================================== */

const IMG_DIR = "images/paintings/";

const PAINTINGS = [
  {
    id: "ermine", file: "ermine.png", sort: 1489,
    title: "Lady with an Ermine", artist: "Leonardo da Vinci", date: "c. 1489–1491",
    where: "Czartoryski Museum, Kraków",
    notes: ``
  },
  {
    id: "garden", file: "garden.jpg", sort: 1490,
    title: "The Garden of Earthly Delights", artist: "Hieronymus Bosch", date: "c. 1490–1510",
    where: "Museo del Prado, Madrid",
    notes: ``
  },
  {
    id: "cene", file: "cene.png", sort: 1495,
    title: "La Cène", alt: "The Last Supper", artist: "Leonardo da Vinci", date: "1495–1498",
    where: "Refectory of Santa Maria delle Grazie, Milan",
    notes: `De gauche à droite : Bartholomée, Jacques le mineur, André, Judas, Pierre, Jean, Jésus, Thomas, Jacques le majeur, Philippe, Mathieu, Thaddée et Simon`
  },
  {
    id: "cutting-stone", file: "cutting-stone.jpg", sort: 1501,
    title: "Cutting the Stone", alt: "The Extraction of the Stone of Madness", artist: "Hieronymus Bosch", date: "c. 1501–1505 (dating debated)",
    where: "Museo del Prado, Madrid",
    notes: ``
  },
  {
    id: "athene", file: "athene.png", sort: 1509,
    title: "La Scuola di Atene", alt: "The School of Athens", artist: "Raphael", date: "1509–1511",
    where: "Raphael Rooms (Stanza della Segnatura), Vatican Museums",
    notes: ``
  },
  {
    id: "ambassadeurs", file: "ambassadeurs.jpg", sort: 1533,
    title: "Les Ambassadeurs", alt: "The Ambassadors", artist: "Hans Holbein the Younger", date: "1533",
    where: "National Gallery, London",
    notes: ``
  },
  {
    id: "noces-cana", file: "noces-cana.jpg", sort: 1562,
    title: "Les Noces de Cana", alt: "The Wedding at Cana", artist: "Paolo Caliari (Véronèse)", date: "1562–1563",
    where: "Louvre, Paris",
    notes: `Jésus transforme de l'eau en vin car ils en ont manqué.`
  },
  {
    id: "hunters", file: "hunters.jpg", sort: 1565,
    title: "Hunters in the Snow", artist: "Pieter Bruegel the Elder", date: "1565",
    where: "Kunsthistorisches Museum, Vienna",
    notes: ``
  },
  {
    /* A series: several prints shown together, each with its own notes */
    id: "deshonorants", sort: 1588,
    title: "Les quatre déshonorants", alt: "The Four Disgracers", artist: "Hendrick Goltzius, after Cornelis van Haarlem", date: "1588",
    where: "Metropolitan Museum of Art, New York",
    series: [
      { name: "Ixion", file: "ixion.png",
        notes: `Fût invité par Zeus à venir manger au Mont Olympe, tenta de séduire Héra, fût trompé par Zeus et coucha avec un nuage avec la forme d'Héra (Néphélée), qui donna naissance aux centaures. Il fut précipité dans le Tartare où Hermès, suivant les ordres de Zeus, attacha Ixion avec des serpents à une roue enflammée. Le malheureux devait répéter éternellement : « Tu dois montrer de la gratitude envers ton bienfaiteur ». Zeus' law type shit` },
      { name: "Phaeton", file: "phaeton.png",
        notes: `Fils d'Hélios, demanda à son père de conduire son chariot pour une journée, chose que ce dernier refusa car trop difficile à controler. Phaeton n'est pas dissuadé et réussit à convaincre son père. Son voyage est désastreux, passant trop près de la Terre à certains endroits, la brulant, et trop loin la gelant. Zeus le foudroie et son corps tombe dans le fleuve mythique Éridan.<br><br><em>"Here Phaeton lies, and though greatly he failed, more greatly he dared."</em>` },
      { name: "Icare", file: "icare.png",
        notes: `S'échappa du labyrinthe avec son père Dédale en utilisant des ailes de plumes et de cire faites par celui-ci. Icare s'approcha trop du soleil, ce qui cause la cire tenant ses ailes en place à fondre. Il eurt en tombant dans la mer icarienne.<br><br><em>"Icarus laughed as he fell, for he knew to fall means to once have soared"</em>` },
      { name: "Tantale", file: "tantale.png",
        notes: `Deux versions : D'une part, comme Ixion, Zeus l'invita à sa table et il vola du nectar et de l'ambroisie pour en donner à ses amis. D'autre part, il organisa un banquet pour les dieux et leur servit son fils pour tester leur omniscience. Ces derniers réalisèrent que c'est de la chair humaine, sauf Demeter qui mangea l'épaule. Il fût condamner à rester debout dans une rivière avec un arbre à fruits à basses branches au dessus de lui. S'il se baissait pour boire, le niveau de l'eau baissait, et s'il tendait sa main pour prendre un fruit, les branches montait hors de sa portée.` }
    ]
  },
  {
    id: "cardsharps", file: "cardsharps.jpg", sort: 1594,
    title: "The Cardsharps", artist: "Caravaggio", date: "c. 1594",
    where: "Kimbell Art Museum, Fort Worth, Texas",
    notes: ``
  },
  {
    id: "chevalier", file: "chevalier.jpg", sort: 1624,
    title: "The Laughing Cavalier", artist: "Frans Hals", date: "1624",
    where: "Wallace Collection, London",
    notes: `Baroque.`
  },
  {
    id: "anatomy", file: "anatomy.jpg", sort: 1632,
    title: "The Anatomy Lesson of Dr Nicolaes Tulp", artist: "Rembrandt van Rijn", date: "1632",
    where: "Mauritshuis, The Hague",
    notes: ``
  },
  {
    id: "meninas", file: "meninas.jpg", sort: 1656,
    title: "Las Meninas", artist: "Diego Velázquez", date: "1656",
    where: "Museo del Prado, Madrid",
    notes: ``
  },
  {
    id: "delft", file: "delft.png", sort: 1660,
    title: "View of Delft", artist: "Johannes Vermeer", date: "c. 1660–1661",
    where: "Mauritshuis, The Hague",
    notes: ``
  },
  {
    id: "hasards-heureux", file: "hasards-heureux.jpg", sort: 1767,
    title: "Les Hasards heureux de l'escarpolette", alt: "The Swing", artist: "Jean-Honoré Fragonard", date: "c. 1767",
    where: "Wallace Collection, London",
    notes: `Rococo.`
  },
  {
    id: "napoleon", file: "napoleon.jpg", sort: 1805,
    title: "Le Sacre de l'empereur Napoléon", alt: "The Coronation of Napoleon", artist: "Jacques-Louis David", date: "1805–1807",
    where: "Louvre, Paris",
    notes: ``
  },
  {
    id: "wanderer", file: "wanderer.jpg", sort: 1818,
    title: "Wanderer above the Sea of Fog", alt: "Der Wanderer über dem Nebelmeer", artist: "Caspar David Friedrich", date: "c. 1818",
    where: "Hamburger Kunsthalle, Hamburg",
    notes: `Romantisme`
  },
  {
    id: "radeau", file: "radeau.jpg", sort: 1818.5,
    title: "Le Radeau de la Méduse", alt: "The Raft of the Medusa", artist: "Théodore Géricault", date: "1818–1819",
    where: "Louvre, Paris (Salle Mollien)",
    notes: `Romantisme`
  },
  {
    id: "pompeii", file: "pompeii-herculaneum.jpg", sort: 1822,
    title: "The Destruction of Pompeii and Herculaneum", artist: "John Martin", date: "1822",
    where: "Tate Britain, London",
    notes: ``
  },
  {
    id: "liberte", file: "liberte.jpg", sort: 1830,
    title: "La Liberté guidant le peuple", alt: "Liberty Leading the People", artist: "Eugène Delacroix", date: "1830",
    where: "Louvre, Paris (Salle Mollien)",
    notes: ``
  },
  {
    id: "great-wave", file: "great-wave.jpg", sort: 1831,
    title: "The Great Wave off Kanagawa", alt: "from Thirty-six Views of Mount Fuji", artist: "Katsushika Hokusai", date: "c. 1830–1832",
    where: "A woodblock print: many impressions exist, e.g. the Japan Ukiyo-e Museum, the Met and the British Museum",
    notes: ``
  },
  {
    id: "pandemonium", file: "pandemonium.jpg", sort: 1841,
    title: "Pandemonium", artist: "John Martin", date: "1841",
    where: "Louvre, Paris",
    notes: ``
  },
  {
    id: "impression", file: "impression.jpg", sort: 1872,
    title: "Impression, soleil levant", alt: "Impression, Sunrise", artist: "Claude Monet", date: "1872",
    where: "Musée Marmottan Monet, Paris",
    notes: ``
  },
  {
    id: "raboteurs", file: "raboteurs.jpg", sort: 1875,
    title: "Les Raboteurs de parquet", alt: "The Floor Scrapers", artist: "Gustave Caillebotte", date: "1875",
    where: "Musée d'Orsay, Paris",
    notes: ``
  },
  {
    id: "apres-midi", file: "apres-midi.jpg", sort: 1884,
    title: "Un dimanche après-midi à l'Île de la Grande Jatte", alt: "A Sunday Afternoon on the Island of La Grande Jatte", artist: "Georges Seurat", date: "1884–1886",
    where: "Art Institute of Chicago",
    notes: ``
  },
  {
    id: "tache", file: "tache.jpg", sort: 1887,
    title: "La Tache noire", alt: "The Black Spot", artist: "Albert Bettannier", date: "c. 1887",
    where: "Deutsches Historisches Museum, Berlin",
    notes: `Tache noire où l'Alsace-Moselle est censée être. Tambour, fusils, symbolique militaire. Exemple de revanchisme, soit un sentiment partagé au niveau d'une nation envers une autre qui pousse à maintenir une animosité envers cette dernière afin que lorsque les hostilités reprennent, le climat ambiant pousse  au soutien de l'effort de guerre. Ici, revanchisme français vis-à-vis les allemands suivant la première guerre franco-allemande de 1870 qui amena l'unification allemande et la création de l'Empire allemand`
  },
  {
    id: "champ-ble", file: "champ-ble.jpg", sort: 1889.5,
    title: "Champ de blé avec cyprès", alt: "Wheat Field with Cypresses", artist: "Vincent van Gogh", date: "1889",
    where: "Van Gogh painted several versions: one is at the Metropolitan Museum of Art (New York), another at the National Gallery (London)",
    notes: ``
  },
  {
    id: "nuit", file: "nuit.jpg", sort: 1889.4,
    title: "La Nuit étoilée", alt: "The Starry Night", artist: "Vincent van Gogh", date: "1889",
    where: "Museum of Modern Art, New York",
    seen: true,
    notes: ``
  },
  {
    id: "bal", file: "bal.jpg", sort: 1890,
    title: "Bal au Moulin-Rouge", alt: "At the Moulin Rouge: The Dance", artist: "Henri de Toulouse-Lautrec", date: "1890",
    where: "Philadelphia Museum of Art",
    notes: ``
  },
  {
    id: "demoiselles", file: "demoiselles.jpg", sort: 1907,
    title: "Les Demoiselles d'Avignon", artist: "Pablo Picasso", date: "1907",
    where: "Museum of Modern Art, New York",
    seen: true,
    notes: ``
  },
  {
    id: "reve", file: "reve.jpg", sort: 1910,
    title: "Le Rêve", alt: "The Dream", artist: "Henri Rousseau", date: "1910",
    where: "Museum of Modern Art, New York",
    seen: true,
    notes: `« Yadwigha dans un beau rêve<br>S'étant endormie doucement,<br>Entendait les sons d'une musette<br>Dont jouait un charmeur bien pensant.<br>Pendant que la lune reflète<br>Sur les fleuves [ou fleurs], les arbres verdoyants,<br>Les fauves serpents prêtent l'oreille<br>Aux airs gais de l'instrument. »`
  },
  {
    id: "memory", file: "memory.jpg", sort: 1931,
    title: "The Persistence of Memory", artist: "Salvador Dalí", date: "1931",
    where: "Museum of Modern Art, New York",
    seen: true,
    notes: ``
  },
  {
    id: "guernica", file: "guernica.jpg", sort: 1937,
    title: "Guernica", artist: "Pablo Picasso", date: "1937",
    where: "Museo Reina Sofía, Madrid",
    notes: ``
  },
  {
    id: "whaam", file: "whaam.png", sort: 1963,
    title: "Whaam!", artist: "Roy Lichtenstein", date: "1963",
    where: "Tate Modern, London",
    notes: ``
  },
  {
    id: "snow", file: "snow.png", sort: 1990,
    title: "Snow", artist: "William Utermohlen", date: "1990",
    where: "Private collection",
    notes: ``
  },
  {
    id: "girl", file: "girl.jpg", sort: 2002,
    title: "Girl with Balloon", artist: "Banksy", date: "2002",
    where: "Originally stencilled on London's South Bank, near Waterloo Bridge; the wall piece was later removed",
    notes: ``
  },
  {
    id: "pulp", file: "pulp.jpg", sort: 2002.1,
    title: "Pulp Fiction", artist: "Banksy", date: "2002",
    where: "Originally painted near Old Street station, London; painted over in 2007",
    notes: ``
  }
];
