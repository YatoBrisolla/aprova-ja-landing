"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, ArrowRight, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import Link from "next/link";

const questions = [
  "Eu gosto de resolver problemas matemáticos e trabalhar com números",
  "Prefiro ler e analisar textos do que conteúdo visual",
  "Gosto de entender como as coisas funcionam mecanicamente ou cientificamente",
  "Acho fascinante estudar história e entender eventos do passado",
  "Gosto de me expressar através da escrita e linguagem criativa",
  "Prefiro matérias que envolvem memorização e fatos",
  "Gosto de matérias que exigem raciocínio lógico e pensamento crítico",
  "Gosto de aprender sobre diferentes culturas e idiomas",
  "Prefiro atividades práticas e aplicações do mundo real",
  "Gosto de matérias que envolvem elementos visuais como gráficos e diagramas",
  "Gosto de debates e discutir diferentes perspectivas",
  "Prefiro aprendizado estruturado com regras e fórmulas claras",
  "Gosto de explorar conceitos abstratos e teorias",
  "Gosto de matérias que se conectam com eventos atuais do mundo real",
  "Prefiro estudar sozinho do que em grupos de discussão",
];

const labels = ["Odeio", "Não gosto", "Neutro", "Gosto", "Amo"];

export default function QuizPage() {
  const router = useRouter();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>(Array(15).fill(2));
  const [isLoading, setIsLoading] = useState(false);

  const progress = ((currentQuestion + 1) / questions.length) * 100;

  const handleSliderChange = (value: number[]) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = value[0];
    setAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      handleFinish();
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleFinish = () => {
    setIsLoading(true);
    // Simulate processing
    setTimeout(() => {
      router.push("/results");
    }, 3000);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-purple-50 flex items-center justify-center">
        <div className="text-center space-y-6">
          <Loader2 className="w-16 h-16 animate-spin text-purple-600 mx-auto" />
          <h2 className="text-3xl font-bold text-gray-900">
            Personalizando seu plano…
          </h2>
          <p className="text-lg text-gray-600">
            Analisando suas preferências e criando sua estratégia personalizada
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-purple-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <ArrowLeft className="w-5 h-5" />
            <div className="text-2xl font-bold">
              <span className="text-purple-600">Aprova</span>
              <span className="text-green-600"> Já</span>
            </div>
          </Link>
          <div className="text-sm text-gray-600">
            Pergunta {currentQuestion + 1} de {questions.length}
          </div>
        </div>
      </header>

      {/* Progress Bar */}
      <div className="container mx-auto px-4 pt-4">
        <Progress value={progress} className="h-2" />
      </div>

      {/* Quiz Content */}
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="max-w-3xl mx-auto">
          <Card className="bg-white p-8 md:p-12 rounded-2xl shadow-xl">
            <div className="space-y-8">
              {/* Question */}
              <div className="space-y-4">
                <div className="text-sm font-medium text-purple-600">
                  Pergunta {currentQuestion + 1}
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
                  {questions[currentQuestion]}
                </h2>
              </div>

              {/* Slider */}
              <div className="space-y-6 py-8">
                <Slider
                  value={[answers[currentQuestion]]}
                  onValueChange={handleSliderChange}
                  max={4}
                  step={1}
                  className="w-full"
                />

                {/* Labels */}
                <div className="flex justify-between text-sm text-gray-600">
                  {labels.map((label, idx) => (
                    <div
                      key={idx}
                      className={`text-center flex-1 ${
                        answers[currentQuestion] === idx
                          ? "font-bold text-purple-600"
                          : ""
                      }`}
                    >
                      {label}
                    </div>
                  ))}
                </div>
              </div>

              {/* Navigation Buttons */}
              <div className="flex gap-4 pt-4">
                <Button
                  variant="outline"
                  onClick={handlePrevious}
                  disabled={currentQuestion === 0}
                  className="flex-1"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Anterior
                </Button>
                <Button
                  onClick={handleNext}
                  className="flex-1 bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800"
                >
                  {currentQuestion === questions.length - 1 ? "Finalizar" : "Próxima"}
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          </Card>

          {/* Progress Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {questions.map((_, idx) => (
              <div
                key={idx}
                className={`h-2 rounded-full transition-all duration-300 ${
                  idx === currentQuestion
                    ? "w-8 bg-purple-600"
                    : idx < currentQuestion
                    ? "w-2 bg-purple-400"
                    : "w-2 bg-gray-300"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
