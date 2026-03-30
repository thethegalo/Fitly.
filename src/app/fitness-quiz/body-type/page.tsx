
"use client";

import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function BodyTypeSelectionPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const gender = searchParams.get("gender") || "male";
  
  const maleBodyTypes = [
    {
      id: "ectomorph",
      label: "Ectomorfo",
      image: "body-ecto-male"
    },
    {
      id: "mesomorph",
      label: "Mesomorfo",
      image: "body-meso-male"
    },
    {
      id: "endomorph",
      label: "Endomorfo",
      image: "body-endo-male"
    }
  ];

  const femaleBodyTypes = [
    {
      id: "hourglass",
      label: "Ampulheta",
      image: "body-hourglass-female"
    },
    {
      id: "rectangle",
      label: "Retângulo",
      image: "body-rectangle-female"
    },
    {
      id: "pear",
      label: "Pêra",
      image: "body-pear-female"
    },
    {
      id: "round",
      label: "Rodada",
      image: "body-round-female"
    }
  ];

  const bodyTypes = gender === "female" ? femaleBodyTypes : maleBodyTypes;

  const handleSelectBodyType = (typeId: string) => {
    const params = new URLSearchParams(searchParams);
    params.set("bodyType", typeId);
    router.push(`/fitness-quiz/dream-body?${params.toString()}`);
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] flex flex-col font-['Montserrat']">
      {/* Progress Bar */}
      <div className="w-full h-1 bg-gray-100">
        <div className="w-[30%] h-full bg-[#007bff] transition-all duration-500" />
      </div>

      {/* Header */}
      <header className="px-4 h-16 flex items-center justify-between bg-white sticky top-0 z-10">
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
      <main className="flex-1 flex flex-col items-center px-6 pt-10">
        <h2 className="text-[28px] font-[900] mb-12 text-center text-black leading-tight">
          Qual o seu tipo de corpo?
        </h2>

        <div className="w-full max-w-md space-y-4">
          {bodyTypes.map((type) => {
            const imageData = PlaceHolderImages.find(img => img.id === type.image);
            
            return (
              <button
                key={type.id}
                onClick={() => handleSelectBodyType(type.id)}
                className="w-full bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-md active:scale-[0.98] transition-all flex items-center justify-between text-left group h-36 border border-gray-50"
              >
                <span className="pl-8 text-xl font-bold text-gray-800">
                  {type.label}
                </span>
                <div className="relative w-44 h-full shrink-0">
                  {imageData?.imageUrl ? (
                    <Image
                      src={imageData.imageUrl}
                      alt={type.label}
                      fill
                      className="object-contain object-right py-2 px-2 transition-transform group-hover:scale-105"
                      data-ai-hint={imageData.imageHint}
                      unoptimized={true}
                    />
                  ) : (
                    <div className="w-full h-full bg-gray-100 flex items-center justify-center">
                      <span className="text-[10px] text-gray-400">Carregando...</span>
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </main>
    </div>
  );
}
