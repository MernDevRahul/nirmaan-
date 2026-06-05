"use client"
import BreadCrumb from "../common/breadcrumb";
import ServicesMain from "./services";
import FooterOne from "@/components/layout/footers/footer-one";
import ScrollToTop from "../common/scroll/scroll-to-top";
import HeaderTwo from "@/components/layout/headers/header-two";

const Services = () => {
    return (
        <>
            <HeaderTwo />
            <BreadCrumb title="Services" innerTitle="Services" />
            <ServicesMain />
            <FooterOne />
            <ScrollToTop />
        </>
    );
};

export default Services;