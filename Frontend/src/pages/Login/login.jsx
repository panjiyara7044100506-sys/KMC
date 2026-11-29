import React, { useEffect, useState } from "react";
import './login.css'
import axios from 'axios';
import { useNavigate } from "react-router-dom";
import { useUser } from "../../context/userProvider.jsx";


function Login() {
    // const navigate = useNavigate();
    const {loading,logIn,errorMsg} = useUser();

    const [data, setData] = useState({
        email: "",
        password: ""
    })
    function handleOnChange(e) {
        const { name, value } = e.target;
        setData((prev) => ({
            ...prev,
            [name]: value,
        }))
    }
    
    return (
        <div className="login-signup-container">
            <div className="login-signup-content">
                {loading ? <div className="loader"></div> : null}
                <label htmlFor="email">
                    <input type="email" name="email" value={data.email} onChange={handleOnChange} placeholder="Email"/>
                </label>
                <label htmlFor="pasword">
                    <input type="password" name="password" value={data.password} onChange={handleOnChange} placeholder="Password"/>
                </label>
                <label htmlFor="submit"><button onClick={()=>logIn(data)}>login</button></label>
                {errorMsg !== null ? <p>{errorMsg.message}</p> : null}
            </div>
        </div>
    )
}
export default Login;