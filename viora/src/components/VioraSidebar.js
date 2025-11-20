import React from "react";
import { NavLink } from "react-router-dom";

function VioraSidebar() {
  return (
    <aside className="sidebar">
      <h2>Your Library</h2>
      <ul>
        <li>
          <NavLink to="/" exact activeClassName="active">
            Home
          </NavLink>
        </li>
        <li>
          <NavLink to="/library" activeClassName="active">
            Library
          </NavLink>
        </li>
        <li>
          <NavLink to="/search" activeClassName="active">
            Search
          </NavLink>
        </li>
        <li>
          <NavLink to="/playlist" activeClassName="active">
            Playlist
          </NavLink>
        </li>
        <li>
          <NavLink to="/now-playing" activeClassName="active">
            Now Playing
          </NavLink>
        </li>
        <li>
          <NavLink to="/profile" activeClassName="active">
            Profile
          </NavLink>
        </li>
      </ul>
    </aside>
  );
}

export default VioraSidebar;
