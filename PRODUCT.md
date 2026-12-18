# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack
React + Vite (user's choice). Replaces the earlier static HTML/CSS/JS draft (index.html, css/, js/), which is only a throwaway first pass.

## Users
Primary: the person grading the assignment, who needs to see a clear structure and a finished build. Underlying visitor the page is written for (inferred from the reference site, not yet confirmed): a pet owner who needs to hand over or adopt an animal and wants to reach a nearby center.

## Product Purpose
Assignment: a detail page that introduces an animal protection center. Confirmed with the user: the subject is the organization on kanimal.org (한국 동물보육원 연합회, run by 유한회사 애니멀코퍼레이션, the same company as the job posting), and the page must carry the content a detail page needs (about, activities, services, process, adoption, contact), not only a directory. The reference is kanimal.org (Korea Animal Care Center, 한국 동물보육원 연합회). The link given in the assignment reads as a homepage, so the plan is to build a detail page modelled on that homepage first, then add child pages for each region's actual animal protection centers.

## Positioning
Not decided. The page is derived from the reference site's structure, not copied from it.

## Operating Context
Reference structure (observed on kanimal.org, 2026-12-18):
- Homepage: hero slogan, "전국 77개 지부", region picker (서울, 경기, 인천, 충청, 강원, 경상, 전라, 제주), six service cards (입소·증여, 입양, 동물 등록 조회, 호텔링, 실종동물 제보, 사체 수거), story links, rescue/detective team section, 24h KakaoTalk consult.
- Detail page (입소안내): hero, empathy copy, per-species intake consult (dog, cat, rabbit, turtle, parrot, small animals), law guidance, 3 trust points, 3-step service, 5-step intake process, intake-reason stats, branch network, FAQ (6), fee check, consult CTA.
- Regional branch addresses and phones are published on the site's 호텔링 pages by region.

## Capabilities and Constraints
- Build order: 1) a detail page based on the homepage, 2) child pages per region listing real centers.
- Real regional center data is required, not invented. Data source is not yet decided (the reference site's branch list vs public shelter registries).
- Individual 010 mobile numbers of branches appear on the reference site. Do not copy them into the page; link to the source instead. Name, region and district-level location are fine.
- Do not present the page as the reference organization's own site. Credit the source of every real data point.
- Open: exact assignment brief, required sections, deadline, submission format.

## Evidence on Hand
- Scraped copy and structure of kanimal.org (homepage, 입소안내) in this session; not stored in the repo.
- No photos, logos, or supplied center materials in the project folder. Do not fabricate testimonials, statistics, or photos.

## Brand Commitments
Visual direction pinned by the user (2026-12-18): similar mood to kanimal.org, meaning white ground, blue (#005CA1) as the main color, deep red (#9E1B1B) as accent, soft rounded forms. Not the earlier flyer look. Avoid very heavy display type. Images are authored SVG illustrations until real photos are supplied.

## Product Principles
- Structure follows the reference's detail-page flow: reassure, explain, show the process, answer questions, then offer a way to contact.
- Every center shown is real and sourced; nothing invented about it.
- Plain Korean copy written for someone in a stressful situation, no marketing filler.

## Accessibility & Inclusion
Keyboard focus visible, text contrast at least 4.5:1, reduced motion respected, usable on a phone.
