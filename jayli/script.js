
const PASSWORD = "6826";
    let pin = "";
    let messageTyped = false;
    let musicStarted = false;
    let noteInterval = null;
    
    // Game state tracking variables
    let caughtCount = 0;
    let gameLoopActive = false;

const START_DATE = new Date("2026-06-06T19:02:00"); 

    const screens = {
      loading: document.getElementById("loadingScreen"),
      lock: document.getElementById("lockScreen"),
      envelope: document.getElementById("envelopeScreen"),
      board: document.getElementById("boardScreen"),
      final: document.getElementById("finalScreen")
    };

    const music = document.getElementById("bgMusic");
    const musicBtn = document.getElementById("musicBtn");
    const albumDisk = document.getElementById("albumDisk");
    const musicCard = document.getElementById("musicCard");

    const message = `My Loveyy
     
      I’m not always great at saying these things out loud, so I wanted to write them down for you. 

      I love how supportive you are to me. Alam mona yon HAHAHAHA unexpected love nangyare saten,
      akala ko talaga dikona ulet mararamdanam magmahal ulet at mahalin muli, pero pinaramdam mo saken yon, ilove you always mwaa mwaa 😘
Happy Monthsary! ♡`;

    const daisyConfessions = [
      "He loves your smile... 🌼",
      "He loves your kind heart... 🤍",
      "He loves how supportive you are... ✨",
      "He loves everything about you... 💛",
      "He loves you more every single day... 🥰"
    ];

    window.addEventListener("DOMContentLoaded", () => {
      updatePinDisplay();
      setTimeout(() => showLock(), 1800);
      initAmbientShower();
      setInterval(updateLoveTicker, 1000);
      initCatchingGameControls();
    });

    function updateLoveTicker() {
      const now = new Date();
      const diff = now - START_DATE;

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / 1000 / 60) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      const tickerElement = document.getElementById("loveTicker");
      if (tickerElement) {
        tickerElement.textContent = `${days}d ${hours}h ${minutes}m ${seconds}s`;
      }
    }

    // NEW: Full Catching Daisy Mini Game engine logic
    function initCatchingGameControls() {
      const arena = document.getElementById("gameArena");
      const basket = document.getElementById("gameBasket");

      function moveBasket(clientX) {
        const rect = arena.getBoundingClientRect();
        let relativeX = clientX - rect.left;
        // Keep basket bound within arena edges
        if (relativeX < 15) relativeX = 15;
        if (relativeX > rect.width - 15) relativeX = rect.width - 15;
        basket.style.left = relativeX + "px";
      }

      arena.addEventListener("mousemove", (e) => moveBasket(e.clientX));
      arena.addEventListener("touchmove", (e) => {
        if(e.touches.length > 0) moveBasket(e.touches[0].clientX);
      });
    }

    function startCatchingGameLoop() {
      if (gameLoopActive) return;
      gameLoopActive = true;
      
      const arena = document.getElementById("gameArena");
      const basket = document.getElementById("gameBasket");
      const statusText = document.getElementById("gameText");

      function spawnFlower() {
        if (!gameLoopActive) return;
        
        const flower = document.createElement("div");
        flower.className = "falling-daisy";
        flower.textContent = ["🌼", "🌸", "✨", "🤍"][Math.floor(Math.random() * 4)];
        
        const arenaWidth = arena.offsetWidth;
        flower.style.left = Math.random() * (arenaWidth - 25) + "px";
        arena.appendChild(flower);

        let topPos = -20;
        const fallSpeed = 2 + Math.random() * 2;

        const interval = setInterval(() => {
          topPos += fallSpeed;
          flower.style.top = topPos + "px";

          // Collision detection condition with basket item
          if (topPos > 80 && topPos < 96) {
            const bRect = basket.getBoundingClientRect();
            const fRect = flower.getBoundingClientRect();
            
            if (Math.abs((fRect.left + fRect.width/2) - (bRect.left + bRect.width/2)) < 26) {
              clearInterval(interval);
              flower.remove();
              caughtCount++;
              
              if (caughtCount <= 5) {
                statusText.textContent = `Catch 5 daisies to unlock the hint! (${caughtCount}/5)`;
              }
              
              if (caughtCount === 5) {
                statusText.textContent = "You did it! 🎉 Bonus Hint Unlocked: 6826";
                document.getElementById("lockHint").textContent = "Unlocked Code: 6826 ✨";
                gameLoopActive = false;
              }
              return;
            }
          }

          if (topPos > 115) {
            clearInterval(interval);
            flower.remove();
          }
        }, 20);

        setTimeout(spawnFlower, 1400);
      }

      spawnFlower();
    }

    function toggleCouponDrawer() {
      document.getElementById("couponDrawer").classList.toggle("open");
    }

    function claimCoupon(btn) {
      btn.textContent = "CLAIMED! 💖";
      btn.style.background = "#4a360d";
      btn.disabled = true;
      
      for(let i=0; i<8; i++) {
        spawnBurstHeart(window.innerWidth/2 + (Math.random()*60-30), window.innerHeight/2 + (Math.random()*60-30));
      }
    }

    function switchScreen(name) {
      Object.values(screens).forEach(screen => screen.classList.remove("active"));
      screens[name].classList.add("active");
      
      if (name === "board") {
        document.querySelectorAll('.polaroid-container').forEach(p => p.classList.add('dropped'));
        setTimeout(initAllScratchCards, 200);
      }
    }

    function showLock() { 
      startMusicSoftly(); 
      switchScreen("lock");
      startCatchingGameLoop();
    }
    
    function addNumber(number) {
      startMusicSoftly();
      if (pin.length < 4) { pin += number; updatePinDisplay(); }
    }
    function updatePinDisplay() {
      ["pin1", "pin2", "pin3", "pin4"].forEach((id, index) => {
        document.getElementById(id).textContent = pin[index] || "0";
      });
    }
    function clearPin() { pin = ""; updatePinDisplay(); }
    function backspace() { pin = pin.slice(0, -1); updatePinDisplay(); }

    function checkPassword() {
      startMusicSoftly();
      const lockCard = document.getElementById("lockCard");
      if (pin === PASSWORD) {
        gameLoopActive = false;
        playRoseTransition(() => switchScreen("envelope"));
      } else {
        lockCard.classList.remove("shake");
        void lockCard.offsetWidth;
        lockCard.classList.add("shake");
        clearPin();
      }
    }

    function playRoseTransition(callback) {
      const wrap = document.getElementById("roseTransition");
      wrap.innerHTML = ""; wrap.classList.add("show");
      const petals = ["🌼", "✨", "🤍", "💛", "🌸"];
      for (let i = 0; i < 36; i++) {
        const petal = document.createElement("span");
        petal.className = "rose-piece";
        petal.textContent = petals[Math.floor(Math.random() * petals.length)];
        petal.style.left = Math.random() * 100 + "vw";
        petal.style.bottom = (-20 + Math.random() * 80) + "px";
        petal.style.animationDelay = Math.random() * 0.35 + "s";
        petal.style.fontSize = (24 + Math.random() * 26) + "px";
        wrap.appendChild(petal);
      }
      setTimeout(() => callback(), 650);
      setTimeout(() => { wrap.classList.remove("show"); wrap.innerHTML = ""; }, 1300);
    }

    function openBoard() { startMusicSoftly(); playRoseTransition(() => switchScreen("board")); }

    function initAmbientShower() {
      const shower = document.getElementById("heartShower");
      const items = ["🌼", "🤍", "✨", "💛", "🌼"];
      for (let i = 0; i < 16; i++) {
        const span = document.createElement("span");
        span.className = "shower-heart";
        span.textContent = items[Math.floor(Math.random() * items.length)];
        span.style.left = Math.random() * 100 + "%";
        span.style.animationDuration = (4.5 + Math.random() * 4.5) + "s";
        span.style.animationDelay = (Math.random() * 5) + "s";
        span.style.setProperty("--drift-x", (Math.random() * 60 - 30) + "px");
        shower.appendChild(span);
      }
    }

    function toggleFlipPolaroid(id) {
      const container = document.getElementById(`pContainer${id}`);
      if (container) container.classList.toggle("flipped");
    }

    function initAllScratchCards() {
      const canvases = document.querySelectorAll('.scratch-canvas');
      canvases.forEach(canvas => {
        if (canvas.dataset.initialized) return;
        canvas.dataset.initialized = "true";

        const canvasId = canvas.getAttribute('data-id');
        const container = canvas.parentElement;
        const width = container.offsetWidth || 180;
        const height = container.offsetHeight || 180;
        canvas.width = width; canvas.height = height;
        const ctx = canvas.getContext('2d');
        
        const gradient = ctx.createLinearGradient(0, 0, width, height);
        gradient.addColorStop(0, '#d1be90'); gradient.addColorStop(0.5, '#ebdcb4'); gradient.addColorStop(1, '#b09e71');
        ctx.fillStyle = gradient; ctx.fillRect(0, 0, width, height);
        
        ctx.fillStyle = '#4f4121'; ctx.font = 'bold 14px Georgia, serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(canvas.getAttribute('data-text') || "Scratch Me 🌼", width / 2, height / 2);
        
        let isDrawing = false; let scratchCount = 0;
        
        function getMousePos(e) {
          const rect = canvas.getBoundingClientRect();
          const clientX = e.touches ? e.touches[0].clientX : e.clientX;
          const clientY = e.touches ? e.touches[0].clientY : e.clientY;
          return { x: clientX - rect.left, y: clientY - rect.top, globalX: clientX, globalY: clientY };
        }
        
        function scratch(e) {
          if (!isDrawing) return; e.preventDefault();
          const pos = getMousePos(e);
          ctx.globalCompositeOperation = 'destination-out'; ctx.lineWidth = 38; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
          ctx.lineTo(pos.x, pos.y); ctx.stroke(); ctx.beginPath(); ctx.moveTo(pos.x, pos.y);
          
          scratchCount++;
          if (scratchCount % 2 === 0) { spawnBurstHeart(pos.globalX, pos.globalY); }
          if (scratchCount > 38) {
            canvas.classList.add('fade-out');
            const flipBtn = document.getElementById(`flipBtn${canvasId}`);
            if (flipBtn) flipBtn.classList.add('visible');
          }
        }
        
        function startScratching(e) { isDrawing = true; ctx.beginPath(); const pos = getMousePos(e); ctx.moveTo(pos.x, pos.y); scratch(e); }
        function stopScratching() { isDrawing = false; }
        
        canvas.addEventListener('touchstart', startScratching); canvas.addEventListener('touchmove', scratch); canvas.addEventListener('touchend', stopScratching);
        canvas.addEventListener('mousedown', startScratching); canvas.addEventListener('mousemove', scratch); canvas.addEventListener('mouseup', stopScratching); canvas.addEventListener('mouseleave', stopScratching);
      });
    }

    function spawnBurstHeart(x, y) {
      const symbols = ["🌼", "✨", "💛", "🤍", "✨"];
      const p = document.createElement("div");
      p.className = "scratch-heart-pop"; p.textContent = symbols[Math.floor(Math.random() * symbols.length)];
      p.style.left = x + "px"; p.style.top = y + "px";
      p.style.setProperty("--mx", (Math.random() * 80 - 40) + "px"); p.style.setProperty("--my", (Math.random() * 80 - 40) + "px"); p.style.setProperty("--mr", (Math.random() * 180 - 90) + "deg");
      document.body.appendChild(p); setTimeout(() => p.remove(), 750);
    }

    function typeMessage() {
      if (messageTyped) return;
      messageTyped = true;
      const box = document.getElementById("typedMessage");
      box.textContent = ""; let i = 0;
      const typer = setInterval(() => {
        box.textContent += message.charAt(i); i++;
        if (i >= message.length) clearInterval(typer);
      }, 28);
    }

    function showFinal() { switchScreen("final"); }
    function showBoardAgain() { switchScreen("board"); }

    function toggleMusic() {
      if (music.paused) {
        music.play().then(() => {
          musicStarted = true; musicBtn.textContent = "Pause"; albumDisk.classList.add("playing"); musicCard.classList.add("pulse-active"); startNoteSpawning();
        }).catch(() => { alert("Make sure music.mp3 is right next to your HTML file!"); });
      } else {
        music.pause(); musicBtn.textContent = "Play"; albumDisk.classList.remove("playing"); musicCard.classList.remove("pulse-active"); clearInterval(noteInterval);
      }
    }

    function startMusicSoftly() {
      if (!musicStarted) {
        music.volume = 0.55;
        music.play().then(() => { musicStarted = true; musicBtn.textContent = "Pause"; albumDisk.classList.add("playing"); musicCard.classList.add("pulse-active"); startNoteSpawning(); }).catch(() => {});
      }
    }

    function startNoteSpawning() {
      clearInterval(noteInterval);
      const card = document.getElementById("musicCard");
      noteInterval = setInterval(() => {
        if (music.paused) return;
        const note = document.createElement("div");
        note.className = "note-fly";
        note.textContent = ["🌼", "🎵", "✨", "💛"][Math.floor(Math.random() * 4)];
        note.style.left = (20 + Math.random() * 30) + "px"; note.style.top = "20px";
        note.style.setProperty("--nx", (Math.random() * 40 - 20) + "px");
        card.appendChild(note); setTimeout(() => note.remove(), 1900);
      }, 450);
    }

