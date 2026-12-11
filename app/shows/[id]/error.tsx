 "use client"

export default function Error({ error, retry }: { error: Error, retry: () => void }) {
    return (
    <div className="flex flex-1 items-center justify-center">
      <h2>Etwas ist schiefgelaufen!</h2>
      <p>{error.message}</p>
      <button onClick={() => retry()}>Erneut versuchen</button>
    </div>
  );
}