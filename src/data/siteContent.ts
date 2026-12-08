export interface SampleStory {
  id: string;
  number: string;
  bookTitle: string;
  title: string;
  subtitle: string;
  readTime: string;
  setting: string;
  purchaseUrl?: string;
  purchaseLabel?: string;
  excerpt: string[];
  reflectionPrompt: string;
}

export interface CruiseProgram {
  code: string;
  title: string;
  format: string;
  summary: string;
}

export interface PublishedBook {
  id: string;
  statusTag: string;
  title: string;
  subtitle: string;
  creditLine: string;
  description: string;
  highlights: string[];
  coverImage: string;
  coverAlt: string;
  purchaseUrl: string;
  purchaseCta: string;
  sampleStoryId: string;
  isExternalPurchase: boolean;
}

export interface SignatureTopic {
  number: string;
  track: "Luxury Cruise & Hospitality" | "Corporate & Professional Development";
  title: string;
  description: string;
  bestFor: string;
  format: string;
}

export const YOUR_MOVE_PLATFORM = {
  eyebrow: "YOUR MOVE • Official Introduction Spring 2027",
  positioning:
    "Your Move is Carla Wilson's signature speaking and guest-enrichment platform, helping people navigate change with courage, emotional intelligence, purposeful rest, and decisive action.",
  campaignVision:
    "Uniting the website, forthcoming book, professional photography, speaking platform, media appearances, and New York Times Square showcase into one cohesive campaign.",
  timingStatement:
    "Spring 2027 marks the official introduction of YOUR MOVE and the next chapter of Carla Wilson's professional work, prioritizing excellence, alignment, and strategic timing over speed.",
  flexibilityNote:
    "These audience assignments are proposed recommendations, with full flexibility to customize each experience according to the client's needs.",
};

export const CREDENTIAL_METRICS = [
  {
    value: "30+ Years",
    label: "Corrections & Clinical MSW",
    detail: "Retired Washtenaw County Sheriff Corporal (1991 to 2016) & Master of Social Work",
  },
  {
    value: "Spring 2027",
    label: "YOUR MOVE Official Launch",
    detail: "Cohesive campaign uniting book, speaking platform, photography, media & Times Square",
  },
  {
    value: "6 Topics",
    label: "Signature Speaking Platform",
    detail: "Curated for luxury cruise hospitality, corporate stages, healthcare & wellness retreats",
  },
  {
    value: "Distinction",
    label: "Hardenian Evolution & GSHA",
    detail: "Inaugural Hardenian Gems Academy graduate continuing leadership work at GSHA Quality Services",
  },
];

export const CRUISE_SIGNATURE_TOPICS: SignatureTopic[] = [
  {
    number: "TOPIC 01",
    track: "Luxury Cruise & Hospitality",
    title: "The Next Chapter",
    description:
      "A warm, practical program for retirement, loss, identity shifts, and life redesign, guiding guests to step into what comes next with clarity and grace.",
    bestFor: "Luxury hospitality, alumni, and professional associations",
    format: "60-Min Enrichment Keynote",
  },
  {
    number: "TOPIC 02",
    track: "Luxury Cruise & Hospitality",
    title: "What Does Courage Look Like Now?",
    description:
      "For people facing fear, reinvention, or a new season: a reflective, energizing experience about moving forward without waiting to feel fearless.",
    bestFor: "Cruise guests, women's leadership, and transition audiences",
    format: "60-Min Main Theater & Q&A",
  },
  {
    number: "TOPIC 03",
    track: "Luxury Cruise & Hospitality",
    title: "The Art of Stillness",
    description:
      "Guided meditation and intentional rest for wellness retreats, cruise programming, and leadership experiences that need a restorative close.",
    bestFor: "Wellness retreats, cruise programming, and leadership closings",
    format: "45 to 75-Min Guided Session",
  },
];

