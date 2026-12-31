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
	const { accessToken, ...profile } = result.data;

	console.log(result);

	if (!accessToken) {
		throw new Error("No access token found.");
	}

	if (!response.ok) {
		throw new Error(result.message || "Login failed");
	}

	if (accessToken) {
		localStorage.setItem("accessToken", accessToken);
		localStorage.setItem("profile", JSON.stringify(profile));
		return profile;
	} else {
		throw new Error(
			"Login successful, but no access token received.",
		);
	}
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

	return result.data;
}
