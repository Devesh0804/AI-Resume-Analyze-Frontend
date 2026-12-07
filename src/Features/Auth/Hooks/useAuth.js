import { useContext, useState } from "react";
import { AuthContext } from "../auth.context";
import { login, register, logout, getME } from "../Services/auth.api";


export const useAuth = () => {
    const context = useContext(AuthContext)
    const { user, setUser, loading, setLoading } = context
    // ADDED: Keep request failures available to the auth forms for inline feedback.
    const [error, setError] = useState("")
    const getErrorMessage = (err, fallback) => err.response?.data?.message || (err.request ? "Unable to reach the server. Check your connection and try again." : fallback)

    const handleLogin = async ({ email, password }) => {
        setLoading(true)
        setError("")
        try {
            const data = await login({ email, password })
            if (!data?.user) throw new Error("Login could not be completed. Please try again.")
            setUser(data.user)
            return true
        } catch (error) {
            setError(getErrorMessage(error, error.message || "Login failed. Please try again."))
            return false

        }
        finally {
            setLoading(false)
        }
    }

    const handleRegister = async ({ email, username, password }) => {
        setLoading(true)
        setError("")
        try {
            const data = await register({ username, email, password })
            if (!data) throw new Error("Registration could not be completed. Please try again.")
            return true
        } catch (error) {
            setError(getErrorMessage(error, error.message || "Registration failed. Please try again."))
            return false

        }
        finally {
            setLoading(false)
        }

    }

    const handleLogout = async () => {
        setLoading(true)
        setError("")
        try {
            const data = await logout()
            setUser(null)
            return true
        } catch (error) {
            setError(getErrorMessage(error, "Logout failed. Please try again."))
            return false

        }
        finally {
            setLoading(false)
        }

    }



    

    return { user, loading, error, handleLogin, handleRegister, handleLogout }
}


    
 
