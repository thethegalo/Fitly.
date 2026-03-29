
"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Check, Star, ShieldCheck, Zap, Lock, CreditCard, Apple } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";

export default function CheckoutPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const gender = searchParams.get("gender") || "male";
  
  const [timeLeft, setTimeLeft] = useState(600); // 10 minutes in seconds
  const [promoTime, setPromoTime] = useState(557); // ~9:17 minutes in seconds
  const [selectedPlan, setSelectedPlan] = useState("4-weeks");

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
    now: PlaceHolderImages.find(img => img.id === (gender === "female" ? "checkout-now-female" : "checkout-now-male")),
    goal: PlaceHolderImages.find(img => img.id === (gender === "female" ? "checkout-goal-female" : "checkout-goal-male")),
    badge: PlaceHolderImages.find(img => img.id === "guarantee-badge")
  };

  const plans = [
    { id: "1-week", label: "Plano de 1 semanas", price: "R$ 4,39", oldPrice: "R$ 11,20", discount: "61% DE DESCONTO" },
    { id: "4-weeks", label: "Plano de 4 semanas", price: "R$ 2,39", oldPrice: "R$ 6,13", discount: "61% DE DESCONTO", popular: true, sub: "por dia" },
    { id: "12-weeks", label: "Plano de 12 semanas", price: "R$ 1,59", oldPrice: "R$ 4,08", discount: "61% DE DESCONTO", sub: "por dia" },
  ];

  return (
    <div className="min-h-screen bg-white flex flex-col font-['Montserrat'] pb-20">
      {/* Top Banner */}
      <div className="bg-white px-4 py-3 flex items-center justify-between sticky top-0 z-50 border-b border-gray-100 shadow-sm">
        <h1 className="text-xl font-[900] tracking-tighter">Fitify.</h1>
        <div className="flex items-center gap-3">
          <span className="text-xs font-bold text-gray-500">Desconto termina em: <span className="text-primary">{formatTime(timeLeft)}</span></span>
          <Button size="sm" className="bg-[#007bff] hover:bg-[#0056b3] rounded-full text-xs font-extrabold px-4 h-8">
            Obter meu plano
          </Button>
        </div>
      </div>

      <main className="flex-1 max-w-xl mx-auto w-full px-6 pt-8 space-y-12">
        {/* Comparison Section */}
        <section className="space-y-6">
          <div className="flex gap-4">
            {/* Now */}
            <div className="flex-1 space-y-3">
              <p className="text-center text-xs font-bold text-gray-400 uppercase tracking-widest">Agora</p>
              <div className="relative aspect-[3/4] rounded-3xl overflow-hidden shadow-inner bg-gray-50">
                <Image src={images.now?.imageUrl || ""} alt="Agora" fill className="object-cover" />
              </div>
              <div className="space-y-1 text-center">
                <p className="text-[10px] text-gray-400 font-bold uppercase">Gordura corporal</p>
                <p className="text-sm font-black text-black">Muito alto</p>
              </div>
              <div className="space-y-1 text-center">
                <p className="text-[10px] text-gray-400 font-bold uppercase">Nível de fitness</p>
                <p className="text-sm font-black text-black">Iniciante</p>
              </div>
            </div>

            {/* Goal */}
            <div className="flex-1 space-y-3">
              <p className="text-center text-xs font-bold text-[#007bff] uppercase tracking-widest">Seu objetivo</p>
              <div className="relative aspect-[3/4] rounded-3xl overflow-hidden shadow-inner bg-blue-50">
                <Image src={images.goal?.imageUrl || ""} alt="Objetivo" fill className="object-cover" />
              </div>
              <div className="space-y-1 text-center">
                <p className="text-[10px] text-gray-400 font-bold uppercase">Gordura corporal</p>
                <p className="text-sm font-black text-black">Normal</p>
              </div>
              <div className="space-y-1 text-center">
                <p className="text-[10px] text-gray-400 font-bold uppercase">Nível de fitness</p>
                <p className="text-sm font-black text-black">Avançado</p>
              </div>
            </div>
          </div>
        </section>

        {/* Sales Pitch */}
        <section className="text-center space-y-8">
          <h2 className="text-2xl font-[900] leading-tight text-black px-4">
            O seu plano de treino personalizado está pronto!
          </h2>

          {/* Promo Banner */}
          <div className="bg-[#e6f2ff] rounded-2xl overflow-hidden">
            <div className="bg-[#007bff] text-white py-3 px-4 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4" />
                <span className="text-sm font-black">Fitify_61</span>
              </div>
              <span className="text-sm font-black tracking-tighter">61% DE DESCONTO</span>
            </div>
            <div className="py-2 text-primary text-[10px] font-bold uppercase tracking-widest">
              Código promocional ativo por: {formatTime(promoTime)}
            </div>
          </div>

          {/* Pricing Plans */}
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
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#007bff] text-white text-[10px] font-black px-4 py-1 rounded-full uppercase">
                    Mais popular
                  </div>
                )}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      "w-6 h-6 rounded-full border-2 flex items-center justify-center",
                      selectedPlan === plan.id ? "border-[#007bff] bg-[#007bff]" : "border-gray-200"
                    )}>
                      {selectedPlan === plan.id && <Check className="w-4 h-4 text-white" />}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-black">{plan.label}</p>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-black text-primary px-1.5 py-0.5 bg-blue-50 rounded uppercase">{plan.discount}</span>
                        <span className="text-[10px] text-gray-300 line-through font-bold">{plan.oldPrice}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-black text-black leading-none">{plan.price}</p>
                    {plan.sub && <p className="text-[10px] font-bold text-gray-400">{plan.sub}</p>}
                  </div>
                </div>
              </button>
            ))}
          </div>

          <Button className="w-full h-16 rounded-full bg-[#007bff] hover:bg-[#0056b3] text-lg font-[900] text-white shadow-xl shadow-blue-200 transition-all">
            Obter meu plano
          </Button>
        </section>

        {/* Highlights */}
        <section className="bg-gray-50 rounded-[2.5rem] p-8 space-y-8">
          <h3 className="text-xl font-[900] text-black">Destaques do plano</h3>
          <div className="space-y-6">
            {[
              { icon: Zap, title: "Emagreça e tonifique", desc: "com seu plano de treino personalizado" },
              { icon: Timer, title: "Treinos diários de 10 a 30 minutos", desc: "com mais de 1000 vídeos de exercícios" },
              { icon: Dumbbell, title: "Nenhum equipamento necessário", desc: "mas todos os tipos de ferramentas são compatíveis" },
              { icon: Target, title: "Uso rastreadores integrados", desc: "para acompanhar seu progresso e manter a motivação" },
              { icon: Star, title: "Não perca a motivação com o treinador IA", desc: "orientando você para um estilo de vida mais saudável" },
            ].map((item, i) => (
              <div key={i} className="flex gap-4">
                <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center text-primary shrink-0">
                  <item.icon className="w-5 h-5" />
                </div>
                <div className="text-left space-y-0.5">
                  <p className="text-sm font-black text-black">{item.title}</p>
                  <p className="text-xs font-medium text-gray-500">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* As seen on */}
        <section className="text-center space-y-6">
          <p className="text-sm font-black text-black uppercase tracking-widest">Como visto em</p>
          <div className="grid grid-cols-3 gap-6 opacity-30 grayscale filter invert">
             <div className="h-6 relative flex items-center justify-center font-black italic">CNN</div>
             <div className="h-6 relative flex items-center justify-center font-black">healthline</div>
             <div className="h-6 relative flex items-center justify-center font-serif text-lg">VOGUE</div>
             <div className="h-6 relative flex items-center justify-center font-serif font-black">BAZAAR</div>
             <div className="h-6 relative flex items-center justify-center font-serif font-bold tracking-tighter">THE TIMES</div>
             <div className="h-6 relative flex items-center justify-center font-mono font-bold">ELLE</div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="space-y-4">
          {[
            { name: "Maria Elisa G.", stars: 5, text: "Eu amo o aplicativo! Tenho 54 anos e consigo fazer todos os exercícios. Sempre fiz academia, mas, com a idade, este é o primeiro aplicativo perfeito e feito conforme o nosso perfil. Parabéns." },
            { name: "Marcos M.", stars: 5, text: "Excelente. Eu que tenho uma rotina corrida e não gosto de ir para a academia estar lotada, pois consigo me exercitar facilmente em casa com exercícios rápidos e adequados para o meu ritmo e idade." },
            { name: "Fernando V.", stars: 5, text: "Muito bom esse app! Ele planeja treino de acordo com sua necessidade. Como sou sedentária tive treino inicial leve com 20 min. Foi ótimo! Fiquei dolorida mas não dá desânimo quando você já tá começando, isso dá vontade de seguir em frente! Custa uns 200 por 1 ano!!!" }
          ].map((t, i) => (
            <div key={i} className="bg-white border border-gray-100 rounded-[2rem] p-6 shadow-sm space-y-3">
              <div className="flex justify-between items-center">
                <p className="text-sm font-black text-black">{t.name}</p>
                <div className="flex gap-0.5">
                  {[...Array(t.stars)].map((_, j) => (
                    <Star key={j} className="w-3 h-3 text-[#ff9d00] fill-[#ff9d00]" />
                  ))}
                </div>
              </div>
              <p className="text-xs font-medium text-gray-500 leading-relaxed italic">"{t.text}"</p>
            </div>
          ))}
          <p className="text-[8px] text-gray-400 text-center">* Avaliações da App Store e do Google Play</p>
        </section>

        {/* Guarantee Section */}
        <section className="bg-gray-50 rounded-[2.5rem] p-8 text-center space-y-6">
          <div className="relative w-24 h-24 mx-auto">
             <Image src={images.badge?.imageUrl || ""} alt="Garantia" fill className="object-contain" />
          </div>
          <h3 className="text-xl font-[900] text-black">Garantia de reembolso de 30 dias</h3>
          <p className="text-xs font-medium text-gray-500 leading-relaxed">
            Temos certeza de que você ficará satisfeito com nossos planos de treino. Se você testar o plano por 30 dias e não obtiver resultados, entre em contato conosco e nós devolveremos seu dinheiro.
          </p>
          <div className="space-y-3 pt-4">
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest flex items-center justify-center gap-2">
              <Lock className="w-3 h-3" />
              Pagamento seguro e garantido
            </p>
            <div className="flex justify-center gap-4 opacity-40">
              <CreditCard className="w-8 h-8" />
              <Apple className="w-8 h-8" />
              <div className="w-8 h-8 bg-black rounded flex items-center justify-center text-white font-black italic text-[8px]">VISA</div>
              <div className="w-8 h-8 bg-red-500 rounded flex items-center justify-center text-white font-black italic text-[8px]">MC</div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="pt-12 pb-8 text-center space-y-2 border-t border-gray-100">
           <p className="text-[10px] font-bold text-gray-400">© Fitify Workouts s.r.o., 2025</p>
           <div className="flex justify-center gap-4 text-[10px] font-bold text-primary underline">
             <button>Política de Privacidade</button>
             <button>Termos de Serviço</button>
           </div>
        </footer>
      </main>
    </div>
  );
}
