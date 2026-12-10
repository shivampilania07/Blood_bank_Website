import React, { useCallback, useEffect, useState } from "react";
import { toast } from "react-toastify";
import Spinner from "../components/Shared/Spinner";
import Layout from "../components/Shared/Layout/Layout";
import Modal from "../components/Shared/modal/Modal";
import API from "../services/api";
import moment from "moment";

const HomePage = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  const getBloodRecords = useCallback(async () => {
    try {
      setLoading(true);
      const { data } = await API.get("/inventory/get-inventory");
      if (data?.success) {
        setData(data.inventory || []);
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to fetch inventory records",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    getBloodRecords();
  }, [getBloodRecords]);

  return (
    <Layout>
      {loading ? (
        <Spinner />
      ) : (
        <div className="container">
          <h4
            className="ms-4"
            data-bs-toggle="modal"
            data-bs-target="#staticBackdrop"
            style={{ cursor: "pointer" }}
          >
            <i className="fa-solid fa-plus text-success py-4"></i> Add Inventory
          </h4>
          <table className="table">
            <thead>
              <tr>
                <th scope="col">Blood Group</th>
                <th scope="col">Inventory Type</th>
                <th scope="col">Quantity (ml)</th>
                <th scope="col">Email</th>
                <th scope="col">Time & Date</th>
              </tr>
            </thead>
            <tbody>
              {data.length > 0 ? (
                data.map((record) => (
                  <tr key={record._id}>
                    <td>{record.bloodGroup}</td>
                    <td>{record.inventoryType.toUpperCase()}</td>
                    <td>{record.quantity} (ml)</td>
                    <td>{record.email}</td>
                    <td>
                      {moment(record.createdAt).format("DD/MM/YYYY hh:mm A")}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="text-center">
                    No Inventory Records Found
                  </td>
                </tr>
              )}
            </tbody>
          </table>

          <Modal onRecordCreated={getBloodRecords} />
        </div>
      )}
    </Layout>
  );
};

export default HomePage;
