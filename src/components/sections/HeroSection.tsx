"use client";

import Link from "next/link";
import { Button, Typography } from "antd";
import { ArrowRightOutlined } from "@ant-design/icons";
import { professionName, heroDescription } from "@/data/content";

const { Title, Paragraph } = Typography;

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-primary to-blue-dark text-white py-20 sm:py-28">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_70%,rgba(255,255,255,0.08)_0%,transparent_50%)]" />
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 text-center">
        <div className="inline-block bg-white/15 backdrop-blur-sm px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider mb-8 border border-white/20">
          Профессия, которая решает
        </div>
        <Title level={1} className="!text-white !text-4xl sm:!text-5xl md:!text-6xl !font-extrabold !-tracking-wider !mb-4">
          {professionName}
        </Title>
        <Paragraph className="!text-white/90 !text-lg sm:!text-xl max-w-xl mx-auto !mb-8">
          {heroDescription}
        </Paragraph>
        <Link href="/about">
          <Button type="primary" size="large" icon={<ArrowRightOutlined />} className="!bg-white !text-blue-primary !border-white hover:!bg-gray-100">
            Как это работает
          </Button>
        </Link>
      </div>
    </section>
  );
}
