import type { LandingContent } from "./types";

const home = { name: "Home", path: "/" };
const innova = { name: "Innova", path: "/innova" };

export const innovaHub: LandingContent = {
  path: "/innova",
  meta: {
    title: "Innova Rental in Bangalore | Innova Crysta & Hycross with Driver",
    description:
      "Book a Toyota Innova Crysta or Innova Hycross with driver in Bangalore for airport transfers, local use and outstation trips. Compare both and check availability.",
  },
  breadcrumbs: [home, innova],
  eyebrow: "Toyota Innova Crysta & Hycross",
  h1: "Innova Rental in Bangalore, With Driver",
  intro:
    "The Toyota Innova is the vehicle most Bangalore families ask for first — and for good reason. Three rows of proper seats, dedicated rear air-conditioning and a calm, steady ride make it the most comfortable way for six or seven people to travel together, whether across the city or across the state.",
  art: "mpv",
  whatsappMessage: "Hi RV Cabs, I want to book an Innova in Bangalore.",
  formVehicle: "Innova Crysta",
  track: { kind: "vehicle", vehicle: "innova" },
  primaryCta: "Book an Innova",
  facts: [
    { label: "Models", value: "Crysta and Hycross" },
    { label: "Passengers", value: "6–7 plus driver" },
    { label: "Use", value: "Local, airport, outstation" },
  ],
  sections: [
    {
      heading: "Why the Innova is the default family car for travel",
      body: [
        "Most seven-seaters treat the third row as an afterthought. The Innova does not. Adults can sit in the back on a long drive, rear AC vents keep every row cool, and the cabin stays quiet at highway speeds. For trips with elders, children and a full day on the road, that comfort is worth it.",
      ],
      bullets: [
        "Captain-seat (7-seater) or bench (8-seater) layouts, depending on the vehicle",
        "Rear air-conditioning for second and third rows",
        "Comfortable over long distances and on ghat roads",
        "Boot space depends on how many seats are in use — share your bag count",
      ],
    },
    {
      heading: "Crysta or Hycross: which should you book?",
      body: [
        "The Innova Crysta is the tried-and-tested choice, known for its sturdy build and relaxed highway manners. The Innova Hycross is the newer generation, with a more modern cabin and a notably quieter, smoother drive. Both carry the same number of people comfortably — choose Hycross if you want the newer experience, or Crysta if availability on your date is the priority.",
      ],
    },
  ],
  idealFor: [
    { title: "Outstation family trips", text: "Coorg, Ooty, Chikmagalur and temple circuits in comfort." },
    { title: "Airport transfers", text: "A family of five with suitcases, in one vehicle." },
    { title: "Local full-day use", text: "Weddings, functions and visiting relatives across Bangalore." },
    { title: "Corporate guests", text: "A respected, comfortable choice for client travel." },
  ],
  faqs: [
    {
      q: "How many people can travel in an Innova?",
      a: "An Innova carries six or seven passengers plus the driver, depending on whether it has captain seats or a bench in the middle row.",
    },
    {
      q: "Can I choose between Crysta and Hycross?",
      a: "Yes. Tell us your preference when you enquire and we will confirm which model is available for your dates.",
    },
    {
      q: "Is the Innova good for long trips?",
      a: "It is one of the most comfortable vehicles for long trips in India, thanks to its supportive seats, rear AC and stable ride.",
    },
    {
      q: "How is an Innova fare calculated?",
      a: "It depends on the model, the trip type (local package or outstation kilometres), duration, and route charges such as tolls, parking and permits. We share a full quote before you confirm.",
    },
  ],
  related: [
    { label: "Innova Crysta", href: "/innova/crysta", description: "The proven long-distance favourite." },
    { label: "Innova Hycross", href: "/innova/hycross", description: "The newer, quieter generation." },
    { label: "Innova for Outstation", href: "/innova/outstation", description: "Plan a trip beyond Bangalore." },
    { label: "Innova Local Rental", href: "/innova/local", description: "Hourly and full-day use in the city." },
  ],
  serviceType: "Toyota Innova rental with driver",
};

