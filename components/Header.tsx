"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ThemeToggle } from "./ThemeToggle";
import { useAuth } from "../context/AuthContext";

export function Header() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const isAuthPage = pathname.startsWith("/login") || pathname.startsWith("/register");

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  return (
    <header className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
      <div className="flex items-center gap-3">
        <Link
          href="/"
          className="text-2xl font-semibold bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent"
        >
          ContactBook
        </Link>
      </div>
      <div className="flex items-center gap-3">
        <ThemeToggle />
        {!isAuthPage && user && (
          <>
            <span className="text-sm text-slate-600 dark:text-slate-300">Olá, {user.name}</span>
            <button
              onClick={handleLogout}
              className="rounded-full border border-red-500/70 px-3 py-1.5 text-sm text-red-100 bg-red-600/80 hover:bg-red-600 transition shadow-md shadow-red-500/25"
            >
              Sair
            </button>
          </>
        )}
      </div>
    </header>
  );
}
