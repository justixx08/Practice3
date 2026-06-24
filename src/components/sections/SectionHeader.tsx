"use client";

import { Typography } from "antd";

const { Title, Text } = Typography;

interface SectionHeaderProps {
  label: string;
  title: string;
  description?: string;
}

export default function SectionHeader({ label, title, description }: SectionHeaderProps) {
  return (
    <div className="mb-10">
      <Text className="text-xs font-bold uppercase tracking-widest text-blue-primary">{label}</Text>
      <Title level={2} className="!mt-2 !mb-3 !text-gray-900">
        {title}
      </Title>
      {description && (
        <Text className="text-base text-gray-600 block max-w-2xl">{description}</Text>
      )}
    </div>
  );
}
