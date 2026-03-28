import { useState } from "react";
import { Moon, Sun } from "lucide-react";
import { motion } from "framer-motion";

interface HeaderProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

const Header = ({ isDark, onToggleTheme }: HeaderProps) => {
  return (
    <header className="border-b bg-card px-6 py-4">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <span className="text-sm font-bold text-primary-foreground">CW</span>
          </div>
          <h1 className="text-xl font-bold tracking-tight">
            <span className="text-foreground">Cripto</span><span className="text-primary">Wise</span>
          </h1>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden items-center gap-3 text-sm sm:flex">
            <span className="flex items-center gap-1.5">
              <span className="inline-block h-2 w-2 rounded-full bg-primary animate-pulse" />
              <span className="text-muted-foreground">Agente Ativo</span>
            </span>
            <span className="text-border">|</span>
            <span className="text-muted-foreground">Próxima Análise: 14:00</span>
          </div>

          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={onToggleTheme}
            className="rounded-lg border bg-secondary p-2 transition-colors hover:bg-accent"
            aria-label="Alternar tema"
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </motion.button>
        </div>
      </div>
    </header>
  );
};

export default Header;
