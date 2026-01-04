import DashboardLayout from "@/components/DashboardLayout";
import DocumentNotebook from "@/components/DocumentNotebook";

export default function Notebook() {
  return (
    <DashboardLayout>
      <div className="min-h-screen bg-gradient-to-b from-gray-950 to-gray-900 py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">
              Notebook de Analise
            </h1>
            <p className="text-gray-400">
              Faca upload de documentos e converse com Oliver sobre seus dados
            </p>
          </div>

          <DocumentNotebook />

          <div className="mt-8 bg-gray-800/50 rounded-lg p-6">
            <h2 className="text-xl font-semibold text-white mb-4">Como usar</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="w-10 h-10 mx-auto mb-2 rounded-full bg-green-600/20 flex items-center justify-center">
                  <span className="text-green-400 font-bold">1</span>
                </div>
                <h3 className="text-white font-medium mb-1">Upload</h3>
                <p className="text-gray-400 text-sm">
                  Envie PDFs, planilhas ou CSVs
                </p>
              </div>
              <div className="text-center">
                <div className="w-10 h-10 mx-auto mb-2 rounded-full bg-green-600/20 flex items-center justify-center">
                  <span className="text-green-400 font-bold">2</span>
                </div>
                <h3 className="text-white font-medium mb-1">Selecione</h3>
                <p className="text-gray-400 text-sm">
                  Escolha os documentos para analisar
                </p>
              </div>
              <div className="text-center">
                <div className="w-10 h-10 mx-auto mb-2 rounded-full bg-green-600/20 flex items-center justify-center">
                  <span className="text-green-400 font-bold">3</span>
                </div>
                <h3 className="text-white font-medium mb-1">Pergunte</h3>
                <p className="text-gray-400 text-sm">
                  Faca perguntas sobre os dados
                </p>
              </div>
              <div className="text-center">
                <div className="w-10 h-10 mx-auto mb-2 rounded-full bg-green-600/20 flex items-center justify-center">
                  <span className="text-green-400 font-bold">4</span>
                </div>
                <h3 className="text-white font-medium mb-1">Insights</h3>
                <p className="text-gray-400 text-sm">
                  Receba analises em texto ou audio
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
