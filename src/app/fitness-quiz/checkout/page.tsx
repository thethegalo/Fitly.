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
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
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

  if (!mounted) return null;

  const isFemale = gender === "female";
  const nowImage = isFemale 
    ? "https://join.gofitify.com/images/subscription/goal-body/paywall_comparison_before_midsized_f_01.webp" 
    : "https://join.gofitify.com/images/subscription/goal-body/paywall_comparison_before_bigger_m_01@2x.webp";
  const goalImage = isFemale 
    ? "https://join.gofitify.com/images/subscription/goal-body/paywall_comparison_after_curvy_f_01@2x.webp" 
    : "https://join.gofitify.com/images/subscription/goal-body/paywall_comparison_after_extra_bulky_m_01@2x.webp";

  return (
    <div className="min-h-screen bg-[#fcfcfc] flex flex-col font-['Montserrat'] pb-12 overflow-x-hidden">
      <header className="bg-white px-4 h-14 sm:h-16 flex items-center justify-between sticky top-0 z-50 border-b border-gray-100">
        <h1 className="text-xl sm:text-2xl font-[900] tracking-tighter text-black">fitly.</h1>
        <Button onClick={handleCheckout} className="bg-[#007bff] hover:bg-[#0056b3] rounded-full text-[9px] sm:text-[11px] font-[900] px-3 sm:px-4 h-8 sm:h-10 uppercase transition-all shadow-md">Obter plano</Button>
      </header>

      <main className="flex-1 max-w-xl mx-auto w-full px-4 pt-4 sm:pt-6 space-y-8 sm:space-y-10">
        {/* Comparativo Antes/Depois */}
        <section className="bg-white rounded-[1.8rem] sm:rounded-[2.2rem] p-4 sm:p-5 shadow-sm border border-gray-50 overflow-hidden">
          <div className="flex gap-2 sm:gap-3">
            <div className="flex-1 space-y-2 text-black text-center">
              <div className="font-[900] text-xs sm:text-sm uppercase italic tracking-tight opacity-40">Agora</div>
              <div className="relative aspect-[1/1.2] rounded-2xl overflow-hidden bg-gray-50 border border-gray-50">
                <Image src={nowImage} alt="Agora" fill className="object-cover" unoptimized priority />
              </div>
            </div>
            <div className="flex-1 space-y-2 text-black text-center">
              <div className="font-[900] text-xs sm:text-sm uppercase italic tracking-tight text-[#007bff]">Seu objetivo</div>
              <div className="relative aspect-[1/1.2] rounded-2xl overflow-hidden bg-blue-50 border border-blue-50 shadow-md">
                <Image src={goalImage} alt="Seu objetivo" fill className="object-cover" unoptimized priority />
              </div>
            </div>
          </div>
        </section>

        {/* Oferta de R$ 19,90 e Benefícios */}
        <section className="space-y-3 sm:space-y-4 w-full max-w-md mx-auto text-center">
          <h2 className="text-lg sm:text-xl font-[900] uppercase italic tracking-tighter leading-tight">SEU PLANO ESTÁ PRONTO!</h2>
          <div className="bg-[#f0f7ff] rounded-3xl border border-blue-100 p-5 sm:p-6 space-y-4">
            <div className="inline-flex items-center gap-1.5 bg-[#007bff] text-white px-2.5 py-0.5 rounded-full text-[9px] font-[900] uppercase tracking-wider">
              <Zap className="w-2.5 h-2.5 fill-white" /> Oferta Ativada
            </div>
            <div className="space-y-0">
              <p className="text-gray-400 line-through text-base font-bold">R$ 67,00</p>
              <p className="text-4xl sm:text-5xl font-[900] text-[#007bff]">R$ 19,90</p>
            </div>
            <div className="bg-white/60 py-1.5 rounded-xl text-[#007bff] text-[9px] font-[900] uppercase tracking-wider">Expira em: {formatTime(promoTime)}</div>
            <Button onClick={handleCheckout} className="w-full h-14 rounded-full bg-[#007bff] hover:bg-[#0056b3] text-base font-[900] text-white shadow-xl shadow-blue-100 uppercase tracking-tight">Obter meu plano agora</Button>
            
            <div className="pt-3 text-left space-y-2 max-w-[240px] mx-auto">
              {[
                "Treino personalizado",
                "Guia de nutrição",
                "Suporte IA 24/7",
                "Acesso vitalício"
              ].map((item, i) => (
                <div key={i} className="flex gap-2 items-center text-[11px] font-bold text-gray-700">
                  <CheckCircle2 className="w-3 h-3 text-[#007bff] shrink-0" /> {item}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Depoimentos */}
        <section className="space-y-4 sm:space-y-6">
          <h3 className="text-lg font-[900] text-center uppercase italic tracking-tighter">O que dizem sobre o fitly.</h3>
          <div className="space-y-3">
            {[
              { 
                name: "Lucas Silva", 
                text: "Resultados em 1 mês que não tive em 1 ano de academia. Prático!", 
                img: "https://i.pinimg.com/564x/6b/8b/50/6b8b503e0f33b09bd9f39e38e2e4a28a.jpg" 
              },
              { 
                name: "Mariana Costa", 
                text: "A IA me ajudou a ajustar os treinos. Vale cada centavo.", 
                img: "https://media.licdn.com/dms/image/v2/C4D03AQEupUcQKb6Xyw/profile-displayphoto-shrink_200_200/profile-displayphoto-shrink_200_200/0/1638273030767?e=2147483647&v=beta&t=9nC78fBeVqhuLM_LAeZO0RVRnWCpBJxS_EJ529oXDmE" 
              }
            ].map((d, i) => (
              <div key={i} className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex gap-3 items-start">
                <Avatar className="w-9 h-9 shrink-0 border border-[#007bff]">
                  <AvatarImage src={d.img} className="object-cover" />
                  <AvatarFallback>{d.name[0]}</AvatarFallback>
                </Avatar>
                <div className="space-y-0.5">
                  <div className="flex gap-0.5 mb-0.5">
                    {[1,2,3,4,5].map(s => <Star key={s} className="w-2 h-2 fill-yellow-400 text-yellow-400" />)}
                  </div>
                  <p className="text-[11px] font-black text-black">{d.name}</p>
                  <p className="text-[10px] text-gray-400 font-medium leading-relaxed italic">"{d.text}"</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Botão de Última Chance */}
        <section className="bg-black rounded-[2rem] p-6 text-center space-y-4 text-white shadow-xl">
          <h3 className="text-xl sm:text-2xl font-[900] uppercase italic tracking-tighter">ÚLTIMA CHANCE!</h3>
          <p className="text-[10px] font-bold opacity-60 uppercase tracking-widest leading-relaxed">Comece hoje sua transformação por apenas R$ 19,90</p>
          <Button onClick={handleCheckout} className="w-full h-14 rounded-full bg-[#007bff] hover:bg-[#0056b3] text-base font-[900] text-white uppercase tracking-tight shadow-xl">Sim! Quero agora <ArrowRight className="w-4 h-4 ml-2" /></Button>
        </section>

        {/* FAQ - Final */}
        <section className="space-y-4 bg-white rounded-3xl p-6 border border-gray-100">
          <h3 className="text-lg font-[900] text-black text-center uppercase italic flex items-center justify-center gap-2">
            <HelpCircle className="w-5 h-5 text-[#007bff]" /> Dúvidas Frequentes
          </h3>
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1" className="border-gray-50">
              <AccordionTrigger className="text-left font-bold text-black uppercase text-[10px]">Como recebo meu plano?</AccordionTrigger>
              <AccordionContent className="text-gray-400 font-medium text-[10px]">Acesso enviado para o seu e-mail imediatamente via Lastlink.</AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2" className="border-gray-50">
              <AccordionTrigger className="text-left font-bold text-black uppercase text-[10px]">Preciso de academia?</AccordionTrigger>
              <AccordionContent className="text-gray-400 font-medium text-[10px]">Não. Focado em calistenia (peso do corpo) em qualquer lugar.</AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3" className="border-gray-50">
              <AccordionTrigger className="text-left font-bold text-black uppercase text-[10px]">O pagamento é único?</AccordionTrigger>
              <AccordionContent className="text-gray-400 font-medium text-[10px]">Sim. Acesso vitalício ao seu plano atual por este valor.</AccordionContent>
            </AccordionItem>
          </Accordion>
        </section>

        <footer className="py-8 text-center text-[8px] text-gray-300 font-[900] uppercase tracking-[0.3em]">© fitly. 2025</footer>
      </main>
    </div>
  );
}
