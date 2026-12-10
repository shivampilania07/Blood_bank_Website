import { toast } from "react-toastify";
import { userLogin, userRegister } from "../redux/features/auth/authAction";
import store from "../redux/store";

export const getDefaultRouteForRole = (role) => {
  switch (role) {
    case "admin":
      return "/admin";
    case "donor":
      return "/donation";
    case "hospital":
      return "/consumer";
    case "organization":
    default:
      return "/";
  }
};

export const handleLogin = async (e, email, password, role, navigate) => {
  e.preventDefault();
  const trimmedEmail = email.trim();
  if (!role || !trimmedEmail || !password) {
    toast.error("Please provide all fields");
    return;
  }

  try {
    const data = await store
      .dispatch(userLogin({ email: trimmedEmail, password, role }))
      .unwrap();
    toast.success(data?.message || "Login successful");
    if (navigate) {
      navigate(getDefaultRouteForRole(data?.user?.role), { replace: true });
    }
  } catch (error) {
    toast.error(typeof error === "string" ? error : "Login failed");
  }
};

export const handleRegister = async (
  e,
  name,
  role,
  email,
  password,
  organizationName,
  hospitalName,
  address,
  phone,
  website,
  navigate,
) => {
  e.preventDefault();

  const trimmedEmail = email.trim();
  const trimmedAddress = address.trim();
  const trimmedPhone = phone.trim();

  if (!role || !trimmedEmail || !password || !trimmedAddress || !trimmedPhone) {
    toast.error("Please provide all required fields");
    return;
  }

  if (password.length < 6) {
    toast.error("Password must be at least 6 characters");
    return;
  }

  if (role === "donor" && !name.trim()) {
    toast.error("Please provide your name");
    return;
  }
  if (role === "organization" && !organizationName.trim()) {
    toast.error("Please provide organization name");
    return;
  }
  if (role === "hospital" && !hospitalName.trim()) {
    toast.error("Please provide hospital name");
    return;
  }

  try {
    const data = await store
      .dispatch(
        userRegister({
          name: name.trim(),
          role,
          email: trimmedEmail,
          password,
          organizationName: organizationName.trim(),
          hospitalName: hospitalName.trim(),
          address: trimmedAddress,
          phone: trimmedPhone,
          website: website.trim(),
        }),
      )
      .unwrap();
    toast.success(data?.message || "User Registered Successfully");
    if (navigate) {
      navigate("/login", { replace: true });
    }
  } catch (error) {
    toast.error(typeof error === "string" ? error : "Registration failed");
  }
};
