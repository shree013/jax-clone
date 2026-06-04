import React from 'react';

const Footer = () => {
  return (
    <>
      {/* SVG Wave Divider */}
      <div className="footer-divider" aria-hidden="true">
        <svg viewBox="0 0 1440 100" preserveAspectRatio="none">
          <path d="M0,50 C240,90 480,10 720,50 C960,90 1200,10 1440,50 V100 H0 Z"></path>
        </svg>
      </div>

      <footer className="footer-wave" role="contentinfo">
        <div className="container">
          <div className="footer-wave__main-grid">
            {/* About Section */}
            <div className="footer-wave__about">
              <h3 className="footer-wave__heading">About Us</h3>
              <p>Because ordinary is not in our vocabulary. Made with real cheese for the ultimate crunch.</p>
            </div>

            {/* Products Links */}
            <div className="footer-wave__links">
              <h3 className="footer-wave__heading">Products</h3>
              <ul>
                <li><a href="#">Puffed Curls</a></li>
                <li><a href="#">Jax Max</a></li>
                <li><a href="#">Original</a></li>
                <li><a href="#">Limited Edition</a></li>
              </ul>
            </div>

            {/* Connect Links */}
            <div className="footer-wave__links">
              <h3 className="footer-wave__heading">Connect</h3>
              <ul>
                <li><a href="#">Instagram</a></li>
                <li><a href="#">TikTok</a></li>
                <li><a href="#">Twitter</a></li>
                <li><a href="#">Facebook</a></li>
              </ul>
            </div>

            {/* Legal Links */}
            <div className="footer-wave__links">
              <h3 className="footer-wave__heading">Legal</h3>
              <ul>
                <li><a href="#">Privacy Policy</a></li>
                <li><a href="#">Terms of Service</a></li>
              </ul>
            </div>
          </div>

          {/* Newsletter */}
          <div className="footer-wave__newsletter">
            <p className="footer-wave__heading" style={{marginBottom:'0.5rem'}}>Stay Crunchy</p>
            <form className="footer-newsletter-form" onSubmit={e => e.preventDefault()}>
              <input type="email" placeholder="your@email.com" className="footer-newsletter-input" aria-label="Email address" />
              <button type="submit" className="footer-newsletter-btn">Subscribe</button>
            </form>
          </div>

          {/* Bottom Section */}
          <div className="footer-wave__bottom">
            <p className="footer-wave__copyright">&copy; 2026 Jax Snacks. All Rights Reserved.</p>
            <div className="footer-socials">
              {['Instagram','TikTok','Twitter','Facebook'].map(s => (
                <a key={s} href="#" className="footer-social-link" aria-label={s}>{s[0]}</a>
              ))}
            </div>
          </div>
        </div>

        {/* CSS Styles */}
        <style>{`
          .footer-divider {
            line-height: 0;
            background-color: #FFF8E7;
          }
          .footer-divider svg {
            display: block;
            width: 100%;
            height: 80px;
            fill: #222529;
          }

          .footer-wave {
            background-color: #222529;
            color: #adb5bd;
            padding: 2rem 0 3rem 0;
            font-size: 0.9rem;
            line-height: 1.6;
            margin-top: -1px;
          }

          .container {
            width: 90%;
            max-width: 1140px;
            margin-left: auto;
            margin-right: auto;
          }

          .footer-wave__main-grid {
            display: grid;
            grid-template-columns: 1fr;
            gap: 2.5rem;
          }

          .footer-wave__heading {
            color: #ffffff;
            font-size: 1rem;
            font-weight: 600;
            margin: 0 0 1rem 0;
            font-family: Impact, 'Arial Black', sans-serif;
            text-transform: uppercase;
            letter-spacing: 0.05em;
          }

          .footer-wave__links ul {
            margin: 0;
            padding: 0;
            list-style: none;
          }

          .footer-wave__links li:not(:last-child) {
            margin-bottom: 0.75rem;
          }

          .footer-wave__links a {
            color: #adb5bd;
            text-decoration: none;
            transition: color 0.2s;
          }

          .footer-wave__links a:hover {
            color: #FF6B00;
          }

          .footer-wave__bottom {
            margin-top: 3rem;
            padding-top: 1.5rem;
            border-top: 1px solid #3b3f44;
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 1.5rem;
            text-align: center;
          }

          .footer-wave__newsletter { margin-top: 2rem; padding-top: 1.5rem; border-top: 1px solid #3b3f44; }
          .footer-newsletter-form { display: flex; gap: 0.5rem; margin-top: 0.75rem; flex-wrap: wrap; }
          .footer-newsletter-input { flex: 1; min-width: 160px; padding: 0.6rem 1rem; border-radius: 9999px; border: 1px solid #3b3f44; background: #2e3136; color: #fff; font-size: 0.875rem; outline: none; transition: border-color 0.2s; }
          .footer-newsletter-input:focus { border-color: #FF6B00; }
          .footer-newsletter-btn { padding: 0.6rem 1.25rem; border-radius: 9999px; background: #FF6B00; color: #fff; font-weight: bold; font-size: 0.875rem; border: none; cursor: pointer; transition: background 0.2s, transform 0.15s; white-space: nowrap; }
          .footer-newsletter-btn:hover { background: #e55c00; transform: translateY(-1px); }
          .footer-socials { display: flex; gap: 0.75rem; align-items: center; }
          .footer-social-link { display: inline-flex; align-items: center; justify-content: center; width: 36px; height: 36px; border-radius: 50%; background: #3b3f44; color: #fff; font-weight: bold; font-size: 0.85rem; text-decoration: none; transition: background 0.2s, transform 0.15s; }
          .footer-social-link:hover { background: #FF6B00; transform: translateY(-2px); }

          @media (min-width: 600px) {
            .footer-wave__main-grid {
              grid-template-columns: repeat(2, 1fr);
            }
          }

          @media (min-width: 992px) {
            .footer-wave__main-grid {
              grid-template-columns: 1.5fr 1fr 1fr 1fr;
            }
            .footer-wave__bottom {
              flex-direction: row;
              justify-content: space-between;
            }
          }
        `}</style>
      </footer>
    </>
  );
};

export default Footer;