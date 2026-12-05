import { Container } from "react-bootstrap";
import { Link } from "react-router-dom";
import {
    FaFacebookF,
    FaInstagram,
    FaXTwitter,
    FaTiktok,
    FaLocationDot,
    FaPhoneVolume,
    FaEnvelope,
    FaCalendarDays,
} from "react-icons/fa6";
import "./footer.css";

const Footer = () => {
    return (
        <footer className="footer">
            <Container>
                <div className="footer-top">
                    <div className="footer-col about">
                        <Link to="/" className="footer-logo">
                            <img
                                src="https://nov-pawzy.myshopify.com/cdn/shop/files/logo_-_black.png?v=1758164475&width=380"
                                alt="Pawzy"
                            />
                        </Link>
                        <p>
                            Thank you for choosing us to be part of your pet’s journey. Your
                            trust means the world a lot to us.
                        </p>
                        <div className="socials">
                            <a href="#" aria-label="Facebook">
                                <FaFacebookF />
                            </a>
                            <a href="#" aria-label="Instagram">
                                <FaInstagram />
                            </a>
                            <a href="#" aria-label="X">
                                <FaXTwitter />
                            </a>
                            <a href="#" aria-label="TikTok">
                                <FaTiktok />
                            </a>
                        </div>
                    </div>

                    <div className="footer-dog">
                        <img
                            src="https://nov-pawzy.myshopify.com/cdn/shop/files/img-1-15.png?v=1758531673&width=1512"
                            alt="Puppy"
                        />
                    </div>
                </div>

                <div className="footer-inner">
                    <div className="footer-col">
                        <h5>Contact Us</h5>
                        <ul className="contact-list">
                            <li>
                                <FaLocationDot />
                                <span>2357 Gordon Street, CA</span>
                            </li>
                            <li>
                                <FaPhoneVolume />
                                <span>+(123) - 456 - 7890</span>
                            </li>
                            <li>
                                <FaEnvelope />
                                <span>Pawzys@example.com</span>
                            </li>
                            <li>
                                <FaCalendarDays />
                                <span>All Day: 9:00AM - 22:00PM</span>
                            </li>
                        </ul>
                    </div>

                    <div className="footer-col">
                        <h5>Information</h5>
                        <ul className="link-list">
                            <li>
                                <Link to="#">Privacy Policy</Link>
                            </li>
                            <li>
                                <Link to="#">Shipping & Delivery</Link>
                            </li>
                            <li>
                                <Link to="#">Refund & Return</Link>
                            </li>
                            <li>
                                <Link to="#">FAQ</Link>
                            </li>
                        </ul>
                    </div>

                    <div className="footer-col">
                        <h5>Our Policies</h5>
                        <ul className="link-list">
                            <li>
                                <Link to="#">Order & Payment</Link>
                            </li>
                            <li>
                                <Link to="#">Service Guidelines</Link>
                            </li>
                            <li>
                                <Link to="#">Customer Support</Link>
                            </li>
                            <li>
                                <Link to="#">Pet Safety Standards</Link>
                            </li>
                        </ul>
                    </div>
                </div>
            </Container>
        </footer>
    );
};

export default Footer;