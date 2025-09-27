import middleImage1 from '../../images/Trainer1.jpg';
import middleImage2 from '../../images/Trainer2.jpg';
import styles from './AboutSection.module.css';

function MiddleContent() {

    return (
        <div className={styles.middleSection}>

            <div className={styles.imageContainer}>
                <img src={middleImage1} alt="Middle Image"/>
                <img src={middleImage2} alt="Middle Image"/>
            </div>

            <div className={styles.textContent}>
                <h2>About Elevate Gym</h2>
                <p>
                    Elevate Gym is a state-of-the-art fitness facility 
                    that offers a wide range of classes and services to help you achieve your fitness goals.
                    Our experienced trainers are dedicated to providing you with the best possible experience,
                    and our modern equipment is designed to help you get the most out of your workout.
                </p>

                <p>
                  Whether you're a beginner or a pro, our experienced trainers will
                  guide you every step of the way. Join us today and elevate your
                  fitness journey!
                </p>
            </div>
        </div>

    );
}

export default MiddleContent;