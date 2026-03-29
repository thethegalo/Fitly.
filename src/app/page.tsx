"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Hammer, Sparkles, BookOpen, ChevronRight } from "lucide-react";
import { useQuizStore } from "@/hooks/use-quiz-store";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function Home() {
  const { quizzes, isLoaded } = useQuizStore();

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <div className="text-center space-y-6 mb-16">
        <div className="inline-flex items-center gap-2 bg-accent/10 text-accent px-4 py-2 rounded-full font-medium text-sm mb-4">
          <Sparkles className="w-4 h-4" />
          AI-Powered Content Generation
        </div>
        <h1 className="text-5xl font-bold tracking-tight text-primary sm:text-6xl">
          Craft Smarter Quizzes with <span className="text-accent">QuizForge</span>
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          The intuitive platform for building, sharing, and taking professional quizzes. 
          Use AI to jumpstart your content or build from scratch.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-white rounded-full px-8">
            <Link href="/builder/new">
              <Hammer className="mr-2 w-5 h-5" />
              Create a Quiz
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="rounded-full px-8">
            <Link href="/builder">
              <BookOpen className="mr-2 w-5 h-5" />
              Explore My Library
            </Link>
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
        <Card className="border-none shadow-sm bg-card/50">
          <CardContent className="pt-8">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6 text-primary">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-2">AI Generator</h3>
            <p className="text-muted-foreground">Automatically generate questions and answers by just providing a topic.</p>
          </CardContent>
        </Card>
        <Card className="border-none shadow-sm bg-card/50">
          <CardContent className="pt-8">
            <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-6 text-accent">
              <Hammer className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-2">Intuitive Builder</h3>
            <p className="text-muted-foreground">A distraction-free interface designed for creators to focus on quality.</p>
          </CardContent>
        </Card>
        <Card className="border-none shadow-sm bg-card/50">
          <CardContent className="pt-8">
            <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center mb-6 text-green-600">
              <BookOpen className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-2">Instant Feedback</h3>
            <p className="text-muted-foreground">Participants get real-time scoring and detailed explanations for answers.</p>
          </CardContent>
        </Card>
      </div>

      {isLoaded && quizzes.length > 0 && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-primary">Continue Exploring</h2>
            <Link href="/builder" className="text-accent font-medium hover:underline flex items-center gap-1">
              View All <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {quizzes.slice(0, 3).map((quiz) => (
              <Card key={quiz.id} className="hover:shadow-md transition-shadow group cursor-pointer border-none bg-card">
                <Link href={`/quiz/${quiz.id}`}>
                  <CardHeader>
                    <div className="flex justify-between items-start mb-2">
                      <Badge variant="secondary" className="bg-primary/10 text-primary border-none">
                        {quiz.questions.length} Questions
                      </Badge>
                    </div>
                    <CardTitle className="group-hover:text-accent transition-colors">
                      {quiz.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground line-clamp-2 text-sm">
                      {quiz.description || "No description provided."}
                    </p>
                  </CardContent>
                </Link>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}