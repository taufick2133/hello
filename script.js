const stage = document.getElementById('stage');
const openBtn = document.getElementById('openBtn');
const bgSong  = document.getElementById('bgSong');
const bgVideo = document.getElementById('bgVideo');

openBtn.addEventListener('click', async () => {
  // Switch screens
  stage.classList.add('revealed');

  // Fire confetti
  burstConfetti(200);

  // Start media (allowed because of user gesture)
  try { await bgSong.play(); } catch(e){ console.log("Audio blocked"); }
  try { bgVideo.muted = true; await bgVideo.play(); } catch(e){ console.log("Video blocked"); }

  // Start animations
  startTypewriter();
  startImageCarousel();
  startQuotes();
});

/* ------------------------------
   Typewriter for rotating words
--------------------------------*/
const words = ["Superstar","Sunshine","Legend","Rockstar"];
let twIndex = 0, charIndex = 0, typing = true;
const twEl = document.getElementById('tw-word');

function startTypewriter(){
  const speed = 100, back = 60, hold = 1000;
  function tick(){
    const word = words[twIndex];
    if(typing){
      if(charIndex < word.length){
        twEl.textContent += word.charAt(charIndex++);
      }else{ typing = false; setTimeout(tick, hold); return; }
    }else{
      if(charIndex > 0){
        twEl.textContent = word.substring(0, --charIndex);
      }else{
        typing = true;
        twIndex = (twIndex + 1) % words.length;
      }
    }
    setTimeout(tick, typing ? speed : back);
  }
  tick();
}

/* ------------------------------
   Auto image carousel
--------------------------------*/
const carousel = document.getElementById('carousel');
const slides = [...carousel.querySelectorAll('img')];
let slideIdx = 0;
function startImageCarousel(){
  setInterval(()=>{
    slides[slideIdx].classList.remove('active');
    slideIdx = (slideIdx + 1) % slides.length;
    slides[slideIdx].classList.add('active');
  }, 3000);
}

/* ------------------------------
   Quotes with typing + erasing
--------------------------------*/
const quoteEls = [...document.querySelectorAll('.quote')];
const quotes = quoteEls.map(q => q.textContent);
let qIdx = 0, qChar = 0, qTyping = true;
const quotesContainer = document.getElementById('quotes');

function startQuotes(){
  quoteEls.forEach(q => q.style.display = "none"); // hide static quotes

  const dynQuote = document.createElement("div");
  dynQuote.className = "quote active";
  quotesContainer.appendChild(dynQuote);

  const typeSpeed = 80, backSpeed = 40, holdTime = 1500;

  function tick(){
    const text = quotes[qIdx];
    if(qTyping){
      if(qChar < text.length){
        dynQuote.textContent += text.charAt(qChar++);
      }else{
        qTyping = false;
        setTimeout(tick, holdTime);
        return;
      }
    }else{
      if(qChar > 0){
        dynQuote.textContent = text.substring(0, --qChar);
      }else{
        qTyping = true;
        qIdx = (qIdx + 1) % quotes.length;
      }
    }
    setTimeout(tick, qTyping ? typeSpeed : backSpeed);
  }

  tick();
}

/* ------------------------------
   Confetti burst
--------------------------------*/
const confettiCanvas = document.getElementById('confetti');
const ctx = confettiCanvas.getContext('2d');
let confettiPieces = [];

function resizeCanvas(){
  confettiCanvas.width = innerWidth;
  confettiCanvas.height = innerHeight;
}
addEventListener('resize', resizeCanvas); resizeCanvas();

function Confetti(){
  this.x = Math.random() * confettiCanvas.width;
  this.y = -20;
  this.size = 6 + Math.random()*6;
  this.speed = 2 + Math.random()*3;
  this.rotate = Math.random()*360;
  this.color = hsl(${Math.random()*360}, 90%, 60%);
  this.tilt = Math.random()*2 - 1;
}
function burstConfetti(n=120){
  for(let i=0;i<n;i++) confettiPieces.push(new Confetti());
}
function drawConfetti(){
  ctx.clearRect(0,0,confettiCanvas.width, confettiCanvas.height);
  confettiPieces.forEach((p,i)=>{
    p.y += p.speed;
    p.x += p.tilt;
    p.rotate += p.speed*2;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rotate * Math.PI/180);
    ctx.fillStyle = p.color;
    ctx.fillRect(-p.size/2, -p.size/2, p.size, p.size);
    ctx.restore();
    if(p.y > confettiCanvas.height + 30) confettiPieces.splice(i,1);
  });
  requestAnimationFrame(drawConfetti);
}
drawConfetti();

/* ------------------------------
   Helper: toggle music with space
--------------------------------*/
addEventListener('keydown', (e)=>{
  if(e.code === 'Space'){
    if(bgSong.paused) bgSong.play(); else bgSong.pause();
  }
});
