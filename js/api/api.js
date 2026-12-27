/**
 * The base URL for the API endpoints used in the project.
 * @type {string}
 */
export const BASE_URL = "https://v2.api.noroff.dev";
export const LOGIN = `${BASE_URL}/auth/login`;
export const REGISTER = `${BASE_URL}/auth/register`;
export const ALL_GAMES = `${BASE_URL}/old-games`;
export const SINGLE_GAME = `${BASE_URL}/old-games/<id>`;
export const RANDOM_GAME = `${BASE_URL}/old-games/random`;

// export class ApiError extends Error {
// 	constructor(message, status) {
// 		super(message);
// 		this.name = "ApiError";
// 		this.status = status;
// 	}
// }
