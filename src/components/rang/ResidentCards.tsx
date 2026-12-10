import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import computerRepair from "@/assets/residents/computer-repair.jpg";
import interior from "@/assets/residents/interior.jpg";
import valves from "@/assets/residents/valves.jpg";
import security from "@/assets/residents/security.jpg";
import filtration from "@/assets/residents/filtration.jpg";
import headlights from "@/assets/residents/headlights.jpg";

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
    credit: ["Computer repair in progress.jpg", "Vintechcomputerservices", "CC BY-SA 4.0", "licenses/by-sa/4.0"],
  },
  {
    title: "Услуги центра интерьерных решений",
    image: interior,
    alt: "Краска, кисти и валик для интерьерных работ",
    description: "Аренда профоборудования для ремонта, интерьерные краски, услуги дизайнерского ремонта",
    credit: ["Indoor painting supplies (30185142347).jpg", "David Mulder", "CC BY-SA 2.0", "licenses/by-sa/2.0"],
  },
  {
    title: "Завод трубопроводной арматуры",
    image: valves,
    alt: "Трубопроводная арматура на промышленном оборудовании",
    description: "Предприятие с производством непрерывного цикла, осуществляющее производство и поставку запорной арматуры под собственной торговой маркой",
    credit: ["Close view of pipes and valves on a machine in an industrial setting.jpg", "Shixart1985", "CC BY 2.0", "licenses/by/2.0"],
  },
  {
    title: "Лидер российского рынка систем безопасности",
    image: security,
    alt: "Камеры видеонаблюдения на здании",
    description: "Компания, создающая инженерные решения в сфере безопасности, надёжность которых подтверждена годами практики и сотнями реализованных проектов. Охватывают проектирование комплексных систем: видеонаблюдения, СКУД, автоматической пожарной сигнализации, газового и порошкового пожаротушения, оповещения, инженерной защиты периметра, а также их интеграцию с IT-инфраструктурой и системами диспетчеризации. Углублённая проектная практика позволила команде создать собственный бренд",
    credit: ["Closed-circuit television (CCTV) cameras.jpg", "Fourhazzy", "CC0 1.0", "publicdomain/zero/1.0"],
  },
  {
    title: "Многолетний лидер российского рынка фильтрации",
    image: filtration,
    alt: "Складчатый и угольный воздушные фильтры",
    description: "Лауреат национальной премии Бренд Года в России 2025, поставщики высококачественных иностранных брендов, создатели собственной торговой марки фильтров, в основе которой лежит сочетание итальянской технологии и мощного российского производства",
    credit: ["Rectangular air purifier HEPA filter & activated carbon filter.jpg", "Home Air Quality Guides", "CC BY-SA 2.0", "licenses/by-sa/2.0", "https://homeairguides.com/"],
  },
  {
    title: "Профессиональный центр установки автосвета",
    image: headlights,
    alt: "Светодиодные модули автомобильной фары",
    description: "Один из крупнейших центров в Республике Татарстан. Занимаются продажей и установкой светодиодных bi led линз и ремонтом фар",
    credit: ["LED Headlamp inside.jpg", "Cschirp", "CC BY-SA 3.0", "licenses/by-sa/3.0"],
  },
] satisfies {
  title: string;
  image: string;
  alt: string;
  description: string | string[];
  credit: [file: string, author: string, license: string, licensePath: string, authorUrl?: string];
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
                <img src={image} alt={alt} loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover" />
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
      <details className="mt-4 text-xs text-muted-foreground">
        <summary className="w-fit cursor-pointer">Источники иллюстративных фотографий</summary>
        <ul className="mt-2 space-y-1">
          {RESIDENTS.map(({ title, credit: [file, author, license, licensePath, authorUrl] }) => (
            <li key={file}>
              {title}: {authorUrl ? <a className="underline" href={authorUrl}>{author}</a> : author}
              {" · "}
              <a className="underline" href={`https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replaceAll(" ", "_"))}`}>оригинал</a>
              {" · "}
              <a className="underline" href={`https://creativecommons.org/${licensePath}/`}>{license}</a>
              {" · уменьшено, в карточке кадрировано"}
            </li>
          ))}
        </ul>
      </details>
    </Carousel>
  );
}
