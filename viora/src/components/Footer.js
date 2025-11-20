import React from "react";
import songImage from "../assets/song.jpeg";

function Footer() {
  return (
    <footer>
      <div className="song-info">
        <img src={songImage} alt="Album Art" />
        <span>▶ Phases Chase Atlantic</span>
      </div>
      <div className="controls">
        <button>⏮</button>
        <button>⏯</button>
        <button>⏭</button>
      </div>
      <div className="volume">🔊</div>
    </footer>
  );
}

export default Footer;
