---
title: "SVG Animaties"
description: "2D animaties die in een browser afgespeeld kunnen worden."
tags:
  - Python
svg: /svgs/project-07-teaser.svg
image: 
image_alt: "Illustration of Project One"
lang: nl
translation_key: project-07
permalink: /nl/projects/project-07/
author_profile: true
classes: wide
started: 2026-09-01
order: 3
---

<span style="color:#999999">&#91;<i>Deze pagina is alleen beschikbaar in het Engels.</i>&#93;</span>

When I first started making animations using python, the process involved creating each frame by manipulating pixel values in a color array and then combining these frames into a GIF. Not only was this process very slow, it also took up an excessive amount of storage. An uncompressed 300x300 pixel GIF which lasts 3 seconds at 50 frames per second takes up 40,500 kB. By comparison, the two SVG animations shown below, together take up less than 50 kB. They can be generated almost instantly and render in real-time in any browser.

With these benefits in mind, I started working on a Python program that can generate animated SVGs. All animations on this website, including the teasers on the [project overview]({{ '/nl/projects' | relative_url }}), were generated using this program.

{% include image-row.html max_height="300px" images="/assets/images/vec-07-01.svg,/assets/images/vec-07-02.svg" %}  

The two animations shown above were inspired by the [dragon curve](https://en.wikipedia.org/wiki/Dragon_curve).