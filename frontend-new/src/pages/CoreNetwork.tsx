import { useEffect, useRef } from "react";
import type { CSSProperties, FC } from "react";
import { Link } from "react-router-dom";

import "../assets/css/core-network.css";


/* ==========================================
   TYPES
========================================== */

interface CoreItem {
    title: string;
    description: string;
    icon: string;
}


/* ==========================================
   FIVE CORE NETWORK SERVICES
========================================== */

const coreServices: CoreItem[] = [
    {
        title:
            "Strengthen your team with core network delivery engineers",
        description:
            "Specialist engineers join your programme across design, build, test, and operations, so your milestones stay on track.",
        icon: "ri-team-line",
    },
    {
        title:
            "Deploy or migrate Data Core, 5G SA, Voice Core, SIP, and Service Layer Platforms with confidence",
        description:
            "Our migration support takes you from legacy systems to modern infrastructure across Data, Voice, Subscriber Management, and Service Layer Platforms. The engineers involved understand what a dropped call or session costs you.",
        icon: "ri-phone-line",
    },
    {
        title:
            "Build regulatory and security compliance into your programme from day one",
        description:
            "Regulatory guidance helps your programme meet Telecommunications Security Act and other region/company-specific security requirements as it goes. Compliance stays on schedule because nobody leaves it until the end.",
        icon: "ri-shield-check-line",
    },
    {
        title:
            "Get more from your network",
        description:
            "Performance optimisation looks across your whole core for improvements. Your network works harder, and your subscribers feel the difference.",
        icon: "ri-speed-up-line",
    },
    {
        title:
            "Give your team time back with automation and AI",
        description:
            "Core network automation and AI take repetitive work off your operations team. Your engineers spend their time on the problems that need a human.",
        icon: "ri-cpu-line",
    },
];


/* ==========================================
   FOUR OPERATOR ADVANTAGES
========================================== */

const coreAdvantages: CoreItem[] = [
    {
        title:
            "Speed when you need it",
        description:
            "We bring engineers on board quickly and with little fuss. Your timeline doesn't stop for onboarding or transition, so it’s our job to ensure speedy results that don’t interfere with your operations.",
        icon: "ri-timer-flash-line",
    },
    {
        title:
            "Experience from inside Tier 1 operators worldwide",
        description:
            "Our consultants and delivery engineers have spent years inside Tier 1 operators in the UK and worldwide. They've delivered significant, complex multi-vendor core network programmes, so they understand your world before they start.",
        icon: "ri-base-station-line",
    },
    {
        title:
            "Consultants and delivery engineers who take the initiative and remain proactive at all times",
        description:
            "Experienced consultants and delivery engineers support decisions about where your network goes next, and our end-to-end core network delivery capabilities take you from strategy through to optimisation.",
        icon: "ri-compass-3-line",
    },
    {
        title:
            "Core network services from a team that stays together",
        description:
            "We promote staff retention and track staff satisfaction levels, as settled teams deliver accurate and reliable work. You’ll see familiar faces from concept to completion, giving you the peace of mind that comes from knowing the people in control of your networks are fully invested in their continued success.",
        icon: "ri-group-line",
    },
];


/* ==========================================
   DELIVERY
========================================== */

const delivery = [
    {
        label: "Embedded expertise.",
        icon: "ri-node-tree",
    },
    {
        label: "Accountable delivery.",
        icon: "ri-shield-check-line",
    },
];


/* ==========================================
   ANIMATION DELAY
========================================== */

const delay = (ms: number): CSSProperties =>
    ({
        "--d": `${ms}ms`,
    }) as CSSProperties;


/* ==========================================
   MAIN COMPONENT
========================================== */

