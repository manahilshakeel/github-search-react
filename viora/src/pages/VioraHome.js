import React from "react";

import Header from "../components/VioraHeader";
import Sidebar from "../components/VioraSidebar";
import Footer from "../components/Footer";

import playlistsData from "../data/HomePlaylist.json";

// images used by the JSON
import topmix from "../assets/topmix.jpeg";
import dailymix from "../assets/dailymix.jpeg";
import chillvibes from "../assets/chillvibes.jpeg";
import workout from "../assets/workout.jpeg";
import hiphop from "../assets/hiphop.png";
import lofi from "../assets/lofi.png";
import pop from "../assets/pop.png";
import indie from "../assets/indie.png";

// css module
import styles from "../Home.module.css";

const imageMap = {
  "topmix.jpeg": topmix,
  "dailymix.jpeg": dailymix,
  "chillvibes.jpeg": chillvibes,
  "workout.jpeg": workout,
  "hiphop.png": hiphop,
  "lofi.png": lofi,
  "pop.png": pop,
  "indie.png": indie
};

function VioraHome() {
  return (
    <div>
      <Header />

      <main>
        <Sidebar />

        <section className={styles.content}>
          <div className={styles.note}>
            <h1>Welcome Back!</h1>
            <p>Discover new music, playlists, and podcasts tailored for you.</p>
            <button>Start Listening</button>
          </div>

          <h2 className={styles.sectionTitle}>Trending Now</h2>
          <div className={styles.cards}>
            {playlistsData.trending.map((item) => (
              <a
                key={item.title}
                href={item.link}
                className={styles.playlist}
              >
                <div className={styles.playlistImage}>
                  <img src={imageMap[item.image]} alt={item.title} />
                </div>
                <span className={styles.playlistTitle}>{item.title}</span>
              </a>
            ))}
          </div>

          <h2 className={styles.sectionTitle}>New Releases</h2>
          <div className={styles.cards}>
            {playlistsData.newReleases.map((item) => (
              <a
                key={item.title}
                href={item.link}
                className={styles.playlist}
              >
                <div className={styles.playlistImage}>
                  <img src={imageMap[item.image]} alt={item.title} />
                </div>
                <span className={styles.playlistTitle}>{item.title}</span>
              </a>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default VioraHome;
