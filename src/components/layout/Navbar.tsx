"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Drawer, Button } from "antd";
import { MenuOutlined } from "@ant-design/icons";
import type { MenuProps } from "antd";
import { professionName } from "@/data/content";

const navItems: MenuProps["items"] = [
  { key: "/about", label: <Link href="/about">О профессии</Link> },
  { key: "/tasks", label: <Link href="/tasks">Задачи</Link> },
  { key: "/skills", label: <Link href="/skills">Навыки</Link> },
  { key: "/tools", label: <Link href="/tools">Инструменты</Link> },
  { key: "/career", label: <Link href="/career">Карьера</Link> },
  { key: "/day", label: <Link href="/day">Один день</Link> },
  { key: "/why", label: <Link href="/why">Почему важно</Link> },
  { key: "/quiz", label: <Link href="/quiz">Тест</Link> },
];

export default function Navbar() {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const selectedKey = navItems?.find(
    (item) => item && "key" in item && pathname.startsWith(item.key as string)
  );

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link href="/" className="text-lg font-bold text-blue-primary no-underline">
          {professionName}
        </Link>

        {/* Desktop */}
        <Menu
          mode="horizontal"
          selectedKeys={[selectedKey && "key" in selectedKey ? (selectedKey.key as string) : "/"]}
          items={navItems}
          className="!hidden md:!flex !border-0 !bg-transparent flex-1 justify-end"
        />

        {/* Mobile button */}
        <Button
          type="text"
          icon={<MenuOutlined />}
          className="!md:hidden !text-lg"
          onClick={() => setDrawerOpen(true)}
          aria-label="Открыть меню"
        />
      </nav>

      {/* Mobile Drawer */}
      <Drawer
        title={professionName}
        placement="right"
        onClose={() => setDrawerOpen(false)}
        open={drawerOpen}
        size="default"
        className="!md:hidden"
      >
        <Menu
          mode="inline"
          selectedKeys={[selectedKey && "key" in selectedKey ? (selectedKey.key as string) : "/"]}
          items={navItems}
          onClick={() => setDrawerOpen(false)}
          className="!border-0"
        />
      </Drawer>
    </header>
  );
}
