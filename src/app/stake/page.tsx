import React from "react";
import StakingDetail from "@/components/stake-detail";
import StakingStep from "@/components/stake-step";
import Faq from "@/components/faq";
// import { WalletButton } from "@/providers/SolanaProvider";
const Stake = () => {
    return (
        <>
            <StakingDetail />
            <StakingStep />
            <Faq />
        </>
    );
};

export default Stake;
