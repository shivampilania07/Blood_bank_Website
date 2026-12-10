import React, { useEffect, useState } from "react";
import Layout from "../../components/Shared/Layout/Layout";
import Spinner from "../../components/Shared/Spinner";
import moment from "moment";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
import API from "../../services/api";

const OrganizationPage = () => {
  const { user } = useSelector((state) => state.auth);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getOrganizations = async () => {
      if (!user?.role) return;
      try {
        setLoading(true);
        const endpoint =
          user.role === "donor"
            ? "/inventory/get-organization"
            : user.role === "hospital"
              ? "/inventory/get-organization-for-hospital"
              : null;

        if (!endpoint) return;

        const { data } = await API.get(endpoint);
        if (data?.success) {
          setData(data.organizations || []);
        }
      } catch (error) {
        toast.error(
          error.response?.data?.message ||
            "Failed to fetch organization records",
        );
      } finally {
        setLoading(false);
      }
    };

    getOrganizations();
  }, [user?.role]);

  return (
    <Layout>
      {loading ? (
        <Spinner />
      ) : (
        <div className="container mt-4">
          <h3 className="mb-3">Organizations</h3>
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
                    <td>{record.organizationName}</td>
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
                    No Organization Records Found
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

export default OrganizationPage;
