import { redirect } from "next/navigation";
import { auth } from "@/lib/auth/server";

export default function LoginPage() {
    async function login(formData: FormData) {
        "use server";

        const email = formData.get("email") as string;
        const password = formData.get("password") as string;

        const { error } = await auth.signIn.email({ email, password });
        //const { error } = await auth.signUp.email({
            //email,
            //password,
            //name: "Test",
        //});

        if (error) {
            redirect("/login?error=1");
        }

        redirect("/shows/watchlist");
    }

    return (
        <main className="mx-auto max-w-md p-6">
            <h1 className="mb-4 text-2xl font-bold">Anmelden</h1>

            <form action={login} className="space-y-4">
                <input
                    name="email"
                    type="email"
                    placeholder="E-Mail"
                    required
                    className="w-full rounded border p-2"
                />
                <input
                    name="password"
                    type="password"
                    placeholder="Passwort"
                    required
                    className="w-full rounded border p-2"
                />
                <button
                    type="submit"
                    className="w-full rounded bg-blue-600 p-2 text-white"
                >
                    Einloggen
                </button>
            </form>
        </main>
    );
}