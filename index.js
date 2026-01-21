import { getRandomEmoji } from "./utils/emojis.js";
import { getRandomMessage } from "./utils/messages.js";

console.log("Welcome to your first multi-file Node.js project! 🎉");
console.log("-----------------------------------------------");

const emoji = getRandomEmoji();
const message = getRandomMessage();

console.log(`${emoji}  ${message}`);