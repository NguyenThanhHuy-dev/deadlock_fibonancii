---
title: "Defensive structures: targeting, health, resistances and protection"
summary: "Understand how Guardians, Walkers, Base Guardians, Shrines and the Patron choose their targets, resist damage and protect themselves against long-range attacks and unsupported pushes."
topic: guide
date: 2026-12-23
updated: 2026-12-23
author: "Deadlock Guide"
sources:
  - name: "Game files: npc_units.vdata, build 6947 (December 22, 2026; as cited in the original draft)"
    url: https://github.com/SteamDatabase/GameTracking-Deadlock
  - name: "Deadlock Wiki: Lane Guardian"
    url: https://deadlock.wiki/Lane_Guardian
  - name: "Deadlock Wiki: Walker"
    url: https://deadlock.wiki/Walker
  - name: "Deadlock Wiki: Base Guardian"
    url: https://deadlock.wiki/Base_Guardian
  - name: "Deadlock Wiki: Shrine"
    url: https://deadlock.wiki/Shrine
  - name: "Deadlock Wiki: Patron"
    url: https://deadlock.wiki/Patron
  - name: "Deadlock Wiki: Backdoor Protection"
    url: https://deadlock.wiki/Backdoor_Protection
  - name: "Valve: May 22, 2026 update"
    url: https://store.steampowered.com/news/posts/?appids=1422450&enddate=1779486663&feed=steam_community_announcements
  - name: "Valve: November 29, 2026 update"
    url: https://store.steampowered.com/news/app/1422450/view/680768104678033485
  - name: "Valve: March 6, 2026 update (SteamDB mirror)"
    url: https://steamdb.info/patchnotes/22237208/
  - name: "Valve forums: Guardian re-aggro report (May 21, 2026)"
    url: https://forums.playdeadlock.com/threads/guardian-doesnt-re-aggro-to-someone-attacking-a-friendly-hero.135047/
  - name: "Deadlock Vault: Objectives"
    url: https://deadlockvault.net/map/objectives
  - name: "SenseOS: Deadlock objectives guide"
    url: https://senseos.gg/guides/deadlock/objectives/
  - name: "Deadlock Handbook: objectives (cited in the original draft; not independently accessible)"
    url: https://deadlockhandbook.com/map/objectives/
---

## Order of destruction

Lane Guardian → Walker → Base Guardians → both Shrines → Patron (two phases).

Destroying both Base Guardians in any one lane unlocks the Shrines. Both Shrines must be destroyed before the Patron becomes vulnerable.

## Do defensive structures target you for attacking an enemy hero?

- **Lane Guardian: yes.** If you damage a defending hero while you are within 15 m of their Guardian, it can switch its target (aggro) to you for a few seconds.
- A player reported an issue in Explore Map where the Guardian would not switch back to the same attacker unless another player triggered the rule in between. This is an unconfirmed report, not an established mechanic of live matches.
- **Walker and Base Guardians:** no equivalent hero-aggro rule is documented. They attack enemies within range, but the absence of documentation does not prove that no such rule exists.

## Lane Guardian

| Stat | Value |
| --- | --- |
| Base health | 5,500 |
| Laser | 116 Weapon Damage per second; 34 m range |
| Base Bullet Resist | 10% |
| Listed bounty | 1,375 Souls |

- Normally targets the nearest enemy, subject to the hero-aggro rule above.
- Uses melee attacks against heroes and melee Troopers within about 5 m. Parrying its melee attack stuns it for 2 seconds and prevents further melee attacks for 5 seconds. It can still use its laser once the stun ends.
- Has a separate -25% Bullet Resist modifier against heroes, according to the wiki.
- Its time-based Damage Resist, which does not affect Pure Damage, starts at +50%, reaches 0% at 6:00 and falls to -50% at 12:00. Positive resistance reduces incoming damage; negative resistance increases it.
- The Guardian is invulnerable if no enemy Trooper or hero is within 24 m. This proximity check is separate from the laser's attack range. Long-range hero attacks may also be restricted even when an allied wave is present.
- Shots that hit the brazier count as headshots.

## Walker

| Stat | Value |
| --- | --- |
| Maximum health | 6,000 initially; 9,000 after one other allied Walker is destroyed; 12,000 after both others are destroyed |
| Base Bullet Resist | 35% |
| Total bounty | 3,675 Souls |

