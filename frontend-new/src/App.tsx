
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import "./App.css";
import "./assets/css/slick.css";
import "./assets/css/swiper.css";
import "./assets/css/bootstrap.min.css";
import "./assets/css/swap.css";
import "./assets/css/style.css";
import "./assets/css/media.css";
import "remixicon/fonts/remixicon.css";

import MainLayout1 from "./routing/MainLayout1.tsx";
import NewPageTop from "./components/NewPageTop.tsx";
import BottomToTopButton from "./components/BottomToTopButton.tsx";
import Preloader from "./components/Preloader.tsx";

import { routesWithMainLayout1 } from "./routing/Routing.tsx";
import CookieConsent from "./components/CookieConsent.tsx";
function App() {
    return (
        <Router>
            <Preloader />

            <NewPageTop />

            <Routes>
                {routesWithMainLayout1.map(({ path, element }) => (
                    <Route
                        key={path}
                        path={path}
                        element={
                            <MainLayout1>
                                {element}
                            </MainLayout1>
                        }
                    />
                ))}
            </Routes>

            <BottomToTopButton />
            <CookieConsent />
        </Router>
    );
}

export default App;
