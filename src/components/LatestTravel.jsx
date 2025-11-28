import React from 'react'

const LatestTravel = () => {
    return (
        <section className="latest-travel">
            <div className="part1">
                <h1>Latest Travel Tips</h1>
                <p>Stay inspired with our expert travel guides and stories.</p>
            </div>
            <div className="part2">
                <div className="box1">
                    <h1>
                        Top 10 Must-Visit Destinations in 2023
                        <span className="icons-span">
                            <span className="material-symbols-outlined"> arrow_outward </span>
                        </span>
                    </h1>
                    <div className="gradient-bg"></div>
                </div>
                <div className="box2">
                    <div className="gradient-bg"></div>

                    <h1>
                        Traveling on a Budget: Tips and Tricks
                        <span className="icons-span">
                            <span className="material-symbols-outlined"> arrow_outward </span>
                        </span>
                    </h1>
                </div>
                <div className="box3">
                    <div className="gradient-bg"></div>

                    <h1>
                        How to Pack Light <br />
                        for Your Next Adventure
                        <span className="icons-span">
                            <span className="material-symbols-outlined"> arrow_outward </span>
                        </span>
                    </h1>
                </div>
            </div>
        </section>
    )
}

export default LatestTravel