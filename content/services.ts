import type { LandingContent } from "./types";

const home = { name: "Home", path: "/" };
const services = { name: "Services", path: "/services" };

export const servicePages: Record<string, LandingContent> = {
  "local-car-rental": {
    path: "/services/local-car-rental",
    meta: {
      title: "Local Car Rental in Bangalore with Driver | Hourly & Full-Day Cabs",
      description:
        "Hire a car with driver for local use in Bangalore — by the hour or full day. Sedans, Innova and Tempo Travellers for errands, meetings and family outings.",
    },
    breadcrumbs: [home, services, { name: "Local Car Rental", path: "/services/local-car-rental" }],
    eyebrow: "Within Bangalore",
    h1: "Local Car Rental in Bangalore, With a Driver Who Knows the City",
    intro:
      "Keep one car and driver with you for the day instead of booking a new ride for every stop. Hospital visits, shopping, property viewings, family functions or a day of back-to-back meetings — your vehicle waits while you finish and moves when you are ready.",
    art: "sedan",
    whatsappMessage: "Hi RV Cabs, I need a car with driver for local use in Bangalore.",
    formVehicle: "Not sure — please suggest",
    formTravelType: "Local (within Bangalore)",
    track: { kind: "service", service: "local-car-rental" },
    primaryCta: "Check Availability",
    facts: [
      { label: "Booking style", value: "Hourly packages or full day" },
      { label: "Vehicles", value: "Hatchback to Tempo Traveller" },
      { label: "Best for", value: "Multiple stops in one day" },
    ],
    sections: [
      {
        heading: "How local rental works",
        body: [
          "Local rental is billed as a package of hours and kilometres rather than a single point-to-point trip. You tell us when the day starts, roughly where you need to go, and how many people are travelling. We suggest a package that fits and confirm the fare before the booking is final.",
          "If your plans run longer than expected, the trip simply continues and the extra time or distance is added according to the rates shared at booking — no need to find another cab in the middle of your day.",
        ],
      },
      {
        heading: "Choosing the right vehicle for city travel",
        body: [
          "For one or two people moving around central Bangalore, a hatchback or sedan is easiest to park and handle in traffic. Families with elders, or anyone carrying shopping and luggage, usually prefer an Innova for the extra space and comfort. For a group attending a function together, a Tempo Traveller keeps everyone in one vehicle.",
        ],
        bullets: [
          "Hatchback or sedan — 1 to 4 passengers, quick city errands",
          "Innova Crysta or Hycross — up to 7 passengers with more legroom",
          "Tempo Traveller or Urbania — groups who want to travel together",
        ],
      },
      {
        heading: "What to share when you enquire",
        body: [
          "Pickup area and start time, the approximate list of places you plan to visit, number of passengers and whether you need the car for a half-day or a full day. This lets us recommend a sensible package rather than guessing.",
        ],
      },
    ],
    idealFor: [
      { title: "Family errands", text: "Hospital appointments, shopping and visits to relatives across the city in one booking." },
      { title: "Business meetings", text: "A car that waits outside each office so you are never hunting for a ride between meetings." },
      { title: "Guests visiting Bangalore", text: "Show visiting family around the city without handing them over to unfamiliar app rides." },
      { title: "Events and functions", text: "Move family members between home, venue and hotel through the day." },
    ],
    faqs: [
      {
        q: "Can I book a car for just a few hours?",
        a: "Yes. Local rental is offered in hour-and-kilometre packages, so you can book for a half-day as well as a full day. Share your timing and we will suggest the right package.",
      },
      {
        q: "Does the driver wait while I finish my work?",
        a: "Yes. The vehicle stays with you for the booked duration, so the driver waits at each stop until you are ready to move on.",
      },
      {
        q: "How is the local rental fare calculated?",
        a: "The fare depends on the vehicle, the package hours and kilometres, and any extra time or distance used. Parking charges and tolls, where applicable, are explained when we share the quote.",
      },
    ],
    related: [
      { label: "Innova Local Rental", href: "/innova/local", description: "Extra comfort for families moving around the city." },
      { label: "Airport Pickup and Drop", href: "/services/airport-transfer", description: "Fixed transfers to and from Kempegowda Airport." },
      { label: "Sedan Cars", href: "/vehicles/sedan", description: "A practical choice for up to four passengers." },
    ],
    serviceType: "Local car rental with driver",
  },

  "outstation-cab-booking": {
    path: "/services/outstation-cab-booking",
    meta: {
      title: "Outstation Cab Booking from Bangalore | One-Way & Round Trips",
      description:
        "Book an outstation cab from Bangalore to Mysuru, Coorg, Ooty, Tirupati and beyond. Innova, Tempo Traveller, Urbania and buses for family and group trips.",
    },
    breadcrumbs: [home, services, { name: "Outstation Cab Booking", path: "/services/outstation-cab-booking" }],
    eyebrow: "Trips beyond Bangalore",
    h1: "Outstation Cab Booking from Bangalore for Families and Groups",
    intro:
      "Weekend getaways, temple visits, hill-station holidays and multi-day tours across South India. Choose a car for a small family, an Innova for long-distance comfort, or a Tempo Traveller, Force Urbania or bus when the whole group is travelling together.",
    art: "mpv",
    whatsappMessage: "Hi RV Cabs, I want to book an outstation cab from Bangalore.",
    formVehicle: "Not sure — please suggest",
    formTravelType: "Outstation",
    track: { kind: "service", service: "outstation-cab-booking" },
    primaryCta: "Get an Outstation Quote",
    facts: [
      { label: "Trip types", value: "One-way, round trip, multi-day" },
      { label: "Group size", value: "From 1 to large groups" },
      { label: "Popular picks", value: "Innova, Tempo Traveller" },
    ],
    sections: [
      {
        heading: "Pick a vehicle for the road, not just the headcount",
        body: [
          "Long drives magnify small discomforts. A car that feels fine for a 30-minute city ride can be tiring over six hours on the highway. That is why most families heading out of Bangalore choose an Innova Crysta or Hycross, and why groups of eight or more are usually happier in a Tempo Traveller or Force Urbania than split across two cars.",
        ],
        bullets: [
          "2 to 4 travellers with light luggage — sedan",
          "5 to 7 travellers or long distances — Innova Crysta or Hycross",
          "8 to 17 travellers — Tempo Traveller or Force Urbania",
          "Larger groups — mini bus or full-size bus",
        ],
      },
      {
        heading: "Popular weekend destinations from Bangalore",
        body: [
          "Mysuru, Coorg, Chikmagalur, Sakleshpur, Ooty, Wayanad, Kodaikanal, Hampi, Gokarna, Pondicherry and Tirupati are among the trips people most often plan from Bangalore. Tell us your route and the number of days, and we will suggest a vehicle and share the fare.",
        ],
      },
      {
        heading: "What affects an outstation fare",
        body: [
          "Outstation fares depend on the vehicle, total kilometres, number of days, and the driver's allowance for overnight trips. Tolls, parking and interstate permit charges vary by route. We explain each part of the quote before you confirm, so there are no surprises at the end of the trip.",
        ],
      },
    ],
    idealFor: [
      { title: "Weekend getaways", text: "Coorg, Chikmagalur or Ooty with the family — leave early and travel at your own pace." },
      { title: "Pilgrimage trips", text: "Tirupati, Dharmasthala, Melkote and other temple circuits, with flexible halts." },
      { title: "Multi-day tours", text: "A single vehicle and driver for a full itinerary across Karnataka and neighbouring states." },
      { title: "Group outings", text: "College, office and friends' trips in a Tempo Traveller, Urbania or bus." },
    ],
    faqs: [
      {
        q: "Do you offer one-way outstation cabs?",
        a: "One-way and round-trip options depend on the route and vehicle. Share your pickup and drop points and we will confirm what is possible and the fare for it.",
      },
      {
        q: "Are tolls and state permits included?",
        a: "Toll, parking and interstate permit charges depend on the route. We tell you clearly whether they are included in the quote or payable on actuals before you confirm the booking.",
      },
      {
        q: "Can we stop for meals and sightseeing on the way?",
        a: "Yes. The vehicle is booked for your trip, so reasonable halts for food, rest and sightseeing are part of the journey. Let us know your plan so the timing works for the driver too.",
      },
      {
        q: "How early should I book an outstation trip?",
        a: "As early as you can, especially for long weekends, festivals and holiday season, when Innovas and Tempo Travellers are in high demand.",
      },
    ],
    related: [
      { label: "Innova for Outstation", href: "/innova/outstation", description: "The family favourite for long highway drives." },
      { label: "Tempo Traveller Rental", href: "/tempo-traveller", description: "Group trips with room for everyone and their bags." },
      { label: "Mini Bus and Bus Hire", href: "/vehicles/mini-bus", description: "For larger groups travelling together." },
    ],
    serviceType: "Outstation cab booking",
  },

  "airport-transfer": {
    path: "/services/airport-transfer",
    meta: {
      title: "Bangalore Airport Cab Booking | Kempegowda Airport Pickup & Drop",
      description:
        "Pre-book a cab to or from Kempegowda International Airport, Bangalore. Sedans and Innovas for families, Tempo Travellers for groups. Book on WhatsApp or call.",
    },
    breadcrumbs: [home, services, { name: "Airport Pickup and Drop", path: "/services/airport-transfer" }],
    eyebrow: "Kempegowda International Airport",
    h1: "Bangalore Airport Pickup and Drop, Booked Ahead",
    intro:
      "Kempegowda International Airport is a long drive from most parts of the city, and the last thing you want before a flight is to wait for a ride. Pre-book a pickup from home or a drop from the terminal and travel with a vehicle sized for your luggage.",
    art: "sedan",
    whatsappMessage: "Hi RV Cabs, I want to book a cab for Bangalore airport pickup/drop.",
    formVehicle: "Not sure — please suggest",
    formTravelType: "Airport pickup / drop",
    track: { kind: "service", service: "airport-transfer" },
    primaryCta: "Book Airport Cab",
    facts: [
      { label: "Airport", value: "Kempegowda Intl. (BLR)" },
      { label: "Direction", value: "Pickup and drop" },
      { label: "Groups", value: "Innova & Tempo Traveller" },
    ],
    sections: [
      {
        heading: "Airport drops",
        body: [
          "Tell us your flight time and pickup address. We work back from the flight time, allowing for city traffic and the distance to Devanahalli, and agree a pickup time with you in advance — so you are not watching the clock at the door.",
        ],
      },
      {
        heading: "Airport pickups",
        body: [
          "Share your flight number and expected arrival. Baggage collection can take a while, so we coordinate the pickup with you once you have landed. You will have the driver's contact details before the day of travel.",
        ],
      },
      {
        heading: "Match the vehicle to your luggage",
        body: [
          "Airport trips are where luggage matters most. A sedan suits two to three people with check-in bags. A family of five with suitcases will be more comfortable in an Innova. For tour groups, wedding guests and team arrivals, a Tempo Traveller brings everyone to the hotel together.",
        ],
        bullets: [
          "Mention the number of check-in and cabin bags when you enquire",
          "Ask for a roof carrier on larger vehicles if you have extra luggage",
          "Share flight numbers for pickups so timing can be planned",
        ],
      },
    ],
    idealFor: [
      { title: "Early morning flights", text: "A pre-booked car means no last-minute searching at 4 AM." },
      { title: "Families with luggage", text: "An Innova or larger vehicle that fits everyone's bags in one trip." },
      { title: "Corporate arrivals", text: "Pickups for visiting clients and colleagues, arranged in advance." },
      { title: "Group arrivals", text: "Wedding guests or tour groups transferred together by Tempo Traveller." },
    ],
    faqs: [
      {
        q: "How early should I leave for Bangalore airport?",
        a: "It depends on where you start and the time of day. Share your pickup location and flight time and we will suggest a pickup time that leaves a comfortable buffer for traffic and check-in.",
      },
      {
        q: "What if my incoming flight is delayed?",
        a: "Share your flight number when you book. We coordinate pickup timing around the actual arrival — tell us as soon as you know of any change.",
      },
      {
        q: "Is airport parking or toll included?",
        a: "Airport parking and the airport road toll are explained in the quote we share, so you know exactly what the fare covers before you confirm.",
      },
    ],
    related: [
      { label: "Innova Local Rental", href: "/innova/local", description: "More room for families and their bags." },
      { label: "Tempo Traveller", href: "/tempo-traveller", description: "Airport transfers for groups of 9 to 14." },
      { label: "Corporate Cab Booking", href: "/services/corporate-cab-booking", description: "Regular airport runs for teams and guests." },
    ],
    serviceType: "Airport transfer",
  },

  "luxury-cab-booking": {
    path: "/services/luxury-cab-booking",
    meta: {
      title: "Luxury Car Rental in Bangalore with Chauffeur | Premium Cab Booking",
      description:
        "Book a premium car with chauffeur in Bangalore for VIP guests, business travel, special occasions and weddings. Enquire for current luxury vehicle availability.",
    },
    breadcrumbs: [home, services, { name: "Luxury Cab Booking", path: "/services/luxury-cab-booking" }],
    eyebrow: "Premium travel",
    h1: "Luxury Car Rental in Bangalore, Chauffeur-Driven",
    intro:
      "When the vehicle is part of the impression — receiving a senior executive, hosting overseas guests or arriving at an important celebration — a premium car with a well-presented driver makes the difference. Tell us the occasion and we will suggest what suits it.",
    art: "luxury",
    whatsappMessage: "Hi RV Cabs, I want to enquire about luxury car rental in Bangalore.",
    formVehicle: "Luxury car",
    formTravelType: "Local (within Bangalore)",
    track: { kind: "service", service: "luxury-cab-booking" },
    primaryCta: "Enquire About Luxury Cars",
    facts: [
      { label: "Service", value: "Chauffeur-driven only" },
      { label: "Best for", value: "VIPs, events, executives" },
      { label: "Availability", value: "Confirmed on enquiry" },
    ],
    note: "Luxury vehicles are limited and availability changes by date. We confirm the exact model before you book.",
    sections: [
      {
        heading: "When a premium car is worth it",
        body: [
          "A luxury car is about more than the badge. The quieter cabin, better seats and smoother ride make a real difference on longer drives, and the presentation matters when you are hosting someone important. Many of our luxury enquiries are for airport receptions, corporate roadshows, anniversaries and wedding arrivals.",
        ],
      },
      {
        heading: "Premium sedans and SUVs",
        body: [
          "Premium sedans suit executive travel and couples, while premium SUVs give a commanding presence and more space. Because high-end vehicles are booked well ahead, we confirm which model is available for your date when you enquire rather than promising a specific car upfront.",
        ],
      },
      {
        heading: "Planning a luxury booking",
        body: ["A little detail at the enquiry stage helps us get it right."],
        bullets: [
          "Date, start time and expected duration",
          "The occasion — airport reception, event, wedding or business",
          "Preferred vehicle type or model, if any",
          "Number of guests and luggage",
        ],
      },
    ],
    idealFor: [
      { title: "VIP and client pickups", text: "Receive guests at the airport or hotel in a car that reflects your standards." },
      { title: "Weddings", text: "A premium car for the couple's arrival or departure." },
      { title: "Anniversaries and celebrations", text: "Make a special evening feel special from the first mile." },
      { title: "Executive travel", text: "Comfortable, quiet travel between meetings across Bangalore." },
    ],
    faqs: [
      {
        q: "Which luxury cars are available?",
        a: "Availability of premium vehicles changes by date. Tell us the date and occasion and we will confirm which models are available before you book.",
      },
      {
        q: "Can I rent a luxury car without a driver?",
        a: "Our luxury bookings are chauffeur-driven, so you can relax while an experienced driver handles the road.",
      },
      {
        q: "Can a luxury car be decorated for a wedding?",
        a: "Ask us when you enquire. Decoration options are discussed case by case so that nothing is promised that cannot be arranged.",
      },
    ],
    related: [
      { label: "Wedding Car Rental", href: "/services/wedding-car-rental", description: "Guest transport and the couple's car, planned together." },
      { label: "Luxury Cars", href: "/vehicles/luxury", description: "Premium sedans and SUVs for special occasions." },
      { label: "Corporate Cab Booking", href: "/services/corporate-cab-booking", description: "Executive and guest travel for companies." },
    ],
    serviceType: "Luxury car rental with chauffeur",
  },

  "wedding-car-rental": {
    path: "/services/wedding-car-rental",
    meta: {
      title: "Wedding Car Rental in Bangalore | Guest Transport & Bridal Cars",
      description:
        "Wedding transport in Bangalore — Innovas for family, Tempo Travellers, Urbania and buses for guests, and a premium car for the couple, planned in one enquiry.",
    },
    breadcrumbs: [home, services, { name: "Wedding Car Rental", path: "/services/wedding-car-rental" }],
    eyebrow: "Weddings and family functions",
    h1: "Wedding Car Rental in Bangalore for Family, Guests and the Couple",
    intro:
      "A wedding means moving a lot of people between homes, hotels, the venue and the station or airport — often over several days. Plan every vehicle in one place: Innovas for close family, Tempo Travellers or buses for guests, and a premium car for the couple.",
    art: "luxury",
    whatsappMessage: "Hi RV Cabs, I need vehicles for a wedding in Bangalore.",
    formVehicle: "Multiple vehicles",
    formTravelType: "Wedding / event",
    track: { kind: "service", service: "wedding-car-rental" },
    primaryCta: "Plan Wedding Transport",
    facts: [
      { label: "Fleet mix", value: "Cars, Innova, TT, buses" },
      { label: "Duration", value: "Single day or multi-day" },
      { label: "Includes", value: "Guest & airport transfers" },
    ],
    sections: [
      {
        heading: "One plan for all your wedding transport",
        body: [
          "Wedding transport usually covers more than the main event: guest pickups from the airport and railway station, shuttles between hotel and venue, transport for the reception, and outstation family travel. Sharing the full schedule with us at once makes it easier to plan vehicles efficiently and keep everyone on time.",
        ],
      },
      {
        heading: "Which vehicles work where",
        body: ["Different parts of a wedding call for different vehicles. A typical plan looks like this:"],
        bullets: [
          "Premium car — the couple's arrival or departure",
          "Innova Crysta or Hycross — parents, elders and close family",
          "Tempo Traveller or Force Urbania — groups of relatives and friends",
          "Mini bus or bus — large guest movements between hotel and venue",
        ],
      },
      {
        heading: "Information that helps us plan",
        body: [
          "Event dates and venues, hotel locations, the approximate number of guests needing transport at each stage, and any airport or station arrivals. We will suggest a vehicle plan and share a quote for the full schedule.",
        ],
      },
    ],
    idealFor: [
      { title: "Guest shuttles", text: "Hotel-to-venue transport so guests are not left arranging their own rides." },
      { title: "Outstation relatives", text: "Airport and railway station pickups for family arriving from other cities." },
      { title: "Bride and groom", text: "A premium car for the couple's big moments." },
      { title: "Destination weddings", text: "Group travel from Bangalore to venues in Mysuru, Coorg and beyond." },
    ],
    faqs: [
      {
        q: "How early should we book wedding vehicles?",
        a: "Book as soon as your dates and venues are fixed. Wedding season dates fill quickly, especially for Innovas, Tempo Travellers and buses.",
      },
      {
        q: "Can you provide several vehicles for the same event?",
        a: "Yes, a mix of vehicles can be planned for one event. Share your schedule and guest numbers and we will confirm what can be arranged for your dates.",
      },
      {
        q: "Do you provide transport for weddings outside Bangalore?",
        a: "Yes, group travel from Bangalore to wedding venues in other cities can be arranged. Share the destination and dates for a quote.",
      },
    ],
    related: [
      { label: "Luxury Cab Booking", href: "/services/luxury-cab-booking", description: "A premium car for the couple." },
      { label: "Mini Bus and Bus", href: "/vehicles/mini-bus", description: "Move large guest groups in one trip." },
      { label: "Force Urbania", href: "/vehicles/force-urbania", description: "A refined van for family groups." },
    ],
    serviceType: "Wedding car rental",
  },

  "corporate-cab-booking": {
    path: "/services/corporate-cab-booking",
    meta: {
      title: "Corporate Cab Booking in Bangalore | Business Travel & Team Transport",
      description:
        "Corporate cab services in Bangalore for executive travel, client pickups, airport runs, offsites and team outings. Sedans, Innovas, Tempo Travellers and buses.",
    },
    breadcrumbs: [home, services, { name: "Corporate Cab Booking", path: "/services/corporate-cab-booking" }],
    eyebrow: "For companies and teams",
    h1: "Corporate Cab Booking in Bangalore for Executives and Teams",
    intro:
      "From a visiting director who needs an airport pickup to a team of forty heading to an offsite, corporate travel needs dependable vehicles, clear communication and billing that finance teams can work with. Tell us what you need and we will plan around it.",
    art: "mpv",
    whatsappMessage: "Hi RV Cabs, I want to discuss corporate cab requirements in Bangalore.",
    formVehicle: "Multiple vehicles",
    formTravelType: "Corporate",
    track: { kind: "service", service: "corporate-cab-booking" },
    primaryCta: "Discuss Corporate Travel",
    facts: [
      { label: "Use cases", value: "Executives, guests, teams" },
      { label: "Vehicles", value: "Sedan to full-size bus" },
      { label: "Booking", value: "One-off or recurring" },
    ],
    sections: [
      {
        heading: "Corporate travel we can support",
        body: [
          "Most corporate requirements fall into a few patterns. Tell us which ones apply and how often, and we will suggest how to handle them.",
        ],
        bullets: [
          "Executive and client travel between offices, hotels and meetings",
          "Airport pickups and drops for visiting staff and guests",
          "Team offsites, outings and conference transport",
          "Event transport for company functions and roadshows",
        ],
      },
      {
        heading: "Team outings and offsites",
        body: [
          "For offsites at resorts around Bangalore or team trips further away, a Tempo Traveller, Force Urbania or bus keeps the team together and arriving at the same time. It is often simpler and more economical than arranging many individual cabs.",
        ],
      },
      {
        heading: "Working with your admin and travel desk",
        body: [
          "Share your requirements, preferred booking process and billing details. For recurring travel we can discuss a booking routine that suits your admin team. Billing and invoicing details are confirmed directly with your company before any engagement.",
        ],
      },
    ],
    idealFor: [
      { title: "Visiting executives", text: "Airport, hotel and office transfers for senior leaders and clients." },
      { title: "Team offsites", text: "Group transport to resorts and venues in and around Bangalore." },
      { title: "Conferences and events", text: "Shuttle vehicles for delegates between hotel and venue." },
      { title: "Project travel", text: "Day rentals for staff visiting sites across the city." },
    ],
    faqs: [
      {
        q: "Do you handle recurring corporate bookings?",
        a: "Yes, we can discuss regular requirements such as frequent airport runs or weekly travel. Share the expected pattern so we can plan vehicles accordingly.",
      },
      {
        q: "Can you provide GST invoices?",
        a: "Billing and invoicing requirements are discussed and confirmed directly with your company when we set up the booking.",
      },
      {
        q: "Can you transport a large team for an offsite?",
        a: "Yes. Tempo Travellers, Force Urbania, mini buses and buses can be combined for larger groups. Tell us the headcount, date and destination.",
      },
    ],
    related: [
      { label: "Airport Pickup and Drop", href: "/services/airport-transfer", description: "Transfers for visiting staff and clients." },
      { label: "Force Urbania", href: "/vehicles/force-urbania", description: "Comfortable group travel for teams." },
      { label: "Mini Bus and Bus", href: "/vehicles/mini-bus", description: "Conference shuttles and large team outings." },
    ],
    serviceType: "Corporate cab service",
  },
};

export const serviceNav = [
  { slug: "local-car-rental", label: "Local Car Rental", short: "Hourly and full-day hire within the city" },
  { slug: "outstation-cab-booking", label: "Outstation Cab Booking", short: "Trips and tours beyond Bangalore" },
  { slug: "airport-transfer", label: "Airport Pickup and Drop", short: "Kempegowda Airport transfers" },
  { slug: "luxury-cab-booking", label: "Luxury Cab Booking", short: "Premium cars with chauffeur" },
  { slug: "wedding-car-rental", label: "Wedding Cab Booking", short: "Guest transport and the couple's car" },
  { slug: "corporate-cab-booking", label: "Corporate Cab Booking", short: "Executive and team travel" },
] as const;
