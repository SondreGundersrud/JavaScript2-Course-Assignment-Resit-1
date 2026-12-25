import { ALL_GAMES } from "../api/api.js";

const gamesContainer = document.querySelector(
	".games-container",
);

async function fetchAllGames() {
	try {
		const response = await fetch(ALL_GAMES);
		if (!response.ok) {
			throw new Error(
				`HTTP error! status: ${response.status}`,
			);
		}

		const result = await response.json();
		return result.data;
	} catch (error) {
		console.error("Error fetching all games:", error);
		throw error;
	}
}

async function displayGames() {
	try {
		const games = await fetchAllGames();

		games.forEach((game) => {
			const card = document.createElement("article");
			const content = document.createElement("div");
			const name = document.createElement("h2");
			const description = document.createElement("p");
			const genre = document.createElement("p");
			const released = document.createElement("p");
			const image = document.createElement("img");
			const link = document.createElement("a");

			card.className = "game-card";
			image.className = "game-image";
			content.className = "game-description";
			name.textContent = game.name;
			description.textContent = game.description;
			genre.textContent = `Genre: ${game.genre}`;
			released.textContent = game.released;
			image.src = game.image.url;
			image.alt = game.name;

			content.appendChild(name);
			content.appendChild(genre);
			content.appendChild(description);
			content.appendChild(released);
			card.appendChild(image);
			card.appendChild(content);
			link.appendChild(card);
			gamesContainer.appendChild(link);
		});
	} catch (error) {
		console.error("Error displaying games:", error);
	}
}

displayGames();
