import { motion } from "framer-motion";

interface LogEntry {
  score: number;
  ticker: string;
  approved: boolean;
  destination: "Telegram" | "E-mail";
}

const mockLogs: LogEntry[] = [
  { score: 85, ticker: "BTC", approved: true, destination: "Telegram" },
  { score: 92, ticker: "ETH", approved: true, destination: "Telegram" },
  { score: 60, ticker: "SOL", approved: false, destination: "E-mail" },
  { score: 78, ticker: "LINK", approved: true, destination: "Telegram" },
  { score: 45, ticker: "MATIC", approved: false, destination: "E-mail" },
];

const ActivityLogs = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.3 }}
      className="rounded-xl border bg-card p-5 shadow-sm"
    >
      <h3 className="mb-4 text-lg font-semibold">Logs de Análise (Últimas 5)</h3>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b text-left text-muted-foreground">
              <th className="pb-2 pr-4 font-medium">Score</th>
              <th className="pb-2 pr-4 font-medium">Ticker</th>
              <th className="pb-2 pr-4 font-medium">Aprovado</th>
              <th className="pb-2 font-medium">Destino</th>
            </tr>
          </thead>
          <tbody>
            {mockLogs.map((log, i) => (
              <tr key={i} className="border-b border-border/50 last:border-0">
                <td className="py-2.5 pr-4 font-mono font-semibold">{log.score}</td>
                <td className="py-2.5 pr-4 font-semibold">{log.ticker}</td>
                <td className="py-2.5 pr-4">
                  {log.approved ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">Aprovado</span>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded-full bg-destructive/10 px-2 py-0.5 text-xs font-medium text-destructive">Rejeitado</span>
                  )}
                </td>
                <td className="py-2.5">
                  {log.destination === "Telegram" ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
                      Telegram
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
                      E-mail
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
};

export default ActivityLogs;
