import { useEffect, useState } from "react"
import { useSelector, useDispatch } from "react-redux";
import { fetchStudents, fetchCourses, fetchInvoicePreview } from "./InvoicePreviewPageSlice";
import { useAppSelector, useAppDispatch } from "../app/hooks";
import type { PostInvoicePreviewModel } from "../app/apiService";


function InvoicePreviewPage() {
    const selectedStudentId = useState("");
    const selectedCouseId = useState("");

    const dispatch = useAppDispatch();
    const posts = useAppSelector((state) => state.invoiceReducer);

    useEffect(() => {
        dispatch(fetchStudents());
        dispatch(fetchCourses());
    }, []);

    function loadInvoices() {
        const request = {
            courseId: selectedCouseId,
            student: selectedStudentId 
        }
        dispatch(fetchStudents(request));
    }

    return (
        <>
            <h1>Invoice preview</h1>
        </>
    )
}

export default InvoicePreviewPage;
