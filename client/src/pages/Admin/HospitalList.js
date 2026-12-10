import React from "react";
import AdminUserList from "./AdminUserList";

const HospitalList = () => (
  <AdminUserList
    title="Hospital List"
    listEndpoint="/admin/hospital-list"
    deleteEndpointPrefix="/admin/delete-hospital"
    dataKey="hospitalData"
    getName={(record) => record.hospitalName || "N/A"}
    entityLabel="Hospital"
  />
);

export default HospitalList;
