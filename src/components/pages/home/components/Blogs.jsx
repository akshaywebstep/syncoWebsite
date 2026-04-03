import React from "react";
import { useNavigate } from "react-router-dom";

const Blogs = () => {
  const navigate = useNavigate();

  const featuredBlog = {
    img: "/assets/img-blog-1.png",
    title: "How to Plan Football Sessions for Children?",
    desc: "Planning a football session for kids can seem daunting but it doesn’t have to be. The following article will provide a...",
  };

  const blogs = [
    {
      img: "/assets/img-blog-2.png",
      title: "Football Skills to Practice in the Playground",
      desc: "Every kid loves pulling off fancy tricks and skills and there’s no better place to try these out than on the playgroun...",
    },
    {
      img: "/assets/img-blog-3.png",
      title:
        "5 Ways The SSS Skills Tutorial App Can Improve Your Child’s Football Skills",
      desc: "The Samba Soccer Skills Tutorial App is our home for weekly skills and tutorials. The SSS app...",
    },
    {
      img: "/assets/img-blog-4.png",
      title: "Six ways to manipulate the ball with a left foot or you know",
      desc: "Everyone loves scoring goals and there’s no position that is focussed more on scoring goals than a striker. However, t...",
    },
    {
      img: "/assets/img-blog-5.png",
      title: "5 Important Attributes the Best Strikers Need",
      desc: "Everyone loves scoring goals and there’s no position that is focussed more on scoring goals than a striker. However, t...",
    },
  ];

  return (
    <section className="blog-section py-12">
      <div className="container">
        {/* Heading */}
        <div className="text-center md:max-w-[640px] m-auto">
          <h3 className="blue-text">
            Check out our <span className="text-[#0DD180] relative">blogs</span>
          </h3>
          <p className="font-medium text-[#797A88] py-4">
            Our weekly blog brings you everything you need to know about
            children’s football training in London, as well as tips and in-depth
            footballing breakdowns that can help your child reach the next level.
          </p>
        </div>

        {/* Blogs Grid */}
        <div className="grid md:grid-cols-2 gap-8 mt-8 lg:max-w-[1280x] m-auto">
          {/* Featured Blog */}
          <div className="left-img">
            <div className="inner-box">
              <img src={featuredBlog.img} alt={featuredBlog.title} />
              <h4 className="recline mobilepoppins font-semibold text-[24px] py-4">{featuredBlog.title}</h4>
              <p className="text-[#5F5F6D]">{featuredBlog.desc}</p>
            </div>
          </div>

          {/* Other Blogs */}
          <div className="right-box space-y-6">
            {blogs.map((blog, index) => (
              <div className="bolg-box md:flex items-center gap-4" key={index}>
                <div className="flex-shrink-0">
                  <img className="md:w-[230px]" src={blog.img} alt={blog.title} />
                </div>
                <div>
                  <h6 className="text-[18px] md:pt-0 pt-5 blue-text poppins font-semibold">{blog.title}</h6>
                  <p className="text-[14px] text-[#5F5F6D] pt-4">{blog.desc}</p>
                  <button className="bg-[#042C89] text-white text-[14px] mt-2 md:hidden block rounded-full  poppins py-2 px-5">read more</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Button */}
        <div className="text-center mt-15">
          <button onClick={() => navigate("/blogs")}
            className="bg-[#042C89] recline  text-white px-6 py-3 capitalize rounded-3xl text-[16px] shadow-md">
            Check out our blogs
          </button>
        </div>
      </div>
    </section>
  );
};

export default Blogs;
