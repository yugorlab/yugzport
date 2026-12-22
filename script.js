(function () {
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !("IntersectionObserver" in window)) return;
  
  var groups = [];
  Array.prototype.forEach.call(document.querySelectorAll(".type"), function (el) {
    var box = el.closest(".text, .lines") || el.parentElement;
    var g = groups.filter(function (x) { return x.box === box; })[0];
    if (!g) { g = { box: box, items: [] }; groups.push(g); }
    g.items.push({ el: el, text: el.textContent });
    el.style.minHeight = el.offsetHeight + "px";
    el.style.visibility = "hidden";
  });

  function typeItem(item, next) {
    var el = item.el, t = item.text, k = 0;
    var tick = el.tagName === "H1" ? 90 : 16;
    var step = el.tagName === "H1" ? 1 : Math.max(1, Math.ceil(t.length / 120));
    el.textContent = "";
    el.style.visibility = "visible";
    el.classList.add("typing");
    var id = setInterval(function () {
      k += step;
      el.textContent = t.slice(0, k);
      if (k >= t.length) {
        clearInterval(id);
        el.classList.remove("typing");
        setTimeout(next, 120);
      }
    }, tick);
  }

  function run(g) {
    var i = 0;
    (function next() { if (i < g.items.length) typeItem(g.items[i++], next); })();
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      run(groups.filter(function (g) { return g.box === e.target; })[0]);
    });
  }, { threshold: 0.2, rootMargin: "0px 0px -8% 0px" });

  groups.forEach(function (g) { io.observe(g.box); });
})();
