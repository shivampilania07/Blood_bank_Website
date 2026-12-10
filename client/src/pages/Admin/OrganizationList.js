import React from "react";
import AdminUserList from "./AdminUserList";

const OrganizationList = () => (
  <AdminUserList
    title="Organization List"
    listEndpoint="/admin/org-list"
    deleteEndpointPrefix="/admin/delete-org"
    dataKey="orgData"
    getName={(record) => record.organizationName || "N/A"}
    entityLabel="Organization"
  />
);

export default OrganizationList;
