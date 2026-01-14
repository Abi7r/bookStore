import { useState } from "react";
import { CiUser } from "react-icons/ci";
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
function Auth({ register }) {
  const [viewPasswordStatus, setViewPasswordStatus] = useState(false);
  return (
    <>
      <div className="min-h-screen flex justify-center items-center flex-col bg-[url('https://images.unsplash.com/photo-1665505715435-7e9337ffbf2e?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=764')] bg-cover bg-center">
        <div className="p-10">
          <h1 className="text-3xl text-white text-center font-bold">
            Book store
          </h1>
          <div className="bg-black text-white p-5 flex flex-col justify-center items-center my-5">
            <div
              style={{ width: "100px", height: "100px", borderRadius: "50%" }}
              className="border mb-5 flex justify-center items-center"
            >
              <CiUser className="text-3xl" />
            </div>
            <h1 className="text-2xl">{register ? "Register" : "Login"}</h1>
            <form action="" className="my-5 w-full">
              {register && (
                <input
                  type="text"
                  placeholder="Username"
                  className="bg-white p-3 w-full rounded placeholder-gray-500 my-5 text-black"
                />
              )}
              <input
                type="text"
                placeholder="Email ID"
                className="bg-white p-3 w-full rounded placeholder-gray-500 my-5 text-black"
              />
              <div className="flex items-center">
                <input
                  placeholder="password"
                  type={viewPasswordStatus ? "text" : "password"}
                  className="bg-white p-2 w-full rounded placeholder-gray-500 mb-3 text-black"
                />
                {!viewPasswordStatus ? (
                  <FaEye
                    onClick={() => setViewPasswordStatus(!viewPasswordStatus)}
                    className="text-gray-500 cursor-pointer"
                    style={{ mariginLeft: "-30px" }}
                  />
                ) : (
                  <FaEyeSlash
                    onClick={() => setViewPasswordStatus(!viewPasswordStatus)}
                    className="text-gray-500 cursor-pointer"
                    style={{ mariginLeft: "-30px" }}
                  />
                )}
              </div>
              <div className="flex justify-between mb-5">
                <p className="text-xs text-orange-300">
                  Never share your password with others
                </p>
                <button className="text-xs underline">Forget password?</button>
              </div>
              <div className="text-center">
                {register ? (
                  <button className="bg-green-700 p-2 w-full rounded">
                    Register
                  </button>
                ) : (
                  <button className="bg-green-700 p-2 w-full rounded">
                    Login
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default Auth;
