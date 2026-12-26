---
layout: single
title: "About Me"
permalink: /about/
author_profile: true
---

{% include base_path %}

<div class="kb-tabs" role="tablist" aria-label="About Me sections">
  <button class="kb-tab is-active" type="button" role="tab" aria-selected="true" aria-controls="panel-school" id="tab-school" data-tab="panel-school">
    School &amp; Research
  </button>
  <button class="kb-tab" type="button" role="tab" aria-selected="false" aria-controls="panel-work" id="tab-work" data-tab="panel-work">
    Work &amp; Internships
  </button>
  <button class="kb-tab" type="button" role="tab" aria-selected="false" aria-controls="panel-travel" id="tab-travel" data-tab="panel-travel">
    Travel
  </button>
  <button class="kb-tab" type="button" role="tab" aria-selected="false" aria-controls="panel-hobbies" id="tab-hobbies" data-tab="panel-hobbies">
    Hobbies
  </button>
</div>

<!-- Tab 1: School & Research -->
<section class="kb-tab-panel is-active" id="panel-school" role="tabpanel" aria-labelledby="tab-school">
  <p>
    I am an M.S. student in Mechanical Engineering at the <strong>Georgia Institute of Technology</strong> (expected May 2027), where I also earned my B.S. in Mechanical Engineering (May 2026). I conduct research in the <a href="https://lab-idar.gatech.edu/" target="_blank" rel="noopener noreferrer"><strong>Laboratory for Intelligent Decision and Autonomous Robots (LIDAR Lab)</strong></a> bridging human motion capture, mixed-reality interfaces, and robotic manipulation for collaborative physical tasks.
  </p>
  <p>
    Previously at Georgia Tech, I was also a member of the Yellow Jacket Space Program (YJSP) and RoboJackets.
  </p>

  <div class="kb-photo-grid kb-photo-grid--research">
    <div class="kb-photo-card kb-photo-card--wide">
      <img src="{{ base_path }}/images/about-g1-teleop.jpg" alt="Teleoperating a Unitree G1 humanoid robot" loading="lazy" />
      <div class="kb-photo-card__caption">Humanoid teleoperation</div>
    </div>
    <div class="kb-photo-card">
      <img src="{{ base_path }}/images/about-wearable-imu.jpg" alt="Wearable j-mex MOXI IMU motion capture suit" loading="lazy" />
      <div class="kb-photo-card__caption">Wearable IMU motion capture</div>
    </div>
    <div class="kb-photo-card">
      <img src="{{ base_path }}/images/about-video-frame.jpg" alt="Robotic hand manipulation" loading="lazy" />
      <div class="kb-photo-card__caption">Robotic hand manipulation</div>
    </div>
  </div>
</section>

<!-- Tab 2: Work & Internships -->
<section class="kb-tab-panel" id="panel-work" role="tabpanel" aria-labelledby="tab-work" hidden>
  <ul>
    <li>
      <strong><a href="https://www.gtccf.org/" target="_blank" rel="noopener noreferrer">Christian Campus Fellowship (CCF)</a></strong>: Currently, I'm an intern at Christian Campus Fellowship. I help plan and run events for students at Georgia Tech. CCF has been a core part of my college and has given me many lasting friendships and memories. I hope to help provide a faith-based community for students to foster growth in their lives and pave the way for similarly meaningful experiences.
    </li>
    <li>
      <strong>Siemens SI EP</strong> · Operations LDP Intern (Fort Worth, TX · May 2026 – Aug. 2026): Worked on improving material replenishment workflows in a kitting hub, coordinating automated facility access for mobile robots, streamlining operational reporting, and training the plant systems team to maintain those workflows independently.
    </li>
    <li>
      <strong>Sherwin-Williams</strong> · Engineering Intern (Chicago, IL · Jan. 2025 – May 2025): Supported day-to-day production line reliability by coordinating between operators and maintenance staff, documented facility electrical and fire-safety layouts for audits and repairs, and simplified routine production reporting for engineering teams.
    </li>
  </ul>

  <div class="kb-photo-grid kb-photo-grid--large">
    <div class="kb-photo-card">
      <img src="{{ base_path }}/images/about-siemens-amr.jpg" alt="With an autonomous mobile robot at Siemens SI EP" loading="lazy" />
      <div class="kb-photo-card__caption">Siemens SI EP · Fort Worth, TX</div>
    </div>
    <div class="kb-photo-card">
      <img src="{{ base_path }}/images/about-sherwin-williams.jpg" alt="Sherwin-Williams Chicago Emulsion Plant" loading="lazy" />
      <div class="kb-photo-card__caption">Sherwin-Williams · Chicago Emulsion Plant</div>
    </div>
  </div>
