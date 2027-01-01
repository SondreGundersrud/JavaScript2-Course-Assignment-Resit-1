export function requireLogin() {
	if (!localStorage.getItem("accessToken")) {
		window.location.replace("login.html");
		return false;
	}

	return true;
}
