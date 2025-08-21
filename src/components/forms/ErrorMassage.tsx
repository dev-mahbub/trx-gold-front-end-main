import React from 'react';

const ErrorMassage = ({massage}:any) => {
    return (
        <>
            <p className="text-danger mt-2">
               {massage}
            </p>
        </>
    );
};

export default ErrorMassage;