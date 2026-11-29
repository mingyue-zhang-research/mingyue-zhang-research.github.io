/* Draws the trip cards from window.TRIPS (assets/js/travel-data.js). */
(function () {
  "use strict";

  /* Small map pin in front of the city (user, 11-28). */
  var PIN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" ' +
    'stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/>' +
    '<circle cx="12" cy="9.5" r="2.5"/></svg>';

  function cards(trips) {
    var grid = document.getElementById("trip-grid");
    if (!grid) return;
    grid.innerHTML = trips.map(function (t) {
      var img = t.photo ? '<img src="' + t.photo + '" alt="' + t.place + '" loading="lazy">' : "";
      /* Card layout (user, 11-28, option 1 of review/trip_cards/trip_card_options_BD.png): date; the short name and
         year as the card's heading (serif, teal); the full name; the city with a pin at the bottom of the card. */
      var short = '<h3 class="trip-short">' + (t.short || t.title) + "</h3>";
      var note = t.note ? '<p class="trip-note" style="color:var(--muted);margin-top:4px">' + t.note + "</p>" : "";
      return '<article class="trip">' + img + '<div class="trip-body">' +
        '<p class="trip-when">' + t.when + "</p>" +
        short + '<p class="trip-note">' + t.title + "</p>" + note +
        '<p class="trip-city">' + PIN + t.place + "</p></div></article>";
    }).join("");
  }

  document.addEventListener("DOMContentLoaded", function () {
    cards(window.TRIPS || []);
  });
})();
