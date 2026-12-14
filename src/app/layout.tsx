import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Jadoo — Travel, enjoy and live a new and full life",
    template: "%s · Jadoo",
  },
  description:
    "Book hand-picked trips to Rome, London, Greece and across Europe. Flights, hotels and guided tours planned for you by Jadoo.",
  applicationName: "Jadoo",
  keywords: ["travel agency", "tour packages", "Rome", "London", "Greece", "Europe tours", "book a trip"],
  openGraph: {
    type: "website",
    siteName: "Jadoo",
    title: "Jadoo — Travel, enjoy and live a new and full life",
    description: "Hand-picked trips, best flights and local events. Book your next trip in 3 easy steps.",
    images: [{ url: "/images/traveller.png", width: 765, height: 764, alt: "Jadoo traveller" }],
  },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/favicon.ico" },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body className="min-h-screen antialiased" suppressHydrationWarning>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-heading focus:shadow-lg"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
