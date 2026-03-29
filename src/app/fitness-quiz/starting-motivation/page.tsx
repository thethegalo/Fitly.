
"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";

export default function StartingMotivationPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const options = [
    { id: "very", label: "Estou bastante motivado(a)!" },
    { id: "normal", label: "Estou motivado(a)" },
    { id: "not-much", label: "Não muito" },
  ];

  const handleSelectMotivation = (id: string) => {
    const params = new URLSearchParams(searchParams);
    params.set("startingMotivation", id);
    // Finally routing to the calculating/processing screen
    router.push(`/fitness-quiz/calculating?${params.toString()}`);
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] flex flex-col font-['Montserrat']">
      {/* Progress Bar - Close to the end */}
      <div className="w-full h-1 bg-gray-100">
        <div className="w-[98%] h-full bg-[#007bff]" />
      </div>

      {/* Header */}
      <header className="px-4 h-16 flex items-center justify-between bg-white border-b border-gray-100">
        <button 
          onClick={() => router.back()}
          className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <h1 className="text-2xl font-[900] tracking-tighter absolute left-1/2 -translate-x-1/2">
          Fitify.
        </h1>
        <div className="w-10" />
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center px-6 pt-10">
        <div className="w-full max-w-md">
          <h2 className="text-[28px] font-[900] mb-10 text-left text-black leading-tight">
            Você se sente motivado(a) para começar?
          </h2>

          <div className="space-y-3">
            {options.map((option) => (
              <button
                key={option.id}
                onClick={() => handleSelectMotivation(option.id)}
                className="w-full bg-white rounded-2xl h-20 px-8 flex items-center text-left shadow-sm hover:shadow-md transition-all border border-transparent hover:border-gray-100 group"
              >
                <span className="text-lg font-bold text-gray-800 group-hover:text-black">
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
