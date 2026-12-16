import { z } from "zod";

export const FAQ_MANAGE_PERMISSION = "services.manage";

export const faqItemInputSchema = z.object({
  id: z.string().optional(),
  question: z.string().trim().min(3, "Укажите вопрос").max(500),
  answer: z.string().trim().min(1, "Укажите ответ").max(10000),
  category: z.string().trim().min(1, "Укажите категорию").max(160),
  publicationStatus: z.enum(["draft", "published", "archived"]),
});

export type PublicFaqItem = {
  id: string;
  question: string;
  answer: string;
  category: string;
  displayOrder: number;
};

export function moveFaqOrder(ids: string[], id: string, direction: "up" | "down") {
  const index = ids.indexOf(id);
  const target = direction === "up" ? index - 1 : index + 1;
  if (index < 0 || target < 0 || target >= ids.length) return ids;
  const next = [...ids];
  const currentId = next[index]!;
  next[index] = next[target]!;
  next[target] = currentId;
  return next;
}
