import { generateInterviewReport, getAllInterviewReports, getInterviewReportById , generateResumePdf} from "../Services/interview.api";
import { useContext } from "react";
import { InterviewContext } from "../interview.context";
import { useParams } from "react-router"
import { useEffect } from "react";

export const useInteview = () => {
    const context = useContext(InterviewContext)
    const { interview } = useParams()
   
    

    if (!context) {
        throw new Error("User interview must be used within an interview Provider");

    }

   
    const { loading, setLoading, report, setReport, reports, setReports } = context

    const generateReport = async({ jobDescription, self_description, resume })=>{
        setLoading(true)
        try {
            const response = await generateInterviewReport({ jobDescription, self_description, resume })
            setReport(response.interviewReport)
            // CHANGED: Return the generated report so Home can navigate to its ID.
            return response.interviewReport
        } catch (error) {
            console.log(error);    
            return null
        }finally{
            setLoading(false)
        }
    }

  const getReportById = async (interviewId) => {

        setLoading(true)
        let response = null
        try {
            response = await getInterviewReportById(interviewId)
            setReport(response.interviewReport)
        } catch (error) {
            console.log(error)
        } finally {
            setLoading(false)
        }
        return response.interviewReport
    }

    const getReports = async () => {
        setLoading(true)
        let response = null
        try {
            response = await getAllInterviewReports()
          
            
            setReports(response.interviewReports)
        } catch (error) {
            console.log(error)
        } finally {
            setLoading(false)
        }

        return response.interviewReports
    }




    const getResumePdf = async (interview) =>{
           setLoading(true)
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
            console.log(error)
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


    
    return { loading, report, reports, generateReport, getReportById, getReports, getResumePdf  }

}