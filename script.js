function Slider(containerSelector, interval) {
    var container = document.querySelector(containerSelector);
    var slides = container.querySelectorAll('.slide');
    var slidesWrapper = container.querySelector('.slides');
    var prevBtn = container.querySelector('#prev');
    var nextBtn = container.querySelector('#next');
    var pauseBtn = container.querySelector('#pause');
    var indicatorsContainer = container.querySelector('.indicators');
  
    var current = 0;
    var autoPlay = true;
    var timer;
  
    function goToSlide(index) {
      current = (index + slides.length) % slides.length;
      slidesWrapper.style.transform = 'translateX(' + (-current * 100) + '%)';
      updateIndicators();
    }
  
    function nextSlide() { goToSlide(current + 1); }
    function prevSlide() { goToSlide(current - 1); }
  
    function startAuto() { timer = setInterval(nextSlide, interval); }
    function stopAuto() { clearInterval(timer); }
  
    function toggleAuto() {
      autoPlay = !autoPlay;
      if (autoPlay) {
        pauseBtn.textContent = '⏸';
        startAuto();
      } else {
        pauseBtn.textContent = '▶';
        stopAuto();
      }
    }
  
    function createIndicators() {
      slides.forEach(function (_, i) {
        var dot = document.createElement('span');
        if (i === 0) dot.classList.add('active');
        dot.addEventListener('click', function () { goToSlide(i); });
        indicatorsContainer.appendChild(dot);
      });
    }
  
    function updateIndicators() {
      var dots = indicatorsContainer.querySelectorAll('span');
      dots.forEach(function (dot, i) {
        dot.classList.toggle('active', i === current);
      });
    }
  
    function keyControls(e) {
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    }
  
    function swipeControls() {
      var startX = 0;
      container.addEventListener('mousedown', function (e) { startX = e.clientX; });
      container.addEventListener('mouseup', function (e) {
        if (e.clientX - startX > 50) prevSlide();
        if (e.clientX - startX < -50) nextSlide();
      });
      container.addEventListener('touchstart', function (e) { startX = e.touches[0].clientX; });
      container.addEventListener('touchend', function (e) {
        var endX = e.changedTouches[0].clientX;
        if (endX - startX > 50) prevSlide();
        if (endX - startX < -50) nextSlide();
      });
    }
  
    prevBtn.addEventListener('click', prevSlide);
    nextBtn.addEventListener('click', nextSlide);
    pauseBtn.addEventListener('click', toggleAuto);
    document.addEventListener('keydown', keyControls);
  
    createIndicators();
    swipeControls();
    goToSlide(0);
    startAuto();
  }
  
  Slider('.slider', 4000);
  