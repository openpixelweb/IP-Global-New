import { useEffect, useRef } from "react";
import type { FC } from "react";
import { Link } from "react-router-dom";

import "../assets/css/industries.css";


/* ==========================================
   TYPES
========================================== */

interface Industry {
    title: string;
    description: string;
    icon: string;
}


/* ==========================================
   INDUSTRIES
========================================== */

const industries: Industry[] = [
    {
        title: "Telecoms",

        description:
            "Mobile operators, including multiple Tier-1 UK operators, turn to us for network design, rollout, and specialist engineers. Upgrades and migrations finish on time, and customers stay connected.",

        icon: "ri-base-station-line",
    },

    {
        title: "Enterprise organisations",

        description:
            "Growing businesses come to us for networks that scale with them. A first batch of locations can lead to a full programme when the time is right. As an estate expands, the solution scales to match without compromising on quality or long-term reliability.",

        icon: "ri-building-4-line",
    },

    {
        title: "Retail",

        description:
            "Shops and shopping centres need Wi-Fi that just works, so we survey and design each network around the space. Customers and staff stay connected during even the busiest traffic days.",

        icon: "ri-store-2-line",
    },

    {
        title: "Banking & financial services",

        description:
            "Financial firms ask us for secure, dependable networks that protect sensitive data and meet compliance demands. In busy, shared office buildings, well-installed Wi-Fi keeps people connected wherever they’re working that day.",

        icon: "ri-bank-line",
    },

    {
        title: "Government & public sector",

        description:
            "Councils rely on secure, dependable technology to serve residents and deliver essential services. Local authorities get expertise and technical support from our team, including help with library networks. Staff gain dependable backing for the services residents use.",

        icon: "ri-government-line",
    },

    {
        title: "Healthcare",

        description:
            "Healthcare providers depend on systems that are secure and always available. The reliable networks we build strike the right balance, protecting sensitive patient records while digital health services stay accessible to the people who need them.",

        icon: "ri-hospital-line",
    },

    {
        title: "Education",

        description:
            "Universities and colleges look to us for connections that give students reliable access to information. Ageing Wi-Fi access points can be replaced across busy, multi-building campuses. Students and staff stay connected throughout, and teaching carries on as normal during the upgrade.",

        icon: "ri-graduation-cap-line",
    },

    {
        title: "Manufacturing",

        description:
            "Manufacturing businesses turn to us for networks built for industrial control. Factories stay efficient and safe with operational systems secured and connected to the IEC 62443 standard for industrial security. The result is a network that is as reliable as it is robust.",

        icon: "ri-settings-3-line",
    },

    {
        title: "Logistics & transportation",

        description:
            "Logistics and transport firms keep goods and people moving with help from our surveys and upgrade designs, at home or abroad. On the railways, supported signalling networks help passengers stay safe and on the move.",

        icon: "ri-truck-line",
    },

    {
        title: "Energy & utilities",

        description:
            "Energy and utility providers must keep networks safe and switched on. We secure control and monitoring systems to industrial security standards, which helps protect energy distribution from disruption. The result is infrastructure that keeps supplying when it matters most.",

        icon: "ri-flashlight-line",
    },

    {
        title: "Media & entertainment",

        description:
            "Media and entertainment brands need streaming that plays smoothly during periods of high demand. High-performance infrastructure from our engineers makes that happen. Content reaches viewers faster, and the busiest moments pass without a stutter.",

        icon: "ri-live-line",
    },

    {
        title: "Real estate & infrastructure",

        description:
            "Property owners and managing agents trust us with backbone networks, because tenants judge a building by its connection. Commercial properties perform smoothly, tenants get dependable service, and the building earns a stronger reputation.",

        icon: "ri-community-line",
    },
];


/* ==========================================
   MAIN PAGE
========================================== */

