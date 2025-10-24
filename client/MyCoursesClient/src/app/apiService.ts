import axios from "axios";
import type { InvoicePreviewModel } from "../models/InvoicePreviewModel";
import type { StudentModel } from "../models/StudentModel";
import type { CourseModel } from "../models/CourseModel";

const baseApiUrl = "http://localhost:5173/api";

export interface PostInvoicePreviewModel {
    studentId: string;
    courseId: string;
}

export interface InvoicePreviewResponse {
    invoices: InvoicePreviewModel[]
}

export async function fetchInvoicePreviewAsync(postData: PostInvoicePreviewModel): Promise<InvoicePreviewResponse | null | undefined> {
    const url = `${baseApiUrl}/invoices/preview`;

    try {
        const response = await axios.post<InvoicePreviewResponse>(url, postData);
        console.log('POST request successful:', response.data);
        return response.data;
    } catch (error) {
        if (axios.isAxiosError(error)) {
            console.error('Axios error during POST request:', error.message);
            if (error.response) {
                console.error('Response data:', error.response.data);
                console.error('Response status:', error.response.status);
            }
        } else {
            console.error('Unexpected error during POST request:', error);
        }
        return undefined;
    }
}

export interface StudentListResponse {
    studentList: StudentModel[]
}

export async function fetchStudentsAsync(): Promise<StudentListResponse | null | undefined> {
    const url = `${baseApiUrl}/students`;

    try {
        const response = await axios.get<StudentListResponse>(url);
        console.log('GET fetchStudents request successful:', response.data);
        return response.data;
    } catch (error) {
        if (axios.isAxiosError(error)) {
            console.error('Axios error during GET request:', error.message);
            if (error.response) {
                console.error('Response data:', error.response.data);
                console.error('Response status:', error.response.status);
            }
        } else {
            console.error('Unexpected error during POST request:', error);
        }
        return undefined;
    }
}

export interface CoursesListResponse {
    coursesList: CourseModel[]
}

export async function fetchCoursesAsync(): Promise<CoursesListResponse | null | undefined> {
    const url = `${baseApiUrl}/courses`;

    try {
        const response = await axios.get<CoursesListResponse>(url);
        console.log('GET fetchCourses request successful:', response.data);
        return response.data;
    } catch (error) {
        if (axios.isAxiosError(error)) {
            console.error('Axios error during GET request:', error.message);
            if (error.response) {
                console.error('Response data:', error.response.data);
                console.error('Response status:', error.response.status);
            }
        } else {
            console.error('Unexpected error during POST request:', error);
        }
        return undefined;
    }
}
