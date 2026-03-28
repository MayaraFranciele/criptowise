import { Save } from "lucide-react";
import { motion } from "framer-motion";
import { Slider } from "@/components/ui/slider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const allAssets = ["BTC", "ETH", "SOL", "LINK", "MATIC"];
const frequencies = ["1 hora", "6 horas", "12 horas", "Diário", "Semanal"].map(freq => {
  if (freq.includes("hora") && !freq.startsWith("A cada")) {
    return `${freq}`;
  }
  return freq;
});

interface MonitoringCardProps {
  selectedAssets: string[];
  urgencyScore: number;
  frequency: string;
  onAssetsChange: (v: string[]) => void;
  onUrgencyChange: (v: number) => void;
  onFrequencyChange: (v: string) => void;
  onSave: () => void;
}

const MonitoringCard = ({
  selectedAssets,
  urgencyScore,
  frequency,
  onAssetsChange,
  onUrgencyChange,
  onFrequencyChange,
  onSave,
}: MonitoringCardProps) => {
  const toggleAsset = (asset: string) => {
    if (selectedAssets.includes(asset)) {
      onAssetsChange(selectedAssets.filter((a) => a !== asset));
    } else {
      onAssetsChange([...selectedAssets, asset]);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.1 }}
      className="rounded-xl border bg-card p-6 shadow-sm"
    >
      <h2 className="mb-5 text-lg font-semibold">Ativos e Urgência</h2>

      <div className="space-y-5">
        <div>
          <label className="mb-2 block text-sm font-medium text-muted-foreground">
            Criptoativos Monitorados
          </label>
          <div className="flex flex-wrap gap-2">
            {allAssets.map((asset) => (
              <button
                key={asset}
                onClick={() => toggleAsset(asset)}
                className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-all ${
                  selectedAssets.includes(asset)
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-secondary text-muted-foreground hover:border-primary/40"
                }`}
              >
                {asset}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-muted-foreground">
            Frequência de Análise
          </label>
          <Select value={frequency} onValueChange={onFrequencyChange}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Selecione a frequência" />
            </SelectTrigger>
            <SelectContent>
              {frequencies.map((f) => (
                <SelectItem key={f} value={f}>
                  {f}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <div className="mb-3 flex items-center justify-between">
            <label className="text-sm font-medium text-muted-foreground">
              Sensibilidade de Urgência (Score Mínimo)
            </label>
            <span className="rounded-md bg-primary/10 px-3 py-1 text-sm font-bold text-primary">
              {urgencyScore}
            </span>
          </div>
          <Slider
            value={[urgencyScore]}
            onValueChange={(v) => onUrgencyChange(v[0])}
            min={0}
            max={100}
            step={1}
            className="w-full"
          />
          <div className="mt-2 flex justify-between text-xs text-muted-foreground">
            <span>0 — Baixa</span>
            <span>100 — Alta</span>
          </div>
          <p className="mt-2 text-xs text-muted-foreground">
            Scores acima de <span className="font-semibold text-primary">{urgencyScore}</span> serão enviados via{" "}
            <span className="font-semibold">Telegram</span>. Abaixo, via <span className="font-semibold">E-mail</span>.
          </p>
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          onClick={onSave}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground transition-colors hover:opacity-90"
        >
          <Save size={18} />
          Salvar Configurações
        </motion.button>
      </div>
    </motion.div>
  );
};

export default MonitoringCard;
