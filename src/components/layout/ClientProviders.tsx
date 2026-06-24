"use client";

import { AntdRegistry } from "@ant-design/nextjs-registry";
import { App, ConfigProvider } from "antd";
import ruRU from "antd/locale/ru_RU";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const theme = {
  token: {
    colorPrimary: "#2563EB",
    borderRadius: 12,
    fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
};

export default function ClientProviders({ children }: { children: React.ReactNode }) {
  return (
    <AntdRegistry>
      <ConfigProvider theme={theme} locale={ruRU}>
        <App>
          <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </App>
      </ConfigProvider>
    </AntdRegistry>
  );
}
