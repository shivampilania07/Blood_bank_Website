import React, { useCallback, useEffect, useState } from "react";
import Layout from "../../components/Shared/Layout/Layout";
import Spinner from "../../components/Shared/Spinner";
import moment from "moment";
import { toast } from "react-toastify";
import API from "../../services/api";

const AdminUserList = ({
  title,
  listEndpoint,
  deleteEndpointPrefix,
  dataKey,
  getName,
  entityLabel,
}) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = useCallback(async () => {
    try {
      setLoading(true);
      const res = await API.get(listEndpoint);
      if (res.data?.success) {
        setData(res.data[dataKey] || []);
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          `Failed to load ${entityLabel.toLowerCase()} list`,
      );
    } finally {
      setLoading(false);
    }
  }, [listEndpoint, dataKey, entityLabel]);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete this ${entityLabel}?`,
    );
    if (!confirmed) return;

    try {
      const res = await API.delete(`${deleteEndpointPrefix}/${id}`);
      if (res.data?.success) {
        setData((prev) => prev.filter((item) => item._id !== id));
        toast.success(res.data.message || `${entityLabel} deleted`);
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          `Failed to delete ${entityLabel.toLowerCase()}`,
      );
    }
  };

  return (
    <Layout>
      {loading ? (
        <Spinner />
      ) : (
        <div className="container mt-4">
          <h3 className="mb-3">{title}</h3>
          <table className="table">
            <thead>
              <tr>
                <th scope="col">Name</th>
                <th scope="col">Email</th>
                <th scope="col">Phone</th>
                <th scope="col">Date</th>
                <th scope="col">Action</th>
              </tr>
            </thead>
            <tbody>
              {data.length > 0 ? (
                data.map((record) => (
                  <tr key={record._id}>
                    <td>{getName(record)}</td>
                    <td>{record.email}</td>
                    <td>{record.phone}</td>
                    <td>
                      {moment(record.createdAt).format("DD/MM/YYYY hh:mm A")}
                    </td>
                    <td>
                      <button
                        type="button"
                        className="btn btn-danger"
                        onClick={() => handleDelete(record._id)}
                      >
                        DELETE
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="text-center">
                    No {entityLabel}s Found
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

export default AdminUserList;
