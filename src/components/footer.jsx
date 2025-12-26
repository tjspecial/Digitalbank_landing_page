//import logoLight from './images/logo-light.svg'
//import imgFacebook from './images/icon-facebook.svg'
//import imgYoutube from './images/icon-youtube.svg'
//import imgTwitter from './images/icon-twitter.svg'
//import imgPinterest from './images/icon-pinterest.svg'
//import imgInsta from './images/icon-instagram.svg'

export default function Footer() {

    return(
        <section className="footer-section">
            <div className="footer-logo-social">
                <img src="./images/logo-light.svg" 
                        alt="Digital Bank logo" 
                        className="logo-light"
                    />
                <div className="social-media-icons">
                    <img src="./images/icon-facebook.svg" alt="Facebook icon" />
                    <img src="./images/icon-youtube.svg" alt="Youtube icon" />
                    <img src="./images/icon-twitter.svg" alt="Twitter icon" />
                    <img src="./images/icon-pinterest.svg" alt="Pinterest icon" />
                    <img src="./images/icon-instagram.svg" alt="Instagram icon" />
                </div>
            </div>
           <div className="footer-links">
                <div className="footer-links-column">
                    <a href="#">About Us</a>
                    <a href="#">Contact</a>
                    <a href="#">Blog</a>
                </div>
                <div className="footer-links-column">
                    <a href="#">Careers</a>
                    <a href="#">Support</a>
                    <a href="#">Privacy Policy</a>
                </div>
           </div>
           <div className="footer-button">
                <button className="btn-primary">Request Invite</button>
                <footer>
                        <p>© 2023 Digital Bank. All rights reserved.</p>
                </footer>
           </div>
        </section>
    )
}