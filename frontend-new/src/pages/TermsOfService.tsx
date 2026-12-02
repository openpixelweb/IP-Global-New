import { useEffect, useRef } from "react";
import type { FC } from "react";
import { Link } from "react-router-dom";

import "../assets/css/terms-of-service.css";


const TermsOfService: FC = () => {

    const pageRef =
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
            "Terms of Service for IT and Network Services | IPGS";


        if (descriptionMeta) {

            descriptionMeta.content =
                "Read the terms of service for IP Global Services, covering our operational technology, telecom network, and enterprise IT services, and our website.";

        }


        if (keywordMeta) {

            keywordMeta.content =
                "terms of service, enterprise IT services, telecom network services, operational technology services";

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
            pageRef.current;

        if (!root) return;


        const elements =
            root.querySelectorAll<HTMLElement>(
                "[data-terms-reveal]"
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
                    threshold: 0.06,
                    rootMargin:
                        "0px 0px -5% 0px",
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
            className="js-scroll ipgs-terms-page"
            ref={pageRef}
        >


            {/* =====================================================
                BANNER
            ===================================================== */}

            <div className="hero-data-bottom">

                <div className="services-home-hero desck-about">

                    <div className="title-of-hero">

                        <p>
                            Terms of Service
                        </p>


                        <span>

                            <Link to="/">
                                Home
                            </Link>

                            {" - "}

                            Terms of Service

                        </span>

                    </div>

                </div>

            </div>



            {/* =====================================================
                MAIN CONTENT
            ===================================================== */}

            <section className="ipgs-terms-main">

                <div className="container">

                    <div className="ipgs-terms-layout">


                        {/* =================================================
                            SIDEBAR
                        ================================================= */}

                        <aside className="ipgs-terms-sidebar">

                            <div className="ipgs-terms-sidebar-inner">

                                <span className="ipgs-terms-sidebar-title">
                                    On this page
                                </span>


                                <nav aria-label="Terms of service sections">

                                    <a href="#who-we-are">
                                        Who We Are
                                    </a>

                                    <a href="#what-terms-cover">
                                        What These Terms Cover
                                    </a>

                                    <a href="#services-we-provide">
                                        The Services We Provide
                                    </a>

                                    <a href="#quotes-orders">
                                        Quotes, Orders, and Changes
                                    </a>

                                    <a href="#delivery">
                                        How We Deliver
                                    </a>

                                    <a href="#your-part">
                                        Your Part
                                    </a>

                                    <a href="#particular-services">
                                        Particular Services
                                    </a>

                                    <a href="#fees-payment">
                                        Fees and Payment
                                    </a>

                                    <a href="#intellectual-property">
                                        Intellectual Property
                                    </a>

                                    <a href="#confidentiality">
                                        Confidentiality
                                    </a>

                                    <a href="#liability">
                                        Liability
                                    </a>

                                    <a href="#ending-agreement">
                                        Ending an Agreement
                                    </a>

                                    <a href="#website-use">
                                        Using Our Website
                                    </a>

                                    <a href="#governing-law">
                                        Governing Law
                                    </a>

                                </nav>

                            </div>

                        </aside>



                        {/* =================================================
                            CONTENT
                        ================================================= */}

                        <main className="ipgs-terms-content">


                            <section
                                className="ipgs-terms-block"
                                id="who-we-are"
                                data-terms-reveal
                            >

                                <h2>
                                    Who We Are
                                </h2>


                                <p>
                                    IP Global Services Ltd is a private limited company registered in England and Wales under company number 08012620. [IPGS to confirm.]
                                </p>


                                <p>
                                    Our registered office is 1F02 West Wing, Arena Business Centre, 100 Berkshire Place, Wharfedale Road, Winnersh, RG41 5RD, United Kingdom.
                                </p>


                                <p>
                                    You can email{" "}

                                    <a href="mailto:info@ipgs.net">
                                        info@ipgs.net
                                    </a>

                                    {" "}or call{" "}

                                    <a href="tel:+441182066657">
                                        +44 (0) 118 206 6657
                                    </a>

                                    . [IPGS to confirm its VAT number, if registered.]
                                </p>


                                <p>
                                    In these terms, "we", "us", and "our" mean the IPGS company named in your quote or order. For website use, they mean IP Global Services Ltd.
                                </p>


                                <p>
                                    "You" means the organisation buying from us or the person using our website.
                                </p>

                            </section>



                            <section
                                className="ipgs-terms-block"
                                id="what-terms-cover"
                                data-terms-reveal
                            >

                                <h2>
                                    What These Terms of Service Cover
                                </h2>


                                <p>
                                    They apply to the services and products we supply to business clients, and to our website. We don't supply services to consumers. [IPGS to confirm.]
                                </p>


                                <p>
                                    A project may have several contract documents. If they conflict, they take priority in this order.
                                </p>


                                <ul>
                                    <li>
                                        Any signed master agreement.
                                    </li>

                                    <li>
                                        Your order, statement of work, or service level agreement.
                                    </li>

                                    <li>
                                        Our written quote or proposal.
                                    </li>

                                    <li>
                                        These terms.
                                    </li>
                                </ul>


                                <p>
                                    Your own purchase conditions don't apply unless we've agreed to them in writing.
                                </p>

                            </section>



                            <section
                                className="ipgs-terms-block"
                                id="services-we-provide"
                                data-terms-reveal
                            >

                                <h2>
                                    The Services We Provide
                                </h2>


                                <p>
                                    Exactly what we'll deliver is described in your quote or statement of work. Our services fall into the areas below.
                                </p>


                                <div className="ipgs-terms-service-grid">

                                    <article>

                                        <div className="ipgs-terms-service-icon">
                                            <i className="ri-train-line"></i>
                                        </div>

                                        <h3>
                                            Operational Technology Services
                                        </h3>

                                        <p>
                                            This covers technology projects and support for rail and transport, and for energy, oil, and gas.
                                        </p>

                                    </article>


                                    <article>

                                        <div className="ipgs-terms-service-icon">
                                            <i className="ri-base-station-line"></i>
                                        </div>

                                        <h3>
                                            Telecom Network Services
                                        </h3>

                                        <p>
                                            We provide services for core networks, radio access networks (RAN), and IP connectivity.
                                        </p>

                                    </article>


                                    <article>

                                        <div className="ipgs-terms-service-icon">
                                            <i className="ri-cloud-line"></i>
                                        </div>

                                        <h3>
                                            Enterprise IT Services
                                        </h3>

                                        <p>
                                            Our enterprise work includes cybersecurity, infrastructure and cloud, data centre services, and IT managed services. We also supply and distribute products.
                                        </p>

                                    </article>

                                </div>

                            </section>



                            <section
                                className="ipgs-terms-block"
                                id="quotes-orders"
                                data-terms-reveal
                            >

                                <h2>
                                    Quotes, Orders, and Changes
                                </h2>


                                <p>
                                    A quote is valid for [30 days, IPGS to confirm] unless it says otherwise. It isn't binding until we accept your order in writing.
                                </p>


                                <p>
                                    Either of us can ask for a change to the scope. Changes take effect once we've both agreed them in writing, including any effect on price and timing.
                                </p>

                            </section>



                            <section
                                className="ipgs-terms-block"
                                id="delivery"
                                data-terms-reveal
                            >

                                <h2>
                                    How We Deliver Our Services
                                </h2>


                                <p>
                                    We'll provide our services with reasonable care and skill, using suitably qualified people. We'll follow the specification agreed with you.
                                </p>


                                <p>
                                    Dates are estimates unless your agreement states that they're binding. We'll tell you promptly if something is likely to cause a delay.
                                </p>


                                <p>
                                    Subcontractors and group companies may help us deliver the work. We remain responsible for what they do on our behalf.
                                </p>

                            </section>



                            <section
                                className="ipgs-terms-block"
                                id="your-part"
                                data-terms-reveal
                            >

                                <h2>
                                    Your Part in a Successful Project
                                </h2>


                                <p>
                                    Good delivery depends on both of us. You agree to do the following.
                                </p>


                                <ul>

                                    <li>
                                        Give us accurate information and timely decisions.
                                    </li>

                                    <li>
                                        Provide safe access to your premises, equipment, and systems.
                                    </li>

                                    <li>
                                        Tell us about your safety, security, and access rules before work starts.
                                    </li>

                                    <li>
                                        Obtain the permits, licences, and consents needed on your side.
                                    </li>

                                    <li>
                                        Keep current backups of your data unless we've agreed to do this for you.
                                    </li>

                                    <li>
                                        Keep any passwords and access details we share secure.
                                    </li>

                                </ul>


                                <p>
                                    We aren't responsible for delay or failure caused by missing support from your side. Reasonable extra costs may be charged after we've told you about them.
                                </p>

                            </section>



                            <section
                                className="ipgs-terms-block"
                                id="particular-services"
                                data-terms-reveal
                            >

                                <h2>
                                    Terms for Particular Services
                                </h2>


                                <p>
                                    Some work carries extra conditions. These apply alongside the rest of this page.
                                </p>



                                <div className="ipgs-terms-subsection">

                                    <h3>
                                        Operational Technology Projects
                                    </h3>

                                    <p>
                                        Work on rail, energy, oil, or gas systems follows the safety and permit rules agreed for the location. Our people may stop work they consider unsafe.
                                    </p>

                                    <p>
                                        You remain responsible for operating your systems and for emergency arrangements.
                                    </p>

                                </div>



                                <div className="ipgs-terms-subsection">

                                    <h3>
                                        Telecom Network Work
                                    </h3>

                                    <p>
                                        We'll agree maintenance windows for planned work that may interrupt your network. Emergency changes may be needed at short notice.
                                    </p>

                                    <p>
                                        Faults in networks, power, or equipment controlled by others are outside our responsibility.
                                    </p>

                                </div>



                                <div className="ipgs-terms-subsection">

                                    <h3>
                                        Cybersecurity Services
                                    </h3>

                                    <p>
                                        Before any testing, you must give written authorisation and confirm you have permission for every system in scope.
                                    </p>

                                    <p>
                                        Security work reduces risk but can't guarantee that attacks or breaches won't happen.
                                    </p>

                                </div>



                                <div className="ipgs-terms-subsection">

                                    <h3>
                                        Cloud, Data Centre, and Managed Services
                                    </h3>

                                    <p>
                                        Service levels, response times, and any service credits apply only where your service level agreement sets them out.
                                    </p>

                                    <p>
                                        Third-party platforms are also subject to their providers' terms. We'll tell you which ones apply.
                                    </p>

                                </div>



                                <div className="ipgs-terms-subsection">

                                    <h3>
                                        Product Supply and Distribution
                                    </h3>

                                    <p>
                                        Delivery terms are set out in your order. Risk passes on delivery, and ownership passes once we've received payment in full. [IPGS to confirm.]
                                    </p>

                                    <p>
                                        Products carry the manufacturer's warranty and licence terms. Please report damage or shortages within [number] days of delivery.
                                    </p>

                                </div>

                            </section>



                            <section
                                className="ipgs-terms-block"
                                id="fees-payment"
                                data-terms-reveal
                            >

                                <h2>
                                    Fees and Payment
                                </h2>


                                <p>
                                    Prices are set out in your quote or order and exclude taxes unless stated. You'll pay any applicable VAT, duties, or withholding as the law requires.
                                </p>


                                <p>
                                    Invoices are due within [30 days, IPGS to confirm] of the invoice date. Tell us about any disputed amount promptly and pay the undisputed part on time.
                                </p>


                                <p>
                                    We may charge interest on late payments, including under the Late Payment of Commercial Debts (Interest) Act 1998 where it applies.
                                </p>


                                <p>
                                    If an undisputed invoice remains unpaid after written notice, we may suspend work until it's settled.
                                </p>

                            </section>



                            <section
                                className="ipgs-terms-block"
                                data-terms-reveal
                            >

                                <h2>
                                    If Something Isn't Right
                                </h2>


                                <p>
                                    Tell us in writing within [number] days if our work doesn't meet the agreed specification. We'll correct it or perform it again at no extra charge.
                                </p>


                                <p>
                                    Where correction isn't reasonably possible, we may refund the fees paid for the affected work. This doesn't cover problems caused by changes that others have made.
                                </p>


                                <p>
                                    To the extent the law allows, all other implied warranties and conditions are excluded.
                                </p>

                            </section>



                            <section
                                className="ipgs-terms-block"
                                id="intellectual-property"
                                data-terms-reveal
                            >

                                <h2>
                                    Intellectual Property
                                </h2>


                                <p>
                                    Each of us keeps the intellectual property we owned before the project. Our tools, methods, and know-how remain ours.
                                </p>


                                <p>
                                    Once you've paid in full, you may use the deliverables we create for your internal business purposes. Any transfer of ownership must be agreed in writing.
                                </p>


                                <p>
                                    Third-party software and products are licensed on their owners' terms.
                                </p>

                            </section>



                            <section
                                className="ipgs-terms-block"
                                id="confidentiality"
                                data-terms-reveal
                            >

                                <h2>
                                    Confidentiality and Data Protection
                                </h2>


                                <p>
                                    Both of us must protect confidential information and use it only for the agreed work. This duty continues after the work ends.
                                </p>


                                <p>
                                    Information may be shared where the law requires it, or with advisers and suppliers who need it and are bound to protect it.
                                </p>


                                <p>

                                    Our{" "}

                                    <Link to="/privacy-policy">
                                        Privacy Policy
                                    </Link>

                                    {" "}explains how we handle personal data. Where we process personal data for you, we'll agree data processing terms.

                                </p>


                                <p>
                                    Each of us will comply with applicable privacy laws, including the UK GDPR, the EU GDPR, and the Nigeria Data Protection Act 2023.
                                </p>

                            </section>



                            <section
                                className="ipgs-terms-block"
                                data-terms-reveal
                            >

                                <h2>
                                    Compliance With the Law
                                </h2>


                                <p>
                                    We'll each follow the anti-bribery, sanctions, and export control laws that apply to the work, including the Bribery Act 2010.
                                </p>


                                <p>
                                    You must not export or transfer products or technology in breach of those laws. We may pause or end an order if delivery would be unlawful.
                                </p>

                            </section>



                            <section
                                className="ipgs-terms-block"
                                id="liability"
                                data-terms-reveal
                            >

                                <h2>
                                    Our Liability to You
                                </h2>


                                <p>
                                    Nothing in these terms limits liability that can't be limited by law. This includes liability for death or personal injury caused by negligence, and for fraud.
                                </p>


                                <p>
                                    Subject to that, neither of us is liable for any of the following.
                                </p>


                                <ul>

                                    <li>
                                        Loss of profit, revenue, business, or contracts.
                                    </li>

                                    <li>
                                        Loss of anticipated savings, goodwill, or reputation.
                                    </li>

                                    <li>
                                        Business interruption.
                                    </li>

                                    <li>
                                        Any indirect or consequential loss.
                                    </li>

                                </ul>


                                <p>
                                    Our total liability for each order is limited to [the fees paid or payable under it in the previous 12 months, IPGS to confirm].
                                </p>


                                <p>
                                    This limit doesn't reduce your duty to pay our fees.
                                </p>

                            </section>



                            <section
                                className="ipgs-terms-block"
                                id="ending-agreement"
                                data-terms-reveal
                            >

                                <h2>
                                    Ending or Suspending an Agreement
                                </h2>


                                <p>
                                    Either of us may end an agreement by written notice in these situations.
                                </p>


                                <ul>

                                    <li>
                                        The other side commits a serious breach and doesn't fix it within [30] days of being asked.
                                    </li>

                                    <li>
                                        The breach is serious and can't be fixed.
                                    </li>

                                    <li>
                                        The other side becomes insolvent or stops trading.
                                    </li>

                                </ul>


                                <p>
                                    Any right to cancel for convenience, and its notice period, will be set out in your order or agreement.
                                </p>


                                <p>
                                    When an agreement ends, you'll pay for work done and for costs we've committed to and can't reasonably avoid. Each of us will return the other's property.
                                </p>

                            </section>



                            <section
                                className="ipgs-terms-block"
                                data-terms-reveal
                            >

                                <h2>
                                    Events Outside Our Control
                                </h2>


                                <p>
                                    Neither of us is liable for delay caused by events beyond reasonable control, such as natural disasters, conflict, or major network and power failures.
                                </p>


                                <p>
                                    The affected side must tell the other promptly and try to limit the impact. Payment for work already done remains due.
                                </p>

                            </section>



                            <section
                                className="ipgs-terms-block"
                                id="website-use"
                                data-terms-reveal
                            >

                                <h2>
                                    Using Our Website
                                </h2>


                                <p>
                                    These points apply to everyone who visits our website, including people who never buy from us.
                                </p>



                                <div className="ipgs-terms-subsection">

                                    <h3>
                                        What You Must Not Do
                                    </h3>


                                    <p>
                                        You agree not to do any of the following.
                                    </p>


                                    <ul>

                                        <li>
                                            Break any law or regulation that applies to you.
                                        </li>

                                        <li>
                                            Introduce viruses, malware, or other harmful material.
                                        </li>

                                        <li>
                                            Try to gain unauthorised access to the website, its servers, or connected systems.
                                        </li>

                                        <li>
                                            Disrupt the website, including through denial-of-service attacks.
                                        </li>

                                        <li>
                                            Probe, scan, or test for vulnerabilities without our written permission.
                                        </li>

                                        <li>
                                            Collect content or data by automated means without our written permission.
                                        </li>

                                        <li>
                                            Impersonate another person or organisation, or give false information.
                                        </li>

                                        <li>
                                            Send unsolicited advertising or bulk messages through our forms.
                                        </li>

                                        <li>
                                            Post or send anything defamatory, abusive, discriminatory, or infringing.
                                        </li>

                                    </ul>


                                    <p>
                                        Misuse may be a criminal offence, including under the Computer Misuse Act 1990. We may block access and report it to the relevant authorities.
                                    </p>

                                </div>



                                <div className="ipgs-terms-subsection">

                                    <h3>
                                        Website Content
                                    </h3>


                                    <p>
                                        We or our licensors own the website and its content. You may view and print pages for your own information or internal business reference.
                                    </p>


                                    <p>
                                        Written permission is needed before you copy, republish, or commercially exploit our content, name, or logo.
                                    </p>


                                    <p>
                                        The content is general information and isn't a binding offer or professional advice.
                                    </p>

                                </div>



                                <div className="ipgs-terms-subsection">

                                    <h3>
                                        Availability, Security, and Links
                                    </h3>


                                    <p>
                                        We don't promise that the website will always be available, secure, or free from errors. Please protect your own devices.
                                    </p>


                                    <p>
                                        Links to other websites are for convenience, and we aren't responsible for them. You may link fairly to our home page without implying our endorsement.
                                    </p>


                                    <p>
                                        To the extent the law allows, we aren't liable for loss arising from reliance on the website. The liability exceptions above still apply.
                                    </p>

                                </div>

                            </section>



                            <section
                                className="ipgs-terms-block"
                                id="governing-law"
                                data-terms-reveal
                            >

                                <h2>
                                    Governing Law and Disputes
                                </h2>


                                <p>
                                    Please raise any concern with us first. Senior representatives from both sides will try to resolve it within [30] days.
                                </p>


                                <p>
                                    The law of England and Wales governs these terms, including non-contractual claims, and its courts have exclusive jurisdiction. [IPGS to confirm.]
                                </p>


                                <p>
                                    A signed agreement with one of our group companies may choose a different law or forum. Mandatory local laws still apply.
                                </p>


                                <p>
                                    Either of us may seek urgent relief from a court at any time.
                                </p>

                            </section>



                            <section
                                className="ipgs-terms-block"
                                data-terms-reveal
                            >

                                <h2>
                                    General Terms and Updates
                                </h2>


                                <p>
                                    If part of these terms is invalid, the rest still applies. A delay in enforcing a right doesn't mean it's been given up.
                                </p>


                                <p>
                                    Neither of us may transfer an agreement without the other's written consent, which mustn't be unreasonably withheld.
                                </p>


                                <p>
                                    Nobody outside the agreement has a right to enforce it. Formal notices must be in writing and sent to the address in the order.
                                </p>


                                <p>
                                    We may update these terms from time to time. Each order stays subject to the version in force when we accepted it.
                                </p>

                            </section>


                        </main>

                    </div>

                </div>

            </section>



            {/* =====================================================
                FINAL CTA
            ===================================================== */}

            <section className="ipgs-terms-cta">

                <div
                    className="ipgs-terms-cta-decoration"
                    aria-hidden="true"
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </div>


                <div className="container">

                    <div className="ipgs-terms-cta-layout">

                        <div
                            className="ipgs-terms-cta-content"
                            data-terms-reveal
                        >

                            <div className="ipgs-terms-label ipgs-terms-label-light">

                                <span></span>

                                Questions About These Terms

                            </div>


                            <h2>
                                Speak to Our Team About These Terms
                            </h2>


                            <p>

                                Send any question to{" "}

                                <a href="mailto:info@ipgs.net">
                                    info@ipgs.net
                                </a>

                                {" "}and we'll be glad to help.

                            </p>

                        </div>


                        <div
                            className="ipgs-terms-cta-action"
                            data-terms-reveal
                        >

                            <Link
                                to="/contact"
                                className="ipgs-terms-cta-btn"
                            >

                                Contact us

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


export default TermsOfService;