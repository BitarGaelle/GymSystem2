import React from 'react';
import topImage from '../../images/Home.png';
import styles from './TopImage.module.css';

import JoinButton from '../JoinButton/JoinButton';

function TopImage() {
    return(
        <div>
            <div className={styles.topImageContainer}>
                <img src={topImage} alt='Top Image' className={styles.topImage} />
            </div>
            
            <div className={styles.joinButtonContainer}>
                <JoinButton/>
            </div>
        </div>
    );
}

export default TopImage;