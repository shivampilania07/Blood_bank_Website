import React from "react";
import AdminUserList from "./AdminUserList";

const DonorList = () => (
  <AdminUserList
    title="Donor List"
    listEndpoint="/admin/donor-list"
    deleteEndpointPrefix="/admin/delete-donor"
    dataKey="donorData"
    getName={(record) => record.name || "N/A"}
    entityLabel="Donor"
  />
);

export default DonorList;
