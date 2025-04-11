import { useState } from "react";
import "./App.css";
import Banner from "./components/Banner/Banner";
import Footer from "./components/Footer/Footer";
import Items from "./components/Items/Items";
import Navbar from "./components/Navbar/Navbar";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXmark } from "@fortawesome/free-solid-svg-icons";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  const [favorite, setFavorite] = useState([]);

  const handleFavorite = (favoriteBook) => {
    setFavorite([...favorite, favoriteBook]);
    toast.info(`${favoriteBook.description} has been added to favorites`, {
      position: toast.POSITION.TOP_LEFT,
      autoClose: 5000,
    });
  };

  const handleRemoveFavorite = (id) => {
    const newFav = favorite.filter((item) => item.id !== id);
    setFavorite(newFav);
  };

  const calculateBidAmount = () =>
    favorite.reduce((price, item) => price + item.currentBidPrice, 0);
  return (
    <>
      <Navbar></Navbar>
      <Banner></Banner>
      <div className="bg-[#EBF0F5]">
        <div className="main-container flex w-[90%] mx-auto gap-4">
          <div className="left-container w-[70%]">
            <div>
              {" "}
              <h3 className="text-3xl text-[#0e2954] font-medium mt-24">
                Active Auctions
              </h3>
              <p className="text-xl">Discover and bid on extraordinary items</p>
            </div>
            <Items handleFavorite={handleFavorite}></Items>
          </div>
          <div className="right-container w-[30%]">
            <div className="mt-48 bg-white rounded-3xl p-5">
              <h3 className="text-3xl text-center font-medium border-b-[1px] border-b-[#dce5f3]">
                Favorite Items
              </h3>

              <div className="border-b border-b-[#dce5f3] text-center p-9 flex flex-col gap-5">
                {favorite.length === 0 && (
                  <div>
                    <h4 className="text-2xl font-medium">No Favorites Yet</h4>
                    <p className="">
                      Click the heart icon on any item to add it to your
                      favorites
                    </p>
                  </div>
                )}
                {favorite.map((marked) => (
                  <div className="flex justify-between gap-4 border-b-[1px] border-b-[#dce5f3] py-4 font-medium">
                    <div>
                      <img src={marked.image} alt="" className="w-34 h-24" />
                    </div>
                    <div className="flex flex-col">
                      <p>{marked.description}</p>
                      <div className="flex gap-10 pt-4">
                        <p>${marked.currentBidPrice}</p>
                        <p>Bids: {marked.bidsCount}</p>
                      </div>
                    </div>
                    <button>
                      <FontAwesomeIcon
                        icon={faXmark}
                        onClick={() => handleRemoveFavorite(marked.id)}
                        className="cursor-pointer"
                      />
                    </button>
                  </div>
                ))}
              </div>
              <div className="flex justify-around p-5 font-medium">
                <p>Total bids Amount</p>
                <p>${calculateBidAmount()}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer></Footer>
      <ToastContainer></ToastContainer>
    </>
  );
}

export default App;
