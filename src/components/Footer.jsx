import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { FaHeart } from "react-icons/fa";
import FloatingHeart from "./Floatingheart";

import Video1 from "../assets/Video1.mp4";
import Video2 from "../assets/Video2.mp4";


const messages = [
    "Sending you the biggest virtual hug... 🤍",
    "Thank you for Everything you've ever done for me ❤️",
    "I love you more than words can express 🫂",
    "MUWAAAAAHHHHH MUWAAAAAAH MUWAAAAAAHHHHH 😘",
];


const gifs = [
    "https://media.giphy.com/media/od5H3PmEG5EVq/giphy.gif",
    "https://media.giphy.com/media/MDJ9IbxxvDUQM/giphy.gif",
    "https://media.giphy.com/media/3oriO0OEd9QIDdllqo/giphy.gif"
];


export default function Footer() {

    const [clicked, setClicked] = useState(false);


    const handleClick = () => {

        setClicked(true);


        confetti({
            particleCount: 150,
            spread: 100,
            origin: {
                y: 0.6
            }
        });


        setTimeout(() => {

            confetti({
                particleCount: 100,
                spread: 140,
                colors: [
                    "#ec4899",
                    "#f472b6",
                    "#ffffff"
                ]
            });

        }, 500);

    };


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
            <FloatingHeart active={clicked} />
            <div
                className="
        text-center
        max-w-5xl
        w-full
        "
            >


                {/* Heart */}

                <motion.div

                    animate={{
                        scale: [1, 1.15, 1]
                    }}

                    transition={{
                        duration: 1.5,
                        repeat: Infinity
                    }}

                    className="
          text-7xl
          text-pink-400
          flex
          justify-center
          mb-10
          "

                >

                    <FaHeart />

                </motion.div>



                <h2
                    className="
          heading-font
          text-6xl
          md:text-8xl
          mb-10
          text-gray-200
          "
                >

                    Will You Forgive Me?

                </h2>



                <p
                    className="
          text-xl
          text-gray-300
          leading-9
          mb-12
          "
                >

                    I'm sorry.
                    <br />

                    Because the person I love the most was hurt,
                    and I was the reason.

                    <br />

                    And you never deserved that.

                </p>




                {!clicked && (

                    <motion.button

                        whileHover={{
                            scale: 1.05
                        }}

                        whileTap={{
                            scale: .95
                        }}

                        onClick={handleClick}

                        className="
            rounded-full
            bg-pink-500
            px-10
            py-5
            text-lg
            font-medium
            shadow-lg
            shadow-pink-500/30
            "

                    >

                        🤍 Gimme A Hug 🫂

                    </motion.button>

                )}



                <AnimatePresence>

                    {clicked && (

                        <motion.div

                            initial={{
                                opacity: 0,
                                y: 40
                            }}

                            animate={{
                                opacity: 1,
                                y: 0
                            }}

                            className="
            mt-16
            space-y-8
            "

                        >


                            {/* Messages */}

                            {messages.map((msg, index) => (

                                <motion.p

                                    key={msg}

                                    initial={{
                                        opacity: 0,
                                        y: 20
                                    }}

                                    animate={{
                                        opacity: 1,
                                        y: 0
                                    }}

                                    transition={{
                                        delay: index * .7
                                    }}

                                    className="
                text-xl
                text-pink-200
                "

                                >

                                    {msg}

                                </motion.p>

                            ))}



                            {/* GIFS */}

                            <div
                                className="
              grid
              md:grid-cols-3
              gap-5
              mt-12
              "
                            >

                                {gifs.map((gif, index) => (

                                    <motion.img

                                        key={gif}

                                        src={gif}

                                        initial={{
                                            opacity: 0,
                                            scale: .8
                                        }}

                                        animate={{
                                            opacity: 1,
                                            scale: 1
                                        }}

                                        transition={{
                                            delay: 2 + index * .3
                                        }}

                                        className="
                  rounded-2xl
                  shadow-lg
                  border
                  border-white/10
                  "

                                    />

                                ))}

                            </div>




                            {/* Videos */}

                            <motion.div

                                initial={{
                                    opacity: 0,
                                    y: 40
                                }}

                                animate={{
                                    opacity: 1,
                                    y: 0
                                }}

                                transition={{
                                    delay: 3.5
                                }}

                                className="
              mt-20
              "

                            >

                                <h3
                                    className="
                heading-font
                text-5xl
                md:text-6xl
                mb-10
                text-gray-200
                "
                                >

                                    Iske baghair ho nhi sakta 😘

                                </h3>



                                <div
                                    className="
                grid
                md:grid-cols-2
                gap-8
                "
                                >


                                    <motion.video

                                        controls
                                        playsInline

                                        className="
                  rounded-3xl
                  w-full
                  border
                  border-white/10
                  shadow-[0_0_50px_rgba(236,72,153,0.2)]
                  "

                                    >

                                        <source
                                            src={Video1}
                                            type="video/mp4"
                                        />

                                    </motion.video>



                                    <motion.video

                                        controls
                                        playsInline

                                        className="
                  rounded-3xl
                  w-full
                  border
                  border-white/10
                  shadow-[0_0_50px_rgba(236,72,153,0.2)]
                  "

                                    >

                                        <source
                                            src={Video2}
                                            type="video/mp4"
                                        />

                                    </motion.video>


                                </div>


                            </motion.div>




                            {/* Final message */}

                            <motion.p

                                initial={{
                                    opacity: 0
                                }}

                                animate={{
                                    opacity: 1
                                }}

                                transition={{
                                    delay: 5
                                }}

                                className="
              mt-16
              text-xl
              text-gray-300
              italic
              "

                            >

                                "Tons of Love and Hugs, Always and Forever 🤍"

                            </motion.p>



                        </motion.div>

                    )}

                </AnimatePresence>


            </div>


        </section>

    );
}
