"use client";

import { Card, Typography } from "antd";

const { Title, Text } = Typography;

const facts = [
  { emoji: "📊", title: "Зарплата", value: "от 80 000 ₽", detail: "В крупных городах. С опытом — от 150 000 ₽." },
  { emoji: "📈", title: "Потолок", value: "Финансовый директор", detail: "Путь от аналитика до CFO — 7-10 лет." },
  { emoji: "🎓", title: "Вход", value: "Финансы + данные", detail: "Бухучёт, Excel, SQL, моделирование." },
];

export default function FactCards() {
  return (
    <section className="py-16 sm:py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {facts.map((fact) => (
            <Card key={fact.title} className="!rounded-2xl !shadow-sm hover:!shadow-md transition-shadow">
              <div className="text-3xl mb-3">{fact.emoji}</div>
              <Text className="text-xs font-bold uppercase tracking-wider text-gray-400">{fact.title}</Text>
              <Title level={4} className="!mt-1 !mb-2">{fact.value}</Title>
              <Text className="text-sm text-gray-600">{fact.detail}</Text>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
