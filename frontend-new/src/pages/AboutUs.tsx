
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

// import AboutImg3 from "../assets/images/about/image-3.png";

import AboutImage from "../assets/images/abt-01.jpg";
import WorldMap from "../assets/images/ipgs-world-map.png";

type AboutCounterProps = { end: number; suffix?: string };  
const AboutCounter = ({end, suffix = ""}: AboutCounterProps) => {
    const [value, setValue] = useState(0);
    const ref = useRef<HTMLSpanElement>(null);
    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        let animation = 0;
        let started = false;
        let observer: IntersectionObserver | undefined;
        const run = () => {
            if (started) return;
            started = true;
            if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
                setValue(end);
                return;
            }
            const start = performance.now();
            const step = (now: number) => {
                const progress = Math.min((now - start) / 1700, 1);
                setValue(Math.round(end * (1 - Math.pow(1 - progress, 3))));
                if (progress < 1) animation = requestAnimationFrame(step);
            };
            animation = requestAnimationFrame(step);
        };
        if (typeof IntersectionObserver === "undefined") run();
        else {
            observer = new IntersectionObserver(entries => {
                if (entries.some(entry => entry.isIntersecting)) {
                    run();
                    observer?.disconnect();
                }
            }, {threshold: 0.2});
            observer.observe(el);
        }
        return () => { observer?.disconnect(); cancelAnimationFrame(animation); };
    }, [end]);
    return <span ref={ref}>{value.toLocaleString("en-GB")}{suffix}</span>;
};
const globalLocations = [
    {
        id: 1,
        country: "United Kingdom",
        address:
            "Gf35 & 36 Arena Business Centre 100 Berkshire Plac Wharfedale Road, Winnersh, Wokingham, England, RG41 5RD United Kingdom",
        left: "42.5%",
        top: "27%",
    },
    {
        id: 2,
        country: "Poland",
        address:
            "ul. Pawła Wyodkowica No. 8, LU101, Kraków, 31-452, Poland",
        left: "51%",
        top: "32%",
    },
    {
        id: 3,
        country: "UAE",
        address:
            "DSO-IZFA, Dubai Digital Park, Dubai Silicon Oasis, UAE, Dubai",
        left: "58%",
        top: "53%",
    },
    {
        id: 4,
        country: "India",
        address:
            "207, Pearls Best Heights-1, Netaji Subhash Place, Pitampura, New Delhi-110034",
        left: "65%",
        top: "55%",
    },
    {
        id: 5,
        country: "Australia",
        address:
            "Unit 1, 22 Graeme Ave, Montmorency VIC 3094, Australia",
        left: "84%",
        top: "80%",
    },
];
const AboutUs: React.FC = () => {

    const [activeLocation, setActiveLocation] =
        useState<number | null>(null);

    return (
        <>
            <div className="js-scroll">
                {/* <!-- ========================= [ hero section all separate start ] ========================= --> */}
<div className="hero-data-bottom">

    <div className="services-home-hero desck-about">

        <div className="title-of-hero">

            <p>
                Technical excellence, built for
                <br />
                mission-critical infrastructure
            </p>

            <span>
                <Link to="/">Home</Link> - About Us
            </span>

        </div>

    </div>

</div>


<section className="ipgs-about-story-section">

    <div className="container">

        <div className="ipgs-about-story-grid">

            {/* LEFT IMAGE */}

            <div className="ipgs-about-story-image">

                <img
    src={AboutImage}
    alt="IPGS team and company journey"
/>

            </div>


            {/* RIGHT CONTENT */}

            <div className="ipgs-about-story-content">

                <div className="ipgs-about-story-label">

                    <span></span>

                    OUR STORY

                </div>


                <h2>
                    The catch-22 that started our journey
                </h2>


                <p>
                    Every company like ours wrestles with the same catch-22.
                    You need clients before you can prove your talent, and
                    you need talent before you can win clients.
                </p>


                <p>
                    Before IPGS had a single account, our founder was
                    personally knocking on doors to find people willing to
                    learn a trade from nothing. That instinct still shapes
                    how the company hires and grows today.
                </p>

            </div>

        </div>

    </div>

</section>






{/* IPGS COMPANY STATISTICS - ABOVE WHAT DRIVES US */}
<section className="ipgs-about-proof" aria-label="IPGS company statistics">
    <div className="ipgs-about-proof-grid">
        <div className="ipgs-about-proof-item">
            <strong><AboutCounter end={12} suffix="+" /></strong>
            <p>Years of Industry Experience</p>
        </div>
        <div className="ipgs-about-proof-separator" aria-hidden="true"><span /></div>
        <div className="ipgs-about-proof-item">
            <strong><AboutCounter end={100} suffix="+" /></strong>
            <p>Combined Technology Expertise</p>
        </div>
        <div className="ipgs-about-proof-separator" aria-hidden="true"><span /></div>
        <div className="ipgs-about-proof-item">
            <strong><AboutCounter end={5} suffix="+" /></strong>
            <p>Global Locations</p>
            <small>United Kingdom, India,<br />UAE, Poland &amp; Australia</small>
        </div>
        <div className="ipgs-about-proof-separator" aria-hidden="true"><span /></div>
        <div className="ipgs-about-proof-item">
            <strong><AboutCounter end={2000} suffix="+" /></strong>
            <p>Project Execution</p>
        </div>
    </div>
</section>

<section className="ipgs-about-mission-section">

    

    <div className="container">

        <div className="ipgs-about-mission-head">

            <div className="ipgs-about-mission-label">
                <span></span>
                WHAT DRIVES US
            </div>

            <h2>
                Mission-critical infrastructure delivered by people who take it personally
            </h2>

            <p>
                Technical excellence is more than a claim on a website. IPGS treats every rail
                signalling network, mobile core, and corporate firewall as mission-critical,
                because for the client on the other end of it, it is. That standard gets built
                into hiring from day one, and every specialist offers genuine depth in their
                respective discipline. That’s the secret to our global success.
            </p>

        </div>


        <div className="ipgs-about-mission-grid">

            {/* BLOCK 1 */}

            <div className="ipgs-about-mission-card">

                <div className="ipgs-about-mission-card-icon">
                    <i className="ri-stack-line"></i>
                </div>

                <h3>
                    Mission-critical infrastructure, delivered on an end-to-end basis
                </h3>

                <p>
                    One team carries a project from concept to completion. Our multidisciplinary
                    team offers a complete solution, so you’ll never have to look elsewhere
                    for assistance.
                </p>

            </div>


            {/* BLOCK 2 */}

            <div className="ipgs-about-mission-card">

                <div className="ipgs-about-mission-card-icon">
                    <i className="ri-node-tree"></i>
                </div>

                <h3>
                    Edge-to-core delivery offers peace of mind
                </h3>

                <p>
                    Edge-to-core delivery means nobody hands a project off to a different team
                    once the hard part starts. The engineer who scoped it is still there when
                    it goes live. That’s why our clients trust us with their most critical
                    infrastructure projects.
                </p>

            </div>

        </div>

    </div>

</section>

{/* =========================================================
    GLOBAL PRESENCE
========================================================= */}

<section className="ipgs-global-presence">

    <div className="container">


        {/* =========================================
            SECTION HEADING
        ========================================= */}

        <div className="ipgs-global-presence__heading">

            <div className="ipgs-section-label">

                <span className="ipgs-label-dot"></span>

                <p>
                    Global Presence
                </p>

            </div>


            <h2>
                Global Reach.
                <span> Local Expertise.</span>
            </h2>


            <p>
                IP Global Services supports customers through an
                established presence across the United Kingdom,
                India, UAE, Poland and Australia.
            </p>

        </div>



        {/* =========================================
            WORLD MAP
        ========================================= */}

        <div className="ipgs-global-map">

            <img
                src={WorldMap}
                alt="IP Global Services worldwide locations across the United Kingdom, Poland, UAE, India and Australia"
                className="ipgs-global-map__image"
            />


            {/* =====================================
                MAP LOCATIONS
            ===================================== */}

            {globalLocations.map((location) => {

                const isActive =
                    activeLocation === location.id;

                return (

                    <div
                        key={location.id}
                        className={`ipgs-global-map__location ${
                            isActive
                                ? "is-active"
                                : ""
                        }`}
                        style={{
                            left: location.left,
                            top: location.top,
                        }}
                        onMouseEnter={() =>
                            setActiveLocation(
                                location.id
                            )
                        }
                        onMouseLeave={() =>
                            setActiveLocation(
                                null
                            )
                        }
                    >


                        {/* PIN */}

                        <div className="ipgs-global-map__pin">

                            <span className="ipgs-global-map__pulse"></span>

                            <span className="ipgs-global-map__pin-icon">

                                <i
                                    className="ri-map-pin-2-fill"
                                    aria-hidden="true"
                                ></i>

                            </span>

                        </div>



                        {/* COUNTRY LABEL */}

                        <span className="ipgs-global-map__label">

                            {location.country}

                        </span>



                        {/* ADDRESS CARD */}

                        <div className="ipgs-global-map__address">

                            <div className="ipgs-global-map__address-head">

                                <span className="ipgs-global-map__address-icon">

                                    <i
                                        className="ri-map-pin-line"
                                        aria-hidden="true"
                                    ></i>

                                </span>


                                <strong>
                                    {location.country}
                                </strong>

                            </div>


                            <p>
                                {location.address}
                            </p>

                        </div>

                    </div>

                );

            })}

        </div>



        {/* =========================================
            COUNTRY LIST
        ========================================= */}

        <div className="ipgs-global-presence__countries">

            {globalLocations.map((location) => {

                const isActive =
                    activeLocation === location.id;

                return (

                    <div
                        className={`ipgs-global-country ${
                            isActive
                                ? "is-active"
                                : ""
                        }`}
                        key={`country-${location.id}`}
                        onMouseEnter={() =>
                            setActiveLocation(
                                location.id
                            )
                        }
                        onMouseLeave={() =>
                            setActiveLocation(
                                null
                            )
                        }
                    >

                        <span className="ipgs-global-country__icon">

                            <i
                                className="ri-map-pin-line"
                                aria-hidden="true"
                            ></i>

                        </span>


                        <span className="ipgs-global-country__name">

                            {location.country}

                        </span>


                        <i
                            className="ri-arrow-right-up-line ipgs-global-country__arrow"
                            aria-hidden="true"
                        ></i>

                    </div>

                );

            })}

        </div>



        {/* =========================================
            MOBILE ADDRESS DISPLAY
        ========================================= */}

        {activeLocation && (

            <div className="ipgs-global-mobile-address">

                {globalLocations
                    .filter(
                        (location) =>
                            location.id ===
                            activeLocation
                    )
                    .map(
                        (location) => (

                            <div
                                key={`mobile-${location.id}`}
                                className="ipgs-global-mobile-address__inner"
                            >

                                <div className="ipgs-global-mobile-address__icon">

                                    <i className="ri-map-pin-line"></i>

                                </div>


                                <div>

                                    <strong>
                                        {location.country}
                                    </strong>

                                    <p>
                                        {location.address}
                                    </p>

                                </div>

                            </div>

                        )
                    )}

            </div>

        )}

    </div>

</section>

{/* <section className="ipgs-about-growth-section">

    <div className="container">



        <div className="ipgs-about-growth-head">

            <div className="ipgs-about-growth-label">
                <span></span>
                OUR GROWTH
            </div>

            <h2>
                From a modest beginning in 2016 to a global footprint
            </h2>

            <p>
                Our revenue sat at a modest €8,000 in 2016, and most of the work
                came from word of mouth. What mattered more was that IPGS had
                already become a name people trusted enough to call when
                something went wrong.
            </p>

        </div>




        <div className="ipgs-about-growth-timeline">

           

            <div className="ipgs-about-growth-item">

                <div className="ipgs-about-growth-dot"></div>

                <span className="ipgs-about-growth-year">
                    2016
                </span>

                <strong>
                    €8,000
                </strong>

                <p>
                    A modest beginning built primarily through word of mouth
                    and trusted relationships.
                </p>

            </div>


            

            <div className="ipgs-about-growth-item">

                <div className="ipgs-about-growth-dot"></div>

                <span className="ipgs-about-growth-year">
                    2018
                </span>

                <strong>
                    ~£300,000
                </strong>

                <p>
                    Growth accelerated as more organisations trusted IPGS
                    with increasingly complex technical requirements.
                </p>

            </div>


           

            <div className="ipgs-about-growth-item">

                <div className="ipgs-about-growth-dot"></div>

                <span className="ipgs-about-growth-year">
                    2026 / 27
                </span>

                <strong>
                    ~£20 Million
                </strong>

                <p>
                    Heading toward a global-scale operation built on technical
                    expertise, long-term relationships and dependable delivery.
                </p>

            </div>

        </div>


  

        <div className="ipgs-about-growth-bottom">

            <div className="ipgs-about-growth-bottom-line"></div>

            <p>
                While we don’t like to boast about our annual revenues, we point
                to them — and the exceptional growth we’ve delivered in such a
                short time — as evidence of our ability to get the job done.
            </p>

        </div>

    </div>

</section> */}




<section className="ipgs-about-family-section">

    <div className="container">

        {/* =========================================
            SECTION HEADER
        ========================================= */}

        <div className="ipgs-about-family-head">

            <div className="ipgs-about-family-label">
                <span></span>
                DISCOVER MORE
            </div>

            <h2>
                Learn more about the IPGS family
            </h2>

            <p>
                Take a deep dive into the culture and approach that makes IPGS
                stand out in an increasingly crowded marketplace. And meet some
                of the people making the magic happen on a daily basis.
            </p>

        </div>


        {/* =========================================
            FAMILY GRID
        ========================================= */}

        <div className="ipgs-about-family-grid">


            {/* HOW WE WORK */}

            <Link
                to="/how-we-work"
                className="ipgs-about-family-card"
            >

                <div className="ipgs-about-family-icon">
                    <i className="ri-settings-3-line"></i>
                </div>

                <h3>
                    How We Work
                </h3>

                <p>
                    Discover the collaborative, accountable approach that keeps
                    IPGS projects moving from first conversation to successful
                    delivery.
                </p>

                <div className="ipgs-about-family-link">
                    Learn More
                    <i className="ri-arrow-right-line"></i>
                </div>

            </Link>


            {/* OUR TEAM */}

            <Link
                to="/our-team"
                className="ipgs-about-family-card"
            >

                <div className="ipgs-about-family-icon">
                    <i className="ri-team-line"></i>
                </div>

                <h3>
                    Our Team
                </h3>

                <p>
                    Meet the specialists whose technical depth, experience and
                    commitment drive IPGS projects around the world.
                </p>

                <div className="ipgs-about-family-link">
                    Learn More
                    <i className="ri-arrow-right-line"></i>
                </div>

            </Link>


            {/* CULTURE */}

            <Link
                to="/culture"
                className="ipgs-about-family-card"
            >

                <div className="ipgs-about-family-icon">
                    <i className="ri-heart-3-line"></i>
                </div>

                <h3>
                    Culture
                </h3>

                <p>
                    Explore the values, mindset and working environment that
                    encourage people at IPGS to grow and do their best work.
                </p>

                <div className="ipgs-about-family-link">
                    Learn More
                    <i className="ri-arrow-right-line"></i>
                </div>

            </Link>


            {/* CAREERS */}

            <Link
                to="/careers"
                className="ipgs-about-family-card"
            >

                <div className="ipgs-about-family-icon">
                    <i className="ri-briefcase-4-line"></i>
                </div>

                <h3>
                    Careers
                </h3>

                <p>
                    Find opportunities to build your career with a growing
                    international technology team focused on meaningful work.
                </p>

                <div className="ipgs-about-family-link">
                    Learn More
                    <i className="ri-arrow-right-line"></i>
                </div>

            </Link>


            {/* IPGS ACADEMY */}

            <Link
                to="/ipgs-academy"
                className="ipgs-about-family-card"
            >

                <div className="ipgs-about-family-icon">
                    <i className="ri-graduation-cap-line"></i>
                </div>

                <h3>
                    IPGS Academy
                </h3>

                <p>
                    Learn how IPGS develops new technical talent and gives
                    people the skills and support needed to build lasting careers.
                </p>

                <div className="ipgs-about-family-link">
                    Learn More
                    <i className="ri-arrow-right-line"></i>
                </div>

            </Link>


            {/* CSR */}

            <Link
                to="/csr"
                className="ipgs-about-family-card"
            >

                <div className="ipgs-about-family-icon">
                    <i className="ri-hand-heart-line"></i>
                </div>

                <h3>
                    CSR
                </h3>

                <p>
                    See how IPGS supports people, communities and initiatives
                    beyond day-to-day technology delivery.
                </p>

                <div className="ipgs-about-family-link">
                    Learn More
                    <i className="ri-arrow-right-line"></i>
                </div>

            </Link>

        </div>

    </div>

</section>



<section className="ipgs-about-final-cta">

    <div className="container">

        <div className="ipgs-about-final-cta-inner">

            <div className="ipgs-about-final-cta-content">

                <div className="ipgs-about-final-cta-label">
                    LET'S TALK
                </div>

                <h2>
                    Let’s talk about your mission-critical
                    infrastructure project
                </h2>

                <p>
                    Get in touch and find out what mission-critical
                    infrastructure looks like on your project.
                    Your journey with IPGS starts with a friendly conversation.
                </p>

            </div>


            <div className="ipgs-about-final-cta-action">

                <Link
                    to="/contact"
                    className="ipgs-about-final-cta-button"
                >
                    Get In Touch

                    <i className="ri-arrow-right-up-line"></i>
                </Link>

            </div>

        </div>

    </div>

</section>


 
                {/* <!-- ========================= [ Testimonial Section Exit ] ========================= --> */}
            </div>
        </>
    )
}

export default AboutUs