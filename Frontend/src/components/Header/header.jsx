import React from "react";
import './header.css'
import { NavLink, useLocation } from "react-router-dom";
import { useUser } from "../../context/userProvider.jsx";

function Header() {
    const location = useLocation();

    const{userData,logOut} = useUser();
    console.log(userData)
    return (
        <div className="header">
            <div className="header-left-tag">
                <a href='/' style={{color:"initial",textDecoration:"none"}}>
                <div className="header-brand">
                    <div className="gov-img">
                        <img src="\src\assets\Emblem_of_India_with_transparent_background.png" alt="" />
                    </div>
                    <div className="header-gov_title">
                        <h1>kmc</h1>
                        <p>westbengal government</p>
                    </div>
                </div></a>
                <div className="header-left">
                    <p>citizen portal</p>
                    {location.pathname === '/'?<h1>good morning {userData!=null? userData.name:null}</h1>:<h1>{location.pathname.split("/")[1]}</h1>}
                    
                </div>
            </div>
            <div className="header-right">
                {userData===null?
                <div className="header-login_btn">
                    <a className="signup-link" href="/signup">sign up</a>
                    <a className="login-link" href="/login">login</a>
                </div>:
                <>
                <div className="header-login-profile" style={{borderRadius:"50%",color:"black",backgroundColor:"orange",width:"40px",display:"flex",justifyContent:"center",alignItems:"center",position:"relative",cursor:"pointer",textTransform:"uppercase"}}>{userData.name.charAt(0)}
                        <div className="profile-dropdown-menu">
                            <a href="/profile">profile</a>
                            <a href="/setting">setting</a>
                            <a onClick={logOut}>log out</a>
                        </div>
                </div>
                </>
                }
                <button className="emergency_btn">emergency 112</button>
            </div>
        </div>
    )
}
export default Header;