export const CORPORATE_SIGNATURE_TOPICS: SignatureTopic[] = [
  {
    number: "TOPIC 04",
    track: "Corporate & Professional Development",
    title: "Your Life Is Your Data",
    description:
      "A practical emotional-intelligence session on recognizing patterns, regulating responses, and making clearer decisions under everyday pressure.",
    bestFor: "Corporate, healthcare, and professional-development audiences",
    format: "60-Min Keynote or Workshop",
  },
  {
    number: "TOPIC 05",
    track: "Corporate & Professional Development",
    title: "The Psychology of High Performance",
    description:
      "Carla translates lessons from elite-performance environments into everyday leadership, resilience, and self-management.",
    bestFor: "Executive teams, leadership conferences, and organizations",
    format: "60-Min Leadership Keynote",
  },
  {
    number: "TOPIC 06",
    track: "Corporate & Professional Development",
    title: "Beyond Survival",
    description:
      "For caregivers, service professionals, and leaders who are ready to move from constant coping toward sustainable well-being and fulfillment.",
    bestFor: "Caregivers, healthcare, public service, and mission-driven leaders",
    format: "60 to 75-Min Interactive Program",
  },
];

export const LEGACY_CHAMPIONS = [
  {
    name: "Greg Harden",
    role: "Founder, Hardenian Gems Academy",
    note: "Legendary University of Michigan counselor & performance strategist",
  },
  {
    name: "Tom Brady",
    role: "7x Super Bowl Champion",
    note: "Mentored by Greg Harden from Ann Arbor to NFL history",
  },
  {
    name: "Michael Phelps",
    role: "23x Olympic Gold Medalist",
    note: "Most decorated Olympian of all time, guided in personal mastery",
  },
  {
    name: "Desmond Howard",
    role: "Heisman Trophy Winner",
    note: "Super Bowl XXXI MVP & ESPN College GameDay analyst",
  },
  {
    name: "Warde Manuel",
    role: "U of M Athletic Director",
    note: "Championing discipline, truth, growth, and athletic leadership",
  },
];

export const SELF_MASTERY_PILLARS = [
  {
    index: "01",
    name: "Self-Awareness",
    line: "Recognizing the thought patterns shaping every decision before you make a move.",
  },
  {
    index: "02",
    name: "Self-Regulation",
    line: "Replacing reactive impulse with calm breath, steady posture, and deliberate timing.",
  },
  {
    index: "03",
    name: "Empathy",
    line: "Listening beneath surface conflict to build respectful, durable human connection.",
  },
  {
    index: "04",
    name: "Relationship Management",
    line: "Holding clear boundaries where protecting your peace creates genuine freedom.",
  },
  {
    index: "05",
    name: "Purpose",
    line: "Turning lived adversity into disciplined service, clarity, and daily direction.",
  },
];

