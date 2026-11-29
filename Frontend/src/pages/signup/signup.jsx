import { useState } from 'react';
import './signup.css'
import { useUser } from '../../context/userProvider.jsx';

function SignUp(){
    const{SignUp,errorMsg} = useUser();

    const[msg,setMsg] = useState();
    const[password,setPassword] = useState({
        createPassword:"",
        confirmPassword:""
    })
    const[data,setData] = useState({
        name:"",
        email:"",
        password:""
    })
    function handleOnChange(e) {
        const { name, value } = e.target;
        setData((prev) => ({
            ...prev,
            [name]: value,
        }))
    }
        function handlePassword(e) {
        const { name, value } = e.target;
        setPassword((prev) => ({
            ...prev,
            [name]: value,
        }))
    }

    async function handleSubmit(e){
        e.preventDefault();
        if(password.createPassword!=password.confirmPassword){
            setMsg("Password not matched");
            return;
        }
        
       const finalData = {
        ...data,
        password:password.createPassword
       }

        setMsg("matched");
        console.log(finalData);

        await SignUp(finalData)
    }

    return(
        <div className="login-signup-container">
            <div className="login-signup-content">
                <input type="text" onChange={handleOnChange} name='name' value={data.name} placeholder='Username' required/>
                <input type="email" onChange={handleOnChange} name='email' value={data.email} placeholder='Email' required/>
                <input type="password" onChange={handlePassword} name='createPassword' value={password.createPassword} placeholder='create password' required/>
                <input type="password" onChange={handlePassword} name='confirmPassword' value={password.confirmPassword} placeholder='confirm password' required/>
                {msg!==null?<p>{msg}</p>:null}
                <button type='submit' onClick={handleSubmit}>submit</button>
                {errorMsg!==null?<p>{errorMsg.message}</p>:null}
            </div>
        </div>
    )
}
export default SignUp;