import React from "react";
import bannerImg from "/assets/supportBanner.png";

const Banner = () => {
  return (
    <section
      className="relative  flex bg-cover items-center  bg-bottom py-[100px] lg:min-h-[800px]"
      style={{ backgroundImage: `url(${bannerImg})` }}
    >
      <div className="container mx-auto">
        <div className="pb-20 flex justify-end max-w-[1130px] ">
          <h1 className="recline leading-tight text-white lg:text-[72px]">
           Franchise<br /> <span className="text-[95px] leading-none font-normal permanent-marker text-[#FFDE14]">Support</span>
          </h1>

       
        </div>
      </div>
      <div className="absolute w-[600px] bottom-[10%] left-10 hidden lg:block">
        <img src="/assets/supportImg.png" alt="" />
      </div>
    </section>
  );
};

export default Banner;
