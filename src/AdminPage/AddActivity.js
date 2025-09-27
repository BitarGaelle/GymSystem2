import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import styles from './AddActivity.module.css';

const AddActivity = () => {
    const [activityName, setActivityName] = useState('');
    const [actPrice, setActPrice] = useState('');
    const [trainerId, setTrainerId] = useState('');
    const [schedules, setSchedules] = useState([]);
    const [newSchedule, setNewSchedule] = useState({ day: '', startTime: '', endTime: '' });
    const [trainers, setTrainers] = useState([]);
    const [error, setError] = useState('');

    const navigate = useNavigate();

    useEffect(() => {
        axios.get('http://localhost:3003/trainers')
            .then(response => setTrainers(response.data))
            .catch(err => {
                setError('Error fetching trainers');
                console.error(err);
            });
    }, []);

    const handleAddSchedule = () => {
        if (!newSchedule.day || !newSchedule.startTime || !newSchedule.endTime) {
            setError('Please fill out all schedule fields');
            return;
        }
        setSchedules([...schedules, newSchedule]);
        setNewSchedule({ day: '', startTime: '', endTime: '' });
        setError('');
    };

    const handleRemoveSchedule = (index) => {
        setSchedules(schedules.filter((_, i) => i !== index));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        axios.post('http://localhost:3003/addActivity', {
            activity_name: activityName,
            act_price: actPrice,
            trainer_id: trainerId,
            schedules: schedules,
        })
        .then(() => {
            navigate('/AdminPage/ActivityPage');
        })
        .catch(err => {
            setError('Error adding activity');
            console.error(err);
        });
    };

    return (
        <div className={styles.container}>
            <h2 className={styles.title}>Add Activity</h2>
            <form onSubmit={handleSubmit}>
                <input
                    className={styles.input}
                    type="text"
                    placeholder="Activity Name"
                    value={activityName}
                    onChange={(e) => setActivityName(e.target.value)}
                    required
                />
                <input
                    className={styles.input}
                    type="number"
                    placeholder="Activity Price"
                    value={actPrice}
                    onChange={(e) => setActPrice(e.target.value)}
                    required
                />
                <select
                    className={styles.select}
                    value={trainerId}
                    onChange={(e) => setTrainerId(e.target.value)}
                    required
                >
                    <option value="">Select Trainer</option>
                    {trainers.map(trainer => (
                        <option key={trainer.trainer_id} value={trainer.trainer_id}>
                            {trainer.trainer_name}
                        </option>
                    ))}
                </select>

                <div className={styles.scheduleSection}>
                    <h3>Schedules</h3>
                    <div className={styles.scheduleForm}>
                        <input
                            className={styles.input}
                            type="text"
                            placeholder="Day of Week"
                            value={newSchedule.day}
                            onChange={(e) => setNewSchedule({ ...newSchedule, day: e.target.value })}
                        />
                        <input
                            className={styles.input}
                            type="time"
                            placeholder="Start Time"
                            value={newSchedule.startTime}
                            onChange={(e) => setNewSchedule({ ...newSchedule, startTime: e.target.value })}
                        />
                        <input
                            className={styles.input}
                            type="time"
                            placeholder="End Time"
                            value={newSchedule.endTime}
                            onChange={(e) => setNewSchedule({ ...newSchedule, endTime: e.target.value })}
                        />
                        <button type="button" className={styles.addButton} onClick={handleAddSchedule}>
                            Add Schedule
                        </button>
                    </div>
                    <ul className={styles.scheduleList}>
                        {schedules.map((schedule, index) => (
                            <li key={index} className={styles.scheduleItem}>
                                {`${schedule.day}: ${schedule.startTime} - ${schedule.endTime}`}
                                <button
                                    type="button"
                                    className={styles.removeButton}
                                    onClick={() => handleRemoveSchedule(index)}
                                >
                                    Remove
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>

                <button className={styles.submitButton} type="submit">
                    Add Activity
                </button>
            </form>

            {error && <p className={styles.errorMessage}>{error}</p>}
        </div>
    );
};

export default AddActivity;
