
// Simple interactions: play bells, toggle ambient choir, mailto prayer form, pastor walk animation on canvas
const bellsBtn = document.getElementById('bellsBtn');
const choirBtn = document.getElementById('choirBtn');
const audioBells = new Audio('assets/bell.wav');
audioBells.preload = 'auto';
const choir = new Audio('assets/choir_loop.wav');
choir.loop = true;
let choirOn = false;

bellsBtn.addEventListener('click', ()=>{ audioBells.currentTime=0; audioBells.play(); });

choirBtn.addEventListener('click', ()=>{ choirOn = !choirOn; if(choirOn){ choir.play(); choirBtn.textContent='Stop Ambient Choir'; } else { choir.pause(); choirBtn.textContent='Toggle Ambient Choir'; } });

// simple mailto form submit
document.getElementById('prayerForm').addEventListener('submit', function(e){
  e.preventDefault();
  const name = document.getElementById('name').value || 'Anonymous';
  const email = document.getElementById('email').value || '';
  const request = document.getElementById('request').value || '';
  const subject = encodeURIComponent('Prayer Request from ' + name);
  const body = encodeURIComponent('Name: '+name+'\nEmail: '+email+'\n\nPrayer Request:\n'+request);
  window.location.href = 'mailto:sanctifiedchurch7@gmail.com?subject='+subject+'&body='+body;
});

// small pastor walking loop on canvas
const canvas = document.getElementById('pastorCanvas');
const ctx = canvas.getContext('2d');
canvas.width = canvas.clientWidth;
canvas.height = canvas.clientHeight;
let x = 10;
let dir = 1;
function drawPastor(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  // simple stylized pastor (circle head + robe)
  ctx.save();
  ctx.translate(x, canvas.height/2 + 10);
  // body
  ctx.fillStyle = 'rgba(200,162,74,0.95)';
  ctx.beginPath();
  ctx.ellipse(0,20,20,28,0,0,Math.PI*2);
  ctx.fill();
  // head
  ctx.fillStyle = '#f6e0c4';
  ctx.beginPath();
  ctx.arc(0,-6,10,0,Math.PI*2);
  ctx.fill();
  // cross
  ctx.fillStyle = '#222';
  ctx.fillRect(-3, -2, 6, 20);
  ctx.fillRect(-8, 6, 16, 4);
  ctx.restore();
  x += dir*1.2;
  if(x > canvas.width-30 || x < 20) dir *= -1;
  requestAnimationFrame(drawPastor);
}
drawPastor();
