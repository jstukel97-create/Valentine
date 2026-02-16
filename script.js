// Personalize these:
const GIRLFRIEND_NAME = "Josephine";   // change to her name/nickname
const FROM_NAME = "Jack";         // change to your name/nickname
const SUBTITLE = "I Love you so much, you deserve the world!";

const lines = [
    "Josephine, you are the light of my life and the reason for my happiness. I am so blessed to spend each and every day with you. I love you so much and can't wait to spend my life with you! No matter the day or the mood you are always a person I can depend on. You stand by my side even with all of the wierd things that I may do. It's wild to think that something this real and genuine could come to be so quickly, and I am so blessed to have you. I can't wait to spend all of our days together and to grow 'old and smelly' as you would say. I love how we get to act as children and laugh and joke, but know how to have a heart to heart conversation. I love how you get super hyper randomly and jump around like there is no tommorow. I love how you value your sports life and education, and I enjoy seeing you put so much time and effort into becoming the best person you could become. We are just getting started in our relationship and I know that there is more to come, but it feels like we have known each other forever. I still look back and think about all of the times we have just missed each other. Whether it was at sporting event or parties, and it hurts me to know that I could have met you sooner. It will always be my slight flex to say that you came up to me at a party for a picture, and the fact that you said 'I Love you' first. But as we go on, I cannot wait to uncover many more firsts with you. You make this relationship easy and I value you so so much. There is no way that I would ever feel this way about another person. You truly drive me further and further in Love with you every day. I truly cherish and Love you so much and am greatful to have you by my side.",
];

document.getElementById("name").textContent = GIRLFRIEND_NAME;
document.getElementById("from").textContent = FROM_NAME;
document.getElementById("subtitle").textContent = SUBTITLE;

const surprise = document.getElementById("surprise");
const line = document.getElementById("line");
const surpriseBtn = document.getElementById("surpriseBtn");
const noBtn = document.getElementById("noBtn");

surpriseBtn.addEventListener("click", () => {
  surprise.classList.remove("hidden");
  line.textContent = lines[Math.floor(Math.random() * lines.length)];
  confettiPop();
});

noBtn.addEventListener("mouseenter", () => {
  // playful: button runs away
  const x = Math.random() * 240 - 120;
  const y = Math.random() * 160 - 80;
  noBtn.style.transform = `translate(${x}px, ${y}px)`;
});

function confettiPop() {
  // lightweight "confetti": hearts burst
  for (let i = 0; i < 24; i++) {
    const s = document.createElement("span");
    s.textContent = ["💗","💖","💘","💝","💞","💕"][i % 6];
    s.style.position = "absolute";
    s.style.left = (50 + (Math.random() * 30 - 15)) + "%";
    s.style.top = (45 + (Math.random() * 20 - 10)) + "%";
    s.style.fontSize = (14 + Math.random() * 18) + "px";
    s.style.opacity = "0.95";
    s.style.pointerEvents = "none";
    s.style.transition = "transform 900ms ease, opacity 900ms ease";
    document.querySelector(".card").appendChild(s);

    requestAnimationFrame(() => {
      const dx = Math.random() * 320 - 160;
      const dy = Math.random() * -260 - 40;
      s.style.transform = `translate(${dx}px, ${dy}px) rotate(${Math.random()*180}deg)`;
      s.style.opacity = "0";
    });

    setTimeout(() => s.remove(), 950);
  }
}
