const clickBtn = document.querySelector('.click');
const resetBtn = document.querySelector('.reset');
const countDisplay = document.querySelector('#count');
let clicks = Number(localStorage.getItem('clicks')) || 0;


const renderCounter = value => {
  countDisplay.textContent = value;
}

const saveClicks = value => {
  localStorage.setItem('clicks', value);
}

renderCounter(clicks);

clickBtn.addEventListener('click', () => {
  clicks++;
  renderCounter(clicks);
  saveClicks(clicks);
})

resetBtn.addEventListener('click', () => {
  clicks = 0;
  renderCounter(clicks);
  saveClicks(clicks);
})