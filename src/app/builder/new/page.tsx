"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useQuizStore } from "@/hooks/use-quiz-store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Sparkles, ArrowRight, Loader2, Hammer } from "lucide-react";
import { generateQuizContent } from "@/ai/flows/quiz-content-generator-flow";
import { v4 as uuidv4 } from "uuid";
import { Question } from "@/lib/types";
import { useToast } from "@/hooks/use-toast";

export default function NewQuizPage() {
  const router = useRouter();
  const { addQuiz } = useQuizStore();
  const { toast } = useToast();
  
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [topic, setTopic] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  const handleCreateEmpty = () => {
    if (!title) {
      toast({
        variant: "destructive",
        title: "Title Required",
        description: "Please enter a title for your quiz."
      });
      return;
    }

    const newQuiz = {
      id: uuidv4(),
      title,
      description,
      createdAt: Date.now(),
      questions: []
    };
    addQuiz(newQuiz);
    router.push(`/builder/${newQuiz.id}`);
  };

  const handleGenerateAI = async () => {
    if (!topic) {
      toast({
        variant: "destructive",
        title: "Topic Required",
        description: "Please enter a topic for AI generation."
      });
      return;
    }

    setIsGenerating(true);
    try {
      const generatedContent = await generateQuizContent({
        topic,
        numberOfQuestions: 5
      });

      const questions: Question[] = generatedContent.map(q => ({
        id: uuidv4(),
        text: q.question,
        options: q.options,
        correctAnswer: q.correctAnswer,
        explanation: q.explanation
      }));

      const newQuiz = {
        id: uuidv4(),
        title: title || `Quiz about ${topic}`,
        description: description || `AI-generated quiz about ${topic}`,
        createdAt: Date.now(),
        questions
      };

      addQuiz(newQuiz);
      router.push(`/builder/${newQuiz.id}`);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Generation Failed",
        description: "Something went wrong while generating the quiz. Please try again."
      });
      console.error(error);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-primary mb-8">Forge a New Quiz</h1>
      
      <div className="space-y-8">
        <Card className="border-none shadow-sm">
          <CardHeader>
            <CardTitle>Basic Information</CardTitle>
            <CardDescription>Give your quiz a name and context.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Quiz Title</label>
              <Input 
                placeholder="e.g., World Geography Master" 
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Description (Optional)</label>
              <Textarea 
                placeholder="Briefly describe what this quiz covers..." 
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="border-none shadow-sm relative overflow-hidden group hover:shadow-md transition-shadow">
            <CardHeader>
              <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center mb-2 text-accent">
                <Sparkles className="w-5 h-5" />
              </div>
              <CardTitle>AI Assistant</CardTitle>
              <CardDescription>Generate questions instantly from a topic.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Input 
                placeholder="Enter a topic (e.g. History of Rome)" 
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                disabled={isGenerating}
              />
              <Button 
                onClick={handleGenerateAI} 
                disabled={isGenerating}
                className="w-full bg-accent hover:bg-accent/90 rounded-full"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Forging Content...
                  </>
                ) : (
                  <>
                    Generate with AI
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm relative overflow-hidden group hover:shadow-md transition-shadow">
            <CardHeader>
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center mb-2 text-primary">
                <Hammer className="w-5 h-5" />
              </div>
              <CardTitle>Manual Forge</CardTitle>
              <CardDescription>Build your quiz question by question.</CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <Button 
                variant="outline" 
                className="w-full rounded-full border-primary text-primary hover:bg-primary/5"
                onClick={handleCreateEmpty}
                disabled={isGenerating}
              >
                Start from Scratch
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}