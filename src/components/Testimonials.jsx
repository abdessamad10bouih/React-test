import React from 'react'

const Testimonials = () => {
    return (
        <section className="testimonials">
            <div className="testi-header">
                <h1>Testimonials</h1>
                <p>What Our Travelers Say</p>
            </div>
            <div className="testi-content">
                <div className="testi-content-row1">
                    <div className="testi-card-content">
                        <h1>Emily R.</h1>
                        <p>Happy Escapes provided an unforgettable experience in Bali!</p>
                        <img src="./images/user1.png" alt="user1" />
                    </div>
                    <div className="testi-card-content">
                        <h1>Sarah L.</h1>
                        <p>Our Paris getaway was magical, thanks to Happy Escapes.</p>
                        <img src="./images/user2.png" alt="user1" />
                    </div>
                    <div className="testi-card-content">
                        <h1>James T.</h1>
                        <p>
                            The Machu Picchu package was perfectly organized and breathtaking!
                        </p>
                        <img src="./images/user3.png" alt="user1" />
                    </div>
                </div>
                <div className="testi-content-row2"></div>
            </div>
        </section>
    )
}

export default Testimonials