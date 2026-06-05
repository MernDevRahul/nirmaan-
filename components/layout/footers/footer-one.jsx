import Link from "next/link";
import logo from "../../../public/assets/img/logo.png";
import Social from "@/components/data/social";

const FooterOne = () => {
  return (
    <>
      <div className="footer__one">
        <div className="container">
          <div className="row">
            <div className="col-xl-12">
              <div className="footer__one-cta">
                <div className="row al-center">
                  <div className="col-lg-8 lg-t-center lg-mb-25">
                    <div className="footer__one-cta-title title_split_anim">
                      <h2>Your Dream Project Awaits — Get Started Today!</h2>
                    </div>
                  </div>
                  <div className="col-lg-4">
                    <div
                      className="footer__one-cta-icon t-right lg-t-center wow fadeInDown"
                      data-wow-delay="1.2s"
                    >
                      <Link href="/contact-us">
                        <i className="flaticon-right-up"></i>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-12">
              <div className="footer__one-area">
                <div className="row">
                  <div className="col-lg-4 col-sm-6">
                    <div className="footer__one-widget mr-40">
                      <Link className="logo" href="/">
                        <img src={logo.src} alt="logo" />
                      </Link>
                      <h5>We’re Solutions for all construction</h5>
                    </div>
                  </div>
                  <div className="col-lg-3 col-sm-6 sm-mt-30">
                    <div className="footer__one-widget address">
                      <h4>Address</h4>
                      <div className="footer__one-widget-address">
                        <h6>
                          <Link
                            href="https://www.google.com/maps/place/Property+Rocket/@28.5852057,77.071293,19.5z/data=!4m6!3m5!1s0x390d1bde75f21f77:0xd53b3db018d81be1!8m2!3d28.5853682!4d77.0714315!16s%2Fg%2F11z7vnc8h8?entry=ttu&g_ep=EgoyMDI2MDUyMC4wIKXMDSoASAFQAw%3D%3D"
                            target="_blank"
                          >
                            10E, 1084, Ramphal Chowk, behind Kali ghata, Dwarka
                            Sec-7, New Delhi-110075
                          </Link>
                        </h6>
                        <h4>
                          <Link href="tel:+919910620208">+91 9910620208</Link>
                        </h4>
                        <h4>
                          <Link href="mailto:inboxdwarka@gmail.com">
                            inboxdwarka@gmail.com
                          </Link>
                        </h4>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-3 col-sm-6 lg-mt-30">
                    <div className="footer__one-widget ml-40 lg-ml-0">
                      <h4>Quick links</h4>
                      <div className="footer-widget-menu">
                        <ul>
                          <li>
                            <Link href="/about-us">About Us</Link>
                          </li>
                          <li>
                            <Link href="/blog">Blog</Link>
                          </li>
                          <li>
                            <Link href="/testimonial">Testimonials</Link>
                          </li>
                          <li>
                            <Link href="/contact-us">Contact Us</Link>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-2 col-sm-6 lg-mt-30">
                    <div className="footer__one-widget address">
                      <h4>Support</h4>
                      <div className="footer-widget-menu">
                        <ul>
                          <li>
                            <Link href="/contact-us">Term & Conditions</Link>
                          </li>
                          <li>
                            <Link href="/contact-us">Privacy policy</Link>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="copyright__area">
        <div className="container">
          <div className="row al-center">
            <div className="col-md-7">
              <div className="copyright__area-content md-t-center md-mb-10">
                <p>©2026 nirman Construction. All Rights Reserved</p>
              </div>
            </div>
            <div className="col-md-5">
              {/* <div className="copyright__area-social t-right md-t-center">
                <Social />
              </div> */}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default FooterOne;
