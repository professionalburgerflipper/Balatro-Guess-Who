document.addEventListener('DOMContentLoaded', (event) => {
	const jokerContainer = document.querySelector("#jokerContainer");

	// Event delegation for dynamically created jokers
	jokerContainer.addEventListener('click', (event) => {
		const jokerDiv = event.target.closest('.joker');
		if (!jokerDiv) return;

		const isSelected = jokerDiv.classList.contains("selected");
		
		jokerDiv.classList.remove("unselected", "selected");
		
		void jokerDiv.offsetWidth;
		jokerDiv.classList.add(isSelected ? "unselected" : "selected");
	});

	jokerContainer.addEventListener('mousemove', (e) => {
		const jokerDiv = e.target.closest('.joker');
		if (!jokerDiv) return;

		let rect = jokerDiv.getBoundingClientRect();
		let x = e.clientX - rect.left;
		let y = e.clientY - rect.top;
		
		let centerX = rect.width / 2;
		let centerY = rect.height / 2;
		
		let rotateX = -(y - centerY) / 8;
		let rotateY = (x - centerX) / 8;
		
		jokerDiv.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
	});

	jokerContainer.addEventListener('mouseout', (e) => {
		const jokerDiv = e.target.closest('.joker');
		if (jokerDiv && !jokerDiv.contains(e.relatedTarget)) {
			jokerDiv.style.transform = `rotateX(0deg) rotateY(0deg)`;
		}
	});

	populateJokers();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Control') {
	for (joker of document.querySelector("#jokerContainer").children) {
		if (joker.classList.contains("unselected")) {
			joker.classList.add("peered");
		}
	}
  }
});

document.addEventListener('keyup', (event) => {
  if (event.key === 'Control') {
	for (joker of document.querySelector("#jokerContainer").children) {
		if (joker.classList.contains("peered")) {
			joker.classList.remove("peered");
		}
	}
  }
});

