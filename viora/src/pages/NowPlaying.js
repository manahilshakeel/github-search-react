import React from "react";

import Header from "../components/VioraHeader";
import Sidebar from "../components/VioraSidebar";
import Footer from "../components/Footer";

import songImage from "../assets/song.jpeg";
import styles from "../NowPlaying.module.css";

function NowPlaying() {
  return (
    <div>
      <Header />

      <main>
        <Sidebar />

        <section className={styles.content}>
          <div className={styles["now-playing-box"]}>
            <h1>Now Playing</h1>

            <div className="album-cover">
              <img src={songImage} alt="Now Playing Album" />
            </div>

            <h2>Phases Chase Atlantic</h2>

            <div className={styles["video-wrapper"]}>
              <iframe
                width="560"
                height="315"
                src="https://www.youtube.com/embed/FnvUMFmxP70?si=8djP0WnPH2HYbMNY"
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              ></iframe>
            </div>

            <div className="track-controls">
              <button>⏮</button>
              <button>⏯</button>
              <button>⏭</button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default NowPlaying;
