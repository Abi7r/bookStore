import Header from "./components/Header";
import { IoChevronBackCircle } from "react-icons/io5";
import Footer from "./components/Footer";
import { FaEye } from "react-icons/fa";
import { useState } from "react";
import { Button, Modal, ModalBody, ModalHeader } from "flowbite-react";
import { CiCamera } from "react-icons/ci";

function ViewBook() {
  const [openModal, setOpenModal] = useState(false);
  return (
    <div>
      <Header />
      <div className="md:m-10 m-5">
        <div className="border p-5 border-gray-200 shadow">
          <div className="md:grid grid-cols-10 gap-x-10">
            <div className="col-span-1">
              <img src="imageUrl" className="w-full" alt="book" />
            </div>
            <div className="col-span-3">
              <div className="flex justify-between mt-5 md:mt-0">
                <h1 className="Title text-xl font-bold">Title</h1>
                <button className="text-gray-400">
                  <FaEye />
                </button>
              </div>
              <p className="my-3 text-blue-700">Author</p>
              <div className="md:grid grid-cols-2 gap-5 my-10">
                <p className="font-bold">Publisher:</p>
                <p className="font-bold">Language</p>
                <p className="font-bold">No.of pages</p>
                <p className="font-bold">Seller mail</p>
                <p className="font-bold">Real Price:</p>
                <p className="font-bold">ISBN:</p>
                <p className="font-bold">Category:</p>
              </div>
              <div className="md:my-10 my-4">
                <p className="font-bold text-lg ">Abstract</p>
              </div>
              <div className="flex justify-end">
                <Link
                  to={"/all-books"}
                  className="bg-blue-900 text-white"
                  p-2
                  rounded
                >
                  <IoChevronBackCircle className="me-3" />
                  Back
                </Link>
                <Button className="bg-green-900 text-white p-2 ms-5 rounded">
                  Buy $455
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Modal */}
      <Modal show={openModal} onClose={() => setOpenModal(false)}>
        <ModalHeader>Terms of Service</ModalHeader>
        <ModalBody>
          <div className="space-y-6">
            <div className="flex">
              <p className="text-blue-600">
                <CiCamera className="me-2" />
                camera click of the book in the hand of the seller
              </p>
            </div>
            <div className="md:flex flex-wrap my-4 overflow-y-auto">
              <img
                src="data:image/jpeg;base64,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"
                width={"250px"}
                height={"250px"}
                alt=""
                className="mx-2 md:mb-0 mb-2"
              />
            </div>
          </div>
        </ModalBody>
      </Modal>
      <Footer />
    </div>
  );
}

export default ViewBook;
