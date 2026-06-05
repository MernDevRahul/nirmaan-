"use client"
import BreadCrumb from "../common/breadcrumb";
import BlogGridMain from "./blog-grid";
import FooterOne from "@/components/layout/footers/footer-one";
import ScrollToTop from "../common/scroll/scroll-to-top";
import HeaderTwo from "@/components/layout/headers/header-two";


const BlogGrid = () => {
    return (
        <>
            <HeaderTwo />
            <BreadCrumb title="Blogs" innerTitle="Blogs" />
            <BlogGridMain />
            <FooterOne />
            <ScrollToTop />
        </>
    );
};

export default BlogGrid;