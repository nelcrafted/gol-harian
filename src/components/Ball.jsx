import { motion } from "motion/react";

const spots = { kiri: "22%", tengah: "50%", kanan: "78%" };

export default function Ball({ shot }) {
  let target = { left: "50%", top: "86%", scale: 1 };
  if (shot) {
    const top = { gol: "34%", ditepis: "48%", meleset: "4%" }[shot.result];
    target = { left: spots[shot.choice], top, scale: 0.7 };
  }
  return (
    <motion.div className="sprite ball" initial={false} animate={target} transition={{ duration: 0.5 }}>
      ⚽
    </motion.div>
  );
}
