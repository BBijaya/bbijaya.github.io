import Link from 'next/link';
import { siteConfig } from '../lib/siteConfig';
import './Footer.css';

const Footer = () => {
  const socialLinks = [
    { name: 'GitHub', url: siteConfig.social.github, external: true },
    { name: 'LinkedIn', url: siteConfig.social.linkedin, external: true },
    { name: 'Twitter', url: siteConfig.social.twitter, external: true },
    { name: 'Resume', url: '/resume', external: false },
    { name: 'Privacy', url: '/privacy', external: false },
    { name: 'RSS', url: '/feed.xml', external: true },
  ];

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-links">
          {socialLinks.map((social) => (
            social.external ? (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-link"
              >
                {social.name}
              </a>
            ) : (
              <Link
                key={social.name}
                href={social.url}
                className="footer-link"
              >
                {social.name}
              </Link>
            )
          ))}
        </div>
        <p className="footer-disclaimer">
          All views and opinions expressed are my own and do not represent those of my employer.
        </p>
        <p>&copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
