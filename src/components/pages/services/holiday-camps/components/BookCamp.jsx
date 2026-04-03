import bannerImg from "/assets/bg-primary-texture.png";

const BookCamp = () => {

    return (
        <section
            className="campBook bg-cover bg-top      flex items-center relative "
            style={{ backgroundImage: `url(${bannerImg})` }}
        >
            <div className="container mx-auto">
                <div className="md:text-center md:py-[100px] text-white max-w-[700px] m-auto">
                    <h3><span className="green-text">Book</span> Your  Holiday <br />
                        Football Camp Today!
                    </h3>
                    <p className="font-semibold py-6">Our football camps are the perfect mix of fun, physical activity, and skills development - we know your child is going to love it. We have football camps across the London area - find your closest one by entering your postcode below. </p>
                    <div>
                        <button className="rounded-4xl bg-[#FFDE14] shadow-lg text-[18px] text-[#042C89] font-bold  py-4 px-6 relative">
                            Enquire now
                        </button>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default BookCamp;
