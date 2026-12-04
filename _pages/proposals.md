---
layout: page
title: Projects and Proposals
permalink: /proposals/
description: Research and applied projects available for students.
nav: true
nav_order: 3
---

{% assign proposals = site.data.proposals.sections %}
{% assign total = 0 %}
{% for section in proposals %}
{% assign total = total | plus: section.items.size %}
{% endfor %}

<div class="proposals">
  <div class="proposals-intro">
    <p>
      {{ total }} open projects for thesis and internship students, from research on human motion to applied work with start-ups.
      Open a card to read what you would do, then write to me.
    </p>
    <nav class="proposals-jump" aria-label="Project areas">
      {% for section in proposals %}
        <a class="accent-{{ section.accent }}" href="#{{ section.id }}"><i class="fa-solid fa-{{ section.icon }}"></i> {{ section.title }} <span>{{ section.items.size }}</span></a>
      {% endfor %}
    </nav>
  </div>

{% for section in proposals %}
    <section class="proposals-section accent-{{ section.accent }}" id="{{ section.id }}">
      <header class="proposals-section__header">
        <span class="proposals-section__icon"><i class="fa-solid fa-{{ section.icon }}"></i></span>
        <div>
          <h2>{{ section.title }}</h2>
          <p>{{ section.description }}</p>
        </div>
      </header>

      <div class="proposals-grid">
        {% for item in section.items %}
          <article class="proposal-card">
            <div class="proposal-card__icon"><i class="fa-solid fa-{{ item.icon }}"></i></div>
            <ul class="proposal-card__tags">
              {% for tag in item.tags %}
                <li>{{ tag }}</li>
              {% endfor %}
            </ul>
            <h3>{{ item.title }}</h3>
            <p class="proposal-card__summary">{{ item.summary }}</p>
            <details class="proposal-card__details">
              <summary>What you will do</summary>
              <p>{{ item.details }}</p>
            </details>
            {% capture subject %}Project proposal: {{ item.title }}{% endcapture %}
            <a class="proposal-card__cta" href="mailto:{{ site.data.socials.email }}?subject={{ subject | uri_escape }}">
              <i class="fa-solid fa-envelope"></i> I'm interested
            </a>
          </article>
        {% endfor %}
      </div>
    </section>
{% endfor %}
</div>
