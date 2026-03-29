
"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";

export default function NameInputPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const [name, setName] = useState<string>("");

  const handleContinue = () => {
    if (name.trim().length >= 2) {
      const params = new URLSearchParams(searchParams);
      params.set("name", name.trim());
      // After name, we go to the motivation readiness screen
      router.push(`/fitness-quiz/starting-motivation?${params.toString()}`);
    }
  };

  const isValid = name.trim().length >= 2;

  return (
    <div className="min-h-screen bg-[#f8f9fa] flex flex-col font-['Montserrat']">
      {/* Progress Bar */}
      <div className="w-full h-1 bg-gray-100">
        <div className="w-[95%] h-full bg-[#007bff]" />
      </div>

      {/* Header */}
      <header className="px-4 h-16 flex items-center justify-between bg-white border-b border-gray-100">
        <button 
          onClick={() => router.back()}
          className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <h1 className="text-2xl font-[900] tracking-tighter absolute left-1/2 -translate-x-1/2 text-black">
          Fitify.
        </h1>
        <div className="w-10" />
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center px-6 pt-10">
        <div className="w-full max-w-md">
          <h2 className="text-[28px] font-[900] mb-10 text-left text-black leading-tight">
            Como devemos chamá-lo?
          </h2>

          <div className="w-full border-2 border-black rounded-2xl p-6 bg-white mb-4">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Nome"
              className="text-3xl font-bold text-center w-full outline-none bg-transparent placeholder:text-gray-200 text-black"
              autoFocus
            />
          </div>
        </div>

        {/* Footer Button */}
        <div className="mt-auto w-full max-w-md pb-12">
          <Button 
            onClick={handleContinue}
            disabled={!isValid}
            className={cn(
              "w-full h-16 rounded-full text-lg font-extrabold transition-all",
              isValid 
              ? "bg-[#007bff] hover:bg-[#0056b3] text-white shadow-lg shadow-blue-100" 
              : "bg-[#b7d9ff] text-white cursor-not-allowed opacity-70"
            )}
          >
            Continuar
          </Button>
        </div>
      </main>
    </div>
  );
}
