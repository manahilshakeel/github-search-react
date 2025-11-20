import React from "react";
import "./App.css";
import "./profile.css";

import { BrowserRouter as Router, Switch, Route } from "react-router-dom";

import VioraHome from "./pages/VioraHome";
import Library from "./pages/Library";
import Search from "./pages/Search";
import Playlist from "./pages/Playlist";
import Profile from "./pages/Profile";
import NowPlaying from "./pages/NowPlaying";

function App() {
  return (
    <Router>
      <Switch>
        <Route exact path="/" component={VioraHome} />
        <Route path="/library" component={Library} />
        <Route path="/search" component={Search} />
        <Route path="/playlist" component={Playlist} />
        <Route path="/now-playing" component={NowPlaying} />
        <Route path="/profile" component={Profile} />
      </Switch>
    </Router>
  );
}

export default App;
