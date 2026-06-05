"use client";
import BreadCrumb from '../common/breadcrumb';
import HeaderTwo from '@/components/layout/headers/header-two';
import Error from './error';
import FooterOne from '@/components/layout/footers/footer-one';
import ScrollToTop from '../common/scroll/scroll-to-top';
const ErrorPage = () => {
    return (
        <>
            <HeaderTwo />
            <BreadCrumb title='Page Not Found' innerTitle='404' />
            <Error />
            <FooterOne />
            <ScrollToTop />
        </>
    );
};

export default ErrorPage;