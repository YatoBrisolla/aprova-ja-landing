"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, Target, TrendingUp, Users, AlertCircle, CheckCircle2 } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="text-2xl font-bold">
              <span className="text-purple-600">Aprova</span>
              <span className="text-green-600"> Já</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" className="hidden sm:inline-flex">
              Entrar com Google
            </Button>
            <Button className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800">
              Começar Agora
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section - Fundo Branco com Palavras Coloridas */}
      <section className="container mx-auto px-4 py-12 md:py-20 bg-white">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
            <span className="text-purple-600">Chega</span> de Estudar{" "}
            <span className="text-green-600">Errado</span> para o{" "}
            <span className="text-purple-600">ENEM</span> e{" "}
            <span className="text-green-600">Concursos!</span>
          </h1>
          <p className="text-base md:text-lg lg:text-xl text-gray-700 leading-relaxed max-w-3xl mx-auto">
            Se você se sente <span className="font-bold text-purple-600">perdido</span>, <span className="font-bold text-green-600">sobrecarregado</span> ou sem saber o que revisar primeiro, está <span className="font-bold text-purple-600">desperdiçando tempo</span> e energia. A verdade é que a maioria dos candidatos estuda o que já sabe. O <span className="font-bold text-green-600">segredo</span> para passar é focar com <span className="font-bold text-purple-600">precisão cirúrgica</span> nas suas maiores fraquezas.
          </p>
          <p className="text-base md:text-lg lg:text-xl text-gray-900 font-medium">
            Sua <span className="text-green-600 font-bold">aprovação</span> começa aqui. O Aprova Já tem a <span className="text-purple-600 font-bold">ferramenta</span> que faltava para transformar sua rotina de estudos em um <span className="text-green-600 font-bold">plano de ataque eficiente</span>.
          </p>
          <div className="pt-6 flex justify-center">
            <Link href="/quiz">
              <Button
                size="lg"
                className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-base md:text-lg px-6 md:px-8 py-5 md:py-6 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                Começar a Mapear Minhas Fraquezas
                <ArrowRight className="ml-2 w-4 h-4 md:w-5 md:h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Social Proof Section */}
      <section className="container mx-auto px-4 py-12 md:py-16 bg-green-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-center mb-8 md:mb-12 text-gray-900">
            Histórias de <span className="text-green-600">Sucesso</span>
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {[1, 2, 3].map((i) => (
              <Card
                key={i}
                className="bg-white p-6 md:p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 min-h-[240px] md:min-h-[280px] flex flex-col items-center justify-center border-2 border-green-200"
              >
                <Users className="w-12 h-12 md:w-16 md:h-16 text-green-600 mb-4" />
                <div className="text-center space-y-3 w-full">
                  <div className="h-4 bg-gray-200 rounded w-3/4 mx-auto"></div>
                  <div className="h-4 bg-gray-200 rounded w-full"></div>
                  <div className="h-4 bg-gray-200 rounded w-5/6 mx-auto"></div>
                  <div className="h-3 bg-gray-100 rounded w-2/3 mx-auto mt-4"></div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pain Point Section */}
      <section className="container mx-auto px-4 py-12 md:py-16 bg-purple-50">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-3xl p-6 md:p-10 shadow-xl border-2 border-purple-200">
            <div className="flex flex-col md:flex-row items-start gap-4 md:gap-6 mb-6">
              <AlertCircle className="w-10 h-10 md:w-12 md:h-12 text-purple-600 flex-shrink-0" />
              <div className="space-y-4">
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900">
                  Você Está <span className="text-purple-600">Estudando</span>... Mas Não Está <span className="text-green-600">Avançando?</span>
                </h2>
                <p className="text-base md:text-lg text-gray-700 leading-relaxed">
                  Você passa <span className="font-bold text-purple-600">horas estudando</span>, mas quando chega na prova, parece que nada ficou na cabeça. Você revisa as mesmas matérias que já domina, enquanto suas <span className="font-bold text-green-600">verdadeiras dificuldades</span> continuam te sabotando.
                </p>
                <p className="text-base md:text-lg text-gray-700 leading-relaxed font-medium">
                  <strong className="text-purple-600">O problema não é você.</strong> O problema é que você não tem um <span className="font-bold text-green-600">mapa claro</span> do que realmente precisa estudar.
                </p>
              </div>
            </div>

            <div className="bg-red-50 p-4 md:p-6 rounded-2xl border-l-4 border-red-600 mb-6">
              <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-3">
                Sem um plano estratégico, você está:
              </h3>
              <ul className="space-y-2 text-sm md:text-base text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-red-600 font-bold mt-1">✗</span>
                  <span><span className="font-bold text-red-600">Perdendo tempo</span> com matérias que você já sabe</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-600 font-bold mt-1">✗</span>
                  <span><span className="font-bold text-red-700">Ignorando suas maiores fraquezas</span> por não saber identificá-las</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-600 font-bold mt-1">✗</span>
                  <span>Estudando <span className="font-bold text-red-600">sem direção</span> e desperdiçando energia preciosa</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-600 font-bold mt-1">✗</span>
                  <span>Vendo outros <span className="font-bold text-red-700">passarem</span> enquanto você fica para trás</span>
                </li>
              </ul>
            </div>

            <div className="bg-green-50 p-4 md:p-6 rounded-2xl border-l-4 border-green-600">
              <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-3">
                Com o Aprova Já, você terá:
              </h3>
              <ul className="space-y-2 text-sm md:text-base text-gray-700">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span><strong className="text-green-600">Clareza total</strong> sobre onde você precisa focar</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span><strong className="text-purple-600">Um plano personalizado</strong> baseado nas suas reais necessidades</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span><strong className="text-green-600">Eficiência máxima</strong> - cada hora de estudo conta</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span><strong className="text-purple-600">Confiança</strong> de que está no caminho certo para a aprovação</span>
                </li>
              </ul>
            </div>

            <div className="text-center mt-8 flex justify-center">
              <div className="space-y-4">
                <p className="text-base md:text-lg text-gray-700 font-bold">
                  Pare de estudar <span className="text-purple-600">às cegas</span>. Comece a estudar com <span className="text-green-600">estratégia</span>.
                </p>
                <Link href="/quiz">
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-base md:text-lg px-6 md:px-8 py-5 md:py-6 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 font-bold"
                  >
                    Descobrir Minhas Fraquezas
                    <ArrowRight className="ml-2 w-4 h-4 md:w-5 md:h-5" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Second CTA Section */}
      <section className="container mx-auto px-4 py-12 md:py-20 bg-white">
        <div className="max-w-4xl mx-auto bg-gradient-to-br from-purple-600 to-purple-700 rounded-3xl p-6 md:p-10 lg:p-12 text-white shadow-2xl">
          <div className="text-center space-y-6">
            <Target className="w-12 h-12 md:w-16 md:h-16 mx-auto" />
            <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold">
              Descubra Seu <span className="text-green-300">Mapa</span> para o <span className="text-green-300">Sucesso</span>
            </h2>
            <p className="text-base md:text-lg lg:text-xl opacity-95 leading-relaxed">
              Pare de perder tempo. Clique no botão abaixo e use nossa ferramenta exclusiva para:
            </p>
            <ul className="text-left max-w-2xl mx-auto space-y-3 text-sm md:text-base lg:text-lg">
              <li className="flex items-start gap-3">
                <TrendingUp className="w-5 h-5 md:w-6 md:h-6 mt-1 flex-shrink-0" />
                <span><strong>Identificar</strong> suas fraquezas por matéria</span>
              </li>
              <li className="flex items-start gap-3">
                <Target className="w-5 h-5 md:w-6 md:h-6 mt-1 flex-shrink-0" />
                <span>
                  <strong>Receber</strong> um plano de estudos totalmente personalizado baseado nas suas necessidades
                </span>
              </li>
            </ul>
            <p className="text-base md:text-lg font-medium pt-4">
              Sua vaga está esperando. Comece a estudar com <strong>estratégia</strong> hoje!
            </p>
            <div className="pt-6 flex justify-center">
              <Link href="/quiz">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-base md:text-lg px-6 md:px-8 py-5 md:py-6 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 font-bold"
                >
                  Criar Estratégia Personalizada
                  <ArrowRight className="ml-2 w-4 h-4 md:w-5 md:h-5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-gray-50 py-6 md:py-8">
        <div className="container mx-auto px-4 text-center text-gray-600 text-sm md:text-base">
          <p>© 2024 <span className="text-purple-600 font-semibold">Aprova Já</span>. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  );
}
