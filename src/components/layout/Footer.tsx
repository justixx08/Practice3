import { professionName } from "@/data/content";

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 py-8 mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center text-sm text-gray-400">
        {professionName} · 2026
      </div>
    </footer>
  );
}
