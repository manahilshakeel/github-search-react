import React, { useState } from "react";

import Header from "../components/VioraHeader";
import Sidebar from "../components/VioraSidebar";
import Footer from "../components/Footer";

import { db } from "../services/Firebase";
import { collection, addDoc } from "firebase/firestore";

import styles from "../Profile.module.css";

import avatar from "../assets/profile.png";
import yearning from "../assets/yearning.png";
import topmix from "../assets/topmix.jpeg";
import workout from "../assets/workout.jpeg";
import indie from "../assets/indie.png";
import frank from "../assets/frank.png";
import daniel from "../assets/daniel.png";
import chase from "../assets/chase.png";
import matt from "../assets/matt.png";

function Profile() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("idle"); // idle, saving, success, error
  const [error, setError] = useState(null);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!name.trim() || !message.trim()) {
      return;
    }

    setStatus("saving");
    setError(null);

    try {
      await addDoc(collection(db, "feedback"), {
        name,
        message,
        createdAt: new Date().toISOString()
      });
      setStatus("success");
      setName("");
      setMessage("");
    } catch (err) {
      console.error(err);
      setError("Could not save feedback");
      setStatus("error");
    }
  };

  return (
    <div>
      <Header />

      <main>
        <Sidebar />

        <section className={styles.content}>
          <div className={styles["profile-header"]}>
            <img src={avatar} alt="User Avatar" className={styles.avatar} />
            <div className={styles["user-info"]}>
              <h2>Manahil</h2>
              <p>Member since: 2023</p>
              <button className={styles["edit-btn"]}>Edit Profile</button>
            </div>
          </div>

          <section className={styles["profile-details"]}>
            <h2>Favorite Playlists</h2>
            <div className={styles.playlists}>
              <a href="playlist.html" className={styles.playlist}>
                <img src={yearning} alt="Pure Yearning" />
                <span>Pure Yearning</span>
              </a>
              <a href="playlist3.html" className={styles.playlist}>
                <img src={topmix} alt="Top Hits" />
                <span>Top Hits</span>
              </a>
              <a href="playlist2.html" className={styles.playlist}>
                <img src={workout} alt="Workout Pump" />
                <span>Workout Pump</span>
              </a>
              <a href="playlist4.html" className={styles.playlist}>
                <img src={indie} alt="Indie Gems" />
                <span>Indie Gems</span>
              </a>
            </div>

            <h2>Recently Played Artists</h2>
            <div className={styles.playlists}>
              <a href="artist1.html" className={styles.playlist}>
                <img src={frank} alt="Frank Ocean" />
                <span>Frank Ocean</span>
              </a>
              <a href="artist2.html" className={styles.playlist}>
                <img src={daniel} alt="Daniel Ceaser" />
                <span>Daniel Ceaser</span>
              </a>
              <a href="artist3.html" className={styles.playlist}>
                <img src={chase} alt="Chase Atlantic" />
                <span>Chase Atlantic</span>
              </a>
              <a href="artist4.html" className={styles.playlist}>
                <img src={matt} alt="Matt Maltese" />
                <span>Matt Maltese</span>
              </a>
            </div>

            <div className={styles["feedback-card"]}>
              <h2>Send feedback</h2>

              <form
                className={styles["feedback-form"]}
                onSubmit={handleSubmit}
              >
                <input
                  type="text"
                  placeholder="Your name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                />
                <textarea
                  placeholder="What do you think about Viora?"
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                />
                <button type="submit" disabled={status === "saving"}>
                  {status === "saving" ? "Saving..." : "Send feedback"}
                </button>
              </form>

              {status === "success" && (
                <p className={styles["feedback-success"]}>
                  Thanks, your feedback was saved.
                </p>
              )}
              {status === "error" && (
                <p className={styles["feedback-error"]}>{error}</p>
              )}
            </div>
          </section>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default Profile;
