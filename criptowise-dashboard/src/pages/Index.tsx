import { useState, useEffect } from "react";
import { toast } from "sonner";
import Header from "@/components/Header";
import ProfileCard from "@/components/ProfileCard";
import MonitoringCard from "@/components/MonitoringCard";
import StatusCard from "@/components/StatusCard";
import ActivityLogs from "@/components/ActivityLogs";
import AnalysisChart from "@/components/AnalysisChart";
import { useWindmillData } from "@/hooks/useWindmillData";
import { WindmillTest } from "@/components/WindmillTest";

const Index = () => {
  const [isDark, setIsDark] = useState(false);
  const [username, setUsername] = useState("Lucas");
  const [riskLevel, setRiskLevel] = useState(2);
  const [selectedAssets, setSelectedAssets] = useState(["BTC", "ETH"]);
  const [urgencyScore, setUrgencyScore] = useState(75);
  const [frequency, setFrequency] = useState("1 hora");
  const { data: analysisData, loading: windmillLoading, error: windmillError, refetch } = useWindmillData();

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  const handleSave = () => {
    toast.success("Configurações salvas com sucesso!", {
      description: `Perfil: ${username} | Ativos: ${selectedAssets.join(", ")}`,
    });
  };

  return (
    <div className="min-h-screen bg-background transition-colors duration-200">
      <Header isDark={isDark} onToggleTheme={() => setIsDark(!isDark)} />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        {/* Welcome */}
        <div className="mb-6 flex justify-between items-start">
          <div>
            <h2 className="text-2xl font-bold">
              Olá, <span className="text-primary">{username}</span>!
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Acompanhe seus ativos e configure suas preferências de alerta.
            </p>
          </div>
          <WindmillTest onRefresh={refetch} />
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-6">
          <StatusCard title="Ativos Monitorados" value={`${selectedAssets.length} ativos`} delay={0.05} />
          <StatusCard title="Score Mínimo" value={`${urgencyScore} pontos`} delay={0.1} />
          <StatusCard
            title="Frequência"
            value={frequency.includes("hora") ? `A cada ${frequency}` : frequency}
            delay={0.15}
          />
          <StatusCard 
            title="Última Análise" 
            value={windmillLoading ? "Carregando..." : (analysisData ? `${analysisData.ultimaAnalise} (${analysisData.noticiasUltima} notícias)` : "13:00 (10 notícias)")} 
            delay={0.2} 
          />
        </div>

        <div className="grid gap-6 lg:grid-cols-5">
          {/* Left Column - Settings */}
          <div className="space-y-6 lg:col-span-3">
            <ProfileCard
              username={username}
              riskLevel={riskLevel}
              onUsernameChange={setUsername}
              onRiskChange={setRiskLevel}
            />
            <MonitoringCard
              selectedAssets={selectedAssets}
              urgencyScore={urgencyScore}
              frequency={frequency}
              onAssetsChange={setSelectedAssets}
              onUrgencyChange={setUrgencyScore}
              onFrequencyChange={setFrequency}
              onSave={handleSave}
            />
          </div>

          {/* Right Column - Charts & Logs */}
          <div className="space-y-6 lg:col-span-2">
            <AnalysisChart />
            <ActivityLogs />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;
