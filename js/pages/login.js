import { loginUser } from "../api/storage.js";

const loginForm = document.querySelector("#login-form");
const loginError = document.querySelector("#login-error");

loginForm.addEventListener("submit", async (event) => {
	event.preventDefault();
	loginError.textContent = "";
	const formData = new FormData(loginForm);
	const credentials = {
		email: formData.get("email"),
		password: formData.get("password"),
	};

	try {
		await loginUser(credentials);
		window.location.href = "index.html";
	} catch (error) {
		console.error("Login failed:", error);
		loginError.textContent = error.message || "Login failed. Please try again.";
	}
});
