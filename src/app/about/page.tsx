"use client";

import { Typography } from "antd";
import { PageWrap, ContentCard } from "@/components/ui";
import SectionHeader from "@/components/sections/SectionHeader";
import { aboutText, directions } from "@/data/content";

const { Paragraph, Title } = Typography;

export default function AboutPage() {
  return (
    <PageWrap>
      <SectionHeader label="О профессии" title="Кто это и зачем нужен" />

      <ContentCard variant="accent" className="!mb-12">
        <Paragraph className="!text-base !leading-relaxed !text-gray-600 !mb-0">
          {aboutText}
        </Paragraph>
      </ContentCard>

      <Title level={3} className="!mb-6">Куда идти</Title>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        {directions.map((dir) => (
          <ContentCard key={dir.title} title={dir.title} description={dir.description} />
        ))}
      </div>
    </PageWrap>
  );
}
