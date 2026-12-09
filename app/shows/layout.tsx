import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Watchlist",
  description: "Liste der Shows",
};

export default function ShowsLayout({ children }: { children: React.ReactNode }) {
  return (
    <section>
      <nav>
        <Link href="/shows">All</Link> · <Link href="/shows/watchlist">Watchlist</Link>
      </nav>
      {children}
    </section>
  );
}