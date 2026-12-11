---
permalink: /entries/
title: "Entries"
redirect_from:
  - /entries
  - /posts
  - /blogs
---

<ul class="entry-list">
{% assign sorted_pages = site.pages | sort: 'date' | reverse %}
{% for page in sorted_pages %}
    {% if page.path contains 'entries' and page.name != 'entries.md' %}
    <li><span class="entry-list__date">{{ page.date | date: "%m.%Y" }}</span> <a href="{{ page.url | relative_url }}">{{ page.title }}</a></li>
    {% endif %}
{% endfor %}
</ul>


