import { getWatchlist } from "../watchlist-store";

export default async function WatchlistPage() {
  const watchlist = await getWatchlist();
  return (
    <ul>
      {watchlist.length ? watchlist.map((n) => <li key={n}>{n}</li>) : <li>empty!</li>}
    </ul>
  );
}