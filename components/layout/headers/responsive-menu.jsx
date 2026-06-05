"use client"
import Link from "next/link";
import React from 'react';

const ResponsiveMenu = () => {
  return (
    <>    
    <ul>
        <li className=''><Link href='/'>Home</Link></li>  
        <li className=''><Link href='/services'>Services</Link></li>  
        <li className=''><Link href='/portfolio'>Portfolio</Link></li>  
        <li className=''><Link href='/blog'>Blogs</Link></li>  
        <li className=''><Link href='/about-us'>About Us</Link></li>  
        <li className=''><Link href='/contact-us'>Contact Us</Link></li>      
    </ul>  
    </>
  );
};

export default ResponsiveMenu;