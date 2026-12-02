import type { ReactNode } from "react";
import Home1 from "../pages/Home1.tsx";

import AboutUs from "../pages/AboutUs.tsx";
import NotFound from '../pages/NotFound.tsx';
import Contact from '../pages/Contact.tsx';
import HowWeWork from "../pages/HowWeWork.tsx";
import OurTeam from "../pages/OurTeam.tsx";
import Culture from "../pages/Culture.tsx";
import Careers from "../pages/Careers.tsx";
import IPGSAcademy from "../pages/IPGSAcademy.tsx";
import CSR from "../pages/CSR.tsx";
import OperationalTechnology from "../pages/OperationalTechnology.tsx";
import RailTransport from "../pages/RailTransport.tsx";
import EnergyOilGas from "../pages/EnergyOilGas.tsx";
import TelecomNetworkServices from "../pages/TelecomNetworkServices.tsx";
import CoreNetwork from "../pages/CoreNetwork.tsx";
import RAN from "../pages/RAN.tsx";
import Cybersecurity from "../pages/Cybersecurity.tsx";
import IPConnectivity from "../pages/IPConnectivity.tsx";
import EnterpriseITServices from "../pages/EnterpriseITServices.tsx";
import InfrastructureCloud from "../pages/InfrastructureCloud.tsx";
import DataCentreServices from "../pages/DataCentreServices.tsx";
import ITManagedServices from "../pages/ITManagedServices.tsx";
import ITHardwareDistribution from "../pages/ITHardwareDistribution.tsx";
import Industries from "../pages/Industries.tsx";
import IPGSBlog from "../pages/IPGSBlog.tsx";
import Services from "../pages/Services.tsx";
import TermsOfService from "../pages/TermsOfService";
import PrivacyPolicy from "../pages/PrivacyPolicy";


interface RouteType {
    path: string;
    element: ReactNode;
}



export const routesWithMainLayout1: RouteType[] = [
    { path: "/", element: <Home1 /> },
    { path: "/AboutUs", element: <AboutUs /> },
    { path: "/how-we-work", element: <HowWeWork /> },
    { path: "/our-team", element: <OurTeam /> },
    {path: "/culture", element: <Culture /> },
    {path: "/careers", element: <Careers /> },
    {path: "/ipgs-academy", element: <IPGSAcademy /> },
    {path: "/csr", element: <CSR />, },
    {path: "/operational-technology", element: <OperationalTechnology /> },
    {path: "/rail-transport", element: <RailTransport />, },
    {path: "/energy-oil-gas", element: <EnergyOilGas />, },
    {path: "/telecom-network-services", element: <TelecomNetworkServices />, },
    {path: "/core-network", element: <CoreNetwork />, },
    {path: "/ran", element: <RAN />, },
    {path: "/cybersecurity", element: <Cybersecurity />, },
    {path: "/ip-connectivity", element: <IPConnectivity />, },
    {path: "/enterprise-it-services", element: <EnterpriseITServices />, },
    {path: "/infrastructure-cloud", element: <InfrastructureCloud />, },
    {path: "/data-centre", element: <DataCentreServices />, },
    {path: "/it-managed-services", element: <ITManagedServices />, },
    {path: "/distribution", element: <ITHardwareDistribution />, },
    {path: "/industries", element: <Industries />, },
    {path: "/blog", element: <IPGSBlog />, },
    { path: "*", element: <NotFound /> },
    { path: "/Contact", element: <Contact /> },
    { path: "/services", element: <Services /> },
    { path: "/terms-of-service", element: <TermsOfService /> },
    { path: "/privacy-policy", element: <PrivacyPolicy /> },
];
