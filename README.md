# Central

**A full web app I built by directing AI agents. It pulls my scattered data into one place, scores my progress like a video game and saves me an estimated 3+ hours a week.**

**[▶ Try the live demo](https://ongmikey05.github.io/central/)** (sample data, works on phone and laptop)

![My Player page: Mikey as a 3D character with an overall rating of 70, nine attributes, a locker room of 11 outfits and a list of ways to earn points](docs/img/player.jpg?v=5)

| **3+ hours** | **5 sources** | **9 goals** | **344 roles** | **150+ updates** |
| :---: | :---: | :---: | :---: | :---: |
| saved a week (my estimate) | connected automatically | in one score out of 99 | tracked across 209 companies | shipped in three weeks |

I came up with the idea, designed it and owned every product decision. AI agents wrote the code to my direction. I use the app every day for sleep, gym, skin, uni and job applications.

*Screenshots and the demo use made-up data. My real data stays private.*

## Why I built it

I had plenty of data and no answers. My sleep was in Garmin, my lifts were in Hevy, my applications were in Gmail and my goals were in my head. I couldn't tell whether I was getting better, and normal trackers got boring, so I stopped using them consistently.

NBA 2K never has that problem. You pick your player, see one overall rating, find your weakest attribute and go and work on it. I wanted that loop for my real life.

## Where the 3+ hours come from

These are my own estimates of what I used to do by hand each week.

| Job | Before | Saved a week |
| --- | --- | ---: |
| Job admin | Finding roles, checking dates, sorting emails and files | 1.5 hours |
| Logging | Typing in sleep, gym, skin and puzzle scores | 45 min |
| Planning | Working out what to do each day | 45 min |
| Checking apps | Opening each one to see where I stood | 30 min |
| **Total** | | **3.5 hours** |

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

## How I directed AI

Anyone can ask AI for an app. Getting one that I'd use every day took managing AI like a team.

- **Clear briefs.** Each piece of work started with what I wanted, what it should look like and how I'd know it was done.
- **Several agents at once.** One chat worked on the character while others worked on the dashboard and data feeds, and each had to merge its changes safely.
- **Independent reviewers.** Before big changes went out, separate AI agents that hadn't seen the work tested it, scored it and listed the faults to fix. The case study and demo you're reading went through that too.
- **Measured feedback.** I learned to say "0.5 cm shorter" instead of "it looks off".
- **The right model for the job.** A small, cheap model handles the daily imports. Stronger models handle design and code.
- **Shared memory.** Design rules and handover notes are written down, so a new agent picks up where the last one stopped.

## The design

**NBA 2K gave me the structure.** The loading screen puts the player front and centre on a dark, clean background. MyPlayer turns a person into attributes you can build. I kept that feeling and used it for real goals.

**Y2K racing games gave me the attitude.** Tracksuits, wraparound glasses, chrome and the energy of picking your car before a race. Three of the outfits come straight from that era, led by Inazuma (lightning), a grey and cobalt race team set, with Shippu (gale) and the PS2 leather set behind it.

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

![Eleven outfits on the 3D character, led by the grey and cobalt Inazuma race set](docs/img/outfits.jpg)

Fashion is how I express myself, so the character had to dress like me. He has 11 outfits. Most copy clothes I own and wear, down to where the hem sits and how the denim is stitched. He changes every day and never wears the same one twice in a row.

![Accessories close up: glasses, goggles, caps, chains, gloves, a watch, boots, basketball shoes and loafers](docs/img/pieces.jpg)

The accessories do as much work as the clothes. Each look gets its own pieces, like picking your gear before a game: which chain sits with which neckline, goggles for Inazuma, a watch with the henley. In the demo, the locker room lets you try every outfit and see its pieces up close.

Getting clothes right trained the same eye I use on data: small details decide whether people believe the whole thing.

## What it changed for me

- **3+ hours back a week.** Sleep, gym and puzzle scores arrive on their own, and planning starts from one page.
- **Faster applications.** 344 roles, with their dates, emails and documents, are in one place.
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
| Data feeds | Read-only links to Gmail and Hevy, plus scheduled imports from Garmin, Skinseed and Tally |
| This demo | Plain HTML, CSS and JavaScript with no frameworks, trackers or saved data |

**What's different in the demo:** it is a smaller version with four pages. All data and company names are invented, attributes are set with sliders, and the character is shown as still pictures. The full 3D model of my face stays private.

To run it yourself:

```bash
cd docs && python3 -m http.server 8000
```

Then open http://localhost:8000.

## Credits

Created, designed and directed by **Mikey Ong**. Built in collaboration with AI (Claude by Anthropic).
[LinkedIn](https://www.linkedin.com/in/mikeyong0) · [More projects](https://github.com/ongmikey05)

Fonts: Manrope and Syne, under the SIL Open Font License ([licences](docs/fonts/LICENSES.txt)). NBA 2K is an inspiration only: this project isn't connected to it and uses none of its artwork. Please don't reuse the pictures of my character.