const Industries: FC = () => {

    const pageRef =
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


        let createdMeta:
            HTMLMetaElement | null =
            null;


        document.title =
            "IT and Network Services Across Industries | IPGS";


        const description =
            "IPGS delivers IT and network services across industries, from telecom and banking to education, energy, and government. Talk to us about your sector.";


        if (meta) {

            meta.content =
                description;

        } else {

            createdMeta =
                document.createElement(
                    "meta"
                );

            createdMeta.name =
                "description";

            createdMeta.content =
                description;

            document.head.appendChild(
                createdMeta
            );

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


            createdMeta?.remove();

        };

    }, []);


    /* ======================================
       SCROLL REVEAL
    ====================================== */

    useEffect(() => {

        const root =
            pageRef.current;


        if (!root) return;


        const elements =
            root.querySelectorAll<HTMLElement>(
                "[data-industries-reveal]"
            );


        const reducedMotion =
            window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches;


        if (
            reducedMotion ||
            typeof IntersectionObserver ===
                "undefined"
        ) {

            elements.forEach(
                (element) =>
                    element.classList.add(
                        "ind-visible"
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
                                    "ind-visible"
                                );

                                observer.unobserve(
                                    entry.target
                                );

                            }

                        }
                    );

                },
                {
                    threshold: 0.06,
                    rootMargin:
                        "0px 0px -20px 0px",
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
            ref={pageRef}
            className="js-scroll ipgs-industries-page"
        >


            {/* ======================================
                HERO
            ====================================== */}

            <div className="hero-data-bottom">

                <div className="services-home-hero desck-about ipgs-ind-banner">

                    <div className="title-of-hero">

                        <p>
                            IT and network services for industries
                            <br />
                            where downtime isn’t an option
                        </p>


                        <span>

                            <Link to="/">
                                Home
                            </Link>

                            {" - "}

                            Industries

                        </span>

                    </div>

                </div>

            </div>



            {/* ======================================
                OPENING TEXT
            ====================================== */}

            <section className="ipgs-ind-statement">

                <div className="container">

                    <div className="ipgs-ind-statement-layout">


                        <div data-industries-reveal>

                            <div className="ipgs-ind-label">

                                <span></span>

                                THE IPGS APPROACH

                            </div>


                            <h2>
                                IT solutions built to
                                keep things
                                <span>
                                    {" "}running smoothly
                                </span>
                            </h2>

                        </div>



                        <div
                            className="ipgs-ind-statement-copy"
                            data-industries-reveal
                        >

                            <p>
                                Every sector runs on a network, and every sector feels it when that network slips. A slow campus or a stalled control system can cost you time and trust, which is why we take every connection seriously.
                            </p>


                            <p>
                                Industries of all kinds depend on connections that are properly built and looked after, which is where we come in. People can then get on with their work without worrying about the technical stuff that keeps things moving.
                            </p>


                            <p>
                                Networks, security, cloud, and infrastructure are all covered by our in-house engineers. You deal with one team that understands your sector and stays with you from first survey to final handover.
                            </p>


                            <div className="ipgs-ind-statement-highlight">

                                <i
                                    className="ri-shield-check-line"
                                    aria-hidden="true"
                                ></i>


                                <strong>
                                    Not a single client has left us since 2016, because the true measure of success is whether you come back.
                                </strong>

                            </div>

                        </div>

                    </div>

                </div>

            </section>



            {/* ======================================
                INDUSTRIES
            ====================================== */}

            <section
                className="ipgs-ind-directory"
                id="ipgs-industry-sectors"
                aria-labelledby="ipgs-ind-directory-title"
            >

                <div className="container">


                    <div
                        className="ipgs-ind-directory-heading"
                        data-industries-reveal
                    >

                        <div className="ipgs-ind-label">

                            <span></span>

                            SECTORS WE SUPPORT

                        </div>


                        <div className="ipgs-ind-directory-heading-grid">


                            <h2
                                id="ipgs-ind-directory-title"
                            >
                                Technology solutions for
                                <span>
                                    {" "}diverse industries
                                </span>
                            </h2>


                            <p>
                                Every industry has its own technology demands and pressures. Critical industries and infrastructure are the focus of our expertise in IT, network solutions, and operational technology. Each solution is built for purpose from the ground up, so teams spend less time on technology and more time on the work.
                            </p>

                        </div>

                    </div>



                    <div className="ipgs-industry-grid">

                        {industries.map(
                            (
                                industry,
                                index
                            ) => (

                                <article
                                    key={
                                        industry.title
                                    }
                                    className="ipgs-industry-item"
                                    data-industries-reveal
                                    style={{
                                        animationDelay:
                                            `${(index % 3) * 80}ms`,
                                    }}
                                >

                                    <div className="ipgs-industry-top">

                                        <div className="ipgs-industry-icon">

                                            <i
                                                className={
                                                    industry.icon
                                                }
                                                aria-hidden="true"
                                            ></i>

                                        </div>

                                    </div>


                                    <h3>
                                        {
                                            industry.title
                                        }
                                    </h3>


                                    <p>
                                        {
                                            industry.description
                                        }
                                    </p>


                                    <span
                                        className="ipgs-industry-bottomline"
                                        aria-hidden="true"
                                    ></span>

                                </article>

                            )
                        )}

                    </div>

                </div>

            </section>



            {/* ======================================
                FINAL CTA
            ====================================== */}

            <section className="ipgs-ind-final">

                <div className="container">

                    <div className="ipgs-ind-final-layout">


                        <div data-industries-reveal>

                            <div className="ipgs-ind-label">

                                <span></span>

                                LET'S WORK TOGETHER

                            </div>


                            <h2>
                                Keep your industry connected
                                <span>
                                    {" "}and working at its best
                                </span>
                            </h2>


                            <p>
                                Whatever your sector, see how our IT and network services across industries can keep people connected and systems working.
                            </p>

                        </div>



                        <div
                            className="ipgs-ind-final-action"
                            data-industries-reveal
                        >

                            <Link
                                to="/contact"
                                className="ipgs-ind-final-btn"
                            >

                                Talk to us about your industry

                                <i
                                    className="ri-arrow-right-up-line"
                                    aria-hidden="true"
                                ></i>

                            </Link>

                        </div>

                    </div>

                </div>

            </section>

        </div>

    );

};


export default Industries;