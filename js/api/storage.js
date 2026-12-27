// Token, user info, API key, logout()
import { LOGIN } from "./api.js";
const { accessToken, ...profile } = result.data;

export async function loginUser(credentials) {
	const response = await fetch(LOGIN, {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
		},
		body: JSON.stringify(credentials),
	});

	const result = await response.json();

	console.log(result);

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

	if (!accessToken) {
		throw new Error("No access token found.");
	}
}

export function logoutUser() {
	try {
		localStorage.removeItem("accessToken");
		localStorage.removeItem("profile");
		console.log("User has been logged out.");
	} catch (error) {
		throw error;
	}
}
