export default function GithubUserCard({ user }) {
  return (
    <div
      style={{
        display: "flex",
        gap: "15px",
        padding: "10px",
        border: "1px solid #ddd",
        borderRadius: "8px",
        alignItems: "center",
      }}
    >
      <img
        src={user.avatar_url}
        alt={user.login}
        style={{
          width: "60px",
          height: "60px",
          borderRadius: "50%",
        }}
      />

      <div>
        <h3 style={{ margin: 0 }}>{user.login}</h3>
        <a href={user.html_url} target="_blank" rel="noreferrer">
          View Profile
        </a>
      </div>
    </div>
  );
}
