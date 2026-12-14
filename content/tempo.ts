import type { LandingContent } from "./types";

const home = { name: "Home", path: "/" };
const tt = { name: "Tempo Traveller", path: "/tempo-traveller" };

/**
 * Tempo Traveller configurations. To add a new size (e.g. 17 or 20 seater),
 * add an entry to `tempoPages` with a new slug — routes, navigation, the
 * sitemap and internal links pick it up automatically.
 *
 * `confirmed`: set to true once the client confirms they operate this
 * configuration. While false, the page shows an availability notice.
 */
export const tempoAvailabilityNote =
  "Seating layouts vary between vehicles. We confirm the exact configuration and availability for your date when you enquire.";

export const tempoHub: LandingContent = {
  path: "/tempo-traveller",
  meta: {
    title: "Tempo Traveller Rental in Bangalore | AC Tempo Traveller Booking",
    description:
      "Book a Tempo Traveller with driver in Bangalore for group trips, pilgrimages, weddings and outstation tours. 9 to 14 seat options, AC and Non-AC.",
  },
  breadcrumbs: [home, tt],
  eyebrow: "Group travel from Bangalore",
  h1: "Tempo Traveller Rental in Bangalore",
  intro:
    "When your group is too big for one car, a Tempo Traveller keeps everybody together — one vehicle, one driver, one plan. Pushback seats, high roofs and room for luggage make it the go-to choice for family trips, pilgrimages, friends' getaways and office outings from Bangalore.",
  art: "tempo",
  whatsappMessage: "Hi RV Cabs, I am looking for a Tempo Traveller in Bangalore.",
  formVehicle: "Tempo Traveller",
  track: { kind: "vehicle", vehicle: "tempo-traveller" },
  primaryCta: "Book Tempo Traveller",
  facts: [
    { label: "Seat options", value: "9, 10, 12, 14 seats" },
    { label: "Climate", value: "AC and Non-AC" },
    { label: "Trips", value: "Local and outstation" },
  ],
  note: tempoAvailabilityNote,
  sections: [
    {
      heading: "Why groups choose a Tempo Traveller",
      body: [
        "Splitting a group across two or three cars means separate schedules, separate stops and someone always waiting. A Tempo Traveller solves that. Everyone travels together, the conversation keeps going, and the driver works to one plan.",
      ],
      bullets: [
        "Individual seats, often with pushback recline",
        "High roof — easier to move inside, especially for elders",
        "Space for luggage at the rear and, where fitted, on the roof",
        "Usually more economical than booking several cars",
      ],
    },
    {
      heading: "Popular Tempo Traveller trips from Bangalore",
      body: [
        "Weekend trips to Coorg, Chikmagalur and Sakleshpur; pilgrimages to Tirupati, Dharmasthala and Kukke Subramanya; hill holidays in Ooty and Kodaikanal; and longer tours to Goa, Kerala and Hampi. Locally, Tempo Travellers are popular for weddings, airport group transfers and office outings.",
      ],
    },
    {
      heading: "Getting an accurate quote",
      body: [
        "Share the number of travellers, travel dates, pickup point, destinations and whether you prefer AC or Non-AC. Fares depend on the vehicle size, kilometres, days and route-specific charges such as tolls, parking, permits and the driver's allowance — we explain each one before you confirm.",
      ],
    },
  ],
  idealFor: [
    { title: "Family trips", text: "Extended families travelling together, with room for everyone's bags." },
    { title: "Pilgrimages", text: "Temple circuits with elders, flexible halts and comfortable seating." },
    { title: "Friends' getaways", text: "The journey becomes part of the weekend." },
    { title: "Office outings", text: "Teams arriving together at offsites and resorts." },
  ],
  faqs: [
    {
      q: "Which Tempo Traveller size should I book?",
      a: "Plan for one or two spare seats on long trips — they make space for bags and comfort. Share your group size and luggage and we will suggest the right size.",
    },
    {
      q: "Is AC available in Tempo Travellers?",
      a: "Both AC and Non-AC Tempo Travellers can be requested. We confirm the availability of your preferred option for your date.",
    },
    {
      q: "Can I book a Tempo Traveller for a local trip in Bangalore?",
      a: "Yes. Tempo Travellers are booked for local events, weddings and airport transfers as well as outstation trips.",
    },
    {
      q: "Do you provide Tempo Travellers for interstate trips?",
      a: "Yes, trips to neighbouring states can be arranged. Interstate permit charges apply and are included in the quote details.",
    },
  ],
  related: [
    { label: "Force Urbania", href: "/vehicles/force-urbania", description: "A modern, more refined group van." },
    { label: "Mini Bus and Bus", href: "/vehicles/mini-bus", description: "For groups larger than 14." },
    { label: "Group vehicle size guide", href: "/vehicles/tempo-traveller", description: "Compare sizes before you book." },
  ],
  serviceType: "Tempo Traveller rental with driver",
};

