"use client";

import { Card, Typography } from "antd";
import type { ReactNode } from "react";

const { Title, Text } = Typography;

type CardVariant = "default" | "accent" | "numbered";

interface ContentCardProps {
  variant?: CardVariant;
  title?: string;
  description?: string;
  number?: number;
  icon?: ReactNode;
  children?: ReactNode;
  className?: string;
}

export default function ContentCard({
  variant = "default",
  title,
  description,
  number,
  icon,
  children,
  className = "",
}: ContentCardProps) {
  const base = "!rounded-2xl !shadow-sm hover:!shadow-md transition-shadow";

  if (variant === "accent") {
    return (
      <Card className={`${base} !border-l-4 !border-l-blue-primary ${className}`}>
        {title && <Title level={5} className="!mb-2">{title}</Title>}
        {description && <Text className="text-sm text-gray-600">{description}</Text>}
        {children}
      </Card>
    );
  }

  if (variant === "numbered") {
    return (
      <Card className={`${base} ${className}`}>
        <div className="flex gap-4 items-start">
          {number !== undefined && (
            <div className="flex-shrink-0 w-9 h-9 bg-blue-light text-blue-primary rounded-xl flex items-center justify-center font-bold text-sm">
              {number}
            </div>
          )}
          <div>
            {title && <Title level={5} className="!mb-1">{title}</Title>}
            {description && <Text className="text-sm text-gray-600">{description}</Text>}
            {children}
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card className={`${base} ${className}`}>
      {icon && (
        <div className="w-14 h-14 bg-blue-light rounded-2xl flex items-center justify-center text-2xl mx-auto mb-4">
          {icon}
        </div>
      )}
      {title && <Title level={5} className="!mb-2">{title}</Title>}
      {description && <Text className="text-sm text-gray-600 leading-relaxed">{description}</Text>}
      {children}
    </Card>
  );
}
