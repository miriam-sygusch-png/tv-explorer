// app/shows/page.tsx
import Link from "next/link";
import { revalidatePath } from "next/cache"; // für das Neuladen der Seite
import { watchlist } from "./watchlist-store"; // Import des geteilten Speichers

type Show = { id: number; name: string; image: { medium: string } | null };

async function addToWatchlist(name: string) {
  "use server";
  watchlist.push(name);
  revalidatePath("/shows");
}

export default async function ShowsPage() {
    const res = await fetch("https://api.tvmaze.com/shows?page=0");
    const shows: Show[] = await res.json(); // dieser Endpoint liefert ein Array direkt

    return (
        <>
            <ul>
                {shows.map((show) => (
                    <li key={show.id}>
                        <Link href={`/shows/${show.id}`}>{show.name}</Link>
                        <form action={addToWatchlist.bind(null, show.name)}>
                            <button type="submit">＋ Watchlist</button>
                        </form>
                    </li>
                ))}
            </ul>
        </>
    );
}