type TempoPage = LandingContent & { navLabel: string; confirmed: boolean };

export const tempoPages: Record<string, TempoPage> = {
  "9-seater": {
    navLabel: "9 Seater",
    confirmed: false,
    path: "/tempo-traveller/9-seater",
    meta: {
      title: "9 Seater Tempo Traveller Rental in Bangalore",
      description:
        "Hire a 9 seater Tempo Traveller in Bangalore — the step up from an Innova for families of 7 to 9 who want extra room and luggage space.",
    },
    breadcrumbs: [home, tt, { name: "9 Seater", path: "/tempo-traveller/9-seater" }],
    eyebrow: "Compact Tempo Traveller",
    h1: "9 Seater Tempo Traveller in Bangalore",
    intro:
      "The 9-seater is the smallest Tempo Traveller and the natural step up from an Innova. If your family has seven or eight people, or six with a lot of luggage, it gives everyone a proper seat and a lot more breathing room.",
    art: "tempo",
    whatsappMessage: "Hi RV Cabs, I am looking for a 9 seater Tempo Traveller.",
    formVehicle: "Tempo Traveller – 9 seater",
    track: { kind: "vehicle", vehicle: "tempo-traveller-9" },
    primaryCta: "Check 9 Seater Availability",
    facts: [
      { label: "Seats", value: "9-seat layout" },
      { label: "Comfortable for", value: "6–8 on long trips" },
      { label: "Compared with", value: "Innova: more space" },
    ],
    note: tempoAvailabilityNote,
    sections: [
      {
        heading: "Innova or 9-seater?",
        body: [
          "An Innova carries seven comfortably but has limited boot space with every seat taken. A 9-seater Tempo Traveller adds headroom, walk-through space and a proper luggage area, which makes a real difference on multi-day trips with suitcases.",
        ],
        bullets: [
          "Good for 6–8 travellers with luggage",
          "Easier for elders to board and move inside",
          "Compact enough for hill roads and smaller towns",
        ],
      },
    ],
    idealFor: [
      { title: "Large families", text: "When an Innova is just a little too small." },
      { title: "Luggage-heavy trips", text: "Holidays where bags matter as much as seats." },
    ],
    faqs: [
      {
        q: "Is a 9 seater better than an Innova for 7 people?",
        a: "For short trips an Innova is fine. For long trips with luggage, a 9-seater gives noticeably more space and comfort.",
      },
    ],
    related: [
      { label: "10 Seater", href: "/tempo-traveller/10-seater", description: "One step up in size." },
      { label: "All Innova Cars", href: "/innova", description: "For groups of up to seven." },
      { label: "All Tempo Travellers", href: "/tempo-traveller", description: "Compare every size." },
    ],
  },

  "10-seater": {
    navLabel: "10 Seater",
    confirmed: false,
    path: "/tempo-traveller/10-seater",
    meta: {
      title: "10 Seater Tempo Traveller in Bangalore | Book for Family Trips",
      description:
        "Book a 10 seater Tempo Traveller in Bangalore for family holidays, pilgrimages and weekend getaways. Comfortable for 8–10 travellers with luggage.",
    },
    breadcrumbs: [home, tt, { name: "10 Seater", path: "/tempo-traveller/10-seater" }],
    eyebrow: "Family-size Tempo Traveller",
    h1: "10 Seater Tempo Traveller Rental in Bangalore",
    intro:
      "The 10-seater is one of the most requested sizes for family holidays and pilgrimages. It suits two families travelling together, or a group of friends heading to Coorg or Chikmagalur for the weekend.",
    art: "tempo",
    whatsappMessage: "Hi RV Cabs, I am looking for a 10 seater Tempo Traveller.",
    formVehicle: "Tempo Traveller – 10 seater",
    track: { kind: "vehicle", vehicle: "tempo-traveller-10" },
    primaryCta: "Book 10 Seater",
    facts: [
      { label: "Seats", value: "10-seat layout" },
      { label: "Comfortable for", value: "8–10 travellers" },
      { label: "Popular for", value: "Family weekends" },
    ],
    note: tempoAvailabilityNote,
    sections: [
      {
        heading: "Sized for two families",
        body: [
          "Two families of four or five fit neatly into a 10-seater, keeping everyone together on the road. On a three-day trip with luggage, eight to nine travellers is the sweet spot; for a full ten with large suitcases, consider a 12-seater.",
        ],
        bullets: [
          "Weekend trips to Coorg, Chikmagalur and Wayanad",
          "Pilgrimages to Tirupati, Dharmasthala and Kukke",
          "Day trips to Mysuru, Nandi Hills or Shivanasamudra",
        ],
      },
    ],
    idealFor: [
      { title: "Two-family holidays", text: "Share the trip and the vehicle." },
      { title: "Friends' weekends", text: "A comfortable size for small groups." },
    ],
    faqs: [
      {
        q: "Can 10 adults travel comfortably in a 10 seater?",
        a: "Yes for shorter trips. For long trips with large suitcases, a 12-seater leaves room for bags and stretching out.",
      },
    ],
    related: [
      { label: "12 Seater", href: "/tempo-traveller/12-seater", description: "More room for bigger groups." },
      { label: "AC Tempo Traveller", href: "/tempo-traveller/ac", description: "Air-conditioned group travel." },
      { label: "All Tempo Travellers", href: "/tempo-traveller", description: "Compare every size." },
    ],
  },

  "12-seater": {
    navLabel: "12 Seater",
    confirmed: false,
    path: "/tempo-traveller/12-seater",
    meta: {
      title: "12 Seater Tempo Traveller Rental in Bangalore | Group Trips",
      description:
        "Rent a 12 seater Tempo Traveller in Bangalore for group tours, office outings and wedding guests. Room for 10–12 travellers and luggage.",
    },
    breadcrumbs: [home, tt, { name: "12 Seater", path: "/tempo-traveller/12-seater" }],
    eyebrow: "Mid-size group vehicle",
    h1: "12 Seater Tempo Traveller in Bangalore",
    intro:
      "The 12-seater hits the balance most groups are looking for: enough seats for an extended family or a team, while staying easy to drive on hill roads and park at hotels and temples.",
    art: "tempo",
    whatsappMessage: "Hi RV Cabs, I am looking for a 12 seater Tempo Traveller.",
    formVehicle: "Tempo Traveller – 12 seater",
    track: { kind: "vehicle", vehicle: "tempo-traveller-12" },
    primaryCta: "Book 12 Seater",
    facts: [
      { label: "Seats", value: "12-seat layout" },
      { label: "Comfortable for", value: "10–12 travellers" },
      { label: "Popular for", value: "Tours & outings" },
    ],
    note: tempoAvailabilityNote,
    sections: [
      {
        heading: "The all-rounder group size",
        body: [
          "Twelve seats cover most extended-family holidays, office team outings and college trips. It is also a common choice for wedding guest shuttles, where a dozen relatives need to move between hotel and venue together.",
        ],
        bullets: [
          "Multi-day tours to Ooty, Kodaikanal, Goa or Kerala",
          "Office outings to resorts around Bangalore",
          "Wedding guest transport within the city",
        ],
      },
    ],
    idealFor: [
      { title: "Extended families", text: "Grandparents, parents and children together." },
      { title: "Team outings", text: "A department travelling as one group." },
    ],
    faqs: [
      {
        q: "How much luggage fits in a 12 seater?",
        a: "It depends on the vehicle's layout and whether a roof carrier is fitted. Share the number of bags and we will confirm it fits.",
      },
    ],
    related: [
      { label: "14 Seater", href: "/tempo-traveller/14-seater", description: "For slightly larger groups." },
      { label: "Force Urbania", href: "/vehicles/force-urbania", description: "A premium alternative." },
      { label: "All Tempo Travellers", href: "/tempo-traveller", description: "Compare every size." },
    ],
  },

  "14-seater": {
    navLabel: "14 Seater",
    confirmed: false,
    path: "/tempo-traveller/14-seater",
    meta: {
      title: "14 Seater Tempo Traveller Hire in Bangalore",
      description:
        "Hire a 14 seater Tempo Traveller in Bangalore for large family groups, college trips and corporate outings. Check availability and get a quote.",
    },
    breadcrumbs: [home, tt, { name: "14 Seater", path: "/tempo-traveller/14-seater" }],
    eyebrow: "Large Tempo Traveller",
    h1: "14 Seater Tempo Traveller Hire in Bangalore",
    intro:
      "For groups of twelve to fourteen, the 14-seater keeps everyone in one vehicle without stepping up to a bus. It is well suited to college trips, large family gatherings and corporate outings.",
    art: "tempo",
    whatsappMessage: "Hi RV Cabs, I am looking for a 14 seater Tempo Traveller.",
    formVehicle: "Tempo Traveller – 14 seater",
    track: { kind: "vehicle", vehicle: "tempo-traveller-14" },
    primaryCta: "Book 14 Seater",
    facts: [
      { label: "Seats", value: "14-seat layout" },
      { label: "Comfortable for", value: "12–14 travellers" },
      { label: "Next size up", value: "Mini bus" },
    ],
    note: tempoAvailabilityNote,
    sections: [
      {
        heading: "Before you step up to a bus",
        body: [
          "A 14-seater is still nimble enough for hill roads, temple towns and resort driveways where a bus can struggle. If your group is around fourteen, it is usually the most practical single vehicle. Beyond that, a mini bus or a combination of vehicles works better.",
        ],
        bullets: [
          "College and school group trips",
          "Large family reunions and pilgrimages",
          "Corporate team offsites",
        ],
      },
    ],
    idealFor: [
      { title: "College trips", text: "A class or club travelling together." },
      { title: "Big family gatherings", text: "Everyone in one vehicle, on one schedule." },
    ],
    faqs: [
      {
        q: "What if my group is larger than 14?",
        a: "Consider a mini bus, or combine a Tempo Traveller with an Innova. Share your headcount and we will suggest the best combination.",
      },
    ],
    related: [
      { label: "Mini Bus and Bus", href: "/vehicles/mini-bus", description: "For groups above 14." },
      { label: "12 Seater", href: "/tempo-traveller/12-seater", description: "A slightly smaller option." },
      { label: "All Tempo Travellers", href: "/tempo-traveller", description: "Compare every size." },
    ],
  },

  ac: {
    navLabel: "AC Tempo Traveller",
    confirmed: false,
    path: "/tempo-traveller/ac",
    meta: {
      title: "AC Tempo Traveller Rental in Bangalore | Air-Conditioned Group Travel",
      description:
        "Book an AC Tempo Traveller in Bangalore for comfortable group travel on long drives and summer trips. Choose your seat size and check availability.",
    },
    breadcrumbs: [home, tt, { name: "AC Tempo Traveller", path: "/tempo-traveller/ac" }],
    eyebrow: "Air-conditioned",
    h1: "AC Tempo Traveller Rental in Bangalore",
    intro:
      "On a long drive through the plains in April or a packed day of sightseeing, air-conditioning decides how fresh your group feels at the end of the day. An AC Tempo Traveller keeps the whole cabin comfortable, especially for elders and small children.",
    art: "tempo",
    whatsappMessage: "Hi RV Cabs, I am looking for an AC Tempo Traveller.",
    formVehicle: "Tempo Traveller – AC",
    track: { kind: "vehicle", vehicle: "tempo-traveller-ac" },
    primaryCta: "Book AC Tempo Traveller",
    facts: [
      { label: "Climate", value: "Air-conditioned cabin" },
      { label: "Sizes", value: "Confirmed on enquiry" },
      { label: "Best for", value: "Long drives, summer" },
    ],
    note: tempoAvailabilityNote,
    sections: [
      {
        heading: "When AC is worth choosing",
        body: [
          "Bangalore itself is mild, but many popular routes are not. Drives to Tirupati, Hampi, Hyderabad or Chennai can get very warm in the afternoon, and closed windows also keep out highway dust and noise. For groups with elders, infants or anyone unwell, AC is the safer choice.",
        ],
        bullets: [
          "Long trips through the plains, especially March to June",
          "Groups with elders, infants or health needs",
          "Weddings and events where guests need to arrive fresh",
        ],
      },
    ],
    idealFor: [
      { title: "Summer travel", text: "Beat the afternoon heat on long highway stretches." },
      { title: "Wedding guests", text: "Guests arrive at the venue fresh and comfortable." },
    ],
    faqs: [
      {
        q: "Is AC available in every seat size?",
        a: "Availability differs by vehicle and date. Tell us your group size and we will confirm the AC options available.",
      },
    ],
    related: [
      { label: "Non-AC Tempo Traveller", href: "/tempo-traveller/non-ac", description: "For cooler routes and hill trips." },
      { label: "12 Seater", href: "/tempo-traveller/12-seater", description: "A popular all-round size." },
      { label: "All Tempo Travellers", href: "/tempo-traveller", description: "Compare every option." },
    ],
  },

  "non-ac": {
    navLabel: "Non-AC Tempo Traveller",
    confirmed: false,
    path: "/tempo-traveller/non-ac",
    meta: {
      title: "Non-AC Tempo Traveller in Bangalore | Budget Group Travel",
      description:
        "Hire a Non-AC Tempo Traveller in Bangalore for hill-station trips, short local journeys and budget-conscious group travel. Check availability.",
    },
    breadcrumbs: [home, tt, { name: "Non-AC Tempo Traveller", path: "/tempo-traveller/non-ac" }],
    eyebrow: "Non air-conditioned",
    h1: "Non-AC Tempo Traveller in Bangalore",
    intro:
      "Heading to the hills, travelling in the cooler months or making a short local trip? A Non-AC Tempo Traveller is a practical, budget-conscious way to keep your group together when air-conditioning is not essential.",
    art: "tempo",
    whatsappMessage: "Hi RV Cabs, I am looking for a Non-AC Tempo Traveller.",
    formVehicle: "Tempo Traveller – Non-AC",
    track: { kind: "vehicle", vehicle: "tempo-traveller-non-ac" },
    primaryCta: "Book Non-AC Tempo Traveller",
    facts: [
      { label: "Climate", value: "Non air-conditioned" },
      { label: "Best for", value: "Hills, cooler months" },
      { label: "Benefit", value: "Lower fare than AC" },
    ],
    note: tempoAvailabilityNote,
    sections: [
      {
        heading: "Where Non-AC works well",
        body: [
          "Hill destinations such as Coorg, Chikmagalur, Ooty and Kodaikanal are cool for much of the year, and many travellers prefer the fresh air with the windows open. Non-AC vehicles also suit short local trips and groups keeping a close eye on the budget.",
        ],
        bullets: [
          "Hill-station trips and monsoon getaways",
          "Short local journeys within Bangalore",
          "Budget-conscious college and community groups",
        ],
      },
      {
        heading: "When to choose AC instead",
        body: [
          "For long drives through warmer regions, summer travel, or groups with elders and infants, an AC Tempo Traveller is the more comfortable choice.",
        ],
      },
    ],
    idealFor: [
      { title: "Hill trips", text: "Cool mountain air does the job of AC." },
      { title: "Budget groups", text: "Keep the group together at a lower fare." },
    ],
    faqs: [
      {
        q: "Is a Non-AC Tempo Traveller cheaper than AC?",
        a: "Non-AC vehicles are generally priced lower than AC ones. We share the exact quote for your trip when you enquire.",
      },
    ],
    related: [
      { label: "AC Tempo Traveller", href: "/tempo-traveller/ac", description: "Air-conditioned group travel." },
      { label: "Outstation Cab Booking", href: "/services/outstation-cab-booking", description: "Plan your trip from Bangalore." },
      { label: "All Tempo Travellers", href: "/tempo-traveller", description: "Compare every option." },
    ],
  },
};

export const tempoNav = [
  { href: "/tempo-traveller", label: "All Tempo Travellers" },
  ...Object.entries(tempoPages).map(([slug, p]) => ({ href: `/tempo-traveller/${slug}`, label: p.navLabel })),
];
