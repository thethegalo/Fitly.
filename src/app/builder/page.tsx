"use client";

import Link from "next/link";
import { useQuizStore } from "@/hooks/use-quiz-store";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, Trash2, Edit3, Play, BookOpen } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

export default function BuilderDashboard() {
  const { quizzes, isLoaded, deleteQuiz } = useQuizStore();

  if (!isLoaded) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-12 space-y-8">
        <div className="flex justify-between items-center">
          <Skeleton className="h-10 w-48" />
          <Skeleton className="h-10 w-32" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-64 w-full" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-10">
        <div>
          <h1 className="text-3xl font-bold text-primary">My Quiz Collection</h1>
          <p className="text-muted-foreground">Manage your quizzes and track your creation history.</p>
        </div>
        <Button asChild className="bg-accent hover:bg-accent/90 rounded-full">
          <Link href="/builder/new">
            <Plus className="w-4 h-4 mr-2" />
            New Quiz
          </Link>
        </Button>
      </div>

      {quizzes.length === 0 ? (
        <div className="text-center py-20 bg-card rounded-2xl border-2 border-dashed">
          <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
            <BookOpen className="w-10 h-10 text-muted-foreground" />
          </div>
          <h2 className="text-2xl font-bold mb-2">No quizzes yet</h2>
          <p className="text-muted-foreground mb-8 max-w-sm mx-auto">
            Get started by creating your first quiz manually or with AI assistance.
          </p>
          <Button asChild className="bg-accent hover:bg-accent/90 rounded-full px-8">
            <Link href="/builder/new">
              Create Your First Quiz
            </Link>
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {quizzes.map((quiz) => (
            <Card key={quiz.id} className="border-none shadow-sm hover:shadow-md transition-shadow bg-card overflow-hidden flex flex-col">
              <CardHeader className="pb-3">
                <div className="flex justify-between items-start mb-2">
                  <Badge variant="secondary" className="bg-primary/10 text-primary border-none">
                    {quiz.questions.length} Questions
                  </Badge>
                </div>
                <CardTitle className="line-clamp-1">{quiz.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-1 pb-4">
                <p className="text-muted-foreground text-sm line-clamp-3">
                  {quiz.description || "No description provided."}
                </p>
              </CardContent>
              <CardFooter className="bg-muted/30 pt-4 flex gap-2">
                <Button asChild variant="default" size="sm" className="flex-1 bg-accent hover:bg-accent/90 rounded-full">
                  <Link href={`/quiz/${quiz.id}`}>
                    <Play className="w-4 h-4 mr-1.5" />
                    Take
                  </Link>
                </Button>
                <Button asChild variant="outline" size="sm" className="rounded-full">
                  <Link href={`/builder/${quiz.id}`}>
                    <Edit3 className="w-4 h-4" />
                  </Link>
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="rounded-full text-destructive hover:text-destructive border-destructive/20 hover:bg-destructive/10"
                  onClick={() => deleteQuiz(quiz.id)}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}