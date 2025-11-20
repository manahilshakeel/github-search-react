import React from "react";

import Header from "../components/VioraHeader";
import Sidebar from "../components/VioraSidebar";
import Footer from "../components/Footer";

import styles from "../Playlist.module.css";

import yearning from "../assets/yearning.png";
import song1 from "../assets/song1.png";
import song2 from "../assets/song2.png";
import song3 from "../assets/song3.png";
import song4 from "../assets/song4.png";
import song5 from "../assets/song5.png";

function Playlist() {
  return (
    <div>
      <Header />

      <main>
        <Sidebar />

        <section className={styles.content}>
          <div className={styles["playlist-header"]}>
            <img src={yearning} alt="Playlist Cover" />
            <div className={styles["playlist-info"]}>
              <h2>Pure Yearning</h2>
              <p>
                A collection of songs that stir deep emotions and reflection.
              </p>
              <button className={styles["play-btn"]}>▶ Play</button>
            </div>
          </div>

          <table className={styles["song-list"]}>
            <thead>
              <tr>
                <th>#</th>
                <th>Cover</th>
                <th>Title</th>
                <th>Artist</th>
                <th>Duration</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>1</td>
                <td>
                  <img src={song1} alt="White Ferrari" />
                </td>
                <td>White Ferrari</td>
                <td>Frank Ocean</td>
                <td>4:09</td>
              </tr>
              <tr>
                <td>2</td>
                <td>
                  <img src={song2} alt="Iris" />
                </td>
                <td>Iris</td>
                <td>The Goo Goo Dolls</td>
                <td>4:50</td>
              </tr>
              <tr>
                <td>3</td>
                <td>
                  <img src={song3} alt="Fake Plastic Trees" />
                </td>
                <td>Fake Plastic Trees</td>
                <td>Radiohead</td>
                <td>4:51</td>
              </tr>
              <tr>
                <td>4</td>
                <td>
                  <img src={song4} alt="Less And Less" />
                </td>
                <td>Less And Less</td>
                <td>Matt Maltese</td>
                <td>4:09</td>
              </tr>
              <tr>
                <td>5</td>
                <td>
                  <img src={song5} alt="Fade Into You" />
                </td>
                <td>Fade Into You</td>
                <td>Mazzy Star</td>
                <td>4:56</td>
              </tr>
            </tbody>
          </table>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default Playlist;
