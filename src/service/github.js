export const searchGithubUsers = async (query) => {
  const response = await fetch(`https://api.github.com/search/users?q=${query}`);

  if (!response.ok) {
    throw new Error("Failed to fetch GitHub users");
  }

  return response.json();
};