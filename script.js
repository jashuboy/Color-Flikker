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

// Button click event
button.addEventListener('click', () => {
	const color = getRandomColor();
	document.body.style.background = color.rgb;
	document.querySelector('.container').style.boxShadow = `0 0 40px ${color.hex}, 0 0 100px ${color.hex}55 inset`;
	colorName.innerText = `Current Color: ${color.rgb} | HEX: ${color.hex}`;
	colorName.style.color = color.hex;
	button.style.background = `linear-gradient(145deg, ${color.hex}, #000000)`;
	button.style.boxShadow = `0 4px 15px ${color.hex}44, 0 0 30px ${color.hex}88 inset`;
});




/*simple and basic version of color flikker!!!*/

// document.getElementById('button').addEventListener('click', () => {
// 	let r = Math.floor(Math.random() * 256)
// 	let g = Math.floor(Math.random() * 256)
// 	let b = Math.floor(Math.random() * 256)
// 	let randomColor = `RGB(${r},${g},${b})`
// 	document.body.style.backgroundColor = randomColor
// 	let currentColor = document.getElementById('color-name')
// 	currentColor.innerText = `Current Color : ${randomColor}`
// })

