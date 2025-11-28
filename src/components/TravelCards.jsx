import React from 'react'

const TravelCards = () => {
    return (
        <section className="container">
            <div className="title-section">
                <h1>Exclusive Travel Packages</h1>
                <p>Tailored adventures to match your dream journey</p>
            </div>
            <div className="cards-container">
                <div className="card">
                    <img src="./images/Frame 15.png" alt="Paris" />
                    <h2>Romantic Getaway to Paris</h2>
                    <h4>420 Hotels - 70 Packages</h4>
                    <p className="experience">
                        <b>5-day</b> romantic tour of the city of love.
                    </p>
                    <p className="price">
                        2,299$
                        <span className="material-symbols-outlined"> arrow_outward </span>
                    </p>
                </div>
                <div className="card">
                    <img src="./images/Frame 14.png" alt="Paris" />
                    <h2>Adventure in the Amazon</h2>
                    <h4>120 Hotels - 42 Packages</h4>
                    <p className="experience">
                        <b>7-day</b> immersive experience in the Amazon rainforest.
                    </p>
                    <p className="price">
                        1,499$
                        <span className="material-symbols-outlined"> arrow_outward </span>
                    </p>
                </div>
                <div className="card">
                    <img src="./images/Frame 17.png" alt="Paris" />
                    <h2>Safari in Kenya</h2>
                    <h4>120 Hotels - 42 Packages</h4>
                    <p className="experience">
                        <b>10-day</b> thrilling safari adventure in the heart of Africa.
                    </p>
                    <p className="price">
                        3,499$
                        <span className="material-symbols-outlined"> arrow_outward </span>
                    </p>
                </div>
            </div>
        </section>
    )
}

export default TravelCards