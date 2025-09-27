import React from "react";
import NavBar from '../HomePageLayout/NavBar/NavBar';
import WelcomeSection from '../HomePageLayout/WelcomeSection/TopImage';
import AboutSection from '../HomePageLayout/AboutSection/AboutSection';
import OptionSection from '../HomePageLayout/OptionSection/OptionSection';
import ContactUs from '../HomePageLayout/ContactUsSection/ContactUs';
import styles from './HomePage.module.css';

function HomePage() {
    return (
        <div className={styles.homepage}>
            <NavBar/>
            <WelcomeSection/>
            <AboutSection/>
            <OptionSection/>
            <ContactUs/>
       </div> 
    );
}

export default HomePage;