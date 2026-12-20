// app/shows/[id]/page.tsx

import Image from "next/image";
import LikeButton from "../LikeButton";

type Show = {
    id: number;
    name: string;
    genres: string[];
    premiered: string | null;
    rating: { average: number | null };
    image: { medium: string } | null;
};

// Dynamischer Tab-Titel
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const res = await fetch(`https://api.tvmaze.com/shows/${id}`);

    if (!res.ok) {
        return {
            title: `Serie #${id} nicht gefunden`,
        };
    }

    const show: Show = await res.json();


    return {
        title: `#${id} ${show.name}`, // oder einfach nur: title: show.name
    };
}

export default async function ShowDetail({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params; // im App Router ist params ein Promise -> await
    const res = await fetch(`https://api.tvmaze.com/shows/${id}`);

    if (!res.ok) {
        return (
            <article>
                <h1>Serie #{id} nicht gefunden</h1>
                <p>Diese ID existiert leider nicht! Klick noch einmal auf Random!</p>
            </article>
        );
    }

    const show: Show = await res.json();

    return (
        <article>
            <h1>{show.name} (#{show.id})</h1>
            {show.image && <Image src={show.image.medium} alt={show.name} />}
            <LikeButton />
            <p>Genres: {show.genres.join(", ") || "—"}</p>
            <p>Premiered: {show.premiered ?? "—"} · Rating: {show.rating.average ?? "—"}</p>
        </article>
    );
}