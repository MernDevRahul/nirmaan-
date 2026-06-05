import Link from "next/link";
import React from 'react';

const MainMenu = () => {
    return (
        <>
            <ul>
                <li className=''><Link href='/'>Home</Link>
                </li>  
                <li><Link href='/services'>Services</Link></li>
                <li><Link href='/portfolio'>Portfolio</Link></li>
                <li><Link href='/blog'>Blog</Link></li>
                <li><Link href='/about-us'>About Us</Link></li> 
                {/* <li className='menu-item-has-children'><Link href='/about-us'>Pages</Link>
                    <ul className='sub-menu'>
                        <li><Link href='/about-us'>About Us</Link></li>
                        <li><Link href='/history'>Company History</Link></li>
                        <li className='menu-item-has-children'><Link href='/services'>Services</Link>
                            <ul className='sub-menu'>
                                <li><Link href='/services'>Services</Link></li>
                                <li><Link href='/services/building-architecture'>Services Details</Link></li>
                            </ul>
                        </li>
                        <li><Link href='/testimonial'>Testimonials</Link></li>
                        <li><Link href='/pricing-plans'>Price Plans</Link></li>
                        <li><Link href='/faq'>FAQ's</Link></li>
                        <li className='menu-item-has-children'><Link href='/team'>Teams</Link>
                            <ul className='sub-menu'>
                                <li><Link href='/team'>Team 01</Link></li>
                                <li><Link href='/team-two'>Team 02</Link></li>
                                <li><Link href='/team-three'>Team 03</Link></li>
                            </ul>
                        </li>
                        <li><Link href='/request-quote'>Request Quote</Link></li>
                        <li><Link href='/404-error'>404 Page</Link></li>
                    </ul>
                </li>
                <li className='menu-item-has-children'><Link href='/portfolio/3-columns'>Portfolio</Link>
                    <ul className='sub-menu'>
                        <li><Link href='/gallery'>Filterable Gallery</Link></li>
                        <li className='menu-item-has-children'><Link href='/portfolio/2-columns'>Project Grid</Link>
                            <ul className='sub-menu'>
                                <li><Link href='/portfolio/2-columns'>2 Columns</Link></li>
                                <li><Link href='/portfolio/3-columns'>3 Columns</Link></li>
                                <li><Link href='/portfolio/4-columns'>4 Columns</Link></li>
                            </ul>
                        </li>
                        <li><Link href='/portfolio/healthcare-facility'>Project Details</Link></li>
                    </ul>
                </li> */}
                     
            </ul>  
        </>
    );
};

export default MainMenu;