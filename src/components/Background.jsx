import { motion } from "framer-motion";

const stars = [...Array(80)];

export default function Background() {
  return (
    <div className="fixed inset-0 overflow-hidden -z-10">
      {stars.map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-white"
          style={{
            width: Math.random() * 3 + 1,
            height: Math.random() * 3 + 1,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            opacity: Math.random(),
          }}
          animate={{
            opacity: [0.2, 1, 0.2],
          }}
          transition={{
            repeat: Infinity,
            duration: 2 + Math.random() * 4,
            delay: Math.random() * 5,
          }}
        />
      ))}
    </div>
  );
}