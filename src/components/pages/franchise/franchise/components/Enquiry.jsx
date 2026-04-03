import React from 'react'
import EnquiryForm from '../../../Common/EnquiryForm'

const Enquiry = () => {
    return (
        <section className='py-[80px] relative overflow-hidden'>
            <div className="container">
                <div className="md:flex justify-between max-w-[1200px] m-auto gap-10">
                    <div className='md:w-[430px] md:text-left text-center'>
                        <h3 className="text-[18px] permanent-marker  text-[#00A6E3]">
                            Step 1
                            <span className='recline  block blue-text' >Enquire Today</span>
                        </h3>
                        <p className="text-[20px] text-[#5F5F6D] my-5 ">
                           Your Samba Soccer Schools franchise journey begins here. Simply fill out the form below, and we’ll be in touch within 48 hours to answer any questions and get you started on your franchise journey.  
                        </p>
                    </div>
                    <div className='md:w-[690px] relative z-50'>
                        <EnquiryForm /></div>
                </div>
            </div>
            <div className="absolute md:top-[40%] top-[85%]  md:left-[30%] left-[-50%] max-w-[400px]">
                <img src="/assets/blueDots.png" alt="" />
            </div>

            <div className="absolute md:-right-0 right-[-150px] md:-top-5 top-[-150px] max-w-[400px]">
                <img src="/assets/blueDots1.png" alt="" />
            </div>
        </section>
    )
}

export default Enquiry
