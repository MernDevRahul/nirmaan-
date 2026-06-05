"use client";
import FooterOne from "../../layout/footers/footer-one";
import HeaderTwo from "../../layout/headers/header-two";
import BreadCrumb from "../common/breadcrumb";
import CustomCursor from "../common/cursor";
import SwitchTab from "../common/dark-light";
import ContactMain from "./contact";

const ContactUs = () => {
    return (
        <>
            <HeaderTwo />
            <BreadCrumb title="Contact Us" innerTitle="Contact Us" />
            <ContactMain />
            <div className="map section-padding pt-0">
                <div className="container">
                    <div className="row">
                        <div className="col-xl-12 wow fadeInUp" data-wow-delay=".4s">
                            <div className="map-area">
                                <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d451.95253929160657!2d77.07134675631642!3d28.585382905822698!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d1bde75f21f77%3A0xd53b3db018d81be1!2sProperty%20Rocket!5e0!3m2!1sen!2sin!4v1779797187469!5m2!1sen!2sin" width="600" height="450" style={{ border: 0, width: '100%', height: '450px' }} allowFullScreen loading="lazy" title="Property Rocket"></iframe>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <FooterOne />
        </>
    );
};

export default ContactUs;