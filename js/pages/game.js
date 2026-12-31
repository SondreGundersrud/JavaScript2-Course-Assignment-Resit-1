import { SINGLE_GAME } from "../api/api.js";
import { setGameImage } from "../image.js";

const id = new URLSearchParams(window.location.search).get(
	"id",
);

if (!id) {
	throw new Error("No game ID specified in the URL");
}

const response = await fetch(
	SINGLE_GAME.replace("<id>", encodeURIComponent(id)),
);
if (!response.ok) {
	throw new Error(
		`Failed to fetch game: ${response.status}`,
	);
}

const result = await response.json();
const game = result.data;

const container = document.querySelector(
	".game-details-container",
);

if (container && game) {
	container.innerHTML = `
		<article class="game-card">
			<img class="game-image" alt="${game.name}" />
			<div class="game-description">
				<h1>${game.name}</h1>
				<p>Genre: ${game.genre}</p>
				<p>${game.description}</p>
				<p>${game.released}</p>
			</div>
		</article>
	`;
	const image = container.querySelector(".game-image");
	setGameImage(image, game.image?.url);
}