export const PUBLISHED_BOOKS: PublishedBook[] = [
  {
    id: "what-if-im-right",
    statusTag: "AVAILABLE ON AMAZON",
    title: "What If I'm Right?",
    subtitle: "A Book That Celebrates Spiritual Intuition",
    creditLine: "By Carla Wilson, MSW",
    description:
      "Drawing on her career inside correctional facilities and clinical social work, Carla explores spiritual intuition, faith, recovery, and reclaiming personal power from toxic patterns.",
    highlights: [
      "Featured inside Carla's official Washtenaw County Sheriff retirement shadowbox",
      "Practical guidance for individuals, families, and criminal justice professionals",
      "Paperback and digital editions available right now on Amazon",
    ],
    coverImage: "/images/cover-what-if-im-right.webp",
    coverAlt: "Book cover of What If I'm Right?: A Book That Celebrates Spiritual Intuition by Carla Wilson, MSW",
    purchaseUrl: "https://a.co/d/0btsX1XG",
    purchaseCta: "Purchase on Amazon",
    sampleStoryId: "spiritual-intuition",
    isExternalPurchase: true,
  },
  {
    id: "serving-productive-time",
    statusTag: "CONTRIBUTING AUTHOR & EDITOR",
    title: "Serving Productive Time",
    subtitle: "Stories, Poems, and Tips to Inspire Positive Change",
    creditLine: "By Tom Lagana • Contributing Author & Editor: Carla Bragg Wilson",
    description:
      "Credited under her full name Carla Bragg Wilson, Carla served as contributing author and editor of this widely respected correctional transformation volume, sharing how guided meditation and creative visualization de-escalate conflict and rebuild lives.",
    highlights: [
      "Documents Carla's pioneering guided meditation work at Washtenaw County Jail",
      "Used across re-entry programs, correctional libraries, and counseling circles",
      "Available via Amazon and national book retailers",
    ],
    coverImage: "/images/cover-serving-productive-time.webp",
    coverAlt: "Book cover of Serving Productive Time featuring contributing author and editor Carla Bragg Wilson with Tom Lagana",
    purchaseUrl: "https://www.amazon.com/dp/0974998207",
    purchaseCta: "View on Amazon",
    sampleStoryId: "productive-time-meditation",
    isExternalPurchase: true,
  },
  {
    id: "your-move-forthcoming",
    statusTag: "FORTHCOMING RELEASE • NYC TIMES SQUARE FEATURE",
    title: "Heal Your Thoughts. Change Your Life.",
    subtitle: "From Survival to Self-Mastery · Master Emotional Intelligence · Live Life Unapologetically",
    creditLine: "By Carla Wilson, MSW",
    description:
      "Carla's newest manuscript is in production with her publishing and book marketing team ahead of its upcoming release and New York Times Square showcase. Drawing on three decades of frontline clinical work, it guides readers from survival to self-mastery through emotional intelligence and unapologetic purpose.",
    highlights: [
      "From Survival to Self-Mastery: Master Emotional Intelligence & Live Life Unapologetically",
      "Scheduled for a New York Times Square billboard showcase (footage coming soon)",
      "Read early chapter samples below or reserve bulk event and cruise copies",
    ],
    coverImage: "/images/cover-heal-your-thoughts.webp",
    coverAlt: "Book cover of Heal Your Thoughts. Change Your Life.: From Survival to Self-Mastery by Carla Wilson, MSW featuring the marble and gold Queen chess piece",
    purchaseUrl: "/contact",
    purchaseCta: "Reserve Pre-Order & Event Copies",
    sampleStoryId: "queens-position",
    isExternalPurchase: false,
  },
];

