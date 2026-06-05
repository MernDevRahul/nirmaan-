"use client"
import BreadCrumb from "../common/breadcrumb";
import Portfolios from "./Portfolios";
import FooterOne from "@/components/layout/footers/footer-one";
import ScrollToTop from "../common/scroll/scroll-to-top";
import HeaderTwo from "@/components/layout/headers/header-two";

const Portfolio = () => {
    return (
        <>
            <HeaderTwo />
            <BreadCrumb title="Portfolio" innerTitle="Portfolio" />
            <Portfolios />        
            <FooterOne />    
            <ScrollToTop />      
        </>
    );
};

export default Portfolio;