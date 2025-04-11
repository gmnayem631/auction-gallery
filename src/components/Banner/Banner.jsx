import React from "react";
import bannerImg from "../../assets/Banner-min.jpg";

const Banner = () => {
  return (
    <div
      style={{ backgroundImage: `url(${bannerImg})` }}
      className="bg-cover h-[530px] bg-center flex items-center justify-center"
    >
      <div className="text-content w-4/5 mx-auto text-white flex flex-col gap-5">
        <h2 className="text-5xl font-semibold">
          Bid on Unique Items from Around the World
        </h2>
        <p className="text-2xl">
          Discover rare collectibles, luxury goods, and vintage <br /> treasures
          in our curated auctions
        </p>
        <div>
          {" "}
          <button className="btn rounded-4xl text-[#010000] py-4 px-8">
            Explore Auctions
          </button>
        </div>
      </div>
    </div>
  );
};

export default Banner;
