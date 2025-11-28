import React from 'react'

const FeauteredSection = () => {
    return (
        <section className="featured-destination">
            <div className="part1">
                <h1>Featured Destinations</h1>
                <p>Hand-picked escapes to spark your wanderlust.</p>
            </div>
            <div className="part2">
                <div className="box1">
                    <h1>
                        Bali - Indonesia
                        <span className="icons-span">
                            <span className="material-symbols-outlined"> arrow_outward </span>
                        </span>
                    </h1>
                    <p>Experience the beauty of lush landscapes and vibrant culture.</p>
                    <div className="gradient-bg"></div>
                </div>
                <div className="box2">
                    <div className="gradient-bg"></div>

                    <h1>
                        Santorini - Greece
                        <span className="icons-span">
                            <span className="material-symbols-outlined"> arrow_outward </span>
                        </span>
                    </h1>
                    <p>Enjoy stunning sunsets and beautiful beaches</p>
                </div>
                <div className="box3">
                    <div className="gradient-bg"></div>

                    <h1>
                        Machu Picchu - Peru
                        <span className="icons-span">
                            <span className="material-symbols-outlined"> arrow_outward </span>
                        </span>
                    </h1>
                    <p>Explore the ancient ruins and breathtaking views.</p>
                </div>
            </div>
        </section>
    )
}

export default FeauteredSection