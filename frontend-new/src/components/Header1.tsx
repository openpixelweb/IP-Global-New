import React, {
    useEffect,
    useRef,
    useState,
} from "react";

import {
    Link,
    useLocation,
} from "react-router-dom";

import LogoSvg from "../assets/images/logo.png";


type MenuItem = {
    title: string;
    link: string;
    children?: MenuItem[];
};


const menuItems: MenuItem[] = [

    


    // {
    //     title: "Operational Technology",
    //     link: "/operational-technology",
    //     children: [
    //         {
    //             title: "Rail & Transport",
    //             link: "/rail-transport",
    //         },
    //         {
    //             title: "Energy, Oil & Gas",
    //             link: "/energy-oil-gas",
    //         },
    //     ],
    // },


    // {
    //     title: "Telecom Network Services",
    //     link: "/telecom-network-services",
    //     children: [
    //         {
    //             title: "Core Network",
    //             link: "/core-network",
    //         },
    //         {
    //             title: "RAN",
    //             link: "/ran",
    //         },
    //         {
    //             title: "Cybersecurity",
    //             link: "/cybersecurity",
    //         },
    //         {
    //             title: "IP Networks / Transmission",
    //             link: "/ip-connectivity",
    //         },
    //     ],
    // },


    // {
    //     title: "Enterprise IT Services",
    //     link: "/enterprise-it-services",
    //     children: [
    //         {
    //             title: "Infrastructure & Cloud",
    //             link: "/infrastructure-cloud",
    //         },
    //         {
    //             title: "Data Centre Services",
    //             link: "/data-centre",
    //         },
    //         {
    //             title: "IT Managed Services",
    //             link: "/it-managed-services",
    //         },
    //         {
    //             title: "Product Distribution & Aggregator",
    //             link: "/distribution",
    //         },
    //     ],
    // },


    {
        title: "Our Services",
        link: "/services",
    },

    {
        title: "Industries",
        link: "/industries",
    },
    {
        title: "About IPGS",
        link: "/AboutUs",
        children: [
            {
                title: "How We Work",
                link: "/how-we-work",
            },
            // {
            //     title: "Our Team",
            //     link: "/our-team",
            // },
            {
                title: "Culture",
                link: "/culture",
            },
            {
                title: "Careers",
                link: "/careers",
            },
            {
                title: "IPGS Academy",
                link: "/ipgs-academy",
            },
            {
                title: "CSR",
                link: "/csr",
            },
        ],
    },


    // {
    //     title: "Blog",
    //     link: "/blog",
    // },

];


