"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Zap, ArrowRight, HelpCircle, CheckCircle2, Star } from "lucide-react";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export default function CheckoutPage() {
  const searchParams = useSearchParams();
  const gender = searchParams.get("gender") || "male";
  const [promoTime, setPromoTime] = useState(582);

  useEffect(() => {
    const timer = setInterval(() => setPromoTime(prev => (prev > 0 ? prev - 1 : 0)), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const handleCheckout = () => {
    window.location.href = "https://lastlink.com/p/C27B39680/checkout-payment/";
  };

  const isFemale = gender === "female";
  const nowImage = isFemale 
    ? "https://join.gofitify.com/images/subscription/goal-body/paywall_comparison_before_midsized_f_01.webp" 
    : "https://join.gofitify.com/images/subscription/goal-body/paywall_comparison_before_bigger_m_01@2x.webp";
  const goalImage = isFemale 
    ? "https://join.gofitify.com/images/subscription/goal-body/paywall_comparison_after_curvy_f_01@2x.webp" 
    : "https://join.gofitify.com/images/subscription/goal-body/paywall_comparison_after_extra_bulky_m_01@2x.webp";

  return (
    <div className="min-h-screen bg-[#fcfcfc] flex flex-col font-['Montserrat'] pb-12 sm:pb-20 overflow-x-hidden">
      <header className="bg-white px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between sticky top-0 z-50 border-b border-gray-100">
        <h1 className="text-2xl sm:text-3xl font-[900] tracking-tighter text-black">fitly.</h1>
        <Button onClick={handleCheckout} className="bg-[#007bff] hover:bg-[#0056b3] rounded-full text-[10px] sm:text-[12px] font-[900] px-4 sm:px-6 h-10 sm:h-11 uppercase transition-all shadow-md">Obter meu plano</Button>
      </header>

      <main className="flex-1 max-w-xl mx-auto w-full px-4 pt-6 sm:pt-8 space-y-8 sm:space-y-12">
        {/* Comparativo Antes/Depois */}
        <section className="bg-white rounded-[2rem] sm:rounded-[2.5rem] p-4 sm:p-6 shadow-sm border border-gray-100 overflow-hidden">
          <div className="flex gap-2 sm:gap-4">
            <div className="flex-1 space-y-2 sm:space-y-4 text-black text-center">
              <div className="font-[900] text-sm sm:text-lg uppercase italic tracking-tight">Agora</div>
              <div className="relative aspect-[1/1.2] rounded-[1.2rem] sm:rounded-[1.8rem] overflow-hidden bg-gray-50 border border-gray-100 shadow-inner">
                <Image src={nowImage} alt="Agora" fill className="object-cover" unoptimized priority />
              </div>
            </div>
            <div className="flex-1 space-y-2 sm:space-y-4 text-black text-center">
              <div className="font-[900] text-sm sm:text-lg uppercase italic tracking-tight text-[#007bff]">Seu objetivo</div>
              <div className="relative aspect-[1/1.2] rounded-[1.2rem] sm:rounded-[1.8rem] overflow-hidden bg-blue-50 border border-blue-100 shadow-md">
                <Image src={goalImage} alt="Seu objetivo" fill className="object-cover" unoptimized priority />
              </div>
            </div>
          </div>
        </section>

        {/* Oferta de R$ 19,90 e Benefícios */}
        <section className="space-y-4 sm:space-y-6 w-full max-w-md mx-auto text-center">
          <h2 className="text-[22px] sm:text-[28px] font-[900] uppercase italic tracking-tighter leading-tight">SEU PLANO ESTÁ PRONTO!</h2>
          <div className="bg-[#f0f7ff] rounded-3xl border border-blue-100 p-4 sm:p-6 space-y-4">
            <div className="inline-flex items-center gap-2 bg-[#007bff] text-white px-3 py-1 rounded-full text-[9px] sm:text-[11px] font-[900] uppercase tracking-wider">
              <Zap className="w-3 h-3 fill-white" /> Oferta Especial Ativada
            </div>
            <div className="space-y-1">
              <p className="text-gray-400 line-through text-base sm:text-lg font-bold">R$ 67,00</p>
              <p className="text-4xl sm:text-5xl font-[900] text-[#007bff]">R$ 19,90</p>
            </div>
            <div className="bg-white/60 py-2 rounded-2xl text-[#007bff] text-[9px] sm:text-[10px] font-[900] uppercase tracking-wider">Expira em: {formatTime(promoTime)}</div>
            <Button onClick={handleCheckout} className="w-full h-14 sm:h-16 rounded-full bg-[#007bff] hover:bg-[#0056b3] text-base sm:text-lg font-[900] text-white shadow-xl shadow-blue-100 uppercase tracking-tight">Obter meu plano agora</Button>
            
            <div className="pt-4 text-left space-y-2.5 max-w-[240px] sm:max-w-[280px] mx-auto">
              {[
                "Plano de treino personalizado",
                "Guia de nutrição completo",
                "Suporte via IA 24/7",
                "Acesso vitalício"
              ].map((item, i) => (
                <div key={i} className="flex gap-2 items-center text-[11px] sm:text-[12px] font-bold text-gray-700">
                  <CheckCircle2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#007bff] shrink-0" /> {item}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Depoimentos com Fotos Reais */}
        <section className="space-y-6 sm:space-y-8">
          <h3 className="text-xl sm:text-2xl font-[900] text-center uppercase italic tracking-tighter">O que dizem sobre o fitly.</h3>
          <div className="space-y-3 sm:space-y-4">
            {[
              { 
                name: "Lucas Silva", 
                text: "Consegui resultados em 1 mês que não tive em 1 ano de academia. O plano é muito prático!", 
                img: "https://i.pinimg.com/564x/6b/8b/50/6b8b503e0f33b09bd9f39e38e2e4a28a.jpg" 
              },
              { 
                name: "Mariana Costa", 
                text: "A IA me ajudou muito a ajustar os treinos quando tive dor no joelho. Vale cada centavo.", 
                img: "https://media.licdn.com/dms/image/v2/C4D03AQEupUcQKb6Xyw/profile-displayphoto-shrink_200_200/profile-displayphoto-shrink_200_200/0/1638273030767?e=2147483647&v=beta&t=9nC78fBeVqhuLM_LAeZO0RVRnWCpBJxS_EJ529oXDmE" 
              },
              { 
                name: "Ricardo Oliveira", 
                text: "Melhor investimento que fiz na minha saúde este ano. O suporte é incrível.", 
                img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cGVzc29hcyUyMGFsZWF0JUMzJUIzcmlhc3xlbnwwfHwwfHx8MA%3D%3D" 
              }
            ].map((d, i) => (
              <div key={i} className="bg-white p-4 sm:p-6 rounded-[1.5rem] sm:rounded-[2rem] border border-gray-100 shadow-sm flex gap-3 sm:gap-4 items-start">
                <Avatar className="w-10 h-10 sm:w-12 sm:h-12 shrink-0 border-2 border-[#007bff]">
                  <AvatarImage src={d.img} className="object-cover" />
                  <AvatarFallback>{d.name[0]}</AvatarFallback>
                </Avatar>
                <div className="space-y-1">
                  <div className="flex gap-0.5 mb-1">
                    {[1,2,3,4,5].map(s => <Star key={s} className="w-2.5 h-2.5 sm:w-3 sm:h-3 fill-yellow-400 text-yellow-400" />)}
                  </div>
                  <p className="text-xs sm:text-sm font-bold text-black">{d.name}</p>
                  <p className="text-[11px] sm:text-xs text-gray-500 font-medium leading-relaxed italic">"{d.text}"</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Botão de Última Chance */}
        <section className="bg-black rounded-[2rem] sm:rounded-[2.5rem] p-6 sm:p-8 text-center space-y-4 sm:space-y-6 text-white shadow-2xl">
          <h3 className="text-2xl sm:text-3xl font-[900] uppercase italic tracking-tighter">ÚLTIMA CHANCE!</h3>
          <p className="text-[11px] sm:text-sm font-bold opacity-80 uppercase tracking-widest">Comece hoje sua transformação por apenas R$ 19,90</p>
          <Button onClick={handleCheckout} className="w-full h-14 sm:h-16 rounded-full bg-[#007bff] hover:bg-[#0056b3] text-lg sm:text-xl font-[900] text-white uppercase tracking-tight shadow-xl">Sim! Quero agora <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6 ml-2" /></Button>
        </section>

        {/* FAQ - Final da Página */}
        <section className="space-y-6 sm:space-y-8 bg-white rounded-[1.5rem] sm:rounded-[2rem] p-6 sm:p-8 border border-gray-100">
          <h3 className="text-xl sm:text-2xl font-[900] text-black text-center uppercase italic flex items-center justify-center gap-2 sm:gap-3">
            <HelpCircle className="w-6 h-6 sm:w-7 sm:h-7 text-[#007bff]" /> Dúvidas Frequentes
          </h3>
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger className="text-left font-bold text-black uppercase text-xs sm:text-sm">Como recebo meu plano?</AccordionTrigger>
              <AccordionContent className="text-gray-500 font-medium text-xs sm:text-sm">Imediatamente após o pagamento, o acesso será enviado para o seu e-mail cadastrado via Lastlink.</AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger className="text-left font-bold text-black uppercase text-xs sm:text-sm">Preciso de academia?</AccordionTrigger>
              <AccordionContent className="text-gray-500 font-medium text-xs sm:text-sm">Não. O fitly. é focado em calistenia, permitindo treinar apenas com o peso do corpo em qualquer lugar.</AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger className="text-left font-bold text-black uppercase text-xs sm:text-sm">O pagamento é único?</AccordionTrigger>
              <AccordionContent className="text-gray-500 font-medium text-xs sm:text-sm">Sim, por este valor de R$ 19,90 você garante o acesso vitalício ao seu plano atual.</AccordionContent>
            </AccordionItem>
          </Accordion>
        </section>

        <footer className="py-12 sm:py-20 text-center text-[9px] sm:text-[10px] text-gray-400 font-[900] uppercase tracking-[0.3em]">© fitly. 2025</footer>
      </main>
    </div>
  );
}