function populateJokers() {
	let allJokers = ['8 Ball', 'Abstract Joker', 'Acrobat', 'Ancient Joker', 'Arrowhead', 'Astronomer', 'Banner',
		'Baron', 'Baseball Card', 'Blackboard', 'Bloodstone', 'Blue Joker', 'Blueprint', 'Bootstraps',
		'Brainstorm', 'Bull', 'Burglar', 'Burnt Joker', 'Business Card', 'Campfire', 'Canio', 'Card Sharp',
		'Cartomancer', 'Castle', 'Cavendish', 'Ceremonial Dagger', 'Certificate', 'Chaos the Clown', 'Chicot',
		'Clever Joker', 'Cloud 9', 'Constellation', 'Crafty Joker', 'Crazy Joker', 'Credit Card',
		'Delayed Gratification', 'Devious Joker', 'Diet Cola', 'DNA', "Drivers License", 'Droll Joker',
		'Drunkard', 'Dusk', 'Egg', 'Erosion', 'Even Steven', 'Faceless Joker', 'Fibonacci', 'Flash Card',
		'Flower Pot', 'Fortune Teller', 'Four Fingers', 'Gift Card', 'Glass Joker', 'Gluttonous Joker',
		'Golden Joker', 'Golden Ticket', 'Greedy Joker', 'Green Joker', 'Gros Michel', 'Hack', 'Half Joker',
		'Hallucination', 'Hanging Chad', 'Hiker', 'Hit the Road', 'Hologram', 'Ice Cream',
		'Invisible Joker', 'Joker Stencil', 'Joker', 'Jolly Joker', 'Juggler', 'Loyalty Card',
		'Luchador', 'Lucky Cat', 'Lusty Joker', 'Mad Joker', 'Madness', 'Mail-In Rebate', 'Marble Joker',
		'Matador', 'Merry Andy', 'Midas Mask', 'Mime', 'Misprint', 'Mr Bones', 'Mystic Summit', 'Obelisk',
		'Odd Todd', 'Onyx Agate', 'Oops All 6s', 'Pareidolia', 'Perkeo', 'Photograph', 'Popcorn', 'Raised Fist',
		'Ramen', 'Red Card', 'Reserved Parking', 'Ride the Bus', 'Riff-Raff', 'Rocket', 'Rough Gem', 'Runner',
		'Satellite', 'Scary Face', 'Scholar', 'Seeing Double', 'Seltzer', 'Shoot the Moon', 'Shortcut', 'Showman',
		'Sixth Sense', 'Sly Joker', 'Smeared Joker', 'Smiley Face', 'Sock and Buskin', 'Space Joker',
		'Spare Trousers', 'Splash', 'Square Joker', 'Steel Joker', 'Stone Joker', 'Stuntman', 'Supernova',
		'Superposition', 'Swashbuckler', 'Seance', 'The Duo', 'The Family', 'The Idol', 'The Order',
		'The Tribe', 'The Trio', 'Throwback', 'To Do List', 'To the Moon', 'Trading Card', 'Triboulet',
		'Troubadour', 'Turtle Bean', 'Vagabond', 'Vampire', 'Walkie Talkie', 'Wee Joker',
		'Wily Joker', 'Wrathful Joker', 'Yorick', 'Zany Joker']


	let containsYellow = ["Abstract Joker", "Acrobat", "Ancient Joker", "Banner", "Baron", "Baseball Card", "Bootstraps", "Bull", "Burnt Joker", "Campfire", "Cavendish", "Certificate", "Chaos the Clown", "Crazy Joker", "Credit Card", "Delayed Gratification", "Devious Joker", "Diet Cola", "DNA", "Driver's License", "Drunkard", "Dusk", "Egg", "Faceless Joker", "Flash Card", "Flower Pot", "Fortune Teller", "Gift Card", "Glass Joker", "Golden Joker", "Golden Ticket", "Gros Michel", "Hack", "Half Joker", "Hallucination", "Hiker", "Hit the Road", "Hologram", "Ice Cream", "Joker", "Juggler", "Luchador", "Lucky Cat", "Madness", "Mail-In Rebate", "Matador", "Merry Andy", "Midas Mask", "Misprint", "Perkeo", "Photograph", "Popcorn", "Raised Fist", "Ramen", "Ride the Bus", "Riff-Raff", "Rocket", "Rough Gem", "Runner", "Satellite", "Scholar", "Seltzer", "Shoot the Moon", "Shortcut", "Showman", "Smeared Joker", "Smiley Face", "Space Joker", "Spare Trousers", "Square Joker", "Stone Joker", "Stuntman", "Supernova", "Swashbuckler", "The Family", "The Idol", "The Order", "The Trio", "Throwback", "To Do List", "Trading Card", "Triboulet", "Troubadour", "Vagabond", "Vampire", "Wee Joker", "Yorick"];
	let containsBlue = ["Abstract Joker", "Acrobat", "Astronomer", "Baron", "Baseball Card", "Blue Joker", "Blueprint", "Brainstorm", "Card Sharp", "Castle", "Chaos the Clown", "Clever Joker", "Cloud 9", "Constellation", "Crafty Joker", "Crazy Joker", "Delayed Gratification", "Devious Joker", "DNA", "Erosion", "Faceless Joker", "Fibonacci", "Flower Pot", "Glass Joker", "Hack", "Half Joker", "Hallucination", "Hiker", "Hologram", "Ice Cream", "Joker", "Jolly Joker", "Juggler", "Luchador", "Lucky Cat", "Madness", "Mail-In Rebate", "Merry Andy", "Misprint", "Obelisk", "Odd Todd", "Onyx Agate", "Joker", "Ramen", "Ride the Bus", "Riff-Raff", "Rocket", "Rough Gem", "Runner", "Satellite", "Seeing Double", "Seltzer", "Shoot the Moon", "Shortcut", "Showman", "Sly Joker", "Smeared Joker", "Spare Trousers", "Splash", "Square Joker", "Stone Joker", "Stuntman", "Supernova", "Superposition", "Seance", "The Duo", "The Idol", "The Order", "Throwback", "To Do List", "Trading Card", "Triboulet", "Vagabond", "Walkie Talkie", "Wee Joker", "Wily Joker"];
	let containsGreen = ["Ancient Joker", "Arrowhead", "Baseball Card", "Blackboard", "Bloodstone", "Blue Joker", "Cavendish", "Ceremonial Dagger", "Chaos the Clown", "DNA", "Drunkard", "Erosion", "Flash Card", "Flower Pot", "Gluttonous Joker", "Hiker", "Hit the Road", "Loyalty Card", "Oops! All 6s", "Pareidolia", "Perkeo", "Ramen", "Shortcut", "The Trio", "Throwback", "To the Moon", "Troubadour", "Turtle Bean", "Wily Joker", "Zany Joker"];
	let containsRed = ["Abstract Joker", "Acrobat", "Banner", "Baron", "Baseball Card", "Bloodstone", "Bootstraps", "Brainstorm", "Burnt Joker", "Chicot", "Clever Joker", "Crafty Joker", "Crazy Joker", "Credit Card", "Delayed Gratification", "Devious Joker", "DNA", "Driver's License", "Droll Joker", "Drunkard", "Even Steven", "Faceless Joker", "Fibonacci", "Flash Card", "Fortune Teller", "Gift Card", "Glass Joker", "Hack", "Half Joker", "Hallucination", "Hiker", "Hologram", "Ice Cream", "Joker", "Jolly Joker", "Juggler", "Loyalty Card", "Luchador", "Lucky Cat", "Lusty Joker", "Mad Joker", "Madness", "Mail-In Rebate", "Matador", "Merry Andy", "Midas Mask", "Mine", "Misprint", "Perkeo", "Photograph", "Popcorn", "Raised Fist", "Red Card", "Reserved Parking", "Rocket", "Runner", "Scary Face", "Scholar", "Shoot the Moon", "Showman", "Smeared Joker", "Spare Trousers", "Square Joker", "Stone Joker", "Stuntman", "Superposition", "Swashbuckler", "The Family", "The Idol", "The Order", "The Tribe", "Trading Card", "Triboulet", "Troubadour", "Vagabond", "Vampire", "Wee Joker", "Yorick", "Zany Joker"];
	let isJester = ["Astronomer", "Baron", "Blackboard", "Blue Joker", "Blueprint", "Brainstorm", "Burgular", "Burnt Joker", "Canio", "Card Sharp", "Cartomancer", "Chaos the Clown", "Chicot", "Clever Joker", "Constellation", "Crafty Joker", "Crazy Joker", "Devious Joker", "Droll Joker", "Even Steven", "Faceless Joker", "Fortune Teller", "Glass Joker", "Gluttonous Joker", "Golden Joker", "Greedy Joker", "Green Joker", "Half Joker", "Hiker", "Hologram", "Joker Stencil", "Joker", "Jolly Joker","Luchador", "Lusty Joker", "Mad Joker", "Madness", "Marble Joker", "Matador", "Merry Andy", "Misprint", "Mr. Bones", "Odd Todd", "Perkeo", "Runner", "Scholar", "Showman", "Sixth Sense", "Sly Joker", "Smeared Joker", "Space Joker", "Square Joker", "Steel Joker", "Stone Joker", "Stuntman", "Swashbuckler", "Throwback", "Triboulet", "Vagabond", "Vampire", "Wee Joker", "Wily Joker", "Wrathful Joker", "Yorick", "Zany Joker"];
	let shapeAltered = ["Baseball Card", "Brainstorm", "Burnt Joker", "Business Card", "Golden Ticket", "Half Joker", "Hallucination", "Hanging Chad", "Joker Stencil", "Loyalty Card", "Mail-In Rebate", "Misprint", "Photograph", "Riff-Raff", "Stone Joker","Square Joker", "To Do List", "Trading Card", "Vagabond", "Wee Joker"];

	for (joker of allJokers) {
		jokerImg = document.createElement('img');

		jokerImg.src = `images/${joker}.png`;
		jokerImg.draggable = false;
		console.log(`images/${joker}.png`);

		backImg = document.createElement('img');

		backImg.src = "images/JokerBack.png";

		jokerOverlay = document.createElement('div');

		jokerOverlay.id = "jokerOverlay";

		jokerOverlay.appendChild(backImg);
		jokerOverlay.appendChild(jokerImg);

		jokerText = document.createElement('div');
		jokerText.id = "jokerText";
		jokerText.innerHTML = `${joker}`;

		jokerDiv = document.createElement('div');
		jokerDiv.className = "joker selected";

		jokerDiv.appendChild(jokerOverlay);
		jokerDiv.appendChild(jokerText);

		document.querySelector("#jokerContainer").appendChild(jokerDiv);

	}
}