(function () {
  "use strict";

  var searchInput = document.getElementById("search");
  var chips = Array.prototype.slice.call(document.querySelectorAll(".chip"));
  var cards = Array.prototype.slice.call(document.querySelectorAll(".card"));
  var countEl = document.getElementById("result-count");
  var emptyEl = document.getElementById("empty-state");

  if (!searchInput || !cards.length) return;

  var activeFilter = "all";

  function normalize(value) {
    return (value || "").toLowerCase().replace(/\s+/g, " ").trim();
  }

  function applyFilters() {
    var query = normalize(searchInput.value);
    var terms = query ? query.split(" ") : [];
    var visible = 0;

    cards.forEach(function (card) {
      var category = card.getAttribute("data-category") || "";
      var haystack = normalize(
        (card.getAttribute("data-search") || "") + " " + card.textContent
      );
      var matchesCategory = activeFilter === "all" || category === activeFilter;
      var matchesQuery = terms.every(function (term) {
        return haystack.indexOf(term) !== -1;
      });

      var show = matchesCategory && matchesQuery;
      card.hidden = !show;
      if (show) visible += 1;
    });

    if (countEl) {
      if (visible === cards.length) {
        countEl.textContent = "Showing all " + cards.length + " spots";
      } else {
        countEl.textContent =
          "Showing " + visible + " of " + cards.length + " spots";
      }
    }
    if (emptyEl) emptyEl.hidden = visible !== 0;
  }

  searchInput.addEventListener("input", applyFilters);

  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      activeFilter = chip.getAttribute("data-filter") || "all";
      chips.forEach(function (other) {
        var active = other === chip;
        other.classList.toggle("is-active", active);
        other.setAttribute("aria-pressed", active ? "true" : "false");
      });
      applyFilters();
    });
  });
})();
