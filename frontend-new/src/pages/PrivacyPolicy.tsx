import { useEffect, useRef } from "react";
import type { FC } from "react";
import { Link } from "react-router-dom";

import "../assets/css/privacy-policy.css";


const PrivacyPolicy: FC = () => {

    const pageRef = useRef<HTMLDivElement>(null);


    /* =====================================================
       SEO
    ===================================================== */

    useEffect(() => {

        const previousTitle = document.title;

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
            "Privacy and Cookie Policy | IPGS";


        if (descriptionMeta) {

            descriptionMeta.content =
                "Find out how IP Global Services collects, uses, shares, and protects your personal data, and how you can control the cookies on our website.";

        }


        if (keywordMeta) {

            keywordMeta.content =
                "privacy policy, cookie policy, data protection, GDPR";

        }


        return () => {

            document.title = previousTitle;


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

        const root = pageRef.current;

        if (!root) return;


        const elements =
            root.querySelectorAll<HTMLElement>(
                "[data-privacy-reveal]"
            );


        if (!("IntersectionObserver" in window)) {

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
            className="js-scroll ipgs-privacy-page"
            ref={pageRef}
        >


            {/* =====================================================
                BANNER
            ===================================================== */}

            <div className="hero-data-bottom">

                <div className="services-home-hero desck-about">

                    <div className="title-of-hero">

                        <p>
                            Privacy Policy
                        </p>


                        <span>

                            <Link to="/">
                                Home
                            </Link>

                            {" - "}

                            Privacy Policy

                        </span>

                    </div>

                </div>

            </div>



            {/* =====================================================
                MAIN CONTENT
            ===================================================== */}

            <section className="ipgs-privacy-main">

                <div className="container">

                    <div className="ipgs-privacy-layout">


                        {/* =================================================
                            SIDEBAR
                        ================================================= */}

                        <aside className="ipgs-privacy-sidebar">

                            <div className="ipgs-privacy-sidebar-inner">

                                <span className="ipgs-privacy-sidebar-title">
                                    On this page
                                </span>


                                <nav aria-label="Privacy policy sections">

                                    <a href="#who-we-are">
                                        Who We Are
                                    </a>

                                    <a href="#data-we-collect">
                                        The Data We Collect
                                    </a>

                                    <a href="#how-we-use-data">
                                        How We Use Your Data
                                    </a>

                                    <a href="#sharing-data">
                                        Sharing Your Data
                                    </a>

                                    <a href="#international-transfers">
                                        International Transfers
                                    </a>

                                    <a href="#data-retention">
                                        How Long We Keep Data
                                    </a>

                                    <a href="#data-security">
                                        Keeping Your Data Secure
                                    </a>

                                    <a href="#privacy-rights">
                                        Your Privacy Rights
                                    </a>

                                    <a href="#regional-privacy">
                                        Privacy Laws Where You Are
                                    </a>

                                    <a href="#cookie-policy">
                                        Cookie Policy
                                    </a>

                                    <a href="#other-websites">
                                        Other Websites and Children
                                    </a>

                                    <a href="#policy-changes">
                                        Changes to This Policy
                                    </a>

                                </nav>

                            </div>

                        </aside>



                        {/* =================================================
                            CONTENT
                        ================================================= */}

                        <main className="ipgs-privacy-content">



                            {/* =================================================
                                WHO WE ARE
                            ================================================= */}

                            <section
                                className="ipgs-privacy-block"
                                id="who-we-are"
                                
                            >

                                <h2>
                                    Who We Are and How to Contact Us
                                </h2>


                                <p>
                                    IP Global Services Ltd is the controller of personal data collected through our website. [IPGS to confirm.] We're registered in England and Wales under company number 08012620.
                                </p>


                                <p>
                                    Our registered office is 1F02 West Wing, Arena Business Centre, 100 Berkshire Place, Wharfedale Road, Winnersh, RG41 5RD, United Kingdom.
                                </p>


                                <p>

                                    For any privacy question or request, email{" "}

                                    <a href="mailto:info@ipgs.net">
                                        info@ipgs.net
                                    </a>

                                    {" "}or call{" "}

                                    <a href="tel:+441182066657">
                                        +44 (0) 118 206 6657
                                    </a>

                                    . [IPGS to confirm any data protection officer or dedicated privacy email.]

                                </p>


                                <p>
                                    Other companies in our group may also act as controllers when you deal with them directly.
                                </p>


                                <ul>

                                    <li>
                                        IPGST India Private Limited, 207, Pearls Best Heights-1, Netaji Subhash Place, Pitampura, New Delhi 110034, India. Phone +91 11 4654 8309.
                                    </li>

                                    <li>
                                        IP Global Services, FZCO, DSO-IZFA, Dubai Digital Park, Dubai Silicon Oasis, Dubai, United Arab Emirates. Phone +971 50 632 2300.
                                    </li>

                                    <li>
                                        IP Global Services Sp. z o.o., ul. Pawła Włodkowica 8, LU101, 31-452 Kraków, Poland. Phone +48 791 612 715. [IPGS to confirm address.]
                                    </li>

                                    <li>
                                        IP Global Services Pty Ltd, Unit 1, 22 Graeme Avenue, Montmorency VIC 3094, Australia. Phone +61 421 381 415.
                                    </li>

                                </ul>

                            </section>



                            {/* =================================================
                                DATA WE COLLECT
                            ================================================= */}

                            <section
                                className="ipgs-privacy-block"
                                id="data-we-collect"
                                data-privacy-reveal
                            >

                                <h2>
                                    The Data We Collect
                                </h2>


                                <p>
                                    We only collect what we need for the purposes set out in this policy. The details depend on how you deal with us.
                                </p>



                                <div className="ipgs-privacy-subsection">

                                    <h3>
                                        Information You Give Us
                                    </h3>


                                    <p>
                                        You may share this with us through our forms, by email, over the phone, at events, or during a project.
                                    </p>


                                    <ul>

                                        <li>
                                            Your name and job title.
                                        </li>

                                        <li>
                                            The organisation you work for.
                                        </li>

                                        <li>
                                            Business contact details, such as your email address, phone number, and postal address.
                                        </li>

                                        <li>
                                            The content of your enquiries, messages, and feedback.
                                        </li>

                                        <li>
                                            Project, contract, billing, and payment information.
                                        </li>

                                        <li>
                                            Your marketing preferences.
                                        </li>

                                    </ul>

                                </div>



                                <div className="ipgs-privacy-subsection">

                                    <h3>
                                        Information We Collect Automatically
                                    </h3>


                                    <p>
                                        Our website may record technical details when you visit. Where this relies on non-essential cookies, we'll only collect it with your consent.
                                    </p>


                                    <ul>

                                        <li>
                                            Your IP address and approximate location.
                                        </li>

                                        <li>
                                            Your browser and device type.
                                        </li>

                                        <li>
                                            The pages you view and how you reached us.
                                        </li>

                                    </ul>

                                </div>



                                <div className="ipgs-privacy-subsection">

                                    <h3>
                                        Information From Other Sources
                                    </h3>


                                    <p>
                                        We may receive business contact details from your employer, our partners, event organisers, or publicly available sources such as company websites and professional networks.
                                    </p>

                                </div>



                                <div className="ipgs-privacy-subsection">

                                    <h3>
                                        Job and IPGS Academy Applications
                                    </h3>


                                    <p>
                                        [IPGS to confirm this section.] If you apply for a role or a place in our IPGS Academy, we collect your contact details, your CV, and your application answers. We use them to assess your application and keep you informed.
                                    </p>

                                </div>


                                <p>
                                    Please don't send us sensitive information, such as health details, unless we ask for it and explain why we need it.
                                </p>

                            </section>



                            {/* =================================================
                                HOW WE USE DATA
                            ================================================= */}

                            <section
                                className="ipgs-privacy-block"
                                id="how-we-use-data"
                                data-privacy-reveal
                            >

                                <h2>
                                    How We Use Your Data
                                </h2>


                                <p>
                                    We use personal data for three main purposes. Each one has a lawful basis, which is the legal reason that allows us to use it.
                                </p>



                                <div className="ipgs-privacy-cards">


                                    <article>

                                        <div className="ipgs-privacy-card-icon">

                                            <i className="ri-megaphone-line"></i>

                                        </div>

                                        <h3>
                                            Marketing
                                        </h3>

                                        <p>
                                            With marketing, we may send you news, insights, event invitations, and information about our services. We rely on your consent, or on our legitimate interest in promoting our business where the law allows it.
                                        </p>

                                        <p>
                                            You can stop marketing at any time. Select the unsubscribe link in our emails or write to{" "}

                                            <a href="mailto:info@ipgs.net">
                                                info@ipgs.net
                                            </a>

                                            .
                                        </p>

                                    </article>



                                    <article>

                                        <div className="ipgs-privacy-card-icon">

                                            <i className="ri-settings-3-line"></i>

                                        </div>

                                        <h3>
                                            Service Delivery
                                        </h3>

                                        <p>
                                            Your data helps us prepare proposals, deliver projects, provide support, manage accounts, and take payments. We rely on our contract with you, or our legitimate interest in serving the organisation you work for.
                                        </p>

                                    </article>



                                    <article>

                                        <div className="ipgs-privacy-card-icon">

                                            <i className="ri-chat-3-line"></i>

                                        </div>

                                        <h3>
                                            Client Communications
                                        </h3>

                                        <p>
                                            We use your contact details to answer enquiries, share project updates, send service notices, and ask for feedback. Our lawful basis is our contract with you or our legitimate interest in managing the relationship.
                                        </p>

                                    </article>



                                    <article>

                                        <div className="ipgs-privacy-card-icon">

                                            <i className="ri-shield-check-line"></i>

                                        </div>

                                        <h3>
                                            Legal and Security Purposes
                                        </h3>

                                        <p>
                                            Some processing is needed to meet legal and regulatory duties. We also use data to protect our systems, prevent fraud, and establish or defend legal claims.
                                        </p>

                                    </article>


                                </div>


                                <p>
                                    If we want to use your data for a new purpose that isn't compatible with these, we'll tell you first. Where the law requires consent, we'll ask for it.
                                </p>

                            </section>



                            {/* =================================================
                                SHARING
                            ================================================= */}

                            <section
                                className="ipgs-privacy-block"
                                id="sharing-data"
                                data-privacy-reveal
                            >

                                <h2>
                                    Sharing Your Data With Third Parties
                                </h2>


                                <p>
                                    We may share data with third parties that help us deliver our services and communications. We share only what they need to do their job.
                                </p>


                                <ul>

                                    <li>
                                        Companies within our group.
                                    </li>

                                    <li>
                                        Technology providers, including hosting, cloud, email, and customer management suppliers.
                                    </li>

                                    <li>
                                        Marketing, analytics, and event partners.
                                    </li>

                                    <li>
                                        Delivery partners, subcontractors, vendors, and distributors involved in your project.
                                    </li>

                                    <li>
                                        Professional advisers, including lawyers, accountants, auditors, and insurers.
                                    </li>

                                    <li>
                                        Regulators, courts, law enforcement, and public authorities where the law requires it.
                                    </li>

                                    <li>
                                        A buyer or successor if all or part of our business changes ownership.
                                    </li>

                                </ul>


                                <p>
                                    Importantly, we ensure all our partners abide by local privacy laws. They must keep your data secure and use it only for the agreed purpose. [IPGS to confirm written data protection terms are in place.]
                                </p>


                                <p>
                                    Selling your personal data isn't something we do. [IPGS to confirm.]
                                </p>

                            </section>



                            {/* =================================================
                                INTERNATIONAL
                            ================================================= */}

                            <section
                                className="ipgs-privacy-block"
                                id="international-transfers"
                                data-privacy-reveal
                            >

                                <h2>
                                    International Data Transfers
                                </h2>


                                <p>
                                    Because we serve clients across the United Kingdom, Europe, the Middle East, and Africa, your data may be processed outside your own country. Our group companies include one in India.
                                </p>


                                <p>
                                    Before transferring data, we put the safeguards required by the relevant law in place. These may include an adequacy decision or approved contract clauses.
                                </p>


                                <p>
                                    For UK data, this can mean the International Data Transfer Agreement or the UK Addendum. Transfers from the European Economic Area may rely on Standard Contractual Clauses. [IPGS to confirm which safeguards it uses.]
                                </p>


                                <p>
                                    You can ask us for more information about the safeguards that apply to your data.
                                </p>

                            </section>



                            {/* =================================================
                                RETENTION
                            ================================================= */}

                            <section
                                className="ipgs-privacy-block"
                                id="data-retention"
                                data-privacy-reveal
                            >

                                <h2>
                                    How Long We Keep Your Data
                                </h2>


                                <p>
                                    We keep personal data only for as long as we need it, including any period the law requires. After that, we delete it or make it anonymous.
                                </p>


                                <ul>

                                    <li>
                                        Client and contract records are kept for [IPGS to confirm period].
                                    </li>

                                    <li>
                                        Marketing contacts are kept until you opt out, or for [IPGS to confirm period] without contact.
                                    </li>

                                    <li>
                                        Enquiries that don't lead to a project are kept for [IPGS to confirm period].
                                    </li>

                                    <li>
                                        Job and Academy applications are kept for [IPGS to confirm period].
                                    </li>

                                </ul>


                                <p>
                                    If you opt out of marketing, we'll keep a minimal record so that we can respect your choice.
                                </p>

                            </section>



                            {/* =================================================
                                SECURITY
                            ================================================= */}

                            <section
                                className="ipgs-privacy-block"
                                id="data-security"
                                data-privacy-reveal
                            >

                                <h2>
                                    Keeping Your Data Secure
                                </h2>


                                <p>
                                    We use technical and organisational measures designed to protect your data from loss and unauthorised access. Access is limited to people who need it for their work.
                                </p>


                                <p>
                                    No system can be guaranteed to be completely secure. If a data breach occurs, we'll notify regulators and affected people where the law requires it.
                                </p>

                            </section>



                            {/* =================================================
                                RIGHTS
                            ================================================= */}

                            <section
                                className="ipgs-privacy-block"
                                id="privacy-rights"
                                data-privacy-reveal
                            >

                                <h2>
                                    Your Privacy Rights
                                </h2>


                                <p>
                                    Depending on where you live, you have rights over your personal data. Some of them only apply in certain circumstances.
                                </p>


                                <ul>

                                    <li>
                                        Ask for a copy of the data we hold about you.
                                    </li>

                                    <li>
                                        Have inaccurate or incomplete data corrected.
                                    </li>

                                    <li>
                                        Ask us to delete your data.
                                    </li>

                                    <li>
                                        Restrict or object to how we use it, including for direct marketing.
                                    </li>

                                    <li>
                                        Receive your data in a portable format.
                                    </li>

                                    <li>
                                        Withdraw your consent at any time.
                                    </li>

                                    <li>
                                        Challenge decisions made solely by automated means that significantly affect you.
                                    </li>

                                </ul>


                                <p>

                                    To use any of these rights, email{" "}

                                    <a href="mailto:info@ipgs.net">
                                        info@ipgs.net
                                    </a>

                                    . We may need to confirm your identity before we act.

                                </p>


                                <p>
                                    Our reply will arrive within the time your local law sets. Under the UK and EU GDPR, that's normally one month, although complex requests can take longer.
                                </p>


                                <p>
                                    Withdrawing consent doesn't affect anything we lawfully did before you withdrew it.
                                </p>



                                <div className="ipgs-privacy-subsection">

                                    <h3>
                                        Making a Complaint
                                    </h3>


                                    <p>

                                        Tell us if you're unhappy with how we've handled your data. Email{" "}

                                        <a href="mailto:info@ipgs.net">
                                            info@ipgs.net
                                        </a>

                                        {" "}with "Data protection complaint" in the subject line, or write to our registered office.

                                    </p>


                                    <p>
                                        We'll acknowledge your complaint within 30 days, investigate it without undue delay, keep you informed, and tell you the outcome.
                                    </p>


                                    <p>
                                        You also have the right to complain to the data protection regulator where you live or work.
                                    </p>

                                </div>

                            </section>



                            {/* =================================================
                                REGIONAL PRIVACY
                            ================================================= */}

                            <section
                                className="ipgs-privacy-block"
                                id="regional-privacy"
                                data-privacy-reveal
                            >

                                <h2>
                                    Privacy Laws Where You Are
                                </h2>


                                <p>
                                    We aim to respect the data protection laws that apply wherever we work. The notes below add to the rest of this policy.
                                </p>



                                <div className="ipgs-privacy-region-grid">


                                    <article>

                                        <h3>
                                            United Kingdom
                                        </h3>

                                        <p>
                                            Here we follow the UK GDPR, the Data Protection Act 2018, and the Privacy and Electronic Communications Regulations, as amended by the Data (Use and Access) Act 2025.
                                        </p>

                                        <p>
                                            The UK regulator is the Information Commissioner's Office. You can contact it through{" "}

                                            <a
                                                href="https://ico.org.uk/make-a-complaint/"
                                                target="_blank"
                                                rel="noreferrer"
                                            >
                                                ico.org.uk
                                            </a>

                                            .
                                        </p>

                                    </article>



                                    <article>

                                        <h3>
                                            European Union and European Economic Area
                                        </h3>

                                        <p>
                                            Across this region, the EU General Data Protection Regulation (GDPR) applies, along with national laws. You can complain to your local supervisory authority. In Poland, this is the President of the Personal Data Protection Office.
                                        </p>

                                    </article>



                                    <article>

                                        <h3>
                                            Nigeria
                                        </h3>

                                        <p>
                                            We follow the Nigeria Data Protection Act 2023 and its General Application and Implementation Directive 2025. The regulator is the Nigeria Data Protection Commission.
                                        </p>

                                    </article>



                                    <article>

                                        <h3>
                                            South Africa, Kenya, and Wider Africa
                                        </h3>

                                        <p>
                                            In South Africa, the Protection of Personal Information Act applies, overseen by the Information Regulator. Kenya's Data Protection Act 2019 is overseen by the Office of the Data Protection Commissioner.
                                        </p>

                                        <p>
                                            Elsewhere in Africa, we respect the data protection law of the country concerned.
                                        </p>

                                    </article>



                                    <article>

                                        <h3>
                                            Middle East
                                        </h3>

                                        <p>
                                            In the United Arab Emirates, Federal Decree-Law No. 45 of 2021 on the Protection of Personal Data may apply. The Dubai International Financial Centre and Abu Dhabi Global Market have their own rules.
                                        </p>

                                        <p>
                                            Saudi Arabia has its Personal Data Protection Law, overseen by the Saudi Data and Artificial Intelligence Authority. We respect equivalent laws elsewhere in the region.
                                        </p>

                                    </article>



                                    <article>

                                        <h3>
                                            India
                                        </h3>

                                        <p>
                                            The Digital Personal Data Protection Act 2023 and the 2025 Rules apply as their provisions take effect. You can raise a grievance with us using the contact details above.
                                        </p>

                                        <p>
                                            Once the relevant provisions are in force, you may nominate someone to exercise your rights and take unresolved complaints to the Data Protection Board of India.
                                        </p>

                                    </article>



                                    <article>

                                        <h3>
                                            Australia
                                        </h3>

                                        <p>
                                            Where the Privacy Act 1988 applies, we follow the Australian Privacy Principles. Unresolved complaints can go to the Office of the Australian Information Commissioner.
                                        </p>

                                    </article>


                                </div>

                            </section>



                            {/* =================================================
                                COOKIE POLICY
                            ================================================= */}

                            <section
                                className="ipgs-privacy-block"
                                id="cookie-policy"
                                data-privacy-reveal
                            >

                                <h2>
                                    Cookie Policy
                                </h2>


                                <p>
                                    This Cookie Policy explains what cookies are, how we use them, and how you stay in control. You can change your mind at any time.
                                </p>



                                <div className="ipgs-privacy-subsection">

                                    <h3>
                                        What Cookies Are
                                    </h3>


                                    <p>
                                        Cookies are small text files that a website saves on your device. They help it work and remember your choices.
                                    </p>


                                    <p>
                                        Similar technologies include pixels, tags, scripts, and local storage. When we say "cookies" in this policy, we mean these too.
                                    </p>


                                    <p>
                                        Session cookies disappear when you close your browser. Persistent cookies stay until they expire or you delete them.
                                    </p>


                                    <p>
                                        First-party cookies are set by us. Third-party cookies are set by another company whose service appears on our website.
                                    </p>

                                </div>



                                <div className="ipgs-privacy-subsection">

                                    <h3>
                                        The Types of Cookies We Use
                                    </h3>


                                    <p>
                                        We group cookies into four categories. [IPGS to confirm the tools, cookie names, and lifespans once the new website is built.]
                                    </p>


                                    <div className="ipgs-cookie-table-wrap">

                                        <table className="ipgs-cookie-table">

                                            <thead>

                                                <tr>

                                                    <th>
                                                        Category
                                                    </th>

                                                    <th>
                                                        What it does
                                                    </th>

                                                    <th>
                                                        Tools and cookie names
                                                    </th>

                                                    <th>
                                                        How long it lasts
                                                    </th>

                                                    <th>
                                                        Your choice
                                                    </th>

                                                </tr>

                                            </thead>


                                            <tbody>

                                                <tr>

                                                    <td>
                                                        <strong>
                                                            Strictly necessary
                                                        </strong>
                                                    </td>

                                                    <td>
                                                        Keeps the website secure and working, and remembers your cookie choices.
                                                    </td>

                                                    <td>
                                                        [To confirm]
                                                    </td>

                                                    <td>
                                                        [To confirm]
                                                    </td>

                                                    <td>
                                                        Always on
                                                    </td>

                                                </tr>


                                                <tr>

                                                    <td>
                                                        <strong>
                                                            Functional
                                                        </strong>
                                                    </td>

                                                    <td>
                                                        Remembers preferences, such as language or region.
                                                    </td>

                                                    <td>
                                                        [To confirm]
                                                    </td>

                                                    <td>
                                                        [To confirm]
                                                    </td>

                                                    <td>
                                                        Off until you opt in
                                                    </td>

                                                </tr>


                                                <tr>

                                                    <td>
                                                        <strong>
                                                            Analytics
                                                        </strong>
                                                    </td>

                                                    <td>
                                                        Shows us how visitors use the website so that we can improve it.
                                                    </td>

                                                    <td>
                                                        [To confirm]
                                                    </td>

                                                    <td>
                                                        [To confirm]
                                                    </td>

                                                    <td>
                                                        Off until you opt in
                                                    </td>

                                                </tr>


                                                <tr>

                                                    <td>
                                                        <strong>
                                                            Marketing
                                                        </strong>
                                                    </td>

                                                    <td>
                                                        Measures campaigns and shows you more relevant advertising.
                                                    </td>

                                                    <td>
                                                        [To confirm]
                                                    </td>

                                                    <td>
                                                        [To confirm]
                                                    </td>

                                                    <td>
                                                        Off until you opt in
                                                    </td>

                                                </tr>

                                            </tbody>

                                        </table>

                                    </div>

                                </div>



                                <div className="ipgs-privacy-subsection">

                                    <h3>
                                        Opting In
                                    </h3>


                                    <p>
                                        On your first visit, a banner asks for your choice. We don't set non-essential cookies until you've agreed to them, wherever you're visiting from.
                                    </p>


                                    <p>
                                        You have three options.
                                    </p>


                                    <ul>

                                        <li>
                                            Select "Accept all" to allow every category.
                                        </li>

                                        <li>
                                            Select "Reject all" to allow only strictly necessary cookies.
                                        </li>

                                        <li>
                                            Select "Manage choices" to decide category by category.
                                        </li>

                                    </ul>


                                    <p>
                                        Scrolling or continuing to browse doesn't count as consent. Rejecting cookies is as easy as accepting them.
                                    </p>

                                </div>



                                <div className="ipgs-privacy-subsection">

                                    <h3>
                                        Opting Out and Changing Your Mind
                                    </h3>


                                    <p>
                                        Select the "Cookie settings" link at the foot of any page to review or withdraw your consent. Your new choice applies from that point.
                                    </p>


                                    <p>
                                        Withdrawing consent stops further non-essential cookies from being used. You may also need to delete cookies already stored on your device.
                                    </p>


                                    <p>
                                        We'll remember your choice for [IPGS to confirm period], then ask again. We'll also ask again if the way we use cookies changes significantly.
                                    </p>

                                </div>



                                <div className="ipgs-privacy-subsection">

                                    <h3>
                                        Managing Cookies in Your Browser
                                    </h3>


                                    <p>
                                        Your browser lets you block and delete cookies. Look under its privacy or settings menu, including in Chrome, Edge, Firefox, or Safari.
                                    </p>


                                    <p>
                                        Blocking strictly necessary cookies may stop parts of our website from working. Browser settings apply to one browser on one device, so repeat them on any others you use.
                                    </p>

                                </div>



                                <div className="ipgs-privacy-subsection">

                                    <h3>
                                        Third-Party Cookies
                                    </h3>


                                    <p>
                                        Some features may come from other companies, such as embedded videos, maps, social media tools, or analytics services. Those companies handle data under their own privacy policies.
                                    </p>


                                    <p>
                                        Where a third party sets non-essential cookies through our website, we ask for your consent first. [IPGS to list the third parties.]
                                    </p>

                                </div>



                                <div className="ipgs-privacy-subsection">

                                    <h3>
                                        Cookies in Our Emails
                                    </h3>


                                    <p>
                                        Marketing emails may use pixels to show whether a message was opened or a link was selected. [IPGS to confirm.] Where the law requires consent for this, we'll ask for it.
                                    </p>

                                </div>

                            </section>



                            {/* =================================================
                                OTHER WEBSITES
                            ================================================= */}

                            <section
                                className="ipgs-privacy-block"
                                id="other-websites"
                                data-privacy-reveal
                            >

                                <h2>
                                    Other Websites and Children
                                </h2>


                                <p>
                                    Our website may link to other websites. Their privacy practices are their own, so please read their policies.
                                </p>


                                <p>
                                    Everything we offer is designed for organisations and aren't aimed at children. If you believe a child has sent us personal data, please contact us.
                                </p>

                            </section>



                            {/* =================================================
                                CHANGES
                            ================================================= */}

                            <section
                                className="ipgs-privacy-block"
                                id="policy-changes"
                                data-privacy-reveal
                            >

                                <h2>
                                    Changes to This Privacy Policy
                                </h2>


                                <p>
                                    We may update this policy as our services or the law change. The date at the top shows the latest version.
                                </p>


                                <p>
                                    If a change significantly affects you, we'll tell you in a suitable way and ask for consent where required.
                                </p>

                            </section>


                        </main>

                    </div>

                </div>

            </section>



            {/* =====================================================
                CTA
            ===================================================== */}

            <section className="ipgs-privacy-cta">

                <div className="ipgs-privacy-cta-decoration">

                    <span></span>
                    <span></span>
                    <span></span>

                </div>


                <div className="container">

                    <div className="ipgs-privacy-cta-layout">


                        <div
                            className="ipgs-privacy-cta-content"
                            data-privacy-reveal
                        >

                            <div className="ipgs-privacy-label">

                                <span></span>

                                Privacy Questions

                            </div>


                            <h2>
                                Have a Question About Your Data?
                            </h2>


                            <p>

                                Contact our team at{" "}

                                <a href="mailto:info@ipgs.net">
                                    info@ipgs.net
                                </a>

                                {" "}if you have a privacy question, request, or concern.

                            </p>

                        </div>


                        <div
                            className="ipgs-privacy-cta-action"
                            data-privacy-reveal
                        >

                            <Link
                                to="/contact"
                                className="ipgs-privacy-cta-btn"
                            >

                                Contact Us

                                <i className="ri-arrow-right-up-line"></i>

                            </Link>

                        </div>

                    </div>

                </div>

            </section>

        </div>

    );

};


export default PrivacyPolicy;