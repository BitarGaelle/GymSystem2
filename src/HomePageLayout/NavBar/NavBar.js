import { Link } from 'react-router-dom';
import styles from './NavBar.module.css';

function NavBar() {
    return(
        <div className={styles.navbar}>
            <div className={styles.navbarLogo}>
                Elevate Gym
            </div>

            <div className={styles.navbarLinks}>
                <Link to='/UserPage/HomePage'>Home</Link>
                <Link to='/UserPage/AddMyMembership'>Register My Membership</Link>
                <Link to='/UserPage/ViewMyMembership'>View My Membership</Link>
            </div>
        </div>
    );
}

export default NavBar;