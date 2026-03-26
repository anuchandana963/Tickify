import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Header.css';

const Header = () => {
  const navigate = useNavigate();

  return (
    <div className="header-sidebar">
      <h1>Tickify</h1>
      <ul>
        <li onClick={() => navigate('/time')}>
          Time
        </li>
        <li onClick={() => navigate('/stopwatch')}>
          Stopwatch
        </li>
        <li onClick={() => navigate('/timer')}>
          Timer
        </li>
      </ul>
    </div>
  );
};

export default Header;