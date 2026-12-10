import React from "react";
import Form from "../../components/Shared/Form/Form";
import { useSelector } from "react-redux";
import Spinner from "../../components/Shared/Spinner";

const Register = () => {
  const { loading } = useSelector((state) => state.auth);
  return (
    <>
      {loading ? (
        <Spinner />
      ) : (
        <div className="row g-0">
          <div className="col-md-8 form-banner">
            <img src="/assets/images/banner2.jpg" alt="registerImage" />
          </div>
          <div className="col-md-4 form-container p-4">
            <Form
              formType={"register"}
              formTitle={"Register Page"}
              submitBtn={"Register"}
            />
          </div>
        </div>
      )}
    </>
  );
};

export default Register;
