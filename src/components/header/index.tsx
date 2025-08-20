'use client'
import Image from "next/image";
import Link from 'next/link';

const Header = () => {
    return (
        <div className="px-6">
            <div className="py-3 flex justify-between">
                <Link
                    href={'/'}
                >
                    <Image alt="" width="176" height="64" src="/images/mark.png" className="" sizes="100vw" decoding="async" loading="lazy" />
                </Link>
                <div className="flex flex-col justify-center">
                    <div className="flex gap-2">
                        <Link
                            href="/stake"
                            className="p-2 pb-1 rounded-lg bg-white uppercase text-2xl"
                        >
                            Stake
                        </Link>
                        <a
                            href="https://dexscreener.com/solana/9suoukso3e7ml7acfudfuvuyrthufs72fvmcaytpdkjd"
                            target="_blank"
                            className="p-2 pb-1 bg-[#fcbd5c] rounded-lg uppercase text-2xl"
                        >
                            Buy $DUN
                        </a>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Header;