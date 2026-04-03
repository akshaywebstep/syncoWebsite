import React from 'react'

const BuildConfidence = () => {
    return (
        <>
            <section className="nearest -mt-[140px]">
                <div className="container">
                    <div className="nearest-class">
                        <div class="bg-white rounded-4xl shadow-lg max-w-[700px] m-auto w-full p-10 relative">
                            <div class="absolute top-0 left-0 w-[80%] right-0 h-[10px] bg-[#FFDE14] m-auto"></div>

                            <h2 class="text-[32px] font-bold text-center recline text-blue-900 mb-6">
                                Find your nearest class
                            </h2>

                            <form class="space-y-4">
                                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 my-8">
                                    <input type="text" placeholder="Enter your post code"
                                               class="w-full px-4 py-3 rounded-md border border-gray-200 shadow text-gray-700 placeholder:text-[#5F5F6D] focus:outline-none focus:ring-2 focus:ring-blue-500"
 />

                                  <select
    class="w-full px-4 py-3 rounded-md border border-gray-200 shadow text-[#5F5F6D] focus:outline-none focus:ring-2 focus:ring-blue-500"
    onchange="this.classList.remove('text-[#5F5F6D]'); this.classList.add('text-gray-700');"
>
    <option value="" disabled selected>Or select a Venue</option>
    <option value="1">Venue 1</option>
    <option value="2">Venue 2</option>
    <option value="3">Venue 3</option>
</select>
                                </div>

                                <button type="submit"
                                    class="w-full bg-[#0DD180] hover:bg-green-600 text-white font-bold poppins py-3 rounded-full transition">
                                    Search
                                </button>
                            </form>
                        </div>
                    </div>
                    <div className="flex flex-col-reverse md:flex-row buildingConfidence items-center">

                        {/* Left / Image */}
                        <div className="image-sec flex justify-center md:justify-end md:w-6/12 mt-6 md:mt-0">
                            <div className="playboy-img md:max-w-[550px] md:-mr-[90px]">
                                <picture>
                                    <source media="(max-width: 767px)" srcSet="/assets/Frame1000002538.png" />
                                    <img src="/assets/player-pointing.png" alt="" />
                                </picture>
                            </div>

                        </div>

                        {/* Right / Text */}
                        <div className="right-side-content md:w-6/12 max-w-[515px] text-center">
                            <h3 className="recline blue-text">
                                Building confidence, mastering skills – doing it in{" "}
                                <span className="text-[#0DD180] relative">STYLE</span>
                            </h3>
                            <p className="leading-relaxed text-[#5F5F6D] mt-3 px-2">
                                Samba Soccer Schools is more than just football coaching. We improve
                                your child’s social skills and confidence, developing technique,
                                flair, and footballing ability through
                                <br className="lg:block hidden" />
                                our unique Brazilian style.
                            </p>
                        </div>

                    </div>

                </div>
            </section>
        </>
    )
}

export default BuildConfidence
