import { useEffect, useRef } from "react";
import type { CSSProperties, FC } from "react";
import { Link } from "react-router-dom";

import "../assets/css/services.css";

import NetworkTechnologyImage from "../assets/images/service-main-01.jpg";
import OperationalTechnologyImage from "../assets/images/service-main-02.jpg";
import TelecomNetworkImage from "../assets/images/service-main-03.jpg";
import EnterpriseITImage from "../assets/images/service-main-04.jpg";
/* =========================================================
   TYPES
========================================================= */

interface ServiceItem {
    title: string;
    description: string;
    link: string;
}

interface ServiceCategory {
    eyebrow: string;
    title: string;
    description: string;
    image: string;
    imageAlt: string;
    link: string;
    button: string;
    items: ServiceItem[];
}


/* =========================================================
   SERVICE DATA
========================================================= */

const serviceCategories: ServiceCategory[] = [
    {
        eyebrow: "Mobile & Network",

        title: "Telecom Network Services",

        description:
            "Whether you're a mobile operator or an MVNO, our telecom network services keep your operations connected and focused on achieving your objectives.",

        image: TelecomNetworkImage,

        imageAlt:
            "IPGS telecom specialists reviewing mobile network infrastructure",

        link:
            "/telecom-network-services",

        button:
            "View Telecom Network Services",

        items: [
            {
                title: "Core Network",

                description:
                    "Our engineers help you build and migrate the heart of your network. You'll move to new platforms with a clear plan, so your customers stay connected and your performance improves.",

                link:
                    "/core-network",
            },

            {
                title: "RAN",

                description:
                    "You'll get multi-vendor expertise from early design through to ongoing support. Faults reach the right people sooner, leaving your team more time to improve coverage for your customers.",

                link:
                    "/ran",
            },

            {
                title: "IP Connectivity",

                description:
                    "Secure and resilient links carry your services to the customers who rely on them. A backup route can take over if one provider fails, so your business stays online.",

                link:
                    "/ip-connectivity",
            },
        ],
    },

    {
        eyebrow: "Enterprise Technology",

        title: "Enterprise IT Services",

        description:
            "Our enterprise IT services give your organisation secure and dependable technology.",

        image: EnterpriseITImage,

        imageAlt:
            "IPGS enterprise IT specialists planning secure technology infrastructure",

        link:
            "/enterprise-it-services",

        button:
            "View Enterprise IT Services",

        items: [
            {
                title: "Cybersecurity",

                description:
                    "You'll see where your defences have gaps, and we'll help you close them. The result is a stronger network and a clearer picture of the risks you still need to manage.",

                link:
                    "/cybersecurity",
            },

            {
                title: "Infrastructure & Cloud",

                description:
                    "We'll help you place each workload where it performs well and makes financial sense. This gives you better control of your costs and room to grow when demand rises.",

                link:
                    "/infrastructure-cloud",
            },

            {
                title: "Data Centre Services",

                description:
                    "Your on-premises and co-location equipment gets expert care. Problems can be spotted and fixed early, which keeps your critical applications available to the people who need them.",

                link:
                    "/data-centre",
            },

            {
                title: "IT Managed Services",

                description:
                    "From cabling to Wi-Fi, our team handles the practical work that keeps people connected. Your staff and visitors get dependable access, leaving you free to focus on bigger priorities.",

                link:
                    "/it-managed-services",
            },

            {
                title: "Product Distribution & Aggregator",

                description:
                    "Hardware for your project is chosen and delivered by the same team that designs your network solution. You get one point of contact and equipment that arrives ready for the job ahead.",

                link:
                    "/distribution",
            },
        ],
    },
       {
        eyebrow: "Critical Infrastructure",

        title: "Operational Technology",

        description:
            "Our operational technology services keep safety at the centre of rail and energy projects.",

        image: OperationalTechnologyImage,

        imageAlt:
            "IPGS operational technology specialists working on critical infrastructure",

        link:
            "/operational-technology",

        button:
            "View Operational Technology Services",

        items: [
            {
                title: "Rail and Transport",

                description:
                    "We help you modernise signalling and control networks, including your move from older transmission systems. Every change is tested and assured before it goes live, so you can switch over with confidence.",

                link:
                    "/rail-transport",
            },

            {
                title: "Energy, Oil & Gas",

                description:
                    "Your remote operations stay securely connected to the control rooms that depend on them. Safety systems are kept apart from corporate traffic, which protects production without slowing your daily work.",

                link:
                    "/energy-oil-gas",
            },
        ],
    },
];


