export type InfoPage = {
  title: string;
  eyebrow: string;
  intro: string;
  sections: { heading: string; body: string }[];
};

export const INFO_PAGES: Record<string, InfoPage> = {
  about: {
    eyebrow: "Company",
    title: "About Jadoo",
    intro:
      "Jadoo is a small travel company that designs carefully paced trips to the cities and islands our team loves. We handle the planning so you can focus on the journey.",
    sections: [
      {
        heading: "What we do",
        body: "We combine hotels, transport and expert local guides into trips with clear, all-inclusive prices. Every itinerary is tested by our own team before it goes on sale.",
      },
      {
        heading: "How we work",
        body: "Groups are small, departures are fixed in advance, and you always see live seat availability before you book. If something changes, a real person contacts you.",
      },
    ],
  },
  careers: {
    eyebrow: "Company",
    title: "Careers",
    intro: "We're a remote-friendly team of trip designers, guides and engineers who care about travel done well.",
    sections: [
      {
        heading: "Open roles",
        body: "We don't have open positions right now. You're welcome to introduce yourself through the Help/FAQ page and we'll keep your details on file.",
      },
    ],
  },
  mobile: {
    eyebrow: "Company",
    title: "Jadoo on mobile",
    intro:
      "Our iPhone and Android apps are in development. Until they launch, this website works fully on any phone browser.",
    sections: [
      {
        heading: "What you can already do on mobile",
        body: "Search trips, save favorites, reserve seats and check the status of your bookings from your phone's browser, with the same account you use on desktop.",
      },
    ],
  },
  help: {
    eyebrow: "Contact",
    title: "Help & FAQ",
    intro: "Answers to the questions travellers ask us most often.",
    sections: [
      {
        heading: "How does booking work?",
        body: "Choose a trip and departure date, then reserve seats. The booking is created as pending while our team confirms availability; we then contact you to arrange payment and change the status to confirmed.",
      },
      {
        heading: "Can I cancel?",
        body: "Yes. Open the booking in My bookings and choose Cancel booking before the departure date. Your seats are released immediately.",
      },
      {
        heading: "Do you take payment online?",
        body: "Not yet. No card details are collected on this website; payment is arranged directly with our team after confirmation.",
      },
    ],
  },
  press: {
    eyebrow: "Contact",
    title: "Press",
    intro: "Journalists and creators can request trip details, images and interviews with our trip designers.",
    sections: [
      {
        heading: "Media resources",
        body: "Destination descriptions and photography on this site may be referenced with credit to Jadoo. For anything else, contact us through Help/FAQ.",
      },
    ],
  },
  affiliates: {
    eyebrow: "Contact",
    title: "Affiliates",
    intro: "Travel writers and agencies can partner with Jadoo to recommend our trips.",
    sections: [
      {
        heading: "Partnership",
        body: "Our affiliate programme is being prepared. Reach out through Help/FAQ to be notified when applications open.",
      },
    ],
  },
  "airline-fees": {
    eyebrow: "More",
    title: "Airline fees",
    intro: "Understand what's included when a Jadoo trip includes flights.",
    sections: [
      {
        heading: "Baggage",
        body: "Flight packages include one cabin bag per traveller. Checked baggage depends on the airline and fare, and is listed on your booking confirmation.",
      },
      {
        heading: "Seat selection and changes",
        body: "Airlines may charge for seat selection or date changes. We always tell you about these charges before you agree to them.",
      },
    ],
  },
  airlines: {
    eyebrow: "More",
    title: "Airlines we fly with",
    intro: "We choose scheduled carriers with good punctuality records and convenient connection times.",
    sections: [
      {
        heading: "Choosing flights",
        body: "For flight packages we compare full-service and low-cost airlines and pick the best mix of price, schedule and baggage allowance for each departure.",
      },
    ],
  },
  "low-fare-tips": {
    eyebrow: "More",
    title: "Low fare tips",
    intro: "Simple ways to travel for less without sacrificing comfort.",
    sections: [
      {
        heading: "Travel in shoulder season",
        body: "Spring and early autumn often have lower prices, fewer crowds and pleasant weather in Europe.",
      },
      {
        heading: "Book early for small groups",
        body: "Seats on popular departures sell out first. Reserving early secures the date without paying until we confirm.",
      },
      {
        heading: "Be flexible with dates",
        body: "Use the travel-date filter on the Destinations page to compare departures within 30 days of your preferred date.",
      },
    ],
  },
};
