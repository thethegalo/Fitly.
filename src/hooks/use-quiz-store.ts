"use client";

import { useState, useEffect } from "react";
import { Quiz } from "@/lib/types";

export function useQuizStore() {
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("quizforge_data");
    if (saved) {
      try {
        setQuizzes(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse quizzes", e);
      }
    }
    setIsLoaded(true);
  }, []);

  const saveQuizzes = (updatedQuizzes: Quiz[]) => {
    setQuizzes(updatedQuizzes);
    localStorage.setItem("quizforge_data", JSON.stringify(updatedQuizzes));
  };

  const addQuiz = (quiz: Quiz) => {
    saveQuizzes([...quizzes, quiz]);
  };

  const updateQuiz = (updatedQuiz: Quiz) => {
    saveQuizzes(quizzes.map((q) => (q.id === updatedQuiz.id ? updatedQuiz : q)));
  };

  const deleteQuiz = (id: string) => {
    saveQuizzes(quizzes.filter((q) => q.id !== id));
  };

  const getQuiz = (id: string) => {
    return quizzes.find((q) => q.id === id);
  };

  return { quizzes, isLoaded, addQuiz, updateQuiz, deleteQuiz, getQuiz };
}