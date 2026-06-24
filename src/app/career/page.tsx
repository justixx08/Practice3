"use client";

import { Typography } from "antd";
import { PageWrap } from "@/components/ui";
import SectionHeader from "@/components/sections/SectionHeader";
import { careerSteps } from "@/data/content";

const { Title, Text } = Typography;

export default function CareerPage() {
  return (
    <PageWrap>
      <SectionHeader
        label="Карьера"
        title="Как войти в профессию"
        description="Пять шагов от нуля до первых денег. Реальный план."
      />

      <div className="relative">
        <div className="absolute left-[19px] top-10 bottom-10 w-0.5 bg-gray-200 hidden sm:block" />

        {careerSteps.map((step, i) => (
          <div key={step.title} className="flex gap-4 sm:gap-5 py-5 relative">
            <div className="flex-shrink-0 w-10 h-10 bg-blue-primary text-white rounded-full flex items-center justify-center font-bold text-sm z-10">
              {i + 1}
            </div>
            <div className="pt-2">
              <Title level={5} className="!mb-1">{step.title}</Title>
              <Text className="text-sm text-gray-600 leading-relaxed">{step.description}</Text>
            </div>
          </div>
        ))}
      </div>
    </PageWrap>
  );
}
