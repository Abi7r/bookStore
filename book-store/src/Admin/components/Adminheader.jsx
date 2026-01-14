function Adminheader() {
  return (
    <>
      <div className="flex justify-between items-center p-3 md:px-20">
        <div className="flex items-center">
          <img
            src="https://images.rawpixel.com/image_png_social_landscape/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDI0LTEyL3Jhd3BpeGVsb2ZmaWNlOV9yZXRyb19sb2dvX2Ffb3Blbl9ib29rX2JsYWNrX2FuZF93aGl0ZV9ub19zcGxhc180YjJlZGVmOC1lMWQwLTRiNzUtODhhMi1hZWY4N2JiZjlkN2IucG5n.png"
            width={"50px"}
            height={"50px"}
            alt="logo"
          />
          <h1 className="text-2xl font-bold ms-2 md:hidden">BookStore</h1>
        </div>
      </div>
      <div className="w-full p-3 bg-black text-white">
        <marquee behavior="" direction="">
          Welcome admin! you are all set to manage and monitor the system. Lets
          get to work
        </marquee>
      </div>
    </>
  );
}

export default Adminheader;
