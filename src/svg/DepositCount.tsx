import React from 'react';

const DepositCount = () => {
    return (
        <>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="24" height="24">
                <circle cx="32" cy="32" r="30" fill="black" stroke="black" strokeWidth="4" opacity="0.4" />
                <text x="32" y="38" fontFamily="Arial" fontSize="24" fill="black" textAnchor="middle" dominantBaseline="middle">$</text>
                <circle cx="48" cy="16" r="12" fill="black" />
                <text x="48" y="22" fontFamily="Arial" fontSize="14" fill="white" textAnchor="middle" dominantBaseline="middle">1</text>
            </svg>
        </>
    );
};

export default DepositCount;