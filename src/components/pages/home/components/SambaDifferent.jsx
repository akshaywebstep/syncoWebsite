import React from "react";

const SambaDifferent = () => {
  const sambaItems = [
    {
      img: "/assets/img-brazilian-methodology.png",
      title: "Brazilian Methodology",
      desc: "At Samba Soccer Schools, we play football with style, the way it was supposed to be played – the Brazilian way. We believe coaching should focus on mastering close ball control and technique while teaching children to play with flair, freedom, and huge smiles on their faces.",
    },
    {
      img: "/assets/img-samba-music-2.png",
      title: "Samba Music",
      desc: "All of our classes come complete with a bouncing samba soundtrack. It’s a lot of fun, but also, research has shown that footballers perform significantly better as a team when listening to the same piece of music. It also promotes a sense of rhythm in children’s skills.",
    },
    {
      img: "/assets/img-skills-ball-1.png",
      title: "Skills Ball",
      desc: "Ever wondered why Brazilians have such exquisite touch? Children in Brazil often play with smaller balls than we’re used to here, which encourages better close control. At Samba Soccer Schools, we do the same to help your children learn the same kind of skills as Pele, Ronaldo, and Neymar.",
    },
  ];

  return (
    <section className="different-sec py-16">
      <div className="container">
        <div className="text-center ">
          <h3 className="blue-text ">
            What makes Samba Soccer
            <span className="block text-[#0DD180] relative  permanent-marker">
              different
            </span>
          </h3>
          <p className="text-[#797A88] text-[18px] md:pt-10 pt-10" >
            There are hundreds of soccer schools and football academies out <br className="md:block hidden" />
            there, so what makes us so special?
          </p>
        </div>

        {/* Grid Mapping */}
        <div className="grid md:grid-cols-3 gap-11 mt-10 md:max-w-[1040px] m-auto">
          {sambaItems.map((item, index) => (
            <div key={index} className="text-center">
              <div className="img-sec diffrentimages mb-2">
                <img src={item.img}  alt={item.title} className="mx-auto md:w-[238px]" />
              </div>
              <h6 className="blue-text mt-4 text-[26px]">{item.title}</h6>
              <p className="mt-2 text-[14px] text-[#797A88]">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SambaDifferent;
