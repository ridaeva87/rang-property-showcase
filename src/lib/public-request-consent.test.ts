import { describe, expect, it } from "vitest";
import { publicRequestSchema } from "./admin.functions";
import { buildPremiseSelectionRequest } from "@/components/rang/Sections";

const request = {
  idempotencyKey: "0199d7c0-2eb5-7fb8-8f65-5c3890ced001",
  source: "rent" as const,
  subject: "Подбор помещения",
  name: "Посетитель",
  phone: "+7 900 000-00-00",
};

describe("homepage public request consent", () => {
  it("preserves an explicitly accepted consent for the request handler", () => {
    expect(publicRequestSchema.parse({ ...request, personalDataConsent: true })).toMatchObject({
      personalDataConsent: true,
    });
  });

  it("rejects submission without explicit consent", () => {
    expect(() => publicRequestSchema.parse(request)).toThrow();
    expect(() => publicRequestSchema.parse({ ...request, personalDataConsent: false })).toThrow(
      "Подтвердите согласие на обработку персональных данных",
    );
  });
});

it("passes the rent form's fields and explicit consent to the existing public request schema", () => {
  const form = new FormData();
  form.set("name", request.name);
  form.set("phone", request.phone);
  form.set("premiseType", "Склад");
  form.set("area", "120");
  form.set("comment", "Нужна зона разгрузки");
  const payload = (consent: boolean) =>
    buildPremiseSelectionRequest(form, consent, request.idempotencyKey, "rent");

  expect(publicRequestSchema.parse(payload(true))).toEqual({
    ...request,
    subject: "Записаться на просмотр или уточнить условия",
    personalDataConsent: true,
    message: "Тип помещения: Склад\nЖелаемая площадь: 120 м²\nНужна зона разгрузки",
  });
  expect(publicRequestSchema.safeParse(payload(false)).success).toBe(false);
});
