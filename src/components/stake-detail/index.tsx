"use client";
import React, { useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { useWallet } from "@solana/wallet-adapter-react";
import { WalletName } from "@solana/wallet-adapter-base";
import { WalletNotConnectedError } from "@solana/wallet-adapter-base";
import { WalletMultiButton } from "@solana/wallet-adapter-react-ui";


const StakeDetail = () => {
     const { wallet, connected, publicKey, connect, disconnect, select } = useWallet();

    const handleConnect = async () => {
        try {
            if(!wallet) {
            select("Phantom" as WalletName);
            }
            await connect();
            console.log("Connected wallet:", publicKey?.toBase58());
        } catch (err) {
            if (err instanceof WalletNotConnectedError) {
            console.error("Wallet connection failed", err);
            } else {
                console.error("Connection error:", err);
            }
        }
    };

    const shortenAddress = (address: string) =>
        `${address.slice(0, 4)}...${address.slice(-4)}`;

    return (
        <div className="pt-[100px] container mx-auto">
            <div className="relative w-full min-h-[330px] p-4 bg-gradient rounded-[40px] border-[#fcbd5c] border-[4px] text-center flex items-center flex-col justify-center">
                <h2 className="text-[38px] leading-[40px] md:text-[64px] text-white md:leading-[80px] uppercase">
                    Staking is coming soon. stay tuned
                </h2>
                <button
          onClick={handleConnect}
          className="cursor hover:scale-105 duration-300 ease-in-out text-start ps-6 w-[240px] md:w-[300px] lg:w-[375px] text-[30px] md:text-[24px] h-[45px] sm:h-[65px] md:h-[79px] leading-[30px] bg-[#fcbd5c] rounded-[40px] text-white flex items-center justify-between mt-4"
        >
          <span>
            {connected && publicKey
              ? `Connected ${shortenAddress(publicKey.toBase58())}`
              : "Connect Wallet"}
          </span>
          <span className="w-[30px] h-[30px] md:w-[61px] md:h-[61px] rounded-full bg-white me-2"></span>
        </button>
            </div>
            <Toaster />
        </div>
    )
}

export default StakeDetail;
