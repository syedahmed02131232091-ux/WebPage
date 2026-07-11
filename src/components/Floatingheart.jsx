import { motion } from "framer-motion";
import { useMemo } from "react";

export default function FloatingHeart({ active = true }) {

  const hearts = useMemo(() => {
    return Array.from({ length: 20 }, (_, index) => ({
      id: index,
      left: Math.random() * 100,
      size: 20 + Math.random() * 25,
      duration: 5 + Math.random() * 5,
      delay: Math.random() * 5,
      emoji: [
        "❤️",
        "💕",
        "💖",
        "🤍",
        "💗"
      ][Math.floor(Math.random() * 5)]
    }));
  }, []);


  if (!active) return null;


  return (

    <div
      className="
      fixed
      inset-0
      pointer-events-none
      overflow-hidden
      z-50
      "
    >

      {hearts.map((heart) => (

        <motion.div

          key={heart.id}

          initial={{
            y:"110vh",
            opacity:0,
            x:`${heart.left}vw`,
            scale:.5
          }}

          animate={{
            y:"-20vh",
            opacity:[
              0,
              1,
              1,
              0
            ],
            rotate:[
              0,
              180,
              360
            ]
          }}

          transition={{
            duration:heart.duration,
            delay:heart.delay,
            repeat:Infinity,
            ease:"linear"
          }}

          style={{
            fontSize:`${heart.size}px`
          }}

          className="
          absolute
          "
        >

          {heart.emoji}

        </motion.div>

      ))}


    </div>

  );
}