"use client";

import { Typography, Tag } from "antd";
import { PageWrap } from "@/components/ui";
import SectionHeader from "@/components/sections/SectionHeader";
import { hardSkills, softSkills } from "@/data/content";

const { Title } = Typography;

export default function SkillsPage() {
  return (
    <PageWrap>
      <SectionHeader
        label="Навыки"
        title="Что нужно уметь"
        description="Инструменты, без которых не обойтись. И как с ними работать."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100">
          <Title level={4} className="!mb-5">Инструменты</Title>
          <div className="flex flex-wrap gap-2">
            {hardSkills.map((skill) => (
              <Tag key={skill} className="!bg-blue-light !text-blue-primary !border-blue-light !text-sm !py-1.5 !px-3 !rounded-lg">
                {skill}
              </Tag>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100">
          <Title level={4} className="!mb-5">Качества</Title>
          <div className="flex flex-wrap gap-2">
            {softSkills.map((skill) => (
              <Tag key={skill} className="!bg-green-50 !text-green-700 !border-green-100 !text-sm !py-1.5 !px-3 !rounded-lg">
                {skill}
              </Tag>
            ))}
          </div>
        </div>
      </div>
    </PageWrap>
  );
}
