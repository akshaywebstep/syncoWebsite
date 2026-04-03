import React from "react";
import TexturedBackground from "/assets/TexturedBackground.png";

const BrowseCategory = () => {
    const categories = [
  { title: "Parents", icon: "/assets/img-icon-parents.svg" },
  { title: "Skills", icon: "/assets/img-icon-skills.svg" },
  { title: "General", icon: "/assets/img-icon-general.svg" },
  { title: "Franchise", icon: "/assets/img-icon-franchise.svg" },
  { title: "Coaches", icon: "/assets/img-icon-coaches.svg" },
  { title: "Services", icon: "/assets/img-icon-services.svg" },
];  
    return (
        <>
            <section
                className="relative py-20 md:bg-[#F9FAFB]  bg-no-repeat bg-cover  bg-none md:bg-[url('/assets/TexturedBackground.png')]"
            >
                <div className="container space-y-6">
                    <div className="flex justify-between">
                        <p className='text-[20px] text-[#042C89] mb-2 relative blueshortLine w-fit  font-semibold'>Browse Category </p>
                        <p className='text-[20px] text-[#797A88] mb-2 relative blueRightArrow w-fit  font-semibold md:block hidden'>See All Category</p>
                    </div>
<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-6 gap-12">
  {categories.map((item, index) => (
    <div
      key={index}
      className={`
        group rounded-2xl shadow-md cursor-pointer
        flex flex-col items-start p-10 justify-center
        h-[300px] w-full
        transition-all duration-300
        ${item.active ? "bg-[#0DD180]" : "bg-[#FFDE14] hover:bg-[#0DD180]"}
      `}
    >
      {/* ICON WRAPPER (same size for all) */}
      <div className="h-[300px] flex items-center justify-center mb-4">
        <img
          src={item.icon}
          alt={item.title}
          className="max-h-[300px] min-w-[80px] object-contain"
        />
      </div>

      {/* TEXT */}
      <p
        className={`
          text-[26px] font-semibold recline
          transition-colors duration-300
          ${item.active ? "text-white" : "text-[#042C89] group-hover:text-white"}
        `}
      >
        {item.title}
      </p>
    </div>
  ))}
</div>
                </div>

            </section>
        </>
    );
};

export default BrowseCategory;
