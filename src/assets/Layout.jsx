import React from "react";
import Footer from "./shared/Footer";
import { Outlet } from "react-router";
import Navbar from "./shared/Navbar";

const Layout = () => {
  return (
    <>
      <Navbar />
      <Outlet />
      <Footer />
    </>
  );
};

export default Layout;
