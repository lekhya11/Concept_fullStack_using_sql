
import FormCard from "../LoginForm";

const LoginPage =()=> {
  return (
    <div className="section">
      <div className="container">
        <div className="row full-height justify-content-center">
          <div className="col-12 text-center align-self-center py-5">
            <div className="section pb-5 pt-5 pt-sm-2 text-center">
              <h6 className="mb-0 pb-3">
                <span>Log In </span>
                <span>Sign Up</span>
              </h6>
              <FormCard />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LoginPage;
