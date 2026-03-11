import { createContext,useState,useEffect } from "react";
import { login, getMe, register} from "./services/auth.api"
export const AuthContext = createContext()

export function AuthProvider({children})
    {
        const [User, setUser] = useState(null)
        const [loading,setLoading] = useState(false)
        
        const handleLogin = async  (email,password)=>{

            setLoading(true)
            try{
                const response = await login(email,password)
                setUser(response.user)
                return response
            }catch(err)
            {
                console.log(err)
            }finally
            {
                setLoading(false)
            }
        }
        const handelRegsiter = async  (username,email,password)=>{
    
            setLoading(true)
            try{
                const response = await register(username,email,password)
                setUser(response.user)
                return response
            }catch(err)
            {
                console.log(err)
            }
            finally{
                setLoading(false)
            }
        }

        return (
            <AuthContext.Provider value={{User,loading,handleLogin,handelRegsiter}}>
                {children}
            </AuthContext.Provider>
        )



    }
