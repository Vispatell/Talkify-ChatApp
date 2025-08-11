import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import styled from "styled-components";
import { useDispatch, useSelector } from "react-redux";
import { loginUserThunk } from "../../store/slice/user/user.thunk";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated, loading } = useSelector((state) => state.user);

  const [loginFormData, setLoginFormData] = useState({
    username: "",
    password: "",
  });

  function LoginFormHandler(e) {
    const { name, value } = e.target;
    setLoginFormData((prev) => ({ ...prev, [name]: value }));
  }

  function handleLogin(e) {
    e.preventDefault();
    dispatch(loginUserThunk(loginFormData));
  }

   useEffect(() => {
     if (isAuthenticated) {
       navigate("/");
     }
   }, [isAuthenticated, navigate]);

  return (
    <StyledWrapper>
      <div className="form-container">
        <p className="title">Login</p>
        <form className="form" onSubmit={handleLogin}>
          <div className="input-group">
            <label htmlFor="username">Username</label>
            <input
              type="text"
              name="username"
              id="username"
              value={loginFormData.username}
              onChange={(e) => LoginFormHandler(e)}
            />
          </div>
          <div className="input-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              name="password"
              id="password"
              value={loginFormData.password}
              onChange={(e) => LoginFormHandler(e)}
            />
          </div>
          <button className="sign" type="submit">
            {loading ? <i className="fa fa-spinner fa-spin"></i> : "Sign in"}
          </button>
        </form>
        <p className="signup">
          Don't have an account?{" "}
          <Link rel="noopener noreferrer" to="/sign-up" className="signupLink">
            Sign up
          </Link>
        </p>
      </div>
    </StyledWrapper>
  );
};

const StyledWrapper = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;

  .form-container {
    width: 400px;
    border-radius: 0.75rem;
    background-color: #1d232a;
    padding: 2rem;
    color: rgba(243, 244, 246, 1);
    box-shadow: 0px 0px 2px white;
  }

  .title {
    text-align: center;
    font-size: 1.5rem;
    line-height: 2rem;
    font-weight: 700;
  }

  .form {
    margin-top: 1.5rem;
  }

  .input-group {
    margin-top: 0.25rem;
    font-size: 0.875rem;
    line-height: 1.25rem;
  }

  .input-group label {
    display: block;
    color: rgba(156, 163, 175, 1);
    margin-bottom: 4px;
  }

  .input-group input {
    width: 100%;
    border-radius: 0.375rem;
    border: 1px solid #495465;
    outline: 0;
    background-color: #1d232a;
    padding: 0.75rem 1rem;
    color: rgba(243, 244, 246, 1);
  }

  .input-group input:focus {
    border-color: rgba(167, 139, 250);
  }

  .signup .signupLink {
    color: rgba(243, 244, 246, 1);
    text-decoration: none;
    font-size: 14px;
  }

  .signup a:hover {
    text-decoration: underline rgba(167, 139, 250, 1);
  }

  .sign {
    display: block;
    width: 100%;
    background-color: rgba(167, 139, 250, 1);
    padding: 0.75rem;
    text-align: center;
    color: rgba(17, 24, 39, 1);
    border: none;
    border-radius: 0.375rem;
    font-weight: 600;
    margin-top: 1.5rem;
  }

  .signup {
    text-align: center;
    font-size: 0.75rem;
    line-height: 1rem;
    margin-top: 1.5rem;
    color: rgba(156, 163, 175, 1);
  }
`;

export default Login;
