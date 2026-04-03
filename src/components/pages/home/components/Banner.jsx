import React from 'react'

const Banner = () => {
    return (
        <>
            <section className='banner py-12'>
                <div className='container'>
                    <div className='banner-content text-center text-white'>
                        <h1 className=' font-bold text-white mb-4 recline text-[100px]'>Play With<span className='roam block text-[160px] font-normal'>PASSION</span></h1>
                        <p className="text-[20px] font-semibold py-7">
                            Football training built on flair, confidence and Brazilian rhythm since 2009.
                        </p>
                        <button className="bg-[#00A6E3] p-4 py-3 font-normal mt-5 px-6 rounded-3xl permanent-marker text-sm">LEARN MORE</button>
                    </div>
                </div>
            </section>

        </>
    )
}

export default Banner
