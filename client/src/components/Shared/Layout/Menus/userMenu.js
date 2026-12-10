export const userMenu = [
  {
    name: "Inventory",
    path: "/",
    icon: "fa-solid fa-warehouse",
    roles: ["organization"],
  },
  {
    name: "Donor",
    path: "/donor",
    icon: "fa-solid fa-hand-holding-medical",
    roles: ["organization"],
  },
  {
    name: "Hospital",
    path: "/hospital",
    icon: "fa-solid fa-hospital",
    roles: ["organization"],
  },
  {
    name: "Admin Home",
    path: "/admin",
    icon: "fa-solid fa-gauge",
    roles: ["admin"],
  },
  {
    name: "Donor List",
    path: "/donor-list",
    icon: "fa-solid fa-users",
    roles: ["admin"],
  },
  {
    name: "Hospital List",
    path: "/hospital-list",
    icon: "fa-solid fa-hospital",
    roles: ["admin"],
  },
  {
    name: "Organization List",
    path: "/org-list",
    icon: "fa-solid fa-building-ngo",
    roles: ["admin"],
  },
  {
    name: "Consumer",
    path: "/consumer",
    icon: "fa-solid fa-building-flag",
    roles: ["hospital"],
  },
  {
    name: "Donation",
    path: "/donation",
    icon: "fa-solid fa-droplet",
    roles: ["donor"],
  },
  {
    name: "Organization",
    path: "/organization",
    icon: "fa-solid fa-building-ngo",
    roles: ["donor", "hospital"],
  },
];
