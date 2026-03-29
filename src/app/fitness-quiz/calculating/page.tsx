
"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function CalculatingPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [progress, setProgress] = useState(0);
  const [phraseIndex, setPhraseIndex] = useState(0);

  const phrases = [
    "Analisando seus dados",
    "Calculando o seu IMC",
    "Personalizando seu plano",
    "Ajustando intensidade",
    "Finalizando tudo..."
  ];

  useEffect(() => {
    const duration = 5000; // 5 segundos
    const interval = 50; // Atualiza a cada 50ms
    const step = 100 / (duration / interval);

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        return prev + step;
      });
    }, interval);

    // Troca de frases baseada no tempo
    const phraseInterval = setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % phrases.length);
    }, 1000);

    // Redirecionamento após conclusão
    const timeout = setTimeout(() => {
      router.push(`/fitness-quiz/results?${searchParams.toString()}`);
    }, duration + 500);

    return () => {
      clearInterval(timer);
      clearInterval(phraseInterval);
      clearTimeout(timeout);
    };
  }, [router, searchParams, phrases.length]);

  // Cálculo para o círculo de progresso
  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <div className="min-h-screen bg-[#f8f9fa] flex flex-col font-['Montserrat']">
      {/* Header */}
      <header className="px-4 h-16 flex items-center justify-center bg-white border-b border-gray-100">
        <h1 className="text-2xl font-[900] tracking-tighter">
          Fitify.
        </h1>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 pb-20">
        <div className="relative flex items-center justify-center mb-16">
          {/* Progress Circle SVG */}
          <svg className="w-48 h-48 transform -rotate-90">
            {/* Background Circle */}
            <circle
              cx="96"
              cy="96"
              r={radius}
              stroke="#f1f5f9"
              strokeWidth="12"
              fill="transparent"
            />
            {/* Progress Circle */}
            <circle
              cx="96"
              cy="96"
              r={radius}
              stroke="#007bff"
              strokeWidth="12"
              strokeDasharray={circumference}
              style={{ strokeDashoffset: offset }}
              strokeLinecap="round"
              fill="transparent"
              className="transition-all duration-75 ease-linear"
            />
          </svg>
          
          {/* Percentage Text */}
          <span className="absolute text-3xl font-[900] text-[#007bff]">
            {Math.floor(progress)}%
          </span>
        </div>

        {/* Dynamic Phrase */}
        <h2 className="text-[26px] font-[900] text-center text-black px-4 leading-tight animate-pulse">
          {phrases[phraseIndex]}
        </h2>
      </main>
    </div>
  );
}
