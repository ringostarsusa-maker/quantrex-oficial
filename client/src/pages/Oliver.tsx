import DashboardLayout from "@/components/DashboardLayout";
import OliverVoiceChat from "@/components/OliverVoiceChat";

export default function Oliver() {
  return (
    <DashboardLayout>
      <div className="min-h-screen bg-gradient-to-b from-gray-950 to-gray-900 py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">
              Converse com Oliver
            </h1>
            <p className="text-gray-400">
              Seu consultor de negocios pessoal, disponivel 24/7
            </p>
          </div>

          <OliverVoiceChat />

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
            <div className="bg-gray-800/50 rounded-lg p-4">
              <div className="text-2xl mb-2">🎯</div>
              <h3 className="text-white font-medium mb-1">Analise de Metricas</h3>
              <p className="text-gray-400 text-sm">
                Entenda seus numeros e identifique gargalos
              </p>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-4">
              <div className="text-2xl mb-2">💡</div>
              <h3 className="text-white font-medium mb-1">Insights Praticos</h3>
              <p className="text-gray-400 text-sm">
                Receba conselhos baseados em experiencia real
              </p>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-4">
              <div className="text-2xl mb-2">📈</div>
              <h3 className="text-white font-medium mb-1">Estrategias de Crescimento</h3>
              <p className="text-gray-400 text-sm">
                Planeje seus proximos passos com confianca
              </p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
