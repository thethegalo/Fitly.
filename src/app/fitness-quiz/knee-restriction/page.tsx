
"use client";

import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export default function KneeRestrictionPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const kneeImage = "https://s3.typebot.io/public/workspaces/cmml2oniw000g04l7gwmqelu1/typebots/cmnbokglz000f04jr9tz0nttk/blocks/jik24trrz894aq04o2o65olb?v=1774787026300";

  const handleContinue = () => {
    router.push(`/fitness-quiz/pushups?${searchParams.toString()}`);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col font-['Montserrat'] overflow-x-hidden">
      {/* Progress Bar */}
      <div className="w-full h-1 bg-gray-100">
        <div className="w-[65%] h-full bg-[#007bff] transition-all duration-500" />
      </div>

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
      <main className="flex-1 flex flex-col items-center px-8 pt-6 text-center">
        <div className="max-w-md w-full">
          <h2 className="text-[28px] font-[900] leading-[1.2] mb-12 text-black px-2">
            Vamos <span className="text-[#007bff]">restringir exercícios</span> que sejam pesados para os joelhos
          </h2>

          {/* Knee Restriction Image */}
          <div className="relative w-full aspect-[4/3] mb-12 rounded-[2.5rem] overflow-hidden shadow-sm bg-gray-50">
            <Image 
              src={kneeImage}
              alt="Restrição de joelho"
              fill
              className="object-cover"
              unoptimized
              priority
            />
          </div>

          <div className="space-y-4 mb-12">
            <p className="text-[15px] font-medium text-black leading-relaxed px-4">
              Você sempre pode alterar essa configuração mais tarde.
            </p>
            <p className="text-[15px] font-medium text-black leading-relaxed px-4">
              Consulte o seu médico ou outro profissional de saúde caso tenha dúvidas.
            </p>
          </div>
        </div>

        {/* Footer Button Container */}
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
