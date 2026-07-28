/* ==========================================
   GITHUB PROJECTS
========================================== */

const username = "ebenezer-akani";

const container = document.getElementById("projects-container");

if (container) {

    fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=6`)

        .then(response => {

            if (!response.ok) {

                throw new Error("Unable to load GitHub repositories.");

            }

            return response.json();

        })

        .then(repositories => {

            container.innerHTML = "";

            repositories.forEach(repo => {

                const card = document.createElement("div");

                card.className = "project-card";

                card.innerHTML = `

                    <i class="fa-brands fa-github"></i>

                    <h3>${repo.name}</h3>

                    <p>${repo.description || "No description available."}</p>

                    <div class="project-info">

                        <span class="project-language">

                            ${repo.language || "Unknown"}

                        </span>

                        <span>

                            ⭐ ${repo.stargazers_count}

                        </span>

                    </div>

                    <a href="${repo.html_url}" target="_blank">

                        <i class="fa-solid fa-arrow-up-right-from-square"></i>

                        View Repository

                    </a>

                `;

                container.appendChild(card);

            });

        })

        .catch(error => {

            console.error(error);

            container.innerHTML = `

                <div class="project-card">

                    <i class="fa-solid fa-triangle-exclamation"></i>

                    <h3>Unable to Load Projects</h3>

                    <p>

                        GitHub repositories could not be loaded.
                        Please try again later.

                    </p>

                </div>

            `;

        });

}