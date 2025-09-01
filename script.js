// Counter animation
const counters = document.querySelectorAll('.num');

counters.forEach(counter => {
  let target = counter.getAttribute('data-count');
  let count = 0;
  let step = Math.ceil(parseInt(target) / 100);

  function updateCounter() {
    count += step;
    if(count > parseInt(target)) count = target;
    counter.innerText = count;
    if(count < target) setTimeout(updateCounter, 30);
  }
  updateCounter();
});