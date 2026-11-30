import { Link } from 'react-router-dom'
import './Hero.css'

function Hero() {
    return (
        <main className="home-page">

            <section className="home-hero">

                <div className="home-hero-content">

                    <h1>
                        Find Your Perfect Aquatic Experience
                    </h1>

                    <p>
                        Discover swimming pools and qualified coaches.
                        Find the right place and the right professional
                        for your aquatic activities.
                    </p>

                    <div className="home-hero-actions">

                        <Link
                            to="/pools"
                            className="hero-button hero-button-primary"
                        >
                            Find a Pool
                        </Link>

                        <Link
                            to="/coaches"
                            className="hero-button hero-button-secondary"
                        >
                            Find a Coach
                        </Link>

                    </div>

                </div>

            </section>
            <section className="home-discovery">

                <div className="discovery-card">
                    <img
                        src="/images/pool-card.png"
                        alt="Modern swimming pool"
                    />

                    <div className="discovery-card-content">
                        <h2>Swimming Pools</h2>
                        <p>
                            Discover swimming pools and aquatic facilities
                            near you.
                        </p>
                        <Link to="/pools" className="hero-button">
                            Explore Pools
                        </Link>
                    </div>
                </div>

                <div className="discovery-card">
                    <img
                        src="/images/coach-card.png"
                        alt="Swimming coach training a swimmer"
                    />

                    <div className="discovery-card-content">
                        <h2>Our Coaches</h2>
                        <p>
                            Find qualified coaches ready to help you
                            reach your goals.
                        </p>
                        <Link to="/coaches" className="hero-button">
                            Meet Our Coaches
                        </Link>
                    </div>
                </div>


            </section>
            <section className="how-it-works">

                <div className="how-it-works-header">
                    <h2>How SwimCoach Works</h2>
                    <p>Getting started with your aquatic experience is simple.</p>
                </div>

                <div className="steps-container">

                    <div className="step-card">
                        <span className="step-number">01</span>
                        <h3>Find Your Activity</h3>
                        <p>
                            Discover pools, aquatic activities and qualified coaches.
                        </p>
                    </div>

                    <div className="step-card">
                        <span className="step-number">02</span>
                        <h3>Choose Your Schedule</h3>
                        <p>
                            Select your preferred date, time and location.
                        </p>
                    </div>

                    <div className="step-card">
                        <span className="step-number">03</span>
                        <h3>Request Your Booking</h3>
                        <p>
                            Send your request and wait for the coach's confirmation.
                        </p>
                    </div>

                </div>

            </section>

        </main>
    )
}

export default Hero