When a team's Walker is destroyed, its surviving Walkers gain 3,000 maximum health and receive a heal.

**Attacks**

All of the following attacks deal Spirit Damage.

- **Fire Beam:** deals 2% of the nearest target's maximum health per second.
- **Stomp:** affects enemies within roughly 15 m, dealing 350 damage + 15% of each target's maximum health and stunning them for 2 seconds. The wiki lists a 7-second cooldown, while some other references still list 6 seconds; the current value has not been verified in-game.
- **Rocket Barrage:** launches 6 projectiles dealing 200 damage each on impact. They leave burning ground for 5 seconds, dealing 25 damage per second and reducing Bullet Resist and Spirit Resist by 10%. The barrage has a 10-second cooldown; Stomp can interrupt its 1-second wind-up.

**Defenses**

- Cannot be damaged until its lane's Guardian is destroyed. It is also invulnerable when no attacking enemy is within 22 m.
- Cannot receive headshots.
- Its time-based Damage Resist falls from +65% at the start of the match to -65% at 18:00.
- With multiple enemies within 51 m, the Walker reduces incoming Weapon Damage: 20% with 3 enemies, up to 50% with 6. The exact units counted by this mechanic have not been tested.
- Defending heroes within 28 m of their allied Walker gain 15% Bullet Resist and Spirit Resist.

**Reward:** each enemy Walker destroyed unlocks one additional item slot for the attacking team, up to 3 additional slots.

## Base Guardians

There are two Base Guardians per lane.

| Stat | Value |
| --- | --- |
| Base health | 4,000 each |
| Laser | 116 Weapon Damage per second; approximately 28 m range |
| Base Bullet Resist | 20% |
| Listed bounty | 1,000 Souls (the wiki does not specify whether this is per Guardian or per pair) |

- Their melee attacks cannot be parried, and they cannot receive headshots.
- According to the wiki, they have a separate -25% Bullet Resist modifier against heroes.
- They gain additional Bullet Resist based on the number of attacking heroes nearby: 40% with none, 20% with one and 0% with two or more.
- Destroying a pair permanently speeds up the attacking team's Zipline in that lane, sends out a Zipline-boosted Trooper wave and unlocks the Shrines.

## Shrines

| Stat | Value |
| --- | --- |
| Maximum health | 5,000 each initially; the surviving Shrine increases to 10,000 |
| Base Bullet Resist | 20% |
| Listed bounty | 2,000 Souls |

- Attacking a Shrine from its platform can trigger a delayed defensive attack by the Patron against nearby enemies.
- Shrines cannot take damage sourced from outside their platforms.
- In addition to their base Bullet Resist, Shrines gain 60% additional Bullet Resist when no attacking heroes are nearby. This bonus decreases by 20 percentage points per nearby attacking hero, reaching 0% with three or more.

**Reward:** destroying a Shrine upgrades the corresponding lane's Troopers to Super Troopers (+60% damage, +40% health; they also yield 15% less bounty when killed by enemies). Valve's March 6, 2026 update states that destroying either Shrine also upgrades the middle lane, but the wiki reports inconsistent behavior for that lane. The current middle-lane trigger has not been independently verified.

## Patron

![The Hidden King, one of the two Patrons, in its base](../images/patron-hidden-king.jpg)

![The Archmother, the other Patron, in its base](../images/patron-archmother.jpg)

*The Hidden King and The Archmother. Images: Valve, Deadlock Steam store page.*

### Phase 1

- Base health: 12,000. Maximum health increases by 250 per minute starting at 20:00.
- Regenerates 120 health per second after 20 seconds out of combat, according to the guide data.
- **Laser:** deals 440 Spirit Damage per second plus an additional 5% of the target's health, reduces Bullet Resist and Spirit Resist by 10% and leaves burning ground.

### Phase 2

- After the first phase, the Weakened Patron descends into the pit. It has 12,000 base health and gains 450 maximum health per minute. The precise starting point of this scaling is not confirmed.
- Immune to damage sourced from outside the pit.
- **Damage pulse:** deals 75 Spirit Damage per second to up to 3 nearby enemies.
- **Pit explosion:** has a 15-second cooldown and a 3.5-second wind-up, dealing 300 Spirit Damage plus 20% of the target's health.
- A defending hero who remains in the pit for at least 2 seconds reduces incoming damage to the Patron by 50%. Two or more qualifying defenders make it immune to damage.

