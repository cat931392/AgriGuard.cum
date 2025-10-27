class CustomFooter extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        footer {
          background: linear-gradient(135deg, rgba(26, 32, 44, 0.95) 0%, rgba(21, 94, 117, 0.9) 100%);
          color: #d1d5db;
          padding: 3rem 2rem;
          text-align: center;
          margin-top: 4rem;
          border-top: 1px solid rgba(132, 204, 22, 0.1);
        }
        .footer-content {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 2rem;
          text-align: left;
        }
        .footer-section h3 {
          color: #84cc16;
          font-size: 1.2rem;
          margin-bottom: 1rem;
        }
        .footer-section p {
          margin-bottom: 0.5rem;
        }
        .footer-section a {
          color: #d1d5db;
          text-decoration: none;
          transition: color 0.3s;
        }
        .footer-section a:hover {
          color: #84cc16;
        }
        .footer-bottom {
          margin-top: 2rem;
          padding-top: 1rem;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
        }
        .social-icons {
          display: flex;
          gap: 1rem;
          justify-content: center;
          margin-top: 1rem;
        }
        .social-icons a {
          color: #d1d5db;
          transition: color 0.3s;
        }
        .social-icons a:hover {
          color: #84cc16;
        }
      </style>
      <footer>
        <div class="footer-content">
          <div class="footer-section">
            <h3>About AgriGuard</h3>
            <p>The smart scarecrow solution for modern agriculture, protecting your crops with laser precision.</p>
          </div>
          <div class="footer-section">
            <h3>Quick Links</h3>
            <p><a href="#how-it-works">How It Works</a></p>
            <p><a href="#team">Our Team</a></p>
            <p><a href="#installation">Installation Guide</a></p>
          </div>
          <div class="footer-section">
            <h3>Contact</h3>
            <p><i data-feather="mail"></i> info@agriguard.com</p>
            <p><i data-feather="phone"></i> +1 (555) 123-4567</p>
          </div>
        </div>
        <div class="footer-bottom">
          <p>&copy; 2024 AgriGuard. All rights reserved.</p>
          <div class="social-icons">
            <a href="#"><i data-feather="facebook"></i></a>
            <a href="#"><i data-feather="twitter"></i></a>
            <a href="#"><i data-feather="instagram"></i></a>
            <a href="#"><i data-feather="linkedin"></i></a>
          </div>
        </div>
      </footer>
    `;
  }
}
customElements.define('custom-footer', CustomFooter);