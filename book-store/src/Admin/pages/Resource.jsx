import { useState } from "react";
import Adminsidebar from "../components/Adminsidebar";
function Resource() {
  const [bookListStatus, setBookListStatus] = useState(null);
  const [userListStatus, setUserListStatus] = useState(null);
  return (
    <>
      <div className="md:grid grid-cols-5 gap-2">
        <div className="col-span-1">
          <Adminsidebar />
        </div>
        <div className="col-span-4 p-10">
          <h1 className="text-3xl text-center font-bold">All Collections</h1>
          <div className="flex justify-center items-center gap-2 font-medium my-7 text-lg m-3">
            <p
              onClick={() => {
                setBookListStatus(false);
                setUserListStatus(true);
              }}
              className={
                userListStatus
                  ? "text-blue-500 p-4 border-gray-200 border-t border-l border-r rounded cursor-pointer"
                  : "p-4 border-b border-gray-200 cursor-pointer"
              }
            >
              Users
            </p>
            <div className="flex justify-center items-center gap-2 font-medium my-7 text-lg m-3">
              <p
                onClick={() => {
                  setBookListStatus(true);
                  setUserListStatus(false);
                }}
                className={
                  bookListStatus
                    ? "text-blue-500 p-4 border-gray-200 border-t border-l border-r rounded cursor-pointer"
                    : "p-4 border-b border-gray-200 cursor-pointer"
                }
              >
                Books
              </p>
            </div>
            {bookListStatus && (
              <div className="md:grid grid-cols-4 w-full my-5">
                <img src="" width={"100%"} height={"300px"} alt="book" />
                <div className="flex flex-col justify-center items-center mt-4">
                  <p className="text-blue-700 text-lg font-bold">Author</p>
                  <p>Title</p>
                  <p>$44</p>
                  <button className="rounded p-3 border bg-green-700 w-full text-white hover:border-green-600 hover:bg-white hover:text-green-700">
                    Approve
                  </button>
                  <div className="flex justify-end w-full">
                    <img
                      src="https://i.pinimg.com/564x/36/31/e3/3631e37800df5f7da38ed0728da7c24d.jpg"
                      width={"40px"}
                      height={"40px"}
                      alt="Tick-tok"
                    />
                  </div>
                </div>
              </div>
            )}
            {userListStatus && (
              <div className="shadow rounded p-2 m-2 bg-gray-200">
                <p className="text-red-700 font-bold text-md">ID</p>
                <div className="flex items-center mt-3">
                  <img
                    src="https://media.istockphoto.com/id/2186056397/photo/png-attractive-young-brunette-posing-isolated-on-white-background.jpg?s=612x612&w=0&k=20&c=Jc2BZsYNMYklU9syefO6BKZ0uP6gd7iR2ExKqSclM0g="
                    width={"100px"}
                    height={"100px"}
                    style={{ borderRadius: "50%" }}
                    alt="user"
                  />
                  <div className="flex flex-col ml-3 w-full">
                    <p className="text-blue-800 text-lg font-bold">Username</p>
                    <p>Email</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default Resource;
