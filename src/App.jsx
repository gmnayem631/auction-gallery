import "./App.css";
import Banner from "./components/Banner/Banner";
import Footer from "./components/Footer/Footer";
import Items from "./components/Items/Items";
import Navbar from "./components/Navbar/Navbar";

function App() {
  return (
    <>
      <Navbar></Navbar>
      <Banner></Banner>
      <div className="bg-[#EBF0F5]">
        <div className="main-container  flex w-[90%] mx-auto">
          <div className="left-container w-[70%] border-2">
            <div>
              {" "}
              <h3 className="text-3xl text-[#0e2954] font-medium mt-24">
                Active Auctions
              </h3>
              <p className="text-xl">Discover and bid on extraordinary items</p>
            </div>
            <Items></Items>
          </div>
          <div className="right-container w-[30%] border-2">
            <h1>Hello World</h1>
          </div>
        </div>
      </div>

      <Footer></Footer>
    </>
  );
}

export default App;
