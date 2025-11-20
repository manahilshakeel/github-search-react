import React, { useState } from "react";

import Header from "../components/VioraHeader";
import Sidebar from "../components/VioraSidebar";
import Footer from "../components/Footer";

import styles from "../Search.module.css";

import artist1 from "../assets/artist1.PNG";
import artist2 from "../assets/artist2.PNG";
import artist3 from "../assets/artist3.PNG";
import song1 from "../assets/song_1.PNG";
import song2 from "../assets/song_2.PNG";
import song3 from "../assets/song_3.PNG";

function ResultCard({ track }) {
  return (
    <div className={styles.playlist}>
      <img src={track.artworkUrl100} alt={track.trackName} />
      <span>{track.trackName}</span>
      <p>{track.artistName}</p>
    </div>
  );
}

function Search() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [status, setStatus] = useState("idle"); // idle, loading, success, error
  const [error, setError] = useState(null);

  const handleSearch = async (event) => {
    event.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) {
      return;
    }

    setStatus("loading");
    setError(null);

    try {
      const response = await fetch(
        `https://itunes.apple.com/search?term=${encodeURIComponent(
          trimmed
        )}&entity=musicTrack&limit=6`
      );

      if (!response.ok) {
        throw new Error("Network problem");
      }

      const data = await response.json();
      setResults(data.results);
      setStatus("success");
    } catch (err) {
      console.error(err);
      setError("Could not load songs. Please try again.");
      setStatus("error");
    }
  };

  return (
    <div>
      <Header />

      <main>
        <Sidebar />

        <section className={styles.content}>
          <h1 className={styles["search-heading"]}>Discover New Music</h1>

          <form className={styles["search-form"]} onSubmit={handleSearch}>
            <input
              type="text"
              className={styles["search-bar"]}
              placeholder="Search songs or artists"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
            <button type="submit" className={styles["search-button"]}>
              Search
            </button>
          </form>

          <h3>Trending Artists</h3>
          <div className={styles.playlists}>
            <div className={styles.playlist}>
              <img src={artist1} alt="Chase Atlantic" />
              <span>Chase Atlantic</span>
            </div>
            <div className={styles.playlist}>
              <img src={artist2} alt="Maanu" />
              <span>Maanu</span>
            </div>
            <div className={styles.playlist}>
              <img src={artist3} alt="Playboi Carti" />
              <span>Playboi Carti</span>
            </div>
          </div>

          <h3>Trending Songs</h3>
          <div className={styles.playlists}>
            <div className={styles.playlist}>
              <img src={song1} alt="Evil Jordan" />
              <span>Evil Jordan</span>
            </div>
            <div className={styles.playlist}>
              <img src={song2} alt="Madham" />
              <span>Madham</span>
            </div>
            <div className={styles.playlist}>
              <img src={song3} alt="Comedown" />
              <span>Comedown</span>
            </div>
          </div>

          <h3>Search results from iTunes</h3>
          {status === "idle" && <p>Type something and press search.</p>}
          {status === "loading" && <p>Loading songs...</p>}
          {status === "error" && (
            <p className={styles["error-text"]}>{error}</p>
          )}
          {status === "success" && (
            <div className={styles.playlists}>
              {results.map((track) => (
                <ResultCard key={track.trackId} track={track} />
              ))}
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default Search;
