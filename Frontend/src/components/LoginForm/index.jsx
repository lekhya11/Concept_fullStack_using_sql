import { useState } from "react";
import { useNavigate } from "react-router-dom"
import Cookies from "js-cookie"


const FormCard = () => {
    const [isSignup, setIsSignup] = useState(false);
    
  const [formData, setFormData] = useState({})
  
  const [loginData, setLoginData] = useState({})

  const navigate = useNavigate()
    
    const onChangedInput = (event) => {
      setFormData({
           ...formData,
            [event.target.name] : event.target.value
        })
    }

   const onSubmitForm = (event) => {
    event.preventDefault()
    console.log(formData)
    
    const Signupmethod = async () => {
      const option = {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)

      }

      const response = await fetch("http://localhost:3004/users/", option)
      const data = await response.json()
      console.log(data)
    } 

    Signupmethod()

   }

   const HandlerMethod = (event) => {
     setLoginData({...loginData,[event.target.name]:event.target.value})
   }
    
   const OnLoginFormsubmitted = (event) => {
     event.preventDefault()
    //  const jwtToken = Cookies.get("JwtToken")
     const fetmethod = async () => {
      const option = {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          // Authorization: `Bearer ${jwtToken}`
        },
        body: JSON.stringify(loginData)

      }

      const response = await fetch("http://localhost:3004/login/", option)
      const data = await response.json()
       console.log(data)
       console.log(response)

       if (response.ok === true) {
          Cookies.set("JwtToken",data.jwtToken,{expires: 30})
          navigate("/" , {replace : true});
       }
    } 

    fetmethod()
    }
  
   

   return (
    <>
      <input
        className="checkbox"
        type="checkbox"
        id="reg-log"
        checked={isSignup}
        onChange={() => setIsSignup(!isSignup)}
      />
      <label htmlFor="reg-log"></label>

      <div className="card-3d-wrap mx-auto">
        <div className={`card-3d-wrapper ${isSignup ? "is-flipped" : ""}`}>
          {/* FRONT - LOGIN */}
           <div className="card-front">
             
            <div className="center-wrap">
              <div className="section text-center">
                 <h4 className="mb-4 pb-3">Log In</h4>
                 <form onSubmit={OnLoginFormsubmitted}>
                <div className="form-group">
                  <input
                    type="text"
                    className="form-style"
                    placeholder="Your Username"
                    autoComplete="off"
                    name="username"
                    onChange = {HandlerMethod}
                  />
                  <i className="input-icon uil uil-user-circle"></i>
                </div>
                <div className="form-group mt-2">
                  <input
                    type="password"
                    className="form-style"
                    placeholder="Your Password"
                    autoComplete="off"
                    name="password"
                    onChange = {HandlerMethod}
                  />
                  <i className="input-icon uil uil-lock-alt"></i>
                </div>
                <button className="btn mt-4" type="submit">Submit</button>
                <p className="mb-0 mt-4 text-center">
                  <a href="#0" className="link">
                    Forgot your password?
                  </a>
                   </p>
                 </form>
              </div>
            </div>
          </div>

          {/* BACK - SIGNUP */}
          <div className="card-back">
            <div className="center-wrap">
              <div className="section text-center">
                <h4 className="mb-4 pb-3">Sign Up</h4>
                <form onSubmit={onSubmitForm}>
                 <div className="form-group">
                    <input
                      type="text"
                      className="form-style"
                      placeholder="Username"
                      required
                      name="username"
                      onChange={onChangedInput}
                    />
                    <i className="input-icon uil uil-user-circle"></i>
                </div>
                <div className="form-group mt-2">
                  <input
                    type="text"
                    className="form-style"
                    placeholder="Name"
                    autoComplete="off"
                    name="name"
                    onChange={onChangedInput}
                  />
                  <i className="input-icon uil uil-user"></i>
                </div>
                <div className="form-group mt-2">
                  <input
                    type="email"
                    className="form-style"
                    placeholder="Your Email"
                    autoComplete="off" 
                    name="email"
                    onChange={onChangedInput}
                  />
                  <i className="input-icon uil uil-at"></i>
                </div>
                <div className="form-group mt-2">
                  <input
                    type="password"
                    className="form-style"
                    placeholder="Your Password"
                    autoComplete="off"
                    name="password"
                    onChange={onChangedInput}
                  />
                  <i className="input-icon uil uil-lock-alt"></i>
                </div>
                <button className="btn mt-4" type="submit">Submit</button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
   );
};

export default FormCard;
