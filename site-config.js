/**
 * ============================================================================
 * BEST DAY COUNSELING — EASY SITE CONFIGURATION
 * ============================================================================
 * Edit this file directly on GitHub.com (click the pencil icon) to update
 * the website. Any saved changes publish automatically via GitHub Pages.
 * ============================================================================
 */

window.SITE_CONFIG = {
  // --------------------------------------------------------------------------
  // 1. "I'M FULL" ANNOUNCEMENT BANNER
  //    Change `isFull` from true to false to hide the top banner when openings
  //    become available. (Leaves the contact form and buttons unchanged.)
  // --------------------------------------------------------------------------
  availabilityBanner: {
    isFull: true,
    message:
      "Alexis is currently full and not accepting new clients at this time. Please fill out the contact form below to be notified of future openings.",
  },

  // --------------------------------------------------------------------------
  // 2. PRACTICE & CONTACT DETAILS
  // --------------------------------------------------------------------------
  practice: {
    name: "Best Day Counseling",
    clinicianName: "Alexis Irene",
    credentials: "MA, LPC (NJ & PA), NCC",
    email: "alexis@bestdaycounseling.org",
    location: "Virtual Telehealth across New Jersey and Pennsylvania",
    headshotFile: "bdc_headshot.PNG",
    headshotAlt: "Alexis Irene, MA, LPC (NJ & PA), NCC — Best Day Counseling",
    // Free Web3Forms key so the contact form emails alexis@bestdaycounseling.org.
    // Get a free key in 30 seconds at https://web3forms.com and paste it below:
    web3formsAccessKey: "973b85d7-ec95-4ccb-98f7-71ecef937604",
  },

  // --------------------------------------------------------------------------
  // 3. TOP INTRO / HERO SECTION
  //    Wrap any word or phrase in *asterisks* to give it a soft blush highlight.
  // --------------------------------------------------------------------------
  hero: {
    scriptGreeting: "welcome in",
    headline:
      "A warm, grounded space to feel *heard*, become *present*, and make room for your *best days*.",
    subheadline:
      "Evidence-based virtual counseling across New Jersey and Pennsylvania for individuals, parents, and expecting parents navigating anxiety, anger, trauma, grief, perinatal and motherhood transitions, ADHD, self-esteem, and Not-Parent Expected (NPE) family DNA discoveries—helping you quiet the overwhelm, set healthy boundaries, and feel more present in your daily life.",
    primaryCta: "Request a Consultation",
    secondaryCta: "Explore Services",
  },

  // --------------------------------------------------------------------------
  // 4. ABOUT SECTION
  // --------------------------------------------------------------------------
  about: {
    scriptEyebrow: "meet your therapist",
    heading: "Hi, I’m Alexis Irene.",
    subheading: "Licensed Professional Counselor · MA, LPC (NJ & PA), NCC",
    paragraphs: [
      "Reaching out for support takes courage—especially when you’re used to holding everything together on your own. At Best Day Counseling, my goal is to offer a calm, collaborative space where you can exhale, show up honestly, and work through life’s heaviest seasons without judgment.",
      "I hold a Master’s degree in Counseling from The College of New Jersey and am a Licensed Professional Counselor (LPC) in New Jersey and Pennsylvania as well as a National Certified Counselor (NCC). Alongside general mental health care, I have advanced training in perinatal mental health, fertility and motherhood transitions, and supporting clients through Not-Parent Expected (NPE) and family DNA discoveries.",
      "My approach blends warmth and practicality—drawing from Acceptance and Commitment Based Therapy (ACT), Cognitive Behavioral Therapy (CBT), Dialectical Behavior Therapy (DBT), Mindfulness-Based Cognitive Therapy, and trauma-informed care—so our sessions feel both deeply supportive and genuinely useful in your day-to-day life.",
    ],
    highlights: [
      { label: "Credentials", value: "MA, LPC (NJ & PA), NCC" },
      { label: "Education", value: "The College of New Jersey" },
      { label: "Format", value: "NJ and PA Telehealth" },
    ],
  },

  // --------------------------------------------------------------------------
  // 5. SERVICES & POPULATIONS SERVED
  // --------------------------------------------------------------------------
  services: {
    scriptEyebrow: "how we can work together",
    heading: "Services & Areas of Focus",
    intro:
      "Every person’s story is different. Together, we tailor virtual sessions around what matters most to you—at a pace that feels steady and respectful.",
    specialties: [
      {
        title: "Anxiety, Anger & Overwhelm",
        description:
          "Practical tools to calm racing thoughts, navigate frustration and burnout, and feel grounded in the present moment.",
      },
      {
        title: "Perinatal, Fertility & Motherhood",
        description:
          "Compassionate, specialized support through trying to conceive, pregnancy, postpartum emotions, and the identity shift of parenthood.",
      },
      {
        title: "Trauma, Grief & Life Transitions",
        description:
          "Trauma-informed care to help you process painful experiences, honor loss, and find steadiness during major changes.",
      },
      {
        title: "Self-Esteem, Boundaries & ADHD",
        description:
          "Building self-trust, navigating executive-function overwhelm, and learning to set clear, guilt-free boundaries in your relationships.",
      },
      {
        title: "Not-Parent Expected / Family DNA Surprises",
        description:
          "A thoughtful, specialized space to process unexpected DNA or paternity discoveries, family secrets, and shifting personal identity.",
        linksToNpeTab: true,
      },
      {
        title: "Depression & Emotional Regulation",
        description:
          "Evidence-based strategies to gently lift heaviness, reconnect with meaning, and strengthen everyday emotional balance.",
      },
    ],
    npeSpotlight: {
      eyebrow: "Specialized Support",
      title: "Not-Parent Expected (NPE) & Family DNA Surprises",
      lead:
        "Discovering through a DNA test or family revelation that one or both of your parents is not who you believed them to be can shake the very foundation of your identity. You do not have to untangle that shock alone.",
      paragraphs: [
        "An NPE discovery often brings a complex mix of grief, anger, confusion, relief, and disorientation—all at once. Friends or family members may not fully grasp why it feels so destabilizing, or you may feel caught between protecting others’ feelings and honoring your own truth.",
        "In our work together, you have a steady, informed space where you never have to explain what an NPE experience is. We move at your pace as you process the discovery, navigate boundaries with biological and raised family, and integrate your story in a way that feels grounded and authentic to you.",
      ],
      themesTitle: "Common Themes We Explore Together",
      themes: [
        "Identity shock & redefining who you are",
        "Ambiguous grief & loss of your assumed history",
        "Navigating secrecy, silence, or loyalty binds",
        "Deciding whether—and how—to reach out to biological family",
        "Setting boundaries with raised and biological relatives",
        "Rebuilding self-trust after long-held family secrets",
      ],
      ctaText: "Schedule an NPE Consultation",
    },
    populationsTitle: "Populations Served",
    populations: [
      "Individuals",
      "Adults",
      "Parents & Expecting Parents",
      "NPE & DNA Discovery Community",
      "LGBTQIA+ Affirming",
    ],
    approachesTitle: "Therapeutic Approaches",
    approaches: [
      "Acceptance and Commitment Based Therapy (ACT)",
      "Cognitive Behavioral Therapy (CBT)",
      "Dialectical Behavior Therapy (DBT)",
      "Mindfulness-Based Cognitive Therapy",
      "Trauma-Informed Care",
    ],
  },

  // --------------------------------------------------------------------------
  // 6. PAYMENT & INSURANCE
  //    In-network plans are displayed first, before any pricing.
  // --------------------------------------------------------------------------
  rates: {
    scriptEyebrow: "insurance & investment",
    heading: "Payment & Insurance",
    intro:
      "Clear, transparent coverage and pricing details so you know what to expect before your first virtual session.",
    inNetworkHeading: "In-Network Insurance Accepted",
    inNetworkIntro:
      "Best Day Counseling is currently in-network with the following insurance plans. Please reach out to verify your specific plan benefits and copay before getting started:",
    inNetworkPlans: [
      "Aetna",
      "Amerihealth",
      "Blue Cross/Blue Shield",
      "Horizon",
      "Optum",
    ],
    sessionFees: [
      {
        label: "Initial Consultation (15 min)",
        price: "Complimentary",
        note: "A brief phone or video call to see if we’re a good fit.",
      },
      {
        label: "Initial Intake Session",
        price: "$250",
        note: "Comprehensive first session to understand your history and goals.",
      },
      {
        label: "Individual Therapy Session",
        price: "$175",
        note: "Standard 50–60 minute individual virtual counseling session.",
      },
    ],
    paymentMethods:
      "Major credit and debit cards, as well as HSA and FSA cards, are accepted.",
    insuranceHeading: "Out-of-Network & Good Faith Estimate",
    insuranceParagraphs: [
      "If your plan is not listed above, you may still be able to use out-of-network benefits. I am happy to provide a monthly Superbill that you can submit to your insurance provider for potential reimbursement.",
      "Many clients receive partial reimbursement depending on their individual plan benefits.",
    ],
    goodFaithEstimate:
      "Under the No Surprises Act, you have the right to receive a Good Faith Estimate explaining how much your mental health care will cost. Please feel free to ask for one at any time.",
  },

  // --------------------------------------------------------------------------
  // 7. READING RECS
  //    Minimalist list grouped by topic with full book titles.
  // --------------------------------------------------------------------------
  books: {
    scriptEyebrow: "on my shelf",
    heading: "Reading Recommendations",
    intro:
      "A few thoughtful reads I often share with clients. Click any title to learn more.",
    groups: [
      {
        topic: "Healing, Trauma & Self-Discovery",
        items: [
          {
            title:
              "What My Bones Know: A Memoir of Healing from Complex Trauma",
            author: "Stephanie Foo",
            url: "https://www.goodreads.com/search?q=What+My+Bones+Know+Stephanie+Foo",
          },
          {
            title:
              "No Bad Parts: Healing Trauma and Restoring Wholeness with the Internal Family Systems Model",
            author: "Richard C. Schwartz",
            url: "https://www.goodreads.com/search?q=No+Bad+Parts+Richard+Schwartz",
          },
          {
            title: "Inheritance: A Memoir of Genealogy, Paternity, and Love",
            author: "Dani Shapiro",
            url: "https://www.goodreads.com/search?q=Inheritance+Dani+Shapiro",
          },
          {
            title:
              "Will I Ever Be Good Enough? Healing the Daughters of Narcissistic Mothers",
            author: "Karyl McBride",
            url: "https://www.goodreads.com/book/show/2133999.Will_I_Ever_Be_Good_Enough_Healing_the_Daughters_of_Narcissistic_Mothers",
          },
          {
            title:
              "The Deepest Well: Healing the Long-Term Effects of Childhood Adversity",
            author: "Nadine Burke Harris",
            url: "https://www.goodreads.com/book/show/33413909-the-deepest-well",
          },
        ],
      },
      {
        topic: "Parenting & Motherhood",
        items: [
          {
            title:
              "Good Moms Have Scary Thoughts: A Healing Guide to the Secret Fears of New Mothers",
            author: "Karen Kleiman",
            url: "https://www.goodreads.com/search?q=Good+Moms+Have+Scary+Thoughts+Karen+Kleiman",
          },
          {
            title:
              "Good Inside: A Guide to Becoming the Parent You Want to Be",
            author: "Dr. Becky Kennedy",
            url: "https://www.goodreads.com/book/show/59627738-good-inside",
          },
          {
            title:
              "Raising Girls Who Like Themselves: In a World That Tells Them They’re Flawed",
            author: "Kasey Edwards & Christopher Scanlon",
            url: "https://www.goodreads.com/book/show/56291695-raising-girls-who-like-themselves",
          },
        ],
      },
      {
        topic: "ADHD & Understanding Your Mind",
        items: [
          {
            title:
              "Scattered Minds: The Origins and Healing of Attention Deficit Disorder",
            author: "Gabor Maté",
            url: "https://www.goodreads.com/book/show/39899253-scattered-minds",
          },
        ],
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 8. CONTACT SECTION
  // --------------------------------------------------------------------------
  contact: {
    scriptEyebrow: "let’s connect",
    heading: "Get in Touch",
    intro:
      "Have a question or ready to schedule a complimentary 15-minute consultation? Send a note below and I’ll respond within 1–2 business days.",
    privacyNote:
      "Privacy Notice: Please do not include sensitive clinical, medical, or confidential details in this form, as email and web forms are not guaranteed to be HIPAA-secure. If you are experiencing a mental health emergency, please call or text 988 or go to your nearest emergency room.",
  },
};
