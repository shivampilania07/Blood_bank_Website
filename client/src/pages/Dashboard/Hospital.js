import React, { useEffect, useState } from "react";
import Layout from "../../components/Shared/Layout/Layout";
import Spinner from "../../components/Shared/Spinner";
import { toast } from "react-toastify";
import API from "../../services/api";
import moment from "moment";

const Hospital = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getHospitals = async () => {
      try {
        setLoading(true);
        const { data } = await API.get("/inventory/get-hospital");
        if (data?.success) {
          setData(data.hospitals || []);
        }
      } catch (error) {
        toast.error(
          error.response?.data?.message || "Failed to fetch hospital records",
        );
      } finally {
        setLoading(false);
      }
    };

    getHospitals();
  }, []);

  return (
    <Layout>
      {loading ? (
        <Spinner />
      ) : (
        <div className="container mt-4">
          <h3 className="mb-3">Hospitals</h3>
          <table className="table">
            <thead>
              <tr>
                <th scope="col">Name</th>
                <th scope="col">Email</th>
                <th scope="col">Phone</th>
                <th scope="col">Address</th>
                <th scope="col">Date</th>
              </tr>
            </thead>
            <tbody>
              {data.length > 0 ? (
                data.map((record) => (
                  <tr key={record._id}>
                    <td>{record.hospitalName}</td>
                    <td>{record.email}</td>
                    <td>{record.phone}</td>
                    <td>{record.address}</td>
                    <td>
                      {moment(record.createdAt).format("DD/MM/YYYY hh:mm A")}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="text-center">
                    No Hospital Records Found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </Layout>
  );
};

export default Hospital;
