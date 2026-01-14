import Header from "./components/Header";
import { FaSearch } from "react-icons/fa";
import { Link } from "react-router-dom";
function Home() {
  return (
    <div>
      <Header />
      <div
        style={{
          height: "500px",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundImage:
            "url('https://images.unsplash.com/photo-1508107536691-b1449928187d?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=982')",
        }}
        className="flex flex-col items-center justify-center bg-[url('https://images.unsplash.com/photo-1508107536691-b1449928187d?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=982')] bg-cover bg-center text-white"
      >
        <div
          style={{ height: "500px" }}
          className="w-full flex flex-col justify-center items-center"
        >
          <h1 className="text-5xl font-bold">Wonderful Gifts</h1>
          <p>Give your family and friends a book</p>
          <div className="mt-9 flex">
            <input
              type="text"
              placeholder="search books"
              className="bg-white p-2 rounded-3xl placeholder-gray-500 w-100 text-black"
            />
            <FaSearch
              className="text-gray-500"
              style={{ margin: "10px", fontSize: "30px" }}
            />
          </div>
        </div>
      </div>
      <section className="md:px-40 p-5 my-5 flex flex-col justify-center items-center">
        <h1 className="text-2xl font-bold">New Arrivals</h1>
        <h1 className="text-3xl">Explore our new collection</h1>
        <div className="md:grid grid-cols-4 w-full my-10">
          <div className="shadow rounded p-3 mx-4">
            <img src="" width={"100%"} height={"300px"} alt="book" />
            <div className="flex flex-col items-center justify-center mt-4">
              <p className="tex-blue-700 font-bold text-lg">author</p>
              <p>Booktitle</p>
              <p>Discount Price</p>
            </div>
          </div>
        </div>
        <div className="text-center my-10">
          <Link to={"/all-books"} className="bg-blue-800 text-white font-bold">
            Explore more....
          </Link>
        </div>
      </section>
      <section className="md:grid gird-cols-2 items-center gap-10 my-5 md:px-40 p-5">
        <div className="text-center">
          <h1 className="text-lg font-medium">Featured Authors</h1>
          <h2 className="text-xl">Captivates with every word</h2>
          <p className="text-justify my-5">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Ex tenetur
            unde iusto expedita, vel magnam, repudiandae dignissimos vero,
            reprehenderit obcaecati accusamus quae nemo nisi eum fugit molestiae
            at repellendus dolorem?
          </p>
          <p className="text-justify ">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Ex tenetur
            unde iusto expedita, vel magnam, repudiandae dignissimos vero,
            reprehenderit obcaecati accusamus quae nemo nisi eum fugit molestiae
            at repellendus dolorem?
          </p>
        </div>
        <div className="p-5 flex justify-center items-center">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShXZwKMJygr_fyPEfP0GxBJmHPnWG_cVIWPHDYizQQ-FnxVWmX91wulMX-HPHZYQ_uVdeOLeSo0WlQwPgge9EdfTrKkwcnrwxw9xVzOJM&s=10"
            alt="author"
          />
        </div>
      </section>
    </div>
  );
}

export default Home;
