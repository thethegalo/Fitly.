
"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { Hammer, Library } from "lucide-react";

export function Navbar() {
  const pathname = usePathname();
  
  // Ocultar navbar na landing page para manter o design limpo da imagem
  if (pathname === "/") return null;

  return (
    <nav className="border-b bg-card sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-headline font-bold text-xl text-primary">
          <Hammer className="w-6 h-6 text-accent" />
          <span>QuizForge</span>
        </Link>
        <div className="flex items-center gap-6 text-sm font-medium">
          <Link href="/builder" className="hover:text-accent transition-colors flex items-center gap-1.5">
            <Library className="w-4 h-4" />
            My Quizzes
          </Link>
          <Link href="/builder/new" className="bg-accent text-accent-foreground px-4 py-2 rounded-full hover:opacity-90 transition-opacity">
            New Quiz
          </Link>
        </div>
      </div>
    </nav>
  );
}
