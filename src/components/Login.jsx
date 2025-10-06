import React, { useState } from "react";
import "../CSS/Login.css";
import Logo from '../assets/Logo-Transparent.png';
import { useNavigate } from "react-router-dom";



function Login() {

    const navigate = useNavigate();

        function handleLogin(){
            navigate("/home");
        }
        

    const [action, setAction] = useState("Sign Up");
    return (
        <div>
            <div className="container">
                <div className="logo-container">
                     <img src={Logo} alt="Logo" className="logo" />
                </div>
                <div className="header">
                    <div className="container-title">
                        {action}
                    </div>
                    <div className="underline"></div>
                </div>
                <div className="inputs">
                    <div className="input">
                        <span className="input-text">Username: </span>
                        <input type="text" />
                    </div>
                    <div className="input">
                        <span className="input-text">Email: </span>
                        <input type="email" />
                    </div>
                    <div className="input">
                        <span className="input-text">Password: </span>
                        <input type="password" />
                    </div>
                </div>

                <div className="forgot-password">
                    Forgot password, <span className="blue">click here</span>
                </div>


                <div className="submit-buttons">
                    <button type="submit" className={action === "Login" ? "submit gray" : "submit" } onClick = {() => {setAction("Sign Up")}}> Sign up</button>
                    <button type="submit" className={action === "Sign Up" ? "submit gray" : "submit" } onClick = {() => handleLogin()}> Log in</button>
                </div>
            </div>
        </div>
    );
}
export default Login;