</section>

<!-- Tab 3: Travel (Stylized Interactive SVG Map + Overlay Gallery) -->
<section class="kb-tab-panel" id="panel-travel" role="tabpanel" aria-labelledby="tab-travel" hidden>
  <p>
    I was born and grew up in Oak Park, Illinois, just outside Chicago. Since then, I've gotten the chance to work, study, and explore in so many different places, including study abroad semesters at Georgia Tech Europe (Metz, France, 2022) and Nanyang Technological University (Singapore, 2024). Here are some highlights from my adventures.
  </p>

  <div class="kb-map-shell">
    <div class="kb-map-bar">
      <div id="kb-map-breadcrumb" class="kb-map-breadcrumb">
        <button type="button" class="kb-crumb is-active" data-level="world">World</button>
      </div>
      <div class="kb-map-hint">Click a continent &rarr; country &rarr; city to view photos</div>
    </div>

    <div id="kb-travel-map" class="kb-map-canvas" aria-label="Interactive travel map"></div>

    <!-- Overlay photo card displayed directly over the map -->
    <div id="kb-map-overlay" class="kb-map-overlay" hidden role="dialog" aria-modal="false" aria-label="Location photos">
      <div class="kb-map-overlay__card">
        <div class="kb-map-overlay__head">
          <div>
            <h3 id="kb-overlay-title">Location</h3>
            <p id="kb-overlay-meta" class="kb-map-overlay__meta"></p>
          </div>
          <div class="kb-map-overlay__actions">
            <button type="button" class="kb-icon-btn kb-icon-btn--close" id="kb-overlay-close" aria-label="Close overlay">&times;</button>
          </div>
        </div>
        <div id="kb-overlay-grid" class="kb-overlay-grid"></div>
      </div>
    </div>
  </div>
</section>

<!-- Tab 4: Hobbies -->
<section class="kb-tab-panel" id="panel-hobbies" role="tabpanel" aria-labelledby="tab-hobbies" hidden>
  <p>
    Outside of classes and the lab, here are a few things I enjoy spending time on:
  </p>
  <ul>
    <li>
      <strong>Music:</strong> I've played the classical guitar since I was 5.
    </li>
    <li>
      <strong>Video Games:</strong> League of Legends (I was on an esports team in high school), Super Smash Bros., and recently a lot of Path of Exile 2.
    </li>
    <li>
      <strong>Tabletop &amp; Board Games:</strong> Board games like Twilight Imperium, as well as D&amp;D.
    </li>
    <li>
      <strong>Languages:</strong> Learning Mandarin.
    </li>
    <li>
      <strong>Fitness &amp; Sports:</strong> Lifting weights and playing sports like baseball and soccer.
    </li>
    <li>
      <strong>Podcasts:</strong> Bible Project, Lemonade Stand, Everything Everywhere, Travel with Rick Steves, TLDR News's World Leader Leaderboard, and ChinesePod.
    </li>
  </ul>

  <div class="kb-photo-grid kb-photo-grid--large">
    <div class="kb-photo-card">
      <img src="{{ base_path }}/images/about-classical-guitar.jpg" alt="Playing classical guitar on stage" loading="lazy" />
      <div class="kb-photo-card__caption">Classical guitar</div>
    </div>
  </div>
</section>

<!-- Lightbox modal for enlarging travel photos -->
<div id="kb-lightbox" class="kb-lightbox" hidden role="dialog" aria-modal="true" aria-label="Enlarged photo">
  <button type="button" class="kb-lightbox__close" aria-label="Close photo">&times;</button>
  <button type="button" class="kb-lightbox__nav kb-lightbox__nav--prev" id="kb-lb-prev" aria-label="Previous photo">&lsaquo;</button>
  <img id="kb-lightbox-img" src="" alt="" />
  <button type="button" class="kb-lightbox__nav kb-lightbox__nav--next" id="kb-lb-next" aria-label="Next photo">&rsaquo;</button>
  <div id="kb-lightbox-caption" class="kb-lightbox__caption"></div>
</div>

<script id="kb-travel-data" type="application/json" data-base-path="{{ base_path }}">
  {{ site.data.travel | jsonify }}
</script>

<script src="https://cdn.jsdelivr.net/npm/d3@7/dist/d3.min.js" defer></script>
<script src="https://cdn.jsdelivr.net/npm/topojson-client@3/dist/topojson-client.min.js" defer></script>
<script src="{{ base_path }}/assets/js/about-tabs.js" defer></script>