export const SAMPLE_STORIES: SampleStory[] = [
  {
    id: "spiritual-intuition",
    number: "CHAPTER SAMPLE 01",
    bookTitle: "What If I'm Right?: A Book That Celebrates Spiritual Intuition",
    title: "Listening to the Quiet Voice Before the Storm",
    subtitle: "From What If I'm Right?: A Book That Celebrates Spiritual Intuition (By Carla Wilson, MSW)",
    readTime: "3 min sample",
    setting: "Spiritual Intuition & Personal Power",
    purchaseUrl: "https://a.co/d/0btsX1XG",
    purchaseLabel: "Buy What If I'm Right? on Amazon",
    excerpt: [
      "Every one of us has experienced that quiet inner nudge that arrives before logic finishes its argument. You walk into a room, a relationship, or a crossroads, and something deep in your spirit whispers the truth. Too often, we talk ourselves out of what we already know.",
      "Working inside corrections and clinical recovery showed me what happens when good people silence their spiritual intuition to keep the peace or fit someone else's script. When you override your inner compass, you hand the steering wheel of your life to confusion.",
      "What if that still voice inside you is right? Honoring your spiritual intuition is not arrogance; it is alignment. The moment you trust the wisdom placed inside you, the chains of codependency and self-doubt begin to open.",
    ],
    reflectionPrompt:
      "Where in your life has your quiet inner intuition been telling you a truth that you are finally ready to trust?",
  },
  {
    id: "productive-time-meditation",
    number: "CHAPTER SAMPLE 02",
    bookTitle: "Serving Productive Time (Contributing Author & Editor: Carla Bragg Wilson)",
    title: "Guided Visualization Behind Locked Doors",
    subtitle: "From Serving Productive Time (Tom Lagana • Contributing Author & Editor: Carla Bragg Wilson)",
    readTime: "4 min sample",
    setting: "Guided Meditation & Correctional Transformation",
    purchaseUrl: "https://www.amazon.com/dp/0974998207",
    purchaseLabel: "View Serving Productive Time on Amazon",
    excerpt: [
      "During my twenty-five years as a Corporal with the Washtenaw County Sheriff's Office, people asked how guided meditation could possibly belong inside a county jail. Yet nowhere on earth is the human nervous system under louder pressure than behind steel doors.",
      "When I guided incarcerated men and women to close their eyes, breathe slowly, and visualize a calm sanctuary where they were safe, respected, and whole, the entire temperature of the room changed. Anger lost its grip. Shoulders dropped. Clarity returned.",
      "You can serve time, or you can make time serve your growth. Whether a person is behind concrete walls or trapped in the invisible walls of daily stress, guided stillness proves that your mind remains a sanctuary you can enter at will.",
    ],
    reflectionPrompt:
      "Close your eyes for three slow breaths and picture a place where your spirit feels completely unhurried and safe.",
  },
  {
    id: "queens-position",
    number: "CHAPTER SAMPLE 03",
    bookTitle: "Forthcoming Release: Heal Your Thoughts. Change Your Life.",
    title: "The Queen's Position: Strategy Over Emotion",
    subtitle: "Early Manuscript Preview • Slated for New York Times Square Feature",
    readTime: "3 min sample",
    setting: "Emotional Intelligence & Self-Mastery",
    purchaseUrl: "/contact",
    purchaseLabel: "Request Pre-Order Notification",
    excerpt: [
      "On a chessboard, the Queen is the single piece capable of moving any distance forward, backward, sideways, or diagonally. Yet her strength means nothing if she moves in panic. One rushed reaction into an unguarded square costs the entire game.",
      "She remembered who she was, and the game changed. For three decades, I watched brilliant, capable people hand away their power in five seconds of unexamined emotion. Somebody pushed a button, old hurt answered the call, and before a single breath entered their lungs, they made a move they spent years trying to undo.",
      "Self-mastery begins in the quiet three seconds before your hand touches the piece. When you still the mind first, nobody else gets to dictate where you land next. Heal the thought, steady the breath, and choose your square on purpose.",
    ],
    reflectionPrompt:
      "Where in your life right now is an old emotion asking you to rush a move that deserves calm strategy?",
  },
  {
    id: "carrying-the-torch",
    number: "CHAPTER SAMPLE 04",
    bookTitle: "Forthcoming Manuscript: Beyond Survival & Hardenian Mastery",
    title: "Practice Controlling the One Person You Can Control",
    subtitle: "Carrying Forward the Hardenian Standard at GSHA Quality Services",
    readTime: "4 min sample",
    setting: "Legacy & Performance Mindset",
    purchaseUrl: "/contact",
    purchaseLabel: "Inquire for Speaking & Group Workshops",
    excerpt: [
      "When Greg Harden looked across a room at an Olympic swimmer, a championship quarterback, or a community leader, he never started with trophies. He started with the person behind the performance. Can you tell yourself the truth? Can you bet on yourself without apology?",
      "Graduating with distinction in the inaugural Hardenian Gems Academy cohort and stepping into Greg's role at GSHA Quality Services affirmed a truth I had lived for decades: excellence and emotional healing belong in the very same conversation.",
      "You cannot control headlines, weather, critics, or other people's choices. The single person on earth within your authority is staring back from your mirror. Train that person in truth, kindness, and discipline, and every room you enter changes.",
    ],
    reflectionPrompt:
      "If you treated yourself today like someone worthy of championship care, what is the first promise you would keep?",
  },
];

export const BROADCAST_TOPICS = [
  {
    outletType: "Network News & Cable (CNN, MSNBC, National Morning Desks)",
    headline: "Accountability, Justice & Re-Entry: What 25+ Years at Washtenaw County Sheriff & MSW Reveals",
    angle:
      "Clear, grounded commentary from a retired Sheriff Corporal and MSW on justice reform, behavioral accountability, trauma recovery, and what truly helps individuals rebuild.",
  },
  {
    outletType: "Leadership, Resilience & High-Performance Features",
    headline: "The Psychology of High Performance: Strengthening the Person Behind the Role",
    angle:
      "How Carla translates lessons from elite-performance environments and her Hardenian training into everyday leadership, emotional resilience, and self-management.",
  },
  {
    outletType: "Wellness, Publishing & NYC Times Square Spotlight",
    headline: "Guided Stillness & Spiritual Intuition: Moving From Survival to Self-Mastery",
    angle:
      "Why seasoned professionals burn out when they rely on grit alone, and how guided breath, spiritual intuition, and emotional regulation restore clarity.",
  },
];
