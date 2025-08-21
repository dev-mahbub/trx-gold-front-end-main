import React from 'react';

const PendingDepositWhite = () => {
    return (
        <>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="24" height="24">
                <text x="32" y="38" fontFamily="Arial" fontSize="24" fill="white" textAnchor="middle" dominantBaseline="middle">$</text>
                <path d="M20 10 h24 a4 4 0 0 1 4 4 v8 a4 4 0 0 1 -4 4 h-24 a4 4 0 0 1 -4 -4 v-8 a4 4 0 0 1 4 -4 z" fill="white" opacity="0.4" />
                <path d="M20 46 h24 a4 4 0 0 0 4 -4 v-8 a4 4 0 0 0 -4 -4 h-24 a4 4 0 0 0 -4 4 v8 a4 4 0 0 0 4 4 z" fill="white" />
                <path d="M50 32 l-5 -5 v3 h-8 v4 h8 v3 l5 -5 z" fill="white" />
            </svg>
        </>
    );
};

export default PendingDepositWhite;