import React, { useState, useEffect } from 'react';
import axios from 'axios';
import styles from './ViewActivities.module.css'; 

import fallbackImg from '../images/fallback.jpg';

import boxingImg from '../images/Boxing.jpg';
import muaythaiImg from '../images/MuayThai.jpg';
import mmabjjImg from '../images/MMABJJ.jpg';
import kickboxingImg from '../images/Kickboxing.jpg';
import hiphopImg from '../images/HipHop.jpg';
import balletImg from '../images/Ballet.jpg';
import salsaImg from '../images/Salsa.jpg';
import kpopImg from '../images/Kpop.jpg';
import basketImg from '../images/Basketball.jpg';
import footImg from '../images/Football.jpg';
import swimmingImg from '../images/Swimming.jpg';
import reggymImg from '../images/RegularGym.jpg';
import tennisImg from '../images/Tennis.jpg';
import yogaImg from '../images/Yoga.jpg';
import pilatesImg from '../images/Pilates.jpg';

const ViewActivities = () => {
  const [activities, setActivities] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  // Fetch activities from the server
  useEffect(() => {
    axios.get('http://localhost:3003/activity')
      .then((response) => {
        setActivities(response.data);
        setLoading(false);
      })
      .catch((err) => {
        setError('Error fetching activities');
        setLoading(false);
      });
  }, []);

  const activityImage = {
    Boxing: boxingImg,
    MuayThai: muaythaiImg,
    MMABJJ: mmabjjImg,
    Kickboxing: kickboxingImg,
    HipHop: hiphopImg,
    Kpop: kpopImg,
    Ballet: balletImg,
    Salsa: salsaImg,
    Basketball: basketImg,
    Football: footImg,
    Swimming: swimmingImg,
    Pilates: pilatesImg,
    Yoga: yogaImg,
    RegularGym: reggymImg,
    Tennis: tennisImg
  };
  
  return (
    <div className={styles.container}>
      <h2>Available Activities</h2>

      {/* Error message */}
      {error && <p className={styles.errorMessage}>{error}</p>}

      {/* Loading indicator */}
      {loading && <p className={styles.loadingMessage}>Loading...</p>}

      {/* Displaying the activities */}
      <div className={styles.activityList}>
        {activities.length > 0 ? (
          activities.map((activity, index) => (
            <div key={index} className={styles.activityCard}>
              {/* Only use the image if it exists in the activityImage object */}
              {activityImage[activity.activity_name] && (
                <img 
                  src={activityImage[activity.activity_name] || fallbackImg} 
                  alt={activity.activity_name} 
                  className={styles.activityImage} 
                />
              )}
              <div className={styles.activityDetails}>
                <h3 className={styles.activityName}>{activity.activity_name}</h3>
              </div>
            </div>
          ))
        ) : (
          <p className={styles.noResults}>No activities available.</p>
        )}
      </div>
    </div>
  );
};

export default ViewActivities;
