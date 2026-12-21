---
layout: archive
title: "Curriculum Vitae"
permalink: /cv/
author_profile: false
redirect_from:
  - /resume
---

{% include base_path %}

<style>
body, #main, article.page, .page__inner-wrap, .page__content, .initial-content, .page__wrap {
  background-color: #CCE7ED !important;
}
.sidebar { background-color: #4B2E0F !important; }
a { color: #4B2E0F !important; }
a:hover { color: #7a4e20 !important; }
h1, h2, h3, h4, h5, h6, body { color: #4B2E0F !important; }
.page__title { color: #4B2E0F !important; }
.page__title::after { background-color: #4B2E0F !important; }
h1::after, h2::after, h3::after { background-color: #4B2E0F !important; border-color: #4B2E0F !important; }
#main, article.page, .page__inner-wrap, .page__content, .page__inner-wrap--layout-single, .archive {
  max-width: 100% !important;
  width: 100% !important;
}
.cv-summary {
  font-size: 1rem;
  line-height: 1.7;
  color: #4B2E0F;
}
.cv-section-title {
  font-size: 1.2rem;
  font-weight: bold;
  color: #4B2E0F;
  border-left: 4px solid #ffa44a;
  padding-left: 12px;
  margin-top: 1.5rem;
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  gap: 10px;
}
.cv-section-title i { color: #ffa44a; }
.cv-list {
  list-style: none;
  padding: 0;
  margin: 0 0 1rem 0;
}
.cv-list li {
  padding: 4px 0 4px 1.5rem;
  position: relative;
  color: #4B2E0F;
}
.cv-list li::before {
  content: "•";
  position: absolute;
  left: 0;
  color: #ffa44a;
}
.cv-sublist {
  list-style: none;
  margin: 4px 0 0 0;
  padding: 0 0 0 1.5rem;
}
.cv-sublist li {
  font-size: 0.85rem;
  padding: 2px 0 2px 1rem !important;
  position: relative;
  color: #4B2E0F;
  opacity: 0.8;
}
.cv-sublist li::before {
  content: "–";
  position: absolute;
  left: 0;
  color: #ffa44a;
}
.cv-timeline {
  position: relative;
  padding-left: 24px;
  margin-bottom: 1rem;
}
.cv-timeline::before {
  content: "";
  position: absolute;
  left: 4px;
  top: 12px;
  bottom: 12px;
  width: 2px;
  background: #ffa44a;
}
.cv-card {
  position: relative;
  background: rgba(75,46,15,0.06);
  border-radius: 8px;
  padding: 14px 16px;
  margin-bottom: 16px;
}
.cv-card::before {
  content: "";
  position: absolute;
  left: -20px;
  top: 20px;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: #ffa44a;
  border: 2px solid #CCE7ED;
  box-sizing: border-box;
}
.cv-card-title {
  font-weight: bold;
  font-size: 1rem;
  color: #4B2E0F;
  margin: 0 0 2px 0;
}
.cv-card-subtitle {
  font-size: 0.88rem;
  color: #4B2E0F;
  opacity: 0.7;
  margin: 0 0 8px 0;
}
.cv-card ul {
  margin: 6px 0 0 0;
  padding-left: 18px;
}
.cv-card ul li {
  font-size: 0.9rem;
  margin-bottom: 3px;
  color: #4B2E0F;
}
.cv-two-col {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0 24px;
  list-style: none;
  padding: 0;
  margin: 0 0 1rem 0;
}
.cv-two-col li {
  padding: 4px 0 4px 1.5rem;
  position: relative;
  font-size: 0.95rem;
  color: #4B2E0F;
}
.cv-two-col li::before {
  content: "•";
  position: absolute;
  left: 0;
  color: #ffa44a;
}
.cv-panel-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0 40px;
  margin-bottom: 1.5rem;
  align-items: start;
}
.cv-panel-row .cv-section-title {
  margin-top: 0;
}
.cv-panel-row-wide {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0 40px;
  margin-bottom: 1.5rem;
  align-items: start;
}
.cv-panel-row-wide .cv-section-title {
  margin-top: 0;
}
.cv-milestone {
  position: relative;
  font-size: 0.85rem;
  font-style: italic;
  color: #4B2E0F;
  padding: 6px 0 6px 0;
  margin-bottom: 12px;
  opacity: 0.75;
}
.cv-milestone::before {
  content: "";
  position: absolute;
  left: -20px;
  top: 50%;
  transform: translateY(-50%);
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #CCE7ED;
  border: 2px solid #4B2E0F;
  box-sizing: border-box;
}
.cv-milestone i {
  color: #4B2E0F;
  margin-right: 6px;
}
@media (max-width: 700px) {
  .cv-two-col { grid-template-columns: 1fr; }
  .cv-panel-row { grid-template-columns: 1fr; }
  .cv-panel-row-wide { grid-template-columns: 1fr; }
}

/* Side padding on screen (moved here from the script so the PDF can use the full page width) */
@media screen {
  #main, article.page, .page__inner-wrap, .page__content, .archive {
    padding-left: 1.5em !important;
    padding-right: 1.5em !important;
  }
}

/* ---------- Download button (website only) ---------- */
.cv-download { margin: 0 0 1rem 0; }
.cv-download a {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: #4B2E0F;
  color: #fff !important;
  padding: 7px 16px;
  border-radius: 6px;
  font-size: 0.9rem;
  text-decoration: none;
}
.cv-download a:hover { background: #7a4e20; color: #fff !important; }

/* ---------- PDF / print version ---------- */
/* Everything below only applies when the page is printed or turned into the PDF. */
/* PDF colors: change these three to restyle the whole PDF */
.cv-print-header, .cv-print-only { display: none; }
@media print {
  :root {
    --pdf-navy: #1b2a78;    /* name, headings, job titles */
    --pdf-blue: #3a6fd8;    /* bullets and accent lines */
    --pdf-text: #222831;    /* body text */
  }
  @page { size: letter; margin: 0.4in 0.5in; }
  html { font-size: 9pt !important; }
  * { -webkit-print-color-adjust: exact; print-color-adjust: exact; }

  body, #main, article.page, .page__inner-wrap, .page__content, .initial-content, .page__wrap {
    background: #fff !important;
  }
  body, p, li, .cv-summary, .cv-list li, .cv-sublist li, .cv-card ul li, .cv-card-subtitle {
    color: var(--pdf-text) !important;
  }

  /* Hide website-only parts: menu, sidebar, footer, page title, buttons, cert card images, timeline milestones, icons */
  .masthead, .greedy-nav, .sidebar, .page__footer, .page__title, .page__meta, .page__share,
  .page__related, .no-print, .cv-cert-cards, .cv-milestone, .cv-section-title i {
    display: none !important;
  }
  #main, .page__inner-wrap, .page__content, .archive { margin: 0 !important; padding: 0 !important; }
  a[href]:after { content: none !important; }  /* stop the theme printing URLs after links */

  /* One font for the PDF, so it looks the same wherever it's made (Arial = Liberation Sans on GitHub) */
  body, body * { font-family: Arial, "Liberation Sans", Helvetica, sans-serif !important; }
  .fas, .fab, .far { font-family: "Font Awesome 6 Free" !important; }

  /* Undo the theme's website spacing: menu/footer padding, gaps under bullets, large paragraph text */
  body { padding: 0 !important; margin: 0 !important; }
  .archive li, .page__content li { margin-bottom: 0 !important; line-height: 1.28 !important; }
  .archive ul { margin-top: 0; }
  .archive p { font-size: 1rem; line-height: 1.45; }

  .cv-print-only { display: block; }

  /* Name and contact header (PDF only) */
  .cv-print-header {
    display: block;
    text-align: center;
    border-bottom: 2px solid var(--pdf-blue);
    padding-bottom: 0.5rem;
    margin-bottom: 0.8rem;
  }
  .cv-print-name {
    font-size: 2.5rem !important;
    font-weight: 800;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    line-height: 1.1 !important;
    margin: 0 !important;
    color: var(--pdf-navy) !important;
  }
  .cv-print-tagline { font-size: 1.15rem !important; margin: 0.2rem 0 !important; }
  .cv-print-contact { font-size: 0.9rem !important; margin: 0 !important; }

  /* Section headings: navy text with a light blue rule underneath */
  .cv-section-title {
    font-size: 1.15rem;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: var(--pdf-navy) !important;
    border-left: none;
    border-bottom: 1.5px solid var(--pdf-blue);
    padding: 0 0 3px 0;
    margin: 1rem 0 0.4rem 0;
    break-after: avoid;
  }

  /* Top of the CV: intro across the full width, then
     Education + Research Interests on the left, Certifications on the right */
  .cv-top {
    display: grid;
    grid-template-columns: 1fr 1fr;
    grid-template-rows: auto auto auto 1fr;
    grid-template-areas:
      "intro     intro"
      "education certs"
      "interests certs"
      ".         certs";
    gap: 0 28px;
  }
  .cv-top .cv-panel-row, .cv-top .cv-panel-row-wide { display: contents; }
  .cv-top .cv-intro     { grid-area: intro; }
  .cv-top .cv-education { grid-area: education; }
  .cv-top .cv-research  { grid-area: interests; }
  .cv-top .cv-certs     { grid-area: certs; }
  .cv-top .cv-intro, .cv-top .cv-education, .cv-top .cv-research, .cv-top .cv-certs {
    display: block !important;
    align-self: start;
  }
  .cv-summary { font-size: 0.95rem !important; line-height: 1.45 !important; margin: 0 0 0.3rem 0 !important; }

  .cv-panel-row, .cv-panel-row-wide {
    grid-template-columns: 1fr 1fr !important;
    gap: 0 28px;
    margin-bottom: 0.3rem;
  }
  .cv-panel-row .cv-section-title, .cv-panel-row-wide .cv-section-title { margin-top: 1rem; }
  .cv-list { margin-bottom: 0.4rem; }
  .cv-list li, .cv-two-col li { padding: 1px 0 1px 1.1rem; }
  .cv-list li::before, .cv-two-col li::before, .cv-sublist li::before { color: var(--pdf-blue) !important; }
  .cv-sublist { margin-top: 1px; }
  .cv-sublist li { padding: 0 0 0 1rem !important; }
  .cv-list strong { color: var(--pdf-navy); }

  /* Work experience: plain entries instead of timeline cards */
  .cv-timeline { padding-left: 0; margin-bottom: 0.4rem; }
  .cv-timeline::before, .cv-card::before { display: none; }
  .cv-card {
    background: none;
    border-radius: 0;
    padding: 0;
    margin-bottom: 0.5rem;
    break-inside: avoid;   /* never split one job across two pages */
  }
  .cv-card-title { color: var(--pdf-navy) !important; line-height: 1.3 !important; margin: 0 !important; }
  .cv-card-subtitle { line-height: 1.3 !important; margin: 0 0 2px 0 !important; font-style: italic; }
  .cv-card ul { margin-top: 2px; }
  .cv-card ul li { margin-bottom: 1px; }
  .cv-card ul li::marker { color: var(--pdf-blue); }
}
</style>

<div class="cv-print-header">
  <p class="cv-print-name">Maya Mégret</p>
  <p class="cv-print-tagline">Scientific Diver · Marine Biologist · Conservationist</p>
  <p class="cv-print-contact">mayamegret@gmail.com · mayamegret.com · Honolulu, Hawai'i</p>
</div>

<p class="cv-download no-print"><a href="{{ base_path }}/files/MegretMaya_CV.pdf" download><i class="fas fa-file-pdf"></i> Download CV (PDF)</a></p>

<div class="cv-top">
<div class="cv-panel-row">
  <div class="cv-intro">
    <p class="cv-summary">I am a marine biologist and scientific diver with an MSc in Marine Biology from the Universidade do Algarve. My field research experience spans Mozambique, Greece, Portugal, the US, Costa Rica, and Australia. I am an SSI Divemaster with 200+ logged dives, currently based in Hawai'i. 

My thesis compared SCUBA-based sampling methods for assessing nudibranch abundance, diversity and community composition on rocky reefs in Závora, Mozambique. It combined underwater fieldwork with statistical analysis in R, providing insight into how survey design shapes the data that monitoring programs depend on.</p>
  </div>
  <div class="cv-research">
    <div class="cv-section-title"><i class="fas fa-microscope"></i> Research Interests</div>
    <ul class="cv-list">
      <li>Nudibranch and invertebrate ecology</li>
      <li>Sea turtle conservation</li>
      <li>Coral reef ecosystem health and restoration</li>
      <li>Underwater photography and photogrammetry as research tools</li>
    </ul>
  </div>
</div>

<div class="cv-panel-row-wide">
  <div class="cv-education">
    <div class="cv-section-title"><i class="fas fa-graduation-cap"></i> Education</div>
<ul class="cv-list">
  <li><strong>MSc in Marine Biology</strong>, Universidade do Algarve, Faro, Portugal. 2026.</li>
  <li><strong>BS in Marine Biology</strong>, Scripps Institution of Oceanography, University of California San Diego. 2024.</li>
  <li>Study Abroad, University of Queensland, Brisbane, Australia. 2022.</li>
</ul>
  </div>
  <div class="cv-certs">
   <div class="cv-section-title"><i class="fas fa-water"></i> Certifications</div>
    <div style="display: flex; gap: 20px; align-items: flex-start;">
      <ul class="cv-list" style="flex: 0 1 420px; margin: 0;">
        <li>Divemaster. SSI. July 2026.</li>
        <li>Stress and Rescue. SSI. May 2026.</li>
        <li>React Right First Aid, CPR, Oxygen. SSI. May 2026.</li>
        <li>Advanced Open Water. SSI. May 2025.
          <ul class="cv-sublist">
            <li>Nitrox EAN32</li>
            <li>Deep Diving (30m)</li>
            <li>Navigation</li>
            <li>Search & Recovery</li>
          </ul>
        </li>
        <li>Scientific Diving. GUE. CCMAR, UAlg. May 2025.
          <ul class="cv-sublist">
            <li>Radial search</li>
            <li>Quadrat sampling</li>
            <li>Transect sampling</li>
            <li>Sample collection</li>
            <li>Excavation</li>
            <li>Controlled lifts</li>
            <li>Scientific reporting</li>
          </ul>
        </li>
        <li>Open Water. NAUI. August 2022.</li>
      </ul>
      <div class="cv-cert-cards" style="display: flex; flex-direction: column; gap: 10px; flex-shrink: 0;">
        <div>
          <img src="/images/photography/DivemasterCard.png" alt="SSI Divemaster Certification Card" style="width: 200px; border-radius: 8px; box-shadow: 0 2px 8px rgba(75,46,15,0.2); display: block;">
          <p style="font-size: 0.75rem; color: #4B2E0F; opacity: 0.7; margin-top: 4px;"><em>Divemaster</em></p>
        </div>
        <div>
          <img src="/images/photography/SRCard.png" alt="SSI Stress & Rescue Certification Card" style="width: 200px; border-radius: 8px; box-shadow: 0 2px 8px rgba(75,46,15,0.2); display: block;">
          <p style="font-size: 0.75rem; color: #4B2E0F; opacity: 0.7; margin-top: 4px;"><em>Stress & Rescue</em></p>
        </div>
        <div>
          <img src="/images/photography/ReactRightCert.png" alt="SSI React Right Certification Card" style="width: 200px; border-radius: 8px; box-shadow: 0 2px 8px rgba(75,46,15,0.2); display: block;">
          <p style="font-size: 0.75rem; color: #4B2E0F; opacity: 0.7; margin-top: 4px;"><em>React Right</em></p>
        </div>
        <div>
          <img src="/images/photography/ScientificDiver2.png" alt="Scientific Diving Certification Card" style="width: 200px; border-radius: 8px; box-shadow: 0 2px 8px rgba(75,46,15,0.2); display: block;">
          <p style="font-size: 0.75rem; color: #4B2E0F; opacity: 0.7; margin-top: 4px;"><em>Scientific Diving</em></p>
        </div>
      </div>
    </div>
  </div>
</div>
</div>

<div class="cv-section-title"><i class="fas fa-briefcase"></i> Work Experience</div>
<div class="cv-timeline">

  <div class="cv-milestone"><i class="fas fa-graduation-cap"></i> Graduated MSc in Marine Biology · UAlg · November 2026</div>

  <div class="cv-card">
    <div class="cv-card-title">Divemaster · Waikiki Dive Center</div>
    <div class="cv-card-subtitle">Honolulu, Hawai'i · November 2026 – Present · Full-time</div>
    <ul>
      <li>Lead and guide certified divers on charters and conservation dives at shipwrecks and reefs, and assist instructors with courses.</li>
      <li>Serve as deckhand on dive charters, handling docking and undocking lines, tying in to permanent moorings, loading gear, and assisting with diver entry and recovery.</li>
      <li>Deliver pre-dive lectures on coral reef ecology and the center's citizen-science conservation program (in training).</li>
      <li>Support guests in conducting photogrammetry surveys of the reef, and process the imagery into 3D reef models (in training).</li>
      <li>Run front-desk and retail operations, including filling tanks with a high-pressure compressor, gear sales and rentals, and customer bookings.</li>
    </ul>
  </div>

  <div class="cv-card">
    <div class="cv-card-title">Divemaster &amp; Social Media/Website Coordinator · Hawaiian Diving Adventures</div>
    <div class="cv-card-subtitle">Honolulu, Hawai'i · July 2026 – November 2026 · Part-time (20 hrs/week)</div>
    <ul>
      <li>Guided certified divers on ocean dives to shipwrecks and reefs, ensuring safety and an exceptional experience.</li>
      <li>Served as deckhand on dive charters, handling docking and undocking lines, tying in to permanent moorings, loading gear, and assisting with diver entry and recovery.</li>
      <li>Assisted instructors with courses and student dives.</li>
      <li>Managed dive shop operations, including equipment rental and customer briefings.</li>
      <li>Filled SCUBA tanks using a high-pressure compressor.</li>
      <li>Managed and maintained the company website using WordPress.</li>
      <li>Created and published original photo/video content regularly to drive social media engagement.</li>
    </ul>
  </div>

  <div class="cv-milestone"><i class="fas fa-award"></i> Divemaster · SSI · July 2026</div>

  <div class="cv-card">
    <div class="cv-card-title">Divemaster Internship · Hawaiian Diving Adventures</div>
    <div class="cv-card-subtitle">Honolulu, Hawai'i · May–July 2026 · Full-time</div>
    <ul>
      <li>Completed 50+ dives for Divemaster certification.</li>
      <li>Completed First Aid, CPR, Oxygen, and Stress &amp; Rescue certifications.</li>
      <li>Participated in daily dive charters, assisting instructors and leading dives.</li>
      <li>Assisted with dive shop operations, including equipment rental and customer briefings.</li>
      <li>Filled SCUBA tanks using a high-pressure compressor.</li>
    </ul>
  </div>

  <div class="cv-milestone"><i class="fas fa-award"></i> Stress &amp; Rescue · First Aid, CPR &amp; O2 · SSI · May 2026</div>

  <div class="cv-card">
    <div class="cv-card-title">Thesis Researcher · Marine Action Research Expeditions</div>
    <div class="cv-card-subtitle">Závora, Mozambique · January–February 2026 · Full-time</div>
    <ul>
      <li>Led 45 scientific dive surveys.</li>
      <li>Deployed three SCUBA-based sampling methodologies for nudibranchs: Sightings Per Unit Effort (SPUE), quadrats along a transect, and belt transects.</li>
      <li>Measured, photographed, and recorded data on nudibranchs.</li>
      <li>Analyzed data in R to determine the impact of sampling methodology on nudibranch diversity and abundance estimates.</li>
    </ul>
  </div>

  <div class="cv-card">
    <div class="cv-card-title">Research Intern · Marine Action Research Expeditions</div>
    <div class="cv-card-subtitle">Závora, Mozambique · July–August 2025 · Full-time</div>
    <ul>
      <li>Completed 26 scientific dives between 10 and 30 meters on the inshore and offshore reefs of Závora.</li>
      <li>Surveyed nudibranch abundance and species diversity on shallow inshore reefs using quadrats and effort-standardized methods.</li>
      <li>Conducted transect surveys of coral species diversity, abundance, and health in the Závora rockpool reef ecosystem.</li>
      <li>Surveyed seahorse abundance and species diversity in the Barra Lagoon.</li>
      <li>Photographed reef and oceanic manta rays for photo identification.</li>
      <li>Conducted fluke photo ID and land-based surveys of humpback whale population abundance and migratory patterns.</li>
      <li>Monitored the colonization of an artificial reef using photo quadrats, video transects, and stationary fish census.</li>
      <li>Conducted predatory fish surveys focused on grouper and pelagic fish abundance.</li>
    </ul>
  </div>

  <div class="cv-milestone"><i class="fas fa-award"></i> Advanced Open Water · Scientific Diving (CCMAR, UAlg) · May 2025</div>

  <div class="cv-milestone"><i class="fas fa-book-open"></i> Started MSc classes at UAlg · September 2024</div>

  <div class="cv-milestone"><i class="fas fa-graduation-cap"></i> Graduated UCSD · June 2024</div>

  <div class="cv-card">
    <div class="cv-card-title">Guest Service Representative · Birch Aquarium · Scripps Institution of Oceanography</div>
    <div class="cv-card-subtitle">San Diego, California · January 2022 – June 2024 · Part-time (20 hrs/week)</div>
    <ul>
      <li>Handled all phases of guest visits, ensuring an exceptional experience.</li>
    </ul>
  </div>

  <div class="cv-card">
    <div class="cv-card-title">Conservationist · Wildlife Sense</div>
    <div class="cv-card-subtitle">Cephalonia, Greece · July–August 2023 · Full-time</div>
    <ul>
      <li>Surveyed beaches to protect Loggerhead sea turtle nests and monitored their incubation progress.</li>
      <li>Relocated endangered nests to ensure their survival during incubation.</li>
      <li>Tagged nesting female turtles.</li>
      <li>Aided hatchlings on their journey to sea to ensure their survival.</li>
      <li>Conducted beach mapping and beach cleanups.</li>
    </ul>
  </div>

  <div class="cv-milestone"><i class="fas fa-globe"></i> Study Abroad at UQ, Australia · August–November 2022</div>

  <div class="cv-milestone"><i class="fas fa-award"></i> Open Water · NAUI · August 2022</div>

  <div class="cv-card">
    <div class="cv-card-title">Conservationist · BIOMA</div>
    <div class="cv-card-subtitle">Ostional, Costa Rica · July 2021 · Full-time</div>
    <ul>
      <li>Collected data on the nesting habits of Olive Ridley sea turtles during an arribada.</li>
      <li>Analyzed data to better understand the effects of sea turtle monitoring on the surrounding community, ocean ecosystems, and sea turtle populations.</li>
      <li>Tagged nesting female turtles.</li>
      <li>Rescued endangered hatchlings and aided them on their journey to sea.</li>
      <li>Planted trees, participated in beach cleanups, and conducted other conservation work.</li>
    </ul>
  </div>

</div>

<div class="cv-panel-row">
  <div>
    <div class="cv-section-title"><i class="fas fa-tools"></i> Skills</div>
    <ul class="cv-list">
      <li><strong>SCUBA-Based Sampling</strong>
        <ul class="cv-sublist">
          <li>Belt Transect Sampling</li>
          <li>Quadrat Sampling</li>
          <li>Underwater Visual Census (UVC)</li>
          <li>Radial Search</li>
        </ul>
      </li>
      <li><strong>Underwater Imaging</strong>
        <ul class="cv-sublist">
          <li>Underwater Photography</li>
          <li>Photogrammetry & 3D Reef Modeling</li>
        </ul>
      </li>
      <li><strong>Research & Data Analysis</strong>
        <ul class="cv-sublist">
          <li>R Statistical Software</li>
          <li>Scientific Writing</li>
          <li>Wet Lab Experience</li>
        </ul>
      </li>
      <li><strong>Dive Operations</strong>
        <ul class="cv-sublist">
          <li>Lead Dives</li>
          <li>Deep Diving (30m)</li>
          <li>Nitrox EAN32</li>
          <li>Search & Recovery</li>
          <li>Boat Line Handling: Docking, Undocking & Permanent Mooring Tie-Ins</li>
          <li>Deckhand Duties: Gear Loading, Diver Entry & Recovery</li>
          <li>SCUBA Tank Filling & Compressor Operation</li>
        </ul>
      </li>
      <li><strong>Professional & Technical</strong>
        <ul class="cv-sublist">
          <li>Retail Sales & Cash Handling</li>
          <li>Microsoft Suite Applications</li>
          <li>Web Development (GitHub Pages & Jekyll, HTML, CSS, JavaScript)</li>
        </ul>
      </li>
    </ul>
  </div>
  <div>
    <div class="cv-section-title"><i class="fas fa-book-open"></i> Relevant Courses</div>
    <ul class="cv-list">
      <li>Marine Biology Colloquium</li>
      <li>Marine Biochemistry</li>
      <li>Marine Biology Laboratory</li>
      <li>Statistical Methods</li>
      <li>Ocean Physics and Chemistry</li>
      <li>Marine Mammal Biology</li>
      <li>Ecophysiology of Marine Plants</li>
      <li>Marine Biogeography and Evolution</li>
    </ul>
    <div class="cv-print-only">
      <div class="cv-section-title">References</div>
      <p><em>Available upon request</em></p>
    </div>
  </div>
</div>

<div class="no-print">
<div class="cv-section-title"><i class="fas fa-user-friends"></i> References</div>
<p style="color:#4B2E0F;"><em>Available upon request</em></p>
</div>

<script>
document.querySelectorAll('#main, article.page, .page__inner-wrap, .page__content, .archive').forEach(el => {
  el.style.setProperty('max-width', '100%', 'important');
  el.style.setProperty('width', '100%', 'important');
  el.style.setProperty('float', 'none', 'important');
});
</script>
