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
        title: "Quiz Saved",
        description: "All changes have been successfully persisted."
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
        <Button variant="ghost" size="icon" onClick={() => router.push("/builder")} className="rounded-full">
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-primary">Editor: {quiz.title}</h1>
          <p className="text-muted-foreground">Draft and refine your questions.</p>
        </div>
        <Button onClick={handleSaveQuiz} className="bg-accent hover:bg-accent/90 rounded-full px-6">
          <Save className="w-4 h-4 mr-2" />
          Save Changes
        </Button>
      </div>

      <div className="space-y-8">
        <Card className="border-none shadow-sm">
          <CardHeader>
            <CardTitle>Quiz Metadata</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Title</label>
              <Input 
                value={quiz.title}
                onChange={(e) => setQuiz({ ...quiz, title: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Description</label>
              <Textarea 
                value={quiz.description}
                onChange={(e) => setQuiz({ ...quiz, description: e.target.value })}
              />
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-primary">Questions ({quiz.questions.length})</h2>
            <Button onClick={addQuestion} variant="outline" className="border-accent text-accent hover:bg-accent/5 rounded-full">
              <Plus className="w-4 h-4 mr-2" />
              Add Question
            </Button>
          </div>

          {quiz.questions.length === 0 && (
            <div className="text-center py-12 bg-card rounded-xl border-2 border-dashed border-muted">
              <p className="text-muted-foreground mb-4">You haven't added any questions yet.</p>
              <Button onClick={addQuestion} className="bg-primary hover:bg-primary/90 rounded-full">
                Add Your First Question
              </Button>
            </div>
          )}

          {quiz.questions.map((q, qIndex) => (
            <Card key={q.id} className={`border-none shadow-sm transition-all ${editingQuestionId === q.id ? 'ring-2 ring-accent' : ''}`}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-lg flex items-center gap-3">
                  <Badge variant="outline" className="h-6 w-6 flex items-center justify-center p-0 rounded-full border-primary text-primary">
                    {qIndex + 1}
                  </Badge>
                  {editingQuestionId === q.id ? 'Editing Question' : (q.text || <span className="text-muted-foreground italic">No question text</span>)}
                </CardTitle>
                <div className="flex gap-1">
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="rounded-full text-accent"
                    onClick={() => setEditingQuestionId(editingQuestionId === q.id ? null : q.id)}
                  >
                    {editingQuestionId === q.id ? 'Done' : 'Edit'}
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
                    <label className="text-sm font-medium">Question Text</label>
                    <Textarea 
                      placeholder="e.g., What is the capital of France?" 
                      value={q.text}
                      onChange={(e) => updateQuestion(q.id, { text: e.target.value })}
                    />
                  </div>

                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <label className="text-sm font-medium">Answer Options</label>
                      <Button 
                        size="sm" 
                        variant="ghost" 
                        className="h-8 text-xs text-accent"
                        onClick={() => updateQuestion(q.id, { options: [...q.options, ""] })}
                        disabled={q.options.length >= 5}
                      >
                        <Plus className="w-3 h-3 mr-1" /> Add Option
                      </Button>
                    </div>
                    {q.options.map((opt, oIdx) => (
                      <div key={oIdx} className="flex gap-2 items-center">
                        <Button 
                          size="icon" 
                          variant={q.correctAnswer === opt && opt !== "" ? "default" : "outline"}
                          className={`shrink-0 h-10 w-10 rounded-lg ${q.correctAnswer === opt && opt !== "" ? 'bg-green-600 hover:bg-green-700' : ''}`}
                          onClick={() => updateQuestion(q.id, { correctAnswer: opt })}
                          disabled={!opt}
                        >
                          <Check className="w-5 h-5" />
                        </Button>
                        <Input 
                          placeholder={`Option ${oIdx + 1}`} 
                          value={opt}
                          onChange={(e) => handleOptionChange(q.id, oIdx, e.target.value)}
                        />
                        <Button 
                          size="icon" 
                          variant="ghost" 
                          className="shrink-0 text-muted-foreground hover:text-destructive"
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
                    {(!q.correctAnswer || !q.options.includes(q.correctAnswer)) && (
                      <div className="flex items-center gap-2 text-xs text-destructive bg-destructive/5 p-2 rounded-lg">
                        <AlertCircle className="w-4 h-4" />
                        Please select a correct answer among the non-empty options.
                      </div>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Explanation (Optional)</label>
                    <Textarea 
                      placeholder="Explain why this is the correct answer..." 
                      value={q.explanation || ""}
                      onChange={(e) => updateQuestion(q.id, { explanation: e.target.value })}
                    />
                  </div>
                </CardContent>
              ) : (
                <CardContent className="pt-2">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
                    {q.options.map((opt, oIdx) => (
                      <div 
                        key={oIdx} 
                        className={`text-sm p-2 rounded-lg border ${q.correctAnswer === opt ? 'bg-green-500/10 border-green-500/50 text-green-700' : 'bg-muted/30 border-transparent'}`}
                      >
                        {opt || <span className="italic text-muted-foreground opacity-50">Empty Option</span>}
                        {q.correctAnswer === opt && <Check className="w-3 h-3 inline ml-2" />}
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