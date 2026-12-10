import React from "react";
import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import store from "./redux/store";
import authSlice, { logout } from "./redux/features/auth/authSlice";
import { getDefaultRouteForRole } from "./services/authService";

jest.mock(
  "react-router-dom",
  () => {
    const React = require("react");
    return {
      Routes: ({ children }) => <div>{children}</div>,
      Route: ({ element }) => element,
      Navigate: ({ to }) => <div data-testid={`navigate-${to}`} />,
      Link: ({ to, children, className }) => (
        <a href={to} className={className}>
          {children}
        </a>
      ),
      useNavigate: () => jest.fn(),
      useLocation: () => ({ pathname: "/login" }),
    };
  },
  { virtual: true },
);

import App from "./App";

describe("Blood Bank App", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test("maps each role to its default landing route", () => {
    expect(getDefaultRouteForRole("admin")).toBe("/admin");
    expect(getDefaultRouteForRole("donor")).toBe("/donation");
    expect(getDefaultRouteForRole("hospital")).toBe("/consumer");
    expect(getDefaultRouteForRole("organization")).toBe("/");
  });

  test("logout reducer clears user, token, and error", () => {
    localStorage.setItem("token", "sample-token");
    const initial = {
      loading: false,
      user: { _id: "1", role: "donor" },
      token: "sample-token",
      error: "err",
    };
    const nextState = authSlice.reducer(initial, logout());
    expect(nextState.user).toBeNull();
    expect(nextState.token).toBeNull();
    expect(nextState.error).toBeNull();
    expect(localStorage.getItem("token")).toBeNull();
  });

  test("renders login page when unauthenticated", () => {
    render(
      <Provider store={store}>
        <App />
      </Provider>,
    );
    expect(screen.getByText(/Login Page/i)).toBeInTheDocument();
  });
});