Destroying the Weakened Patron wins the match.

The available references do not clearly identify whether the Patron's percentage-based laser and explosion damage uses current or maximum target health.

## Why long-range attacks and pushes without Troopers are ineffective

Three separate defensive mechanics can apply.

**1. Proximity-based invulnerability.** Lane Guardians need an attacking Trooper or hero within 24 m; Walkers require an attacking enemy within 22 m. These are proximity conditions, not weapon attack ranges.

**2. Backdoor Protection.** When the attacking team's Trooper waves have not advanced far enough, protected structures gain 65% Damage Resist against heroes and regenerate damage taken while protected.

| Structure | Backdoor regeneration |
| --- | --- |
| Walker | 65 health per second |
| Base Guardians | 65 health per second |
| Shrines | 65 health per second |
| Patron | 75 health per second |

- For Walkers, an allied Trooper wave must reach the objective to remove the protection. For base structures, advancing at least one attacking lane's Zipline to the enemy base can remove it; Troopers do not necessarily need to stand beside each structure.
- The protection has a 14-second grace period before returning after the removal condition is no longer met, according to the May 22, 2026 update.
- Backdoor regeneration restores damage taken while the protection is active; it restores the structure only up to its health before it took protected damage. The Patron's normal out-of-combat regeneration is a separate mechanic.
- The wiki documents Backdoor Protection for Lane Guardians only in Street Brawl. The original draft cites a 65% game-data entry for Lane Guardians, but that entry alone does not establish that the effect is active in standard matches.

**3. Distance-based Bullet Resist (ranged armor).** The game data cited in the original draft indicates additional Bullet Resist that increases with the attacker's distance, up to 100%, without adding Spirit Resist.

| Structure | Resistance starts increasing at | Maximum resistance at |
| --- | --- | --- |
| Walker | 30 m | 51 m |
| Patron | 25 m | 51 m |

These exact distance thresholds come from the original draft's game-data reference and have not been independently verified against build 6947. They do not override other invulnerability conditions, such as the Weakened Patron's pit restriction.

**How resistances stack:** where multiple separate resistance modifiers apply, they are multiplicative rather than additive. For example, a Walker with -65% time-based Damage Resist and +65% Backdoor Protection takes 1.65 × 0.35 = 0.5775 of the otherwise applicable damage (42.25% less damage), before other relevant modifiers.

## Troopers against structures

The November 29, 2026 update introduced a time-based bonus to Trooper damage against objectives: it scales from +0% at 10:00 to +25% at 30:00. The Patron is excluded from this bonus.

The same update increased the portion of objective bounty allocated to nearby heroes from 25% to 40%. Remaining bounty is shared with the team. The listed objective bounty should not be interpreted as the amount awarded individually to every player.

## Practical tips

- Push a Trooper wave forward before attacking structures behind the Lane Guardians, so that Backdoor Protection can be removed.
- When fighting near an enemy Lane Guardian, damaging a defending hero within 15 m of the structure can draw its aggro. Trading outside that radius avoids this particular trigger, but does not put you outside its laser range.
- Parry a Guardian's melee attack to create a short opening for damage.
- Move closer when shooting a Walker if it is safe to do so; long-range weapon attacks can lose damage to its ranged armor.
- When attacking a Walker, extra players can trigger its group-based Weapon Damage reduction. Coordinate the push rather than crowding the structure unnecessarily.
- When attacking the Weakened Patron, remove defending heroes from the pit to prevent them from reducing or blocking your damage.

## Verification limits

This guide describes standard matches as of late December 2026, not Street Brawl or temporary event-specific mechanics. Official patch notes take precedence over older community descriptions where they conflict.

The original draft cites game files from build 6947 (December 22, 2026) for health, base Bullet Resist, ranged armor, Backdoor Protection and Stomp damage. Public patch notes and wiki entries corroborate many of these values, but the exact raw file for that build and the cited Deadlock Handbook page could not be independently retrieved during this revision. The exact Stomp cooldown, ranged-armor thresholds, middle-lane Super Trooper trigger and some Patron attack formulas remain unverified. Community sources may rely on the same underlying data. No live-match or in-game testing was performed.
