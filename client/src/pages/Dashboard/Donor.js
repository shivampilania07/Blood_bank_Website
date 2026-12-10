import React, { useEffect, useState } from "react";
import Layout from "../../components/Shared/Layout/Layout";
import Spinner from "../../components/Shared/Spinner";
import { toast } from "react-toastify";
import API from "../../services/api";
import moment from "moment";

const Donor = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getDonors = async () => {
      try {
        setLoading(true);
        const { data } = await API.get("/inventory/get-donors");
        if (data?.success) {
          setData(data.donors || []);
        }
      } catch (error) {
        toast.error(
          error.response?.data?.message || "Failed to fetch donor records",
        );
      } finally {
        setLoading(false);
      }
    };

    getDonors();
  }, []);

  return (
    <Layout>
      {loading ? (
        <Spinner />
      ) : (
        <div className="container mt-4">
          <h3 className="mb-3">Donors</h3>
          <table className="table">
            <thead>
              <tr>
                <th scope="col">Name</th>
                <th scope="col">Email</th>
                <th scope="col">Phone</th>
                <th scope="col">Date</th>
              </tr>
            </thead>
            <tbody>
              {data.length > 0 ? (
                data.map((record) => (
                  <tr key={record._id}>
                    <td>
                      {record.name ||
                        (record.organizationName
                          ? `${record.organizationName} (org)`
                          : "N/A")}
                    </td>
                    <td>{record.email}</td>
                    <td>{record.phone}</td>
                    <td>
                      {moment(record.createdAt).format("DD/MM/YYYY hh:mm A")}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="text-center">
                    No Donor Records Found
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

export default Donor;
