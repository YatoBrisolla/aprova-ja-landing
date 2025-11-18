"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ArrowLeft, CheckCircle2, Target, TrendingUp } from "lucide-react";
import Link from "next/link";
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const subjectData = [
  { name: "Matemática", value: 35, color: "#10b981" },
  { name: "Português", value: 25, color: "#059669" },
  { name: "Ciências", value: 20, color: "#047857" },
  { name: "História", value: 12, color: "#065f46" },
  { name: "Geografia", value: 8, color: "#064e3b" },
];

const studyPlanData = [
  { subject: "Mat.", hours: 8 },
  { subject: "Port.", hours: 6 },
  { subject: "Ciên.", hours: 5 },
  { subject: "Hist.", hours: 3 },
  { subject: "Geo.", hours: 2 },
];

export default function ResultsPage() {
  const [showDialog, setShowDialog] = useState(true);

  return (
    <div className="min-h-screen bg-green-50">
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
        </div>
      </header>

      {/* Blurred Results */}
      <div className="container mx-auto px-4 py-8 md:py-12 lg:py-16 relative">
        <div className="max-w-6xl mx-auto filter blur-sm pointer-events-none select-none">
          <div className="text-center mb-8 md:mb-12">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Sua Estratégia de Estudos Personalizada
            </h1>
            <p className="text-base md:text-lg text-gray-600">
              Baseado nas suas preferências, aqui está seu plano personalizado
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 md:gap-8 mb-8 md:mb-12">
            {/* Pie Chart */}
            <Card className="bg-white p-4 md:p-6 rounded-2xl shadow-lg">
              <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-4 md:mb-6">
                Matérias que Requerem Foco
              </h3>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={subjectData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) =>
                      `${name} ${(percent * 100).toFixed(0)}%`
                    }
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {subjectData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </Card>

            {/* Bar Chart */}
            <Card className="bg-white p-4 md:p-6 rounded-2xl shadow-lg">
              <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-4 md:mb-6">
                Horas de Estudo Semanais Recomendadas
              </h3>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={studyPlanData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="subject" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar
                    dataKey="hours"
                    fill="#10b981"
                    radius={[8, 8, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </Card>
          </div>

          {/* Additional Stats */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            <Card className="bg-white p-4 md:p-6 rounded-2xl shadow-lg text-center">
              <Target className="w-10 h-10 md:w-12 md:h-12 text-green-600 mx-auto mb-3 md:mb-4" />
              <h4 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">
                5 Dias/Semana
              </h4>
              <p className="text-sm md:text-base text-gray-600">Dias de Estudo Recomendados</p>
            </Card>
            <Card className="bg-white p-4 md:p-6 rounded-2xl shadow-lg text-center">
              <TrendingUp className="w-10 h-10 md:w-12 md:h-12 text-green-600 mx-auto mb-3 md:mb-4" />
              <h4 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">
                3-4 Horas/Dia
              </h4>
              <p className="text-sm md:text-base text-gray-600">Duração Ideal de Estudo</p>
            </Card>
            <Card className="bg-white p-4 md:p-6 rounded-2xl shadow-lg text-center sm:col-span-2 lg:col-span-1">
              <CheckCircle2 className="w-10 h-10 md:w-12 md:h-12 text-green-600 mx-auto mb-3 md:mb-4" />
              <h4 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">
                12 Semanas
              </h4>
              <p className="text-sm md:text-base text-gray-600">Para Alcançar Seus Objetivos</p>
            </Card>
          </div>
        </div>

        {/* Subscription Dialog - MOBILE OPTIMIZED */}
        <Dialog open={showDialog} onOpenChange={setShowDialog}>
          <DialogContent className="max-w-[90vw] sm:max-w-sm md:max-w-md max-h-[70vh] overflow-y-auto rounded-3xl">
            <DialogHeader>
              <DialogTitle className="text-lg sm:text-xl md:text-2xl font-bold text-center mb-2">
                Desbloqueie Sua Estratégia Completa
              </DialogTitle>
              <DialogDescription className="text-center space-y-3">
                <div className="bg-gradient-to-br from-green-500 to-green-600 text-white p-4 sm:p-5 md:p-6 rounded-2xl">
                  <h3 className="text-base sm:text-lg md:text-xl font-bold mb-2">
                    Assine nosso Guia de Estudos
                  </h3>
                  <p className="text-xs sm:text-sm mb-3">
                    Tenha acesso completo ao seu plano de estudos personalizado!
                  </p>
                  <ul className="text-left space-y-1.5 mb-4 text-xs sm:text-sm">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
                      <span>Detalhamento completo matéria por matéria</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
                      <span>Cronogramas diários de estudo</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
                      <span>Acompanhamento de progresso</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
                      <span>Materiais e recursos exclusivos</span>
                    </li>
                  </ul>
                  <Button
                    size="lg"
                    className="w-full bg-white text-green-600 hover:bg-gray-100 font-bold text-xs sm:text-sm md:text-base py-2.5 sm:py-3 rounded-full shadow-lg"
                  >
                    Assinar
                  </Button>
                </div>

                <div className="pt-2 space-y-2 text-left">
                  <h4 className="text-sm sm:text-base md:text-lg font-bold text-gray-900">
                    Por Que a Precisão Importa
                  </h4>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                    A maioria dos estudantes falha não porque não estudam o suficiente, mas porque estudam as coisas erradas. Nosso sistema identifica exatamente onde você precisa focar.
                  </p>
                  <div className="bg-green-50 p-2.5 sm:p-3 rounded-xl border-2 border-green-200">
                    <p className="text-green-900 font-medium text-center text-xs sm:text-sm">
                      🎯 Sua estratégia personalizada está pronta. Desbloqueie agora!
                    </p>
                  </div>
                </div>
              </DialogDescription>
            </DialogHeader>
          </DialogContent>
        </Dialog>
      </div>

      {/* Footer */}
      <footer className="border-t bg-white py-6 md:py-8">
        <div className="container mx-auto px-4 text-center text-gray-600 text-sm md:text-base">
          <p>© 2024 Aprova Já. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  );
}
