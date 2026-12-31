import {
	loginUser,
	logoutUser,
	registerUser,
} from "../api/storage.js";

const loginButton = document.querySelector("#login-button");
loginButton.addEventListener("click", async (event) => {
	event.preventDefault();
	const username = document.querySelector("#username").value;
	const password = document.querySelector("#password").value;
	try {
		await loginUser({ username, password });
	} catch (error) {
		console.error(error);
	}
});

const logoutButton = document.querySelector(
	"#logout-button",
);
logoutButton.addEventListener("click", logoutUser);

const registerButton = document.querySelector(
	"#register-button",
);
registerButton.addEventListener("click", async (event) => {
	event.preventDefault();
	const username = document.querySelector("#username").value;
	const password = document.querySelector("#password").value;
	try {
		await registerUser({ username, password });
	} catch (error) {
		console.error(error);
	}
});
