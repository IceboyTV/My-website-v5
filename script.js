const userId = "1425688943583821906";
const sitePassword = "zawster9000"; // change
const adminPassword = "zawster9000"; // change

//////////////////////////////////////////////////////
// LOCK SYSTEM
//////////////////////////////////////////////////////

function unlockSite() {
  const input = document.getElementById("sitePass").value;
  if (input === sitePassword) {
    document.getElementById("lockScreen").style.display = "none";
    startTerminal();
  }
}

//////////////////////////////////////////////////////
// TERMINAL INTRO
//////////////////////////////////////////////////////

const terminalText = [
  "Initializing secure system...",
  "Bypassing firewall...",
  "Access granted.",
  "Loading profile..."
];

function startTerminal() {
  const term = document.getElementById("terminal");
  let i = 0;

  function typeLine() {
    if (i < terminalText.length) {
      term.innerHTML += terminalText[i] + "<br>";
      i++;
      setTimeout(typeLine, 700);
    } else {
      setTimeout(() => {
        term.style.display = "none";
        document.getElementById("mainCard").classList.remove("hidden");
      }, 800);
    }
  }

  typeLine();
}

//////////////////////////////////////////////////////
// DISCORD
//////////////////////////////////////////////////////

async function getDiscord() {
  const res = await fetch(`https://api.lanyard.rest/v1/users/${userId}`);
  const data = await res.json();
  const d = data.data;

  document.getElementById("username").textContent = d.discord_user.username;
  document.getElementById("avatar").src =
    `https://cdn.discordapp.com/avatars/${d.discord_user.id}/${d.discord_user.avatar}.png`;

  const dot = document.getElementById("dot");
  dot.style.background =
    d.discord_status === "online" ? "limegreen" :
    d.discord_status === "idle" ? "orange" :
    d.discord_status === "dnd" ? "red" : "gray";

  document.getElementById("statusText").textContent = d.discord_status;

  const spotify = d.spotify;
  if (spotify) {
    document.getElementById("spotify").innerHTML =
      `🎵 ${spotify.song} - ${spotify.artist}`;
  }
}

setInterval(getDiscord, 10000);
getDiscord();

//////////////////////////////////////////////////////
// SECRET ADMIN (type in console: unlockAdmin())
//////////////////////////////////////////////////////

function unlockAdmin() {
  const pass = prompt("Admin key:");
  if (pass === adminPassword) {
    document.body.style.setProperty('--accent', '#ff004c');
    alert("Admin Mode Enabled");
  }
}

//////////////////////////////////////////////////////
// PARTICLES
//////////////////////////////////////////////////////

const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = Array.from({length: 60}, () => ({
  x: Math.random() * canvas.width,
  y: Math.random() * canvas.height,
  dx: (Math.random() - 0.5),
  dy: (Math.random() - 0.5)
}));

function animate() {
  ctx.clearRect(0,0,canvas.width,canvas.height);
  ctx.fillStyle = "#00ff9f";
  particles.forEach(p => {
    p.x += p.dx;
    p.y += p.dy;
    ctx.fillRect(p.x,p.y,2,2);
  });
  requestAnimationFrame(animate);
}
animate();