const clickBtn = document.querySelector('.click');
const countDisplay = document.querySelector('#count');
let clicks = 0;


clickBtn.addEventListener('click', () => {
  clicks++;
  countDisplay.textContent = clicks;
  return;
})

