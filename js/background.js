const bgs = ["./teto.png"];
const randomBg = bgs[Math.floor(Math.random() * bgs.length)];
document.documentElement.style.setProperty("--bg-img", `url("${randomBg}")`);
