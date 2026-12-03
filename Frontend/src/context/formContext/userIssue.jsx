import { useContext, useState } from "react"
import IssueFormContext from "./userIssue.js"
import axios from "axios"
import { useNavigate } from "react-router-dom";

function IssuesForm({children}){
    const[msg,setMsg] = useState();
    const[loading,setloading] = useState(false);

    const navigate = useNavigate();

    async function issueSubmit(formdata){

        //  console.log("Received in context:", formdata);

        const token = localStorage.getItem("token");
        setloading(true);
        try{
            const response = await axios.post("http://localhost:3000/api/user/issue",formdata,{
                headers:{
                    Authorization: `Bearer ${token}`,
                }
            })
            if(response?.data){
                setMsg({success:response.data.success,message:response.data.message});
            }
            if(response.data.success){
                console.log("2 response",{response1:response?.data?.issue,response2:response?.data?.image});
                navigate('/');
            }
            console.log(msg);

            // write code for ----> show a popup box of error above the formpage 

        }catch(err){
            console.log(err)
            setMsg({success:err.response?.data?.success,message:err.response?.data?.message});
        }finally{
            setloading(false);
        }   
    }

    return(
        <IssueFormContext.Provider value={{issueSubmit,loading,msg}}>
            {children}
        </IssueFormContext.Provider>
    )
}

export const userIssueForm = ()=>{
    return useContext(IssueFormContext);
}

export default IssuesForm;