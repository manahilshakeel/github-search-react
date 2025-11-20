import { useState } from "react";
import GithubUserCard from "../components/githubcard";
import { searchGithubUsers } from "../service/github";

export default function GithubSearch() {
  const [username, setUsername] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (!username.trim()) return;

    setLoading(true);
    try {
      const data = await searchGithubUsers(username);
      setResults(data.items);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ width: "500px", margin: "auto", padding: "20px" }}>
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
        GitHub User Search
      </h2>

      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Enter username..."
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={{
            flex: 1,
            padding: "10px",
            border: "1px solid #ccc",
            borderRadius: "5px",
          }}
        />

        <button
          onClick={handleSearch}
          style={{
            padding: "10px 20px",
            background: "#24292e",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Search
        </button>
      </div>

      {loading && <p>Loading...</p>}

      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        {results.map((user) => (
          <GithubUserCard key={user.id} user={user} />
        ))}
      </div>
    </div>
  );
}
