const button = document.getElementById('button');
const colorName = document.getElementById('color-name');
let lastColor = '';

function getRandomColor() {
	let r, g, b, rgb;
	do {
		r = Math.floor(Math.random() * 256);
		g = Math.floor(Math.random() * 256);
		b = Math.floor(Math.random() * 256);
		rgb = `rgb(${r},${g},${b})`;
	} while (rgb === lastColor); // avoid same consecutive color
	lastColor = rgb;
	return { rgb, hex: rgbToHex(r, g, b) };
}

function rgbToHex(r, g, b) {
	return "#" + [r, g, b].map(x => x.toString(16).padStart(2, '0')).join('');
}

button.addEventListener('click', () => {
	const color = getRandomColor();
	document.body.style.background = color.rgb;
	colorName.innerText = `Current Color: ${color.rgb} | HEX: ${color.hex}`;
});
