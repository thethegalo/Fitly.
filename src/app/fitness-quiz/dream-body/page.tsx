
"use client";

import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function DreamBodySelectionPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const gender = searchParams.get("gender") || "male";
  
  const dreamBodies = [
    {
      id: "athletic",
      label: "Atlético",
      maleImage: "dream-atl-male",
      femaleImage: "dream-atl-female"
    },
    {
      id: "balanced",
      label: "Equilibrado",
      maleImage: "dream-equi-male",
      femaleImage: "dream-equi-female"
    },
    {
      id: "strong",
      label: "Forte",
      maleImage: "dream-forte-male",
      femaleImage: "dream-forte-female"
    }
  ];

  const handleSelectDreamBody = (dreamId: string) => {
    const params = new URLSearchParams(searchParams);
    params.set("dreamBody", dreamId);
    router.push(`/fitness-quiz/calculating?${params.toString()}`);
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] flex flex-col font-['Montserrat']">
      {/* Progress Bar */}
      <div className="w-full h-1 bg-gray-100">
        <div className="w-[90%] h-full bg-[#007bff]" />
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
          Fitify.
        </h1>
        <div className="w-10" />
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center px-6 pt-12">
        <h2 className="text-[28px] font-[900] mb-12 text-center text-black leading-[1.1] max-w-xs">
          Qual a forma do corpo dos seus sonhos?
        </h2>

        <div className="w-full max-w-md space-y-4">
          {dreamBodies.map((body) => {
            const imageId = gender === "female" ? body.femaleImage : body.maleImage;
            const imageData = PlaceHolderImages.find(img => img.id === imageId);
            
            return (
              <button
                key={body.id}
                onClick={() => handleSelectDreamBody(body.id)}
                className="w-full bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all flex items-center justify-between text-left group h-32"
              >
                <span className="pl-6 text-lg font-bold text-gray-800">
                  {body.label}
                </span>
                <div className="relative w-44 h-full shrink-0">
                  <Image
                    src={imageData?.imageUrl || "https://picsum.photos/seed/dream/400/300"}
                    alt={body.label}
                    fill
                    className="object-contain object-right py-2 transition-transform group-hover:scale-105"
                    data-ai-hint={imageData?.imageHint || "fitness dream body"}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </main>
    </div>
  );
}
