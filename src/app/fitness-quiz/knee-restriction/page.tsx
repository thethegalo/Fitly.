
"use client";

import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function KneeRestrictionPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const imageData = PlaceHolderImages.find(img => img.id === "knee-pain-info");

  const handleContinue = () => {
    router.push(`/fitness-quiz/calculating?${searchParams.toString()}`);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col font-['Montserrat']">
      {/* Progress Bar */}
      <div className="w-full h-1 bg-gray-100">
        <div className="w-[50%] h-full bg-[#007bff]" />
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
      <main className="flex-1 flex flex-col items-center px-6 pt-10">
        <div className="max-w-md w-full text-center">
          <h2 className="text-2xl sm:text-[28px] font-[900] leading-[1.1] mb-10 text-black px-4">
            Vamos <span className="text-[#007bff]">restringir exercícios</span> que sejam pesados para os joelhos
          </h2>

          <div className="relative aspect-[4/3] w-full rounded-[2rem] overflow-hidden mb-8 shadow-sm">
            <Image
              src={imageData?.imageUrl || "https://picsum.photos/seed/knee-restriction/600/400"}
              alt="Restrição de joelho"
              fill
              className="object-cover"
              data-ai-hint={imageData?.imageHint || "man knee pain"}
            />
          </div>

          <p className="text-[15px] font-medium text-black leading-relaxed px-2 text-center">
            Você sempre pode alterar essa configuração mais tarde. Consulte o seu médico ou outro profissional de saúde caso tenha dúvidas.
          </p>
        </div>

        {/* Footer Button */}
        <div className="mt-auto w-full max-w-md pb-12 px-6">
          <Button 
            onClick={handleContinue}
            className="w-full h-16 rounded-full text-lg font-extrabold bg-[#007bff] hover:bg-[#0056b3] text-white shadow-lg shadow-blue-100 transition-all"
          >
            Continuar
          </Button>
        </div>
      </main>
    </div>
  );
}
