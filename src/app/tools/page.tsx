"use client";

import { useState } from "react";
import { Tag } from "antd";
import { PageWrap, ContentCard } from "@/components/ui";
import SectionHeader from "@/components/sections/SectionHeader";
import { tools, toolCategories, type ToolCategory } from "@/data/tools";

const tagColors: Record<string, string> = {
  "Обязательно": "!bg-red-50 !text-red-700 !border-red-100",
  "Плюс": "!bg-blue-light !text-blue-primary !border-blue-light",
  "Для старта": "!bg-green-50 !text-green-700 !border-green-100",
};

export default function ToolsPage() {
  const [active, setActive] = useState<ToolCategory | null>(null);

  const filtered = active ? tools.filter((t) => t.category === active) : tools;

  return (
    <PageWrap>
      <SectionHeader
        label="Инструменты"
        title="С чем работаешь"
        description="Программы и сервисы, которые использует финансовый аналитик каждый день."
      />

      <div className="flex flex-wrap gap-2 mb-8">
        <Tag
          className={`!text-sm !py-1.5 !px-3 !rounded-lg cursor-pointer transition-colors ${
            active === null
              ? "!bg-blue-primary !text-white !border-blue-primary"
              : "!bg-gray-100 !text-gray-600 !border-gray-200 hover:!bg-gray-200"
          }`}
          onClick={() => setActive(null)}
        >
          Все
        </Tag>
        {toolCategories.map((cat) => (
          <Tag
            key={cat}
            className={`!text-sm !py-1.5 !px-3 !rounded-lg cursor-pointer transition-colors ${
              active === cat
                ? "!bg-blue-primary !text-white !border-blue-primary"
                : "!bg-gray-100 !text-gray-600 !border-gray-200 hover:!bg-gray-200"
            }`}
            onClick={() => setActive(cat)}
          >
            {cat}
          </Tag>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((tool) => (
          <ContentCard
            key={tool.name}
            title={tool.name}
            description={tool.description}
          >
            <div className="flex flex-wrap gap-2 mt-3">
              {tool.tags.map((tag) => (
                <Tag key={tag} className={`!text-xs !py-0.5 !px-2 !rounded-md ${tagColors[tag] ?? ""}`}>
                  {tag}
                </Tag>
              ))}
            </div>
          </ContentCard>
        ))}
      </div>
    </PageWrap>
  );
}
