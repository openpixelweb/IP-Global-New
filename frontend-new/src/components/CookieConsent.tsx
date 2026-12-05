import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import "../assets/css/cookie-consent.css";


export const COOKIE_SETTINGS_EVENT =
    "ipgs-open-cookie-settings";


interface CookiePreferences {
    necessary: boolean;
    functional: boolean;
    analytics: boolean;
    marketing: boolean;
}


const STORAGE_KEY =
    "ipgs-cookie-consent";


const defaultPreferences: CookiePreferences = {
    necessary: true,
    functional: false,
    analytics: false,
    marketing: false,
};


const CookieConsent = () => {

    const [showBanner, setShowBanner] =
        useState(false);

    const [showSettings, setShowSettings] =
        useState(false);

    const [preferences, setPreferences] =
        useState<CookiePreferences>(
            defaultPreferences
        );


    /* =========================================
       CHECK SAVED CONSENT
    ========================================= */

    useEffect(() => {

        const savedConsent =
            localStorage.getItem(
                STORAGE_KEY
            );


        if (!savedConsent) {

            setShowBanner(true);

            return;

        }


        try {

            const parsed =
                JSON.parse(
                    savedConsent
                ) as CookiePreferences;


            setPreferences({
                necessary: true,
                functional:
                    parsed.functional ??
                    false,
                analytics:
                    parsed.analytics ??
                    false,
                marketing:
                    parsed.marketing ??
                    false,
            });

        } catch {

            setShowBanner(true);

        }

    }, []);



    /* =========================================
       LISTEN FOR FOOTER SETTINGS BUTTON
    ========================================= */

    useEffect(() => {

        const openSettings = () => {

            const saved =
                localStorage.getItem(
                    STORAGE_KEY
                );


            if (saved) {

                try {

                    const parsed =
                        JSON.parse(
                            saved
                        ) as CookiePreferences;


                    setPreferences({
                        necessary: true,
                        functional:
                            parsed.functional ??
                            false,
                        analytics:
                            parsed.analytics ??
                            false,
                        marketing:
                            parsed.marketing ??
                            false,
                    });

                } catch {
                    // Use current settings
                }

            }


            setShowBanner(false);
            setShowSettings(true);

        };


        window.addEventListener(
            COOKIE_SETTINGS_EVENT,
            openSettings
        );


        return () => {

            window.removeEventListener(
                COOKIE_SETTINGS_EVENT,
                openSettings
            );

        };

    }, []);



    /* =========================================
       SAVE
    ========================================= */

    const savePreferences = (
        values: CookiePreferences
    ) => {

        const finalPreferences = {
            ...values,
            necessary: true,
        };


        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(
                finalPreferences
            )
        );


        setPreferences(
            finalPreferences
        );

        setShowBanner(false);
        setShowSettings(false);


        /*
         * Later, if you add Google Analytics,
         * GTM, Meta Pixel etc., use these
         * preferences to control when those
         * scripts load.
         */

        window.dispatchEvent(
            new CustomEvent(
                "ipgs-cookie-consent-updated",
                {
                    detail:
                        finalPreferences,
                }
            )
        );

    };



    /* =========================================
       ACCEPT ALL
    ========================================= */

    const acceptAll = () => {

        savePreferences({
            necessary: true,
            functional: true,
            analytics: true,
            marketing: true,
        });

    };



    /* =========================================
       REJECT ALL
    ========================================= */

    const rejectAll = () => {

        savePreferences({
            necessary: true,
            functional: false,
            analytics: false,
            marketing: false,
        });

    };



    /* =========================================
       SAVE CUSTOM
    ========================================= */

    const saveCustom =
        () => {

            savePreferences(
                preferences
            );

        };



    /* =========================================
       UPDATE TOGGLE
    ========================================= */

    const updatePreference = (
        key:
            | "functional"
            | "analytics"
            | "marketing"
    ) => {

        setPreferences(
            (previous) => ({
                ...previous,
                [key]:
                    !previous[key],
            })
        );

    };



    return (

        <>


            {/* =====================================
                FIRST VISIT BANNER
            ===================================== */}

            {showBanner && (

                <div
                    className="ipgs-cookie-banner"
                    role="dialog"
                    aria-modal="true"
                    aria-label="Cookie consent"
                >

                    <div className="ipgs-cookie-banner-inner">


                        <div className="ipgs-cookie-banner-content">

                            <div className="ipgs-cookie-banner-icon">

                                <i
                                    className="ri-shield-check-line"
                                    aria-hidden="true"
                                ></i>

                            </div>


                            <div>

                                <span className="ipgs-cookie-small-title">
                                    YOUR PRIVACY CHOICES
                                </span>


                                <h2>
                                    We use cookies on this website
                                </h2>


                                <p>
                                    We use necessary cookies to keep our website working. With your permission, we may also use functional, analytics, and marketing cookies to improve your experience and understand how our website is used.
                                </p>


                                <p className="ipgs-cookie-policy-text">

                                    Read our{" "}

                                    <Link
                                        to="/privacy-policy"
                                    >
                                        Privacy & Cookie Policy
                                    </Link>

                                    {" "}for more information.

                                </p>

                            </div>

                        </div>



                        <div className="ipgs-cookie-banner-actions">

                            <button
                                type="button"
                                className="ipgs-cookie-btn ipgs-cookie-btn-outline"
                                onClick={
                                    rejectAll
                                }
                            >
                                Reject All
                            </button>


                            <button
                                type="button"
                                className="ipgs-cookie-btn ipgs-cookie-btn-secondary"
                                onClick={() => {

                                    setShowBanner(
                                        false
                                    );

                                    setShowSettings(
                                        true
                                    );

                                }}
                            >
                                Manage Choices
                            </button>


                            <button
                                type="button"
                                className="ipgs-cookie-btn ipgs-cookie-btn-primary"
                                onClick={
                                    acceptAll
                                }
                            >
                                Accept All
                            </button>

                        </div>

                    </div>

                </div>

            )}



            {/* =====================================
                COOKIE SETTINGS MODAL
            ===================================== */}

            {showSettings && (

                <div className="ipgs-cookie-modal-overlay">

                    <div
                        className="ipgs-cookie-modal"
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="cookie-settings-title"
                    >


                        <div className="ipgs-cookie-modal-header">

                            <div>

                                <span>
                                    PRIVACY SETTINGS
                                </span>

                                <h2
                                    id="cookie-settings-title"
                                >
                                    Manage Cookie Choices
                                </h2>

                            </div>


                            <button
                                type="button"
                                className="ipgs-cookie-modal-close"
                                aria-label="Close cookie settings"
                                onClick={() =>
                                    setShowSettings(
                                        false
                                    )
                                }
                            >

                                <i className="ri-close-line"></i>

                            </button>

                        </div>



                        <div className="ipgs-cookie-modal-description">

                            <p>
                                Choose which optional cookies you allow. Strictly necessary cookies are always active because they are required for the website to work correctly.
                            </p>

                        </div>



                        <div className="ipgs-cookie-options">


                            {/* NECESSARY */}

                            <div className="ipgs-cookie-option">

                                <div>

                                    <h3>
                                        Strictly Necessary
                                    </h3>

                                    <p>
                                        Required for website security and essential functionality.
                                    </p>

                                </div>


                                <span className="ipgs-cookie-always-on">
                                    Always On
                                </span>

                            </div>



                            {/* FUNCTIONAL */}

                            <div className="ipgs-cookie-option">

                                <div>

                                    <h3>
                                        Functional
                                    </h3>

                                    <p>
                                        Helps remember preferences such as language, region, or other website choices.
                                    </p>

                                </div>


                                <button
                                    type="button"
                                    role="switch"
                                    aria-checked={
                                        preferences.functional
                                    }
                                    className={`ipgs-cookie-switch ${
                                        preferences.functional
                                            ? "active"
                                            : ""
                                    }`}
                                    onClick={() =>
                                        updatePreference(
                                            "functional"
                                        )
                                    }
                                >

                                    <span></span>

                                </button>

                            </div>



                            {/* ANALYTICS */}

                            <div className="ipgs-cookie-option">

                                <div>

                                    <h3>
                                        Analytics
                                    </h3>

                                    <p>
                                        Helps us understand how visitors use the website so we can improve it.
                                    </p>

                                </div>


                                <button
                                    type="button"
                                    role="switch"
                                    aria-checked={
                                        preferences.analytics
                                    }
                                    className={`ipgs-cookie-switch ${
                                        preferences.analytics
                                            ? "active"
                                            : ""
                                    }`}
                                    onClick={() =>
                                        updatePreference(
                                            "analytics"
                                        )
                                    }
                                >

                                    <span></span>

                                </button>

                            </div>



                            {/* MARKETING */}

                            <div className="ipgs-cookie-option">

                                <div>

                                    <h3>
                                        Marketing
                                    </h3>

                                    <p>
                                        Used to measure campaigns and support more relevant marketing.
                                    </p>

                                </div>


                                <button
                                    type="button"
                                    role="switch"
                                    aria-checked={
                                        preferences.marketing
                                    }
                                    className={`ipgs-cookie-switch ${
                                        preferences.marketing
                                            ? "active"
                                            : ""
                                    }`}
                                    onClick={() =>
                                        updatePreference(
                                            "marketing"
                                        )
                                    }
                                >

                                    <span></span>

                                </button>

                            </div>


                        </div>



                        <div className="ipgs-cookie-modal-footer">

                            <button
                                type="button"
                                className="ipgs-cookie-btn ipgs-cookie-btn-outline"
                                onClick={
                                    rejectAll
                                }
                            >
                                Reject All
                            </button>


                            <button
                                type="button"
                                className="ipgs-cookie-btn ipgs-cookie-btn-secondary"
                                onClick={
                                    saveCustom
                                }
                            >
                                Save Choices
                            </button>


                            <button
                                type="button"
                                className="ipgs-cookie-btn ipgs-cookie-btn-primary"
                                onClick={
                                    acceptAll
                                }
                            >
                                Accept All
                            </button>

                        </div>

                    </div>

                </div>

            )}

        </>

    );

};


export default CookieConsent;