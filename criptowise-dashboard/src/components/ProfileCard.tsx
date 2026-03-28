import { useState } from "react";
import { Shield, Scale, Rocket } from "lucide-react";
import { motion } from "framer-motion";

const riskLevels = [
  { label: "Conservador", value: 0 },
  { label: "Moderado", value: 1 },
  { label: "Moderado-Agressivo", value: 2 },
  { label: "Agressivo", value: 3 },
];

interface ProfileCardProps {
  username: string;
  riskLevel: number;
  onUsernameChange: (v: string) => void;
  onRiskChange: (v: number) => void;
}

const ProfileCard = ({ username, riskLevel, onUsernameChange, onRiskChange }: ProfileCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="rounded-xl border bg-card p-6 shadow-sm"
    >
      <h2 className="mb-5 text-lg font-semibold">Perfil de Investidor</h2>

      <div className="space-y-5">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-muted-foreground">
            Nome do Usuário
          </label>
          <input
            type="text"
            value={username}
            onChange={(e) => onUsernameChange(e.target.value)}
            className="w-full rounded-lg border bg-secondary px-4 py-2.5 text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-primary/40"
          />
        </div>

        <div>
          <label className="mb-3 block text-sm font-medium text-muted-foreground">
            Perfil de Risco
          </label>
          <div className="grid grid-cols-2 gap-2">
            {riskLevels.map((level) => (
              <button
                key={level.value}
                onClick={() => onRiskChange(level.value)}
                className={`flex items-center gap-2 rounded-lg border px-3 py-2.5 text-sm font-medium transition-all ${
                  riskLevel === level.value
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border bg-secondary text-muted-foreground hover:border-primary/30"
                }`}
              >
                <span>{level.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProfileCard;
