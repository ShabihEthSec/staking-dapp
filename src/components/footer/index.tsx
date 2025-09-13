'use client'
import Image from "next/image";
import Link from 'next/link';
import { WalletMultiButton } from "@solana/wallet-adapter-react-ui";

const Footer = () => {
    return (
        <div className="flex gap-12 flex-wrap py-10 px-8 justify-between">
            <div className="flex flex-row gap-12 grow">
                <div className="flex flex-col">
                    <Image alt="" width="176" height="64" src="/images/mark.png" className="flex-none" sizes="100vw" decoding="async" loading="lazy" />
                </div>
                <div className="flex flex-col gap-4">
                    <div className="text-[#fcbd5c] text-3xl">Dungeon Arena</div>
                    <Link target="_blank" href="https://dexscreener.com/solana/9suoukso3e7ml7acfudfuvuyrthufs72fvmcaytpdkjd" className="text-white text-xl">$DUN</Link>
                    <Link target="_blank" href="https://store.3engine.io/game/dungeon-arena" className="text-white text-xl">Game</Link>
                    <Link target="_blank" href="https://dungeon-arena.gitbook.io/" className="text-white text-xl">Whitepaper</Link>
                </div>
            </div>
            <div className="grow">
                <div className="flex flex-col gap-4">
                    <div className="text-[#fcbd5c] text-3xl">Community</div>
                    <Link href="https://t.me/DungeonArenaOfficial" target="_blank" className="text-white text-xl">Telegram</Link>
                    <Link href="https://twitter.com/Dungeon_Arena" target="_blank" className="text-white text-xl">Twitter</Link>
                </div>

            <div className="grow flex flex-col gap-4 items-start">
                <div className="text-[#fcbd5c] text-3xl">Wallet</div>
                <WalletMultiButton />
            </div>
        </div>
        </div>

        
        
    )
}

export default Footer;