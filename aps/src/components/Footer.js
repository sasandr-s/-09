import React from 'react';
import './Footer.css';

function Footer() {
  return (
    <div className="Footer">
        <div className="location">
          г. Калуга
          ул. Автозаводская, 15
          8-956-123-00-05
        </div>
        <div className="time">
          график работы:
          пн, вт, ср, чт, пт: 8:00 - 19:00
          сб, вс: 8:00 - 16:00
        </div>
    </div>
  );
}

export default Footer;
