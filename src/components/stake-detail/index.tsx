"use client";
import React, { useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";

const StakeDetail = () => {

    return (
        <div className="pt-[100px] container mx-auto">
            <div className="relative w-full min-h-[330px] p-4 bg-gradient rounded-[40px] border-[#fcbd5c] border-[4px] text-center flex items-center flex-col justify-center">
                <h2 className="text-[38px] leading-[40px] md:text-[64px] text-white md:leading-[80px] uppercase">
                    Staking is coming soon. stay tuned
                </h2>
                <button
                    onClick={() => {
                        toast((t) => (
                            <span>
                                Coming Soon
                            </span>
                        ), {
                            icon: '⚠️',
                            style: {
                                background: '#fc6d32',
                                color: 'white',
                            },
                        });
                    }}
                    // disabled
                    className="cursor hover:scale-105 duration-300 ease-in-out text-start ps-6 w-[240px] md:w-[300px] lg:w-[375px] text-[30px] md:text-[24px] h-[45px] sm:h-[65px] md:h-[79px] leading-[30px] bg-[#fcbd5c] rounded-[40px] text-white flex items-center justify-between mt-4"
                >
                    <span>Connect Wallet</span>
                    <span className="w-[30px] h-[30px] md:w-[61px] md:h-[61px] rounded-full bg-white me-2"></span>
                </button>
            </div>
            <Toaster />
        </div>
    )
}

export default StakeDetail;
