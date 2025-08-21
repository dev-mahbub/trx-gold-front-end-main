
import { TCustomError } from "@/types";
import { FetchBaseQueryError } from "@reduxjs/toolkit/query";

export const isCustomError = (error: any): error is FetchBaseQueryError & { data: TCustomError } => {
    return (
        error &&
        typeof error === 'object' &&
        'data' in error &&
        typeof error.data === 'object' &&
        'success' in error.data
    );
};