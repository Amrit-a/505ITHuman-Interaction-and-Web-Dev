 document.querySelectorAll(".navlist a").forEach(function (link) {
    link.addEventListener("click", function () {
      document.getElementById("menu-toggle").checked = false;
    });
  });

  var eventData = [
    { day: "12", month: "Dec", year: 2026, title: "Stress Relief Workshop", time: "10:00am - 12:00pm | Community Room" },
    { day: "19", month: "Dec", year: 2026, title: "Family Cooking Session", time: "2:00pm - 4:00pm | Family Hall" },
    { day: "09", month: "Jan", year: 2027, title: "Walking Group Launch", time: "9:30am - 10:30am | Meet at the Park Gate" },
    { day: "23", month: "Jan", year: 2027, title: "Parenting Support Evening", time: "6:00pm - 7:30pm | Online" }
  ];

  var months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var today = new Date();
  today.setHours(0, 0, 0, 0);

  var row = document.getElementById("event-row");
  var searchBox = document.getElementById("event-search");
  var eventSelect = document.getElementById("event");
  var noResults = document.getElementById("no-results");
  var selectedNote = document.getElementById("selected-note");

  eventData.forEach(function (ev) {
    ev.past = new Date(ev.year, months.indexOf(ev.month), Number(ev.day)) < today;

    if (!ev.past) {
      var opt = document.createElement("option");
      opt.value = ev.title;
      opt.textContent = ev.title;
      eventSelect.appendChild(opt);
    }

    var cube = document.createElement("button");
    cube.type = "button";
    cube.className = "event-cube" + (ev.past ? " past" : "");
    cube.innerHTML = '<span class="cube-date">' + ev.day + ' ' + ev.month + '</span>' +
                     '<span class="cube-title">' + ev.title + '</span>';

    cube.addEventListener("click", function () {
      selectEvent(ev, cube);
    });

    row.appendChild(cube);
    ev.cube = cube;
  });

  function selectEvent(ev, cube) {
    if (ev.past) {
      selectedNote.textContent = "This event has already happened.";
      return;
    }
    document.querySelectorAll(".event-cube").forEach(function (c) {
      c.classList.remove("selected");
    });
    cube.classList.add("selected");
    eventSelect.value = ev.title;
    selectedNote.textContent = "Selected: " + ev.title + " on " + ev.day + " " + ev.month + " " + ev.year + ". Fill in the form below to book.";
  }

  searchBox.addEventListener("input", function () {
    var q = searchBox.value.trim().toLowerCase();
    var found = 0;

    eventData.forEach(function (ev) {
      var text = (ev.title + " " + ev.day + " " + ev.month + " " + ev.year + " " + ev.time).toLowerCase();
      var match = text.indexOf(q) !== -1;
      ev.cube.style.display = match ? "flex" : "none";
      if (match) found++;
    });

    noResults.style.display = found ? "none" : "block";
  });

  document.getElementById("scroll-left").addEventListener("click", function () {
    row.scrollBy({ left: -260, behavior: "smooth" });
  });
  document.getElementById("scroll-right").addEventListener("click", function () {
    row.scrollBy({ left: 260, behavior: "smooth" });
  });