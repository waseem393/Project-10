async function getProfile() {
  const username = document.getElementById("username").value.trim();
  const resultDiv = document.getElementById("result");

  if (username === "") {
    resultDiv.innerHTML = "Please enter a username.";
    return;
  }

  resultDiv.innerHTML = "Loading...";

  try {
    const response = await fetch("https://api.github.com/users/" + username);

    if (!response.ok) {
      resultDiv.innerHTML = "User not found.";
      return;
    }

    const data = await response.json();

    resultDiv.innerHTML = `
      <div class="card">
        <img src="${data.avatar_url}" width="100"><br><br>
        <strong>${data.name || data.login}</strong><br>
        Bio: ${data.bio || "No bio available"}<br>
        Followers: ${data.followers}<br>
        Following: ${data.following}<br>
        Public Repos: ${data.public_repos}<br><br>
        <a href="${data.html_url}" target="_blank">View Profile</a>
      </div>
    `;
  } catch (error) {
    resultDiv.innerHTML = "Error fetching data.";
  }
}
