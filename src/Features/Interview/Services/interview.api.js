import axios from "axios";


const api = axios.create({
    // CHANGED: Correct the hostname so interview requests reach the local backend.
    baseURL: "https://devesh0804-ai-resume-analyzer-backend.onrender.com", /*http://localhost:3000 https://devesh0804-ai-resume-analyzer-backend.onrender.com */
    withCredentials: true,

})



// ADDED: Let Axios reject API failures so the interview hook can display backend messages.
export const generateInterviewReport = async ({ jobDescription, self_description, resume }) => {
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
}



export const getInterviewReportById = async (interviewId) => {
        const response = await api.get(`/api/interview/report/${interviewId}`)
        return response.data
}

export const getAllInterviewReports = async () =>{
        const response  = await api.get(`/api/interview`) 
        return response.data
}


export const generateResumePdf = async (interviewId) =>{
        const response = await api.post(`/api/interview/resume/pdf/${interviewId}`,null,{
            responseType : "blob"
        })

        return response.data
}
