(function () {
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var nodes = Array.prototype.slice.call(document.querySelectorAll(".hero .type"));
  var texts = nodes.map(function (n) { return n.textContent; });
  nodes.forEach(function (n) { n.style.visibility = "hidden"; });

  function typeNode(i) {
    if (i >= nodes.length) return;
    var n = nodes[i], t = texts[i], k = 0;
    n.textContent = "";
    n.style.visibility = "visible";
    var speed = n.tagName === "H1" ? 90 : 18;
    var id = setInterval(function () {
      n.textContent = t.slice(0, ++k);
      if (k >= t.length) { clearInterval(id); setTimeout(function () { typeNode(i + 1); }, 150); }
    }, speed);
  }
  typeNode(0);
})();
