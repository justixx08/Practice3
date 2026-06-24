"use client";

import { useState } from "react";
import { Button, Card, Typography } from "antd";
import SectionHeader from "@/components/sections/SectionHeader";
import { quizQuestions } from "@/data/content";

const { Title, Text } = Typography;

export default function QuizPage() {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);

  const q = quizQuestions[current];

  const handleSelect = (idx: number) => {
    if (selected !== null) return;
    setSelected(idx);
    if (idx === q.correctIndex) setScore((s) => s + 1);
  };

  const handleNext = () => {
    if (current < quizQuestions.length - 1) {
      setCurrent((c) => c + 1);
      setSelected(null);
    } else {
      setFinished(true);
    }
  };

  const restart = () => {
    setCurrent(0);
    setScore(0);
    setSelected(null);
    setFinished(false);
  };

  return (
    <section className="py-16 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeader
          label="Тест"
          title="Проверь себя"
          description="5 вопросов — пойми, подходит ли тебе эта профессия."
        />

        <Card className="!rounded-2xl !shadow-sm !bg-gradient-to-br from-blue-primary to-blue-dark !border-0 max-w-2xl mx-auto">
          <div className="flex gap-1.5 mb-6">
            {quizQuestions.map((_, i) => (
              <div
                key={i}
                className={`w-2 h-2 rounded-full transition-colors ${
                  i === current
                    ? "bg-white"
                    : i < current
                      ? "bg-green-400"
                      : "bg-white/25"
                }`}
              />
            ))}
          </div>

          {!finished ? (
            <>
              <Title level={4} className="!text-white !mb-5">
                {current + 1}. {q.question}
              </Title>

              <div className="flex flex-col gap-3">
                {q.options.map((opt, i) => {
                  let cls = "w-full text-left px-4 py-3.5 rounded-xl text-sm font-medium transition-all border";
                  if (selected === null) {
                    cls += " bg-white/10 border-white/20 text-white hover:bg-white/20 hover:border-white/40 cursor-pointer";
                  } else if (i === q.correctIndex) {
                    cls += " bg-green-500 border-green-500 text-white cursor-default";
                  } else if (i === selected) {
                    cls += " bg-red-500 border-red-500 text-white cursor-default";
                  } else {
                    cls += " bg-white/10 border-white/20 text-white/60 cursor-default";
                  }
                  return (
                    <button key={i} className={cls} onClick={() => handleSelect(i)} disabled={selected !== null}>
                      {opt}
                    </button>
                  );
                })}
              </div>

              {selected !== null && (
                <div className="mt-4 flex items-center justify-between">
                  <Text className="!text-white/80 !text-sm">
                    {selected === q.correctIndex ? "Верно!" : "Неверно"}
                  </Text>
                  <Button
                    type="primary"
                    onClick={handleNext}
                    className="!bg-white !text-blue-primary !border-white hover:!bg-gray-100"
                  >
                    {current < quizQuestions.length - 1 ? "Дальше →" : "Результат"}
                  </Button>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-6">
              <div className="text-5xl font-bold text-white mb-2">
                {score}/{quizQuestions.length}
              </div>
              <Text className="!text-white/90 !text-lg block mb-6">
                {score === 5
                  ? "Идеально. Ты точно понимаешь, о чём эта профессия."
                  : score >= 3
                    ? `Хорошо. ${score} из 5. Есть задатки — развивай.`
                    : `${score} из 5. Но навык приходит с практикой.`}
              </Text>
              <Button
                onClick={restart}
                className="!bg-white/10 !border-white/30 !text-white hover:!bg-white/20"
              >
                Ещё раз
              </Button>
            </div>
          )}
        </Card>
      </div>
    </section>
  );
}
