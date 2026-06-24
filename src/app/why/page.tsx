"use client";

import { PageWrap, ContentCard } from "@/components/ui";
import SectionHeader from "@/components/sections/SectionHeader";
import { importanceCards } from "@/data/content";

export default function WhyPage() {
  return (
    <PageWrap>
      <SectionHeader
        label="Зачем нужен"
        title="Что даёт компании"
        description="Без аналитика компания идёт наугад. С аналитиком — знает, куда шагает."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {importanceCards.map((card) => (
          <ContentCard
            key={card.title}
            icon={card.icon}
            title={card.title}
            description={card.description}
            className="text-center"
          />
        ))}
      </div>
    </PageWrap>
  );
}
