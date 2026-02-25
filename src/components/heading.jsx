import {useState} from 'react'
import Menu from './menu.jsx'
//import logoDark from './images/logo-dark.svg'
//import imageDesktop from './images/bg-intro-desktop.svg'
//import imageMobile from './images/bg-intro-mobile.svg'

export default function Heading() {

    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    } 

    return (
        <section className="heading-section">
            <div className="heading-container">
                <img src="./images/logo-dark.svg" alt="Digital Bank Logo" className="logo-dark"/>
                <div className="menu-items">
                    <nav className="heading-menu">
                        <ul>
                            <li>Home</li>
                            <li>About</li>
                            <li>Contact</li>
                            <li>Blog</li>
                            <li>Careers</li>
                        </ul>
                    </nav>
                </div>
                <button className="btn-primary one">Request Invite</button>
                <button onClick={toggleMenu} className="menu-button">
                    <img 
                        src={isMenuOpen ? "./images/icon-close.svg" : "./images/icon-hamburger.svg"}
                        alt={isMenuOpen ? "Close menu" : "Open menu"}
                    />
                </button>
                {isMenuOpen && <Menu/>}
            </div>
            <div className="heading-images-text">
                <div className="heading-images">
                    <picture>
                        <source media = "(min-width: 1024px)" 
                                srcSet="./images/bg-intro-desktop.svg"
                                className="background-image"     
                        />
                        <img src="./images/bg-intro-mobile.svg" 
                            alt="background with abstract shapes for digital banking" 
                            className="background-image"
                        />
                    </picture>
                    <img src="./images/image-mockups.png" 
                        alt="4 phones with the digital banking app opened in them" 
                        className="mockup-image"
                    />
                </div>
                <div className="heading-text">
                    <h1>Next generation digital banking</h1>
                    <p>Take your financial life online. Your Digitalbank account will be a one-stop-shop for
                        spending, saving, budgeting, investing and much more.
                    </p>
                    <button className="btn-primary">Request Invite</button>
                </div>
            </div>
        </section>

    )
}