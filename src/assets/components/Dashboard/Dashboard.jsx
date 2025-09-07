import React, { useContext } from 'react';
import './Dashboard.css';
import { UserContext } from '../../../context/UserContext';

const Dashboard = () => {
  const { loggedin } = useContext(UserContext);

  if (!loggedin) {
    return (
      <div className="dashboard">
        <p>Please login to see the Dashboard</p>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <p>This is your Dashboard</p>
    </div>
  );
};

export default Dashboard;
