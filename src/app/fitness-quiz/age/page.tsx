"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function AgeSelectionPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const gender = searchParams.get("gender");
  
  const [age, setAge] = useState<number>(0);

  const handleContinue = () => {
    if (age > 0) {
      router.push(`/fitness-quiz/weight?gender=${gender}&age=${age}`);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col font-['Montserrat']">
      {/* Header */}
      <header className="px-4 h-16 flex items-center justify-between border-b border-gray-100">
        <button 
          onClick={() => router.back()}
          className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-2xl font-[900] tracking-tighter absolute left-1/2 -translate-x-1/2">
          Fitify.
        </h1>
        <div className="w-10" /> {/* Spacer for centering */}
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center px-6 pt-12">
        <h2 className="text-3xl font-[900] mb-12 text-center">
          Que idade tem?
        </h2>

        <div className="w-full max-w-xs flex flex-col items-center">
          <div className="w-full border-2 border-black rounded-xl p-4 mb-2 flex justify-center items-center">
            <input
              type="number"
              value={age}
              onChange={(e) => setAge(parseInt(e.target.value) || 0)}
              className="text-4xl font-bold text-center w-full outline-none bg-transparent placeholder:text-gray-300"
              autoFocus
            />
          </div>
          <span className="text-sm font-bold text-black uppercase tracking-wider">
            anos
          </span>
        </div>

        {/* Footer Button - Positioned at bottom */}
        <div className="mt-auto w-full max-w-md pb-12">
          <Button 
            onClick={handleContinue}
            disabled={age <= 0}
            className={`w-full h-14 rounded-full text-lg font-bold transition-all ${
              age > 0 
              ? "bg-[#007bff] hover:bg-[#0056b3] text-white" 
              : "bg-[#b7d9ff] text-[#007bff] cursor-not-allowed"
            }`}
          >
            Continuar
          </Button>
        </div>
      </main>
    </div>
  );
}
