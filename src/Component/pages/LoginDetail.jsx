import React from 'react'
import { useNavigate } from 'react-router-dom';

const LoginDetail = () => {
        const navigate = useNavigate();

    const handleSubmit = () => {
        // alert("Form submitted!");


        localStorage.setItem("login", true);
        navigate("/");
    }
  return (
    <div className="container mt-5">
        <div className="row justify-content-center">
            <div className="col-lg-6 col-md-8 col-sm-12">
                <div className="card shadow-lg">
                    <div className="card-body">
                        <h3 className="card-title text-center mb-4">Login</h3>

                        <form id="loginForm">
                            <div className="mb-3">
                                <label htmlFor="username" className="form-label">Username</label>
                                <input 
                                    type="text" 
                                    className="form-control" 
                                    id="username" 
                                    placeholder="Enter your username" 
                                    required
                                />
                                <div className="form-text">Please enter your username.</div>
                            </div>
                            <div className="mb-3">
                                <label htmlFor="password" className="form-label">Password</label>
                                <input 
                                    type="password" 
                                    className="form-control" 
                                    id="password" 
                                    placeholder="Enter your password" 
                                    required
                                    minLength={6}

                                
                                />
                                <div className="form-text">Password must be at least 6 characters long.</div>
                            </div>
                            <div className="text-center">
                                <button  type="submit" className="btn btn-primary btn-lg " onClick={handleSubmit}>Login</button>
                               
                                <div id="formFeedback" className="mt-3"></div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    </div>
   
  )
}

export default LoginDetail
