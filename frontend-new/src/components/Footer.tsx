import { Link } from "react-router-dom";

import HeaderLogo from "../assets/images/logo.png";
import { COOKIE_SETTINGS_EVENT } from "./CookieConsent";

import Certificate01 from "../assets/images/ipgs-certifi-01.png";
import Certificate02 from "../assets/images/ipgs-certifi-02.png";
import Certificate03 from "../assets/images/ipgs-certifi-03.png";
import Certificate04 from "../assets/images/ipgs-certifi-04.png";

const Footer = () => {

    return (

        <footer className="ipgs-new-footer">

            <div className="container">


                {/* =====================================================
                    MAIN FOOTER
                ===================================================== */}

                <div className="ipgs-new-footer-main">


                    {/* =================================================
                        BRAND COLUMN
                    ================================================= */}

                    <div className="ipgs-new-footer-brand">

                        <Link
                            to="/"
                            className="ipgs-new-footer-logo"
                        >

                            <img
                                src={HeaderLogo}
                                alt="IP Global Services"
                            />

                        </Link>


                        <p className="ipgs-new-footer-description">
                            Secure, scalable technology solutions across
                            IT, cloud, cybersecurity, data centres and
                            telecom.
                        </p>


                        {/* SOCIAL */}

                        <div className="ipgs-new-footer-social-title">
                            Follow Us
                        </div>


                        <div className="ipgs-new-footer-socials">

                            <a
                                href="https://www.linkedin.com/"
                                target="_blank"
                                rel="noreferrer"
                                aria-label="LinkedIn"
                            >
                                <i className="ri-linkedin-fill"></i>
                            </a>


                            {/* <a
                                href="https://www.youtube.com/"
                                target="_blank"
                                rel="noreferrer"
                                aria-label="YouTube"
                            >
                                <i className="ri-youtube-fill"></i>
                            </a>


                            <a
                                href="https://www.facebook.com/"
                                target="_blank"
                                rel="noreferrer"
                                aria-label="Facebook"
                            >
                                <i className="ri-facebook-fill"></i>
                            </a>


                            <a
                                href="https://www.instagram.com/"
                                target="_blank"
                                rel="noreferrer"
                                aria-label="Instagram"
                            >
                                <i className="ri-instagram-line"></i>
                            </a> */}

                        </div>

                    </div>



                    {/* =================================================
                        COMPANY
                    ================================================= */}

                    <div className="ipgs-new-footer-column">

                        <h4>
                            Company
                        </h4>


                        <ul>

                            <li>
                                <Link to="/AboutUs">
                                    About IPGS
                                </Link>
                            </li>


                            <li>
                                <Link to="/how-we-work">
                                    How We Work
                                </Link>
                            </li>


                            {/* <li>
                                <Link to="#">
                                    Our Team
                                </Link>
                            </li> */}


                            <li>
                                <Link to="/culture">
                                    Culture
                                </Link>
                            </li>


                            <li>
                                <Link to="/careers">
                                    Careers
                                </Link>
                            </li>


                            <li>
                                <Link to="/ipgs-academy">
                                    IPGS Academy
                                </Link>
                            </li>

                        </ul>

                    </div>



                    {/* =================================================
                        SERVICES
                    ================================================= */}

                    <div className="ipgs-new-footer-column ipgs-new-footer-services">

                        <h4>
                            Services
                        </h4>


                        <ul>

                            <li>
                                <Link to="/services">
                                    Telecom Network Services
                                </Link>
                            </li>

                            <li>
                                <Link to="/services">
                                    Operational Technology
                                </Link>
                            </li>


                            


                            <li>
                                <Link to="/services">
                                    Enterprise IT Services
                                </Link>
                            </li>


                            <li>
                                <Link to="/services">
                                    Cybersecurity
                                </Link>
                            </li>


                            <li>
                                <Link to="/services">
                                    Infrastructure & Cloud
                                </Link>
                            </li>


                            <li>
                                <Link to="/services">
                                    Data Centre Services
                                </Link>
                            </li>

                        </ul>

                    </div>



                    {/* =================================================
                        CONTACT
                    ================================================= */}

                    <div className="ipgs-new-footer-contact">

                        <h4>
                            Contact
                        </h4>


                        {/* EMAIL */}

                        <a
                            href="mailto:info@ipgs.net"
                            className="ipgs-new-footer-contact-item"
                        >

                            <span className="ipgs-new-footer-contact-icon">

                                <i className="ri-mail-line"></i>

                            </span>


                            <span className="ipgs-new-footer-contact-text">

                                <small>
                                    Email
                                </small>

                                <strong>
                                    info@ipgs.net
                                </strong>

                            </span>

                        </a>


                        {/* PHONE */}

                        <a
                            href="tel:+441182066657"
                            className="ipgs-new-footer-contact-item"
                        >

                            <span className="ipgs-new-footer-contact-icon">

                                <i className="ri-phone-line"></i>

                            </span>


                            <span className="ipgs-new-footer-contact-text">

                                <small>
                                    Call us
                                </small>

                                <strong>
                                    +44 (0) 118 206 6657
                                </strong>

                            </span>

                        </a>


                        {/* LOCATIONS */}

                        <div className="ipgs-new-footer-contact-item">

                            <span className="ipgs-new-footer-contact-icon">

                                <i className="ri-map-pin-line"></i>

                            </span>


                            <span className="ipgs-new-footer-contact-text">

                                <small>
                                    Global presence
                                </small>

                                <strong>
                                    United Kingdom · India · UAE ·
                                    Poland · Australia
                                </strong>

                            </span>

                        </div>


{/* CERTIFICATES */}

<div className="ipgs-new-footer-certificates">

    <div className="ipgs-new-footer-certificates-title">
        Certifications
    </div>

    <div className="ipgs-new-footer-certificates-row">

        <div className="ipgs-new-footer-certificate">
            <img
                src={Certificate01}
                alt="IPGS Certification"
            />
        </div>

        <div className="ipgs-new-footer-certificate">
            <img
                src={Certificate02}
                alt="IPGS Certification"
            />
        </div>

        <div className="ipgs-new-footer-certificate">
            <img
                src={Certificate03}
                alt="IPGS Certification"
            />
        </div>

        <div className="ipgs-new-footer-certificate">
            <img
                src={Certificate04}
                alt="IPGS Certification"
            />
        </div>

    </div>

</div>

                    </div>

                </div>



                {/* =====================================================
                    BOTTOM
                ===================================================== */}

                <div className="ipgs-new-footer-bottom">

                    <p>
                        © 2026{" "}

                        <Link to="/">
                            IP Global Services
                        </Link>

                        . All Rights Reserved.
                    </p>


                    <div className="ipgs-new-footer-bottom-right">
                        <Link to="/terms-of-service">
    Terms of Service
</Link>
<Link to="/privacy-policy">
    Privacy Policy
</Link>
<button
    type="button"
    className="ipgs-new-footer-cookie-settings"
    onClick={() =>
        window.dispatchEvent(
            new Event(COOKIE_SETTINGS_EVENT)
        )
    }
>
    Cookie Settings
</button>
                        {/* <span>
                            Technical excellence, delivered.
                        </span> */}

                    </div>

                </div>

            </div>


            {/* =====================================================
                DECORATION
            ===================================================== */}

            <div className="ipgs-new-footer-decoration"></div>

        </footer>

    );

};


export default Footer;