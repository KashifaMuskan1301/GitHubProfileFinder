function getProfile() {

  const user = document.getElementById("username").value;
  const loading = document.getElementById("loading");
  const error = document.getElementById("error");
  const card = document.getElementById("profileCard");

  if(user === ""){
    error.innerHTML = "Enter username!";
    return;
  }

  loading.style.display = "block";
  error.innerHTML = "";
  card.style.display = "none";

  fetch(`https://api.github.com/users/${user}`)
  .then(res => res.json())
  .then(data => {

    loading.style.display = "none";

    if(data.message === "Not Found"){
      error.innerHTML = "User not found ❌";
      return;
    }

    document.getElementById("avatar").src = data.avatar_url;
    document.getElementById("name").innerText = data.name || "No Name";
    document.getElementById("bio").innerText = data.bio || "No bio";
    document.getElementById("followers").innerText = data.followers;
    document.getElementById("following").innerText = data.following;
    document.getElementById("repos").innerText = data.public_repos;
    document.getElementById("location").innerText = data.location || "Unknown";

    document.getElementById("profileLink").href = data.html_url;

    card.style.display = "block";
  })
  .catch(() => {
    loading.style.display = "none";
    error.innerHTML = "Error fetching data";
  });

}