export const innovaPages: Record<string, LandingContent> = {
  crysta: {
    path: "/innova/crysta",
    meta: {
      title: "Innova Crysta Booking in Bangalore | Crysta on Rent with Driver",
      description:
        "Book a Toyota Innova Crysta with driver in Bangalore. Spacious 7-seater for family trips, airport transfers and outstation tours. Check availability on WhatsApp.",
    },
    breadcrumbs: [home, innova, { name: "Innova Crysta", path: "/innova/crysta" }],
    eyebrow: "Toyota Innova Crysta",
    h1: "Innova Crysta on Rent in Bangalore",
    intro:
      "The Innova Crysta has earned its reputation on India's highways. It is sturdy, spacious and composed over long distances, which is why it remains the first choice for many families planning a trip out of Bangalore.",
    art: "mpv",
    whatsappMessage: "Hi RV Cabs, I want to book an Innova Crysta in Bangalore.",
    formVehicle: "Innova Crysta",
    track: { kind: "vehicle", vehicle: "innova-crysta" },
    primaryCta: "Book Innova Crysta",
    facts: [
      { label: "Seating", value: "7 or 8 seat layouts" },
      { label: "Rear AC", value: "Yes" },
      { label: "Strength", value: "Long-distance comfort" },
    ],
    sections: [
      {
        heading: "What makes the Crysta a road-trip favourite",
        body: [
          "The Crysta's body-on-frame construction and well-cushioned suspension take broken patches and ghat roads in their stride. Its strong engine means overtaking on two-lane highways is relaxed, and passengers in every row get proper seats rather than fold-down jump seats.",
        ],
        bullets: [
          "Captain seats in the middle row on 7-seater layouts — easy access to the back",
          "Roof-mounted AC vents for the rear rows",
          "Comfortable for full-day drives to Ooty, Coorg, Goa or Hyderabad",
        ],
      },
      {
        heading: "Luggage with a full cabin",
        body: [
          "With all seven seats in use, boot space is modest — enough for soft bags and a few cabin suitcases. For a full group with large suitcases, ask about a roof carrier, or consider a Tempo Traveller.",
        ],
      },
    ],
    idealFor: [
      { title: "Hill-station trips", text: "Confident and comfortable on the climbs to Ooty and Coorg." },
      { title: "Temple tours", text: "Comfortable seating for elders on long pilgrimage routes." },
      { title: "Airport runs with family", text: "Everyone and their bags in a single trip." },
    ],
    faqs: [
      {
        q: "Is the Innova Crysta a 7-seater or 8-seater?",
        a: "Both layouts exist. The 7-seater has two captain seats in the middle row; the 8-seater has a bench. Tell us your preference and we will confirm what is available.",
      },
      {
        q: "Can I book an Innova Crysta for one day only?",
        a: "Yes. You can book a Crysta for local hourly packages, a full day or an outstation trip.",
      },
    ],
    related: [
      { label: "Innova Hycross", href: "/innova/hycross", description: "Compare with the newer Innova." },
      { label: "Innova for Outstation", href: "/innova/outstation", description: "Plan your trip beyond Bangalore." },
      { label: "Airport Pickup and Drop", href: "/services/airport-transfer", description: "Family airport transfers." },
    ],
    serviceType: "Innova Crysta rental with driver",
  },

  hycross: {
    path: "/innova/hycross",
    meta: {
      title: "Innova Hycross Rental in Bangalore | Book Hycross with Driver",
      description:
        "Rent the Toyota Innova Hycross with driver in Bangalore — a quieter, more modern 7-seater for families, executives and outstation trips. Enquire for availability.",
    },
    breadcrumbs: [home, innova, { name: "Innova Hycross", path: "/innova/hycross" }],
    eyebrow: "Toyota Innova Hycross",
    h1: "Innova Hycross Rental in Bangalore",
    intro:
      "The Innova Hycross is the newest generation of Toyota's people carrier. It keeps everything families love about the Innova — three usable rows and plenty of space — and adds a more modern cabin and a noticeably quieter, smoother drive.",
    art: "mpv",
    whatsappMessage: "Hi RV Cabs, I want to book an Innova Hycross in Bangalore.",
    formVehicle: "Innova Hycross",
    track: { kind: "vehicle", vehicle: "innova-hycross" },
    primaryCta: "Book Innova Hycross",
    facts: [
      { label: "Seating", value: "7 or 8 seat layouts" },
      { label: "Cabin", value: "Modern and quiet" },
      { label: "Best for", value: "Comfort-first travel" },
    ],
    sections: [
      {
        heading: "A more refined Innova",
        body: [
          "The Hycross rides on a newer platform that gives it a smoother, more car-like feel than earlier Innovas. The cabin is quieter on the highway and in stop-start city traffic, which makes long drives and late-night airport runs more relaxing for everyone on board.",
        ],
        bullets: [
          "Modern interior with a premium feel",
          "Quiet cabin — especially pleasant in Bangalore traffic",
          "Spacious second and third rows for adults",
        ],
      },
      {
        heading: "Who books the Hycross",
        body: [
          "Families who want the latest Innova for a special trip, corporate travellers receiving guests, and anyone who values a calm, quiet ride. Hycross availability can be more limited than Crysta, so enquire early for weekends and holidays.",
        ],
      },
    ],
    idealFor: [
      { title: "Executive travel", text: "A modern, quiet cabin for client and leadership travel." },
      { title: "Special family trips", text: "Anniversaries, milestone birthdays and holidays." },
      { title: "Late-night airport runs", text: "A calm ride after a long flight." },
    ],
    faqs: [
      {
        q: "What is the difference between Innova Crysta and Hycross?",
        a: "Both seat six or seven passengers comfortably. The Hycross is the newer generation, with a more modern cabin and a quieter, smoother ride; the Crysta is the proven, sturdy long-distance choice.",
      },
      {
        q: "Can I request a Hycross specifically?",
        a: "Yes. Mention Hycross when you enquire and we will confirm whether one is available for your date.",
      },
    ],
    related: [
      { label: "Innova Crysta", href: "/innova/crysta", description: "Compare with the Crysta." },
      { label: "Corporate Cab Booking", href: "/services/corporate-cab-booking", description: "Executive and guest travel." },
      { label: "Luxury Cab Booking", href: "/services/luxury-cab-booking", description: "Premium options for special occasions." },
    ],
    serviceType: "Innova Hycross rental with driver",
  },

  outstation: {
    path: "/innova/outstation",
    meta: {
      title: "Innova for Outstation Trips from Bangalore | Innova Car Rental",
      description:
        "Hire an Innova Crysta or Hycross for outstation trips from Bangalore — Mysuru, Coorg, Ooty, Tirupati, Goa and more. Multi-day tours with driver.",
    },
    breadcrumbs: [home, innova, { name: "Innova Outstation Rental", path: "/innova/outstation" }],
    eyebrow: "Innova for road trips",
    h1: "Innova for Outstation Trips from Bangalore",
    intro:
      "Hours on the highway are where the Innova really shows its value. Book a Crysta or Hycross for weekend getaways, pilgrimages and multi-day tours from Bangalore, with a driver who handles the road while your family enjoys the journey.",
    art: "mpv",
    whatsappMessage: "Hi RV Cabs, I want to book an Innova for an outstation trip from Bangalore.",
    formVehicle: "Innova Crysta",
    formTravelType: "Outstation",
    track: { kind: "vehicle", vehicle: "innova-outstation" },
    primaryCta: "Plan an Innova Trip",
    facts: [
      { label: "Trips", value: "Weekend to multi-day" },
      { label: "Passengers", value: "6–7 plus driver" },
      { label: "Driver", value: "Stays for the trip" },
    ],
    sections: [
      {
        heading: "Trips Bangalore families take in an Innova",
        body: [
          "Coorg and Chikmagalur for coffee country, Ooty and Kodaikanal for the hills, Mysuru for a day trip, Tirupati and Dharmasthala for pilgrimages, Gokarna and Goa for the coast. With seven seats and room to stretch, the Innova turns a long drive into part of the holiday.",
        ],
      },
      {
        heading: "How multi-day Innova trips work",
        body: [
          "The same vehicle and driver stay with you for the entire trip. Outstation fares are generally based on the kilometres covered, the number of days and a daily driver allowance, plus route charges such as tolls, parking and interstate permits. We break the quote down so you can see what each part covers.",
        ],
        bullets: [
          "Share your itinerary — even a rough one — for an accurate quote",
          "Mention overnight stays so the driver's stay can be planned",
          "Tell us about elders or small children for seating suggestions",
        ],
      },
    ],
    idealFor: [
      { title: "Weekend getaways", text: "Leave Friday night, return Sunday evening, fully rested." },
      { title: "Pilgrimage circuits", text: "Multiple temples, flexible halts, comfortable seats for elders." },
      { title: "Interstate holidays", text: "Goa, Kerala, Tamil Nadu and beyond in one vehicle." },
    ],
    faqs: [
      {
        q: "Is the driver's food and stay included?",
        a: "For outstation trips a daily driver allowance usually applies. We explain exactly what it covers in your quote.",
      },
      {
        q: "Can I take an Innova to another state?",
        a: "Yes. Interstate trips involve permit charges that vary by state, and we include these details in the quote before you confirm.",
      },
      {
        q: "Can the itinerary change during the trip?",
        a: "Reasonable changes are usually possible. Extra distance or days are charged according to the rates shared at booking.",
      },
    ],
    related: [
      { label: "Outstation Cab Booking", href: "/services/outstation-cab-booking", description: "All vehicle options for trips." },
      { label: "Tempo Traveller", href: "/tempo-traveller", description: "For groups larger than seven." },
      { label: "Innova Crysta", href: "/innova/crysta", description: "The classic road-trip Innova." },
    ],
    serviceType: "Innova outstation rental",
  },

  local: {
    path: "/innova/local",
    meta: {
      title: "Innova Local Rental in Bangalore | Hourly & Full-Day Innova Hire",
      description:
        "Hire an Innova with driver for local use in Bangalore — hourly packages or a full day for family functions, hospital visits, shopping and city tours.",
    },
    breadcrumbs: [home, innova, { name: "Innova Local Rental", path: "/innova/local" }],
    eyebrow: "Innova within the city",
    h1: "Innova Local Rental in Bangalore",
    intro:
      "Sometimes a sedan is too small for the day you have planned. Hire an Innova by the hour or for the full day to move family around the city together — to a wedding, a hospital, the mall or relatives across town — with a driver who waits at every stop.",
    art: "mpv",
    whatsappMessage: "Hi RV Cabs, I want an Innova for local use in Bangalore.",
    formVehicle: "Innova Crysta",
    formTravelType: "Local (within Bangalore)",
    track: { kind: "vehicle", vehicle: "innova-local" },
    primaryCta: "Book Innova for the Day",
    facts: [
      { label: "Packages", value: "Hourly or full day" },
      { label: "Passengers", value: "6–7 plus driver" },
      { label: "Driver", value: "Waits at each stop" },
    ],
    sections: [
      {
        heading: "Local days that need an Innova",
        body: [
          "Family functions where everyone needs to arrive together, a full day of hospital appointments with an elderly parent, wedding shopping in Chickpet and Commercial Street, or showing visiting relatives around the city. With one vehicle for the day, nobody is left waiting for a second cab.",
        ],
      },
      {
        heading: "How local Innova packages work",
        body: [
          "Local rental is offered as a package of hours and kilometres. If the day runs over, extra time and distance are added at the rates shared at booking. Parking fees during the day are explained in the quote.",
        ],
        bullets: [
          "Tell us the start time and the main stops you plan",
          "Choose half-day or full-day based on your schedule",
          "Ask for Crysta or Hycross — we confirm availability",
        ],
      },
    ],
    idealFor: [
      { title: "Family functions", text: "Everyone arrives together, dressed and on time." },
      { title: "Medical visits", text: "Comfortable seating and easy entry for elders." },
      { title: "City tours", text: "Show visiting relatives Bangalore at a relaxed pace." },
    ],
    faqs: [
      {
        q: "What is the minimum booking for a local Innova?",
        a: "Local packages start from a set number of hours and kilometres. Share your plan and we will suggest the most suitable package.",
      },
      {
        q: "Can I use a local Innova for an airport drop at the end of the day?",
        a: "Usually yes. Mention it when booking so the package and timing account for the airport distance.",
      },
    ],
    related: [
      { label: "Local Car Rental", href: "/services/local-car-rental", description: "All vehicle options for city use." },
      { label: "Innova Hycross", href: "/innova/hycross", description: "The quieter Innova for city traffic." },
      { label: "Wedding Car Rental", href: "/services/wedding-car-rental", description: "Transport for the whole wedding." },
    ],
    serviceType: "Innova local rental",
  },
};

export const innovaNav = [
  { href: "/innova", label: "All Innova Cars" },
  { href: "/innova/crysta", label: "Innova Crysta" },
  { href: "/innova/hycross", label: "Innova Hycross" },
  { href: "/innova/outstation", label: "Innova Outstation Rental" },
  { href: "/innova/local", label: "Innova Local Rental" },
] as const;