const Header1: React.FC = () => {

    const { pathname } =
        useLocation();


    const [
        scrollActive,
        setScrollActive,
    ] = useState(false);


    const [
        menuOpen,
        setMenuOpen,
    ] = useState(false);


    const [
        desktopMenu,
        setDesktopMenu,
    ] = useState<string | null>(
        null
    );


    const [
        mobileSubmenu,
        setMobileSubmenu,
    ] = useState<string | null>(
        null
    );


    const closeTimer =
        useRef<ReturnType<typeof setTimeout> | null>(
            null
        );


    /* =====================================================
       ACTIVE ROUTE
    ===================================================== */

    const isActive = (
        path: string
    ) => {

        if (path === "/") {
            return pathname === "/";
        }


        return (
            pathname === path ||
            pathname.startsWith(
                `${path}/`
            )
        );

    };


    /* =====================================================
       TIMER
    ===================================================== */

    const clearCloseTimer = () => {

        if (closeTimer.current) {

            clearTimeout(
                closeTimer.current
            );


            closeTimer.current =
                null;

        }

    };


    /* =====================================================
       DESKTOP OPEN
    ===================================================== */

    const openDesktopMenu = (
        title: string
    ) => {

        clearCloseTimer();

        setDesktopMenu(
            title
        );

    };


    /* =====================================================
       DESKTOP DELAYED CLOSE
    ===================================================== */

    const closeDesktopMenuDelayed = () => {

        clearCloseTimer();


        closeTimer.current =
            setTimeout(() => {

                setDesktopMenu(
                    null
                );

            }, 300);

    };


    /* =====================================================
       DESKTOP IMMEDIATE CLOSE
    ===================================================== */

    const closeDesktopMenu = () => {

        clearCloseTimer();

        setDesktopMenu(
            null
        );

    };


    /* =====================================================
       DESKTOP CLICK TOGGLE
    ===================================================== */

    const toggleDesktopMenu = (
        title: string
    ) => {

        clearCloseTimer();


        setDesktopMenu(
            (current) =>
                current === title
                    ? null
                    : title
        );

    };


    /* =====================================================
       MOBILE
    ===================================================== */

    const closeMobileMenu = () => {

        setMenuOpen(false);

        setMobileSubmenu(
            null
        );

    };


    /* =====================================================
       SCROLL HEADER
    ===================================================== */

    useEffect(() => {

        const handleScroll = () => {

            setScrollActive(
                window.scrollY > 24
            );

        };


        handleScroll();


        window.addEventListener(
            "scroll",
            handleScroll
        );


        return () => {

            window.removeEventListener(
                "scroll",
                handleScroll
            );

        };

    }, []);


    /* =====================================================
       ROUTE CHANGE
    ===================================================== */

    useEffect(() => {

        closeDesktopMenu();

        closeMobileMenu();

    }, [pathname]);


    /* =====================================================
       BODY LOCK
    ===================================================== */

    useEffect(() => {

        document.body.style.overflow =
            menuOpen
                ? "hidden"
                : "";


        return () => {

            document.body.style.overflow =
                "";

        };

    }, [menuOpen]);


    /* =====================================================
       ESC CLOSE
    ===================================================== */

    useEffect(() => {

        const handleEsc = (
            event: KeyboardEvent
        ) => {

            if (
                event.key === "Escape"
            ) {

                closeDesktopMenu();

                closeMobileMenu();

            }

        };


        window.addEventListener(
            "keydown",
            handleEsc
        );


        return () => {

            window.removeEventListener(
                "keydown",
                handleEsc
            );

        };

    }, []);


    /* =====================================================
       CLEANUP
    ===================================================== */

    useEffect(() => {

        return () => {

            clearCloseTimer();

        };

    }, []);


    return (

        <header
            className={`
                ipgs-newnav-header
                ${
                    scrollActive
                        ? "ipgs-newnav-header-scrolled"
                        : ""
                }
            `}
        >


            <div className="ipgs-newnav-inner">


                {/* =========================
                    LOGO
                ========================= */}

                <Link
                    to="/"
                    className="ipgs-newnav-logo"
                    onClick={() => {

                        closeDesktopMenu();

                        closeMobileMenu();

                    }}
                >

                    <img
                        src={LogoSvg}
                        alt="IPGS"
                    />

                </Link>



                {/* =========================
                    DESKTOP MENU
                ========================= */}

                <nav
                    className="ipgs-newnav-desktop"
                    aria-label="Main navigation"
                >

                    <ul className="ipgs-newnav-list">


                        {menuItems.map(
                            (item) => {

                                const open =
                                    desktopMenu ===
                                    item.title;


                                return (

                                    <li
                                        key={
                                            item.title
                                        }

                                        className={`
                                            ipgs-newnav-item

                                            ${
                                                item.children
                                                    ? "ipgs-newnav-has-dropdown"
                                                    : ""
                                            }

                                            ${
                                                open
                                                    ? "ipgs-newnav-item-open"
                                                    : ""
                                            }

                                            ${
                                                isActive(
                                                    item.link
                                                )
                                                    ? "ipgs-newnav-active"
                                                    : ""
                                            }
                                        `}

                                        onMouseEnter={() => {

                                            if (
                                                item.children
                                            ) {

                                                openDesktopMenu(
                                                    item.title
                                                );

                                            }

                                        }}

                                        onMouseLeave={() => {

                                            if (
                                                item.children
                                            ) {

                                                closeDesktopMenuDelayed();

                                            }

                                        }}
                                    >


                                        <div className="ipgs-newnav-main-row">


                                            <Link
                                                to={
                                                    item.link
                                                }

                                                className="ipgs-newnav-main-link"

                                                onClick={() => {

                                                    closeDesktopMenu();

                                                }}
                                            >

                                                {
                                                    item.title
                                                }

                                            </Link>



                                            {item.children && (

                                                <button
                                                    type="button"

                                                    className="ipgs-newnav-arrow"

                                                    onClick={(
                                                        event
                                                    ) => {

                                                        event.preventDefault();

                                                        event.stopPropagation();


                                                        toggleDesktopMenu(
                                                            item.title
                                                        );

                                                    }}

                                                    onMouseEnter={() => {

                                                        clearCloseTimer();

                                                    }}

                                                    aria-expanded={
                                                        open
                                                    }
                                                >

                                                    <i
                                                        className={`
                                                            ri-arrow-down-s-line

                                                            ${
                                                                open
                                                                    ? "ipgs-newnav-arrow-open"
                                                                    : ""
                                                            }
                                                        `}
                                                    />

                                                </button>

                                            )}

                                        </div>



                                        {/* =========================
                                            DROPDOWN
                                        ========================= */}

                                        {item.children && (

                                            <div
                                                className={`
                                                    ipgs-newnav-dropdown-zone

                                                    ${
                                                        open
                                                            ? "ipgs-newnav-dropdown-zone-open"
                                                            : ""
                                                    }
                                                `}

                                                onMouseEnter={() => {

                                                    clearCloseTimer();

                                                    setDesktopMenu(
                                                        item.title
                                                    );

                                                }}

                                                onMouseLeave={() => {

                                                    closeDesktopMenuDelayed();

                                                }}
                                            >


                                                <div className="ipgs-newnav-hover-bridge"></div>


                                                <ul className="ipgs-newnav-dropdown">


                                                    {item.children.map(
                                                        (
                                                            child
                                                        ) => (

                                                            <li
                                                                key={
                                                                    child.title
                                                                }
                                                            >

                                                                <Link
                                                                    to={
                                                                        child.link
                                                                    }

                                                                    className={
                                                                        isActive(
                                                                            child.link
                                                                        )
                                                                            ? "ipgs-newnav-dropdown-active"
                                                                            : ""
                                                                    }

                                                                    onClick={() => {

                                                                        closeDesktopMenu();

                                                                    }}
                                                                >

                                                                    {
                                                                        child.title
                                                                    }

                                                                </Link>

                                                            </li>

                                                        )
                                                    )}

                                                </ul>

                                            </div>

                                        )}

                                    </li>

                                );

                            }
                        )}

                    </ul>

                </nav>



                {/* =========================
                    RIGHT
                ========================= */}

                <div className="ipgs-newnav-actions">


                    <Link
                        to="/contact"

                        className="ipgs-newnav-contact"

                        onClick={() => {

                            closeDesktopMenu();

                            closeMobileMenu();

                        }}
                    >

                        Contact Us

                        <i className="ri-arrow-right-up-line"></i>

                    </Link>



                    <button
                        type="button"

                        className={`
                            ipgs-newnav-mobile-toggle

                            ${
                                menuOpen
                                    ? "ipgs-newnav-mobile-toggle-open"
                                    : ""
                            }
                        `}

                        onClick={() => {

                            setMenuOpen(
                                (current) =>
                                    !current
                            );

                        }}

                        aria-expanded={
                            menuOpen
                        }
                    >

                        <span></span>
                        <span></span>
                        <span></span>

                    </button>

                </div>

            </div>



            {/* =====================================================
                MOBILE MENU
            ===================================================== */}

            <div
                className={`
                    ipgs-newnav-mobile-menu

                    ${
                        menuOpen
                            ? "ipgs-newnav-mobile-menu-open"
                            : ""
                    }
                `}
            >


                <button
                    type="button"

                    className="ipgs-newnav-backdrop"

                    onClick={
                        closeMobileMenu
                    }
                />



                <div className="ipgs-newnav-mobile-panel">


                    <div className="ipgs-newnav-mobile-head">


                        <Link
                            to="/"

                            className="ipgs-newnav-mobile-logo"

                            onClick={
                                closeMobileMenu
                            }
                        >

                            <img
                                src={LogoSvg}
                                alt="IPGS"
                            />

                        </Link>


                        <button
                            type="button"

                            className="ipgs-newnav-mobile-close"

                            onClick={
                                closeMobileMenu
                            }
                        >

                            <i className="ri-close-line"></i>

                        </button>

                    </div>



                    <nav className="ipgs-newnav-mobile-nav">

                        <ul>


                            {menuItems.map(
                                (item) => {

                                    const expanded =
                                        mobileSubmenu ===
                                        item.title;


                                    return (

                                        <li
                                            key={
                                                item.title
                                            }
                                        >


                                            <div className="ipgs-newnav-mobile-row">


                                                <Link
                                                    to={
                                                        item.link
                                                    }

                                                    onClick={
                                                        closeMobileMenu
                                                    }
                                                >

                                                    {
                                                        item.title
                                                    }

                                                </Link>



                                                {item.children && (

                                                    <button
                                                        type="button"

                                                        onClick={() => {

                                                            setMobileSubmenu(
                                                                expanded
                                                                    ? null
                                                                    : item.title
                                                            );

                                                        }}
                                                    >

                                                        <i
                                                            className={`
                                                                ri-arrow-down-s-line

                                                                ${
                                                                    expanded
                                                                        ? "ipgs-newnav-mobile-arrow-open"
                                                                        : ""
                                                                }
                                                            `}
                                                        />

                                                    </button>

                                                )}

                                            </div>



                                            {item.children && (

                                                <ul
                                                    className={`
                                                        ipgs-newnav-mobile-submenu

                                                        ${
                                                            expanded
                                                                ? "ipgs-newnav-mobile-submenu-open"
                                                                : ""
                                                        }
                                                    `}
                                                >


                                                    {item.children.map(
                                                        (
                                                            child
                                                        ) => (

                                                            <li
                                                                key={
                                                                    child.title
                                                                }
                                                            >

                                                                <Link
                                                                    to={
                                                                        child.link
                                                                    }

                                                                    onClick={
                                                                        closeMobileMenu
                                                                    }
                                                                >

                                                                    {
                                                                        child.title
                                                                    }

                                                                </Link>

                                                            </li>

                                                        )
                                                    )}

                                                </ul>

                                            )}

                                        </li>

                                    );

                                }
                            )}

                        </ul>

                    </nav>



                    <Link
                        to="/contact"

                        className="ipgs-newnav-mobile-contact"

                        onClick={
                            closeMobileMenu
                        }
                    >

                        Contact Us

                        <i className="ri-arrow-right-up-line"></i>

                    </Link>

                </div>

            </div>

        </header>

    );

};


export default Header1;