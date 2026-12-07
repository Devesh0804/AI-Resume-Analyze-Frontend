import { generateInterviewReport, getAllInterviewReports, getInterviewReportById , generateResumePdf} from "../Services/interview.api";
import { useContext } from "react";
import { InterviewContext } from "../interview.context";
import { useParams } from "react-router"
import { useEffect } from "react";
import { useState as useErrorState } from "react";

export const useInteview = () => {
    const context = useContext(InterviewContext)
    const { interview } = useParams()
   
    

    if (!context) {
        throw new Error("User interview must be used within an interview Provider");

    }

   
    const { loading, setLoading, report, setReport, reports, setReports } = context
    // ADDED: Surface API, report, and PDF failures to the existing pages.
    const [error, setError] = useErrorState("")
    // ADDED: PDF endpoints return errors as Blob; decode those API messages as JSON too.
    const getErrorMessage = async (err, fallback) => {
        let message = err.response?.data?.message
        if (!message && err.response?.data instanceof Blob) {
            try { message = JSON.parse(await err.response.data.text()).message } catch { /* Keep the safe fallback below. */ }
        }
        return message || (err.request ? "Unable to reach the server. Check your connection and try again." : fallback)
    }

    const generateReport = async({ jobDescription, self_description, resume })=>{
        setLoading(true)
        setError("")
        try {
            const response = await generateInterviewReport({ jobDescription, self_description, resume })
            setReport(response.interviewReport)
            // CHANGED: Return the generated report so Home can navigate to its ID.
            return response.interviewReport
        } catch (error) {
            setError(await getErrorMessage(error, "Could not generate the report. Please try again."))
            return null
        }finally{
            setLoading(false)
        }
    }

  const getReportById = async (interviewId) => {

        setLoading(true)
        setError("")
        let response = null
        try {
            response = await getInterviewReportById(interviewId)
            if (!response?.interviewReport) throw new Error("This interview report could not be found.")
            setReport(response.interviewReport)
        } catch (error) {
            setError(await getErrorMessage(error, error.message || "Could not load this report. Please try again."))
        } finally {
            setLoading(false)
        }
        return response?.interviewReport ?? null
    }

    const getReports = async () => {
        setLoading(true)
        setError("")
        let response = null
        try {
            response = await getAllInterviewReports()
          
            
            setReports(response?.interviewReports ?? [])
        } catch (error) {
            setError(await getErrorMessage(error, "Could not load your reports. Please refresh and try again."))
        } finally {
            setLoading(false)
        }

        return response?.interviewReports ?? []
    }




    const getResumePdf = async (interview) =>{
           setLoading(true)
           setError("")
        let response = null
        console.log(interview);
        
        try {
            response = await generateResumePdf(interview)
            const url = window.URL.createObjectURL(new Blob([ response ], { type: "application/pdf" }))
            const link = document.createElement("a")
            link.href = url
            link.setAttribute("download", `resume_${interview}.pdf`)
            document.body.appendChild(link)
            link.click()
        }
      
        catch (error) {
            setError(await getErrorMessage(error, "Could not create the PDF. Please try again."))
        } finally {
            setLoading(false)
        }
    }
    

    
     useEffect(() => {
        if (interview) {
            getReportById(interview)
        } else{
            getReports()
        }
    }, [ interview ])


    
    return { loading, report, reports, error, generateReport, getReportById, getReports, getResumePdf  }

}
