// app/shows/page.tsx
import Link from "next/link";
import { revalidatePath } from "next/cache"; // für das Neuladen der Seite
//import { watchlist } from "./watchlist-store"; // Import des geteilten Speichers
import { addToWatchlist as addToWatchlistDB } from "./watchlist-store";
import Search from "./Search";

type Show = { id: number; name: string; image: { medium: string } | null };

async function addToWatchlist(name: string) {
    "use server";
    await addToWatchlistDB(name);
    revalidatePath("/shows/watchlist");
}

export default async function ShowsPage({
    searchParams,
}: {
    searchParams: Promise<{ q?: string }>;
}) {
    const { q } = await searchParams; // ?q=breaking

    let shows: Show[];
    if (q) {
        const res = await fetch(`https://api.tvmaze.com/search/shows?q=${q}`);
        const data: { show: Show }[] = await res.json(); // [{ score, show }, ...]
        shows = data.map((d) => d.show);
    } else {
        const res = await fetch("https://api.tvmaze.com/shows?page=0");
        shows = ((await res.json()) as Show[]).slice(0, 24);
    }

    return (
        <>
            <Search />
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