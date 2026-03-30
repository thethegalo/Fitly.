
"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function CheckoutPage() {
  const [timeLeft, setTimeLeft] = useState(586);
  const [promoTime, setPromoTime] = useState(586);
  const searchParams = useSearchParams();
  const gender = searchParams.get("gender") || "male";

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => (prev > 0 ? prev - 1 : 0));
      setPromoTime(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const nowImg = PlaceHolderImages.find(img => img.id === (gender === "female" ? "checkout-now-female" : "checkout-now-male"))?.imageUrl || "";
  const goalImg = PlaceHolderImages.find(img => img.id === (gender === "female" ? "checkout-goal-female" : "checkout-goal-male"))?.imageUrl || "";
  const badgeImg = PlaceHolderImages.find(img => img.id === "guarantee-badge")?.imageUrl || "";
  const featuredImg = PlaceHolderImages.find(img => img.id === "featured-in")?.imageUrl || "";

  const [selectedPlan, setSelectedPlan] = useState("4-weeks");

  const plans = [
    { id: "1-week", label: "Plano de 1 semana", price: "R$ 4,38", oldPrice: "R$ 11,20", discount: "61% DE DESCONTO", sub: "por dia" },
    { id: "4-weeks", label: "Plano de 4 semanas", price: "R$ 2,38", oldPrice: "R$ 6,10", discount: "61% DE DESCONTO", popular: true, sub: "por dia" },
    { id: "12-weeks", label: "Plano de 12 semanas", price: "R$ 1,59", oldPrice: "R$ 4,07", discount: "61% DE DESCONTO", sub: "por dia" },
  ];

  const PricingSection = () => (
    <div className="space-y-6">
      <div className="bg-[#f0f7ff] rounded-2xl overflow-hidden border border-blue-100">
        <div className="bg-[#007bff] text-white py-3 px-6 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Check className="w-4 h-4" />
            <span className="text-sm font-black italic tracking-tighter">Fitify_61</span>
          </div>
          <span className="text-sm font-black">61% DE DESCONTO</span>
        </div>
        <div className="py-2.5 text-[#007bff] text-xs font-black uppercase tracking-widest text-center flex items-center justify-center gap-2">
          Código promocional ativo por: 
          <span className="bg-[#007bff] text-white px-2 py-0.5 rounded text-[10px]">{formatTime(promoTime)}</span>
        </div>
      </div>

      <div className="space-y-3">
        {plans.map((plan) => (
          <button
            key={plan.id}
            onClick={() => setSelectedPlan(plan.id)}
            className={cn(
              "w-full bg-white rounded-2xl p-5 text-left border-2 transition-all relative",
              selectedPlan === plan.id ? "border-[#007bff] shadow-lg" : "border-gray-100"
            )}
          >
            {plan.popular && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#007bff] text-white text-[10px] font-black px-5 py-1 rounded-full uppercase z-10">
                Mais popular
              </div>
            )}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className={cn(
                  "w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0",
                  selectedPlan === plan.id ? "border-[#007bff] bg-[#007bff]" : "border-gray-200"
                )}>
                  {selectedPlan === plan.id && <Check className="w-3.5 h-3.5 text-white stroke-[4px]" />}
                </div>
                <div>
                  <p className="text-[15px] font-bold text-black">{plan.label}</p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-[9px] font-black text-[#007bff] px-1.5 py-0.5 bg-blue-50 rounded uppercase">{plan.discount}</span>
                    <span className="text-[10px] text-gray-300 line-through font-bold">{plan.oldPrice}</span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <p className="text-[10px] text-gray-400 font-bold mb-0.5">{plan.id === "1-week" ? "R$ 30,66" : "apenas"}</p>
                <p className="text-lg font-black text-black leading-none">{plan.price}</p>
                <p className="text-[10px] font-bold text-gray-400 mt-0.5">{plan.sub}</p>
              </div>
            </div>
          </button>
        ))}
      </div>

      <Button className="w-full h-16 rounded-full bg-[#007bff] hover:bg-[#0056b3] text-lg font-black text-white shadow-xl shadow-blue-100 uppercase tracking-tight transition-all active:scale-[0.98]">
        Obter meu plano
      </Button>
    </div>
  );

  return (
    <div className="min-h-screen bg-white flex flex-col font-['Montserrat'] pb-20">
      <div className="bg-white px-4 h-16 flex items-center justify-between sticky top-0 z-50 border-b border-gray-100 shadow-sm">
        <h1 className="text-2xl font-black tracking-tighter">Fitify.</h1>
        <div className="flex items-center gap-3">
          <div className="hidden xs:flex flex-col items-end">
             <span className="text-[8px] font-bold text-gray-400 uppercase tracking-tight">Desconto termina em:</span>
             <span className="text-[10px] text-black font-black">{formatTime(timeLeft)}</span>
          </div>
          <Button size="sm" className="bg-[#007bff] hover:bg-[#0056b3] rounded-full text-[10px] font-black px-4 h-8 uppercase">
            Obter meu plano
          </Button>
        </div>
      </div>

      <main className="flex-1 max-w-xl mx-auto w-full px-6 pt-10 space-y-16">
        <section className="space-y-10">
          <div className="flex gap-4">
            <div className="flex-1 space-y-4">
              <p className="text-center text-[11px] font-[900] text-gray-300 uppercase tracking-widest">Agora</p>
              <div className="relative aspect-[1/1.3] rounded-[2.5rem] overflow-hidden shadow-inner bg-gray-50 border border-gray-100">
                {nowImg && <Image src={nowImg} alt="Agora" fill className="object-cover" unoptimized priority />}
              </div>
              <div className="space-y-5 pt-2">
                <div className="text-center space-y-1.5">
                  <p className="text-[10px] text-gray-400 font-[800] uppercase tracking-wide">Gordura corporal</p>
                  <p className="text-[14px] font-black text-black">Muito alta</p>
                  <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div className="w-[85%] h-full bg-[#007bff]" />
                  </div>
                </div>
                <div className="text-center space-y-1.5">
                  <p className="text-[10px] text-gray-400 font-[800] uppercase tracking-wide">Nível de fitness</p>
                  <p className="text-[14px] font-black text-black">Iniciante</p>
                  <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div className="w-[20%] h-full bg-[#007bff]" />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex-1 space-y-4">
              <p className="text-center text-[11px] font-[900] text-[#007bff] uppercase tracking-widest">Seu objetivo</p>
              <div className="relative aspect-[1/1.3] rounded-[2.5rem] overflow-hidden shadow-inner bg-blue-50 border border-blue-100">
                {goalImg && <Image src={goalImg} alt="Objetivo" fill className="object-cover" unoptimized priority />}
              </div>
              <div className="space-y-5 pt-2">
                <div className="text-center space-y-1.5">
                  <p className="text-[10px] text-gray-400 font-[800] uppercase tracking-wide">Gordura corporal</p>
                  <p className="text-[14px] font-black text-black">Normal</p>
                  <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div className="w-[45%] h-full bg-[#007bff]" />
                  </div>
                </div>
                <div className="text-center space-y-1.5">
                  <p className="text-[10px] text-gray-400 font-[800] uppercase tracking-wide">Nível de fitness</p>
                  <p className="text-[14px] font-black text-black">Avançado</p>
                  <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div className="w-[90%] h-full bg-[#007bff]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="text-center space-y-10">
          <h2 className="text-[28px] font-black leading-[1.1] text-black px-2 uppercase italic tracking-tighter">
            O seu plano de treino personalizado está pronto!
          </h2>
          <PricingSection />
        </section>

        <section className="space-y-8 py-4">
          <h3 className="text-[12px] font-black text-black text-center uppercase tracking-[0.2em] opacity-40">Como visto em</h3>
          <div className="relative w-full h-16 opacity-50 grayscale flex items-center justify-center px-4">
            {featuredImg && <Image src={featuredImg} alt="Featured in logos" fill className="object-contain" unoptimized />}
          </div>
        </section>

        <section className="bg-gray-50 rounded-[3rem] p-10 text-center space-y-6 border border-gray-100">
          <div className="relative w-24 h-24 mx-auto">
            {badgeImg && <Image src={badgeImg} alt="Garantia" fill className="object-contain" unoptimized />}
          </div>
          <h3 className="text-[17px] font-black text-black uppercase italic tracking-tight">Garantia de reembolso de 30 dias</h3>
          <p className="text-[11px] font-medium text-gray-400 leading-relaxed px-2">
            Temos certeza de que você ficará satisfeito com nosso plano de treino. Se você testar o plano por 30 dias e não obtiver resultados, entre em contato conosco e nós devolveremos seu dinheiro.
          </p>
        </section>
      </main>
    </div>
  );
}
