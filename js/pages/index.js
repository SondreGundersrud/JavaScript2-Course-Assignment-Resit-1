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
			link.href = `game.html?id=${encodeURIComponent(game.id)}`;
			link.target = "_blank";
			link.rel = "noopener";

			const fallbackImage =
				"https://www.metacritic.com/a/img/resize/aebe138be6bb089ab320f74d9c47849fbbc9aba3/catalog/provider/6/12/6-1-1185115-52.jpg?auto=webp&fit=contain&height=480&quality=70";
			const imageUrl = game.image?.url || fallbackImage;

			card.className = "game-card";
			image.className = "game-image";
			content.className = "game-description";
			name.textContent = game.name;
			description.textContent = game.description;
			genre.textContent = `Genre: ${game.genre}`;
			released.textContent = game.released;
			image.src = imageUrl;
			image.alt = game.name;
			image.onerror = () => {
				image.src = fallbackImage;
			};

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
	} catch (error) {
		console.error("Error displaying games:", error);
	}
}

export async function applyFilters() {
	const c = categorySelect.value.toLowerCase();
	const norm = (v) => (v ?? "").toString().toLowerCase();

	const filtered = allProducts.filter((p) => {
		const category = norm(p.genre);
		const tags = Array.isArray(p.tags)
			? p.tags.map(norm)
			: [];
		const categoryMatch =
			c === "all" || category === c || tags.includes(c);

		return categoryMatch;
	});

	if (filtered.length > 0) {
		render(filtered);
	} else {
		container.innerHTML =
			"<p>No products found for the selected category.</p>";
	}
}

displayGames();
