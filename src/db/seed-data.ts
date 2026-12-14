
export const categoriesSeed = [
  {
    slug: "guided-tours",
    name: "Guided Tours",
    description: "Small-group journeys led by local guides, with hotels and transfers included.",
  },
  {
    slug: "hotel-stays",
    name: "Hotel Stays",
    description: "Hand-picked hotels with breakfast and flexible check-in, ideal for short breaks.",
  },
  {
    slug: "flight-packages",
    name: "Flight Packages",
    description: "Return flights bundled with hotels and airport transfers at one price.",
  },
] as const;

export const destinationsSeed = [
  {
    slug: "rome-italy",
    name: "Rome, Italy",
    country: "Italy",
    image: "/images/rome.png",
    bestSeason: "April – June, September – October",
    rating: 4.8,
    featured: true,
    sortOrder: 1,
    summary:
      "Walk through 3,000 years of history, from the Colosseum to the Vatican, and end every day with Roman trattoria dinners.",
    description:
      "Rome is an open-air museum where ancient ruins, Renaissance piazzas and lively neighbourhoods sit side by side. Our Rome journeys combine skip-the-line entry to the Colosseum, Roman Forum and Vatican Museums with free time to explore Trastevere, Monti and the Spanish Steps at your own pace. Hotels are centrally located so the city's highlights are within walking distance.",
  },
  {
    slug: "london-uk",
    name: "London, UK",
    country: "United Kingdom",
    image: "/images/london.png",
    bestSeason: "May – September",
    rating: 4.7,
    featured: true,
    sortOrder: 2,
    summary:
      "Royal palaces, world-class museums and West End theatre, plus day trips to Oxford, Windsor and the Cotswolds.",
    description:
      "London blends centuries of royal heritage with one of the world's most creative cultural scenes. Explore Westminster, the Tower of London and the British Museum, take an evening river cruise along the Thames, and catch a West End show. Longer itineraries add day trips to Windsor Castle, Oxford and the villages of the Cotswolds.",
  },
  {
    slug: "full-europe",
    name: "Full Europe",
    country: "Multi-country",
    image: "/images/europe.png",
    bestSeason: "May – September",
    rating: 4.9,
    featured: true,
    sortOrder: 3,
    summary:
      "A grand tour from Helsinki to Paris through eight countries, travelling by rail, ferry and coach.",
    description:
      "Our Full Europe programme is a once-in-a-lifetime grand tour. Starting in Helsinki, you cross the Baltic to Stockholm, continue through Copenhagen, Berlin, Prague, Vienna and Amsterdam, and finish in Paris. Every leg is planned for you, with comfortable hotels, scenic rail journeys and a dedicated tour manager throughout.",
  },
  {
    slug: "greece",
    name: "Greece",
    country: "Greece",
    image: "/images/greece.png",
    bestSeason: "May – October",
    rating: 4.8,
    featured: false,
    sortOrder: 4,
    summary:
      "Whitewashed villages, Aegean sunsets and ancient sites, from Athens to Santorini and Mykonos.",
    description:
      "Greece pairs world-famous archaeology with some of the most beautiful islands on earth. Begin in Athens at the Acropolis, then sail to the Cyclades to watch the sunset over Santorini's caldera, swim in turquoise coves on Mykonos and taste local cuisine in family-run tavernas.",
  },
] as const;

function departures(dates: string[]) {
  return dates.join(",");
}

