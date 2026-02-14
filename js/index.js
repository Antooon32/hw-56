const friends = ['Mango', 'Poly', 'Kiwi', 'Ajax'];
let string = friends.join(' ');
console.log(string);

const cards = [
    "Card-1",
    "Card-2",
    "Card-3",
    "Card-4",
    "Card-5",
];

let cardRemove = cards.indexOf("Card-3");
cards.splice(cardRemove, 1);
let cardInsert = "Card-6";
cards.splice(cards.length, 0, cardInsert);
let cardUpdate = "Card-44";
cards.splice(cards.indexOf("Card-4"), 1, cardUpdate);
console.log(cards);