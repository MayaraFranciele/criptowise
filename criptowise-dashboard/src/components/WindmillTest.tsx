import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { executeWindmillWorkflow } from "@/services/windmillService";

interface WindmillTestProps {
  onRefresh?: () => void;
}

export function WindmillTest({ onRefresh }: WindmillTestProps) {
  const handleTest = async () => {
    toast.loading("Conectando ao Windmill...");
    
    try {
      const result = await executeWindmillWorkflow();
      
      if (result) {
        toast.success("Conexão bem-sucedida!", {
          description: `Última análise: ${result.ultimaAnalise}`,
        });
        onRefresh?.();
      } else {
        toast.error("Erro ao conectar", {
          description: "Não foi possível buscar dados do Windmill",
        });
      }
    } catch (error) {
      toast.error("Erro na conexão", {
        description: error instanceof Error ? error.message : "Erro desconhecido",
      });
    }
  };

  return (
    <Button 
      onClick={handleTest}
      variant="outline"
      size="sm"
      className="gap-2"
    >
      <span>🔄</span> Sincronizar Windmill
    </Button>
  );
}
