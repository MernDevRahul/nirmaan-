"use client"
import BreadCrumb from "../common/breadcrumb";
import FooterOne from "@/components/layout/footers/footer-one";
import ScrollToTop from "../common/scroll/scroll-to-top";
import FaqArea from "./faq";
import HeaderTwo from "@/components/layout/headers/header-two";

const Faq = () => {
    return (
        <>        
            <HeaderTwo />
            <BreadCrumb title='Question & Ans.' innerTitle="FAQ's" />
            <FaqArea />
            <FooterOne />
            <ScrollToTop />
        </>
    );
};

export default Faq;