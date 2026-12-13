// ─────────────────────────────────────────────────────────────
//  Every detail on the site lives here. Change a value and the
//  whole site updates.
//  Personal links: add ?to=Name to the address to greet a guest by name.
// ─────────────────────────────────────────────────────────────

export const wedding = {
  // The two names, in the order they appear on the site.
  first: 'Tejas',
  second: 'Rutuja',
  // Names for "the wedding of our children" (first names only, as requested).
  firstFull: 'Tejas',
  secondFull: 'Rutuja',
  hashtag: '#TejasWedsRutuja',

  // Muhurtham, India time. Used by the countdown, calendar and "Add to calendar".
  start: '2027-01-27T12:30:00+05:30',
  end: '2027-01-27T13:30:00+05:30',

  // Parents. Add an address line if you want one shown under the names.
  families: [
    { role: "Bride's parents", title: 'Mr. & Mrs.', names: ['Shivkumar Reure', 'Bharati Reure'], address: '' },
    { role: "Groom's parents", title: 'Mr. & Mrs.', names: ['Shyam Chikhlikar', 'Deepali Chikhlikar'], address: '' },
  ],

  // "The two of us" section. Put photos in src/assets (for example
  // rutuja.jpg and tejas.jpg) and write their names in photo. null shows a
  // placeholder with the initial. The lines are samples: rewrite them.
  couple: {
    intro: 'Two families, one celebration. We are so happy to begin this new chapter with the people we love around us.',
    bride: { name: 'Rutuja', line: 'Warm, thoughtful and always the first to laugh.', photo: null },
    groom: { name: 'Tejas', line: 'Calm, curious and happiest with family around.', photo: null },
  },

  ceremony: {
    title: 'Mangalashtaka',
    venue: 'Orson Lakeview Resort, Alkuti',
    time: '12:30 PM',
  },

  venue: {
    name: 'Orson Lakeview Resort',
    lines: ['Pabal Road, Alkuti', 'Ahilyanagar (Ahmednagar), Maharashtra 414305'],
    mapsQuery: 'Orson Lakeview Resort, Alkuti, Ahmednagar, Maharashtra',
    // Put a photo of the resort in src/assets (for example venue.jpg) and set
    // photo: 'venue.jpg' to show it above the map. null hides it.
    photo: null,
  },

  dressCode: {
    title: 'Traditional',
    text: 'Silk sarees, pavadai, veshti and kurta. Colours of the season: marigold, ivory and temple red.',
    swatches: ['#e8901c', '#f4ead5', '#8a1c24', '#2f5a34'],
  },

  // The wedding day cards. "feature" shows a photo across the top.
  schedule: [
    {
      label: 'The wedding ceremony',
      title: 'Mangalashtaka',
      time: '12:30',
      ampm: 'PM',
      text: 'The sacred muhurt: antarpat, the mangalashtak verses and the tying of the knot.',
      style: 'feature',
    },
    {
      label: 'Wedding lunch',
      title: 'Sneh Bhojan',
      time: '1:30',
      ampm: 'PM',
      text: 'A traditional Maharashtrian feast to celebrate the newlyweds.',
      style: 'compact',
    },
  ],

  rsvpBy: '15 January 2027',

  // Background music. Put your song file in public/music/ and write its name
  // here. start and end are in seconds, so it can play just the chorus on a loop.
  // If the file is missing, a soft tanpura drone plays instead.
  music: { file: 'music/aaj-sajeya.mp3', start: 0, end: null },

  // Who guests can call with questions (shown in the RSVP section). Sample number: replace it.
  contact: { name: 'Karthik', phone: '+91 98765 43210' },
};