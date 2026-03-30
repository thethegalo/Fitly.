
"use client";

import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function DreamBodySelectionPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const gender = searchParams.get("gender") || "male";
  
  const femaleDreamBodies = [
    {
      id: "good-as-is",
      label: "O meu tá bom",
      image: null
    },
    {
      id: "thin",
      label: "Fino",
      image: "dream-thin-female"
    },
    {
      id: "toned",
      label: "Tonificado",
      image: "dream-toned-female"
    },
    {
      id: "curvy",
      label: "Curvilíneo",
      image: "dream-curvy-female"
    }
  ];

  const maleDreamBodies = [
    {
      id: "athletic",
      label: "Atlético",
      image: "dream-atl-male"
    },
    {
      id: "balanced",
      label: "Equilibrado",
      image: "dream-equi-male"
    },
    {
      id: "strong",
      label: "Forte",
      image: "dream-forte-male"
    }
  ];

  const dreamBodies = gender === "female" ? femaleDreamBodies : maleDreamBodies;

  const handleSelectDreamBody = (dreamId: string) => {
    const params = new URLSearchParams(searchParams);
    params.set("dreamBody", dreamId);
    router.push(`/fitness-quiz/focus?${params.toString()}`);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col font-['Montserrat']">
      {/* Progress Bar */}
      <div className="w-full h-1 bg-gray-100">
        <div className="w-[35%] h-full bg-[#007bff] transition-all duration-500" />
      </div>

      {/* Header */}
      <header className="px-4 h-16 flex items-center justify-between bg-white relative">
        <button 
          onClick={() => router.back()}
          className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center active:bg-gray-100 transition-colors z-10"
        >
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <h1 className="text-2xl font-[900] tracking-tighter absolute left-1/2 -translate-x-1/2">
          Flivy.
        </h1>
        <div className="w-10" />
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center px-6 pt-10 pb-10">
        <h2 className="text-[28px] font-[900] mb-12 text-center w-full max-w-md text-black leading-[1.1]">
          Qual a forma do corpo dos seus sonhos?
        </h2>

        <div className="w-full max-w-md space-y-4">
          {dreamBodies.map((body) => {
            const imageData = body.image ? PlaceHolderImages.find(img => img.id === body.image) : null;
            
            return (
              <button
                key={body.id}
                onClick={() => handleSelectDreamBody(body.id)}
                className="w-full bg-white rounded-3xl overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.05)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.1)] active:scale-[0.98] transition-all flex items-center justify-between text-left group h-[110px] border border-gray-50"
              >
                <span className="pl-8 text-xl font-bold text-gray-800">
                  {body.label}
                </span>
                {imageData?.imageUrl ? (
                  <div className="relative w-44 h-full shrink-0">
                    <Image
                      src={imageData.imageUrl}
                      alt={body.label}
                      fill
                      className="object-contain object-right py-2 transition-transform group-hover:scale-105"
                      data-ai-hint={imageData.imageHint}
                      unoptimized={true}
                    />
                  </div>
                ) : (
                  <div className="w-44 h-full" />
                )}
              </button>
            );
          })}
        </div>
      </main>
    </div>
  );
}
