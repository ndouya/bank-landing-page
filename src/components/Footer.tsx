"use client";

import Image from 'next/image';

const socialIcons = [
  { name: 'Facebook', icon: '/icon-facebook.svg' },
  { name: 'YouTube', icon: '/icon-youtube.svg' },
  { name: 'Twitter', icon: '/icon-twitter.svg' },
  { name: 'Pinterest', icon: '/icon-pinterest.svg' },
  { name: 'Instagram', icon: '/icon-instagram.svg' },
];

const footerLinks = [
  ['About Us', 'Contact', 'Blog'],
  ['Careers', 'Support', 'Privacy Policy']
];

const Footer = () => {
  return (
    <footer className="bg-dark-blue py-12 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8">
        
        {/* Column 1: Logo and Socials */}
        <div className="flex flex-col items-center lg:items-start justify-between gap-8">
          <Image 
            src="/logo-light.svg" 
            alt="Easybank Logo" 
            width={139} 
            height={20}
            style={{ width: 'auto', height: 'auto' }}
          />
          <div className="flex gap-4">
  {socialIcons.map((social) => (
    <a key={social.name} href="#" className="hover:opacity-70 transition-opacity">
      {/* Container controls the size */}
      <div className="relative w-5 h-5"> 
        <Image 
          src={social.icon} 
          alt={social.name} 
          fill
          style={{ objectFit: 'contain' }}
        />
      </div>
    </a>
  ))}
</div>
</div>
        {/* Column 2: Nav Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-center lg:text-left">
          {footerLinks.map((column, idx) => (
            <div key={idx} className="flex flex-col gap-3">
              {column.map((link) => (
                <a 
                  key={link} 
                  href="#" 
                  className="text-white hover:text-lime-green transition-colors text-sm"
                >
                  {link}
                </a>
              ))}
            </div>
          ))}
        </div>

        {/* Column 3: CTA and Copyright */}
        <div className="flex flex-col items-center lg:items-end justify-between gap-8">
          <button className="bg-gradient-to-r from-lime-green to-bright-cyan px-8 py-3 rounded-full text-white text-sm font-bold hover:opacity-80 transition-opacity">
            Request Invite
          </button>
          <p className="text-grayish-blue text-xs">
            © Easybank. All Rights Reserved
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;