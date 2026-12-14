import type { LandingContent, VehicleArtKind } from "./types";

const home = { name: "Home", path: "/" };
const vehicles = { name: "Vehicles", path: "/vehicles" };

export const vehiclePages: Record<string, LandingContent> = {
  hatchback: {
    path: "/vehicles/hatchback",
    meta: {
      title: "Hatchback Car Rental in Bangalore with Driver",
      description:
        "Rent a compact hatchback with driver in Bangalore for short city trips, errands and solo or couple travel. Easy to park and practical in traffic.",
    },
    breadcrumbs: [home, vehicles, { name: "Hatchback Cars", path: "/vehicles/hatchback" }],
    eyebrow: "Compact cars",
    h1: "Hatchback Car Rental in Bangalore",
    intro:
      "A compact hatchback is the simplest way to get around Bangalore when you are travelling light. It slips through traffic, parks in tight spots near markets and offices, and is ideal for one to three passengers on city errands.",
    art: "hatchback",
    whatsappMessage: "Hi RV Cabs, I want to book a hatchback car in Bangalore.",
    formVehicle: "Hatchback",
    formTravelType: "Local (within Bangalore)",
    track: { kind: "vehicle", vehicle: "hatchback" },
    primaryCta: "Book a Hatchback",
    facts: [
      { label: "Passengers", value: "Up to 4" },
      { label: "Luggage", value: "1–2 small bags" },
      { label: "Best for", value: "Short city trips" },
    ],
    sections: [
      {
        heading: "Where a hatchback makes sense",
        body: [
          "Hatchbacks are built for the city. They are the practical choice for quick errands, short meetings, visits to a clinic or getting to a nearby railway station when you do not have much luggage. In older areas with narrow roads and limited parking, a small car is simply easier.",
        ],
      },
      {
        heading: "Know the limits",
        body: [
          "A hatchback has a small boot. If you are heading to the airport with check-in suitcases, travelling with four adults on a long drive, or carrying shopping for a family function, a sedan or Innova will be noticeably more comfortable.",
        ],
        bullets: [
          "Comfortable for 1–3 adults; four for short distances",
          "Suits cabin bags and backpacks rather than large suitcases",
          "Air-conditioned for Bangalore's warmer afternoons",
        ],
      },
    ],
    idealFor: [
      { title: "Solo errands", text: "Banks, government offices and shopping without parking stress." },
      { title: "Short meetings", text: "Quick hops between offices across the city." },
      { title: "Station drops", text: "Railway station runs when you are travelling light." },
    ],
    faqs: [
      {
        q: "Is a hatchback suitable for the airport?",
        a: "For one or two people with light bags, yes. With check-in suitcases, a sedan or Innova is the more comfortable choice.",
      },
      {
        q: "Can I take a hatchback outstation?",
        a: "Short outstation trips are possible, but for long highway drives we usually recommend a sedan or Innova for comfort. Tell us your route and we will advise.",
      },
    ],
    related: [
      { label: "Sedan Cars", href: "/vehicles/sedan", description: "More boot space and comfort for four." },
      { label: "Local Car Rental", href: "/services/local-car-rental", description: "Hourly and full-day hire in Bangalore." },
      { label: "All Vehicles", href: "/vehicles", description: "Compare every vehicle category." },
    ],
    models: [],
  },

  sedan: {
    path: "/vehicles/sedan",
    meta: {
      title: "Sedan Car Rental in Bangalore | Airport, Local & Outstation",
      description:
        "Book a sedan with driver in Bangalore for airport transfers, business travel and outstation trips for up to four passengers with luggage.",
    },
    breadcrumbs: [home, vehicles, { name: "Sedan Cars", path: "/vehicles/sedan" }],
    eyebrow: "Comfortable for four",
    h1: "Sedan Car Rental in Bangalore",
    intro:
      "A sedan balances comfort and practicality: room for four adults, a proper boot for suitcases, and a smoother ride on longer drives than a hatchback. It is the most common choice for airport runs and business travel in Bangalore.",
    art: "sedan",
    whatsappMessage: "Hi RV Cabs, I want to book a sedan in Bangalore.",
    formVehicle: "Sedan",
    track: { kind: "vehicle", vehicle: "sedan" },
    primaryCta: "Book a Sedan",
    facts: [
      { label: "Passengers", value: "Up to 4" },
      { label: "Luggage", value: "2–3 suitcases" },
      { label: "Best for", value: "Airport & business" },
    ],
    sections: [
      {
        heading: "Why sedans are the everyday favourite",
        body: [
          "The separate boot keeps luggage out of the cabin, which matters on airport trips. The longer wheelbase gives a calmer ride on highways, so a sedan is also a sensible choice for couples or small families on outstation trips to Mysuru, Pondicherry or Tirupati.",
        ],
      },
      {
        heading: "Sedan or Innova?",
        body: [
          "If there are four adults with full-size suitcases, or elders who need easy entry and more legroom, an Innova is worth considering. For up to three passengers with normal luggage, a sedan does the job well.",
        ],
        bullets: [
          "Up to 4 passengers plus driver",
          "Boot space for around 2–3 medium suitcases",
          "Suitable for local, airport and outstation use",
        ],
      },
    ],
    idealFor: [
      { title: "Airport transfers", text: "Room for check-in bags without crowding the cabin." },
      { title: "Business travel", text: "A comfortable, professional ride between meetings." },
      { title: "Small family trips", text: "Weekend drives for couples and small families." },
    ],
    faqs: [
      {
        q: "How many suitcases fit in a sedan?",
        a: "Typically two to three medium suitcases plus a few cabin bags. Tell us your luggage when you enquire so we can confirm the vehicle suits it.",
      },
      {
        q: "Is a sedan good for outstation trips?",
        a: "Yes, for up to four passengers. For longer trips with more people or luggage, an Innova offers more space.",
      },
    ],
    related: [
      { label: "Airport Pickup and Drop", href: "/services/airport-transfer", description: "Pre-booked Kempegowda Airport transfers." },
      { label: "Innova Crysta", href: "/innova/crysta", description: "More space for families and long drives." },
      { label: "Outstation Cab Booking", href: "/services/outstation-cab-booking", description: "Trips beyond Bangalore." },
    ],
    models: [],
  },

  suv: {
    path: "/vehicles/suv",
    meta: {
      title: "SUV Rental in Bangalore with Driver | 6 & 7 Seater Cars",
      description:
        "Hire a 6 or 7 seater SUV with driver in Bangalore, including Innova Crysta and Hycross. Ideal for families, hill-station trips and extra luggage.",
    },
    breadcrumbs: [home, vehicles, { name: "SUV Cars", path: "/vehicles/suv" }],
    eyebrow: "6 and 7 seaters",
    h1: "SUV and 7-Seater Car Rental in Bangalore",
    intro:
      "When a sedan is too small but a Tempo Traveller is too big, a six- or seven-seat SUV fits in between. The higher seating position, extra row and stronger suspension make it the natural choice for families, hill roads and trips with more luggage.",
    art: "suv",
    whatsappMessage: "Hi RV Cabs, I want to book an SUV / 7-seater in Bangalore.",
    formVehicle: "SUV / 7-seater",
    track: { kind: "vehicle", vehicle: "suv" },
    primaryCta: "Check SUV Availability",
    facts: [
      { label: "Passengers", value: "6–7" },
      { label: "Popular choice", value: "Toyota Innova" },
      { label: "Best for", value: "Families & hill roads" },
    ],
    sections: [
      {
        heading: "The Innova: our most requested seven-seater",
        body: [
          "For most families, the seven-seater they want is a Toyota Innova. Both the Innova Crysta and the newer Innova Hycross offer three rows, comfortable captain or bench seating, and dedicated rear air-conditioning — a big help in the back row on long drives. See the dedicated Innova pages for details on each model.",
        ],
      },
      {
        heading: "Planning seats and luggage",
        body: [
          "With all three rows in use, boot space in any seven-seater is limited. If you have seven passengers and several suitcases, mention it when you enquire — we may suggest a roof carrier or a larger vehicle such as a Tempo Traveller.",
        ],
        bullets: [
          "6–7 passengers plus driver, depending on seat layout",
          "Third-row space best suited to shorter adults or children on long drives",
          "Higher ground clearance helps on ghat roads and rough patches",
        ],
      },
    ],
    idealFor: [
      { title: "Family holidays", text: "Coorg, Ooty or Chikmagalur with the whole family in one car." },
      { title: "Hill-station drives", text: "More confidence on ghat sections than a low-slung sedan." },
      { title: "Elders travelling", text: "Easier entry and a more upright seating position." },
    ],
    faqs: [
      {
        q: "Which SUV do you recommend for seven people?",
        a: "The Toyota Innova Crysta or Hycross is the most comfortable option for seven people, especially on long drives. See our Innova pages for details.",
      },
      {
        q: "Will luggage fit with seven passengers?",
        a: "Space is limited with all rows in use. Share your bag count and we will advise whether a roof carrier or a bigger vehicle is the better option.",
      },
    ],
    related: [
      { label: "All Innova Cars", href: "/innova", description: "Crysta and Hycross compared." },
      { label: "Innova Hycross", href: "/innova/hycross", description: "The newer, quieter Innova." },
      { label: "Tempo Traveller", href: "/tempo-traveller", description: "For groups larger than seven." },
    ],
    models: [],
  },

  luxury: {
    path: "/vehicles/luxury",
    meta: {
      title: "Luxury Cars for Rent in Bangalore | Premium Sedans & SUVs",
      description:
        "Premium sedans and SUVs with chauffeur in Bangalore for weddings, VIP guests and executive travel. Enquire for availability on your date.",
    },
    breadcrumbs: [home, vehicles, { name: "Luxury Cars", path: "/vehicles/luxury" }],
    eyebrow: "Premium vehicles",
    h1: "Luxury Cars for Rent in Bangalore",
    intro:
      "Premium sedans and SUVs with a chauffeur, for occasions where comfort and presentation matter as much as getting there. Availability of luxury models changes by date, so we confirm the exact vehicle when you enquire.",
    art: "luxury",
    whatsappMessage: "Hi RV Cabs, I want to check availability of a luxury car in Bangalore.",
    formVehicle: "Luxury car",
    track: { kind: "vehicle", vehicle: "luxury" },
    primaryCta: "Check Luxury Availability",
    facts: [
      { label: "Type", value: "Premium sedan or SUV" },
      { label: "Driver", value: "Chauffeur-driven" },
      { label: "Models", value: "Confirmed on enquiry" },
    ],
    note: "We list luxury models only once availability for your date is confirmed.",
    sections: [
      {
        heading: "What you get with a premium car",
        body: [
          "Premium vehicles offer a quieter cabin, more supportive seats and a smoother ride, which you notice most on long journeys and in heavy traffic. They also set the tone for important arrivals — a client meeting, a wedding entry or an anniversary dinner.",
        ],
      },
      {
        heading: "Booking a luxury car",
        body: [
          "Tell us the date, timing, occasion and any model preference. We will check what is available for that date and confirm the vehicle and fare before you commit. For weddings and peak dates, enquire well in advance.",
        ],
      },
    ],
    idealFor: [
      { title: "Weddings", text: "A premium car for the couple or VIP family members." },
      { title: "Corporate guests", text: "Airport receptions and executive transfers." },
      { title: "Special occasions", text: "Anniversaries, birthdays and celebrations." },
    ],
    faqs: [
      {
        q: "Can I choose a specific luxury model?",
        a: "Share your preference when you enquire. We will confirm whether it is available for your date, or suggest the closest available option.",
      },
      {
        q: "How far ahead should I book a luxury car?",
        a: "As early as possible, especially for wedding season and weekends, as premium vehicles are limited.",
      },
    ],
    related: [
      { label: "Luxury Cab Booking", href: "/services/luxury-cab-booking", description: "How our chauffeur-driven service works." },
      { label: "Wedding Car Rental", href: "/services/wedding-car-rental", description: "Plan the couple's car with guest transport." },
      { label: "Innova Hycross", href: "/innova/hycross", description: "Premium comfort with seven seats." },
    ],
    models: [],
  },

  "tempo-traveller": {
    path: "/vehicles/tempo-traveller",
    meta: {
      title: "Which Tempo Traveller Do I Need? Group Vehicle Size Guide | RV Cabs",
      description:
        "Compare Tempo Traveller seat sizes with Force Urbania and mini buses to pick the right group vehicle for your trip from Bangalore.",
    },
    breadcrumbs: [home, vehicles, { name: "Tempo Traveller", path: "/vehicles/tempo-traveller" }],
    eyebrow: "Group vehicle guide",
    h1: "Tempo Traveller in Our Fleet: Choosing the Right Size",
    intro:
      "Booking a group vehicle is mostly about getting the size right. Too small and the trip is cramped; too big and you pay for empty seats. Use this guide to compare Tempo Traveller sizes with Force Urbania and mini buses, then check availability for your dates.",
    art: "tempo",
    whatsappMessage: "Hi RV Cabs, please help me choose the right Tempo Traveller size for my group.",
    formVehicle: "Tempo Traveller",
    track: { kind: "vehicle", vehicle: "tempo-traveller" },
    primaryCta: "Help Me Choose",
    facts: [
      { label: "Common sizes", value: "9 to 14 seats" },
      { label: "Options", value: "AC and Non-AC" },
      { label: "Alternatives", value: "Urbania, Mini Bus" },
    ],
    sections: [
      {
        heading: "Seats vs passengers: plan with a margin",
        body: [
          "A seat count is the maximum, not the most comfortable number. For long trips with luggage, plan for one or two empty seats — they become space for bags, snacks and stretching out. A group of ten on a three-day trip is usually happier in a 12-seater than a 10-seater.",
        ],
        bullets: [
          "6–8 people: 9-seater, or an Innova if luggage is light",
          "8–10 people: 10 or 12-seater",
          "10–13 people: 12 or 14-seater",
          "14+ people: Force Urbania (larger variant), mini bus or two vehicles",
        ],
      },
      {
        heading: "Tempo Traveller or Force Urbania?",
        body: [
          "Both carry similar group sizes. The Tempo Traveller is the long-established choice and is widely available in many seat layouts. Force Urbania is a newer, more modern van with a smoother, more car-like ride and a refined cabin — often preferred by families and corporate groups who want extra comfort.",
        ],
      },
      {
        heading: "When to step up to a mini bus",
        body: [
          "Beyond about 15–17 passengers, a mini bus is usually more practical than two smaller vehicles: one driver, one schedule and everyone arriving together.",
        ],
      },
    ],
    idealFor: [
      { title: "Family reunions", text: "Grandparents to grandchildren in one vehicle." },
      { title: "Friends' trips", text: "Weekend getaways where the journey is part of the fun." },
      { title: "Pilgrimages", text: "Temple circuits with elders and plenty of halts." },
    ],
    faqs: [
      {
        q: "Does a 12-seater mean 12 passengers plus the driver?",
        a: "Seat-count descriptions vary between operators and layouts. We confirm exactly how many passenger seats the vehicle has, separate from the driver, when you enquire.",
      },
      {
        q: "Where does luggage go in a Tempo Traveller?",
        a: "Usually in a rear storage area and, where fitted, a roof carrier. Share how many bags your group has so we can confirm there is enough space.",
      },
    ],
    related: [
      { label: "All Tempo Traveller Options", href: "/tempo-traveller", description: "Seat sizes, AC and Non-AC, and booking." },
      { label: "Force Urbania", href: "/vehicles/force-urbania", description: "A modern alternative for group travel." },
      { label: "Mini Bus and Bus", href: "/vehicles/mini-bus", description: "For groups above 15 passengers." },
    ],
  },

  "force-urbania": {
    path: "/vehicles/force-urbania",
    meta: {
      title: "Force Urbania Rental in Bangalore | Urbania Van Booking",
      description:
        "Book a Force Urbania van with driver in Bangalore for family trips, corporate groups and outstation tours. Modern, comfortable group travel — check availability.",
    },
    breadcrumbs: [home, vehicles, { name: "Force Urbania", path: "/vehicles/force-urbania" }],
    eyebrow: "Premium group van",
    h1: "Force Urbania Rental in Bangalore",
    intro:
      "Force Urbania brings a modern, car-like feel to group travel. With a refined cabin, comfortable individual seating and a smoother ride than traditional vans, it is the upgrade many families and corporate teams choose for outstation trips from Bangalore.",
    art: "urbania",
    whatsappMessage: "Hi RV Cabs, I want to enquire about Force Urbania rental in Bangalore.",
    formVehicle: "Force Urbania",
    track: { kind: "vehicle", vehicle: "force-urbania" },
    primaryCta: "Check Urbania Availability",
    facts: [
      { label: "Seating", value: "Varies by variant" },
      { label: "Cabin", value: "Air-conditioned" },
      { label: "Best for", value: "Comfortable group trips" },
    ],
    note: "Force Urbania is built in different lengths with different seat counts. We confirm the exact seating of the available vehicle when you enquire.",
    sections: [
      {
        heading: "Why groups choose Urbania",
        body: [
          "Urbania was designed as a modern passenger van rather than adapted from a commercial vehicle. The result is a quieter cabin, better ride quality and a more premium feel inside — noticeable on long highway drives to Coorg, Ooty or Goa.",
        ],
        bullets: [
          "Individual seats with more personal space",
          "Air-conditioning throughout the cabin",
          "A smoother, more stable ride on highways",
          "A modern look that suits corporate and wedding travel",
        ],
      },
      {
        heading: "Urbania for outstation trips",
        body: [
          "For multi-day tours, comfort adds up. Arriving fresher after a six-hour drive means more energy for the trip itself. Share your itinerary and group size, and we will confirm whether an Urbania is available and the right fit for your plans.",
        ],
      },
      {
        heading: "Urbania or Tempo Traveller?",
        body: [
          "If your priority is comfort and a premium feel, choose Urbania. If you need a particular seat layout or the widest choice of dates, a Tempo Traveller may be easier to arrange. We are happy to suggest either based on your trip.",
        ],
      },
    ],
    idealFor: [
      { title: "Family holidays", text: "Extended families travelling together in comfort." },
      { title: "Corporate offsites", text: "A polished vehicle for teams and visiting guests." },
      { title: "Wedding guests", text: "Comfortable shuttles for relatives and VIP guests." },
      { title: "Long tours", text: "Multi-day trips where ride comfort really matters." },
    ],
    faqs: [
      {
        q: "How many people can travel in a Force Urbania?",
        a: "Urbania comes in different lengths with different seating. We confirm the exact passenger capacity of the available vehicle when you share your group size.",
      },
      {
        q: "Is Force Urbania good for outstation trips?",
        a: "Yes, it is well suited to long drives thanks to its comfortable seating and smooth ride. Share your route and dates to check availability.",
      },
      {
        q: "Is Urbania more comfortable than a Tempo Traveller?",
        a: "Many passengers find Urbania quieter and smoother, with a more modern cabin. Both are good choices — we can help you decide based on your trip.",
      },
    ],
    related: [
      { label: "Tempo Traveller", href: "/tempo-traveller", description: "The classic group vehicle in many sizes." },
      { label: "Outstation Cab Booking", href: "/services/outstation-cab-booking", description: "Plan your trip from Bangalore." },
      { label: "Corporate Cab Booking", href: "/services/corporate-cab-booking", description: "Team and guest transport." },
    ],
    serviceType: "Force Urbania van rental",
  },

  "mini-bus": {
    path: "/vehicles/mini-bus",
    meta: {
      title: "Mini Bus & Bus Rental in Bangalore | Group Transport Hire",
      description:
        "Hire a mini bus or full-size bus in Bangalore for weddings, corporate events, school trips and outstation group tours. Share your group size for a quote.",
    },
    breadcrumbs: [home, vehicles, { name: "Mini Bus and Bus", path: "/vehicles/mini-bus" }],
    eyebrow: "Large group transport",
    h1: "Mini Bus and Bus Rental in Bangalore",
    intro:
      "When your group is too big for a Tempo Traveller, a mini bus or full-size bus keeps everyone together under one schedule and one driver. It is the simplest way to move wedding guests, conference delegates, school groups or a large family on tour.",
    art: "bus",
    whatsappMessage: "Hi RV Cabs, I need a mini bus / bus for a group trip.",
    formVehicle: "Mini Bus / Bus",
    track: { kind: "vehicle", vehicle: "mini-bus" },
    primaryCta: "Get a Bus Quote",
    facts: [
      { label: "Group size", value: "Medium to large groups" },
      { label: "Options", value: "Mini bus or full bus" },
      { label: "Trips", value: "Local and outstation" },
    ],
    note: "Bus sizes and seat counts vary. We confirm the capacity of the available vehicle for your date when you enquire.",
    sections: [
      {
        heading: "Mini bus or full-size bus?",
        body: [
          "A mini bus suits mid-sized groups and is easier to manoeuvre on narrower roads and into hotel driveways. A full-size bus is better for large groups and for long journeys where under-floor luggage space is useful. Share your headcount and route and we will recommend the right size.",
        ],
      },
      {
        heading: "Common uses",
        body: ["Group transport is planned around timings, so tell us the schedule as well as the destination."],
        bullets: [
          "Wedding guest transfers between hotels and venues",
          "Corporate events, offsites and conference shuttles",
          "School, college and educational trips",
          "Pilgrimages and outstation group tours",
        ],
      },
      {
        heading: "Planning a bus booking",
        body: [
          "Bus fares depend on vehicle size, distance, days and route-specific charges such as tolls, parking and interstate permits. Larger vehicles are in high demand during wedding and holiday seasons, so enquire early to secure your date.",
        ],
      },
    ],
    idealFor: [
      { title: "Weddings", text: "Move a large guest list between venues on time." },
      { title: "Corporate events", text: "Shuttles for delegates and team outings." },
      { title: "Educational trips", text: "School and college groups travelling together." },
      { title: "Group pilgrimages", text: "Temple tours for extended families and communities." },
    ],
    faqs: [
      {
        q: "How many seats does a mini bus have?",
        a: "It depends on the vehicle. We confirm the seat count of the available mini bus or bus when you share your group size and date.",
      },
      {
        q: "Can I hire a bus for an outstation trip?",
        a: "Yes. Share your destination, number of days and group size for a quote. Interstate trips may involve permit charges, which we explain upfront.",
      },
      {
        q: "Is there luggage space on a bus?",
        a: "Larger buses typically have luggage space. Tell us how much luggage the group is carrying so we can confirm suitability.",
      },
    ],
    related: [
      { label: "Tempo Traveller", href: "/tempo-traveller", description: "For groups of 9 to 14." },
      { label: "Force Urbania", href: "/vehicles/force-urbania", description: "A premium van for mid-sized groups." },
      { label: "Wedding Car Rental", href: "/services/wedding-car-rental", description: "Complete wedding transport planning." },
    ],
    serviceType: "Bus and mini bus rental",
  },
};

