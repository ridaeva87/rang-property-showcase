import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import computerRepair from "@/assets/residents/computer-repair.png";
import interior from "@/assets/residents/interior.png";
import valves from "@/assets/residents/valves.png";
import security from "@/assets/residents/security.png";
import filtration from "@/assets/residents/filtration.png";
import headlights from "@/assets/residents/headlights.png";

const RESIDENTS = [
  {
    title: "Ремонт компьютеров и периферийного компьютерного оборудования",
    image: computerRepair,
    alt: "Специалист за ремонтом компьютера",
    description: [
      "Заправка и восстановление картриджей;",
      "Диагностика, профилактика и ремонт печатающих, копировальных, многофункциональных аппаратов;",
      "Поставка расходных материалов для оргтехники;",
      "Поставка принтеров, копиров, факсов, компьютерной техники;",
      "Установка видеонаблюдения;",
      "Автоматизация бизнес-процессов.",
    ],
  },
  {
    title: "Услуги центра интерьерных решений",
    image: interior,
    alt: "Руки с образцами цветов для интерьера",
    description: "Аренда профоборудования для ремонта, интерьерные краски, услуги дизайнерского ремонта",
  },
  {
    title: "Завод трубопроводной арматуры",
    image: valves,
    alt: "Руки на маховике трубопроводной арматуры",
    description: "Предприятие с производством непрерывного цикла, осуществляющее производство и поставку запорной арматуры под собственной торговой маркой",
  },
  {
    title: "Лидер российского рынка систем безопасности",
    image: security,
    alt: "Рука и символ защиты на фоне серверов",
    description: "Компания, создающая инженерные решения в сфере безопасности, надёжность которых подтверждена годами практики и сотнями реализованных проектов. Охватывают проектирование комплексных систем: видеонаблюдения, СКУД, автоматической пожарной сигнализации, газового и порошкового пожаротушения, оповещения, инженерной защиты периметра, а также их интеграцию с IT-инфраструктурой и системами диспетчеризации. Углублённая проектная практика позволила команде создать собственный бренд",
  },
  {
    title: "Многолетний лидер российского рынка фильтрации",
    image: filtration,
    alt: "Мастер держит фильтр в руках",
    description: "Лауреат национальной премии Бренд Года в России 2025, поставщики высококачественных иностранных брендов, создатели собственной торговой марки фильтров, в основе которой лежит сочетание итальянской технологии и мощного российского производства",
  },
  {
    title: "Профессиональный центр установки автосвета",
    image: headlights,
    alt: "Руки мастера над автомобильной фарой",
    description: "Один из крупнейших центров в Республике Татарстан. Занимаются продажей и установкой светодиодных bi led линз и ремонтом фар",
  },
] satisfies {
  title: string;
  image: string;
  alt: string;
  description: string | string[];
}[];

export function ResidentCards() {
  const [expanded, setExpanded] = useState<number | null>(null);

  return (
    <Carousel opts={{ align: "start", loop: true }} aria-label="Карточки резидентов" className="mt-6">
      <div className="mb-4 flex justify-end gap-2">
        <CarouselPrevious type="button" aria-label="Предыдущая карточка" className="static size-11 translate-y-0 rounded-none" />
        <CarouselNext type="button" aria-label="Следующая карточка" className="static size-11 translate-y-0 rounded-none" />
      </div>
      <CarouselContent className="[touch-action:pan-y_pinch-zoom]">
        {RESIDENTS.map(({ title, image, alt, description }, index) => {
          const isExpanded = expanded === index;

          return (
            <CarouselItem key={title} className="basis-[84%] sm:basis-1/2 lg:basis-1/3">
              <article className="relative isolate aspect-[4/5] min-h-72 overflow-hidden border border-border bg-graphite text-white">
                <img src={image} alt={alt} loading="lazy" decoding="async" className="absolute inset-0 size-full object-contain object-top" />
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-transparent transition-colors motion-reduce:transition-none ${isExpanded ? "bg-black/65" : ""}`}
                />
                <div className="absolute inset-x-0 bottom-0 flex max-h-full flex-col gap-3 p-4 sm:p-5">
                  <button
                    id={`resident-card-${index}`}
                    type="button"
                    aria-expanded={isExpanded}
                    aria-controls={`resident-description-${index}`}
                    onClick={() => setExpanded(isExpanded ? null : index)}
                    className="flex w-full shrink-0 items-center justify-between gap-3 text-left text-base font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:text-lg"
                  >
                    {title}
                    <span aria-hidden="true" className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white text-primary">
                      {isExpanded ? <Minus className="size-5" /> : <Plus className="size-5" />}
                    </span>
                  </button>
                  <div
                    id={`resident-description-${index}`}
                    role="region"
                    aria-labelledby={`resident-card-${index}`}
                    hidden={!isExpanded}
                    tabIndex={isExpanded ? 0 : undefined}
                    className="min-h-0 overflow-y-auto pr-1 text-sm leading-relaxed text-white/95 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white"
                  >
                    {typeof description === "string" ? (
                      <p>{description}</p>
                    ) : (
                      <ul className="list-disc space-y-1 pl-5">
                        {description.map((item) => <li key={item}>{item}</li>)}
                      </ul>
                    )}
                  </div>
                </div>
              </article>
            </CarouselItem>
          );
        })}
      </CarouselContent>
    </Carousel>
  );
}
