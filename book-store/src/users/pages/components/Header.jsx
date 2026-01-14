import React, { useState } from "react";
import { FaInstagram } from "react-icons/fa";
import { FaFacebookSquare } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { CiUser } from "react-icons/ci";
import { FaBarsProgress } from "react-icons/fa6";
import { Link } from "react-router-dom";
function Header() {
  const [listStatus, setListStatus] = useState(false);
  return (
    <>
      <div className="grid-cols-3 grid p-3">
        <div className="flex items-center">
          <img
            src="https://images.rawpixel.com/image_png_social_landscape/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDI0LTEyL3Jhd3BpeGVsb2ZmaWNlOV9yZXRyb19sb2dvX2Ffb3Blbl9ib29rX2JsYWNrX2FuZF93aGl0ZV9ub19zcGxhc180YjJlZGVmOC1lMWQwLTRiNzUtODhhMi1hZWY4N2JiZjlkN2IucG5n.png"
            width={"50px"}
            height={"50px"}
            alt="logo"
          />
          <h1 className="text-2xl font-bold ms-2 md:hidden">BookStore</h1>
        </div>
        <div className="md:flex items-center justify-center hidden">
          <h1 className="text-3xl font-bold">Book Store</h1>
        </div>
        <div className="md:flex items-center justify-end hidden">
          <FaInstagram />
          <FaXTwitter />
          <FaFacebookSquare />
          <Link to={"/login"}>
            <button className="border border-black rounded px-3 py-2 ms-3 hover:bg-black hover:text-white">
              <CiUser />
              Login
            </button>
          </Link>
          {/* <div className="relative inline-block text-left">
            <button className="w-full bg-white px-3 py-2 shadow-xs hover:bg-gray-50">
              <img
                src=""
                width={"40px"}
                height={"40px"}
                style={{ borderRadius: "50%" }}
                className="mx-2"
                alt=""
              />
            </button>
            <div className="absolute right-0 z-10 mt-2 w-40 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black/5 focus:outline-hidden">
              <div className="py-1">
                <Link
                  className="block px-4 py-2 text-sm text-gray-700                       "
                  to={"/profile"}
                >
                  Profile
                </Link>
                <button className="block px-4 py-2 text-sm text-gray-700">
                  Logout
                </button>
              </div>
            </div>
          </div> */}
        </div>
      </div>
      <nav className="w-full p-3 bg-black text-white md:flex justify-center items-center">
        <div className="flex justify-between items-center text-2xl md:hidden">
          <button onClick={() => setListStatus(!listStatus)}>
            <FaBarsProgress />
          </button>
          <Link to={"/login"}>
            <button className="border border-black rounded px-3 py-2 ms-3 hover:bg-black hover:text-white">
              <CiUser />
              Login
            </button>
          </Link>
          <div className="relative inline-block text-left">
            <button className="w-full px-3 py-2 bg-gray-500 shadow-xs hover:bg-gray-50 rounded">
              <img
                src=""
                width={"40px"}
                height={"40px"}
                style={{ borderRadius: "50%" }}
                alt="user"
                className="mx-2"
              />
            </button>
            <div className="absolute right-0 z-10 mt-2 w-40 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black/5 focus:outline-hidden">
              <div className="py-1">
                <Link
                  className="block px-4 py-2 text-sm text-gray-700                       "
                  to={"/profile"}
                >
                  Profile
                </Link>
                <button className="block px-4 py-2 text-sm text-gray-700">
                  Logout
                </button>
              </div>
            </div>
          </div>
        </div>
        <ul
          className={
            listStatus
              ? "flex flex-col"
              : "md:flex justify-center items-center hidden"
          }
        >
          <li className="md:mx-4  mt-3 md:mt-0">
            <Link to={"/"}>Home</Link>
          </li>
          <li className="md:mx-4  mt-3 md:mt-0">
            <Link to={"/all-books"}>AllBooks</Link>
          </li>
          <li className="md:mx-4  mt-3 md:mt-0">
            {" "}
            <Link to={"/careers"}>Careers</Link>
          </li>
          <li className="md:mx-4  mt-3 md:mt-0">
            <Link to={"/contact"}>Contact</Link>
          </li>
        </ul>
      </nav>
    </>
  );
}

export default Header;
