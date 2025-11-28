import React from 'react'

const HeroSection = () => {
    return (
        <section className="hero">
            <div className="hero-content">
                <div className="row-1">
                    <h1>Unforgettable</h1>
            <div
                className="hero-image-container"
                style={{
                    backgroundImage: "url('./images/Image\\ 1.png')",
                    backgroundSize: "cover",
                    backgroundPosition: "center"
                }}
            ></div>
                </div>
                <div className="row-2">
            <div
                className="hero-image-container-2"
                style={{
                    backgroundImage: "url('./images/Image\\ 2.png')",
                    backgroundSize: "cover",
                    backgroundPosition: "center"
                }}
            ></div>
                    <h1>Adventure await in</h1>
                </div>
                <div className="row-3">
                    <div className="row3-txt">
                        <h1>Breathtaking</h1>
                        <h2>Destinations</h2>
                    </div>
            <div
                className="hero-image-container"
                style={{
                    backgroundImage: "url('./images/Image\\ 3.png')",
                    backgroundSize: "cover",
                    backgroundPosition: "center"
                }}
            ></div>
                </div>

                <div className="cta-hero-sec">
                    <h1>Book your next adventure</h1>
                    <div className="hero-cta-btns">
                        <button className="main-btn">Book Now</button>
                        <button className="secondary-btn">Discover More</button>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default HeroSection