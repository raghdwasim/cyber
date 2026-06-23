// COUNTER ANIMATION
const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {
  const update = () => {
    const target = +counter.getAttribute("data-target");
    const current = +counter.innerText;

    const step = target / 100;

    if(current < target){
      counter.innerText = Math.ceil(current + step);
      setTimeout(update, 30);
    } else {
      counter.innerText = target;
    }
  };

  update();
});