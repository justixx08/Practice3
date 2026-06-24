"use client";

import { Typography } from "antd";
import { quote } from "@/data/content";

const { Title, Text } = Typography;

export default function QuoteBlock() {
  return (
    <section className="py-16 sm:py-20 text-center">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-6xl text-blue-primary leading-none mb-2">&ldquo;</div>
        <Title level={3} className="!font-semibold !text-gray-900 max-w-xl mx-auto !mb-3">
          {quote.text}
        </Title>
        <Text className="text-sm text-gray-400">— {quote.author}</Text>
      </div>
    </section>
  );
}
