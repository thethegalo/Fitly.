
"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { Hammer, Library } from "lucide-react";

export function Navbar() {
  const pathname = usePathname();
  
  if (pathname === "/") return null;
  if (pathname.startsWith("/fitness-quiz/")) return null;

  return (
    <nav className="border-b bg-card sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-xl text-black">
          <span className="font-[900] tracking-tighter">fitly.</span>
        </Link>
        <div className="flex items-center gap-6 text-sm font-medium">
          <Link href="/builder" className="hover:text-primary transition-colors flex items-center gap-1.5">
            <Library className="w-4 h-4" />
            Meus Quizzes
          </Link>
          <Link href="/builder/new" className="bg-[#007bff] text-white px-4 py-2 rounded-full hover:bg-[#0056b3] transition-colors">
            Novo Quiz
          </Link>
        </div>
      </div>
    </nav>
  );
}
