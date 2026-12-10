import React, { useState } from "react";
import InputType from "./InputType";
import { Link, useNavigate } from "react-router-dom";
import { handleLogin, handleRegister } from "../../../services/authService";

const Form = ({ formType, submitBtn, formTitle }) => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("donor");
  const [name, setName] = useState("");
  const [organizationName, setOrganizationName] = useState("");
  const [hospitalName, setHospitalName] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [website, setWebsite] = useState("");

  const availableRoles =
    formType === "login"
      ? [
          { value: "donor", label: "Donor", id: "donorRadio" },
          { value: "admin", label: "Admin", id: "adminRadio" },
          {
            value: "organization",
            label: "Organization",
            id: "organizationRadio",
          },
          { value: "hospital", label: "Hospital", id: "hospitalRadio" },
        ]
      : [
          { value: "donor", label: "Donor", id: "donorRadio" },
          {
            value: "organization",
            label: "Organization",
            id: "organizationRadio",
          },
          { value: "hospital", label: "Hospital", id: "hospitalRadio" },
        ];

  return (
    <div>
      <form
        onSubmit={(e) => {
          if (formType === "login") {
            return handleLogin(e, email, password, role, navigate);
          }
          if (formType === "register") {
            return handleRegister(
              e,
              name,
              role,
              email,
              password,
              organizationName,
              hospitalName,
              address,
              phone,
              website,
              navigate,
            );
          }
          return undefined;
        }}
      >
        <h1 className="text-center">{formTitle}</h1>
        <hr />
        <div className="d-flex flex-wrap mb-3">
          {availableRoles.map((item, idx) => (
            <div
              className={`form-check ${idx > 0 ? "ms-2" : ""}`}
              key={item.value}
            >
              <input
                type="radio"
                className="form-check-input"
                name="role"
                id={item.id}
                value={item.value}
                checked={role === item.value}
                onChange={(e) => setRole(e.target.value)}
              />
              <label htmlFor={item.id} className="form-check-label">
                {item.label}
              </label>
            </div>
          ))}
        </div>

        <InputType
          labelText={"Email"}
          labelFor={"forEmail"}
          inputType={"email"}
          name={"email"}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <InputType
          labelText={"Password"}
          labelFor={"forPassword"}
          inputType={"password"}
          name={"password"}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {formType === "register" && (
          <>
            {role === "donor" && (
              <InputType
                labelText={"Name"}
                labelFor={"forName"}
                inputType={"text"}
                name={"name"}
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            )}

            {role === "organization" && (
              <InputType
                labelText={"Organization Name"}
                labelFor={"forOrganizationName"}
                inputType={"text"}
                name={"organizationName"}
                value={organizationName}
                onChange={(e) => setOrganizationName(e.target.value)}
              />
            )}

            {role === "hospital" && (
              <InputType
                labelText={"Hospital Name"}
                labelFor={"forHospitalName"}
                inputType={"text"}
                name={"hospitalName"}
                value={hospitalName}
                onChange={(e) => setHospitalName(e.target.value)}
              />
            )}

            <InputType
              labelText={"Address"}
              labelFor={"forAddress"}
              inputType={"text"}
              name={"address"}
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />
            <InputType
              labelText={"Phone"}
              labelFor={"forPhone"}
              inputType={"text"}
              name={"phone"}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
            <InputType
              labelText={"Website"}
              labelFor={"forWebsite"}
              inputType={"text"}
              name={"website"}
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
            />
          </>
        )}

        <div className="d-flex flex-row justify-content-between align-items-center mt-3">
          {formType === "login" ? (
            <p className="mb-0">
              Not Registered Yet? Register
              <Link to="/register"> Here!</Link>
            </p>
          ) : (
            <p className="mb-0">
              Already a User? Please
              <Link to="/login"> Login!</Link>
            </p>
          )}
          <button className="btn btn-primary" type="submit">
            {submitBtn}
          </button>
        </div>
      </form>
    </div>
  );
};

export default Form;
