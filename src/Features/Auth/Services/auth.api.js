import axios from 'axios'


const api = axios.create({
    baseURL :"https://devesh0804-ai-resume-analyzer-backend.onrender.com", /*http://localhost:3000  https://devesh0804-ai-resume-analyzer-backend.onrender.com*/
    withCredentials:true
})

// ADDED: Let Axios reject failed requests so auth hooks can show the API's message in the form.


export async function register({username, email, password}) {
    const response = await api.post("/api/auth/register", { username, email, password })
    return response.data
}



export async function login({email , password}){
       const response = await api.post("/api/auth/login",{
        email , password
       })

       
        
       return response.data
}


export async function logout(){
        const response = await api.get("/api/auth/logout")
        return response.data
}


export async function getME(){
        const response = await api.get("/api/auth/get-user")
                return response.data
}
