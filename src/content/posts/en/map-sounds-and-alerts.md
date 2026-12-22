---
title: "Map sounds and alerts: what is confirmed"
summary: "Bell Tower, Sinner's Sacrifice, Soul Urn, footstep icon and crouch-walking checked against public sources."
topic: fact-check
date: 2026-12-22
author: "Deadlock Guide"
items: [stalker]
sources:
  - name: "Game files, build 6916, 2026-12-20 (GameTracking-Deadlock)"
    url: https://github.com/SteamDatabase/GameTracking-Deadlock
  - name: "Steam: Gameplay Update 05-22-2026 (official)"
    url: https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1833334318572828
  - name: "Steam: Minor Update 06-30-2026 (official)"
    url: https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1836506165563227
  - name: "Steam: Minor Update 07-09-2026 (official)"
    url: https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1836506165584438
  - name: "Deadlock Wiki: Cursed Apple (edited 2026-12-20)"
    url: https://deadlock.wiki/Cursed_Apple
  - name: "Deadlock Wiki: Sinner's Sacrifice (edited 2026-11-27)"
    url: https://deadlock.wiki/Sinner%27s_Sacrifice
  - name: "Deadlock Wiki: Soul Urn (edited 2026-12-06)"
    url: https://deadlock.wiki/Soul_Urn
  - name: "Deadlock Handbook: jungle farming (guide, updated 2026-11-30, also uses the wiki)"
    url: https://deadlockhandbook.com/souls/jungle-farming/
  - name: "Deadlock item data via api.deadlock-api.com (fetched 2026-12-22)"
    url: https://api.deadlock-api.com
---

Each claim has an evidence level: **official** (Valve patch notes), **game data** (files shipped with the game, build of 2026-12-20), **wiki + independent source**, **wiki only** or **unverified**. We have **not** tested any of them in a match.

## Looting the Bell Tower alerts everyone: confirmed

- The bell is heard across the whole map. **Game data:** the Chinatown bell sound has no distance limit and lasts about 14s.
- Damaging the breakables or Sinner's Sacrifices at the top rings it. **Wiki + independent source** (wiki, 2026-12-20; Deadlock Handbook, 2026-11-30, which also draws on the wiki).
- It rings at most once every 30 seconds. **Wiki only.**

## Sinner's Sacrifice is noisy: confirmed, but only nearby

- **Game data:** the machine has idle, active and destroyed sounds. The idle loop fades with distance and is cut off at 2000 game units (about 51m).
- It ticks after being hit and counts up in the Jackpot minigame. **Wiki only** (2026-11-27).
- We found nothing saying a machine outside the Bell Tower alerts the whole map.

## Soul Urn alerts and map visibility: partly confirmed

- Nearby players hear the Urn talk, and it was made louder and longer range. **Official** (2026-06-30, 2026-07-09). **Game data:** the Urn voice setting reaches 3500 units (about 89m).
- It talks every 6s. **Wiki only.**
- The runner is no longer revealed just for carrying it. **Official** (2026-06-30).
- The area around the delivery point reveals heroes, the runner included. **Official** (2026-05-22) and **game data** (20m radius).
- An unclaimed Urn starts walking after 3 minutes and can be tracked on the minimap. **Wiki only** (2026-12-06).
- What each team sees on the minimap at spawn and pickup: **unverified**.

## Footstep sound icon: unverified

We found no source saying what triggers it, or whether allies, troopers or breakables show it, and no clearly named file for it in the game data. **Game data:** footsteps can be quieted, and Stalker cuts your footstep sound distance by 50%.

## Crouch-walking silences footsteps: unverified

We found no source saying so. The game has a "footsteps quieted" state, but we could not find anything showing that crouching turns it on. Test it with a friend before relying on it.
