document.querySelectorAll('.butterfly').forEach(function (el) {
  el.addEventListener('mouseover', function () {
    el.style.left = (Math.random() * 800) + "px";
    el.style.top = (Math.random() * 200 + 250) + "px";
  });
});

document.querySelectorAll('.foo').forEach(function (el) {
  el.addEventListener('mouseover' , function () {
    el.style.left = (Math.random() * 150 + 0) + "px";
    el.style.top = (Math.random() * 150 + 0) + "px";
  });
});