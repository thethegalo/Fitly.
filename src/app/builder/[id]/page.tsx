
"use client";

import { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";
import { useQuizStore } from "@/hooks/use-quiz-store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Plus, Trash2, Save, ArrowLeft, Check, AlertCircle } from "lucide-react";
import { v4 as uuidv4 } from "uuid";
import { Question, Quiz } from "@/lib/types";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";

export async function generateStaticParams() {
  return [];
}

export default function QuizEditorPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const router = useRouter();
  const { getQuiz, updateQuiz, isLoaded } = useQuizStore();
  const { toast } = useToast();
  
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [editingQuestionId, setEditingQuestionId] = useState<string | null>(null);

  useEffect(() => {
    if (isLoaded) {
      const found = getQuiz(resolvedParams.id);
      if (found) {
        setQuiz(JSON.parse(JSON.stringify(found)));
      } else {
        router.push("/builder");
      }
    }
  }, [isLoaded, resolvedParams.id, getQuiz, router]);

  const handleSaveQuiz = () => {
    if (quiz) {
      updateQuiz(quiz);
      toast({
        title: "Quiz Salvo",
        description: "Todas as alterações foram salvas com sucesso."
      });
    }
  };

  const addQuestion = () => {
    if (!quiz) return;
    const newQuestion: Question = {
      id: uuidv4(),
      text: "",
      options: ["", ""],
      correctAnswer: ""
    };
    const updatedQuiz = { ...quiz, questions: [...quiz.questions, newQuestion] };
    setQuiz(updatedQuiz);
    setEditingQuestionId(newQuestion.id);
  };

  const updateQuestion = (qId: string, updates: Partial<Question>) => {
    if (!quiz) return;
    const updatedQuestions = quiz.questions.map(q => 
      q.id === qId ? { ...q, ...updates } : q
    );
    setQuiz({ ...quiz, questions: updatedQuestions });
  };

  const deleteQuestion = (qId: string) => {
    if (!quiz) return;
    const updatedQuestions = quiz.questions.filter(q => q.id !== qId);
    setQuiz({ ...quiz, questions: updatedQuestions });
    if (editingQuestionId === qId) setEditingQuestionId(null);
  };

  const handleOptionChange = (qId: string, optIndex: number, value: string) => {
    const q = quiz?.questions.find(q => q.id === qId);
    if (!q) return;
    const newOptions = [...q.options];
    newOptions[optIndex] = value;
    updateQuestion(qId, { options: newOptions });
  };

  if (!isLoaded || !quiz) return null;

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="flex items-center gap-4 mb-8">
        <Button variant="ghost" size="icon" onClick={() => router.push("/builder")} className="rounded-full text-black">
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1">
          <h1 className="text-3xl font-[900] tracking-tighter text-black">Editor: {quiz.title}</h1>
          <p className="text-muted-foreground font-medium">Refine suas perguntas no fitly.</p>
        </div>
        <Button onClick={handleSaveQuiz} className="bg-[#007bff] hover:bg-[#0056b3] rounded-full px-6 font-bold">
          <Save className="w-4 h-4 mr-2" />
          Salvar
        </Button>
      </div>

      <div className="space-y-8">
        <Card className="border-none shadow-sm rounded-[2rem] bg-white">
          <CardHeader>
            <CardTitle className="text-xl font-black uppercase tracking-tight">Metadados do Quiz</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-black uppercase tracking-wider text-gray-400">Título</label>
              <Input 
                className="rounded-xl border-gray-100 h-12 focus:border-[#007bff]"
                value={quiz.title}
                onChange={(e) => setQuiz({ ...quiz, title: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-black uppercase tracking-wider text-gray-400">Descrição</label>
              <Textarea 
                className="rounded-xl border-gray-100 focus:border-[#007bff] min-h-[100px]"
                value={quiz.description}
                onChange={(e) => setQuiz({ ...quiz, description: e.target.value })}
              />
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-black text-black uppercase tracking-tight">Perguntas ({quiz.questions.length})</h2>
            <Button onClick={addQuestion} variant="outline" className="border-[#007bff] text-[#007bff] hover:bg-[#007bff]/5 rounded-full font-bold">
              <Plus className="w-4 h-4 mr-2" />
              Adicionar
            </Button>
          </div>

          {quiz.questions.length === 0 && (
            <div className="text-center py-12 bg-gray-50 rounded-[2.5rem] border-2 border-dashed border-gray-200">
              <p className="text-gray-400 font-bold mb-4">Nenhuma pergunta adicionada.</p>
              <Button onClick={addQuestion} className="bg-[#007bff] hover:bg-[#0056b3] rounded-full font-bold px-8">
                Adicionar Primeira Pergunta
              </Button>
            </div>
          )}

          {quiz.questions.map((q, qIndex) => (
            <Card key={q.id} className={`border-none shadow-sm transition-all rounded-[2rem] overflow-hidden ${editingQuestionId === q.id ? 'ring-2 ring-[#007bff]' : ''}`}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-lg flex items-center gap-3 font-bold">
                  <Badge className="h-8 w-8 flex items-center justify-center p-0 rounded-full bg-[#007bff] text-white">
                    {qIndex + 1}
                  </Badge>
                  {editingQuestionId === q.id ? 'Editando Pergunta' : (q.text || <span className="text-gray-300 italic">Sem texto...</span>)}
                </CardTitle>
                <div className="flex gap-1">
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="rounded-full text-[#007bff] font-bold"
                    onClick={() => setEditingQuestionId(editingQuestionId === q.id ? null : q.id)}
                  >
                    {editingQuestionId === q.id ? 'Concluir' : 'Editar'}
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="rounded-full text-destructive"
                    onClick={() => deleteQuestion(q.id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </CardHeader>
              
              {editingQuestionId === q.id ? (
                <CardContent className="space-y-6 pt-4">
                  <div className="space-y-2">
                    <label className="text-sm font-black uppercase tracking-wider text-gray-400">Texto da Pergunta</label>
                    <Textarea 
                      className="rounded-xl border-gray-100 focus:border-[#007bff]"
                      placeholder="Ex: Quantas flexões você consegue fazer?" 
                      value={q.text}
                      onChange={(e) => updateQuestion(q.id, { text: e.target.value })}
                    />
                  </div>

                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <label className="text-sm font-black uppercase tracking-wider text-gray-400">Opções</label>
                      <Button 
                        size="sm" 
                        variant="ghost" 
                        className="h-8 text-xs text-[#007bff] font-bold"
                        onClick={() => updateQuestion(q.id, { options: [...q.options, ""] })}
                        disabled={q.options.length >= 5}
                      >
                        <Plus className="w-3 h-3 mr-1" /> Add Opção
                      </Button>
                    </div>
                    {q.options.map((opt, oIdx) => (
                      <div key={oIdx} className="flex gap-2 items-center">
                        <Button 
                          size="icon" 
                          variant={q.correctAnswer === opt && opt !== "" ? "default" : "outline"}
                          className={`shrink-0 h-10 w-10 rounded-xl transition-all ${q.correctAnswer === opt && opt !== "" ? 'bg-[#007bff] hover:bg-[#0056b3]' : 'border-gray-100'}`}
                          onClick={() => updateQuestion(q.id, { correctAnswer: opt })}
                          disabled={!opt}
                        >
                          <Check className="w-5 h-5" />
                        </Button>
                        <Input 
                          className="rounded-xl border-gray-100 h-12 focus:border-[#007bff]"
                          placeholder={`Opção ${oIdx + 1}`} 
                          value={opt}
                          onChange={(e) => handleOptionChange(q.id, oIdx, e.target.value)}
                        />
                        <Button 
                          size="icon" 
                          variant="ghost" 
                          className="shrink-0 text-gray-400 hover:text-destructive"
                          onClick={() => {
                            const newOpts = q.options.filter((_, i) => i !== oIdx);
                            updateQuestion(q.id, { options: newOpts });
                          }}
                          disabled={q.options.length <= 2}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-black uppercase tracking-wider text-gray-400">Explicação (Opcional)</label>
                    <Textarea 
                      className="rounded-xl border-gray-100 focus:border-[#007bff]"
                      placeholder="Explique por que esta é a resposta correta..." 
                      value={q.explanation || ""}
                      onChange={(e) => updateQuestion(q.id, { explanation: e.target.value })}
                    />
                  </div>
                </CardContent>
              ) : (
                <CardContent className="pt-2 pb-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
                    {q.options.map((opt, oIdx) => (
                      <div 
                        key={oIdx} 
                        className={`text-sm p-3 rounded-xl border font-bold ${q.correctAnswer === opt && opt !== "" ? 'bg-[#f0f7ff] border-[#007bff] text-[#007bff]' : 'bg-gray-50 border-transparent text-gray-500'}`}
                      >
                        {opt || <span className="italic opacity-30">Opção Vazia</span>}
                        {q.correctAnswer === opt && opt !== "" && <Check className="w-3 h-3 inline ml-2" />}
                      </div>
                    ))}
                  </div>
                </CardContent>
              )}
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
