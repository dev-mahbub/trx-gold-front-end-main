import React from 'react';

const ErrorMassageTwo = ({massage}:any) => {
    return (
        <>
            <p className="text-warning">
               {massage}
            </p>
        </>
    );
};

export default ErrorMassageTwo;