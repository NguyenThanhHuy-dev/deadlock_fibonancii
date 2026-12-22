---
title: "Soul Urn: spawn timing, delivery and contesting"
summary: "Spawn timing, carrying and delivering the Soul Urn, rewards and tips for contesting."
topic: guide
date: 2026-12-22
updated: 2026-12-22
author: "Deadlock Guide"
sources:
  - name: "Steam: Minor Update 06-30-2026"
    url: https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1836506165563227
  - name: "Steam: Minor Update 07-09-2026"
    url: https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1836506165584438
  - name: "Steam: 11-21-2025 Update"
    url: https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1816849002015766
  - name: "Original draft reference: game data build 6916 (not re-fetched)"
    url: https://api.deadlock-api.com
  - name: "Deadlock Handbook: Soul Urn"
    url: https://deadlockhandbook.com/souls/soul-urn/
  - name: "Simlocks: Soul Urn"
    url: https://simlocks.info/map/urn/
  - name: "Deadlock Item Builder: Spawn timers"
    url: https://deadlockitembuilder.com/timers
  - name: "Valve — 21/11/2025, ground Souls and permanent buffs"
    url: https://forums.playdeadlock.com/threads/11-21-2025-update.90383/
  - name: "Valve — 30/06/2026, Soul Urn, troopers, Rejuvenator"
    url: https://store.steampowered.com/news/posts/?appids=1422450&enddate=1782840135&feed=steam_community_announcements
  - name: "Valve — 26/11/2026, official announcement text (Steam Community)"
    url: https://steamcommunity.com/app/1422450/announcements/
  - name: "Valve — 26/11/2026, full patch text mirror"
    url: https://deadlockstattracker.com/patch-notes/steam-680768104678032838/minor-update-11-26-2026
  - name: "Valve — 09/07/2026, SteamDB mirror"
    url: https://steamdb.info/patchnotes/24133845/
  - name: "Community wiki — Soul Urn, updated 06/12/2026"
    url: https://deadlock.wiki/Soul_Urn
  - name: "Mobalytics — Soul Urn, updated 10/10/2026"
    url: https://mobalytics.gg/deadlock/guides/soul-urn
  - name: "Deadlock.gs — game-data changelog, accessed 22/12/2026"
    url: https://deadlock.gs/changelog/
  - name: "Valve — 10/12/2026, winter update"
    url: https://store.steampowered.com/news/app/1422450/view/708916870625886389?l=vietnamese
---

## What is the Soul Urn?

The Soul Urn is an objective separate from the Unstable Rift. A hero carries it from one side of the map to the opposite drop-off to earn Souls and permanent stat buffs.

## Spawn timing and locations

- First spawn at 10:00, then at five-minute intervals (15:00, 20:00, ...).
- According to the wiki and a guide published after the map rework, the first Urn spawns on York (yellow), then alternates with Greenwich (green).
- The Urn takes about 12.5 seconds to land. Once it has landed, pick it up with light or heavy melee.
- If the previous Urn is still being carried when the next interval arrives, the next spawn is delayed until it is delivered or expires (community wiki).

## Carrying the Urn

- The courier cannot Parry or voluntarily drop the Urn. The wiki and an independent guide also report that map Ziplines and Teleporters are unavailable.
- Light or heavy melee hits, stuns or death drop the Urn at the courier's location. NPC melee is also reported to cause a drop. Passing through the Doorman's Doors or using Mirage's Traveler drops it as well.
- The courier gains +2 m/s move speed, +1 stamina, +25% stamina recovery and +10% dash distance; the wiki additionally reports 100% slow resistance and a 15 m/s move speed cap.
- The trailing team has a bonus Soul reward. Historically, the May 28, 2026 patch granted the trailing courier +35% Bullet Resist and +35% Spirit Resist personally; June 30 made the bonuses scale linearly to full value at a 15% net worth deficit. The July 9, 2026 patch reduced the extra trailing-team courier sprint bonus from 7 to 5 m/s. The current trailing courier's Bullet/Spirit Resist and actual extra mobility values have not been reverified. Do not confuse them with the Unstable Rift area buff removed on November 30, 2026.

## Delivery and rewards

- Reaching the correct drop-off completes delivery immediately. Base value is set when the Urn spawns: 250 + 70 Souls per match minute (950 at minute 10), excluding the trailing-team bonus. The November 26 patch adjusted comeback Souls generally and introduced redirection of part of the bonus to the two poorest allies in some circumstances.
- After 45 seconds from pickup, the Urn's value starts decreasing over the next 45 seconds; it expires at zero.
- Souls emerge as orbs and can be denied by enemies. According to the wiki, undenied Souls go to the courier; an orb secured by an ally is split 50/50 between that ally and the courier. The current orb count (reported as 10) has not been reverified.
- The courier receives **four random permanent stat buff awards**, not four fixed buff types. Possible stats are fire rate, maximum ammo, cooldown reduction, weapon damage, maximum health, Spirit Power, Bullet Resist, Spirit Resist, move speed and ability range. The wiki lists these types; the exact distribution and values have not been directly reverified.
- If untouched for three minutes, the Urn starts slowly walking toward the drop-off and can still be picked up on its way.

## What can enemies detect?

Carrying the Urn does not automatically reveal the courier's position on the minimap; normal hero visibility rules still apply. The Urn speaks about every six seconds, and nearby opponents can hear it.

## Run it or contest it? (suggestions)

- Prioritize it when lanes are pushed, enemies are away or respawning, and a safe delivery route within about 45 seconds is available.
- Consider trading it for a Walker or a strategically more valuable objective.
- Arrive roughly 30 seconds early if your team plans to contest. Choose a mobile courier; assign allies to escort, protect against melee and stuns, and clear troopers en route.
- To stop an enemy courier, listen for the Urn, control the route or drop-off, and use melee or stuns. If the enemy delivers it, consider denying the orbs when safe.

## Evidence

Core mechanics: June 30 and July 9, 2026 patches; permanent stats: November 21, 2025 and November 26, 2026 patches. Location, 12.5-second descent, mobility restrictions, orb sharing and buff list: the community wiki (December 6, 2026) and Mobalytics (October 10, 2026) where applicable. No live match testing was conducted; trailing courier resistances, orb count and teleport interactions particularly need testing.
