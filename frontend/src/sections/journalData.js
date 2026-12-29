// Studio stories use local artwork so readers can view every page here.
const series = (slug, descriptions) =>
  descriptions.map((alt, i) => [slug + '-' + (i + 1), alt])
export const journal = [
  {
    id: 'first-ganesh-chaturthi',
    video: true,
    family: true,
    duration: '0:30',
    title: 'A Little Friend',
    type: 'First Ganesh Chaturthi',
    alt: 'A baby and a tiny Ganesha smiling at one another',
    detail:
      'A baby meets a tiny Ganesha in a shower of light. Between the toys and a shared modak, a friendship begins.',
    frames: ['ganesh-meeting', 'ganesh-smile', 'ganesh-toys'],
  },
  {
    id: 'birthday-star',
    video: true,
    family: true,
    duration: '0:31',
    title: 'The Magical Birthday Star',
    type: 'Personalised storybook',
    alt: 'Amyra and a smiling golden star in a flower garden',
    detail:
      'A star lands in Amyra’s garden the night before her birthday. In eight illustrated chapters, she helps it shine again.',
    slides: [
      [
        'birthday-star-still',
        'Amyra hugs the golden star on the cover of her birthday fairy tale.',
      ],
      ...series('birthday-page', [
        'The Birthday Princess. Amyra sits among the flowers, counting down to her birthday.',
        'The Falling Golden Star. A little star lands in the garden. Its sparkle has gone.',
        'The Fairy’s Invitation. A fairy tells Amyra to look for kindness, sharing and joy.',
        'The Little Bunny’s Secret. Amyra comforts a lost bird. Kindness brings back the first spark.',
        'The Butterfly’s Magical Garden. Amyra shares her favourite things with her friends.',
        'The Birthday Star Shines Again. Amyra’s laughter brings the last spark back.',
        'The Royal Birthday Celebration. A crown and a birthday cake await Amyra at the castle.',
        'A Wish for the Years Ahead. Amyra holds the star close as the fairy makes a wish for her.',
        'A birthday wish for Amyra, with a stack of books titled Kindness, Sharing and Joy.',
      ]),
    ],
  },
  {
    id: 'father-daughter-storytelling',
    video: true,
    family: true,
    duration: '0:34',
    title: 'Father & Daughter',
    type: 'Illustrated family film',
    alt: 'A father and his daughter on a park bench, drawn in black and white',
    detail:
      'One photograph on a park bench becomes a comic strip, told in a father’s voice.',
  },
  {
    id: 'amyra',
    video: true,
    family: true,
    duration: '0:18',
    title: 'Amyra Turns One',
    type: 'First birthday film',
    alt: 'Amyra in pink, surrounded by balloons and glowing butterflies',
    detail:
      'A first birthday portrait comes to life as Amyra waves and blows a handful of gold stars towards the camera.',
  },
  {
    id: 'gupta-sweets',
    video: true,
    duration: '0:57',
    title: 'Gupta Sweets',
    type: 'Brand concept',
    alt: 'An ivory and gold gift box filled with Indian sweets',
    detail:
      'An exercise in rebranding a neighbourhood sweet shop, from its street sign to the last detail inside the box.',
  },
  {
    id: 'someday',
    title: 'A Suitcase Called Someday',
    type: 'Illustrated story',
    detail:
      'A traveller carries her plans everywhere she goes. One morning she opens the suitcase.',
    slides: series('someday', [
      'A young woman carries a suitcase labelled Someday down a flower-lined path.',
      'A pocket watch hangs from the suitcase. Every dream whispers “Maybe tomorrow.”',
      'She sits on the suitcase, surrounded by reasons to wait.',
      'She opens the case. Light, books, paintbrushes and memories spill out.',
      'She walks towards a cottage, leaving the suitcase behind. Its label now reads Today.',
      'The traveller watches the sunrise. Her dreams are waiting for her.',
    ]),
  },
  {
    id: 'luxury',
    title: 'How Luxury Learned to Whisper',
    type: 'Design essay',
    detail:
      'A wedding invitation tells the story of changing tastes, from elaborate crests to the texture of unprinted paper.',
    slides: series('luxury', [
      'How Luxury Learned to Whisper, in gold lettering against a sunlit wall.',
      'The invitation. An ornate, engraved wedding card beside a simple typographic announcement.',
      'The envelope. Velvet ribbon and wax give way to a clean ivory fold.',
      'The monogram. A decorative crest alongside a single embossed initial.',
      'The border. Gilded ornament and a spare frame around the couple’s names.',
      'The type. Flourished script compared with widely spaced capitals.',
      'The material. A printed decorative card beside a textured blind emboss.',
      'The digital shift. A paper suite alongside its phone invitation.',
      'Did luxury become simpler?',
      'No. We just learned to notice what remains.',
      'Good design knows what to leave out. The studio’s closing page.',
    ]),
  },
  {
    id: 'silver-anniversary',
    video: true,
    duration: '0:24',
    title: 'A Journey in Print',
    type: 'Custom T-shirts',
    alt: 'White anniversary T-shirts with gold initials and a world map',
    detail:
      'Twenty-five years of travel together, printed in gold on two anniversary T-shirts.',
  },
  {
    id: 'plant',
    title: 'The Plant Pantry',
    type: 'Visual identity',
    square: true,
    detail:
      'The two Ps frame a small sprig. See how the mark changes on a phone, a tag and a piece of stationery.',
    slides: [
      ['plant-stamp', 'The small botanical P mark'],
      ['plant-pantry', 'The paired PP monogram and wordmark'],
      ['plant-social', 'The horizontal signature and round profile icon'],
      ['plant-applications', 'The palette, tags and stationery'],
      ['plant-closing', 'The final page of the visual identity presentation'],
    ],
  },
  {
    id: 'launch',
    title: 'Royal Fables in Three Formats',
    type: 'JHBH · Campaign design',
    square: true,
    detail:
      'How a single ruby ring connects a city billboard, a personal invitation and a thank-you card.',
    slides: [
      [
        'jhbh-royal-fables-billboard',
        'On the billboard, a single ruby ring draws the eye to the Royal Fables invitation.',
      ],
      [
        'royal-fables-invitation-still',
        'On a phone, the ring sits beneath the invitation so guests can read the details first.',
      ],
      [
        'royal-fables-postcard-still',
        'The cream postcard brings back the same fine gold lettering, with room for a personal message.',
      ],
    ],
  },
  {
    id: 'harmony-campaign',
    video: true,
    duration: '0:18',
    title: 'Harmony Exhibition',
    type: 'Campaign film',
    alt: 'A guest in a rose sari at the entrance of Harmony Exhibition',
    detail:
      'The event campaign follows visitors through the doors and introduces the women behind the stalls.',
  },
  {
    id: 'auraleaf-studio',
    video: true,
    duration: '0:12',
    title: 'Inside Auraleaf',
    type: 'Studio film',
    alt: 'An arrangement of identity guides and type samples',
    detail:
      'A quick tour through identity, websites and social design at the studio.',
  },
  {
    id: 'packaging',
    title: 'Two Inches of Space',
    type: 'Packaging',
    square: true,
    detail:
      'The Plant Pantry’s full signature gives way to a single P on a two-inch packaging sticker.',
    slides: [
      ['plant-pantry', 'The original green and gold PP mark'],
      [
        'plant-sticker',
        'A single P on a round sticker with the line Give something that grows',
      ],
    ],
  },
  {
    id: 'jhbh-tourmaline',
    video: true,
    duration: '0:27',
    title: 'Tourmaline',
    type: 'House Journal 001',
    alt: 'Raw pink and green tourmalines from the JHBH jewellery film',
    detail:
      'A gemstone’s journey from a cluster of rough crystals to a finished piece of jewellery.',
  },
]
export const journalFilms = journal
  .filter((entry) => entry.video)
  .map(({ title, id }) => [title, id])
export const serviceFeatures = {
  'brand-identity-logo-design': [
    'gupta-sweets',
    'plant',
    'luxury',
    'packaging',
  ],
  'video-flyers-reels': [
    'birthday-star',
    'first-ganesh-chaturthi',
    'silver-anniversary',
    'harmony-campaign',
  ],
  'social-media-design': ['luxury', 'someday', 'launch', 'plant'],
  'social-media-creative-management': [
    'auraleaf-studio',
    'someday',
    'harmony-campaign',
    'luxury',
  ],
}
