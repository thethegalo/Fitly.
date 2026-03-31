"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Check, Star, Zap, Clock, Dumbbell, ShieldCheck, MessageCircle, ChevronDown, HelpCircle, Package, Gift, Trophy } from "lucide-react";
import { cn } from "@/lib/utils";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function CheckoutPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const gender = searchParams.get("gender") || "male";

  const [promoTime, setPromoTime] = useState(582);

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
  
  const nowImage = isFemale 
    ? "https://join.gofitify.com/images/subscription/goal-body/paywall_comparison_before_midsized_f_01.webp"
    : "https://join.gofitify.com/images/subscription/goal-body/paywall_comparison_before_bigger_m_01@2x.webp";
    
  const goalImage = isFemale 
    ? "https://join.gofitify.com/images/subscription/goal-body/paywall_comparison_after_curvy_f_01@2x.webp"
    : "https://join.gofitify.com/images/subscription/goal-body/paywall_comparison_after_extra_bulky_m_01@2x.webp";

  const badgeImage = "https://join.gofitify.com/images/subscription/money-back/money_back.svg";
  const featuredImage = "https://join.gofitify.com/images/subscription/featured_in_dark.webp";

  const handleCheckout = () => {
    window.location.href = "https://lastlink.com/p/C27B39680/checkout-payment/";
  };

  const testimonials = [
    {
      name: "Maria Elisa G.",
      photo: "https://i.pinimg.com/564x/6b/8b/50/6b8b503e0f33b09bd9f39e38e2e4a28a.jpg",
      text: "Eu amo o aplicativo! Tenho 54 anos e consigo fazer todos os exercícios. Sempre fiz academia, mas, com a idade, este é o primeiro aplicativo perfeito e feito conforme o nosso perfil. Parabéns."
    },
    {
      name: "Marcos M.",
      photo: "https://media.licdn.com/dms/image/v2/C4D03AQEupUcQKb6Xyw/profile-displayphoto-shrink_200_200/profile-displayphoto-shrink_200_200/0/1638273030767?e=2147483647&v=beta&t=9nC78fBeVqhuLM_LAeZO0RVRnWCpBJxS_EJ529oXDmE",
      text: "Excelente. Eu que tenho uma rotina corrida e não gosto de ir para academia estou adorando, pois consigo me exercitar facilmente em casa com exercícios rápidos e adequados para o meu ritmo e idade."
    },
    {
      name: "Fernando V.",
      photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cGVzc29hcyUyMGFsZWF0JUMzJUIzcmlhc3xlbnwwfHwwfHx8MA%3D%3D",
      text: "Muito bom esse app!! Ele planeja treino de acordo com sua necessidade. Como sou sedentária fiz treino inicial leve com 20 min. Foi ótimo!! Fiquei dolorida meu dia já começou animado você já tá começando, isso dá vontade de seguir em frente!!"
    }
  ];

  return (
    <div className="min-h-screen bg-[#fcfcfc] flex flex-col font-['Montserrat'] pb-32 overflow-x-hidden">
      <header className="bg-white px-6 h-20 flex items-center justify-between sticky top-0 z-50 border-b border-gray-100">
        <h1 className="text-3xl font-[900] tracking-tighter text-black">fitly.</h1>
        <Button 
          onClick={handleCheckout}
          className="bg-[#007bff] hover:bg-[#0056b3] rounded-full text-[12px] font-[900] px-8 h-12 uppercase transition-all active:scale-[0.98] shadow-md"
        >
          Obter meu plano
        </Button>
      </header>

      <main className="flex-1 max-w-xl mx-auto w-full px-4 pt-8 space-y-12">
        <section className="bg-white rounded-[2.5rem] p-6 shadow-[0_15px_50px_rgba(0,0,0,0.04)] border border-gray-50 overflow-hidden">
          <div className="flex gap-4">
            <div className="flex-1 space-y-4">
              <div className="text-center font-[900] text-lg py-2 border-b border-gray-50 text-black">Agora</div>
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
              <div className="space-y-4 px-1 text-black">
                <div>
                  <p className="text-[10px] text-gray-400 font-[900] uppercase tracking-widest">Gordura corporal</p>
                  <p className="text-[14px] font-[900]">Normal</p>
                  <div className="flex gap-1 mt-1.5">
                    <div className="flex-1 h-1.5 bg-[#007bff] rounded-full"></div>
                    <div className="flex-1 h-1.5 bg-[#007bff] rounded-full"></div>
                    <div className="flex-1 h-1.5 bg-gray-100 rounded-full"></div>
                  </div>
                </div>
                <div>
                  <p className="text-[10px] text-gray-400 font-[900] uppercase tracking-widest">Massa muscular</p>
                  <p className="text-[14px] font-[900]">Média</p>
                  <div className="flex gap-1 mt-1.5">
                    <div className="flex-1 h-1.5 bg-[#007bff] rounded-full"></div>
                    <div className="flex-1 h-1.5 bg-gray-100 rounded-full"></div>
                    <div className="flex-1 h-1.5 bg-gray-100 rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex-1 space-y-4">
              <div className="text-center font-[900] text-lg py-2 border-b border-gray-50 text-black">Seu objetivo</div>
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
              <div className="space-y-4 px-1 text-black">
                <div>
                  <p className="text-[10px] text-gray-400 font-[900] uppercase tracking-widest">Gordura corporal</p>
                  <p className="text-[14px] font-[900]">Ideal</p>
                  <div className="flex gap-1 mt-1.5">
                    <div className="flex-1 h-1.5 bg-[#007bff] rounded-full"></div>
                    <div className="flex-1 h-1.5 bg-gray-100 rounded-full"></div>
                    <div className="flex-1 h-1.5 bg-gray-100 rounded-full"></div>
                  </div>
                </div>
                <div>
                  <p className="text-[10px] text-gray-400 font-[900] uppercase tracking-widest">Massa muscular</p>
                  <p className="text-[14px] font-[900]">Alta</p>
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

        <section className="space-y-8 w-full max-w-md mx-auto">
          <div className="text-center space-y-2">
            <h2 className="text-[28px] font-[900] leading-[1.1] text-black uppercase italic tracking-tighter">
              O SEU PLANO PERSONALIZADO ESTÁ PRONTO!
            </h2>
          </div>

          <div className="bg-[#f0f7ff] rounded-3xl overflow-hidden border border-blue-100 p-6 text-center space-y-6">
            <div className="inline-flex items-center gap-2 bg-[#007bff] text-white px-4 py-1.5 rounded-full text-[11px] font-[900] uppercase tracking-wider mb-2">
              <Zap className="w-3 h-3 fill-white" />
              Oferta Especial Ativada
            </div>
            
            <div className="space-y-1">
              <p className="text-gray-400 line-through text-lg font-bold">R$ 67,00</p>
              <p className="text-5xl font-[900] text-[#007bff]">R$ 19,90</p>
              <p className="text-gray-400 text-sm font-bold uppercase tracking-widest">Pagamento Único</p>
            </div>

            <div className="bg-white/60 py-3 rounded-2xl text-[#007bff] text-[11px] font-[900] uppercase tracking-wider flex items-center justify-center gap-2">
              Expira em: 
              <span className="bg-[#007bff] text-white px-2 py-0.5 rounded text-[10px] font-mono shadow-sm">{formatTime(promoTime)}</span>
            </div>

            <Button 
              onClick={handleCheckout}
              className="w-full h-16 rounded-full bg-[#007bff] hover:bg-[#0056b3] text-lg font-[900] text-white shadow-xl shadow-blue-100 uppercase tracking-tight transition-all active:scale-[0.98]"
            >
              Obter meu plano agora
            </Button>
          </div>

          <div className="bg-white rounded-[2rem] p-8 border border-gray-100 shadow-sm space-y-6">
            <h3 className="text-lg font-[900] text-black uppercase italic flex items-center gap-2">
              <Package className="w-5 h-5 text-[#007bff]" />
              O que você vai receber:
            </h3>
            <div className="grid grid-cols-1 gap-4">
              {[
                { icon: Trophy, title: "Plano de Calistenia", desc: "Adaptado ao seu nível e objetivos" },
                { icon: MessageCircle, title: "Suporte com IA 24/7", desc: "Tire dúvidas sobre exercícios e dieta" },
                { icon: ShieldCheck, title: "Rastreador de Progresso", desc: "Visualize sua evolução em tempo real" },
                { icon: Gift, title: "Guia de Nutrição", desc: "Dicas essenciais para acelerar resultados" }
              ].map((item, i) => (
                <div key={i} className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center shrink-0 text-[#007bff]">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-[900] text-black leading-tight uppercase">{item.title}</p>
                    <p className="text-xs font-medium text-gray-400 mt-0.5">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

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

          <div className="space-y-8 bg-white rounded-[2rem] p-8 border border-gray-100">
            <h3 className="text-2xl font-[900] text-black text-center uppercase italic flex items-center justify-center gap-3">
              <HelpCircle className="w-7 h-7 text-[#007bff]" />
              Dúvidas Frequentes
            </h3>
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1" className="border-gray-100">
                <AccordionTrigger className="text-left font-bold text-black uppercase text-sm">Como recebo meu plano?</AccordionTrigger>
                <AccordionContent className="text-gray-500 font-medium">
                  Imediatamente após a confirmação do pagamento, você receberá o acesso ao seu plano personalizado diretamente no seu e-mail e através do link de confirmação.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2" className="border-gray-100">
                <AccordionTrigger className="text-left font-bold text-black uppercase text-sm">Preciso de equipamentos?</AccordionTrigger>
                <AccordionContent className="text-gray-500 font-medium">
                  Não! O fitly. foca em calistenia (peso do corpo), o que significa que você pode treinar em qualquer lugar, a qualquer hora.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3" className="border-gray-100">
                <AccordionTrigger className="text-left font-bold text-black uppercase text-sm">Serve para iniciantes?</AccordionTrigger>
                <AccordionContent className="text-gray-500 font-medium">
                  Com certeza. Nossa IA adapta o nível dos exercícios com base no seu perfil atual para garantir que você evolua com segurança.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-4" className="border-gray-100">
                <AccordionTrigger className="text-left font-bold text-black uppercase text-sm">Tem garantia?</AccordionTrigger>
                <AccordionContent className="text-gray-500 font-medium">
                  Sim! Oferecemos uma garantia de satisfação de 30 dias. Se não estiver satisfeito, devolvemos seu investimento.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>

          <div className="space-y-6">
            <h3 className="text-[11px] font-[900] text-gray-300 text-center uppercase tracking-[0.4em]">Como visto em</h3>
            <div className="relative w-full h-16 opacity-30 grayscale flex items-center justify-center">
              <Image src={featuredImage} alt="Featured in" fill className="object-contain" unoptimized={true} />
            </div>
          </div>

          <div className="space-y-6">
            {testimonials.map((test, i) => (
              <ReviewItem key={i} name={test.name} text={test.text} photo={test.photo} />
            ))}
            <p className="text-[10px] text-gray-400 text-center font-[900] uppercase tracking-widest pt-4">Avaliações da App Store e Google Play</p>
          </div>

          <div className="bg-white rounded-[3rem] p-10 text-center space-y-6 border border-gray-100 shadow-xl shadow-gray-50/50 relative overflow-hidden">
            <div className="relative w-32 h-32 mx-auto z-10 mb-2">
              <Image src={badgeImage} alt="Garantia" fill className="object-contain" unoptimized={true} />
            </div>
            <div className="space-y-4 relative z-10 text-black">
              <h3 className="text-2xl font-[900] uppercase italic tracking-tighter">Garantia de reembolso de 30 dias</h3>
              <p className="text-[13px] font-bold text-gray-400 leading-relaxed px-2">
                Temos certeza de que você ficará satisfeito com nosso plano de treino. Se você testar o plano por 30 dias e não obtiver resultados, entre em contato conosco e nós devolveremos seu dinheiro.
              </p>
            </div>
          </div>
        </section>

        <footer className="py-20 text-center space-y-8 border-t border-gray-100">
          <p className="text-[10px] text-gray-400 font-[900] uppercase tracking-[0.3em]">© fitly. Workouts s.r.o., 2025</p>
        </footer>
      </main>

      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/80 backdrop-blur-xl border-t border-gray-100 z-[60] flex flex-col items-center gap-2 lg:hidden">
        <Button 
          onClick={handleCheckout}
          className="w-full max-w-md h-16 rounded-full bg-[#007bff] hover:bg-[#0056b3] text-lg font-[900] text-white shadow-xl shadow-blue-100 uppercase tracking-tight"
        >
          Obter meu plano agora
        </Button>
        <p className="text-[10px] font-bold text-[#007bff] uppercase tracking-widest">Apenas R$ 19,90 hoje</p>
      </div>
    </div>
  );
}

function ReviewItem({ name, text, photo }: { name: string, text: string, photo?: string }) {
  return (
    <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-5 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <Avatar className="h-12 w-12 border-2 border-white shadow-sm">
            {photo && <AvatarImage src={photo} alt={name} className="object-cover" />}
            <AvatarFallback className="bg-[#007bff] text-white font-bold">{name.charAt(0)}</AvatarFallback>
          </Avatar>
          <p className="text-[16px] font-[900] text-black uppercase tracking-tight">{name}</p>
        </div>
        <div className="flex gap-0.5">
          {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-4 h-4 fill-[#ffc107] text-[#ffc107]" />)}
        </div>
      </div>
      <p className="text-[14px] font-bold text-gray-600 leading-relaxed italic">
        "{text}"
      </p>
    </div>
  );
}
