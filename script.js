//initializing elements
const input = document.querySelector("#ip")
const submit = document.querySelector("#subt")

const avatar = document.querySelector("#avatar");
const name = document.querySelector("#name");
const bio = document.querySelector("#bio");
const followers = document.querySelector("#followers");
const repos = document.querySelector("#repos");
const profileLink = document.querySelector("#profileLink");
const usernameText = document.querySelector("#username");
const locationText = document.querySelector("#location");
const companyText = document.querySelector("#company");
const websiteText = document.querySelector("#website");
const following = document.querySelector("#following");
const joined = document.querySelector("#joined");
const repoList = document.querySelector("#repoList");
const repoSection = document.querySelector("#repoSection")

//async function to fetch profile
async function fetchProfile() {

        const username = input.value.trim()
        if (username === "") {
            alert("Enter a username");
            return;
        }
        showLoading()
        try {
            const userResponse = await fetch(`https://api.github.com/users/${username}`);
            if (!userResponse.ok) {
                showError()
                return
            }
            const userData = await userResponse.json();
            const repoResponse = await fetch(`https://api.github.com/users/${username}/repos?sort=updated`);
            const repodata = await repoResponse.json();
            displayProfile(userData);
            displayRepositories(repodata);
            submit.disabled = false;
        }
        catch (error) {
            console.error(error);
            showError();
        }
        
}

//function to display profile
function displayProfile(data){
    avatar.hidden = false;
    avatar.src = data.avatar_url;
    avatar.alt = `${data.login}'s avatar`;
    name.textContent = data.name || data.login;
    usernameText.textContent = `@${data.login}`;
    bio.textContent = `${data.bio || "No bio available"}`;
    followers.textContent = `Followers : ${data.followers}`;
    following.textContent = `Following: ${data.following}`;
    repos.textContent = `Public Repositories : ${data.public_repos}`;
     locationText.textContent =`📍 ${data.location || "Location not available"}`;
    companyText.textContent =`🏢 ${data.company || "No company listed"}`;
    if (data.blog) {
        const url = data.blog.startsWith("http")? data.blog
        :`https://${data.blog}`;

    websiteText.href = url;
    websiteText.textContent = `🌐 ${data.blog}`;
    } else {
        websiteText.textContent = "🌐 No website";
        websiteText.removeAttribute("href");
    }
    joined.textContent = `Joined: ${new Date(data.created_at).toDateString()}`;
    profileLink.href = data.html_url;
    profileLink.textContent = "View GitHub Profile";
    submit.disabled = false;
}

//function to display top repositories
function displayRepositories(repositories){
    repoSection.hidden = false;
    repoList.innerHTML = "";
    if(repositories.length === 0){
        repoList.innerHTML = "<li>No public repositories.</li>";
        return;
    }
    repositories.slice(0,5).forEach(repo => {
            const li = document.createElement('li');
            li.innerHTML = `<a href="${repo.html_url}" target="_blank">${repo.name}</a>★ ${repo.stargazers_count} • ${repo.language || "Unknown"}`;
            repoList.appendChild(li);
    });
}

//function to show loading
function showLoading(){
    submit.disabled = true;
    avatar.src = "";
    avatar.hidden = true;
    name.textContent = "Loading...";
    usernameText.textContent = "";
    bio.textContent = "";
    followers.textContent = "";
    following.textContent = "";
    repos.textContent = "";
    locationText.textContent = "";
    companyText.textContent = "";
    websiteText.textContent = "";
    joined.textContent = "";
    profileLink.removeAttribute("href");
    profileLink.textContent = "";
    repoSection.hidden = true;
    repoList.innerHTML = "";
}

//function to show error
function showError(){
    submit.disabled = false;
    avatar.hidden = true;
    avatar.src = "";
    avatar.alt = "";
    name.textContent = "User Not Found";
    usernameText.textContent = "";
    bio.textContent = "";
    followers.textContent = "";
    following.textContent = "";
    repos.textContent = "";
    locationText.textContent = "";
    companyText.textContent = "";
    websiteText.textContent = "";
    joined.textContent = "";
    profileLink.removeAttribute("href");
    profileLink.textContent = "";
    repoSection.hidden = true;
    repoList.innerHTML = "";
}

//adding event listeners
submit.addEventListener("click", fetchProfile);

input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        fetchProfile();
    }
});