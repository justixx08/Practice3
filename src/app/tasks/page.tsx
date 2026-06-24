"use client";

import { PageWrap, ContentCard } from "@/components/ui";
import SectionHeader from "@/components/sections/SectionHeader";
import { tasks } from "@/data/content";

export default function TasksPage() {
  return (
    <PageWrap>
      <SectionHeader
        label="Задачи"
        title="Что делаешь каждый день"
        description="7 задач, с которыми сталкиваешься как аналитик. Без воды."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {tasks.map((task, i) => (
          <ContentCard
            key={task.title}
            variant="numbered"
            number={i + 1}
            title={task.title}
            description={task.description}
          />
        ))}
      </div>
    </PageWrap>
  );
}
