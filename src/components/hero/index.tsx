'use client'
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Link as ScrollLink } from "react-scroll";

const Hero = () => {
    const { ref: contentRef, inView: contentInView } = useInView({
        triggerOnce: true,
        threshold: 0.1,
    });

    const [headerText, setHeaderText] = useState('');

    useEffect(() => {
        const fullText = 'DISCOVER MBLK \n THE FUTURE OF GAMEFI';
        let currentIndex = 0;

        const intervalId = setInterval(() => {
            setHeaderText(fullText.substring(0, currentIndex + 1));
            currentIndex += 1;

            if (currentIndex === fullText.length) {
                clearInterval(intervalId); // Clear the interval once the full text is displayed
            }
        }, 100); // Adjust the speed of the animation here

        return () => clearInterval(intervalId); // Clear the interval on cleanup
    }, []);

    return (
        <div className="relative w-full h-[785px] overflow-hidden" ref={contentRef}>
            <div className="relative w-full h-full">
                <div className="relative w-full h-full py-5 flex items-center flex-col gap-3">
                    <div className="relative w-full h-full p-5 flex flex-col justify-center">
                        <video
                            autoPlay
                            loop
                            muted
                            className="absolute top-0 left-0 w-full h-full object-cover rounded-2xl"
                        >
                            <source src="/videos/hero.mp4" type="video/mp4" />
                        </video>

                        <motion.div
                            className="relative z-10 flex flex-col items-center h-full justify-center"
                            initial={{ opacity: 0, y: -50 }}
                            animate={contentInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.8 }}
                            style={{ height: '200px' }}
                        >
                            {/* Animated Header */}
                            <div className="my-auto">
                                <h1 className="text-[#fcbd5c] text-9xl">
                                    Dungeon Arena
                                </h1>
                                <div className="text-3xl text-white text-center">
                                    Staking, Rewards, and More - All with DUN: Explore a World of
                                    <span className="text-[#fcbd5c]"> $DUN </span> <br />
                                    Opportunities in Gaming and Blockchain, Powered by the DUN Token.<br /><br />
                                </div>
                                <div className="flex flex-row justify-center gap-4 pt-4">
                                    <a 
                                        href="https://store.3engine.io/game/dungeon-arena" 
                                        target="_blank" 
                                        className="min-w-3xs px-4 py-2 text-4xl text-black bg-white text-center rounded-xl"
                                    >
                                        Stake $DUN
                                    </a>
                                    <a 
                                        href="https://dexscreener.com/solana/9suoukso3e7ml7acfudfuvuyrthufs72fvmcaytpdkjd" 
                                        target="_blank" 
                                        className="min-w-3xs px-4 py-2 text-4xl text-black bg-[#fcbd5c] text-center rounded-xl"
                                    >
                                        Buy $DUN
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Hero;