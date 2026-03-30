
"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";

export default function FitnessLevelPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const options = [
    { id: "great", label: "Estou em grande forma" },
    { id: "good", label: "Estou em forma" },
    { id: "not-so-good", label: "Não estou em grande forma" },
  ];

  const handleSelectLevel = (levelId: string) => {
    const params = new URLSearchParams(searchParams);
    params.set("fitnessLevel", levelId);
    router.push(`/fitness-quiz/ia-adaptation?${params.toString()}`);
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] flex flex-col font-['Montserrat']">
      {/* Progress Bar */}
      <div className="w-full h-1 bg-gray-100">
        <div className="w-[50%] h-full bg-[#007bff] transition-all duration-500" />
      </div>

      {/* Header */}
      <header className="px-4 h-16 flex items-center justify-between bg-white">
        <button 
          onClick={() => router.back()}
          className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <h1 className="text-2xl font-[900] tracking-tighter absolute left-1/2 -translate-x-1/2">
          Flivy.
        </h1>
        <div className="w-10" />
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center px-6 pt-12">
        <div className="w-full max-w-md">
          <h2 className="text-[32px] font-[900] mb-10 text-left text-black leading-tight">
            Está em forma?
          </h2>

          <div className="space-y-3">
            {options.map((option) => (
              <button
                key={option.id}
                onClick={() => handleSelectLevel(option.id)}
                className="w-full bg-white rounded-2xl h-20 px-6 flex items-center text-left shadow-sm hover:shadow-md transition-all border border-transparent hover:border-gray-100 group"
              >
                <span className="text-base font-bold text-gray-800 group-hover:text-black">
                  {option.label}
                </span>
              </button>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
