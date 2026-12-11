---
permalink: /
title: "Ramyad's Website"
redirect_from:
  - /about

feature_row:
  - title: "Workshop Co-Chair"
    excerpt: "SPICE: Sparsity, the Key Ingredient from HPC to Efficient LLMs; MICRO 2025 & 2026."
    url: "https://spice.cs.umd.edu/"
    btn_label: "Workshop"
  - title: "Invited Talk"
    excerpt: "On-Device Computing: Rain AI's Mission for Energy-Efficient AI Hardware; UCI IAP Workshop, 2024."
    url: "https://vimeo.com/showcase/10699125?video=943465496"
    btn_label: "Watch"
  - title: "PhD Research"
    excerpt: "Guidelines navigating hardware-software trade-offs for next-gen edge devices; 2014--2021."
    url: "/files/overview-website.pdf"
    btn_label: "Overview"
  - title: "Undergrad Research Demos"
    excerpt: "Working closely with 40+ talented undergraduates, resulting in several publications and interactive demos."
    url: "https://sites.gatech.edu/hparch/undergraduate-research/"
    btn_label: "Demos"
---
### [About Me]({% link _pages/about.md %})

I am passionate about unraveling and mastering the complexities of diverse domains. My approach is holistic, integrating various disciplines to craft innovative and comprehensive solutions.  

Currently, I am a Principal LLM Performance Architect at [Volantis Semiconductor](https://volantissemi.ai/), where I work at the intersection of LLM performance, systems, and next-generation hardware to build ambitious new infrastructure for frontier AI. Previously, I was part of the architecture team at [d-Matrix](https://www.d-matrix.ai/), focusing on distributed LLM inference and memory-centric accelerator design. Learn more about me [[here.]]({% link _pages/more_about_me.md %})


### [Last Entries]({% link _pages/entries.md %})
<ul class="entry-list">
{% assign sorted_pages = site.pages | sort: 'date' | reverse %}
{% assign entry_count = 0 %}
{% for entry in sorted_pages %}
  {% if entry.path contains 'entries' and entry.name != 'entries.md' %}
    {% if entry_count < 3 %}
      <li><span class="entry-list__date">{{ entry.date | date: "%m.%Y" }}</span> <a href="{{ entry.url | relative_url }}">{{ entry.title }}</a></li>
      {% assign entry_count = entry_count | plus: 1 %}
    {% endif %}
  {% endif %}
{% endfor %}
</ul>

### [Selected Work]({% link _pages/portfolio.md %})
{% include selected-work.html %}
