import { motion } from "framer-motion";
import { Cog } from "lucide-react";

export const GearSpin = ({
  size = 240,
  duration = 36,
  reverse = false,
  className = "",
}) => (
  <motion.div
    aria-hidden
    animate={{ rotate: reverse ? -360 : 360 }}
    transition={{ duration, repeat: Infinity, ease: "linear" }}
    className={className}
    style={{ width: size, height: size }}
  >
    <Cog className="h-full w-full" strokeWidth={0.5} />
  </motion.div>
);
