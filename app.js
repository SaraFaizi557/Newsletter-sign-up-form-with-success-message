let btn = document.querySelector('#btn');
let btn_2 = document.querySelector("#btn_2")
let input = document.querySelector('#input');
let error = document.querySelector('#error');
let main = document.querySelector("#main")
let subscribed = document.querySelector("#subscribed")

btn.addEventListener('click', function() {
  const email = input.value.trim();
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!validEmail.test(email)) {
    // Show error state
    input.classList.add("input");
    error.style.display = "block";
  } else {
    // Reset to normal
    input.classList.remove("input");
    error.style.display = "none";
    main.classList.add('after_main')
    subscribed.classList.add("after_subscribed")
  }
});

btn_2.addEventListener("click", function() {
  main.classList.remove("after_main")
  subscribed.classList.toggle("after_subscribed")
})