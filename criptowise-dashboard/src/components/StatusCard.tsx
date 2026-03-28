import { motion } from "framer-motion";

interface StatusCardProps {
  title: string;
  value: string;
  delay?: number;
}

const StatusCard = ({ title, value, delay = 0 }: StatusCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className="rounded-xl border bg-card p-5 shadow-sm"
    >
      <p className="mb-1 text-sm text-muted-foreground">
        {title}
      </p>
      <p className="text-lg font-semibold">{value}</p>
    </motion.div>
  );
};

export default StatusCard;
