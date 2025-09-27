import React from 'react';
import styles from './ContactUs.module.css';
import { useNavigate } from 'react-router-dom'; 
import { FaFacebook, FaTwitter, FaInstagram } from 'react-icons/fa';

function ContactUs() {

    const navigate = useNavigate();

    const handleButtonClick = () => {
        navigate('../AdminPage/Login');
    };

    return (

        
        <div className={styles.footer}>
            <div className={styles.footerContent}>

                <p className={styles.footerDescription}>
                    Reach out to us for any inquiries. Follow us on social media for updates.
                </p>

                <div className={styles.contactInfo}>
                    {/* Replace with your actual contact details */}
                    <p>Email: elevategym@gmail.com</p>
                    <p>Phone: +961 873 562</p>
                </div>

                <div className={styles.socialIcons}>
                    {/* Replace with your actual social media links */}
                    <a href="https://facebook.com/your-profile" target="_blank" rel="noopener noreferrer">
                        <FaFacebook className={styles.socialIcon} />
                    </a>
                    <a href="https://twitter.com/your-profile" target="_blank" rel="noopener noreferrer">
                        <FaTwitter className={styles.socialIcon} />
                    </a>
                    <a href="https://instagram.com/your-profile" target="_blank" rel="noopener noreferrer">
                        <FaInstagram className={styles.socialIcon} />
                    </a>
                </div>

                <button className={styles.footerButton} onClick={handleButtonClick}>
                    Admin Login
                </button>

            </div>
        </div>
    );
}

export default ContactUs;
