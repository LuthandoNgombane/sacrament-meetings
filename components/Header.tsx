import Link from "next/link";
import { auth } from "@/auth";
import { logout } from "@/lib/auth-actions";
import NavLinks from './NavLinks';
import { connection } from "next/server";

export default async function Header() {
  await connection();
  const session = await auth();

  const currentDate = new Intl.DateTimeFormat("en-ZA", {
    dateStyle: "full",
    timeZone: "Africa/Johannesburg",
  }).format(new Date());

  return (
    <header className="border-b border-slate-200 bg-white print:hidden">
      <div className="mx-auto max-w-5xl space-y-4 px-4 py-6">
        <div>
          <p className="text-2xl font-bold text-blue-900">
            Luthando Ngombane
          </p>
          <p className="text-sm text-slate-600">{currentDate}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <NavLinks />
          {session?.user ? (
            <form action={logout}>
              <button type="submit" className="rounded px-3 py-2 text-blue-900 hover:bg-blue-100">
                Sign out
              </button>
            </form>
          ) : (
            <Link href="/login" className="rounded px-3 py-2 text-blue-900 hover:bg-blue-100">
              Bishopric sign in
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}