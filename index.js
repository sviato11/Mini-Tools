const clickBtn = document.querySelector('.click');
const resetBtn = document.querySelector('.reset');
const countDisplay = document.querySelector('#count');
let clicks = Number(localStorage.getItem('clicks')) || 0;

countDisplay.textContent = clicks;

clickBtn.addEventListener('click', () => {
  clicks++;
  countDisplay.textContent = clicks;

  localStorage.setItem('clicks', clicks);
  return;
})

resetBtn.addEventListener('click', () => {
  clicks = 0;
  localStorage.setItem('clicks', clicks);
  countDisplay.textContent = clicks;
})

