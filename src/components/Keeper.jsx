import { motion } from "motion/react";

const spots = { kiri: "22%", tengah: "50%", kanan: "78%" };
const tilt = { kiri: -50, tengah: 0, kanan: 50 };

export default function Keeper({ shot }) {
  return (
    <motion.div
      className="sprite keeper"
      initial={false}
      animate={{ left: spots[shot?.keeper ?? "tengah"], rotate: shot ? tilt[shot.keeper] : 0 }}
      transition={{ duration: 0.4 }}
    >
      🧤
    </motion.div>
  );
}
