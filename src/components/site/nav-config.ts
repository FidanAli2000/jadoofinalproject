export type NavItem = {
  label: string;
  href: string;
  match: (pathname: string, category: string | null) => boolean;
  className: string;
};

export const NAV_ITEMS: NavItem[] = [
  {
    label: "Destinations",
    href: "/destinations",
    match: (p, c) => p.startsWith("/destinations") && !c,
    className: "xl:w-[155px]",
  },
  {
    label: "Hotels",
    href: "/destinations?category=hotel-stays",
    match: (p, c) => p.startsWith("/destinations") && c === "hotel-stays",
    className: "lg:ml-8 xl:ml-0 xl:w-[115px]",
  },
  {
    label: "Flights",
    href: "/destinations?category=flight-packages",
    match: (p, c) => p.startsWith("/destinations") && c === "flight-packages",
    className: "lg:ml-8 xl:ml-0 xl:w-[115px]",
  },
  {
    label: "Bookings",
    href: "/bookings",
    match: (p) => p.startsWith("/bookings"),
    className: "lg:ml-8 xl:ml-0 xl:w-[74px]",
  },
];
