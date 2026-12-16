import { describe, expect, it } from "vitest";
import { FAQ_MANAGE_PERMISSION, faqItemInputSchema, moveFaqOrder } from "./faq";
import { hasPermission } from "@/server/requests/access";

describe("FAQ management", () => {
  it("preserves internal line breaks in FAQ answers", () => {
    const answer = "Строка 1\nСтрока 2\nСтрока 3";
    const result = faqItemInputSchema.parse({
      question: "Вопрос?",
      answer,
      category: "Общие вопросы",
      publicationStatus: "published",
    });
    expect(result.answer).toBe(answer);
  });

  it("changes order without losing FAQ entries", () => {
    expect(moveFaqOrder(["one", "two", "three"], "two", "up")).toEqual(["two", "one", "three"]);
    expect(moveFaqOrder(["one", "two", "three"], "three", "down")).toEqual(["one", "two", "three"]);
  });

  it("validates required FAQ fields and publication status", () => {
    expect(faqItemInputSchema.safeParse({ question: "Вопрос?", answer: "Ответ", category: "Общее", publicationStatus: "published" }).success).toBe(true);
    expect(faqItemInputSchema.safeParse({ question: "", answer: "", category: "", publicationStatus: "published" }).success).toBe(false);
  });

  it("uses the existing services permission without adding roles", () => {
    expect(FAQ_MANAGE_PERMISSION).toBe("services.manage");
    expect(hasPermission([], ["services.manage"], FAQ_MANAGE_PERMISSION)).toBe(true);
    expect(hasPermission([], ["requests.manage"], FAQ_MANAGE_PERMISSION)).toBe(false);
  });
});
