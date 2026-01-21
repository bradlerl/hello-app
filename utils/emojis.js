export const emojis = ["😀", "😎", "🤖", "🔥", "🚀", "☁️", "✨", "🧠"];

export function getRandomEmoji() {
  const i = Math.floor(Math.random() * emojis.length);
  return emojis[i];
}