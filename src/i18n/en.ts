// Every visible English string on the page. es.ts must have the same shape (see types.ts).
export const en = {
  meta: {
    title: 'Umi: a companion who lives on your PC',
    description:
      'Umi is an offline anime companion for Windows. She talks with you, remembers you and opens your apps, all on your own PC.',
  },
  header: {
    home: 'Umi home',
    nav: 'Main',
    what: 'What she does',
    how: 'How it works',
    pricing: 'Pricing',
    github: 'GitHub',
    join: 'Join the waitlist',
    language: 'Language',
  },
  hero: {
    title: 'A companion who lives on your PC.',
    lead: 'Umi is an anime girl on your desktop. She talks with you out loud, remembers what matters to you and opens your apps when you ask. She runs entirely on your own computer: no cloud, no account, nothing sent anywhere.',
    join: 'Join the waitlist',
    see: 'See how she works',
    figure: 'Mao, an example Live2D character standing in for Umi',
    modelNote: 'Example model: Mao by Live2D Inc. Umi’s own model is being drawn.',
    you: 'You',
    tryLine: 'Try a line. She answers in Spanish or English, whichever you speak.',
    tryGroup: 'Try saying',
  },
  features: {
    title: 'Part friend, part hands on your PC.',
    lead: 'She has her own voice, face and opinions. She also gets things done, so you stop alt-tabbing for the small stuff.',
    items: [
      {
        title: 'She talks and listens',
        body: 'Speak to her or type. She answers out loud in her own voice, with a face that moves as she talks, in Spanish or English.',
      },
      {
        title: 'She remembers you',
        body: 'Your name, your games, the exam you were nervous about. Her memory lives in a file on your PC, and you can ask her to forget anything.',
      },
      {
        title: 'She runs your apps',
        body: 'Open, close or switch to any app in your Start menu. Change the volume, minimize everything, mute your mic while you step away.',
      },
      {
        title: 'She asks before big things',
        body: 'Turning off the PC or closing your game launcher waits for your yes. A shutdown gives you 30 seconds to say "cancel".',
      },
      {
        title: 'She steps aside when you play',
        body: "Start a game from Steam, Epic, Riot or the Xbox app and she frees your graphics card. Close it and she's back.",
      },
      {
        title: 'She stays on your PC',
        body: 'Every model runs on your own hardware. No subscription to a cloud AI, no account, no telemetry. It works with the internet unplugged.',
      },
    ],
  },
  how: {
    titleBefore: 'You said "',
    titleAfter: '". Here\'s everything that happened.',
    lead: 'All of it ran on your PC, with the internet unplugged if you like. Pick another line to trace it.',
    group: 'Trace a line',
    heard: 'She heard you',
    heardNote: 'Your voice turned into text on your graphics card. The audio is never saved.',
    answered: 'She answered',
    face: 'Face',
    answeredNote:
      'Written in character by a language model on your PC, spoken in her own voice, with what she remembers about you.',
  },
  demo: [
    {
      you: 'Umi, open Steam',
      heard: 'umi, open steam',
      umi: 'Opening Steam! Don’t stay up until 3 again, ne~',
      action: 'Steam opened',
      mood: 'teasing',
      didTitle: 'She searched your Start menu',
      didNote:
        'She matched the name and opened it. If Steam is already open, she brings its window to the front.',
      rows: [
        { label: 'Steam', state: 'Opened', hit: true },
        { label: 'Stardew Valley', state: 'Not a match', hit: false },
        { label: 'Spotify', state: 'Not a match', hit: false },
      ],
    },
    {
      you: 'Mute my mic for 20 minutes',
      heard: 'mute my mic for twenty minutes',
      umi: 'Done. Your mic is off for 20 minutes. Go get a snack!',
      action: 'Mic muted for 20 min',
      mood: 'happy',
      didTitle: 'She changed your Windows sound',
      didNote:
        'Nothing hears the room while you’re away. Click her window and it comes back early.',
      rows: [
        { label: 'Microphone', state: 'Muted', hit: true },
        { label: 'Unmutes by itself', state: 'In 20 minutes', hit: false },
        { label: 'Volume', state: 'Unchanged', hit: false },
      ],
    },
    {
      you: 'Apaga la PC',
      heard: 'apaga la pc',
      umi: '¿Seguro? Dime que sí y la apago en 30 segundos.',
      action: 'Waiting for your yes',
      mood: 'worried',
      didTitle: 'She held it for your yes',
      didNote: 'Turning off the PC and closing Steam or Epic always wait for your answer.',
      rows: [
        { label: 'Shutdown', state: 'Waiting', hit: true },
        { label: 'You say “sí”', state: '30 s countdown', hit: false },
        { label: 'You say “cancela”', state: 'Nothing happens', hit: false },
      ],
    },
    {
      you: 'Close all windows',
      heard: 'close all windows',
      umi: 'Tidying up your room~ Everything’s closed.',
      action: 'All windows closed',
      mood: 'happy',
      didTitle: 'She closed your open windows',
      didNote: 'Every app window closes, except her own.',
      rows: [
        { label: 'Brave', state: 'Closed', hit: true },
        { label: 'Discord', state: 'Closed', hit: true },
        { label: 'Umi', state: 'Kept open', hit: false },
      ],
    },
    {
      you: 'Remember my exam?',
      heard: 'remember my exam?',
      umi: 'Of course! You passed on Tuesday, and I’m still proud of you.',
      action: 'From her memory',
      mood: 'affectionate',
      didTitle: 'She looked in her memory',
      didNote: 'Her memory is a file on your PC. Say “forget that” and it’s gone.',
      rows: [
        { label: 'Passed the exam on Tuesday', state: 'Found', hit: true },
        { label: 'Was nervous the night before', state: 'Related', hit: false },
        { label: 'Likes cozy games', state: 'Not related', hit: false },
      ],
    },
  ],
  custom: {
    title: 'Or make her someone else entirely.',
    lead: 'Umi is the first companion. We also build companions to order: your character, your languages, your voice, on your PC.',
    steps: [
      {
        title: 'Tell us who she is',
        body: 'Name, personality, what she likes and dislikes, how she talks, which languages she speaks, how she looks.',
      },
      {
        title: 'We build and tune her',
        body: 'We write her character, design her voice, rig her Live2D model and test her in long conversations until she stays herself.',
      },
      {
        title: 'Install her and say hi',
        body: 'One installer for Windows. After the first download she never needs the internet again.',
      },
    ],
  },
  openSource: {
    title: 'Open source, every line of her.',
    body: "Umi's code is public on GitHub. You can read exactly what she does on your PC, build her yourself for free, or change her however you like. Buying gets you the ready-to-run installer, help setting her up and the custom companions we make.",
    link: 'See the code on GitHub',
  },
  pricing: {
    title: "Pay once. She's yours.",
    umi: {
      name: 'Umi',
      price: '$29',
      body: 'One-time purchase for the ready-to-run installer, with every update to this version. The code stays free on GitHub.',
      points: [
        'Voice, face, memory and app control',
        'Spanish and English',
        'Pauses by herself while you game',
      ],
      cta: 'Join the waitlist',
    },
    custom: {
      name: 'Your own companion',
      price: 'From $499',
      body: 'Made to order. Quoted after we hear who she (or he) should be.',
      points: [
        'Everything in Umi',
        'Custom character, voice and Live2D model',
        'The languages you choose',
      ],
      cta: 'Ask for a quote',
    },
    specs: {
      title: 'Will my PC run her?',
      rows: [
        { term: 'System', value: 'Windows 11' },
        { term: 'Graphics', value: 'NVIDIA card with 12 GB of memory' },
        { term: 'Memory', value: '16 GB of RAM' },
        { term: 'Disk', value: '[DISK SPACE] free' },
      ],
      note: "She uses most of your graphics card while she's awake, which is why she pauses during games.",
    },
  },
  quote: {
    title: 'Tell us who she should be.',
    lead: "Describe the companion you want and which languages she speaks. We'll reply by email with a quote. Nothing is charged until you agree to it.",
    name: 'Your name',
    email: 'Email',
    emailPlaceholder: 'you@example.com',
    description: 'Who should she (or he) be?',
    descriptionHint: 'Personality, how they talk, what they like, how they look.',
    languages: 'Languages',
    languagesPlaceholder: 'Spanish and English',
    submit: 'Send my request',
    sending: 'Sending…',
    sent: "Got it. We'll write back with a quote soon.",
    slow: 'The server is waking up. The first request can take up to a minute.',
    error: "We couldn't send your request. Check your connection and try again.",
  },
  privacy:
    "We keep your email and request on our own server only to write back to you. We never share or sell them. Email us and we'll delete them.",
  waitlist: {
    title: 'Be first to meet her.',
    lead: "Umi is still being built. Leave your email and we'll write once, when she's ready to buy. No newsletter.",
    email: 'Email',
    placeholder: 'you@example.com',
    submit: 'Join the waitlist',
    joined: "You're on the list. She'll be happy to meet you, ne~",
    sending: 'Joining…',
    slow: 'The server is waking up. The first signup can take up to a minute.',
    error: "We couldn't add you to the list. Check your connection and try again.",
    honeypot: 'Leave this empty',
  },
  faq: {
    title: 'Questions',
    items: [
      {
        q: 'Does she need the internet?',
        a: 'Only to download her once. After that she works fully offline.',
      },
      {
        q: 'Is anything I say sent somewhere?',
        a: 'No. Your words, your voice and her memory of you stay on your PC. There is no account and no telemetry.',
      },
      {
        q: 'Will she slow down my games?',
        a: 'No. When a game from Steam, Epic, Riot or the Xbox app starts, she unloads herself and comes back when it closes.',
      },
      {
        q: "If she's open source, what am I paying for?",
        a: 'A one-click installer with every model set up for your PC, help if something breaks, and our time building custom companions. Building her yourself from GitHub stays free.',
      },
      {
        q: 'Can she do anything on my PC?',
        a: 'Only the commands listed above, and only when you ask in your own words. She never runs anything on her own.',
      },
    ],
  },
  footer: {
    madeFor: 'Made for one PC at a time.',
    contact: 'hello@umi.example',
    source: 'Source on GitHub',
    live2d: 'This content uses sample data owned and copyrighted by Live2D Inc.',
  },
}
