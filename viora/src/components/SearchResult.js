import React from "react";

function SearchResults({ results }) {
  if (!results.length) {
    return <p>No results yet. Try searching for a song.</p>;
  }

  return (
    <div className="playlists">
      {results.map((track) => (
        <div key={track.trackId} className="playlist">
          <img src={track.artworkUrl100} alt={track.trackName} />
          <span>{track.trackName}</span>
          <p>{track.artistName}</p>
        </div>
      ))}
    </div>
  );
}

export default SearchResults;
