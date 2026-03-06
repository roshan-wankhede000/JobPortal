import React, { useState } from "react";
import axios from 'axios'
import "bootstrap/dist/css/bootstrap.min.css";

function Register() {
    let [user, setUser] = useState({
        username:"",
        email:"",
        password:"",
        role:"",
    })

    let handleChange = async(e)=>{
        let {name,value,type,files} = e.target

        setUser((pre)=>{
            return{
                ...pre,
                [name]:value
            }
        })
    }

    let handleSubmit = async(e)=>{
        e.preventDefault()

        let data = new FormData()

        data.append("username",user.username)
        data.append("email",user.email)
        data.append("password",user.password)
        data.append("role",user.role)

        let res = await axios.post("http://localhost:8000/api/userRegister", data,{
            withCredentials:true
        })

        alert(res.data.massage)
        console.log(res.data);
        
    }


  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow">
            <div className="card-header text-center bg-primary text-white">
              <h4>Register Form</h4>
            </div>
            <div className="card-body">
              <form onSubmit={handleSubmit}>
                
                {/* Username */}
                <div className="mb-3">
                  <label className="form-label">Username</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter username"
                    name="username"
                    value={user.username}
                    onChange={handleChange}
                  />
                </div>

                {/* Email */}
                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    className="form-control"
                    placeholder="Enter email"
                    name="email"
                    value={user.email}
                    onChange={handleChange}
                  />
                </div>

                {/* Password */}
                <div className="mb-3">
                  <label className="form-label">Password</label>
                  <input
                    type="password"
                    className="form-control"
                    placeholder="Enter password"
                    name="password"
                    value={user.password}
                    onChange={handleChange}
                    autoComplete="password"
                  />
                </div>

                {/* Gender */}
                <div className="mb-3">
                  <label className="form-label d-block">I Am</label>
                  <div className="form-check form-check-inline">
                    <input
                      className="form-check-input"
                      type="radio"
                      name="role"
                      id="role"
                    value="recruiter"
                    onChange={handleChange}
                    />
                    <label className="form-check-label" htmlFor="male">
                      Recruiter
                    </label>
                  </div>

                  <div className="form-check form-check-inline">
                    <input
                      className="form-check-input"
                      type="radio"
                      name="role"
                      id="jobseeker"
                    value="jobseeker"
                    onChange={handleChange}
                    />
                    <label className="form-check-label" htmlFor="female">
                      jobseeker
                    </label>
                  </div>
                </div>

                {/* Submit Button */}
                <div className="d-grid">
                  <button type="submit" className="btn btn-primary">
                    Register
                  </button>
                </div>

              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;