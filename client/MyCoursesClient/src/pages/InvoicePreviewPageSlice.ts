import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchInvoicePreviewAsync, fetchStudentsAsync, fetchCoursesAsync } from "../app/apiService";
import type { PostInvoicePreviewModel } from "../app/apiService";
import type { StudentModel } from "../models/StudentModel";
import type { CourseModel } from "../models/CourseModel";
import type { InvoicePreviewModel } from "../models/InvoicePreviewModel";

export interface InvoicePreviewPageState {
    students: StudentModel[] | null | undefined;
    courses: CourseModel[] | null | undefined;
    status: 'idle' | 'loading' | 'succeeded' | 'failed'
    invoices: InvoicePreviewModel[] | null | undefined,
    error: string | null | undefined;
}

const initialState: InvoicePreviewPageState = {
    students: [],
    courses: [],
    status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
    invoices: [],
    error: null,
};

export const fetchStudents = createAsyncThunk(
    'posts/fetchStudents',
    async () => {
        return await fetchStudentsAsync();
    }
);

export const fetchCourses = createAsyncThunk(
    'posts/fetchCourses',
    async () => {
        return await fetchCoursesAsync();
    }
);

export const fetchInvoicePreview = createAsyncThunk(
    'posts/fetchStudents',
    async (request: PostInvoicePreviewModel) => {
        return await fetchInvoicePreviewAsync(request);
    }
);

// Create the slice
const invoiceSlice = createSlice({
    name: 'posts',
    initialState,
    reducers: {
        
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchStudents.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(fetchStudents.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.students = action.payload?.studentList;
            })
            .addCase(fetchStudents.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.error.message;
            })

            .addCase(fetchCourses.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(fetchCourses.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.courses = action.payload?.coursesList;
            })
            .addCase(fetchCourses.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.error.message;
            })

            .addCase(fetchInvoicePreview.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(fetchInvoicePreview.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.invoices = action.payload?.invoices;
            })
            .addCase(fetchInvoicePreview.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.error.message;
            });
    },
});

export default invoiceSlice.reducer;