export const packagesSeed = [
  {
    slug: "rome-classic-10-days",
    destination: "rome-italy",
    category: "guided-tours",
    title: "Classic Rome & Vatican",
    durationDays: 10,
    price: 5420,
    seatsPerDeparture: 16,
    departures: departures(["2027-03-12", "2027-04-09", "2027-05-14", "2027-06-11", "2027-09-17"]),
    includes:
      "9 nights in a 4-star central hotel;Daily breakfast;Skip-the-line Colosseum & Vatican tickets;Licensed local guide;Airport transfers",
    description:
      "Ten unhurried days in the Eternal City with expert guides at the Colosseum, Roman Forum, Pantheon and Vatican Museums, a day trip to Tivoli's villas and a cooking class in Trastevere.",
  },
  {
    slug: "rome-long-weekend",
    destination: "rome-italy",
    category: "hotel-stays",
    title: "Rome Long Weekend",
    durationDays: 4,
    price: 1890,
    seatsPerDeparture: 20,
    departures: departures(["2027-02-19", "2027-03-26", "2027-04-23", "2027-05-28"]),
    includes: "3 nights in a boutique hotel near Piazza Navona;Daily breakfast;Vatican Museums entry;Airport transfers",
    description:
      "A short city break in a boutique hotel steps from Piazza Navona, with Vatican Museums tickets included and plenty of free time for gelato and evening strolls.",
  },
  {
    slug: "london-12-days",
    destination: "london-uk",
    category: "guided-tours",
    title: "London & the Cotswolds",
    durationDays: 12,
    price: 4200,
    seatsPerDeparture: 18,
    departures: departures(["2027-04-05", "2027-05-10", "2027-06-07", "2027-07-12", "2027-08-16"]),
    includes:
      "11 nights in 4-star hotels;Daily breakfast;West End theatre ticket;Day trips to Windsor, Oxford and the Cotswolds;Thames river cruise",
    description:
      "Twelve days covering London's royal landmarks and museums, a West End show and day trips to Windsor Castle, Oxford and the honey-coloured villages of the Cotswolds.",
  },
  {
    slug: "london-city-break",
    destination: "london-uk",
    category: "flight-packages",
    title: "London City Break with Flights",
    durationDays: 5,
    price: 2150,
    seatsPerDeparture: 24,
    departures: departures(["2027-02-26", "2027-03-19", "2027-04-16", "2027-05-21"]),
    includes: "Return economy flights;4 nights in Covent Garden;Daily breakfast;24-hour hop-on hop-off bus pass",
    description:
      "Return flights and four nights in Covent Garden, with a hop-on hop-off bus pass so you can see Big Ben, Buckingham Palace and Tower Bridge on your own schedule.",
  },
  {
    slug: "full-europe-28-days",
    destination: "full-europe",
    category: "guided-tours",
    title: "Full Europe Grand Tour",
    durationDays: 28,
    price: 15000,
    seatsPerDeparture: 22,
    departures: departures(["2027-05-03", "2027-06-07", "2027-07-05", "2027-08-02"]),
    includes:
      "27 nights in 4-star hotels;Daily breakfast and 12 dinners;All rail, ferry and coach travel;Dedicated tour manager;City tours in 8 capitals",
    description:
      "Eight capitals in 28 days: Helsinki, Stockholm, Copenhagen, Berlin, Prague, Vienna, Amsterdam and Paris, linked by an overnight Baltic ferry and scenic rail journeys.",
  },
  {
    slug: "europe-capitals-14-days",
    destination: "full-europe",
    category: "flight-packages",
    title: "Four Capitals by Rail",
    durationDays: 14,
    price: 7900,
    seatsPerDeparture: 20,
    departures: departures(["2027-04-12", "2027-05-17", "2027-09-06"]),
    includes: "Return flights;13 nights in central hotels;First-class rail passes;Daily breakfast",
    description:
      "Fly into Berlin and out of Paris, travelling first class by rail through Prague and Vienna with four nights in most cities.",
  },
  {
    slug: "trip-to-greece",
    destination: "greece",
    category: "guided-tours",
    title: "Trip To Greece",
    durationDays: 16,
    price: 3600,
    seatsPerDeparture: 24,
    departures: departures(["2027-06-14", "2027-07-12", "2027-08-09", "2027-09-13"]),
    includes:
      "15 nights in hotels and island guesthouses;Daily breakfast;Ferry tickets between islands;Acropolis guided visit;Santorini sunset cruise",
    description:
      "Led by our guide Robbin Joseph, this trip starts at the Acropolis in Athens and island-hops by ferry to Naxos, Santorini and Mykonos.",
  },
  {
    slug: "santorini-escape",
    destination: "greece",
    category: "hotel-stays",
    title: "Santorini Caldera Escape",
    durationDays: 7,
    price: 2400,
    seatsPerDeparture: 12,
    departures: departures(["2027-05-08", "2027-06-05", "2027-09-04", "2027-10-02"]),
    includes: "6 nights in a caldera-view hotel;Daily breakfast;Wine-tasting tour;Port transfers",
    description:
      "A week in a caldera-view hotel in Oia, with a wine-tasting tour of the island's volcanic vineyards and evenings free for the famous sunsets.",
  },
] as const;

export const reviewsSeed = [
  {
    authorName: "Mike Taylor",
    authorTitle: "Lahore, Pakistan",
    avatar: "/images/avatar.png",
    content:
      "“Booking our Rome trip took minutes, and every ticket was ready when we arrived. Our guide made the Vatican effortless.”",
    rating: 5,
    destination: "rome-italy",
  },
  {
    authorName: "Chris Thomas",
    authorTitle: "CEO of Red Button",
    avatar: null,
    content:
      "“The Full Europe tour was perfectly paced: eight countries, zero logistics stress, and hotels better than we expected.”",
    rating: 5,
    destination: "full-europe",
  },
  {
    authorName: "Sara Ahmadova",
    authorTitle: "Baku, Azerbaijan",
    avatar: null,
    content:
      "“Santorini was a dream. Clear prices, friendly support before we left, and a sunset cruise we will never forget.”",
    rating: 5,
    destination: "greece",
  },
] as const;
