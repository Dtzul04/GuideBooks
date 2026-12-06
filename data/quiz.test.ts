import { describe, it, expect } from "vitest";
import content from "./content.json";
import quizFile from "./quiz.json";

type Question = {
  question: string;
  options: string[];
  answer: string;
};

const quiz = quizFile.quiz as Record<
  string,
  Record<string, Record<string, Question[]>>
>;

function contentLessonKeys() {
  const keys: string[] = [];
  for (const category of content) {
    for (const topic of category.topics) {
      for (const lesson of topic.lessons) {
        keys.push(`${category.id}/${topic.id}/${lesson.id}`);
      }
    }
  }
  return keys;
}

function quizLessonKeys() {
  const keys: string[] = [];
  for (const [categoryId, topics] of Object.entries(quiz)) {
    for (const [topicId, lessons] of Object.entries(topics)) {
      for (const lessonId of Object.keys(lessons)) {
        keys.push(`${categoryId}/${topicId}/${lessonId}`);
      }
    }
  }
  return keys;
}

describe("quiz.json", () => {
  it("every quiz path exists in content.json", () => {
    const contentKeys = new Set(contentLessonKeys());
    const missingFromContent = quizLessonKeys().filter((key) => !contentKeys.has(key));
    expect(missingFromContent).toEqual([]);
  });

  it("every content lesson has a quiz bank", () => {
    const quizKeys = new Set(quizLessonKeys());
    const missingQuiz = contentLessonKeys().filter((key) => !quizKeys.has(key));
    expect(missingQuiz).toEqual([]);
  });

  it("each quiz bank has valid questions", () => {
    for (const [categoryId, topics] of Object.entries(quiz)) {
      for (const [topicId, lessons] of Object.entries(topics)) {
        for (const [lessonId, questions] of Object.entries(lessons)) {
          expect(Array.isArray(questions), `${categoryId}/${topicId}/${lessonId}`).toBe(
            true
          );
          expect(questions.length).toBeGreaterThan(0);

          for (const q of questions) {
            expect(q.question).toBeTruthy();
            expect(Array.isArray(q.options)).toBe(true);
            expect(q.options.length).toBe(4);
            expect(q.options.includes(q.answer)).toBe(true);
          }
        }
      }
    }
  });
});
