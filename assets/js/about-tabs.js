(function () {
  var tabs = document.querySelectorAll(".kb-tab");
  var panels = document.querySelectorAll(".kb-tab-panel");
  var initMapFn = function () {};

  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      var targetId = tab.getAttribute("data-tab");
      tabs.forEach(function (t) {
        var active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", active ? "true" : "false");
      });
      panels.forEach(function (p) {
        var match = p.id === targetId;
        p.classList.toggle("is-active", match);
        if (match) p.removeAttribute("hidden");
        else p.setAttribute("hidden", "");
      });
      if (targetId === "panel-travel") {
        document.body.classList.add("kb-travel-active");
        setTimeout(function () {
          initMapFn();
        }, 40);
      } else {
        document.body.classList.remove("kb-travel-active");
      }
    });
  });

  var travelDataEl = document.getElementById("kb-travel-data");
  if (!travelDataEl) return;

  var basePath = travelDataEl.getAttribute("data-base-path") || "";
  var places = [];
  try {
    var raw = JSON.parse(travelDataEl.textContent);
    if (Array.isArray(raw)) places = raw;
  } catch (err) {
    places = [];
  }

  /* Level 1: Continent definitions */
  var continentMeta = {
    "North America": { lat: 37.5, lng: -97, bounds: [[-128, 22], [-68, 50]] },
    "Europe": { lat: 47.0, lng: 9.0, bounds: [[-10, 35], [27, 57]] },
    "Asia": { lat: 21.0, lng: 118.0, bounds: [[93, -2], [146, 43]] },
    "Australia": { lat: -26.5, lng: 138.0, bounds: [[112, -40], [158, -10]] }
  };

  /* Visual centroids for Level 2 country pins so borders/neighbors never overlap */
  var countryPinOverride = {
    "United States": { lat: 38.5, lng: -96.5 },
    "France": { lat: 46.6, lng: 2.3 },
    "Germany": { lat: 51.2, lng: 10.4 },
    "Belgium": { lat: 50.85, lng: 4.35 },
    "Luxembourg": { lat: 49.75, lng: 6.13 },
    "United Kingdom": { lat: 53.6, lng: -1.9 },
    "Italy": { lat: 43.2, lng: 12.3 },
    "Greece": { lat: 39.1, lng: 22.0 },
    "Singapore": { lat: 1.35, lng: 103.82 },
    "Malaysia": { lat: 4.3, lng: 101.9 },
    "Thailand": { lat: 15.0, lng: 101.0 },
    "Japan": { lat: 36.2, lng: 138.2 },
    "Philippines": { lat: 12.5, lng: 122.0 },
    "Australia": { lat: -25.8, lng: 134.5 }
  };

  /* Explicit label offsets [dx, dy, anchor] for countries */
  var countryLabelOffset = {
    "United Kingdom": [0, -14, "middle"],
    "Belgium": [-12, -11, "end"],
    "Luxembourg": [12, 5, "start"],
    "Germany": [12, -8, "start"],
    "France": [-12, 6, "end"],
    "Italy": [12, 6, "start"],
    "Greece": [12, 5, "start"],
    "Singapore": [12, 10, "start"],
    "Malaysia": [-12, -8, "end"],
    "Thailand": [-12, -6, "end"],
    "Japan": [12, 4, "start"],
    "Philippines": [12, 4, "start"]
  };

  /* Explicit label offsets [dx, dy, anchor] for individual cities */
  var cityLabelOffset = {
    "oak-park": [0, -14, "middle"],
    "san-francisco": [12, 4, "start"],
    "fort-worth": [-12, 12, "end"],
    "atlanta": [12, 4, "start"],
    "kyoto": [0, -14, "middle"],
    "osaka": [-13, 4, "end"],
    "nara": [13, 8, "start"],
    "tokyo": [12, 4, "start"],
    "fujiyoshida": [-12, 10, "end"],
    "asturias": [-12, -6, "end"],
    "cebu": [12, 12, "start"],
    "metz": [12, -4, "start"],
    "paris": [-12, -4, "end"],
    "lyon": [12, 4, "start"],
    "reims-strasbourg": [-10, -12, "middle"],
    "lorraine": [-12, 14, "end"],
    "turin": [-12, -8, "end"],
    "genoa": [-12, 14, "end"],
    "como-milan": [12, -8, "start"]
  };

  /* Optional sub-group inside United States so Atlanta + Savannah stay clean */
  var georgiaIds = ["atlanta", "savannah"];

  var VIEW_W = 900;
  var VIEW_H = 480;

  var activeContinent = null; /* null = World */
  var activeCountry = null;   /* null = Continent view */
  var activeSubgroup = null;  /* "Georgia" when zoomed into GA */
  var activePlaceId = null;
  var lbPhotos = [];
  var lbIndex = 0;
  var lbTitle = "";
  var currentTransform = { k: 1, x: 0, y: 0 };

  var svg = null;
  var mapLayer = null;
  var pinLayer = null;
  var projection = null;
  var pathGen = null;
  var mapInitialized = false;

  function uniqueCountries(region) {
    var map = {};
    var out = [];
    places.forEach(function (p) {
      if (p.region !== region) return;
      var c = p.country || p.name;
      if (!map[c]) {
        map[c] = { name: c, region: region, items: [] };
        out.push(map[c]);
      }
      map[c].items.push(p);
    });
    out.forEach(function (c) {
      var override = countryPinOverride[c.name];
      if (override) {
        c.lat = override.lat;
        c.lng = override.lng;
      } else {
        c.lat = c.items.reduce(function (s, i) { return s + i.lat; }, 0) / c.items.length;
        c.lng = c.items.reduce(function (s, i) { return s + i.lng; }, 0) / c.items.length;
      }
    });
    return out;
  }

  function renderBreadcrumb() {
    var bar = document.getElementById("kb-map-breadcrumb");
    if (!bar) return;
    bar.innerHTML = "";

    var worldBtn = document.createElement("button");
    worldBtn.type = "button";
    worldBtn.className = "kb-crumb" + (!activeContinent ? " is-active" : "");
    worldBtn.textContent = "World";
    worldBtn.addEventListener("click", goToWorld);
    bar.appendChild(worldBtn);

    if (activeContinent) {
      var sep1 = document.createElement("span");
      sep1.className = "kb-crumb-sep";
      sep1.textContent = "/";
      bar.appendChild(sep1);

      var contBtn = document.createElement("button");
      contBtn.type = "button";
      contBtn.className = "kb-crumb" + (!activeCountry ? " is-active" : "");
      contBtn.textContent = activeContinent;
      contBtn.addEventListener("click", function () {
        goToContinent(activeContinent);
      });
      bar.appendChild(contBtn);
    }

    if (activeCountry) {
      var sep2 = document.createElement("span");
      sep2.className = "kb-crumb-sep";
      sep2.textContent = "/";
      bar.appendChild(sep2);

      var countryBtn = document.createElement("button");
      countryBtn.type = "button";
      countryBtn.className = "kb-crumb" + (!activeSubgroup ? " is-active" : "");
      countryBtn.textContent = activeCountry;
      countryBtn.addEventListener("click", function () {
        goToCountry(activeContinent, activeCountry);
      });
      bar.appendChild(countryBtn);
    }

    if (activeSubgroup) {
      var sep3 = document.createElement("span");
      sep3.className = "kb-crumb-sep";
      sep3.textContent = "/";
      bar.appendChild(sep3);

      var subLabel = document.createElement("span");
      subLabel.className = "kb-crumb is-active";
      subLabel.textContent = activeSubgroup;
      bar.appendChild(subLabel);
    }
  }

  function projectScreen(lng, lat) {
    var raw = projection([lng, lat]) || [0, 0];
    return [
      raw[0] * currentTransform.k + currentTransform.x,
      raw[1] * currentTransform.k + currentTransform.y
    ];
  }

  function fitToBounds(lonLatBounds, padding, duration) {
    var p0 = projection(lonLatBounds[0]);
    var p1 = projection(lonLatBounds[1]);
    var minX = Math.min(p0[0], p1[0]);
    var maxX = Math.max(p0[0], p1[0]);
    var minY = Math.min(p0[1], p1[1]);
    var maxY = Math.max(p0[1], p1[1]);

    var bw = Math.max(10, maxX - minX);
    var bh = Math.max(10, maxY - minY);
    var k = Math.min((VIEW_W - padding * 2) / bw, (VIEW_H - padding * 2) / bh);
    k = Math.max(1, Math.min(24, k));
    var tx = VIEW_W / 2 - k * ((minX + maxX) / 2);
    var ty = VIEW_H / 2 - k * ((minY + maxY) / 2);

    currentTransform = { k: k, x: tx, y: ty };

    mapLayer.transition().duration(duration)
      .attr("transform", "translate(" + tx + "," + ty + ") scale(" + k + ")");
    mapLayer.selectAll("path.kb-country").transition().duration(duration)
      .attr("stroke-width", Math.max(0.12, 0.7 / k));

    pinLayer.selectAll("*").remove();
    setTimeout(renderPins, duration > 0 ? Math.min(duration, 240) : 0);
  }

  function goToWorld() {
    activeContinent = null;
    activeCountry = null;
    activeSubgroup = null;
    activePlaceId = null;
    closeOverlay();
    renderBreadcrumb();
    currentTransform = { k: 1, x: 0, y: 0 };
    mapLayer.transition().duration(600).attr("transform", "translate(0,0) scale(1)");
    mapLayer.selectAll("path.kb-country").transition().duration(600).attr("stroke-width", 0.7);
    pinLayer.selectAll("*").remove();
    setTimeout(renderPins, 200);
  }

  function goToContinent(region) {
    activeContinent = region;
    activeCountry = null;
    activeSubgroup = null;
    activePlaceId = null;
    closeOverlay();
    renderBreadcrumb();
    var meta = continentMeta[region];
    if (meta && meta.bounds) {
      fitToBounds(meta.bounds, 56, 600);
    }
  }

  function goToCountry(region, countryName) {
    activeContinent = region;
    activeCountry = countryName;
    activeSubgroup = null;
    activePlaceId = null;
    closeOverlay();
    renderBreadcrumb();

    var items = places.filter(function (p) { return p.country === countryName; });
    if (!items.length) return;

    var lons = items.map(function (i) { return i.lng; });
    var lats = items.map(function (i) { return i.lat; });
    var minLon = Math.min.apply(null, lons);
    var maxLon = Math.max.apply(null, lons);
    var minLat = Math.min.apply(null, lats);
    var maxLat = Math.max.apply(null, lats);
    var padLon = Math.max(2.6, (maxLon - minLon) * 0.45);
    var padLat = Math.max(1.8, (maxLat - minLat) * 0.45);

    fitToBounds([[minLon - padLon, minLat - padLat], [maxLon + padLon, maxLat + padLat]], 70, 580);

    if (items.length === 1) {
      setTimeout(function () {
        openPlaceOverlay(items[0].id);
      }, 360);
    }
  }

  function goToGeorgia() {
    activeContinent = "North America";
    activeCountry = "United States";
    activeSubgroup = "Georgia";
    activePlaceId = null;
    closeOverlay();
    renderBreadcrumb();
    fitToBounds([[-86.2, 30.8], [-79.2, 35.1]], 70, 550);
  }

  function drawCityPin(p, offsetArr) {
    var pt = projectScreen(p.lng, p.lat);
    var isActive = p.id === activePlaceId;
    var off = offsetArr || cityLabelOffset[p.id] || [0, -14, "middle"];

    var g = pinLayer.append("g")
      .attr("class", "kb-map-pin" + (isActive ? " is-active" : ""))
      .attr("transform", "translate(" + pt[0] + "," + pt[1] + ")")
      .style("cursor", "pointer")
      .on("click", function () { openPlaceOverlay(p.id); });

    g.append("circle").attr("class", "kb-pin-halo").attr("r", isActive ? 15 : 12);
    g.append("circle").attr("class", "kb-pin-core").attr("r", isActive ? 8 : 6.5);
    g.append("text")
      .attr("class", "kb-pin-label")
      .attr("x", off[0])
      .attr("y", off[1])
      .attr("text-anchor", off[2])
      .text(p.name);
  }

  function renderPins() {
    if (!pinLayer || !projection) return;
    pinLayer.selectAll("*").remove();

    /* Level 1: Continent names */
    if (!activeContinent) {
      Object.keys(continentMeta).forEach(function (name) {
        var meta = continentMeta[name];
        var pt = projectScreen(meta.lng, meta.lat);

        var g = pinLayer.append("g")
          .attr("class", "kb-map-blob")
          .attr("transform", "translate(" + pt[0] + "," + pt[1] + ")")
          .style("cursor", "pointer")
          .on("click", function () { goToContinent(name); });

        g.append("circle").attr("class", "kb-blob-halo").attr("r", 20);
        g.append("circle").attr("class", "kb-blob-core").attr("r", 9);
        g.append("text")
          .attr("class", "kb-blob-label")
          .attr("y", 28)
          .attr("text-anchor", "middle")
          .text(name);
      });
      return;
    }

    /* Level 2: Country names positioned cleanly at visual centroids */
    if (!activeCountry) {
      uniqueCountries(activeContinent).forEach(function (c) {
        var pt = projectScreen(c.lng, c.lat);
        var off = countryLabelOffset[c.name] || [0, -14, "middle"];

        var g = pinLayer.append("g")
          .attr("class", "kb-map-cluster")
          .attr("transform", "translate(" + pt[0] + "," + pt[1] + ")")
          .style("cursor", "pointer")
          .on("click", function () { goToCountry(c.region, c.name); });

        g.append("circle").attr("class", "kb-cluster-halo").attr("r", 15);
        g.append("circle").attr("class", "kb-cluster-core").attr("r", 7);
        g.append("text")
          .attr("class", "kb-pin-label")
          .attr("x", off[0])
          .attr("y", off[1])
          .attr("text-anchor", off[2])
          .text(c.name);
      });
      return;
    }

    /* Level 3: Individual city pins inside any country (including United States -> Atlanta directly) */
    places.filter(function (p) { return p.country === activeCountry; }).forEach(function (p) {
      drawCityPin(p);
    });
  }

  function openPlaceOverlay(id) {
    var place = places.find(function (p) { return p.id === id; });
    if (!place) return;
    activePlaceId = id;
    activeContinent = place.region;
    activeCountry = place.country || place.name;
    renderBreadcrumb();
    renderPins();

    document.getElementById("kb-overlay-title").textContent = place.name;
    var metaParts = [place.country, place.year].filter(Boolean);
    if (place.note) metaParts.push(place.note);
    document.getElementById("kb-overlay-meta").textContent = metaParts.join(" · ");

    var grid = document.getElementById("kb-overlay-grid");
    grid.innerHTML = "";
    var photoList = place.photos || [];
    photoList.forEach(function (rel, idx) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "kb-travel-photo";
      var img = document.createElement("img");
      img.src = basePath + "/images/" + rel;
      img.alt = place.name;
      img.loading = "lazy";
      btn.appendChild(img);
      btn.addEventListener("click", function () {
        openLightbox(photoList, idx, place.name + (place.year ? " (" + place.year + ")" : ""));
      });
      grid.appendChild(btn);
    });

    document.getElementById("kb-map-overlay").removeAttribute("hidden");
  }

  function closeOverlay() {
    var ov = document.getElementById("kb-map-overlay");
    if (ov) ov.setAttribute("hidden", "");
  }

  function renderLightbox() {
    if (!lbPhotos.length) return;
    var src = basePath + "/images/" + lbPhotos[lbIndex];
    var imgEl = document.getElementById("kb-lightbox-img");
    var capEl = document.getElementById("kb-lightbox-caption");
    var prevEl = document.getElementById("kb-lb-prev");
    var nextEl = document.getElementById("kb-lb-next");
    imgEl.src = src;
    imgEl.alt = lbTitle;
    capEl.textContent = lbTitle + " · " + (lbIndex + 1) + " / " + lbPhotos.length;
    var showNav = lbPhotos.length > 1;
    if (prevEl) prevEl.style.display = showNav ? "" : "none";
    if (nextEl) nextEl.style.display = showNav ? "" : "none";
  }

  function stepLightbox(delta) {
    if (lbPhotos.length <= 1) return;
    lbIndex = (lbIndex + delta + lbPhotos.length) % lbPhotos.length;
    renderLightbox();
  }

  function openLightbox(photos, idx, title) {
    var lb = document.getElementById("kb-lightbox");
    if (!lb) return;
    lbPhotos = photos;
    lbIndex = idx;
    lbTitle = title;
    renderLightbox();
    lb.removeAttribute("hidden");
  }

  function closeLightbox() {
    var lb = document.getElementById("kb-lightbox");
    if (!lb) return;
    lb.setAttribute("hidden", "");
    document.getElementById("kb-lightbox-img").src = "";
    lbPhotos = [];
  }

  initMapFn = function initMap() {
    var container = document.getElementById("kb-travel-map");
    if (!container || mapInitialized) return;
    if (typeof d3 === "undefined" || typeof topojson === "undefined") {
      container.innerHTML = "<div class='kb-map-fallback'>Map library unavailable offline.</div>";
      return;
    }
    mapInitialized = true;

    svg = d3.select(container)
      .append("svg")
      .attr("viewBox", "0 0 " + VIEW_W + " " + VIEW_H)
      .attr("class", "kb-map-svg")
      .attr("preserveAspectRatio", "xMidYMid meet");

    svg.append("rect")
      .attr("class", "kb-map-ocean")
      .attr("width", VIEW_W)
      .attr("height", VIEW_H);

    mapLayer = svg.append("g").attr("class", "kb-map-land-layer");
    pinLayer = svg.append("g").attr("class", "kb-map-pin-layer");

    projection = d3.geoNaturalEarth1()
      .scale(165)
      .translate([VIEW_W / 2, VIEW_H / 2 + 12]);
    pathGen = d3.geoPath().projection(projection);

    d3.json("https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json")
      .then(function (world) {
        var features = topojson.feature(world, world.objects.countries).features
          .filter(function (f) { return f.id !== "010"; });

        mapLayer.selectAll("path.kb-country")
          .data(features)
          .enter()
          .append("path")
          .attr("class", "kb-country")
          .attr("d", pathGen)
          .attr("stroke-width", 0.7);

        currentTransform = { k: 1, x: 0, y: 0 };
        renderPins();
      })
      .catch(function () {
        container.innerHTML = "<div class='kb-map-fallback'>Map data unavailable offline.</div>";
      });
  };

  var ovClose = document.getElementById("kb-overlay-close");
  var ovBg = document.getElementById("kb-map-overlay");
  if (ovClose) ovClose.addEventListener("click", closeOverlay);
  if (ovBg) ovBg.addEventListener("click", function (e) { if (e.target === ovBg) closeOverlay(); });

  var lb = document.getElementById("kb-lightbox");
  var lbPrevBtn = document.getElementById("kb-lb-prev");
  var lbNextBtn = document.getElementById("kb-lb-next");
  if (lbPrevBtn) lbPrevBtn.addEventListener("click", function (e) { e.stopPropagation(); stepLightbox(-1); });
  if (lbNextBtn) lbNextBtn.addEventListener("click", function (e) { e.stopPropagation(); stepLightbox(1); });
  if (lb) {
    lb.querySelector(".kb-lightbox__close").addEventListener("click", closeLightbox);
    lb.addEventListener("click", function (e) { if (e.target === lb) closeLightbox(); });
  }
  document.addEventListener("keydown", function (e) {
    var lbOpen = lb && !lb.hasAttribute("hidden");
    if (e.key === "Escape") {
      if (lbOpen) closeLightbox();
      else closeOverlay();
    } else if (lbOpen && e.key === "ArrowLeft") {
      stepLightbox(-1);
    } else if (lbOpen && e.key === "ArrowRight") {
      stepLightbox(1);
    }
  });

  renderBreadcrumb();
})();
