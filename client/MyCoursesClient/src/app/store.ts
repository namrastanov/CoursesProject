// store.ts
import { configureStore } from '@reduxjs/toolkit';
import invoiceReducer from '../pages/InvoicePreviewPageSlice';

export const store = configureStore({
    reducer: {
        invoiceReducer: invoiceReducer,
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;