/* =========================================================
   ANIMATION DELAY
========================================================= */

const delay = (
    ms: number
): CSSProperties =>
    ({
        "--service-delay": `${ms}ms`,
    }) as CSSProperties;


/* =========================================================
   MAIN COMPONENT
========================================================= */

const Services: FC = () => {

    const rootRef =
        useRef<HTMLDivElement>(null);


    /* =====================================================
       SEO
    ===================================================== */

    useEffect(() => {

        const previousTitle =
            document.title;

        const descriptionMeta =
            document.querySelector<HTMLMetaElement>(
                'meta[name="description"]'
            );

        const keywordMeta =
            document.querySelector<HTMLMetaElement>(
                'meta[name="keywords"]'
            );

        const previousDescription =
            descriptionMeta?.content;

        const previousKeywords =
            keywordMeta?.content;


        document.title =
            "Network Technology Services for Your Organisation | IPGS";


        if (descriptionMeta) {

            descriptionMeta.content =
                "Explore IPGS network technology services for operational technology, telecom, and enterprise IT projects, and find the right specialists for your goals.";

        }


        if (keywordMeta) {

            keywordMeta.content =
                "network technology services, operational technology services, telecom network services, enterprise IT services";

        }


        return () => {

            document.title =
                previousTitle;


            if (
                descriptionMeta &&
                previousDescription !== undefined
            ) {

                descriptionMeta.content =
                    previousDescription;

            }


            if (
                keywordMeta &&
                previousKeywords !== undefined
            ) {

                keywordMeta.content =
                    previousKeywords;

            }

        };

    }, []);



    /* =====================================================
       SCROLL REVEAL
    ===================================================== */

    useEffect(() => {

        const root =
            rootRef.current;

        if (!root) return;


        const elements =
            root.querySelectorAll<HTMLElement>(
                "[data-services-reveal]"
            );


        if (
            !("IntersectionObserver" in window)
        ) {

            elements.forEach(
                (element) =>
                    element.classList.add(
                        "is-visible"
                    )
            );

            return;

        }


        const observer =
            new IntersectionObserver(
                (entries) => {

                    entries.forEach(
                        (entry) => {

                            if (
                                entry.isIntersecting
                            ) {

                                entry.target.classList.add(
                                    "is-visible"
                                );

                                observer.unobserve(
                                    entry.target
                                );

                            }

                        }
                    );

                },
                {
                    threshold: 0.1,
                    rootMargin:
                        "0px 0px -7% 0px",
                }
            );


        elements.forEach(
            (element) =>
                observer.observe(
                    element
                )
        );


        return () =>
            observer.disconnect();

    }, []);



    return (

        <div
            className="js-scroll ipgs-services-page"
            ref={rootRef}
        >


            {/* =====================================================
                HERO
            ===================================================== */}

            <div className="hero-data-bottom">

                <div className="services-home-hero desck-about">

                    <div className="title-of-hero">

                        <p>
                            Network Know-How, Packaged and
                            <br />
                            Delivered for Growth
                        </p>


                        <span>

                            <Link to="/">
                                Home
                            </Link>

                            {" - "}

                            Services

                        </span>

                    </div>

                </div>

            </div>



            {/* =====================================================
                INTRO
            ===================================================== */}

            <section className="ipgs-services-intro">

                <div className="container">

                    <div className="ipgs-services-intro-layout">


                        <div
                            className="ipgs-services-intro-copy"
                            data-services-reveal
                        >

                            <div className="ipgs-services-label">

                                <span></span>

                                Network Technology Services

                            </div>


                            <p>
                                Choose IPGS for network technology services, and you'll get specialists who understand the pressure of keeping critical systems live. Tell us where you're heading, and we'll help you get there.
                            </p>


                            <a
                                href="#ipgs-services-categories"
                                className="ipgs-services-primary-btn"
                            >

                                See where we can help

                                <i
                                    className="ri-arrow-down-line"
                                    aria-hidden="true"
                                />

                            </a>

                        </div>


                        <div
                            className="ipgs-services-intro-visual"
                            data-services-reveal
                            style={delay(120)}
                        >

                            <img
    src={NetworkTechnologyImage}
    alt="IPGS specialists planning a network project around a table"
/>


                            <div className="ipgs-services-intro-badge">

                                <i
                                    className="ri-global-line"
                                    aria-hidden="true"
                                />

                                <div>

                                    <strong>
                                        One IPGS team
                                    </strong>

                                    <span>
                                        Multiple technology disciplines
                                    </span>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </section>



            {/* =====================================================
                SERVICE CATEGORIES
            ===================================================== */}

            <section
                className="ipgs-services-categories"
                id="ipgs-services-categories"
            >

                <div className="container">


                    <div className="ipgs-services-section-heading">


                        <div
                            className="ipgs-services-label"
                            data-services-reveal
                        >

                            <span></span>

                            Our Services

                        </div>


                        <div className="ipgs-services-heading-grid">


                            <h2
                                data-services-reveal
                            >
                                Find the Right Team for Your Project
                            </h2>


                            <p
                                data-services-reveal
                                style={delay(100)}
                            >
                                No two projects are ever the same when IPGS is in the driving seat. That’s because we build every solution from scratch — according to your specific needs. But most of what we do when it comes to network technology services falls into one of three categories.
                            </p>

                        </div>

                    </div>



                    <div className="ipgs-services-category-list">


                        {serviceCategories.map(
                            (
                                service
                            ) => (

                                <article
                                    className="ipgs-services-category"
                                    key={
                                        service.title
                                    }
                                    data-services-reveal
                                >


                                    {/* IMAGE PANEL */}

                                    <div className="ipgs-services-category-image">


                                        <img
                                            src={
                                                service.image
                                            }
                                            alt={
                                                service.imageAlt
                                            }
                                        />


                                        <div className="ipgs-services-category-image-overlay">

                                            <div>

                                                <small>
                                                    {
                                                        service.eyebrow
                                                    }
                                                </small>


                                                <h3>
                                                    {
                                                        service.title
                                                    }
                                                </h3>

                                            </div>

                                        </div>

                                    </div>



                                    {/* CONTENT */}

                                    <div className="ipgs-services-category-content">


                                        <div className="ipgs-services-category-heading">


                                            <div>

                                                <span className="ipgs-services-category-kicker">
                                                    {
                                                        service.eyebrow
                                                    }
                                                </span>


                                                <h3>
                                                    {
                                                        service.title
                                                    }
                                                </h3>

                                            </div>


                                            <Link
                                                to={
                                                    service.link
                                                }
                                                className="ipgs-services-category-arrow"
                                                aria-label={`View ${service.title}`}
                                            >

                                                <i
                                                    className="ri-arrow-right-up-line"
                                                    aria-hidden="true"
                                                />

                                            </Link>

                                        </div>


                                        <p className="ipgs-services-category-description">
                                            {
                                                service.description
                                            }
                                        </p>



                                        <div className="ipgs-services-subservice-list">


                                            {service.items.map(
                                                (
                                                    item,
                                                    itemIndex
                                                ) => (

                                                    <Link
                                                        to={
                                                            item.link
                                                        }

                                                        className="ipgs-services-subservice"

                                                        key={
                                                            item.title
                                                        }

                                                        style={
                                                            delay(
                                                                itemIndex *
                                                                60
                                                            )
                                                        }
                                                    >

                                                        <div className="ipgs-services-subservice-copy">

                                                            <h4>
                                                                {
                                                                    item.title
                                                                }
                                                            </h4>


                                                            <p>
                                                                {
                                                                    item.description
                                                                }
                                                            </p>

                                                        </div>


                                                        <i
                                                            className="ri-arrow-right-line"
                                                            aria-hidden="true"
                                                        />

                                                    </Link>

                                                )
                                            )}

                                        </div>



                                        {/* <Link
                                            to={
                                                service.link
                                            }
                                            className="ipgs-services-category-btn"
                                        >

                                            {
                                                service.button
                                            }

                                            <i
                                                className="ri-arrow-right-up-line"
                                                aria-hidden="true"
                                            />

                                        </Link> */}

                                    </div>

                                </article>

                            )
                        )}

                    </div>

                </div>

            </section>



            {/* =====================================================
                ONE PARTNER
            ===================================================== */}

            <section className="ipgs-services-partner">

                <div className="container">


                    <div className="ipgs-services-partner-heading">


                        <div
                            className="ipgs-services-label ipgs-services-label-light"
                            data-services-reveal
                        >

                            <span></span>

                            One Connected Partner

                        </div>


                        <h2
                            data-services-reveal
                            style={delay(80)}
                        >
                            Multiple Network Technology Services, One Partner
                        </h2>


                        <div className="ipgs-services-partner-intro">


                            <p
                                data-services-reveal
                                style={delay(130)}
                            >
                                The projects we deliver never involve off-the-peg solutions. A rail upgrade may need stronger cybersecurity, and a telecom rollout might call for new cloud capacity.
                            </p>


                            <p
                                data-services-reveal
                                style={delay(180)}
                            >
                                We bring the right people together, so you get joined-up network technology services without managing the handovers yourself.
                            </p>

                        </div>

                    </div>



                    <div className="ipgs-services-partner-grid">


                        <article
                            className="ipgs-services-partner-card"
                            data-services-reveal
                        >

                            <div className="ipgs-services-partner-card-icon">

                                <i
                                    className="ri-focus-3-line"
                                    aria-hidden="true"
                                />

                            </div>


                            <h3>
                                Network Technology Services Shaped Around Your Goals
                            </h3>


                            <p>
                                Once we understand what you want to achieve, we'll suggest the mix of skills that gets you there. You can start with a single piece of work and add more as your plans grow.
                            </p>

                        </article>



                        <article
                            className="ipgs-services-partner-card"
                            data-services-reveal
                            style={delay(120)}
                        >

                            <div className="ipgs-services-partner-card-icon">

                                <i
                                    className="ri-24-hours-line"
                                    aria-hidden="true"
                                />

                            </div>


                            <h3>
                                Support That Continues After Go-Live
                            </h3>


                            <p>
                                Our involvement doesn't have to end when your system goes live. We can monitor and support it, leaving your team free to focus on its own priorities.
                            </p>

                        </article>

                    </div>

                </div>

            </section>



            {/* =====================================================
                CTA
            ===================================================== */}

            <section className="ipgs-services-final-cta">

                <div
                    className="ipgs-services-final-decoration"
                    aria-hidden="true"
                >

                    <span></span>
                    <span></span>
                    <span></span>

                </div>


                <div className="container">


                    <div className="ipgs-services-final-layout">


                        <div
                            className="ipgs-services-final-copy"
                            data-services-reveal
                        >

                            <div className="ipgs-services-label">

                                <span></span>

                                Start a Conversation

                            </div>


                            <h2>
                                Lasting Connection Starts with a Conversation
                            </h2>


                            <p>
                                Share your plans with us, and we'll connect you with the people best placed to deliver them. Your network technology services can begin with one conversation.
                            </p>

                        </div>



                        <div
                            className="ipgs-services-final-action"
                            data-services-reveal
                            style={delay(120)}
                        >

                            <Link
                                to="/contact"
                                className="ipgs-services-final-btn"
                            >

                                Talk to Our Team

                                <i
                                    className="ri-arrow-right-up-line"
                                    aria-hidden="true"
                                />

                            </Link>

                        </div>

                    </div>

                </div>

            </section>

        </div>

    );

};


export default Services;