import { toast } from "sonner";
import { useRef, useState, type FormEvent } from "react";
import {
  ArrowRight,
  Play,
  Wrench,
  Zap,
  Droplets,
  Gauge,
  Cog,
  Truck,
  Plus,
  Clock,
  CalendarRange,
  Building2,
  Warehouse,
  Layers,
  SquareStack,
  MapPin,
  Phone,
  Mail,
  Bot,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import {
  ADDITIONAL_SERVICES,
  INITIAL_PROPERTY_FILTERS,
  PREMISE_TYPES,
  type Property,
  type PropertyFilters,
  type PropertyObject,
} from "@/data/rang";
import type { PublicFaqItem } from "@/lib/faq";
import { filterProperties, hasActivePropertyFilters } from "@/lib/properties";
import { propertyCatalogUrl } from "@/lib/property-search";
import { PropertyCard } from "@/components/rang/PropertyCard";
import { ResponsiveImage } from "@/components/rang/ResponsiveImage";
import { PersonalDataConsentField } from "@/components/rang/PersonalDataConsentField";
import { sendPublicRequest } from "@/lib/admin.functions";
import { clearRequestIdempotencyKey, getOrCreateRequestIdempotencyKey } from "@/lib/request-idempotency";
import aboutImage from "@/assets/object-ak153.jpg";
import videoBaseDirections from "@/assets/video-base-directions.jpg";
import videoWarehouse from "@/assets/type-warehouse.jpg";
import videoTerritory from "@/assets/object-tolbuhina19.jpg";
import videoCombined from "@/assets/type-combined.jpg";

const demo = (message: string) => () => toast(message);

export function SectionHead({
  eyebrow,
  title,
  subtitle,
  tone = "light",
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  tone?: "light" | "dark";
}) {
  return (
    <div className="max-w-2xl">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2
        className={`mt-3 text-3xl font-semibold sm:text-4xl ${
          tone === "dark" ? "text-primary-foreground" : "text-foreground"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-base ${
            tone === "dark" ? "text-primary-foreground/75" : "text-muted-foreground"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

/* 5. Свободные помещения */
export function FreePremises({
  filters,
  onReset,
  properties,
}: {
  filters: PropertyFilters;
  onReset: () => void;
  properties: Property[];
}) {
  const premises = filterProperties(
    properties.filter((property) => property.status === "Свободно"),
    filters,
  );
  const isFiltered = hasActivePropertyFilters(filters);

  return (
    <section id="free" className="container-rang py-20 lg:py-28">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHead
          title="Свободные помещения"
          subtitle="Доступные для аренды"
        />
        <a
          href="/properties"
          className="group inline-flex items-center gap-2 text-sm font-semibold text-primary"
        >
          Смотреть все помещения
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
        </a>
      </div>

      {isFiltered && (
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border border-border bg-card px-5 py-4">
          <p className="text-sm text-muted-foreground">
            Найдено помещений:{" "}
            <span className="font-semibold text-foreground">{premises.length}</span>
          </p>
          <button onClick={onReset} className="text-sm font-semibold text-primary">
            Сбросить параметры
          </button>
        </div>
      )}

      <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {premises.map((property) => (
          <PropertyCard key={property.id} property={property} />
        ))}
      </div>
      {premises.length === 0 && (
        <div className="mt-12 border border-border bg-card p-8 text-center sm:p-12">
          <h3 className="text-xl font-semibold">Подходящих помещений пока нет</h3>
          <p className="mt-3 text-sm text-muted-foreground">
            Измените параметры подбора или посмотрите все доступные варианты.
          </p>
          <button
            onClick={onReset}
            className="mt-6 bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground"
          >
            Показать все помещения
          </button>
        </div>
      )}
    </section>
  );
}

/* 6. Скоро освободятся */
export function ComingSoon({ properties }: { properties: Property[] }) {
  const comingSoon = properties.filter((property) => property.status === "Скоро освободится");

  return (
    <section className="bg-graphite py-20 lg:py-28">
      <div className="container-rang">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead
            title="Скоро освободятся"
            subtitle="Успейте забронировать: освобождение в ближайшее время"
            tone="dark"
          />
          <a
            href={propertyCatalogUrl({
              ...INITIAL_PROPERTY_FILTERS,
              status: "Скоро освободится",
            })}
            className="group inline-flex items-center gap-2 text-sm font-semibold text-primary-foreground"
          >
            Смотреть все помещения
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {comingSoon.map((property) => (
            <PropertyCard key={property.id} property={property} dark />
          ))}
        </div>
      </div>
    </section>
  );
}

/* 7. Типы помещений */
export function PremiseTypes({ properties }: { properties: Property[] }) {
  return (
    <section className="container-rang py-20 lg:py-28">
      <SectionHead title="Подберите помещение в аренду с учётом задач вашего бизнеса" />
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {PREMISE_TYPES.map((t) => (
          <a
            key={t.title}
            href={`/properties?type=${encodeURIComponent(t.type)}`}
            className="media-zoom group relative isolate aspect-[3/4] overflow-hidden text-left"
          >
            <img
              src={t.image}
              alt={t.title}
              loading="lazy"
              className="absolute inset-0 -z-20 size-full object-cover"
            />
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-graphite/90 via-graphite/35 to-graphite/5 transition-opacity duration-500 group-hover:from-primary/95 group-hover:via-primary/45" />
            <div className="relative flex size-full flex-col justify-end p-6">
              <h3 className="text-2xl font-semibold text-primary-foreground">{t.title}</h3>
              <p className="mt-2 text-sm text-primary-foreground/75">{t.text}</p>
              <p className="mt-2 text-xs text-primary-foreground/60">
                В каталоге: {properties.filter((property) => property.type === t.type).length}
              </p>
              <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary-foreground opacity-0 transition-all duration-500 group-hover:opacity-100">
                Смотреть <ArrowRight className="size-4" />
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

/* 8. Наши объекты */
export function Objects({ objects }: { objects: PropertyObject[] }) {
  return (
    <section className="bg-surface py-20 lg:py-28">
      <div className="container-rang">
        <SectionHead eyebrow="География" title="Наши объекты" />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {objects.map((o) => (
            <article
              key={o.name}
              className="card-lift media-zoom flex flex-col bg-background shadow-card"
            >
              {o.photos[0] && (
                <div className="aspect-[16/9] overflow-hidden">
                  <ResponsiveImage
                    photo={o.photos[0]}
                    sizes="(max-width: 767px) 100vw, 50vw"
                    className="size-full object-cover"
                  />
                </div>
              )}
              <div className="flex flex-1 flex-col p-6 lg:p-8">
                <h3 className="text-2xl font-semibold">{o.name}</h3>
                <p className="mt-2 flex items-start gap-2 text-sm text-muted-foreground">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-accent" />
                  {o.address}
                </p>
                {o.description && (
                  <p className="mt-4 text-sm text-foreground/75">{o.description}</p>
                )}
                <a
                  href={`/objects/${o.slug}`}
                  className="mt-6 w-fit border border-border px-5 py-3 text-sm font-semibold transition-colors hover:border-primary hover:text-primary"
                >
                  Подробнее об объекте
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 9. Аренда */
const RENT_OPTIONS = [
  {
    icon: CalendarRange,
    title: "Долгосрочная аренда",
    text: "Стабильные условия для развития вашего бизнеса",
  },
  { icon: Clock, title: "Краткосрочная аренда", text: "Аренда помещений от одних суток" },
  { icon: Building2, title: "Прозрачность", text: "Ясная структура платежей" },
  {
    icon: Warehouse,
    title: "Юридическая чистота объекта",
    text: "Объект в собственности, без обременений",
  },
  {
    icon: Layers,
    title: "Комплексный сервис",
    text: "Закрываем потребности арендатора: от документов и доступа до бытовых и технических вопросов.",
  },
  {
    icon: SquareStack,
    title: "Аренда части помещения",
    text: "Площадь под фактическую потребность",
  },
];

export function RentSection() {
  return (
    <section id="rent" className="bg-primary py-20 lg:py-28">
      <div className="container-rang">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <SectionHead
              eyebrow="Аренда"
              title="Аренда для бизнеса"
              subtitle="Коммерческие помещения под ваши задачи: гибкие форматы аренды"
              tone="dark"
            />
            <a
              href="/rent"
              className="mt-8 inline-flex bg-accent px-6 py-3.5 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90"
            >
              Условия и подбор
            </a>
          </div>
          <div className="grid gap-px bg-primary-foreground/12 sm:grid-cols-2">
            {RENT_OPTIONS.map((o) => (
              <div
                key={o.title}
                className="bg-primary p-6"
              >
                <o.icon className="size-6 text-accent" />
                <h3 className="mt-4 text-lg font-semibold text-primary-foreground">{o.title}</h3>
                <p className="mt-2 text-sm text-primary-foreground/65">{o.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* Продажа */
export function SaleSection() {
  return (
    <section id="sale" className="container-rang py-20 lg:py-24">
      <div className="flex flex-col gap-8 border border-border bg-card p-8 lg:flex-row lg:items-center lg:justify-between lg:p-12">
        <div className="max-w-2xl">
          <p className="eyebrow">Продажа</p>
          <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
            Продажа коммерческой недвижимости
          </h2>
          <p className="mt-4 text-muted-foreground">
            Отдельные помещения и объекты коммерческого назначения. Условия и доступные варианты
            уточняются у сотрудника компании.
          </p>
        </div>
        <a
          href="/sale"
          className="w-fit bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-accent"
        >
          Раздел продажи
        </a>
      </div>
    </section>
  );
}

/* 10. Дополнительные услуги */
const SERVICE_ICONS = [Wrench, Cog, Zap, Droplets, Plus, Gauge, Truck, Plus];

export function Services() {
  return (
    <section id="services" className="bg-surface py-20 lg:py-28">
      <div className="container-rang">
        <SectionHead
          eyebrow="Услуги"
          title="Всё необходимое для вашего помещения"
          subtitle="Помимо помещений компания помогает арендаторам с техническими работами и подготовкой площади под задачи бизнеса."
        />
        <div className="mt-12 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {ADDITIONAL_SERVICES.map((service, index) => {
            const Icon = SERVICE_ICONS[index] ?? Plus;
            return (
              <div
                key={service.id}
                className="group bg-surface p-7 transition-colors hover:bg-background"
              >
                <Icon className="size-6 text-accent transition-transform duration-500 group-hover:-translate-y-1" />
                <h3 className="mt-5 text-base font-semibold">{service.title}</h3>
              </div>
            );
          })}
          <div className="flex items-center bg-primary p-7">
            <a
              href="/services"
              className="text-left text-base font-semibold text-primary-foreground"
            >
              Подробнее об услугах
              <ArrowRight className="mt-3 size-5 text-accent" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* 11. Видеообзоры */
const VIDEOS: { title: string; image: string; src?: string }[] = [
  { title: "Как добраться до базы", image: videoBaseDirections, src: "/media/kak-dobratsya-do-bazy.mp4" },
  { title: "Видеообзор склада 193,7 м²", image: videoWarehouse },
  { title: "Обзор территории АК 153А", image: videoTerritory },
  { title: "Офисно-складское помещение", image: videoCombined },
];

export function Videos() {
  return (
    <section className="container-rang py-20 lg:py-28">
      <SectionHead
        eyebrow="Видео"
        title="Посмотрите помещение до визита"
        subtitle="Видеообзоры помогут предварительно оценить помещение и территорию"
      />
      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {VIDEOS.map((v) => {
          const card = (
            <button
              key={v.title}
              type="button"
              onClick={v.src ? undefined : demo("Демо-режим: видеообзоры будут подключены в рабочей версии")}
              className="media-zoom group relative isolate aspect-[16/10] overflow-hidden text-left"
            >
              <img
                src={v.image}
                alt={v.title}
                loading="lazy"
                className="absolute inset-0 -z-20 size-full object-cover"
              />
              <div className="absolute inset-0 -z-10 bg-graphite/45 transition-colors duration-500 group-hover:bg-primary/55" />
              <span className="absolute top-1/2 left-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-primary-foreground/50 bg-primary-foreground/15 backdrop-blur-sm transition-transform duration-500 group-hover:scale-110">
                <Play className="size-6 text-primary-foreground" />
              </span>
              <span className="absolute inset-x-0 bottom-0 p-6 text-base font-semibold text-primary-foreground">
                {v.title}
              </span>
            </button>
          );
          return v.src ? (
            <Dialog key={v.title}>
              <DialogTrigger asChild>{card}</DialogTrigger>
              <DialogContent className="w-11/12 max-w-4xl" aria-describedby={undefined}>
                <DialogTitle className="pr-8">{v.title}</DialogTitle>
                <video
                  controls
                  autoPlay
                  playsInline
                  preload="metadata"
                  poster={v.image}
                  aria-label={v.title}
                  className="aspect-video max-h-[70dvh] w-full bg-graphite"
                >
                  <source src={v.src} type="video/mp4" />
                </video>
              </DialogContent>
            </Dialog>
          ) : card;
        })}
      </div>
    </section>
  );
}

/* 12. Бизнесы арендаторов */
const TENANTS = [
  {
    name: "Автосервис",
    category: "Услуги для автомобилей",
    text: "Ремонт и обслуживание автомобилей на территории объекта.",
  },
  {
    name: "Мебельное производство",
    category: "Производство",
    text: "Изготовление мебели на заказ в собственном цехе.",
  },
  {
    name: "Логистическая компания",
    category: "Логистика",
    text: "Складская обработка и доставка грузов.",
  },
  {
    name: "Оптовая компания",
    category: "Оптовая торговля",
    text: "Складские остатки и отгрузка партий товара.",
  },
];

export function Tenants() {
  return (
    <section id="tenants" className="bg-surface py-20 lg:py-28">
      <div className="container-rang">
        <SectionHead
          eyebrow="Арендаторам"
          title="Бизнесы наших арендаторов"
          subtitle="Компании, которые работают на наших площадках"
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {TENANTS.map((t) => (
            <article
              key={t.name}
              className="card-lift flex flex-col border border-border bg-background p-6"
            >
              <div className="flex size-14 items-center justify-center border border-border bg-surface font-display text-lg font-bold text-primary">
                {t.name.slice(0, 2).toUpperCase()}
              </div>
              <p className="mt-5 text-[0.7rem] font-semibold tracking-[0.12em] text-accent uppercase">
                {t.category}
              </p>
              <h3 className="mt-2 text-lg font-semibold">{t.name}</h3>
              <p className="mt-2 flex-1 text-sm text-muted-foreground">{t.text}</p>
              <button
                onClick={demo("Демо-режим: страница арендатора появится в рабочей версии")}
                className="mt-5 w-fit text-sm font-semibold text-primary"
              >
                Подробнее →
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 13. О компании */
export function About() {
  return (
    <section id="about" className="container-rang py-20 lg:py-28">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="media-zoom aspect-[4/3] overflow-hidden">
          <img
            src={aboutImage}
            alt="Территория коммерческого объекта компании «Ранг»"
            loading="lazy"
            className="size-full object-cover"
          />
        </div>
        <div>
          <SectionHead eyebrow="О компании" title="Работаем с бизнесом с 1993 года" />
          <p className="mt-6 text-muted-foreground">
            РАНГ много лет работает с коммерческой недвижимостью и предоставляет помещения для
            разных направлений бизнеса: офисы, склады и комбинированные помещения. Мы знаем свои
            объекты и помогаем подобрать площадь под реальные задачи арендатора.
          </p>
          <div className="mt-10 grid gap-px bg-border sm:grid-cols-2">
            <div className="bg-background py-6 pr-6">
              <p className="font-display text-4xl font-bold text-primary">1993</p>
              <p className="mt-2 text-sm text-muted-foreground">год начала работы компании</p>
            </div>
            <div className="bg-background p-6">
              <p className="font-display text-4xl font-bold text-primary">Более 60 объектов</p>
              <p className="mt-2 text-sm text-muted-foreground">
                коммерческой недвижимости в Казани
              </p>
            </div>
          </div>
          <a
            href="/about"
            className="mt-10 border border-border px-6 py-3.5 text-sm font-semibold transition-colors hover:border-primary hover:text-primary"
          >
            История компании
          </a>
        </div>
      </div>
    </section>
  );
}

/* 14. Как арендовать */
const STEPS = [
  { n: "01", title: "Выберите помещение" },
  { n: "02", title: "Запишитесь на просмотр" },
  { n: "03", title: "Обсудите условия" },
  { n: "04", title: "Заключите договор" },
];

export function HowTo() {
  return (
    <section className="bg-surface py-20 lg:py-28">
      <div className="container-rang">
        <SectionHead title="Как арендовать помещение: простой путь от заявки до ключей" />
        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s) => (
            <div key={s.n} className="border-t border-border pt-6">
              <p className="font-display text-3xl font-bold text-accent">{s.n}</p>
              <h3 className="mt-4 text-lg font-semibold">{s.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 15. FAQ */
export function Faq({ items, onAskAi }: { items: PublicFaqItem[]; onAskAi: () => void }) {
  const categories = Array.from(new Set(items.map((item) => item.category)));
  return (
    <section className="container-rang py-20 lg:py-28">
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <SectionHead title="Часто задаваемые вопросы" />
          <div className="mt-8 border border-border bg-card p-6">
            <p className="text-sm font-semibold">Не нашли ответ?</p>
            <button
              onClick={onAskAi}
              className="mt-4 inline-flex items-center gap-2 bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-accent"
            >
              <Bot className="size-4" />
              Помощник РАНГ
            </button>
          </div>
        </div>
        <div className="space-y-8">
          {categories.map((category) => (
            <div key={category}>
              <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-muted-foreground">{category}</h3>
              <Accordion type="single" collapsible className="w-full">
                {items.filter((item) => item.category === category).map((item) => (
                  <AccordionItem key={item.id} value={item.id} className="border-b border-border">
                    <AccordionTrigger className="py-5 text-left text-base font-semibold hover:no-underline">
                      {item.question}
                    </AccordionTrigger>
                    <AccordionContent className="pb-5 text-sm text-muted-foreground">
                      {item.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* Переход к существующему AI-помощнику */
export function AiTransition({ onOpen }: { onOpen: () => void }) {
  return (
    <section id="ai-assistant" className="bg-navy py-16 lg:py-20">
      <div className="container-rang flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <p className="eyebrow">Помощник Ранг</p>
          <h2 className="mt-3 text-3xl font-semibold text-primary-foreground sm:text-4xl">
            Поможем сориентироваться в помещениях
          </h2>
          <p className="mt-4 text-sm text-primary-foreground/70 sm:text-base">
            Помощник использует актуальный каталог и подтверждённые данные РАНГ о помещениях и услугах.
          </p>
        </div>
        <button
          onClick={onOpen}
          className="inline-flex w-fit items-center gap-2 bg-accent px-6 py-3.5 text-sm font-semibold text-accent-foreground"
        >
          <Bot className="size-4" />
          Открыть помощника
        </button>
      </div>
    </section>
  );
}

/* 17. CTA */
export function CtaForm() {
  const [sending, setSending] = useState(false);
  const [personalDataConsent, setPersonalDataConsent] = useState(false);
  const sendingRef = useRef(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sendingRef.current) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const scope = "public:homepage:premise-selection";
    const idempotencyKey = getOrCreateRequestIdempotencyKey(scope);
    sendingRef.current = true;
    setSending(true);
    try {
      const premiseType = String(data.get("premiseType") || "");
      const area = String(data.get("area") || "").trim();
      const comment = String(data.get("comment") || "").trim();
      await sendPublicRequest({ data: {
        idempotencyKey,
        source: "rent",
        subject: "Подбор помещения",
        name: String(data.get("name") || ""),
        phone: String(data.get("phone") || ""),
        personalDataConsent,
        message: [`Тип помещения: ${premiseType}`, area ? `Желаемая площадь: ${area} м²` : "", comment].filter(Boolean).join("\n"),
      } });
      clearRequestIdempotencyKey(scope, idempotencyKey);
      form.reset();
      setPersonalDataConsent(false);
      toast.success("Заявка отправлена");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Не удалось отправить заявку");
    } finally {
      sendingRef.current = false;
      setSending(false);
    }
  }
  return (
    <section id="cta" className="bg-primary py-20 lg:py-28">
      <div className="container-rang grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <SectionHead
          eyebrow="Заявка"
          title="Не нашли подходящее помещение?"
          subtitle="Укажите необходимые параметры — сотрудник РАНГ свяжется с вами."
          tone="dark"
        />
        <form
          onSubmit={submit}
          className="bg-card p-6 shadow-card sm:p-8"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <Input name="name" label="Имя" placeholder="Как к вам обращаться" required />
            <Input name="phone" label="Телефон" placeholder="+7 ___ ___ __ __" required />
            <label className="block">
              <Lbl>Тип помещения</Lbl>
              <select name="premiseType" className="h-12 w-full border border-input bg-background px-3 text-sm outline-none focus:border-accent">
                <option>Офис</option>
                <option>Склад</option>
                <option>Офис + склад</option>
                <option>Другое</option>
              </select>
            </label>
            <Input name="area" label="Желаемая площадь, м²" placeholder="Например, 120" />
            <label className="block sm:col-span-2">
              <Lbl>Комментарий</Lbl>
              <textarea
                name="comment"
                rows={4}
                placeholder="Задачи, сроки, пожелания"
                className="w-full border border-input bg-background p-3 text-sm outline-none focus:border-accent"
              />
            </label>
            <div
              className="sm:col-span-2"
              onChange={(event) => setPersonalDataConsent((event.target as HTMLInputElement).checked)}
            >
              <PersonalDataConsentField />
            </div>
            <button
              type="submit"
              disabled={sending}
              className="h-12 bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-accent disabled:opacity-60 sm:col-span-2"
            >
              {sending ? "Отправляем…" : "Отправить заявку"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

function Lbl({ children }: { children: React.ReactNode }) {
  return (
    <span className="mb-2 block text-xs font-semibold tracking-[0.1em] text-muted-foreground uppercase">
      {children}
    </span>
  );
}

function Input({ name, label, placeholder, required = false }: { name: string; label: string; placeholder: string; required?: boolean }) {
  return (
    <label className="block">
      <Lbl>{label}</Lbl>
      <input
        name={name}
        required={required}
        placeholder={placeholder}
        className="h-12 w-full border border-input bg-background px-3 text-sm outline-none focus:border-accent"
      />
    </label>
  );
}

/* 18. Контакты */
export function Contacts({ objects }: { objects: PropertyObject[] }) {
  return (
    <section id="contacts" className="container-rang py-20 lg:py-28">
      <SectionHead eyebrow="Контакты" title="Контакты" />
      <div className="mt-12 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="relative flex min-h-72 items-center justify-center border border-border bg-surface">
          <div
            className="absolute inset-0 opacity-60"
            style={{
              backgroundImage:
                "linear-gradient(var(--color-border) 1px, transparent 1px), linear-gradient(90deg, var(--color-border) 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />
          <p className="relative text-sm font-semibold tracking-[0.14em] text-muted-foreground uppercase">
            Карта — заглушка
          </p>
        </div>
        <div className="grid gap-px bg-border">
          <div className="bg-background p-6">
            <p className="eyebrow">Объекты компании</p>
            <ul className="mt-3 space-y-2 text-sm">
              {objects.map((o) => (
                <li key={o.name} className="flex items-start gap-2">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-accent" />
                  <span>
                    {o.name} — <span className="text-muted-foreground">{o.address}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-background p-6">
            <p className="eyebrow">Связь</p>
            <p className="mt-3 flex items-center gap-2 text-base font-semibold">
              <Phone className="size-4 text-accent" /> +7 (000) 000-00-00
            </p>
            <p className="mt-2 flex items-center gap-2 text-base font-semibold">
              <Mail className="size-4 text-accent" /> info@example.ru
            </p>
            <p className="mt-3 text-xs text-muted-foreground">
              Контактные данные — заглушки, будут заменены реальными.
            </p>
          </div>
          <div className="bg-background p-6">
            <p className="eyebrow">Режим работы</p>
            <p className="mt-3 text-sm">Пн–Пт: 09:00–18:00</p>
            <p className="text-sm text-muted-foreground">Сб–Вс: по договорённости</p>
          </div>
        </div>
      </div>
    </section>
  );
}
