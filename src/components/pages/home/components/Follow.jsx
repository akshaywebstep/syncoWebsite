import React from 'react'
import { FaInstagram } from 'react-icons/fa';

const Follow = () => {
    const galleryImages = [
        "/assets/gallary1.png",
        "/assets/gallary2.png",
        "/assets/gallary3.png",
        "/assets/gallary4.png",
        "/assets/gallary5.png",
        "/assets/gallary6.png",
    ];
    return (
        <>
            <div className="bg-white p-10 rounded-3xl shadow-custom mt-[100px]">
                <div className="md:flex justify-between">
                    <div className="col md:max-w-[511px]">
                        <h4 className="recline text-[40px] blue-text">Follow us <br className="md:block hidden" /> on Instagram</h4>
                        <p className="text-[14px] text-[#797A88] py-4">Relive every moment. Our photographers are always on the lookout for the best flicks, tricks and celebrations so you can add it to the family album. Follow the action from our kids football training in London by subscribing to our Instagram.</p>
                        <button className="bg-[#042C89] text-white px-4 py-2 rounded-3xl flex gap-3 font-bold text-[18px] items-center"><FaInstagram /> Follow on Instagram</button>
                    </div>
                    <div className="col">
                        <div className="grid grid-cols-3 gap-4 mt-8">
                            {galleryImages.map((img, index) => (
                                <div key={index} className='md:w-[115px] md:h-[115px]'>
                                    <img
                                        src={img}
                                        alt={`Gallery ${index + 1}`}
                                        className=" w-full h-auto"
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Follow
