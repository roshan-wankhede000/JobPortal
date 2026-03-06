import { useState } from "react";
import axios from "axios"
import { useNavigate } from "react-router-dom";

function Login(params) {

    let navigate = useNavigate()

    let [email, setEmail] = useState("")
    let [password, setPassword] = useState("")

    let handleSubmit = async(e)=>{
        e.preventDefault()
        let userData = {email,password}
        let res = await axios.post("http://localhost:8000/api/userLogin",userData,{
          withCredentials:true
        })
        if (res.data.message == 'invalied Credentials' || res.data.message == 'you are not registered with use please Register.') {
          alert(res.data.message)
          navigate("/login")
        }else{
          localStorage.setItem("user", res.data.token);
          localStorage.setItem("role", res.data.role);
           navigate("/")
        }
        setEmail("")
        setPassword("")
    }
    
  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-5">

          <div className="card shadow">
            <div className="card-header bg-primary text-white text-center">
              <h4>Login</h4>
            </div>

            <div className="card-body">
              <form onSubmit={handleSubmit}>

                {/* Email */}
                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    className="form-control"
                    placeholder="Enter email"
                    name="email"
                    value={email}
                    onChange={(e)=>setEmail(e.target.value)}
                    autoComplete="email"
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
                    value={password}
                    onChange={(e)=>setPassword(e.target.value)}
                    autoComplete="current-password"
                  />
                </div>

                {/* Remember Me */}
                <div className="mb-3 form-check">
                  <input type="checkbox" className="form-check-input" />
                  <label className="form-check-label">Remember me</label>
                </div>

                {/* Submit */}
                <div className="d-grid">
                  <button type="submit" className="btn btn-primary">
                    Login
                  </button>
                </div>

              </form>
            </div>

            <div className="card-footer text-center">
              <small>
                Don’t have an account? <a href="/register">Register</a>
              </small>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};

export default Login;