/** Summary cards used by the fleet grid and the Vehicles hub. Priority vehicles first. */
export type FleetCard = {
  slug: string;
  name: string;
  href: string;
  art: VehicleArtKind;
  seats: string;
  summary: string;
  priority: boolean;
  whatsappMessage: string;
  track: string;
};

export const fleet: FleetCard[] = [
  {
    slug: "innova",
    name: "Innova Crysta & Hycross",
    href: "/innova",
    art: "mpv",
    seats: "6–7 passengers",
    summary: "The family favourite for long drives — three rows, rear AC and a comfortable ride.",
    priority: true,
    whatsappMessage: "Hi RV Cabs, I want to book an Innova in Bangalore.",
    track: "innova",
  },
  {
    slug: "tempo-traveller",
    name: "Tempo Traveller",
    href: "/tempo-traveller",
    art: "tempo",
    seats: "9–14 seat options",
    summary: "Group travel with space for everyone, in AC and Non-AC configurations.",
    priority: true,
    whatsappMessage: "Hi RV Cabs, I am looking for a Tempo Traveller in Bangalore.",
    track: "tempo-traveller",
  },
  {
    slug: "force-urbania",
    name: "Force Urbania",
    href: "/vehicles/force-urbania",
    art: "urbania",
    seats: "Seating varies by variant",
    summary: "A modern, car-like van for families and corporate groups who want extra comfort.",
    priority: true,
    whatsappMessage: "Hi RV Cabs, I want to enquire about Force Urbania rental.",
    track: "force-urbania",
  },
  {
    slug: "mini-bus",
    name: "Mini Bus & Bus",
    href: "/vehicles/mini-bus",
    art: "bus",
    seats: "Large groups",
    summary: "One vehicle, one schedule for weddings, events, tours and school trips.",
    priority: true,
    whatsappMessage: "Hi RV Cabs, I need a Mini Bus for a group trip.",
    track: "mini-bus",
  },
  {
    slug: "sedan",
    name: "Sedan",
    href: "/vehicles/sedan",
    art: "sedan",
    seats: "Up to 4 passengers",
    summary: "Airport runs and business travel with a proper boot for luggage.",
    priority: false,
    whatsappMessage: "Hi RV Cabs, I want to book a sedan in Bangalore.",
    track: "sedan",
  },
  {
    slug: "suv",
    name: "SUV / 7-Seater",
    href: "/vehicles/suv",
    art: "suv",
    seats: "6–7 passengers",
    summary: "Extra seats and ground clearance for families and hill roads.",
    priority: false,
    whatsappMessage: "Hi RV Cabs, I want to book an SUV in Bangalore.",
    track: "suv",
  },
  {
    slug: "hatchback",
    name: "Hatchback",
    href: "/vehicles/hatchback",
    art: "hatchback",
    seats: "Up to 4 passengers",
    summary: "Compact and easy to park for quick city errands.",
    priority: false,
    whatsappMessage: "Hi RV Cabs, I want to book a hatchback in Bangalore.",
    track: "hatchback",
  },
  {
    slug: "luxury",
    name: "Luxury Cars",
    href: "/vehicles/luxury",
    art: "luxury",
    seats: "Premium sedans & SUVs",
    summary: "Chauffeur-driven premium cars for VIPs, weddings and special occasions.",
    priority: false,
    whatsappMessage: "Hi RV Cabs, I want to check luxury car availability.",
    track: "luxury",
  },
];

export const vehicleNav = [
  { href: "/vehicles", label: "All Vehicles" },
  { href: "/vehicles/tempo-traveller", label: "Tempo Traveller" },
  { href: "/vehicles/force-urbania", label: "Force Urbania" },
  { href: "/vehicles/mini-bus", label: "Mini Bus and Bus" },
  { href: "/vehicles/suv", label: "SUV Cars" },
  { href: "/vehicles/sedan", label: "Sedan Cars" },
  { href: "/vehicles/hatchback", label: "Hatchback Cars" },
  { href: "/vehicles/luxury", label: "Luxury Cars" },
] as const;
