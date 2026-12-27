// A project link and optional film accompany each portfolio image.
const jewellery = 'jewellery-house-by-harshitah'
const birthday = 'animated-birthday-invitation'
const harmony = 'harmony-exhibition-2026'
const fables = [
  'jhbh-royal-fables-billboard',
  'Royal Fables',
  jewellery,
  'royal-fables-invitation',
]
const tourmaline = [
  'jhbh-portrait',
  'House Journal 001',
  jewellery,
  'jhbh-tourmaline',
]
const invitation = [
  'concept-paper',
  'Make a Wish · Concept',
  birthday,
  'make-a-wish',
]
const exhibition = [
  'harmony-exhibition',
  'Harmony Exhibition',
  harmony,
  'harmony-exhibition-film',
]
const loom = ['jhbh-handloom', 'Crafted by Hand', jewellery]
const postcard = [
  'royal-fables-postcard-still',
  'Royal Fables postcard',
  jewellery,
  'royal-fables-postcard',
]
const journey = ['iim', 'My IIM Journey', jewellery + '#journey']
const podcast = [
  'jhbh-client-shoot-still',
  'The faces of JHBH',
  jewellery + '#podcast',
  'jhbh-client-shoot',
]

// Each guide follows the four selectable deliverables in serviceGuides.
export const serviceStories = {
  'promotional-design': {
    briefTitle: ['Plan your', 'campaign.'],
    accent: 'Design',
    gallery: [fables, postcard, exhibition],
    heading: ['One campaign,', 'four formats.'],
    ideas: [
      [
        'leaflet',
        'Give people something to take home',
        'Put the offer and a striking image on the front. Use the reverse for a small map, opening hours and a number people can save.',
        'Final copy, paper size and whether you need one side or two.',
      ],
      [
        'poster',
        'Make the date easy to spot',
        'Imagine a poster on a busy café wall. Start with the event name and date, then let someone who steps closer find the venue and booking details.',
        'An event image, venue details and where the poster will hang.',
      ],
      [
        'billboard',
        'Think like a passing driver',
        'In the Royal Fables billboard, the ruby ring catches the eye first. Try shrinking the artwork to a thumbnail. Can you still pick out the name and the event?',
        'The media vendor’s size template and a high-resolution hero image.',
      ],
      [
        'banner',
        'Plan for the narrowest crop',
        'A wide web banner has room for a product beside a headline. On a phone, a tighter crop keeps space for the button and puts the offer first.',
        'Placement sizes, the destination link and the action you want readers to take.',
      ],
    ],
    preset: ['Print and outdoor', [1, 2]],
  },
  'brand-identity-logo-design': {
    briefTitle: ['Build your', 'identity.'],
    accent: 'Logo Design',
    gallery: [
      ['plant-pantry', 'The Plant Pantry', 'the-plant-pantry'],
      ['plant-applications', 'Brand applications', 'the-plant-pantry'],
      ['plant-stamp', 'Packaging mark', 'the-plant-pantry'],
    ],
    heading: ['One identity,', 'many uses.'],
    ideas: [
      [
        'mark',
        'A signature at every size',
        'The Plant Pantry uses two interlocking Ps in its logo. On a two-inch sticker, one P leaves more room for the sprig and pot.',
        'Your name as it should appear, including the exact spelling and capitals.',
      ],
      [
        'swatches',
        'Give each colour a job',
        'Choose a main colour for recognition, a quiet background for reading and an accent for the details you want people to notice first.',
        'Existing colour references and examples of type you like.',
      ],
      [
        'envelope',
        'Carry the identity into print',
        'Try the lettering on a folded thank-you note and its envelope. Check the fold, the writing space and the way the colours look on the chosen stock.',
        'The stationery items, finished sizes and details that need to appear.',
      ],
      [
        'book',
        'Make the next layout easier',
        'A working guide shows how much space the mark needs, which colour version suits a dark image and how to pair a headline with body text.',
        'Who will use the guide and what they make most often.',
      ],
    ],
    preset: ['Identity essentials', [0, 1, 3]],
  },
  'social-media-design': {
    briefTitle: ['Plan your', 'graphics.'],
    accent: 'Design',
    gallery: [journey, tourmaline, loom],
    heading: ['One story,', 'four ways to share.'],
    ideas: [
      [
        'post',
        'Stop on a single detail',
        'A close crop of an earring lets the stone do the talking. Keep the first line of copy short enough to read before someone scrolls on.',
        'One strong image and a single clear message.',
      ],
      [
        'carousel',
        'Give every swipe a reason',
        'In My IIM Journey, a welcome sign sets the scene before the classroom and group portraits appear. Arrange your images in the order a reader needs them.',
        'Numbered images or clips and a short note for each slide.',
      ],
      [
        'phone',
        'Leave room for a reply',
        'Set a vertical image behind a single question. Keep the subject clear of the profile header and leave space below for a poll, reply or link.',
        'Your vertical photos, intended sticker and destination link.',
      ],
      [
        'grid',
        'Make a series easy to recognise',
        'Give the covers a shared title position and type style. Change the main photograph so returning readers can tell one episode from the next.',
        'The series name, episode titles and cover images.',
      ],
    ],
    preset: ['A launch story', [0, 1, 2]],
  },
  'bespoke-invitations': {
    briefTitle: ['Create your', 'invitation.'],
    accent: 'Invitations',
    gallery: [
      ['amyra-still', 'Amyra Turns One', 'amyra-turns-one', 'amyra'],
      ['amyra-reminder', 'Birthday reminder', 'amyra-turns-one'],
      invitation,
    ],
    heading: ['One celebration,', 'four ways to invite.'],
    ideas: [
      [
        'calendar',
        'Give guests time to plan',
        'Share the date and city while the finer details are still coming together. One small illustration can hint at the theme.',
        'The occasion, date and city.',
      ],
      [
        'envelope',
        'Make the details easy to save',
        'Put the date, time and venue on a single screen so guests can find everything in their photo library.',
        'Final wording, names and RSVP contact.',
      ],
      [
        'moon',
        'Build up to the reveal',
        'In Amyra’s film, butterflies and balloons frame the birthday portrait. Choose a detail your family will recognise and give it a moment on screen.',
        'A favourite photo and the theme or colours.',
      ],
      [
        'countdown',
        'Send a gentle reminder',
        'Keep the lettering and palette from the invitation. Bring the start time and venue forward so guests can check both at a glance.',
        'Confirmed timings and any last directions.',
      ],
    ],
    preset: ['Birthday invitation set', [1, 2, 3]],
  },
  'event-exhibition-design': {
    briefTitle: ['Plan your', 'event.'],
    accent: 'Design',
    gallery: [
      exhibition,
      [
        'harmony-campaign-still',
        'Harmony campaign',
        harmony,
        'harmony-campaign',
      ],
      fables,
    ],
    heading: ['From first notice', 'to arrival.'],
    ideas: [
      [
        'calendar',
        'Help guests hold the date',
        'Lead with the occasion, city and date. A simple first announcement can go out while the programme and guest list are still taking shape.',
        'Confirmed dates, city and event name.',
      ],
      [
        'envelope',
        'Answer the guest’s first questions',
        'Pair the invitation with a small details card. Give the venue, start time, dress code and RSVP a clear reading order that also works on a phone.',
        'Venue pin, timings and the RSVP contact.',
      ],
      [
        'countdown',
        'Give each reminder a purpose',
        'A five-day reminder can introduce the venue. A later one might reveal an exhibitor. Save the final graphic for directions and opening hours.',
        'Posting dates, highlights and the latest programme.',
      ],
      [
        'sign',
        'Guide guests from the entrance',
        'Walk the route from the gate to registration. Place a sign at each turn, using the same symbols and names guests saw on the invitation.',
        'A floor plan, sign dimensions and venue restrictions.',
      ],
    ],
    preset: ['Before the event', [0, 1, 2]],
  },
  'video-flyers-reels': {
    briefTitle: ['Plan your', 'film.'],
    accent: 'Short Films',
    gallery: [tourmaline, podcast, invitation],
    heading: ['Give the story', 'a rhythm.'],
    ideas: [
      [
        'moon',
        'Let the occasion unfold',
        'In Make a Wish, the crescent and stars set the mood before the invitation appears. Hold the last frame long enough to save the date.',
        'Invitation wording, the occasion and a favourite visual motif.',
      ],
      [
        'reel',
        'Reveal the material up close',
        'A stone catching light can lead into a wider shot of the finished piece. Vary the scale so a viewer sees both the craft and the result.',
        'Original footage, product names and the detail to highlight.',
      ],
      [
        'play',
        'Turn a poster into a sequence',
        'Break an announcement into three beats. Reveal the headline, show the reason to attend and finish with the time and location.',
        'Your poster or editable artwork and the details that must stay visible.',
      ],
      [
        'frames',
        'Design both ends of the film',
        'Check the opening image in a small feed thumbnail. End on a clean frame with one action, such as saving a date or opening a booking link.',
        'Cover title, preferred thumbnail and the final action.',
      ],
    ],
    preset: ['Product launch', [1, 3]],
  },
  'social-media-creative-management': {
    briefTitle: ['Plan your', 'month.'],
    accent: 'Content',
    gallery: [loom, journey, podcast],
    heading: ['A month of content,', 'mapped out.'],
    ideas: [
      [
        'calendar',
        'Start with the fixed dates',
        'Mark launches, closures and events first. Add recurring stories in the gaps so the calendar leaves room for timely updates.',
        'A list of key dates and your preferred posting rhythm.',
      ],
      [
        'grid',
        'See the designs side by side',
        'Alternate portraits, close details and wider scenes. A grid preview makes it easier to spot repeated colours or three similar shots in a row.',
        'Your current feed and the themes you want to revisit.',
      ],
      [
        'carousel',
        'Review the full set together',
        'Keep each image beside its draft caption and planned date. A shared review makes it clear which designs are approved and which need a new photo.',
        'A folder of approved assets and the person who approves the artwork.',
      ],
      [
        'timeline',
        'Build towards a release',
        'Start with a detail, reveal the full collection and follow with the questions people ask most often. Give each piece a clear purpose.',
        'The release date, product highlights and any details under embargo.',
      ],
    ],
    preset: ['Monthly planning', [0, 1, 2]],
  },
  'website-design': {
    briefTitle: ['Plan your', 'website.'],
    accent: 'Design',
    heading: ['From first click', 'to enquiry.'],
    ideas: [
      [
        'sitemap',
        'Make the next step obvious',
        'Sketch a path from the homepage to a service, a relevant example and a way to enquire. Give each destination a name a visitor would use.',
        'Your page list and the action you want visitors to take.',
      ],
      [
        'devices',
        'Recompose the page for a phone',
        'A wide photograph and a headline can sit side by side on desktop. On a phone, decide which comes first and keep the main button within easy reach.',
        'Your priority content and any layouts you want to keep.',
      ],
      [
        'grid',
        'Let the work lead',
        'Group similar projects and choose one cover for each. A visitor can scan the gallery, open an example and see a film or the details up close.',
        'Original images and videos with titles and any required credits.',
      ],
      [
        'chat',
        'Keep the enquiry in context',
        'Carry the chosen service and selected work into an editable message. Let the visitor review the details before choosing email or WhatsApp.',
        'The confirmed phone, email and WhatsApp destinations.',
      ],
    ],
    preset: ['Portfolio website', [0, 1, 2, 3]],
  },
  'business-automation': {
    briefTitle: ['Plan your', 'workflow.'],
    accent: 'Automation',
    heading: ['Follow a request', 'through the studio.'],
    ideas: [
      [
        'form',
        'Collect what helps the first reply',
        'A project enquiry might need a service, a date and a way to reply. Ask for extra details later if they depend on the type of work.',
        'A sample request with private information removed.',
      ],
      [
        'chat',
        'Give the customer a draft to check',
        'A visitor chooses a service and opens WhatsApp with those details in a draft. They can edit the wording before deciding whether to send it.',
        'A verified chat number and the wording you prefer.',
      ],
      [
        'sitemap',
        'Give every enquiry an owner',
        'Route an exhibition request to the event team and a logo enquiry to the designer. Decide who receives a request when no category matches.',
        'Your categories, responsible people and a fallback inbox.',
      ],
      [
        'clock',
        'Know when to stop reminding',
        'A reminder can flag an unanswered request. Once someone has replied, mark the enquiry complete so the same reminder does not repeat.',
        'Your usual reply window and how the team records a response.',
      ],
    ],
    preset: ['Enquiry follow-up', [0, 2, 3]],
  },
}
