import React, { useState } from "react";
import Header from "./components/Header";
import { FaUserCircle } from "react-icons/fa";
import Edit from "./components/Edit";
function Profile() {
  const [sellStatus, setSellStatus] = useState(false);
  const [bookStatus, setBookStatus] = useState(false);
  const [purchase, setPurchase] = useState(false);

  return (
    <>
      <Header />
      <div style={{ height: "200px" }} className="bg-black"></div>
      <div
        style={{
          height: "230px",
          width: "230px",
          borderRadius: "50%",
          marginLeft: "70px",
          marginTop: "-130px",
        }}
        className="bg-white p-3"
      >
        <img
          src="https://dovercourt.org/wp-content/uploads/2019/11/610-6104451_image-placeholder-png-user-profile-placeholder-image-png.jpg"
          style={{
            height: "230px",
            width: "230px",
            borderRadius: "50%",
          }}
          alt="profile"
        />
      </div>
      <div className="md:flex justify-between px-20 mt-5">
        <div className="flex items-center">
          <h1 className="font-bold md:text-3xl text-2xl">UserName</h1>
          <FaUserCircle className="text-blue-400 ms-3" />
        </div>
        <Edit />
      </div>
      <p className="md:px-20 px-5 text-justify my-5">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestias, quia
        et qui quam deserunt optio beatae quis iste officiis quae aliquam veniam
        corrupti, ipsum iure error nemo earum vitae porro. Quos, fugiat
        perferendis tempore corrupti laboriosam obcaecati mollitia, impedit est
        ab optio quo esse voluptatibus ullam hic possimus fugit laborum nisi
        enim suscipit! Ullam corrupti nam in! Dolorum, voluptates nostrum. Hic
        molestias distinctio doloremque vitae provident officiis nam odit
        temporibus nobis vel odio dolor quis, tempore enim aliquid repudiandae
        architecto libero consequuntur ea voluptatum deleniti cum incidunt
        fugiat. Ullam, assumenda? Reprehenderit sequi, eius porro doloribus
        similique tempore delectus! Rem veniam praesentium soluta illo libero
        aspernatur amet obcaecati, tenetur neque quas, in veritatis voluptate
        maiores aperiam cumque quos iste odit labore.
      </p>
      <div className="md:px-40">
        <div className="flex justify-center items-center gap-2 font-medium my-7 text-lg m-3">
          <p
            onClick={() => {
              setBookStatus(false);
              setSellStatus(true);
              setPurchase(false);
            }}
            className={
              sellStatus
                ? "text-blue-500 p-4 border-gray-200 border-t border-l border-r rounded cursor-pointer"
                : "p-4 border-b border-gray-200 cursor-pointer"
            }
          >
            Sell Book Status
          </p>
          <p
            className={
              bookStatus
                ? "text-blue-500 p-4 border-gray-200 border-t border-l border-r rounded cursor-pointer"
                : "p-4 border-b border-gray-200 cursor-pointer"
            }
            onClick={() => {
              setBookStatus(true);
              setSellStatus(false);
              setPurchase(false);
            }}
          >
            Book status
          </p>
          <p
            className={
              purchase
                ? "text-blue-500 p-4 border-gray-200 border-t border-l border-r rounded cursor-pointer"
                : "p-4 border-b border-gray-200 cursor-pointer"
            }
            onClick={() => {
              setBookStatus(false);
              setSellStatus(false);
              setPurchase(true);
            }}
          >
            Purchase status
          </p>
        </div>
      </div>
      {sellStatus && (
        <>
          <div className="p-10 my-20 mx-5 bg-gray-200"></div>
          <div className="text-center text-2xl font-medium">
            Book deatils
            <div className="md:grid grid-cols-2 mt-10 w-full">
              <div className="px-3">
                <div className="mb-3">
                  <input
                    type="text"
                    placeholder="TItle"
                    className="w-full p-2 rounded placeholer-gray-400 text-black bg-white"
                  />
                </div>
                <div className="mb-3">
                  <input
                    type="text"
                    placeholder="Author"
                    className="w-full p-2 rounded placeholer-gray-400 text-black bg-white"
                  />
                </div>
                <div className="mb-3">
                  <input
                    type="text"
                    placeholder="No.of pages"
                    className="w-full p-2 rounded placeholer-gray-400 text-black bg-white"
                  />
                </div>
                <div className="mb-3">
                  <input
                    type="text"
                    placeholder="image Url"
                    className="w-full p-2 rounded placeholer-gray-400 text-black bg-white"
                  />
                </div>
                <div className="mb-3">
                  <input
                    type="text"
                    placeholder="Price"
                    className="w-full p-2 rounded placeholer-gray-400 text-black bg-white"
                  />
                </div>
                <div className="mb-3">
                  <input
                    type="text"
                    placeholder="Discount Price"
                    className="w-full p-2 rounded placeholer-gray-400 text-black bg-white"
                  />
                </div>
                <div className="mb-3">
                  <textarea
                    type="text"
                    placeholder="Abstract"
                    rows={5}
                    className="w-full p-2 rounded placeholer-gray-400 text-black bg-white"
                  />
                </div>
              </div>
              <div className="px-3">
                <div className="mb-3">
                  <input
                    type="text"
                    placeholder="Publisher"
                    className="w-full p-2 rounded placeholer-gray-400 text-black bg-white"
                  />
                </div>
                <div className="mb-3">
                  <input
                    type="text"
                    placeholder="Language"
                    className="w-full p-2 rounded placeholer-gray-400 text-black bg-white"
                  />
                </div>
                <div className="mb-3">
                  <input
                    type="text"
                    placeholder="ISBN"
                    className="w-full p-2 rounded placeholer-gray-400 text-black bg-white"
                  />
                </div>
                <div className="mb-3">
                  <input
                    type="text"
                    placeholder="Category"
                    className="w-full p-2 rounded placeholer-gray-400 text-black bg-white"
                  />
                </div>
                <div className="mb-3 flex justify-center items-center mt-10">
                  <label htmlFor="bookImage">
                    <input type="file" id="bookImage" />
                    <img
                      src="data:image/png;base64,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"
                      width={"200px"}
                      height={"200px"}
                      alt="book"
                    />
                  </label>
                </div>
              </div>
            </div>
            <div className="p-3 w-full flex md:justify-end justify-center mt-8">
              <button className="py-2 px-3 rounded bg-gray-600 text-white hover:bg-white hover:border hover:text-black">
                Reset
              </button>
              <button className="py-2 px-3 rounded bg-blue-900 text-white ms-3 hover:bg-white hover:border hover:text-blue-600 hover:border-blue-600">
                Submit
              </button>
            </div>
          </div>
        </>
      )}
      {bookStatus && (
        <div className="p-10 my-10 shadow rounded">
          <div className="p-5 rounded mt-4 bg-gray-100">
            <div className="mg:grid grid-cols-[3fr_1fr]">
              <div className="px-4">
                <h1 className="text-2xl">Title</h1>
                <h2 className="text-xl">Author</h2>
                <h3 className="text-lg text-blue-500">Discount price</h3>
                <p className="text-justify">Abstract</p>
                <div className="flex mt-3">
                  <img
                    src="https://pngimg.com/d/approved_PNG13.png"
                    width={"80px"}
                    height={"80px"}
                    alt="Approved icon"
                  />
                  <img
                    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSBQggHc0kFIliAE-3ccFCfTDU3lRwFJgqZA&s"
                    width={"120px"}
                    height={"120px"}
                    alt="SOld icon"
                  />
                </div>
              </div>
            </div>
            <div className="px-4 mt-4 md:mt-0">
              <img src="" className="w-full" alt="book" />
              <div className="mt-4 flex justify-end">
                <button className="py-2 px-3 rounded bg-red-600 text-white ms-3 hover:bg-white hover:border hover:text-red-600 hover:border-red-600">
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      {purchase && (
        <div className="p-10 my-10 shadow rounded">
          <div className="p-5 rounded mt-4 bg-gray-100">
            <div className="mg:grid grid-cols-[3fr_1fr]">
              <div className="px-4">
                <h1 className="text-2xl">Title</h1>
                <h2 className="text-xl">Author</h2>
                <h3 className="text-lg text-blue-500">Discount price</h3>
                <p className="text-justify">Abstract</p>
                <div className="flex mt-3">
                  <img
                    src="https://pngimg.com/d/approved_PNG13.png"
                    width={"80px"}
                    height={"80px"}
                    alt="Approved icon"
                  />
                  <img
                    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSBQggHc0kFIliAE-3ccFCfTDU3lRwFJgqZA&s"
                    width={"120px"}
                    height={"120px"}
                    alt="SOld icon"
                  />
                </div>
              </div>
              <div className="px-4 mt-4 md:mt-0">
                <img src="" className="w-full" alt="book" />
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Profile;
