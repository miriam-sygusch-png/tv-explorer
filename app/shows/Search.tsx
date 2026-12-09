"use client";
import { useRouter, useSearchParams } from "next/navigation";

export default function Search() {
  const router = useRouter();
  const q = useSearchParams().get("q") ?? "";
  return (
    <input
      defaultValue={q}
      onChange={(e) => router.push(`/shows?q=${e.target.value}`)}
      placeholder="Search…"
    />
  );
}