const CoreNetwork: FC = () => {

    const rootRef =
        useRef<HTMLDivElement>(null);


    /* ======================================
       SEO
    ====================================== */

    useEffect(() => {

        const previousTitle =
            document.title;

        const meta =
            document.querySelector<HTMLMetaElement>(
                'meta[name="description"]'
            );

        const previousDescription =
            meta?.content;


        document.title =
            "Proven Core Network Services | IPGS";


        if (meta) {
            meta.content =
                "IPGS provides core network services that support full end-to-end lifecycle delivery across Data, Voice, Service Layer, and Subscriber Management domains";
        }


        return () => {

            document.title =
                previousTitle;

            if (
                meta &&
                previousDescription !== undefined
            ) {
                meta.content =
                    previousDescription;
            }

        };

    }, []);


    /* ======================================
       SCROLL REVEAL
    ====================================== */

    useEffect(() => {

        const root =
            rootRef.current;

        if (!root) return;


        const items =
            root.querySelectorAll<HTMLElement>(
                "[data-reveal]"
            );


        if (
            !("IntersectionObserver" in window)
        ) {
            items.forEach(
                (el) =>
                    el.classList.add(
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
                    threshold: 0.12,
                    rootMargin:
                        "0px 0px -8% 0px",
                }
            );


        items.forEach(
            (el) =>
                observer.observe(el)
        );


        return () =>
            observer.disconnect();

    }, []);


    return (

        <div
            className="js-scroll ipgs-core-page is-anim"
            ref={rootRef}
        >


            {/* ==========================================
                HERO BANNER
            ========================================== */}

<div className="hero-data-bottom">

    <div className="services-home-hero desck-about">

        <div className="title-of-hero">

            <p>
                Core network services built on
                <br />
                real operator experience
            </p>

            <span>

                <Link to="/">
                    Home
                </Link>

                {" - "}

                <Link to="/telecom-network-services">
                    Telecom Network Services
                </Link>

                {" - "}

                Core Networks

            </span>

        </div>

    </div>

</div>




            {/* ==========================================
                TEXT AND IMAGE BLOCK
            ========================================== */}

<section className="ipgs-core-experience">

    <div className="container">

        <div className="ipgs-core-experience-grid">

            <div
                className="ipgs-core-ripple-panel"
                data-reveal="panel"
            >

                <span className="ipgs-core-tag">
                    Operator experience
                </span>

                <div
                    className="ipgs-core-ripple"
                    aria-hidden="true"
                >
                    <span></span>
                    <span></span>
                    <span></span>

                    <i className="ri-base-station-line"></i>
                </div>

                <strong>
                    Tier 1 operator experience in the UK and worldwide.
                </strong>

            </div>


            <div className="ipgs-core-experience-content">

                <div
                    className="ipgs-core-label"
                    data-reveal="up"
                >
                    <span></span>
                    Real-world delivery
                </div>

                <h2
                    data-reveal="up"
                    style={delay(100)}
                >
                    Our best work is barely noticed, and that’s fine with us
                </h2>

                <p
                    data-reveal="up"
                    style={delay(200)}
                >
                    Our core network services fit in-flight programmes that are already underway as well as new programme deliveries built from scratch, so your timeline keeps moving while our engineers get to work. A live migration can't pause for new people to find their feet, and a new programme needs a team that's productive from day one.
                </p>

                <p
                    data-reveal="up"
                    style={delay(280)}
                >
                    Consultants and delivery engineers here bring years of experience from inside numerous operators, including a Tier 1 UK MNO. They understand how an operator thinks, so they're useful from the first conversation.
                </p>

                <p
                    data-reveal="up"
                    style={delay(360)}
                >
                    Quality and accuracy of delivery keep clients with us and bring further work our way.
                </p>

            </div>

        </div>

    </div>

</section>


            {/* ==========================================
                FIVE COLUMN CARD SECTION
            ========================================== */}

            <section
                className="ipgs-core-services"
                id="core-network-services"
            >

                <div className="container">


                    <div className="ipgs-core-section-heading">

                        <div
                            className="ipgs-core-label"
                            data-reveal="up"
                        >
                            <span></span>
                            What we deliver
                        </div>


                        <div className="ipgs-core-heading-grid">

                            <h2
                                data-reveal="up"
                                style={delay(100)}
                            >
                                A proven approach to delivering best-in-class core networks
                            </h2>


                            <p
                                data-reveal="up"
                                style={delay(200)}
                            >
                                We’re here to support you, so we’ll take your lead and embed ourselves into your current network programmes seamlessly. The exact solution we provide will include one or more of the following actions:
                            </p>

                        </div>

                    </div>



                    <div className="ipgs-core-services-layout">


                        <aside
                            className="ipgs-core-delivery"
                            data-reveal="panel"
                        >

                            <span className="ipgs-core-tag">
                                Core network delivery
                            </span>


                            <ul>

                                {delivery.map(
                                    (item) => (

                                        <li
                                            key={
                                                item.label
                                            }
                                        >
                                            <i
                                                className={
                                                    item.icon
                                                }
                                                aria-hidden="true"
                                            />

                                            <strong>
                                                {
                                                    item.label
                                                }
                                            </strong>
                                        </li>

                                    )
                                )}

                            </ul>


                            <span
                                className="ipgs-core-scan"
                                aria-hidden="true"
                            />

                        </aside>



                        <div className="ipgs-core-services-list">

                            {coreServices.map(
                                (
                                    item,
                                    index
                                ) => (

                                    <article
                                        className="ipgs-core-service"
                                        key={
                                            item.title
                                        }
                                        data-reveal="up"
                                        style={
                                            delay(
                                                index *
                                                90
                                            )
                                        }
                                    >

                                        <div
                                            className="ipgs-core-service-icon"
                                            aria-hidden="true"
                                        >
                                            <i
                                                className={
                                                    item.icon
                                                }
                                            />
                                        </div>


                                        <div className="ipgs-core-service-content">

                                            <h3>
                                                {
                                                    item.title
                                                }
                                            </h3>

                                            <p>
                                                {
                                                    item.description
                                                }
                                            </p>

                                        </div>

                                    </article>

                                )
                            )}

                        </div>

                    </div>

                </div>

            </section>



            {/* ==========================================
                WHY MOBILE OPERATORS
            ========================================== */}

            <section className="ipgs-core-advantages">

                <div className="container">


                    <div className="ipgs-core-advantages-heading">

                        <div
                            className="ipgs-core-label"
                            data-reveal="up"
                        >
                            <span></span>
                            The IPGS advantage
                        </div>


                        <h2
                            data-reveal="up"
                            style={delay(100)}
                        >
                            Why mobile operators turn to IPGS for core network expertise
                        </h2>


                        <p
                            data-reveal="up"
                            style={delay(200)}
                        >
                            Four things set our core network team apart, and each one comes straight from how the team works. We’re judged by the projects we deliver and the services we migrate, which is why we’re so highly rated — and why we haven’t lost a single client since 2016.
                        </p>

                    </div>



                    <div className="ipgs-core-advantages-grid">

                        {coreAdvantages.map(
                            (
                                item,
                                index
                            ) => (

                                <article
                                    className="ipgs-core-advantage"
                                    key={
                                        item.title
                                    }
                                    data-reveal="up"
                                    style={
                                        delay(
                                            (
                                                index %
                                                2
                                            ) *
                                            140
                                        )
                                    }
                                >

                                    <div
                                        className="ipgs-core-advantage-icon"
                                        aria-hidden="true"
                                    >
                                        <i
                                            className={
                                                item.icon
                                            }
                                        />
                                    </div>


                                    <h3>
                                        {
                                            item.title
                                        }
                                    </h3>


                                    <p>
                                        {
                                            item.description
                                        }
                                    </p>

                                </article>

                            )
                        )}

                    </div>

                </div>

            </section>



            {/* ==========================================
                FINAL CTA
            ========================================== */}

            <section className="ipgs-core-final">

                <div
                    className="ipgs-core-signal"
                    aria-hidden="true"
                >
                    <span></span>
                    <span></span>
                    <span></span>
                    <i></i>
                </div>


                <div className="container">

                    <div className="ipgs-core-final-layout">

                        <div>

                            <div
                                className="ipgs-core-label"
                                data-reveal="up"
                            >
                                <span></span>
                                Let's work together
                            </div>


                            <h2
                                data-reveal="up"
                                style={delay(100)}
                            >
                                Start your core network programme with a conversation
                            </h2>


                            <p
                                data-reveal="up"
                                style={delay(200)}
                            >
                                Tell us about your delivery or migration, and we'll match you with engineers who know the territory. Get in touch this week and see how fast we can start.
                            </p>

                        </div>


                        <div
                            className="ipgs-core-final-action"
                            data-reveal="up"
                            style={delay(300)}
                        >

                            <Link
                                to="/contact"
                                className="ipgs-core-final-btn"
                            >
                                Speak to our core network team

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


export default CoreNetwork;