"use client";

import { Card, Typography } from "antd";
import { PageWrap } from "@/components/ui";
import SectionHeader from "@/components/sections/SectionHeader";
import CopyButton from "@/components/ui/CopyButton";
import { dayTimeline } from "@/data/content";

const { Text } = Typography;

export default function DayPage() {
  const fullDayText = dayTimeline
    .map((item) => `${item.time} — ${item.activity}`)
    .join("\n");

  return (
    <PageWrap>
      <SectionHeader
        label="Один день"
        title="Как проходит день"
        description="С 9 до 17:30 — кофе, цифры, отчёты и один сложный разговор."
      />

      <div className="flex justify-end mb-4">
        <CopyButton text={fullDayText} label="Копировать день" />
      </div>

      <Card className="!rounded-2xl !shadow-sm overflow-hidden !p-0">
        {dayTimeline.map((item) => (
          <div
            key={item.time}
            className="grid grid-cols-[80px_1fr] sm:grid-cols-[100px_1fr] border-b border-gray-100 last:border-b-0"
          >
            <div className="bg-blue-light text-blue-primary font-bold text-sm flex items-center justify-center py-5">
              {item.time}
            </div>
            <div className="flex items-center px-5 py-5">
              <Text className="!text-sm sm:!text-base">{item.activity}</Text>
            </div>
          </div>
        ))}
      </Card>
    </PageWrap>
  );
}
