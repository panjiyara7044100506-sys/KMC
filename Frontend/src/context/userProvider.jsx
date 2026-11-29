import { useContext, useEffect, useState } from "react";
import UserContext from "./userContext.js";
import axios from "axios";
import { useNavigate } from "react-router-dom";


function UserProvider({children}){
    const navigate = useNavigate();

    const[userData,setUserData] = useState(null);
    const[loading,setloading] = useState(false);
    const [errorMsg, setErrorMsg] = useState(null);

    useEffect(()=>{
        async function restoreUser(){
            const token = localStorage.getItem("token");
            try{
                if(!token){
                setUserData(null);
                setloading(false);
                return;
            }

            const response = await axios.get("http://localhost:3000/api/users/restoreuser",{    
                headers:{
                    Authorization:`Bearer ${token}`
                }
            })
            setUserData(response.data.user);
            }catch(error){
                localStorage.removeItem("token");
                setUserData(null);
            }finally{
                setloading(false);
            }
        }
        restoreUser();  
    },[])

    async function logIn(data) {
        try {
            const result = await axios.post("http://localhost:3000/api/users/login", data)
            setloading(true)
            if (result.data.success) {
                setUserData(result.data.user)
                navigate('/');

                localStorage.setItem("token", result.data.token);
                
            }
        } catch (error) {
            setErrorMsg({ success: error.response.data.success, message: error.response.data.message });
        } finally {
            setloading(false);
        }
    }

    function logOut(){
        localStorage.removeItem("token");
        setUserData(null);
    }
    
    async function SignUp(data){
        try{
            const result = await axios.post("http://localhost:3000/api/users/user/new_user",data);
            setloading(true);
            if(result.data.success){
                setUserData(result.data.user);
                navigate('/');

                localStorage.setItem("token",result.data.token);
                console.log(result.data.user)
            }else{
                setErrorMsg({
                    success:false,
                    message:result.data.message
                })
            }
        }catch(err){
            setErrorMsg({message:err.response?.data?.message || err.message})
            console.log(err)
        }finally{
            setloading(false);
        }
    }
    return(
        <UserContext.Provider value={{userData,setUserData,logOut,loading,setloading,logIn,errorMsg,SignUp}}>
            {children}
        </UserContext.Provider>
    )
}
export const useUser= () =>{
    return useContext(UserContext);
}
export default UserProvider;