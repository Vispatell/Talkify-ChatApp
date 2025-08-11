import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import styled from "styled-components";
import { registerUserThunk } from "../../store/slice/user/user.thunk";
import toast from "react-hot-toast";

const SignUp = () => {

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const {  loading , isAuthenticated } = useSelector((state) => state.user);
  const [SignUpFormData, setSignUpFormData] = useState({
    fullName: "",
    username: "",
    password: "",
    confirmPassword: "",
    gender: "",
  });

  function SignUpFormHandler(e) {
    const { name, value } = e.target;
    setSignUpFormData((prev) => ({ ...prev, [name]: value }));
  }

  function handlerSignUp(e) {
    e.preventDefault();
    if (SignUpFormData.password !== SignUpFormData.confirmPassword) {
      toast.error("Passwords do not match!");
      return;
    }
    dispatch(registerUserThunk(SignUpFormData));
  }

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/");
    }
  }, [isAuthenticated, navigate]);
  return (
    <StyledWrapper>
      <div className="form-container">
        <p className="title">Sign Up</p>
        <form className="form" onSubmit={handlerSignUp}>
          <div className="input-group">
            <label htmlFor="fullname">Full Name</label>
            <input
              type="text"
              name="fullName"
              id="fullname"
              required
              onChange={(e) => SignUpFormHandler(e)}
            />
          </div>
          <div className="input-group">
            <label htmlFor="username">Username</label>
            <input
              type="text"
              name="username"
              id="username"
              required
              onChange={(e) => SignUpFormHandler(e)}
            />
          </div>
          <div className="input-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              name="password"
              id="password"
              required
              onChange={(e) => SignUpFormHandler(e)}
            />
          </div>
          <div className="input-group">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <input
              type="password"
              name="confirmPassword"
              id="confirmPassword"
              required
              onChange={(e) => SignUpFormHandler(e)}
            />
          </div>
          <div className="input-group radio-group">
            <label>Gender</label>
            <div className="radio-options">
              <label>
                <input
                  type="radio"
                  name="gender"
                  value="male"
                  required
                  onChange={(e) => SignUpFormHandler(e)}
                />{" "}
                Male
              </label>
              <label>
                <input
                  type="radio"
                  name="gender"
                  value="female"
                  required
                  onChange={(e) => SignUpFormHandler(e)}
                />{" "}
                Female
              </label>
            </div>
          </div>
          <button className="sign" type="submit">
            {loading ? <i class="fa fa-spinner fa-spin"></i> : "Sign up"}
          </button>
        </form>

        <p className="Login">
          Already have an account?{" "}
          <Link rel="noopener noreferrer" to="/login" className="LoginLink">
            Login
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
    margin-top: 0.75rem;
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

  .radio-options {
    display: flex;
    align-items: center;
    gap: 1rem;
  }

  .radio-options label {
    display: flex;
    gap: 0.5rem;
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

  .Login {
    text-align: center;
    font-size: 0.75rem;
    line-height: 1rem;
    margin-top: 1.5rem;
    color: rgba(156, 163, 175, 1);
  }

  .Login .LoginLink {
    color: rgba(243, 244, 246, 1);
    text-decoration: none;
    font-size: 14px;
  }

  .Login a:hover {
    text-decoration: underline rgba(167, 139, 250, 1);
  }
`;

export default SignUp;
