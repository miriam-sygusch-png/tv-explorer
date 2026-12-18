"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth/client";

export function AuthStatus() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  if (isPending) {
    return <span className="text-sm text-gray-500">...</span>;
  }

  if (!session?.user) {
    return (
      <Link href="/login" className="text-sm font-medium underline">
        Login
      </Link>
    );
  }

  async function handleLogout() {
    await authClient.signOut();
    router.push("/login");
    router.refresh();
  }

  return (
    <div className="flex items-center gap-3 text-sm">
      <span>{session.user.email}</span>
      <button
        onClick={handleLogout}
        className="rounded border px-2 py-1 hover:bg-gray-100"
      >
        Logout
      </button>
    </div>
  );
}