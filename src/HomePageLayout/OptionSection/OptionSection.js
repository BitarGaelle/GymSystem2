import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import styles from './OptionSection.module.css';
import RegularGym from '../../images/GymEquip.jpg';
import InDoorActivities from '../../images/martialarts.jpg';
import OutDoorActivities from '../../images/Outdoors.jpg';


function OptionSection() {


    return (
        <div className={styles.activitiesContainer}>

            <h2 className={styles.sectionTitle}>
                What We Offer
            </h2>
            <p className={styles.description}>
                We offer a wide range of activities and services to meet your needs.
            </p>


            <div className={styles.activities}>
                <div className={styles.activityCard}>
                    <Link to="/UserPage/ViewActivities" className={styles.activityLink}>
                        <img src={RegularGym} alt="Regular Gym" className={styles.activityImage} />
                        <h3 className={styles.activityTitle}>Tour Our Gym</h3>
                    </Link>
                </div>
                

                <div className={styles.activityCard}>
                    <Link to="/UserPage/ViewActivities" className={styles.activityLink}>
                        <img src={InDoorActivities} alt="InDoor Activities" className={styles.activityImage} />
                        <h3 className={styles.activityTitle}>InDoor Activities</h3>
                    </Link>
                </div>


                <div className={styles.activityCard}>
                    <Link to="/UserPage/ViewActivities" className={styles.activityLink}>
                        <img src={OutDoorActivities} alt="OutDoor Activities" className={styles.activityImage} />
                        <h3 className={styles.activityTitle}>OutDoor Activities</h3>
                    </Link>
                </div>


            </div>
        </div>
    );
}

export default OptionSection;
