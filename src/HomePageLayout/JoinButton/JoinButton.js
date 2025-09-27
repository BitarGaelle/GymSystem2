import React from 'react';
import { useNavigate } from 'react-router-dom'; //to navigate to another page
import styles from './JoinButton.module.css';

function JoinButton() {
    const navigate = useNavigate();

    const handleClick = () => {
        navigate('/UserPage/AddMyMembership');
    };

    return (
        <button onClick={handleClick} className={styles.joinButton}>
            Join Today
        </button>
    );
}

export default JoinButton;