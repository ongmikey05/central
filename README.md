# Central

**My life was spread across too many apps, so I built one dashboard that pulls it together, scores it like a video game and tells me what to do next.**

**[▶ Try the live demo](https://ongmikey05.github.io/central/)** (sample data, works on phone and laptop)

![My Player page: Mikey as a 3D character with an overall rating of 70, nine attributes, a locker room of 10 outfits and a list of ways to earn points](docs/img/player.jpg)

| | |
| --- | --- |
| **What it is** | A private app I use every day for sleep, gym, skin, uni and job applications |
| **Data** | Five automatic feeds: Garmin, Hevy, Gmail, [Skin Diary](https://github.com/ongmikey05/skin-diary) and Tally |
| **Main idea** | Nine areas of my life, weighted by how much they matter, become one overall rating out of 99 |
| **My role** | I came up with the idea, designed it and made the product decisions. I built it in collaboration with AI |

*Screenshots and the demo use made-up data. My real data stays private.*

## Why I built it

I had plenty of data and no answers. My sleep was in Garmin, my lifts were in Hevy, my applications were in Gmail and my goals were in my head. I couldn't tell whether I was getting better, and normal trackers got boring, so I stopped using them consistently.

NBA 2K never has that problem. You pick your player, see one overall rating, find your weakest attribute and go and work on it. I wanted that loop for my real life.

## How it works

![Today page: to-do list, weight against plan, application pipeline, next 7 days, habits and sleep score](docs/img/today.jpg)

1. **Collect.** Sleep, gym sessions, application emails, skin entries and puzzle scores come in on their own. I only log what a device can't, such as my weight and which habits I've done.
2. **Clean.** Daily weigh-ins jump around, so the headline is a 7-day average. It ignores missed days and stays blank with fewer than three readings. Warm-up sets don't count as real lifting.
3. **Score.** Nine areas feed one overall rating out of 99. Daily habits earn points and levels of their own.
4. **Act.** Goals and deadlines become one to-do list, sorted by date, and emails that need a reply are flagged.

![How it works page: five feeds, cleaned, scored, then turned into a next step](docs/img/how.jpg)

### Designing the score

The rating took the most thought. I wanted a number that one good day couldn't inflate.

| Decision | Reason |
| --- | --- |
| Nine areas share 39 points on top of a base of 60 | 60 + 39 = 99, so a 99 needs every area full |
| A graduate job is worth 10 points, whiter teeth are worth 1 | Effort should go where it matters most |
| The rating can rise 0.3 a day at most | Progress has to be earned over months |
| It can drop, but only 0.1 a day | A bad day shouldn't make me want to quit |

The rules are in [`docs/model.js`](docs/model.js). You can move each attribute in the demo and watch where the score heads.

## The design

**NBA 2K gave me the structure.** The loading screen puts the player front and centre on a dark, clean background. MyPlayer turns a person into attributes you can build. I kept that feeling and used it for real goals.

**Y2K racing games gave me the attitude.** Tracksuits, wraparound glasses, chrome and the energy of picking your car before a race. Two of the outfits come straight from that era.

**The rest is a serious dashboard.** I compared eight layouts before choosing this one. Then I kept cutting: fewer colours, fewer words and less repetition.

## Getting the face right

The character is a 3D model of me, built from measurements of my own photos. It took more versions than anything else in the project.

The first ones looked like someone else. Close wasn't good enough, because the whole idea depends on seeing *me* level up.

- **Pushing the chin forward** to fix a weak jawline made the side profile worse. The fix was to change the whole jaw shape instead.
- **Colouring the hair fade in blocks** left bald patches, so it was redone pixel by pixel.
- **A shadow stuck to one cheek** turned out to be painted into the skin texture. Now the light follows whoever is looking.

What finally worked was changing how I gave feedback. "It looks wrong" got me nowhere. So I had more than 25 numbered versions made, compared them side by side, changed one thing at a time and gave exact measurements: nose 2% smaller, face 0.5 cm shorter, lower face in by 0.1 cm.

I also built a second character in a PlayStation 2 style, then dropped it because the app didn't need two.

## The clothes

![Ten outfits on the 3D character, from a pink zip hoodie to a red racing suit](docs/img/outfits.jpg)

Fashion is how I express myself, so the character had to dress like me. He has 10 outfits. Most copy clothes I own and wear, down to where the hem sits and how the denim is stitched. He changes every day and never wears the same one twice in a row.

![Accessories close up: glasses, goggles, caps, chains, gloves, a watch, boots, basketball shoes and loafers](docs/img/pieces.jpg)

The accessories do as much work as the clothes. Each look gets its own pieces, like picking your gear before a game: which chain sits with which neckline, wrap glasses for the racer, a watch with the henley. In the demo, the locker room lets you try every outfit and see its pieces up close.

Getting clothes right trained the same eye I use on data: small details decide whether people believe the whole thing.

## What it changed for me

- **Less manual logging.** Sleep, gym and puzzle scores arrive on their own.
- **Faster applications.** Every role, date, email and document is in one place.
- **More consistent routines.** Points and a streak give me a reason to finish the day's habits.
- **Clearer decisions.** I open one page and know what matters today.

## The same thinking at work

| In Central | In a business |
| --- | --- |
| One rating from nine weighted areas | A scorecard for accounts, suppliers or teams |
| Application pipeline by stage | A sales funnel that shows where deals stall |
| Weight against plan | Actuals against budget or forecast |
| Five feeds in one view | One source of truth instead of five spreadsheets |
| Points for today's habits | Daily actions tied to a team's targets |

The process carries over too: find the real problem, agree what "good" looks like, automate the repetitive parts, and keep refining until it gets used every day.

## Built with

| Area | Approach |
| --- | --- |
| Private app | HTML, CSS and JavaScript with a synced database, on phone and laptop |
| 3D character | three.js, with a model shaped from photo measurements |
| Data feeds | Read-only links to Gmail and Hevy, plus scheduled imports from Garmin, Skin Diary and Tally |
| This demo | Plain HTML, CSS and JavaScript with no frameworks, trackers or saved data |

**What's different in the demo:** it is a smaller version with four pages. All data and company names are invented, attributes are set with sliders, and the character is shown as still pictures. The full 3D model of my face stays private.

To run it yourself:

```bash
cd docs && python3 -m http.server 8000
```

Then open http://localhost:8000.

## Credits

Designed and directed by **Mikey Ong**, and built in collaboration with AI (Claude by Anthropic).
[LinkedIn](https://www.linkedin.com/in/mikeyong0) · [More projects](https://github.com/ongmikey05)

Fonts: Manrope and Syne, under the SIL Open Font License ([licences](docs/fonts/LICENSES.txt)). NBA 2K is an inspiration only: this project isn't connected to it and uses none of its artwork. Please don't reuse the pictures of my character.
