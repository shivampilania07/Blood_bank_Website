import React, { useRef, useState } from "react";
import { toast } from "react-toastify";
import InputType from "../Form/InputType";
import API from "../../../services/api";

const Modal = ({ onRecordCreated }) => {
  const [inventoryType, setInventoryType] = useState("in");
  const [bloodGroup, setBloodGroup] = useState("");
  const [quantity, setQuantity] = useState("");
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const closeBtnRef = useRef(null);

  const resetForm = () => {
    setInventoryType("in");
    setBloodGroup("");
    setQuantity("");
    setEmail("");
  };

  const handleModalSubmit = async () => {
    const trimmedEmail = email.trim();
    const numericQuantity = Number(quantity);

    if (!bloodGroup || !trimmedEmail || !quantity) {
      toast.error("Please provide all fields");
      return;
    }

    if (!Number.isFinite(numericQuantity) || numericQuantity <= 0) {
      toast.error("Quantity must be greater than 0");
      return;
    }

    try {
      setSubmitting(true);
      const { data } = await API.post("/inventory/create-inventory", {
        email: trimmedEmail,
        inventoryType,
        bloodGroup,
        quantity: numericQuantity,
      });

      if (data?.success) {
        toast.success(data.message || "New Record Created");
        resetForm();
        closeBtnRef.current?.click();
        if (onRecordCreated) {
          await onRecordCreated();
        }
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          error.message ||
          "Failed to create inventory record",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="modal fade"
      id="staticBackdrop"
      data-bs-backdrop="static"
      data-bs-keyboard="false"
      tabIndex={-1}
      aria-labelledby="staticBackdropLabel"
      aria-hidden="true"
    >
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            <h1 className="modal-title fs-5" id="staticBackdropLabel">
              Manage Blood Record
            </h1>
            <button
              ref={closeBtnRef}
              type="button"
              className="btn-close"
              data-bs-dismiss="modal"
              aria-label="Close"
            />
          </div>
          <div className="modal-body">
            <div className="d-flex mb-3">
              Blood Type: &nbsp;
              <div className="form-check ms-3">
                <input
                  type="radio"
                  id="inventoryInRadio"
                  name="inventoryType"
                  value="in"
                  checked={inventoryType === "in"}
                  onChange={(e) => setInventoryType(e.target.value)}
                  className="form-check-input"
                />
                <label htmlFor="inventoryInRadio" className="form-check-label">
                  IN
                </label>
              </div>
              <div className="form-check ms-3">
                <input
                  type="radio"
                  id="inventoryOutRadio"
                  name="inventoryType"
                  value="out"
                  checked={inventoryType === "out"}
                  onChange={(e) => setInventoryType(e.target.value)}
                  className="form-check-input"
                />
                <label htmlFor="inventoryOutRadio" className="form-check-label">
                  OUT
                </label>
              </div>
            </div>

            <div className="mb-2">
              <label htmlFor="bloodGroupSelect" className="form-label">
                Blood Group
              </label>
              <select
                id="bloodGroupSelect"
                className="form-select"
                aria-label="Blood Group"
                value={bloodGroup}
                onChange={(e) => setBloodGroup(e.target.value)}
              >
                <option value="">Select Blood Group</option>
                <option value="O+">O+</option>
                <option value="O-">O-</option>
                <option value="AB+">AB+</option>
                <option value="AB-">AB-</option>
                <option value="A+">A+</option>
                <option value="A-">A-</option>
                <option value="B+">B+</option>
                <option value="B-">B-</option>
              </select>
            </div>

            <InputType
              labelText={
                inventoryType === "in" ? "Donor Email" : "Hospital Email"
              }
              labelFor={"inventoryEmail"}
              inputType={"email"}
              name={"email"}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <InputType
              labelText={"Quantity (ml)"}
              labelFor={"quantity"}
              inputType={"number"}
              name={"quantity"}
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
            />
          </div>
          <div className="modal-footer">
            <button
              type="button"
              className="btn btn-secondary"
              data-bs-dismiss="modal"
            >
              Close
            </button>
            <button
              type="button"
              className="btn btn-primary"
              disabled={submitting}
              onClick={handleModalSubmit}
            >
              {submitting ? "Submitting..." : "Submit"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Modal;
