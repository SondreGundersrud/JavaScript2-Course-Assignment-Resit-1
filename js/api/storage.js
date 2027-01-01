// Token, user info, API key, logout()
import { LOGIN, REGISTER } from "./api.js";

export async function loginUser(credentials) {
	const response = await fetch(LOGIN, {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
		},
		body: JSON.stringify(credentials),
	});

	const result = await response.json();

	if (!response.ok) {
		throw new Error(result.errors?.[0]?.message || result.message || "Login failed");
	}

	const { accessToken, ...profile } = result.data || {};
	if (typeof accessToken !== "string" || !accessToken) {
		throw new Error("Login successful, but no access token received.");
	}

	localStorage.setItem("accessToken", accessToken);
	localStorage.setItem("profile", JSON.stringify(profile));
	return profile;
}

export async function logoutUser() {
	try {
		localStorage.removeItem("accessToken");
		localStorage.removeItem("profile");
		console.log("User has been logged out.");
	} catch (error) {
		console.error("Logout failed:", error);
	}
}

export async function registerUser(credentials) {
	const response = await fetch(REGISTER, {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
		},
		body: JSON.stringify(credentials),
	});

	const result = await response.json();

	if (!response.ok) {
		throw new Error(result.message || "Registration failed");
	}

	return result.accessToken;
}

const logoutButton = document.querySelector(
	"#logout-button",
);

if (logoutButton) {
	logoutButton.addEventListener("click", logoutUser);
}

const registerButton = document.querySelector(
	"#register-button",
);

if (registerButton) {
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
}
