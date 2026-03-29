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
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <h1 className="text-3xl font-bold mb-4">Empty Quiz</h1>
        <p className="text-muted-foreground mb-8">This quiz doesn't have any questions yet.</p>
        <Button asChild className="rounded-full px-8">
          <Link href="/">Back Home</Link>
        </Button>
      </div>
    );
  }

  if (isFinished) {
    const percentage = Math.round((results.score / quiz.questions.length) * 100);
    return (
      <div className="max-w-2xl mx-auto px-4 py-12">
        <Card className="border-none shadow-lg text-center overflow-hidden">
          <div className="bg-primary py-12 px-6 text-primary-foreground relative">
            <Trophy className="w-16 h-16 mx-auto mb-4 text-yellow-400" />
            <h2 className="text-4xl font-bold mb-2">Quiz Completed!</h2>
            <p className="opacity-90">Great job on finishing the "{quiz.title}" quiz.</p>
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <Sparkles className="w-32 h-32" />
            </div>
          </div>
          <CardContent className="pt-10 pb-10 space-y-8">
            <div className="flex justify-center gap-12">
              <div className="text-center">
                <div className="text-5xl font-bold text-primary mb-1">{results.score}</div>
                <div className="text-sm text-muted-foreground uppercase tracking-widest">Score</div>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold text-accent mb-1">{percentage}%</div>
                <div className="text-sm text-muted-foreground uppercase tracking-widest">Accuracy</div>
              </div>
            </div>

            <div className="max-w-sm mx-auto h-3 bg-muted rounded-full overflow-hidden">
              <div 
                className="h-full bg-accent transition-all duration-1000" 
                style={{ width: `${percentage}%` }}
              />
            </div>

            <div className="pt-6 flex flex-col sm:flex-row gap-4 justify-center">
              <Button onClick={handleRestart} variant="outline" className="rounded-full px-8">
                <RotateCcw className="w-4 h-4 mr-2" />
                Try Again
              </Button>
              <Button asChild className="bg-accent hover:bg-accent/90 rounded-full px-8">
                <Link href="/">
                  <Home className="w-4 h-4 mr-2" />
                  Return Home
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  const currentQuestion = quiz.questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex) / quiz.questions.length) * 100;

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <div className="mb-8 space-y-4">
        <div className="flex justify-between items-end">
          <div>
            <Badge variant="outline" className="text-primary border-primary/20 mb-2">
              Question {currentQuestionIndex + 1} of {quiz.questions.length}
            </Badge>
            <h1 className="text-2xl font-bold text-primary">{quiz.title}</h1>
          </div>
          <div className="text-sm font-medium text-muted-foreground">
            {Math.round(progress)}% Complete
          </div>
        </div>
        <Progress value={progress} className="h-2 bg-muted" />
      </div>

      <Card className="border-none shadow-sm overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
        <CardHeader className="pb-8 pt-10 px-10">
          <CardTitle className="text-2xl text-center leading-relaxed">
            {currentQuestion.text}
          </CardTitle>
        </CardHeader>
        <CardContent className="px-10 pb-10 space-y-4">
          <div className="grid grid-cols-1 gap-3">
            {currentQuestion.options.map((option, idx) => {
              const isSelected = selectedAnswer === option;
              const isCorrect = option === currentQuestion.correctAnswer;
              
              let buttonClass = "justify-start text-left h-auto py-4 px-6 text-base rounded-xl transition-all border-2 ";
              
              if (!isSubmitted) {
                buttonClass += isSelected 
                  ? "bg-accent/5 border-accent text-accent" 
                  : "bg-white border-transparent hover:border-muted-foreground/30";
              } else {
                if (isCorrect) {
                  buttonClass += "bg-green-50 border-green-500 text-green-700";
                } else if (isSelected && !isCorrect) {
                  buttonClass += "bg-red-50 border-red-500 text-red-700";
                } else {
                  buttonClass += "bg-white border-transparent opacity-50";
                }
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleAnswerSelect(option)}
                  disabled={isSubmitted}
                  className={buttonClass}
                >
                  <div className="flex items-center w-full">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-4 shrink-0 text-sm font-bold ${
                      isSelected ? 'bg-accent text-white' : 'bg-muted text-muted-foreground'
                    } ${isSubmitted && isCorrect ? 'bg-green-500 text-white' : ''} ${isSubmitted && isSelected && !isCorrect ? 'bg-red-500 text-white' : ''}`}>
                      {String.fromCharCode(65 + idx)}
                    </div>
                    <span className="flex-1">{option}</span>
                    {isSubmitted && isCorrect && <Check className="w-5 h-5 ml-2" />}
                    {isSubmitted && isSelected && !isCorrect && <X className="w-5 h-5 ml-2" />}
                  </div>
                </button>
              );
            })}
          </div>

          {isSubmitted && currentQuestion.explanation && (
            <div className="mt-6 p-6 bg-primary/5 rounded-xl border-l-4 border-primary animate-in fade-in slide-in-from-left-4">
              <h4 className="font-bold text-primary mb-1 flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                Expert Insight
              </h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {currentQuestion.explanation}
              </p>
            </div>
          )}
        </CardContent>
        <CardFooter className="bg-muted/30 p-6 flex justify-end">
          {!isSubmitted ? (
            <Button 
              onClick={handleSubmitQuestion} 
              disabled={!selectedAnswer}
              className="bg-accent hover:bg-accent/90 rounded-full px-10"
            >
              Confirm Answer
            </Button>
          ) : (
            <Button 
              onClick={handleNextQuestion}
              className="bg-primary hover:bg-primary/90 rounded-full px-10"
            >
              {currentQuestionIndex < quiz.questions.length - 1 ? (
                <>
                  Next Question
                  <ArrowRight className="w-4 h-4 ml-2" />
                </>
              ) : (
                "Finish Quiz"
              )}
            </Button>
          )}
        </CardFooter>
      </Card>
    </div>
  );
}

import Link from "next/link";