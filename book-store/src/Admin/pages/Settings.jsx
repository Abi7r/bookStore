import Adminheader from "../components/Adminheader";
import Adminsidebar from "../components/Adminsidebar";
import { FaRegEdit } from "react-icons/fa";
function Settings() {
  return (
    <>
      <Adminheader />
      <div className="grid grid-cols-5 gap-2">
        <div className="col-span-1">
          <Adminsidebar />
        </div>
        <div className="col-span-4">
          <h1 className="text-3xl font-bold text-center my-5">Settings</h1>
          <div className="grid grid-cols-2 gap-5 mx-5 items-center">
            <div>
              <p className="text-justify">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Nisi
                velit eum sunt quidem culpa? Exercitationem obcaecati quidem
                dignissimos deserunt explicabo quas consequatur fugiat dolorum
                quia iusto, doloribus natus optio nam. Officia voluptatibus
                nihil amet debitis nostrum pariatur veniam, vel, provident animi
                quae delectus quam ut. Minus dolorem rerum error sed! Rerum in
                officiis quam exercitationem molestias officia excepturi
                laudantium fugit?
              </p>
              <p className="text-justify mt-5">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Nisi
                velit eum sunt quidem culpa? Exercitationem obcaecati quidem
                dignissimos deserunt explicabo quas consequatur fugiat dolorum
                quia iusto, doloribus natus optio nam. Officia voluptatibus
                nihil amet debitis nostrum pariatur veniam, vel, provident animi
                quae delectus quam ut. Minus dolorem rerum error sed! Rerum in
                officiis quam exercitationem molestias officia excepturi
                laudantium fugit?
              </p>
            </div>
            <div className="rounded bg-blue-100 p-10 flex justify-center items-center flex-col mt-10 md:mt-0">
              <label htmlFor="adminPic" className="mb-3">
                <img
                  src="https://png.pngtree.com/png-vector/20230831/ourmid/pngtree-man-avatar-image-for-profile-png-image_9197908.png"
                  style={{
                    height: "200px",
                    width: "200px",
                    borderRadius: "50%",
                  }}
                  alt="admin Profile"
                />
                <input type="file" className="hidden" id="adminPic" />
                {/* <FaRegEdit
                  style={{ marginLeft: "140px", marginTop: "-100px" }}
                  className="bg-yellow-400 p-2 text-white rounded"
                /> */}
              </label>
              <div className="mb-3 w-full mt-20">
                <input
                  type="text"
                  className="bg-white p-2 border border-gray-200 text-black w-full rounded placeholder-gray-600"
                  placeholder="User name"
                />
              </div>
              <div className="mb-3 w-full ">
                <input
                  type="text"
                  className="bg-white p-2 border border-gray-200 text-black w-full rounded placeholder-gray-600"
                  placeholder="Password"
                />
              </div>
              <div className="mb-3 w-full ">
                <input
                  type="text"
                  className="bg-white p-2 border border-gray-200 text-black w-full rounded placeholder-gray-600"
                  placeholder="Confirm Password"
                />
              </div>
              <div className="my-3 w-full flex justify-evenly">
                <button className="bg-orange-600 text-white px-4 py-2 rounded">
                  Reset
                </button>
                <button className="bg-green-900 text-white px-4 py-2 rounded">
                  Update
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Settings;
