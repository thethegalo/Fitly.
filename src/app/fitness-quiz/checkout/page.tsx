
"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Check, Star, ShieldCheck, Zap, Lock, CreditCard, Apple, Timer, Dumbbell, Target, Clock } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";

export default function CheckoutPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const gender = searchParams.get("gender") || "male";
  
  const [timeLeft, setTimeLeft] = useState(586); // ~9:46
  const [promoTime, setPromoTime] = useState(586);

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

  const images = {
    now: PlaceHolderImages.find(img => img.id === "checkout-now-male"),
    goal: PlaceHolderImages.find(img => img.id === "checkout-goal-male"),
    badge: PlaceHolderImages.find(img => img.id === "guarantee-badge")
  };

  const [selectedPlan, setSelectedPlan] = useState("4-weeks");

  const plans = [
    { id: "1-week", label: "Plano de 1 semanas", price: "R$ 4,38", oldPrice: "R$ 11,20", discount: "61% DE DESCONTO", sub: "por dia" },
    { id: "4-weeks", label: "Plano de 4 semanas", price: "R$ 2,38", oldPrice: "R$ 6,10", discount: "61% DE DESCONTO", popular: true, sub: "por dia" },
    { id: "12-weeks", label: "Plano de 12 semanas", price: "R$ 1,59", oldPrice: "R$ 4,07", discount: "61% DE DESCONTO", sub: "por dia" },
  ];

  const PricingSection = () => (
    <div className="space-y-6">
      <div className="bg-[#f0f7ff] rounded-2xl overflow-hidden border border-blue-100">
        <div className="bg-[#007bff] text-white py-3 px-6 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Check className="w-4 h-4" />
            <span className="text-sm font-black">Fitify_61</span>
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
      {/* Top Banner */}
      <div className="bg-white px-4 h-16 flex items-center justify-between sticky top-0 z-50 border-b border-gray-100 shadow-sm">
        <h1 className="text-2xl font-black tracking-tighter">Fitify.</h1>
        <div className="flex items-center gap-3">
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-tight hidden xs:inline">Desconto termina em: <span className="text-black font-black">{formatTime(timeLeft)}</span></span>
          <Button size="sm" className="bg-[#007bff] hover:bg-[#0056b3] rounded-full text-[10px] font-black px-4 h-8 uppercase">
            Obter meu plano
          </Button>
        </div>
      </div>

      <main className="flex-1 max-w-xl mx-auto w-full px-6 pt-10 space-y-16">
        
        {/* Comparison Section */}
        <section className="space-y-10">
          <div className="flex gap-4">
            <div className="flex-1 space-y-4">
              <p className="text-center text-[10px] font-black text-gray-400 uppercase tracking-widest">Agora</p>
              <div className="relative aspect-[1/1.4] rounded-[2rem] overflow-hidden shadow-inner bg-gray-50 border border-gray-100">
                <Image src={images.now?.imageUrl || ""} alt="Agora" fill className="object-cover" unoptimized />
              </div>
              <div className="space-y-3">
                <div className="text-center">
                  <p className="text-[9px] text-gray-400 font-bold uppercase tracking-wider mb-1">Gordura corporal</p>
                  <p className="text-[13px] font-black text-black">Muito alta</p>
                  <div className="w-full h-1 bg-gray-100 rounded-full mt-2 overflow-hidden">
                    <div className="w-[85%] h-full bg-[#007bff]" />
                  </div>
                </div>
                <div className="text-center">
                  <p className="text-[9px] text-gray-400 font-bold uppercase tracking-wider mb-1">Nível de fitness</p>
                  <p className="text-[13px] font-black text-black">Iniciante</p>
                  <div className="w-full h-1 bg-gray-100 rounded-full mt-2 overflow-hidden">
                    <div className="w-[20%] h-full bg-[#007bff]" />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex-1 space-y-4">
              <p className="text-center text-[10px] font-black text-[#007bff] uppercase tracking-widest">Seu objetivo</p>
              <div className="relative aspect-[1/1.4] rounded-[2rem] overflow-hidden shadow-inner bg-blue-50 border border-blue-100">
                <Image src={images.goal?.imageUrl || ""} alt="Objetivo" fill className="object-cover" unoptimized />
              </div>
              <div className="space-y-3">
                <div className="text-center">
                  <p className="text-[9px] text-gray-400 font-bold uppercase tracking-wider mb-1">Gordura corporal</p>
                  <p className="text-[13px] font-black text-black">Normal</p>
                  <div className="w-full h-1 bg-gray-100 rounded-full mt-2 overflow-hidden">
                    <div className="w-[45%] h-full bg-[#007bff]" />
                  </div>
                </div>
                <div className="text-center">
                  <p className="text-[9px] text-gray-400 font-bold uppercase tracking-wider mb-1">Nível de fitness</p>
                  <p className="text-[13px] font-black text-black">Avançado</p>
                  <div className="w-full h-1 bg-gray-100 rounded-full mt-2 overflow-hidden">
                    <div className="w-[90%] h-full bg-[#007bff]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing Title */}
        <section className="text-center space-y-8">
          <h2 className="text-2xl font-black leading-[1.15] text-black px-2 uppercase italic">
            O seu plano de treino personalizado está pronto!
          </h2>
          <PricingSection />
        </section>

        {/* Highlights */}
        <section className="space-y-8">
          <h3 className="text-xl font-black text-black text-center uppercase">Destaques do plano</h3>
          <div className="space-y-6 px-2">
            {[
              { icon: Zap, title: "Emagreça e tonifique", desc: "com seu plano de treino personalizado" },
              { icon: Timer, title: "Treinos diários de 10 a 30 minutos", desc: "com mais de 1000 vídeos de exercícios" },
              { icon: Dumbbell, title: "Nenhum equipamento necessário", desc: "mas todos os tipos de ferramentas são compatíveis" },
              { icon: Target, title: "Use rastreadores integrados", desc: "para acompanhar seu progresso e manter a motivação" },
              { icon: Star, title: "Não perca a motivação com o treinador IA", desc: "orientando você para um estilo de vida mais saudável" },
            ].map((item, i) => (
              <div key={i} className="flex gap-5">
                <div className="w-10 h-10 bg-blue-50 rounded-xl shadow-sm flex items-center justify-center text-[#007bff] shrink-0">
                  <item.icon className="w-5 h-5" />
                </div>
                <div className="text-left pt-1">
                  <p className="text-sm font-black text-black mb-0.5">{item.title}</p>
                  <p className="text-xs font-medium text-gray-500 leading-tight">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Media Mentions */}
        <section className="space-y-8 py-4">
          <h3 className="text-[13px] font-black text-black text-center uppercase tracking-widest">Como visto em</h3>
          <div className="grid grid-cols-3 gap-y-10 items-center opacity-30 grayscale px-4">
             <div className="flex justify-center"><p className="font-serif font-black text-xl">CNN</p></div>
             <div className="flex justify-center"><p className="font-sans font-black text-[13px]">healthline</p></div>
             <div className="flex justify-center"><p className="font-serif italic font-bold text-xl">VOGUE</p></div>
             <div className="flex justify-center"><p className="font-serif font-bold text-xs uppercase">BAZAAR</p></div>
             <div className="flex justify-center"><p className="font-serif font-black text-sm uppercase">The Times</p></div>
             <div className="flex justify-center"><p className="font-sans font-black text-xs uppercase">TechRadar</p></div>
             <div className="flex justify-center col-span-3"><p className="font-serif italic font-bold text-xl">ELLE</p></div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="space-y-6">
          {[
            { name: "Maria Elisa G.", stars: 5, text: "Eu amo o aplicativo! Tenho 54 anos e consigo fazer todos os exercícios. Sempre fiz academia, mas com a idade, este é o primeiro aplicativo perfeito e feito conforme a nossa perfil. Parabéns." },
            { name: "Marcos M.", stars: 5, text: "Excelente. Eu que tenho uma rotina corrida e não gosto de ir para academia estou adorando, pois consigo me exercitar facilmente em casa com exercícios rápidos e adequados para o meu ritmo e idade." },
            { name: "Fernando V.", stars: 5, text: "Muito bom esse app! Ele planeja treino de acordo com sua necessidade. Como sou sedentarista tive treino inicial leve com 10 min. Foi ótimo!! Fiquei dolorido mas não me descurou quando você tá começando, isso dá vontade de seguir em frente! Custa uns 200 por 1 ano!!" },
          ].map((t, i) => (
            <div key={i} className="bg-white border border-gray-100 rounded-[2rem] p-8 shadow-sm space-y-4">
              <div className="flex justify-between items-center">
                <p className="text-sm font-black text-black">{t.name}</p>
                <div className="flex gap-0.5">
                  {[...Array(t.stars)].map((_, j) => (
                    <Star key={j} className="w-3.5 h-3.5 text-[#ff9d00] fill-[#ff9d00]" />
                  ))}
                </div>
              </div>
              <p className="text-xs font-medium text-gray-500 leading-relaxed italic">"{t.text}"</p>
            </div>
          ))}
          <p className="text-[9px] text-gray-400 text-center font-bold">* Avaliações da App Store e do Google Play</p>
        </section>

        {/* Repeating Pricing Title */}
        <section className="text-center space-y-8 pt-10">
          <h2 className="text-2xl font-black leading-[1.15] text-black px-2 uppercase italic">
            O seu plano de treino personalizado está pronto!
          </h2>
          <PricingSection />
        </section>

        {/* Guarantee Section */}
        <section className="bg-gray-50 rounded-[2.5rem] p-10 text-center space-y-6">
          <div className="relative w-32 h-32 mx-auto">
             <Image 
                src={images.badge?.imageUrl || "https://join.gofitify.com/images/subscription/money-back/money_back.svg"} 
                alt="Garantia" 
                fill 
                className="object-contain" 
                unoptimized 
              />
          </div>
          <h3 className="text-lg font-black text-black uppercase italic">Garantia de reembolso de 30 dias</h3>
          <p className="text-[11px] font-medium text-gray-500 leading-relaxed px-2">
            Temos certeza de que você ficará satisfeito com nosso plano de treino. Se você testar o plano por 30 dias e não obtiver resultados, entre em contato conosco e nós devolveremos seu dinheiro.
          </p>
          <div className="pt-6 space-y-4">
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest flex items-center justify-center gap-2">
              <Lock className="w-3.5 h-3.5" />
              Pagamento seguro e garantido
            </p>
            <div className="flex justify-center gap-6 opacity-40 grayscale scale-110">
              <Image src="https://join.gofitify.com/images/subscription/payment/visa.svg" alt="Visa" width={30} height={20} />
              <Image src="https://join.gofitify.com/images/subscription/payment/mastercard.svg" alt="Mastercard" width={30} height={20} />
              <Image src="https://join.gofitify.com/images/subscription/payment/amex.svg" alt="Amex" width={30} height={20} />
              <Image src="https://join.gofitify.com/images/subscription/payment/paypal.svg" alt="Paypal" width={30} height={20} />
              <Apple className="w-6 h-6" />
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="pt-10 pb-12 text-center space-y-4 border-t border-gray-100">
           <p className="text-[10px] font-bold text-gray-400">© Fitify Workouts s.r.o., 2025</p>
           <div className="flex justify-center gap-6 text-[10px] font-bold text-gray-500 underline decoration-gray-300 underline-offset-4">
             <button>Política de Privacidade</button>
             <button>Termos de Serviço</button>
           </div>
        </footer>
      </main>
    </div>
  );
}
