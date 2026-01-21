export const messages = [
  "You are absolutely crushing this.",
  "Cloud Shell approves of your progress.",
  "Bugs fear you.",
  "You debug like a champion.",
  "Your next API call will succeed on the first try.*",
  "*Results may vary."
];

export function getRandomMessage() {
  const i = Math.floor(Math.random() * messages.length);
  return messages[i];
}