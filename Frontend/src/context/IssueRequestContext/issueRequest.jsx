import { useContext, useEffect } from "react";
import IssueRequestContext from "./issueRequest.js";

function IssueRequest({children}){
    useEffect(()=>{

    },[])
    return(
        <IssueRequestContext.Provider>
            {children}
        </IssueRequestContext.Provider>
    )
}

export const useUserIssues = ()=>{
    return useContext(IssueRequestContext);
}
export default IssueRequest;