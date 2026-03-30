"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Check, Star, Zap, Clock, Dumbbell, ShieldCheck, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Link from "next/link";

export default function CheckoutPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const gender = searchParams.get("gender") || "male";

  const [promoTime, setPromoTime] = useState(586);
  const [selectedPlan, setSelectedPlan] = useState("4-weeks");

  useEffect(() => {
    const timer = setInterval(() => {
      setPromoTime(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const isFemale = gender === "female";
  
  // Imagens DEFINITIVAS conforme links fornecidos
  const nowImage = isFemale 
    ? "https://join.gofitify.com/images/subscription/goal-body/paywall_comparison_before_midsized_f_01.webp"
    : "https://join.gofitify.com/images/subscription/goal-body/paywall_comparison_before_bigger_m_01@2x.webp";
    
  const goalImage = isFemale 
    ? "https://join.gofitify.com/images/subscription/goal-body/paywall_comparison_after_curvy_f_01@2x.webp"
    : "https://join.gofitify.com/images/subscription/goal-body/paywall_comparison_after_extra_bulky_m_01@2x.webp";

  const images = {
    badge: PlaceHolderImages.find(img => img.id === "guarantee-badge")?.imageUrl || "",
    featured: PlaceHolderImages.find(img => img.id === "featured-in")?.imageUrl || "",
  };

  const plans = [
    { id: "1-week", label: "Plano de 1 semana", price: "R$ 4,38", oldPrice: "R$ 11,20", discount: "61% DE DESCONTO", sub: "por dia" },
    { id: "4-weeks", label: "Plano de 4 semanas", price: "R$ 2,38", oldPrice: "R$ 6,10", discount: "61% DE DESCONTO", popular: true, sub: "por dia" },
    { id: "12-weeks", label: "Plano de 12 semanas", price: "R$ 1,59", oldPrice: "R$ 4,07", discount: "61% DE DESCONTO", sub: "por dia" },
  ];

  return (
    <div className="min-h-screen bg-[#fcfcfc] flex flex-col font-['Montserrat'] pb-24 overflow-x-hidden">
      {/* Header fitly. */}
      <header className="bg-white px-6 h-20 flex items-center justify-between sticky top-0 z-50 border-b border-gray-100">
        <h1 className="text-3xl font-[900] tracking-tighter">fitly.</h1>
        <Button className="bg-[#007bff] hover:bg-[#0056b3] rounded-full text-[12px] font-[900] px-8 h-12 uppercase transition-all active:scale-[0.98] shadow-md">
          Obter meu plano
        </Button>
      </header>

      <main className="flex-1 max-w-xl mx-auto w-full px-4 pt-8 space-y-12">
        {/* Comparativo fitly. */}
        <section className="bg-white rounded-[2.5rem] p-6 shadow-[0_15px_50px_rgba(0,0,0,0.04)] border border-gray-50 overflow-hidden">
          <div className="flex gap-4">
            {/* AGORA */}
            <div className="flex-1 space-y-4">
              <div className="text-center font-[900] text-lg py-2 border-b border-gray-50">Agora</div>
              <div className="relative aspect-[1/1.2] rounded-[1.8rem] overflow-hidden bg-gray-50 border border-gray-100 shadow-inner">
                <Image 
                  src={nowImage} 
                  alt="Agora" 
                  fill 
                  className="object-cover" 
                  unoptimized={true} 
                  priority 
                />
              </div>
              <div className="space-y-4 px-1">
                <div>
                  <p className="text-[10px] text-gray-400 font-[900] uppercase tracking-widest">Gordura corporal</p>
                  <p className="text-[14px] font-[900] text-black">Normal</p>
                  <div className="flex gap-1 mt-1.5">
                    <div className="flex-1 h-1.5 bg-[#007bff] rounded-full"></div>
                    <div className="flex-1 h-1.5 bg-[#007bff] rounded-full"></div>
                    <div className="flex-1 h-1.5 bg-gray-100 rounded-full"></div>
                  </div>
                </div>
                <div>
                  <p className="text-[10px] text-gray-400 font-[900] uppercase tracking-widest">Massa muscular</p>
                  <p className="text-[14px] font-[900] text-black">Média</p>
                  <div className="flex gap-1 mt-1.5">
                    <div className="flex-1 h-1.5 bg-[#007bff] rounded-full"></div>
                    <div className="flex-1 h-1.5 bg-gray-100 rounded-full"></div>
                    <div className="flex-1 h-1.5 bg-gray-100 rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>

            {/* SEU OBJETIVO */}
            <div className="flex-1 space-y-4">
              <div className="text-center font-[900] text-lg py-2 border-b border-gray-50">Seu objetivo</div>
              <div className="relative aspect-[1/1.2] rounded-[1.8rem] overflow-hidden bg-blue-50 border border-blue-100 shadow-md">
                <Image 
                  src={goalImage} 
                  alt="Seu objetivo" 
                  fill 
                  className="object-cover" 
                  unoptimized={true} 
                  priority 
                />
              </div>
              <div className="space-y-4 px-1">
                <div>
                  <p className="text-[10px] text-gray-400 font-[900] uppercase tracking-widest">Gordura corporal</p>
                  <p className="text-[14px] font-[900] text-black">Ideal</p>
                  <div className="flex gap-1 mt-1.5">
                    <div className="flex-1 h-1.5 bg-[#007bff] rounded-full"></div>
                    <div className="flex-1 h-1.5 bg-gray-100 rounded-full"></div>
                    <div className="flex-1 h-1.5 bg-gray-100 rounded-full"></div>
                  </div>
                </div>
                <div>
                  <p className="text-[10px] text-gray-400 font-[900] uppercase tracking-widest">Massa muscular</p>
                  <p className="text-[14px] font-[900] text-black">Alta</p>
                  <div className="flex gap-1 mt-1.5">
                    <div className="flex-1 h-1.5 bg-[#007bff] rounded-full"></div>
                    <div className="flex-1 h-1.5 bg-[#007bff] rounded-full"></div>
                    <div className="flex-1 h-1.5 bg-[#007bff] rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Oferta fitly. */}
        <section className="space-y-6 w-full max-w-md mx-auto">
          <h2 className="text-[28px] font-[900] leading-[1.1] text-black text-center uppercase italic tracking-tighter">
            O SEU PLANO DE TREINO PERSONALIZADO ESTÁ PRONTO!
          </h2>

          <div className="bg-[#f0f7ff] rounded-2xl overflow-hidden border border-blue-100">
            <div className="bg-[#007bff] text-white py-3.5 px-6 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center">
                  <Check className="w-3 h-3 text-white stroke-[4px]" />
                </div>
                <span className="text-sm font-[900] italic tracking-tighter uppercase">fitly_61</span>
              </div>
              <span className="text-sm font-[900] uppercase">61% DE DESCONTO</span>
            </div>
            <div className="py-3 text-[#007bff] text-[11px] font-[900] uppercase tracking-wider text-center flex items-center justify-center gap-2">
              Código promocional ativo por: 
              <span className="bg-[#007bff] text-white px-2 py-0.5 rounded text-[10px] font-mono shadow-sm">{formatTime(promoTime)}</span>
            </div>
          </div>

          <div className="space-y-3">
            {plans.map((plan) => (
              <button
                key={plan.id}
                onClick={() => setSelectedPlan(plan.id)}
                className={cn(
                  "w-full bg-white rounded-2xl p-5 text-left border-2 transition-all relative active:scale-[0.98]",
                  selectedPlan === plan.id ? "border-[#007bff] shadow-lg" : "border-gray-100"
                )}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#007bff] text-white text-[10px] font-[900] px-5 py-1 rounded-full uppercase z-10 shadow-md">
                    Mais popular
                  </div>
                )}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className={cn(
                      "w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 transition-all",
                      selectedPlan === plan.id ? "border-[#007bff] bg-[#007bff]" : "border-gray-200"
                    )}>
                      {selectedPlan === plan.id && <Check className="w-3.5 h-3.5 text-white stroke-[4px]" />}
                    </div>
                    <div>
                      <p className="text-[16px] font-[900] text-black leading-tight">{plan.label}</p>
                      <div className="flex items-center gap-2 mt-1.5">
                        <span className="text-[9px] font-[900] text-[#007bff] px-2 py-0.5 bg-blue-50 rounded uppercase">{plan.discount}</span>
                        <span className="text-[11px] text-gray-300 line-through font-black">{plan.oldPrice}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] text-gray-400 font-[900] mb-0.5 uppercase">{plan.id === "1-week" ? "R$ 30,66" : "apenas"}</p>
                    <p className="text-2xl font-[900] text-black leading-none">{plan.price}</p>
                    <p className="text-[10px] font-[900] text-gray-400 mt-1 uppercase">{plan.sub}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>

          <Button className="w-full h-16 rounded-full bg-[#007bff] hover:bg-[#0056b3] text-lg font-[900] text-white shadow-xl shadow-blue-100 uppercase tracking-tight transition-all active:scale-[0.98]">
            Obter meu plano
          </Button>
        </section>

        {/* Destaques e Depoimentos fitly. */}
        <section className="space-y-16">
          <div className="space-y-10">
            <h3 className="text-2xl font-[900] text-black text-center uppercase italic tracking-tight">Destaques do plano</h3>
            <div className="grid grid-cols-1 gap-8 px-2">
               {[
                 { icon: Zap, title: "Emagreça e tonifique", desc: "com seu plano de treino personalizado" },
                 { icon: Clock, title: "Treinos diários de 10 a 30 minutos.", desc: "com mais de 1000 vídeos de exercícios" },
                 { icon: Dumbbell, title: "Nenhum equipamento necessário", desc: "mas todos os tipos de ferramentas são compatíveis" },
                 { icon: ShieldCheck, title: "Usa rastreadores integrados", desc: "para acompanhar seu progresso e manter a motivação" },
                 { icon: MessageCircle, title: "Não perca a motivação com o treinador IA", desc: "orientando você para um estilo de vida mais saudável" }
               ].map((item, i) => (
                 <div key={i} className="flex gap-5 items-start group">
                   <div className="w-14 h-14 rounded-full bg-blue-50 flex items-center justify-center shrink-0 text-[#007bff] shadow-sm group-hover:scale-105 transition-transform">
                     <item.icon className="w-7 h-7" />
                   </div>
                   <div className="pt-1">
                     <p className="text-base font-[900] text-black leading-tight uppercase tracking-tight">{item.title}</p>
                     <p className="text-[13px] font-bold text-gray-400 leading-tight mt-1.5">{item.desc}</p>
                   </div>
                 </div>
               ))}
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-[11px] font-[900] text-gray-300 text-center uppercase tracking-[0.4em]">Como visto em</h3>
            <div className="relative w-full h-16 opacity-30 grayscale flex items-center justify-center">
              {images.featured && <Image src={images.featured} alt="Featured in" fill className="object-contain" unoptimized={true} />}
            </div>
          </div>

          <div className="space-y-6">
            <ReviewItem 
              name="Maria Elisa G." 
              text="Eu amo o aplicativo! Tenho 54 anos e consigo fazer todos os exercícios. Sempre fiz academia, mas, com a idade, este é o primeiro aplicativo perfeito e feito conforme o nosso perfil. Parabéns."
            />
            <ReviewItem 
              name="Marcos M." 
              text="Excelente. Eu que tenho uma rotina corrida e não gosto de ir para academia estou adorando, pois consigo me exercitar facilmente em casa com exercícios rápidos e adequados para o meu ritmo e idade."
            />
            <ReviewItem 
              name="Fernando V." 
              text="Muito bom esse app!! Ele planeja treino de acordo com sua necessidade. Como sou sedentária fiz treino inicial leve com 20 min. Foi ótimo!! Fiquei dolorida meu dia já começou animado você já tá começando, isso dá vontade de seguir em frente!!"
            />
            <p className="text-[10px] text-gray-400 text-center font-[900] uppercase tracking-widest pt-4">Avaliações da App Store e Google Play</p>
          </div>

          {/* Garantia Selo Dourado fitly. */}
          <div className="bg-white rounded-[3rem] p-10 text-center space-y-6 border border-gray-100 shadow-xl shadow-gray-50/50 relative overflow-hidden">
            <div className="relative w-32 h-32 mx-auto z-10 mb-2">
              {images.badge && <Image src={images.badge} alt="Garantia" fill className="object-contain" unoptimized={true} />}
            </div>
            <div className="space-y-4 relative z-10">
              <h3 className="text-2xl font-[900] text-black uppercase italic tracking-tighter">Garantia de reembolso de 30 dias</h3>
              <p className="text-[13px] font-bold text-gray-400 leading-relaxed px-2">
                Temos certeza de que você ficará satisfeito com nosso plano de treino. Se você testar o plano por 30 dias e não obtiver resultados, entre em contato conosco e nós devolveremos seu dinheiro.
              </p>
            </div>
            <div className="pt-8 border-t border-gray-50 flex flex-col items-center gap-6">
               <p className="text-[10px] font-[900] text-black uppercase tracking-[0.3em]">Pagamento seguro e garantido</p>
               <div className="flex gap-4 opacity-40">
                  {[1, 2, 3, 4].map(i => <div key={i} className="w-12 h-7 bg-gray-200 rounded"></div>)}
               </div>
            </div>
          </div>
        </section>

        <footer className="py-20 text-center space-y-8 border-t border-gray-100">
          <p className="text-[10px] text-gray-400 font-[900] uppercase tracking-[0.3em]">© fitly. Workouts s.r.o., 2025</p>
          <div className="flex justify-center gap-12 text-[11px] font-[900] text-gray-400 uppercase tracking-tight">
             <Link href="#" className="underline decoration-gray-200 hover:text-black transition-colors">Política de Privacidade</Link>
             <Link href="#" className="underline decoration-gray-200 hover:text-black transition-colors">Termos de Serviço</Link>
          </div>
        </footer>
      </main>

      {/* Botão Fixo Bottom para Mobile fitly. */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/80 backdrop-blur-xl border-t border-gray-100 z-[60] flex justify-center lg:hidden">
        <Button className="w-full max-w-md h-16 rounded-full bg-[#007bff] hover:bg-[#0056b3] text-lg font-[900] text-white shadow-xl shadow-blue-100 uppercase tracking-tight">
          Obter meu plano
        </Button>
      </div>
    </div>
  );
}

function ReviewItem({ name, text }: { name: string, text: string }) {
  return (
    <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-5 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-center">
        <p className="text-[16px] font-[900] text-black uppercase tracking-tight">{name}</p>
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-4 h-4 fill-[#ffc107] text-[#ffc107]" />)}
        </div>
      </div>
      <p className="text-[14px] font-bold text-gray-600 leading-relaxed italic">
        "{text}"
      </p>
    </div>
  );
}
