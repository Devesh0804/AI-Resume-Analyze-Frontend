import axios from "axios";


const api = axios.create({
    // CHANGED: Correct the hostname so interview requests reach the local backend.
    baseURL: "https://devesh0804-ai-resume-analyzer-backend.onrender.com/", /*http://localhost:3000 */
    withCredentials: true,

})



export const generateInterviewReport = async ({ jobDescription, self_description, resume }) => {
    try {
        const formData = new FormData()
        formData.append("jobDescription", jobDescription)
        formData.append("self_description", self_description)
        formData.append("resume", resume)

        const response = await api.post("/api/interview", formData, {
            headers: {
                "Content-Type": "multipart/form-data"
            }
        })

        return response.data
    } catch (error) {
        console.log(error)
    }

}



export const getInterviewReportById = async (interviewId) => {
    try {
     
        
        const response = await api.get(`/api/interview/report/${interviewId}`)
          if(response.error){
             console.log(response.error);
          }
        
        return response.data
    } catch (error) {
        console.log(error)

    }
}

export const getAllInterviewReports = async () =>{
    try {
        const response  = await api.get(`/api/interview`) 
        return response.data
    } catch (error) {
         console.log(error);
         
    }
}


export const generateResumePdf = async (interviewId) =>{
    console.log(interviewId);
    
    try {
        const response = await api.post(`api/interview/resume/pdf/${interviewId}`,null,{
            responseType : "blob"
        })

        return response.data
    } catch (error) {
        console.log(error);
    }
}