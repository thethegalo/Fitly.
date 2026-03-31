"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function CalculatingPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [progress, setProgress] = useState(0);
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [mounted, setMounted] = useState(false);

  const phrases = [
    "Analisando seus dados",
    "Calculando o seu IMC",
    "Personalizando seu plano",
    "Ajustando intensidade",
    "Finalizando tudo no fitly."
  ];

  useEffect(() => {
    setMounted(true);
    const duration = 5000;
    const interval = 50;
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

    const phraseInterval = setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % phrases.length);
    }, 1000);

    const timeout = setTimeout(() => {
      router.push(`/fitness-quiz/results?${searchParams.toString()}`);
    }, duration + 500);

    return () => {
      clearInterval(timer);
      clearInterval(phraseInterval);
      clearTimeout(timeout);
    };
  }, [router, searchParams, phrases.length]);

  if (!mounted) return null;

  const radius = 60; // Reduced from 70
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <div className="min-h-screen bg-white flex flex-col font-['Montserrat']">
      <header className="px-4 h-14 flex items-center justify-center bg-white border-b border-gray-100 sticky top-0 z-10">
        <h1 className="text-xl font-[900] tracking-tighter text-black">
          fitly.
        </h1>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center px-6 pb-20">
        <div className="relative flex items-center justify-center mb-10">
          <svg className="w-40 h-40 transform -rotate-90">
            <circle
              cx="80"
              cy="80"
              r={radius}
              stroke="#f1f5f9"
              strokeWidth="10"
              fill="transparent"
            />
            <circle
              cx="80"
              cy="80"
              r={radius}
              stroke="#007bff"
              strokeWidth="10"
              strokeDasharray={circumference}
              style={{ strokeDashoffset: offset }}
              strokeLinecap="round"
              fill="transparent"
              className="transition-all duration-75 ease-linear"
            />
          </svg>
          
          <span className="absolute text-2xl font-[900] text-[#007bff]">
            {Math.floor(progress)}%
          </span>
        </div>

        <h2 className="text-xl sm:text-2xl font-[900] text-center text-black px-4 leading-tight animate-pulse">
          {phrases[phraseIndex]}
        </h2>
      </main>
    </div>
  );
}
