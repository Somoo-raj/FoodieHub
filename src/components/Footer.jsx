import "./Footer.css";

function Footer() {
    return (
        // Display brand information, navigation links, social links, and contact details.
        <footer className="footer">
            <h2>Yum<span>Ora</span></h2>

            <p className="heading">Every Bite, A Little Happiness ❤️</p>
            <p className="middle-heading">Food Ordering App</p>

            <div className="footer-links">
                <a href="/">Home</a>
                <a href="/menu">Menu</a>
                <a href="/orders">Orders</a>
            </div>

            <div className="footer-social">
                <a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a>
                <a href="https://facebook.com" target="_blank" rel="noreferrer">Facebook</a>
                <a href="https://x.com" target="_blank" rel="noreferrer">Twitter</a>
            </div>

            <div className="footer-contact">
                <p>📍 India</p>
                <p>✉ support@yumora.com</p>
                <p>📞 +91 XXXXX XXXXX</p>
                <p>🧑‍💻 : SONU KUMAR</p>
            </div>

            <div className="footer-bottom">
                <p>© 2026 Yumora. All rights reserved.</p>
            </div>
        </footer>
    )
}

export default Footer;