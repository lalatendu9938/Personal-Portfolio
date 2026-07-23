document.addEventListener("DOMContentLoaded", () => {
  const audio = document.getElementById('intro-audio');
  const intro = document.getElementById('intro');
  const netflixAnim = document.getElementById('netflix-animation');
  const mainPortfolio = document.getElementById('main-portfolio');

  setTimeout(() => {
    // Play audio (Assuming Chrome Site Settings are set to 'Always allow')
    if(audio) {
      audio.play().catch(e => console.log("Audio block error:", e));
    }
    
    setTimeout(() => {
      // 1. Fade out LNS text and show Netflix N
      if(intro) intro.classList.add('fade-out');
      if(netflixAnim) netflixAnim.classList.remove('hidden');
      
      setTimeout(() => {
        // 2. Remove LNS completely from the background
        if(intro) intro.classList.add('hidden');
        
        // 3. WAIT FOR N ANIMATION TO FINISH, THEN SHOW PORTFOLIO
        setTimeout(() => {
          if(netflixAnim) netflixAnim.classList.add('hidden'); 
          
          if(mainPortfolio) {
            mainPortfolio.classList.remove('hidden'); 
            
            // Unlock the body background and scrolling
            document.body.classList.remove('intro-active');
            
            // Slight delay to trigger the CSS fade-in effect perfectly
            setTimeout(() => {
              mainPortfolio.classList.add('portfolio-visible');
            }, 50);
          }
        }, 4000); // 4000ms = 4 seconds (Adjust if you want the N to stay longer)
        
      }, 600);
    }, 500);
  }, 100); 
});