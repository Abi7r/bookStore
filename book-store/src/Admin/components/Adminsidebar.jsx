import { IoMdHome } from "react-icons/io";
import { BsCollectionFill } from "react-icons/bs";
import { CiSettings } from "react-icons/ci";
import { Link } from "react-router-dom";
function Adminsidebar() {
  return (
    <div>
      <div className="bg-blue-100 md:min-h-screen mb-4 h-fit md:flex text-center flex-col gap-4 py-10">
        {/* Profile Section - Stack vertically */}
        <div className="flex flex-col items-center pt-10 mt-10 mb-2">
          <img
            src="https://p7.hiclipart.com/preview/922/81/315/stock-photography-computer-icons-user-3d-character-icon-vector-material.jpg"
            style={{ width: "100px", height: "100px", borderRadius: "50%" }}
            alt="admin Profile"
          />
          <h1 className="text-xl font-bold mt-3">admin name</h1>
        </div>

        {/* Navigation Links */}
        <div className="flex flex-col items-center gap-4 mt-5 space-y-4">
          <Link
            to={"/admin-Dashboard"}
            className="flex items-center gap-2 text-lg hover:text-blue-600"
          >
            <IoMdHome />
            <span>Home</span>
          </Link>

          <Link
            to={"/admin-resources"}
            className="flex items-center gap-2 text-lg hover:text-blue-600"
          >
            <BsCollectionFill />
            <span>Collections</span>
          </Link>

          <Link
            to={"/admin-settings"}
            className="flex items-center gap-2 text-lg hover:text-blue-600"
          >
            <CiSettings />
            <span>Settings</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Adminsidebar;
