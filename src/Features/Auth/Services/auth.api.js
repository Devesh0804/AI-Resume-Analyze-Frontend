import axios from 'axios'


const api = axios.create({
    baseURL :"https://devesh0804-ai-resume-analyzer-backend.onrender.com", /*http://localhost:3000 */
    withCredentials:true
})





export async function register({username, email, password}) {
    try {
        const response = await api.post("/api/auth/register", {
            username, email, password
        })
        return response.data
    } catch (error) {
        console.log(error)
    }
}



export async function login({email , password}){
    try {
       const response = await api.post("/api/auth/login",{
        email , password
       })

       
        
       return response.data
    } catch (error) {
         console.log(error)
    }
}


export async function logout(){
    try {
        const response = await api.get("/api/auth/logout")
        return response.data
    } catch (error) {
         console.log(error)
    }
}


export async function getME(){
    try {
        
        
        const response = await api.get("/api/auth/get-user")
    
        
                return response.data
        

    } catch (error) {
         console.log(error)
    }
}
