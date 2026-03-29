
"use client";

import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function BodyTypeSelectionPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const gender = searchParams.get("gender") || "male";
  
  const bodyTypes = [
    {
      id: "ectomorph",
      label: "Ectomorfo",
      maleImage: "body-ecto-male",
      femaleImage: "body-ecto-female"
    },
    {
      id: "mesomorph",
      label: "Mesomorfo",
      maleImage: "body-meso-male",
      femaleImage: "body-meso-female"
    },
    {
      id: "endomorph",
      label: "Endomorfo",
      maleImage: "body-endo-male",
      femaleImage: "body-endo-female"
    }
  ];

  const handleSelectBodyType = (typeId: string) => {
    const params = new URLSearchParams(searchParams);
    params.set("bodyType", typeId);
    // Próxima etapa seria o cálculo ou outra pergunta
    router.push(`/fitness-quiz/calculating?${params.toString()}`);
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] flex flex-col font-['Montserrat']">
      {/* Progress Bar */}
      <div className="w-full h-1 bg-gray-100">
        <div className="w-[80%] h-full bg-[#007bff]" />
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
        <h2 className="text-3xl font-[900] mb-12 text-center text-black leading-tight">
          Qual o seu tipo de corpo?
        </h2>

        <div className="w-full max-w-md space-y-4">
          {bodyTypes.map((type) => {
            const imageId = gender === "female" ? type.femaleImage : type.maleImage;
            const imageData = PlaceHolderImages.find(img => img.id === imageId);
            
            return (
              <button
                key={type.id}
                onClick={() => handleSelectBodyType(type.id)}
                className="w-full bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all flex items-center justify-between text-left group h-32"
              >
                <span className="pl-6 text-lg font-bold text-gray-800">
                  {type.label}
                </span>
                <div className="relative w-40 h-full shrink-0">
                  <Image
                    src={imageData?.imageUrl || "https://picsum.photos/seed/body/400/300"}
                    alt={type.label}
                    fill
                    className="object-contain object-right py-2 transition-transform group-hover:scale-105"
                    data-ai-hint={imageData?.imageHint || "fitness body"}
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
