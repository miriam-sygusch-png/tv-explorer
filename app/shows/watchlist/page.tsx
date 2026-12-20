import { auth } from "@/lib/auth/server";
import { getWatchlist } from "../watchlist-store";

export default async function WatchlistPage() {
  const { data: session } = await auth.getSession();
  const userId = session!.user.id;
  const watchlist = await getWatchlist(userId);
  return (
    <ul>
      {watchlist.length ? watchlist.map((n) => <li key={n}>{n}</li>) : <li>empty!</li>}
    </ul>
  );
}