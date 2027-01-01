import { ALL_GAMES } from "../api/api.js";
import { setGameImage } from "../image.js";
import { requireLogin } from "../auth.js";

const genreSelect = document.querySelector("#genre");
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

function displayGames(games) {
	gamesContainer.replaceChildren();

	games.forEach((game) => {
		const card = document.createElement("article");
		const content = document.createElement("div");
		const name = document.createElement("h2");
		const description = document.createElement("p");
		const genre = document.createElement("p");
		const released = document.createElement("p");
		const image = document.createElement("img");
		const link = document.createElement("a");
		link.href = `game.html?id=${encodeURIComponent(game.id)}`;
		link.target = "_blank";
		link.rel = "noopener";

		card.className = "game-card";
		image.className = "game-image";
		content.className = "game-description";
		name.textContent = game.name;
		description.textContent = game.description;
		genre.textContent = `Genre: ${game.genre}`;
		released.textContent = game.released;
		setGameImage(image, game.image?.url);
		image.alt = game.name;

		const titleLink = link.cloneNode(false);
		titleLink.textContent = game.name;
		name.replaceChildren(titleLink);

		link.appendChild(image);

		content.appendChild(name);
		content.appendChild(genre);
		content.appendChild(description);
		content.appendChild(released);

		card.appendChild(link);
		card.appendChild(content);
		gamesContainer.appendChild(card);
	});
}

async function sort() {
	try {
		const games = await fetchAllGames();

		function applyFilters() {
			const selectedGenre = genreSelect.value.toLowerCase();
			const filtered = games.filter(
				(game) =>
					selectedGenre === "all" ||
					game.genre.some(
						(genre) => genre.toLowerCase() === selectedGenre,
					),
			);
			displayGames(filtered);
		}

		genreSelect.addEventListener("change", applyFilters);
		applyFilters();
	} catch (error) {
		console.error("Error displaying games:", error);
	}
}

if (requireLogin()) {
	sort();
}
