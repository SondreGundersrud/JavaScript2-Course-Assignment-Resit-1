const fallbackImage =
	"https://www.metacritic.com/a/img/resize/aebe138be6bb089ab320f74d9c47849fbbc9aba3/catalog/provider/6/12/6-1-1185115-52.jpg?auto=webp&fit=contain&height=480&quality=70";

export function setGameImage(image, url) {
	image.onerror = () => {
		image.onerror = null;
		image.src = fallbackImage;
	};

	image.src = url || fallbackImage;
}
