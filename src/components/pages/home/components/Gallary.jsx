import React from "react";
import Follow from "./Follow";

const Gallary = () => {
  const galleryImages = [
    "/assets/gallary1.png",
    "/assets/gallary2.png",
    "/assets/gallary3.png",
    "/assets/gallary4.png",
    "/assets/gallary5.png",
    "/assets/gallary6.png",
  ];

  return (
    <section className="gallery grey-bg py-15">
      <div className="container">
        <div className=" m-auto md:max-w-[1038px]">
        <div className="text-center">
          <h3 className="blue-text">Image Gallery</h3>
          <p className="text-[#797A88] font-medium py-3">
            Our classes are all about fun, flicks & tricks - some of which we
            manage to catch on camera! Check out <br className="md:block hidden" /> the latest images from our
            training session across London.
          </p>
        </div>

        {/* Grid with mapping */}
        <div className="grid md:grid-cols-3 grid-cols-2  gap-6 my-10">
          {galleryImages.map((img, index) => (
            <div key={index} className="md:w-[306px] md:h-[306px]">
              <img
                src={img}
                alt={`Gallery ${index + 1}`}
                className=" w-full h-auto"
              />
            </div>
          ))}
        </div>
        <Follow/>
      </div>
      </div>
    </section>
  );
};

export default Gallary;
