import React from "react";

import Header from "../components/VioraHeader";
import Sidebar from "../components/VioraSidebar";
import Footer from "../components/Footer";

import styles from "../Library.module.css";

import mostPlayed from "../assets/pic.PNG";
import twoAm from "../assets/2am.PNG";
import yearning from "../assets/yearning.png";
import loveThis from "../assets/loveshit.PNG";
import apricity from "../assets/apricity.PNG";
import mahiya from "../assets/mahiya.PNG";
import hCover from "../assets/h.PNG";
import getUp from "../assets/getup.PNG";
import loser from "../assets/loser.PNG";

function Library() {
  return (
    <div>
      <Header />

      <main>
        <Sidebar />

        <section className={styles.content}>
          <div className={styles["most-played"]}>
            <img src={mostPlayed} alt="Most Played" />
            <div className={styles["most-played-info"]}>
              <h2>Most Played This Month!</h2>
              <h3 className={styles["song-name"]}>4U</h3>
              <p className={styles["singer-name"]}>Maanu</p>
              <button className={styles["play-btn"]}>▶ Play</button>
            </div>
          </div>

          <h2 className={styles["section-title"]}>My Library</h2>
          <div className={styles["library-playlists"]}>
            <div className={styles.playlist}>
              <img src={twoAm} alt="2 A.M." />
              <span>2.A.M.</span>
            </div>
            <div className={styles.playlist}>
              <img src={yearning} alt="Pure Yearning" />
              <span>Pure Yearning</span>
            </div>
            <div className={styles.playlist}>
              <img src={loveThis} alt="Love This Shit" />
              <span>Love This Shit</span>
            </div>
            <div className={styles.playlist}>
              <img src={apricity} alt="Apricity" />
              <span>Apricity</span>
            </div>
            <div className={styles.playlist}>
              <img src={mahiya} alt="Chan Mahiya" />
              <span>Chan Mahiya</span>
            </div>
            <div className={styles.playlist}>
              <img src={hCover} alt="H" />
              <span>H</span>
            </div>
            <div className={styles.playlist}>
              <img src={getUp} alt="Get Up" />
              <span>Get Up</span>
            </div>
            <div className={styles.playlist}>
              <img src={loser} alt="Loser" />
              <span>Loser</span>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default Library;
