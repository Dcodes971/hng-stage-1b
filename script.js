

document.addEventListener('DOMContentLoaded', function () {

  // ===== TIME IN MILLISECONDS =====
  const timeDisplay = document.querySelector('[data-testid="test-user-time"]');

  function updateTime() {
    timeDisplay.textContent = Date.now();
  }

  // Run immediately then update every 1000ms
  updateTime();
  setInterval(updateTime, 1000);

});