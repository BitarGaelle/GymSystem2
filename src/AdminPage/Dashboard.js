import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import styles from "./Dashboard.module.css";


function Dashboard() {
    const [totalClients, setTotalClients] = useState(0);
    const [totalMemberships, setTotalMemberships] = useState(0);
    const [totalActivities, setTotalActivities] = useState(0);
    const navigate = useNavigate();

    const handleLogout = () => {
        navigate('/');
    };

    const handleClient = () => {
        navigate('/AdminPage/ClientPage');
    };

    const handleMembership = () => {
        navigate('/AdminPage/MembershipPage');
    };

    const handleActivity = () => {
        navigate('/AdminPage/ActivityPage');
    };


    useEffect(() => {
        // Fetch total counts from the single endpoint
        const fetchData = async () => {
            try {
                const response = await axios.get('http://localhost:3003/totalcount');
                setTotalClients(response.data.totalClients);
                setTotalMemberships(response.data.totalMemberships);
                setTotalActivities(response.data.totalActivities);
            } catch (error) {
                console.error('Error fetching data:', error);
            }
        };

        fetchData();
    }, []);



    return (
        <div className={styles.container}>
            {/* Sidebar */}
            <aside className={styles.sidebar}>
                <div className={styles.logo}>
                    <h2>Admin Panel</h2>
                </div>
                <nav className={styles.nav}>
                    <ul>
                        <li>
                            <button className={styles.navItem}>
                                Dashboard
                            </button>
                        </li>
                        <li>
                            <button onClick={handleClient} className={styles.navItem}>
                                Clients
                            </button>
                        </li>

                        <li>
                            <button onClick={handleMembership} className={styles.navItem}>
                                Memberships
                            </button>
                        </li>

                        <li>
                            <button onClick={handleActivity} className={styles.navItem}>
                                Activities
                            </button>
                        </li>

                    </ul>
                </nav>
            </aside>

            {/* Main Content */}
            <div className={styles.mainContent}>
                {/* Header */}
                <header className={styles.header}>
                    <h1>Welcome, Admin</h1>
                    <button onClick={handleLogout} className={styles.logoutButton}>Logout</button>
                </header>

                <div className={styles.cardsContainer}>

                    <div className={styles.card}>
                        <h3>Total Clients</h3>
                        <p>{totalClients}</p>
                    </div>

                    <div className={styles.card}>
                        <h3>Total Memberships</h3>
                        <p>{totalMemberships}</p>
                    </div>

                    <div className={styles.card}>
                        <h3>Total Activities</h3>
                        <p>{totalActivities}</p>
                    </div>

                </div>


            </div>
        </div>
    );
}

export default Dashboard;