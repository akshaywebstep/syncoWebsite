import React from 'react'

const BookTrial = () => {
    return (
        <>
            <section className="book-trial py-10">
                <div className="container">
                    <div className="bg-white rounded-3xl p-12 lg:max-w-[1210px] m-auto">
                        <div className="md:flex gap-4 items-center">
                            <div className="img-sec flex justify-center">
                                <img className='w-[215px]' src="/assets/img-book-a-trial-1.png" alt="" />
                            </div>
                            <div className="content-sec max-w-[670px] m-auto">
                                <div className="text-center">
                                    <h4 className="text-[48px] blue-text permanent-marker py-6 md:py-0">
                                        Book a Free trial
                                    </h4>

                                    <p className="text-[18px] text-[#797A88] pt-5">
                                        There are countless football schools around, but we like to think we’re a little different. This is football training where flair, confidence, and close ball control take centre stage alongside a samba rhythm.
                                    </p>
                                    <p className="text-[18px] py-4  text-[#797A88]">
                                        Booking a free trial only takes two minutes, and with venues across London, there’s probably one right on your doorstep.
                                    </p>
                                    <button className="bg-[#00A6E3] text-white px-5  py-2  my-6 md:my-2  rounded-3xl font-semibold">
                                        Book a FREE Trial Now
                                    </button>
                                </div>
                            </div>
                            <div className="img-sec hidden md:block">
                                <img className='w-[215px]' src="/assets/img-book-a-trial-2.png" alt="" />
                            </div>

                        </div>
                    </div>
                </div>
            </section>

        </>
    )
}

export default BookTrial
