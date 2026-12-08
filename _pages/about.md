---
title: "Welcome to my corner of the world!"
permalink: /
header:
  image: photography/Header2.jpg
author_profile: true
---
<style>
/* Colour palette from the header photo */
:root {
  --granite: #40523E;
  --cool-steel: #8DB1BA;
  --cerulean: #427B8F;
  --dark-teal: #19484A;
  --dark-teal-2: #0D3334;
  --celadon: #B0CA9C;
}
/* Page heading */
h1.page__title {
  color: var(--dark-teal-2) !important;
  border-bottom-color: var(--cerulean) !important;
}
h1.page__title::after {
  background-color: var(--cerulean) !important;
  border-color: var(--cerulean) !important;
}
/* Header image position: lower second number = photo slides down */
.page__hero img {
  object-position: 50% 65%;
}
  .about-images {
  float: right;
  width: 220px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin: 0 0 1.5rem 1.5rem;
}
.about-images img {
  width: 100%;
  border-radius: 0px;
  object-fit: cover;
  aspect-ratio: 1/1;
}
.about-text {
  text-align: justify;
  color: var(--dark-teal);
}
.about-text p {
  margin: 0 0 1rem;
}
.about-links {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  margin-top: 1.5rem;
}
.about-link-btn {
  flex: 1 1 180px;
  text-align: center;
  padding: 7px 16px;
  border: 2px solid var(--cerulean);
  border-radius: 0;
  background: var(--cerulean);
  color: #fff;
  font-size: 0.9rem;
  text-decoration: none !important;
  transition: all 0.2s;
}
.about-link-btn:hover {
  background: var(--cool-steel);
  border-color: var(--cool-steel);
  color: var(--dark-teal-2) !important;
}
article.page {
  position: relative;
}
@media (max-width: 900px) {
  .about-wrap {
    display: flex;
    flex-direction: column;
  }
  .about-images {
    order: 2;
    float: none;
    position: static;
    width: 100%;
    flex-direction: row;
    margin: 1.5rem 0 0 0;
  }
  .about-images img {
    flex: 1 1 0%;
    min-width: 0;
  }
}
</style>
<div class="about-wrap">
  <div class="about-images">
    <img src="/images/photography/MomTessMaya.JPG">
    <img src="/images/photography/DadTessMaya.JPG">
  </div>
  <div class="about-text">
    <p>I am a marine biologist with an MSc in Marine Biology from the Universidade do Algarve, where my thesis research explored the influence of SCUBA-based sampling methodologies on estimates of nudibranch abundance, species diversity, and community composition on rocky reefs in Mozambique. I earned my BS in Marine Biology from UC San Diego's Scripps Institution of Oceanography, where field work first hooked me on the world of diving and research. I'm also a scientific diver and divemaster, which keeps me in the water most of the time.</p>
    <p>Outside of research, I love traveling and I am an avid photographer, so here is where I will be sharing a lot of my underwater and travel photography! </p>
    <div class="about-links">
      <a href="/photography/" class="about-link-btn">Browse my photos →</a>
      <a href="/dive-log/" class="about-link-btn">Dive into my dive log →</a>
      <a href="/map/" class="about-link-btn">Explore my map →</a>
      <a href="/species/" class="about-link-btn">Discover my species log →</a>
      <a href="/cv/" class="about-link-btn">Read my CV →</a>
    </div>
  </div>
</div>
<script>
document.querySelectorAll('#main, article.page, .page__inner-wrap, .page__content').forEach(el => {
  el.style.setProperty('max-width', '100%', 'important');
  el.style.setProperty('width', '100%', 'important');
  el.style.setProperty('float', 'none', 'important');
  el.style.setProperty('padding-left', '0', 'important');
  el.style.setProperty('padding-right', '0', 'important');
});
const articlePage = document.querySelector('article.page');
if (articlePage) {
  articlePage.style.setProperty('padding-left', '1.5em', 'important');
  articlePage.style.setProperty('padding-right', '1.5em', 'important');
}
</script>
