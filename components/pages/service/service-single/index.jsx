"use client";
import BreadCrumb from "../../common/breadcrumb";
import FooterOne from "@/components/layout/footers/footer-one";
import ScrollToTop from "../../common/scroll/scroll-to-top";
import HeaderTwo from "@/components/layout/headers/header-two";
import ServicesSingleMain from "./service-single";

const ServicesSingle = ({ singleData }) => {
  const words = singleData.title.split(" ");
  const firstAndSecondWord = words.slice(0, 2).join(" ");
  return (
    <>
      <HeaderTwo />
      <BreadCrumb title={firstAndSecondWord} innerTitle={singleData?.title} />
      <ServicesSingleMain singleData={singleData} />
      <FooterOne />
      <ScrollToTop />
    </>
  );
};

export default ServicesSingle;
