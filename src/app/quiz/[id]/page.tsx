
"use client";

import { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";
import { useQuizStore } from "@/hooks/use-quiz-store";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter, CardDescription } from "@/components/ui/card";
import { Check, X, ArrowRight, RotateCcw, Home, Sparkles, Trophy } from "lucide-react";
import { Quiz, Question } from "@/lib/types";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

export async function generateStaticParams() {
  return [];
}

export default function ParticipantQuizPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const router = useRouter();
  const { getQuiz, isLoaded } = useQuizStore();
  
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [results, setResults] = useState<{
    answers: { questionId: string; selected: string; isCorrect: boolean }[];
    score: number;
  }>({ answers: [], score: 0 });
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    if (isLoaded) {
      const found = getQuiz(resolvedParams.id);
      if (found) {
        setQuiz(found);
      } else {
        router.push("/");
      }
    }
  }, [isLoaded, resolvedParams.id, getQuiz, router]);

  const handleAnswerSelect = (option: string) => {
    if (isSubmitted) return;
    setSelectedAnswer(option);
  };

  const handleSubmitQuestion = () => {
    if (!quiz || !selectedAnswer) return;
    
    const question = quiz.questions[currentQuestionIndex];
    const isCorrect = selectedAnswer === question.correctAnswer;
    
    setIsSubmitted(true);
    setResults(prev => ({
      ...prev,
      answers: [
        ...prev.answers,
        { questionId: question.id, selected: selectedAnswer, isCorrect }
      ],
      score: isCorrect ? prev.score + 1 : prev.score
    }));
  };

  const handleNextQuestion = () => {
    if (!quiz) return;
    
    if (currentQuestionIndex < quiz.questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setIsSubmitted(false);
    } else {
      setIsFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setIsSubmitted(false);
    setIsFinished(false);
    setResults({ answers: [], score: 0 });
  };

  if (!isLoaded || !quiz) return null;

  if (quiz.questions.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center font-['Montserrat']">
        <h1 className="text-3xl font-black text-black mb-4">Quiz Vazio</h1>
        <p className="text-gray-400 font-bold mb-8">Este quiz do fitly. ainda não possui perguntas.</p>
        <Button asChild className="rounded-full px-8 bg-[#007bff] font-bold">
          <Link href="/">Voltar para o Início</Link>
        </Button>
      </div>
    );
  }

  if (isFinished) {
    const percentage = Math.round((results.score / quiz.questions.length) * 100);
    return (
      <div className="max-w-2xl mx-auto px-4 py-12 font-['Montserrat']">
        <Card className="border-none shadow-2xl rounded-[2.5rem] text-center overflow-hidden">
          <div className="bg-[#007bff] py-16 px-6 text-white relative">
            <Trophy className="w-20 h-20 mx-auto mb-6 text-white" strokeWidth={1.5} />
            <h2 className="text-4xl font-black mb-2 uppercase tracking-tighter italic">Quiz Concluído!</h2>
            <p className="font-bold opacity-80 uppercase tracking-widest text-xs">Excelente trabalho no fitly.</p>
          </div>
          <CardContent className="pt-12 pb-12 space-y-10">
            <div className="flex justify-center gap-16">
              <div className="text-center">
                <div className="text-6xl font-black text-black mb-1">{results.score}</div>
                <div className="text-[10px] text-gray-400 font-black uppercase tracking-[0.3em]">Pontos</div>
              </div>
              <div className="text-center">
                <div className="text-6xl font-black text-[#007bff] mb-1">{percentage}%</div>
                <div className="text-[10px] text-gray-400 font-black uppercase tracking-[0.3em]">Precisão</div>
              </div>
            </div>

            <div className="pt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <Button onClick={handleRestart} variant="outline" className="rounded-full h-16 px-10 font-black border-black text-black hover:bg-black hover:text-white transition-all">
                <RotateCcw className="w-5 h-5 mr-2" />
                Tentar Novamente
              </Button>
              <Button asChild className="bg-[#007bff] hover:bg-[#0056b3] rounded-full h-16 px-10 font-black text-white shadow-xl shadow-blue-100 uppercase tracking-tight">
                <Link href="/">
                  <Home className="w-5 h-5 mr-2" />
                  Ir para Home
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  const currentQuestion = quiz.questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / quiz.questions.length) * 100;

  return (
    <div className="max-w-3xl mx-auto px-4 py-12 font-['Montserrat']">
      <div className="mb-12 space-y-6">
        <div className="flex justify-between items-end">
          <div className="space-y-2">
            <div className="inline-flex bg-[#f0f7ff] text-[#007bff] px-4 py-1.5 rounded-full text-[11px] font-black uppercase tracking-wider">
              Pergunta {currentQuestionIndex + 1} de {quiz.questions.length}
            </div>
            <h1 className="text-3xl font-black text-black tracking-tighter uppercase italic">{quiz.title}</h1>
          </div>
          <div className="text-xs font-black text-gray-300 uppercase tracking-widest">
            {Math.round(progress)}% Concluído
          </div>
        </div>
        <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
          <div 
            className="h-full bg-[#007bff] transition-all duration-500 ease-out" 
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <Card className="border-none shadow-xl rounded-[2.5rem] overflow-hidden animate-in fade-in slide-in-from-bottom-6 duration-700 bg-white">
        <CardHeader className="pb-10 pt-12 px-10">
          <CardTitle className="text-2xl sm:text-3xl text-black font-black text-center leading-[1.15] tracking-tight">
            {currentQuestion.text}
          </CardTitle>
        </CardHeader>
        <CardContent className="px-10 pb-12 space-y-4">
          <div className="grid grid-cols-1 gap-4">
            {currentQuestion.options.map((option, idx) => {
              const isSelected = selectedAnswer === option;
              const isCorrect = option === currentQuestion.correctAnswer;
              
              let buttonClass = "w-full flex items-center h-20 px-8 text-left text-lg font-bold rounded-2xl transition-all border-2 active:scale-[0.98] ";
              
              if (!isSubmitted) {
                buttonClass += isSelected 
                  ? "bg-white border-[#007bff] text-black shadow-lg shadow-blue-50" 
                  : "bg-gray-50 border-transparent hover:border-gray-100 text-gray-700";
              } else {
                if (isCorrect) {
                  buttonClass += "bg-[#f0fdf4] border-green-500 text-green-700";
                } else if (isSelected && !isCorrect) {
                  buttonClass += "bg-[#fef2f2] border-red-500 text-red-700";
                } else {
                  buttonClass += "bg-white border-transparent opacity-40";
                }
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleAnswerSelect(option)}
                  disabled={isSubmitted}
                  className={buttonClass}
                >
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center mr-6 shrink-0 text-sm font-black transition-colors ${
                    isSelected ? 'bg-[#007bff] text-white' : 'bg-white text-gray-400 border border-gray-100'
                  } ${isSubmitted && isCorrect ? 'bg-green-500 text-white' : ''} ${isSubmitted && isSelected && !isCorrect ? 'bg-red-500 text-white' : ''}`}>
                    {String.fromCharCode(65 + idx)}
                  </div>
                  <span className="flex-1 leading-tight">{option}</span>
                  {isSubmitted && isCorrect && <Check className="w-6 h-6 ml-4 text-green-600 shrink-0" />}
                  {isSubmitted && isSelected && !isCorrect && <X className="w-6 h-6 ml-4 text-red-600 shrink-0" />}
                </button>
              );
            })}
          </div>

          {isSubmitted && currentQuestion.explanation && (
            <div className="mt-8 p-8 bg-[#f0f7ff] rounded-3xl border border-blue-100 animate-in fade-in slide-in-from-top-4 duration-500">
              <h4 className="font-black text-[#007bff] mb-2 flex items-center gap-2 text-xs uppercase tracking-widest">
                <Sparkles className="w-4 h-4 fill-[#007bff]" />
                Explicação fitly.
              </h4>
              <p className="text-base text-gray-700 font-medium leading-relaxed italic">
                {currentQuestion.explanation}
              </p>
            </div>
          )}
        </CardContent>
        <CardFooter className="bg-gray-50/50 p-8 flex justify-end">
          {!isSubmitted ? (
            <Button 
              onClick={handleSubmitQuestion} 
              disabled={!selectedAnswer}
              className="bg-[#007bff] hover:bg-[#0056b3] rounded-full h-16 px-12 font-black text-white text-lg shadow-xl shadow-blue-100 uppercase tracking-tight transition-all active:scale-[0.98]"
            >
              Confirmar
            </Button>
          ) : (
            <Button 
              onClick={handleNextQuestion}
              className="bg-black hover:bg-gray-900 rounded-full h-16 px-12 font-black text-white text-lg uppercase tracking-tight transition-all active:scale-[0.98]"
            >
              {currentQuestionIndex < quiz.questions.length - 1 ? (
                <>
                  Próxima
                  <ArrowRight className="w-5 h-5 ml-2" />
                </>
              ) : (
                "Finalizar"
              )}
            </Button>
          )}
        </CardFooter>
      </Card>
    </div>
  );
}
