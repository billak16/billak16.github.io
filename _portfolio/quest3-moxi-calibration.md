---
title: ""
banner_title: "QuestMOXI Sync"
excerpt: "Connecting a Meta Quest 3 headset and a wearable j-mex MOXI IMU suit so full-body motion stays anchored in the room."
card_summary: "Connecting Meta Quest 3 tracking with a 15-sensor wearable MOXI suit so full-body motion stays anchored in the room."
collection: portfolio
order: 1
status: "Demo / Ongoing"
status_class: "demo"
timeframe: "Fall 2026"
thumbnail: "quest-moxi/overlay-poster.jpg"
author_profile: false
layout: single
---

{% include base_path %}

<div class="kb-project-page">
  <nav class="kb-proj-nav kb-proj-nav--centered" aria-label="Project sections">
    <a class="kb-proj-nav__brand" href="{{ base_path }}/portfolio/">&larr; Research</a>
    <div class="kb-proj-nav__links">
      <a href="#overview">Overview</a>
      <a href="#why">Why This Approach</a>
      <a href="#method">Method</a>
      <a href="#specs">Evaluation</a>
      <a href="#evolution">Build History</a>
    </div>
  </nav>

  <section class="kb-omni-stage" id="demo">
    <div class="kb-omni-gridfloor" aria-hidden="true"></div>

    <div class="kb-omni-inner">
      <div class="kb-omni-left">
        <span class="kb-omni-badge">Fall 2026 · Build 3</span>
        <h1 class="kb-omni-title">QuestMOXI Sync</h1>
        <p class="kb-omni-subtitle">
          Spatial calibration and timing sync between a Meta Quest 3 and a wearable j-mex MOXI IMU suit.
        </p>
        <p class="kb-omni-authors">
          Kellan Billadeau
          <span>Georgia Institute of Technology · LIDAR Lab</span>
        </p>
        <div class="kb-omni-pills">
          <a class="kb-omni-pill kb-omni-pill--solid" href="{{ base_path }}/files/questmoxi-sync-report.pdf" target="_blank" rel="noopener">
            <i class="fas fa-file-pdf" aria-hidden="true"></i> Paper (PDF)
          </a>
          <a class="kb-omni-pill" href="{{ base_path }}/files/questmoxi-sync-research-appendix.pdf" target="_blank" rel="noopener">
            <i class="fas fa-book-open" aria-hidden="true"></i> Grad Extension (PDF)
          </a>
        </div>
      </div>

      <div class="kb-omni-center">
        <div class="kb-omni-viewport" id="qm-viewport">
          <video
            id="qm-stage-video"
            controls
            autoplay
            loop
            muted
            playsinline
            poster="{{ base_path }}/images/quest-moxi/overlay-poster.jpg">
            <source src="{{ base_path }}/assets/demos/questmoxi-wiremesh-overlay.mp4" type="video/mp4" />
          </video>
          <iframe
            id="qm-stage-frame"
            src=""
            title="QuestMOXI Sync interactive 3D wire mesh replay"
            hidden>
          </iframe>
        </div>
      </div>

      <div class="kb-omni-right">
        <div class="kb-omni-take-pill" id="qm-take-label">24.7 s clip · synced overlay</div>
        <div class="kb-omni-callout">
          <span class="kb-omni-callout__tag">Input</span>
          <div>Quest 3 inside-out head tracking paired with 15-sensor MOXI joint rotations over local Wi-Fi.</div>
          <div class="kb-omni-callout__foot" id="qm-callout-foot">Side-by-side 3D skeleton, passthrough HUD, and lab camera view.</div>
        </div>
        <div class="kb-omni-legend">
          <span class="kb-omni-legend__head">Input</span>
          <div class="kb-omni-legend__row"><span class="kb-omni-swatch kb-omni-swatch--dot" style="background:#a78bfa;"></span> Quest 3 HMD pose</div>
          <div class="kb-omni-legend__row"><span class="kb-omni-swatch kb-omni-swatch--dot" style="background:#22d3ee;"></span> MOXI left-side joints</div>
          <div class="kb-omni-legend__row"><span class="kb-omni-swatch kb-omni-swatch--dot" style="background:#fb923c;"></span> MOXI right-side joints</div>
          <span class="kb-omni-legend__head kb-omni-legend__head--out">Output</span>
          <div class="kb-omni-legend__row"><span class="kb-omni-swatch" style="background:#38bdf8;"></span> Head wire mesh &amp; frustum</div>
          <div class="kb-omni-legend__row"><span class="kb-omni-swatch kb-omni-swatch--dot" style="background:#4ade80;"></span> Recentered floor origin</div>
        </div>
      </div>
    </div>

    <div class="kb-omni-bottom">
      <div class="kb-omni-tabs" role="tablist" aria-label="QuestMOXI Sync demo views">
        <button class="kb-omni-tab is-active" type="button" role="tab" aria-selected="true"
          data-mode="video"
          data-label="24.7 s clip · synced overlay"
          data-foot="Side-by-side 3D skeleton, passthrough HUD, and lab camera view."
          data-note="Real-time movement tracked with the camera overlay and calibrated head wire mesh.">
          Overlay Clip
        </button>
        <button class="kb-omni-tab" type="button" role="tab" aria-selected="false"
          data-mode="iframe"
          data-src="{{ base_path }}/assets/demos/questmoxi-wiremesh-20261202.html"
          data-label="Report take · 180 keyframes"
          data-foot="Drag to orbit, scroll to zoom, or toggle calibration on and off inside the viewer."
          data-note="Report sample take: offset (-0.5, -6.3, -10.8) cm, lag 213 ms, scale 1.13×">
          3D Take 12/02
        </button>
        <button class="kb-omni-tab" type="button" role="tab" aria-selected="false"
          data-mode="iframe"
          data-src="{{ base_path }}/assets/demos/questmoxi-wiremesh-20261208.html"
          data-label="Lab take · 180 keyframes"
          data-foot="Drag to orbit, scroll to zoom, or toggle calibration on and off inside the viewer."
          data-note="Later lab capture: offset (-0.9, -4.2, -10.6) cm, lag 214 ms, scale 1.18×">
          3D Take 12/08
        </button>
      </div>
      <div class="kb-omni-bottom-note" id="qm-take-note">
        Real-time movement tracked with the camera overlay and calibrated head wire mesh.
      </div>
    </div>
  </section>

  <section class="kb-proj-section" id="overview">
    <h2 class="kb-proj-section__title">Overview</h2>
    <p class="kb-proj-prose">
      Wearable IMU suits capture body posture without fixed optical cameras, which is helpful for portable robotics data collection, but they do not know where the wearer is in the room and their heading drifts over time. In QuestMOXI Sync, I treat the Quest 3 headset's inside-out tracking as the room anchor while streaming j-mex MOXI joint angles through a PC Python bridge. After adding a short solo calibration routine and timing sync, the skeleton stays lined up with my head and planted on the floor instead of swinging and floating when I turn.
    </p>
  </section>

  <section class="kb-proj-section" id="why">
    <h2 class="kb-proj-section__title">Why This Approach</h2>
    <p class="kb-proj-prose">
      For our lab's human-humanoid collaborative transport research, the practical first step was testing hardware we already owned (the Quest 3 and the j-mex MOXI suit) before spending money on an optical camera array or a commercial Xsens suit. Running the Unity app in passthrough AR with the limb meshes hidden also kept things safe, since I could still see cables, desks, and the lab floor while walking around and sweeping my head.
    </p>
    <p class="kb-proj-prose">
      Early tests surfaced two usability problems I wanted to design out of the workflow. First, the MOXI headband IMU drifted 70 to 82° in yaw even while standing still, so I anchored the facing direction to the chest IMU and let the Quest 3 own head orientation instead. Second, calibrating alone is awkward if you have to keep walking back to a laptop, so I mapped calibration and recording to the Quest controller (buttons A and B) with haptic pulses at phase changes and a minimal floating status HUD.
    </p>
  </section>

  <section class="kb-proj-section" id="method">
    <h2 class="kb-proj-section__title">Method</h2>
    <figure class="kb-figure">
      <img src="{{ base_path }}/images/quest-moxi/moxi-suit-lidar-lab.jpg" alt="Wearing the j-mex MOXI 15-sensor IMU suit in the Georgia Tech LIDAR Lab" />
      <figcaption>Full-body j-mex MOXI suit setup in the LIDAR Lab before pairing with Quest 3 passthrough tracking.</figcaption>
    </figure>

    <h3 class="kb-proj-subtitle-sm">Calibration and Neck Pivot</h3>
    <p class="kb-proj-prose">
      Pressing button A starts a 1.0 s stationary hold that aligns the suit's chest IMU facing direction with the headset and resets the floor origin. It then runs an 18.0 s left, right, up, and down head sweep to solve the offset between the front-mounted visor and the neck pivot, stopping the skeleton from swinging in an arc whenever I turn my head.
    </p>

    <h3 class="kb-proj-subtitle-sm">Timing Sync and Floor Scaling</h3>
    <p class="kb-proj-prose">
      Because the suit and headset arrive over separate network paths, the Python bridge cross-correlates head rotation speeds from both devices to estimate and remove the stream delay. It also rescales the avatar to match the wearer's standing height so the feet sit on the floor rather than hovering above it.
    </p>

    <h3 class="kb-proj-subtitle-sm">Unity App and Recording Export</h3>
    <p class="kb-proj-prose">
      Inside Unity, a background receiver unpacks the MOXI joints over UDP and TCP, while the calibration manager drives the state machine, HUD prompts, and haptics. Pressing button B starts and stops synchronized export to CSV, JSON, BVH, and standalone 3D HTML replays.
    </p>
  </section>

  <section class="kb-proj-section" id="specs">
    <h2 class="kb-proj-section__title">Build 3 Specs and Evaluation</h2>
    <div class="kb-table-wrap">
      <table>
        <thead>
          <tr>
            <th>Metric / Parameter</th>
            <th>Report Take (Dec. 2)</th>
            <th>Lab Take (Dec. 8)</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Vertical head-turn bob reduction</td><td>68.8%</td><td>Not measured</td></tr>
          <tr><td>Horizontal XZ swing reduction</td><td>20.9%</td><td>Not measured</td></tr>
          <tr><td>Ankle floor clearance</td><td>0.318 m &rarr; 0.075 m (1.1312&times;)</td><td>1.18&times; scale</td></tr>
          <tr><td>Solved stream lag</td><td>0.213 s (sweep: 0.253 s)</td><td>0.214 s</td></tr>
          <tr><td>Solved neck-pivot offset</td><td>(-0.0054, -0.0634, -0.1079) m</td><td>(-0.009, -0.042, -0.106) m</td></tr>
        </tbody>
      </table>
    </div>
  </section>

  <section class="kb-proj-section" id="evolution">
    <h2 class="kb-proj-section__title">Build History</h2>
    <ul class="kb-proj-list">
      <li><strong>Build 1:</strong> A simple single-frame yaw match pinned directly to the raw Quest HMD pose. Because the visor sits ahead of the neck, turning or nodding swung the whole body and bobbed the feet.</li>
      <li><strong>Build 2:</strong> Added Wi-Fi reverse TCP, hid passthrough limb meshes, and tested a fixed back-of-head offset. That run exposed the headband yaw drift, floating ankles (0.318 m), and uncompensated network delay.</li>
      <li><strong>Build 3:</strong> Replaced head-bone yaw with the chest-IMU hold, added the head-sweep pivot solver, handed head orientation over to Quest tracking, and applied bridge lag sync and height scaling, producing the results in the table above.</li>
    </ul>

    <p class="kb-tech-strip">
      Tools: Unity, OpenXR, Meta Quest 3, C#, Python, J-MEX MOXI SDK, UDP/TCP sockets, CSV / JSON / BVH.
    </p>
  </section>
</div>

<script>
  document.querySelectorAll('.kb-omni-tab[data-mode]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var video = document.getElementById('qm-stage-video');
      var frame = document.getElementById('qm-stage-frame');
      var label = document.getElementById('qm-take-label');
      var foot = document.getElementById('qm-callout-foot');
      var note = document.getElementById('qm-take-note');

      if (btn.dataset.mode === 'video') {
        if (frame) { frame.hidden = true; frame.src = ''; }
        if (video) { video.hidden = false; video.play().catch(function () {}); }
      } else {
        if (video) { video.pause(); video.hidden = true; }
        if (frame) { frame.src = btn.dataset.src; frame.hidden = false; }
      }
      if (label) label.textContent = btn.dataset.label;
      if (foot) foot.textContent = btn.dataset.foot;
      if (note) note.textContent = btn.dataset.note;

      btn.parentElement.querySelectorAll('.kb-omni-tab').forEach(function (t) {
        t.classList.remove('is-active');
        t.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-selected', 'true');
    });
  });
</script>
