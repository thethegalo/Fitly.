
"use client";

import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function IAAdaptationPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const chartImage = PlaceHolderImages.find(img => img.id === "fitness-chart");

  const handleContinue = () => {
    router.push(`/fitness-quiz/knee-pain?${searchParams.toString()}`);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col font-['Montserrat'] overflow-x-hidden">
      {/* Header */}
      <header className="px-4 h-16 flex items-center justify-between sticky top-0 bg-white z-10">
        <button 
          onClick={() => router.back()}
          className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center active:bg-gray-100 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <h1 className="text-2xl font-[900] tracking-tighter absolute left-1/2 -translate-x-1/2">
          Flivy.
        </h1>
        <div className="w-10" />
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center px-8 pt-10 text-center">
        <div className="max-w-md w-full">
          <h2 className="text-[28px] font-[900] leading-tight mb-8 text-black px-2">
            Nossa IA <span className="text-[#007bff]">sempre se adaptará</span> ao seu progresso para chegar aos melhores resultados
          </h2>

          {/* Chart Image */}
          <div className="relative w-full aspect-[16/10] mb-12 rounded-[2rem] overflow-hidden shadow-2xl">
            <Image 
              src={chartImage?.imageUrl || "https://picsum.photos/seed/chart/600/400"}
              alt="Gráfico de Evolução"
              fill
              className="object-cover"
              data-ai-hint="fitness chart"
              unoptimized
            />
          </div>

          <p className="text-[17px] font-medium text-black leading-relaxed px-4 mb-12">
            Seu plano de treino personalizado garantirá que você faça um progresso consistente.
          </p>
        </div>

        {/* Footer Button */}
        <div className="mt-auto w-full max-w-md pb-12 px-6">
          <Button 
            onClick={handleContinue}
            className="w-full h-16 rounded-full text-lg font-extrabold bg-[#007bff] hover:bg-[#0056b3] text-white shadow-xl shadow-blue-100 active:scale-[0.98] transition-all"
          >
            Continuar
          </Button>
        </div>
      </main>
    </div>
  );
}
