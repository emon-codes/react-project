import React from "react";
import { Link, NavLink, useLocation } from "react-router";
import Button from "../../components/Button";

const navLinksArr = [
  {
    label: "Home",
    redirectLink: "/",
  },
  {
    label: "About Us",
    redirectLink: "/aboutus",
  },
  {
    label: "Services",
    redirectLink: "#",
  },
  {
    label: "Financing",
    redirectLink: "/financing",
  },
  {
    label: "Blog",
    redirectLink: "/blog",
  },
  {
    label: "Contuct",
    redirectLink: "/contact",
  },
];

const Navbar = () => {
  const location = useLocation().pathname;
  console.log(location);

  return (
    <nav className="h-full w-full py-3 bg-green-900">
      <div className="container flex flex-row justify-between">
        <Link to={"/"}>Logo</Link>
        <ul className="flex flex-row items-center gap-x-4.5">
          {navLinksArr.map((navlink, idx) => {

            const isActive = navlink.redirectLink == location;
            console.log(isActive)
            
            return (
              <li key={idx}>
                <NavLink
                  className={`${isActive ? "text-black font-bold" : "text-primary-gray font-normal leading-[150%] "} 
                  text-base leading-[150%]
                  
                  
                  `} 
                to={navlink.redirectLink}> {navlink.label} </NavLink>
              </li>
            );
          })}
        </ul>
        <Button Btntext={"Book Appointment"} />
      </div>
    </nav>
  );
};

export default Navbar;
