import { motion } from "framer-motion";
import { FaHeart } from "react-icons/fa";


const promises = [
  "I can't promise life will never get busy.",
  "I can't promise there won't be unexpected days.",
  "But I can promise this —",
  "I'll communicate better.",
  "I'll never let silence make you question your place in my heart.",
  "I'll keep choosing us, every single day."
];


export default function Promise() {

  return (

    <section
      className="
      min-h-screen
      flex
      items-center
      justify-center
      px-6
      py-32
      "
    >

      <motion.div

        initial={{
          opacity:0,
          scale:.95
        }}

        whileInView={{
          opacity:1,
          scale:1
        }}

        viewport={{
          once:true,
          amount:.3
        }}

        transition={{
          duration:1
        }}


        className="
        relative
        max-w-3xl
        rounded-3xl
        border
        border-white/10
        bg-white/5
        backdrop-blur-xl
        p-10
        md:p-16
        text-center
        shadow-[0_0_90px_rgba(236,72,153,0.15)]
        "

      >


        {/* Heart */}

        <motion.div

          animate={{
            scale:[1,1.15,1]
          }}

          transition={{
            duration:1.8,
            repeat:Infinity
          }}

          className="
          mx-auto
          mb-10
          text-4xl
          text-pink-400
          "

        >

          <FaHeart />

        </motion.div>



        <motion.h2

          initial={{
            opacity:0,
            y:20
          }}

          whileInView={{
            opacity:1,
            y:0
          }}

          viewport={{
            once:true
          }}

          className="
          heading-font
          text-5xl
          md:text-7xl
          mb-14
          text-gray-200
          "

        >

          My Promise

        </motion.h2>




        <div
        className="
        space-y-8
        "
        >

          {promises.map((promise,index)=>(


            <motion.p

              key={index}

              initial={{
                opacity:0,
                y:25
              }}

              whileInView={{
                opacity:1,
                y:0
              }}

              viewport={{
                once:true,
                amount:.5
              }}

              transition={{
                delay:index*.25,
                duration:.7
              }}

              className={`
              text-lg
              md:text-xl
              leading-9
              ${
                index === 2 || index > 2
                ? "text-pink-200"
                : "text-gray-200"
              }
              `}

            >

              {promise}

            </motion.p>


          ))}

        </div>



        <motion.div

          initial={{
            opacity:0
          }}

          whileInView={{
            opacity:1
          }}

          viewport={{
            once:true
          }}

          transition={{
            delay:2
          }}

          className="
          mt-14
          text-gray-400
          italic
          "

        >

          Because you matter the most.

        </motion.div>


      </motion.div>


    </section>

  );
}