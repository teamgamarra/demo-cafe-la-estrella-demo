(function () {
  var toggle = document.getElementById("navToggle");
  var nav = document.getElementById("nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      nav.classList.toggle("open");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") nav.classList.remove("open");
    });
  }

  var yearEls = document.querySelectorAll("footer p");
  if (yearEls.length) {
    yearEls[0].textContent = yearEls[0].textContent.replace(/\d{4}/, String(new Date().getFullYear()));
  }
})();