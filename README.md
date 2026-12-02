# Galactic Keystroke

A Galaga-style typing shooter for keyboard enthusiasts. Letters fly in as words, you shoot them by typing, and the game quietly finds the key transitions (bigrams) you are slow or sloppy at and drills them. It knows your real keyboard: Go60, Glove80, Corne, Voyager, a standard 60%, or your own MoErgo/ZMK layout.

**Play:** https://moosylog.github.io/galactic

---

## Contents
1. [Quick start](#quick-start)
2. [The start screen](#the-start-screen)
3. [How to play](#how-to-play)
4. [Reading the screen](#reading-the-screen)
5. [The keyboard panel](#the-keyboard-panel)
6. [Waves, bosses and bonuses](#waves-bosses-and-bonuses)
7. [Health and score](#health-and-score)
8. [Difficulty levels](#difficulty-levels)
9. [Settings](#settings)
10. [Controls](#controls)
11. [Training and progress](#training-and-progress)
12. [Words](#words)
13. [Tips for beginners](#tips-for-beginners)
14. [Questions and troubleshooting](#questions-and-troubleshooting)
15. [Your data](#your-data)
16. [For developers](#for-developers)
17. [Credits and licence](#credits-and-licence)

---

## Quick start
1. Open the game. On your first visit a short **How to play** screen appears once.
2. (Optional) Open the game with a [startup switch](#startup-switch-launch-straight-into-your-keyboard) such as `?kb=voyager` to start on your keyboard. On the title screen pick a **division** (Beginner, Academy, Contender or Apex). Your current hardware and layout are shown in the line above it. Click that line to change them.
3. Press **Enter** (or click PLAY). A coin drops and the game starts.
4. Type the first letter of a word, then finish it in order. Keep your **health** above zero. Press **Esc** to pause.

---

## The start screen

The start screen is split into four small screens, so nothing needs scrolling.

| Screen | What it is for | How to open |
|---|---|---|
| **Title** | Pick a division and press PLAY. The line above the division buttons shows your hardware, layout and division. | Starts here after the first visit |
| **Hall of fame** | Your all-time high, your last 10 runs, and a progress card with your rank, Bronze/Silver/Gold pairs and focus keys. | **H** or the link |
| **Setup** | Three tabs: Keyboard, Display and Data (see Settings). | **S** or the link |
| **How to play** | Three short cards. Shown automatically on the first visit only. | **?** or the link |

**Insert coin.** The blinking *INSERT COIN* line is flavour only. Pressing **Enter** (or PLAY) drops a coin with a short sound and starts the game a moment later. There is nothing to earn or spend, and no extra step. The same Enter key starts a new game from the end screen.

**Menu music.** A short, upbeat tune starts as soon as the game loads if your browser allows sound. Most browsers block sound until you press a key or click, so a small *PRESS ANY KEY OR CLICK FOR SOUND* hint shows and the tune starts on your first key or click. It stops the moment you press Enter or PLAY. It follows the Music setting under Setup, Display.

**Menu animation.** Stars, falling letters and a little ship play behind the menu. You can switch this off under Setup, Display. It is also off automatically if your system asks for reduced motion.

---

## How to play

1. **Words arrive as letters.** Each word flies in as a group of letters and settles into a row near the top. Every word in a wave starts with a different letter.
2. **Choose a word** by typing its first letter. The word helper, one fixed row just above the keyboard line, shows every word in the same order all the time, with first letters in green.
3. **Finish it in order.** Once you have started a word you are *locked on*: only its next letter counts. If letters of your word fall past the line, you simply carry on from the next letter still on screen. The locked word is shown large with your progress.
4. **A wrong key is a mistake**, not a switch. It breaks your combo and lowers your accuracy, but you keep your word and can carry on.
5. **Letters that reach the danger line cost you health.** After a short grace period the letters of a word dive together, swooping toward the line above the keyboard. Finish the word before they land.
6. **Clear all words** to start the next wave. Every 5th wave is a boss.

You can only start a word from its first letter, and you cannot jump between words in the middle. That is what makes the game train real typing and not just letter spotting.

---

## Reading the screen

| Part | What it shows |
|---|---|
| **Status bar** | Score, **HI** (your best run so far; it turns yellow and follows your score once you pass it), wave/sector, combo, words per minute, accuracy, **HEALTH** and the **EMP** charge bar. |
| **HEALTH** | Starts at 100%. Shown as ship icons (one per 20%) plus the percentage. Reaching 0 ends the run. |
| **EMP bar** | Fills as you hit letters and earn bonuses. When full it glows and **Enter** detonates it (see [Waves, bosses and bonuses](#waves-bosses-and-bonuses)). |
| **Word helper** | All current words in **one fixed row**, always in the same order (the order they appeared), so a word never jumps to a different place. Each word also keeps its spot after its neighbours are finished, and when a snake splits. Words that arrive while others are still on screen go into free space, or a second line above, so nothing jumps. Before you start a word, first letters are green. Once locked, your word gets a green box, finished letters fade and the next letter glows, while the other words dim. Golden words are gold. |
| **Danger line** | The horizontal line above the keyboard. A letter that crosses it costs health. |
| **Keyboard panel** | Your real layout. See below. |
| **Pop-up messages** | Short notices such as WAVE, FOCUS, CLEAN, BLAZING, COMBO, BOSS CHARGING, SHIELD READY. |

---

## The keyboard panel

The panel at the bottom of the screen mirrors the layout you chose. Letters dive toward their own key, and your lasers fire from the key you press.

- **Blue keys** are left hand, **pink keys** are right hand. Hands come from the layout itself, not from screen position.
- **A white glow marks the next key to press.**
  - Before you start a word, it marks the first letter of every word.
  - While you are typing a word, it marks that word's next letter.
  - During a boss, it marks the boss's next letter.
  - This teaches finger positions, especially on a custom layout.
- **A yellow dot marks your focus keys:** the keys that belong to your weakest bigrams right now. It shows what the game is currently training.
- **A stronger pink flash** on a key means a diving letter is heading for it.
- **Stolen keys stay visible, gray and locked.** When a boss captures keys after a mistake, they fly off to the boss, but the keyboard keeps a gray ghost of each one: a dashed outline, a small padlock and a dimmed letter. You still need to see where they are, because they are exactly the keys you need to practice. While the practice words run, the dashed outline pulses amber and the white *next key* glow still works on them. Win the keys back and they return, glowing yellow (dual fire). The legend above the danger line changes to say so.
- **A small legend** in the right corner above the danger line explains the glow and the dot: *WHITE GLOW = NEXT KEY, YELLOW DOT = FOCUS KEY*.

**Keyboard Size** (Setup, Display tab; remembered between visits):

| Size | Share of screen height | Notes |
|---|---|---|
| Small | 20% | Most room for the playfield. Keys are small. |
| **Compact** | **28%** (default) | A good balance. |
| Large | 40% | The original size. |

A smaller panel gives letters more room to fall, so the game is a little easier. Letters are given less time to reach the line on Large.

---

## Waves, bosses and bonuses

**Normal waves.** One word in waves 1 to 4, two in waves 5 to 8, three from wave 9 (a fourth for players averaging 90+ WPM). Words enter from the sides or top in one of six random patterns (loop, spiral, pincer, snake, arc, figure-eight), settle in their own rows, and later dive in S-curves.

**Focus waves.** Every third wave is themed on one of your weak bigrams. The wave announces it ("FOCUS: TH"), and the words contain that pair. In other waves, about a third of the words also contain your weakest or suspected-weak bigrams.

**Centipede waves** (every 4th wave from wave 2: waves 2, 6, 14, 22, 26 and so on; boss and Challenge waves are never Centipede waves). The usual number of words crawl down the screen as snakes, zig-zagging across and dropping a row at each edge, and they **speed up with every row**, like the arcade game. Type each one from its **head** (the first letter, ringed in yellow).
- **A slip splits the snake.** A wrong key cuts the remaining letters in two: the front part speeds up and the rear part slows down. Each part is now its own shorter word, so you can finish either first.
- **Mushrooms.** Every snake letter you shoot leaves a pink mushroom. They are harvested when the next wave starts for 20 points each.
- A letter that reaches the danger line costs health, as in any other wave.

**Challenge Stage** (waves 3, 8, 13, 18 and so on). Two words at first (wave 3), three from wave 8 and four from wave 13 fly through the screen and leave. Nothing hurts you here: letters that escape cost no health and typos cost nothing. A **perfect clear pays double** the usual perfect-wave bonus.

**Boss waves** (every 5th wave). One long word, up to 8 letters. Type it cleanly to win.
- **A wrong key** lets the boss **capture the two keys** involved (the previous and the current letter). They vanish from your keyboard.
- The boss word is usually built around **one of your weak pairs** (not in daily runs). It is the pair you most need to practise, and a slip on it is what gets keys captured.
- To rescue them you type **5 practice words** built around that pair. A typo resets the word (small health cost). A word that falls past the line costs health and is replaced by a new one. **EMP is disabled during a rescue.**
- **An idle boss strikes** for 10 health if you stop typing for a while. "BOSS CHARGING" warns you at 70% of the timer.
- **Rescued keys get dual fire.** Keys you free by typing the 5 rescue words fire two lasers (shown in yellow) and score **10% more** per letter for the rest of the run. Beating the boss before the rescue frees the keys without this bonus. The bonus is small on purpose, so it is never worth getting captured.
- Beating a boss moves you to the next sector and restores some health.

**EMP.** Fill the bar, then press **Enter**. It clears every letter on screen (50 points each) and deals 2 damage to a boss. It cannot be used during a rescue.

**Weapon jam.** Three wrong keys within a tenth of a second (key mashing) jam your weapon for half a second.

**Golden word** (from wave 3, not every wave). One word turns gold. Type it with no mistakes for a large bonus and a **shield** that blocks the next letter that would have hurt you.

**Bonus UFO** (from wave 4, occasionally, never in Centipede or Challenge waves). A purple three-letter word glides across the top. It is **optional and never listed in the word helper**. Type its first letter and finish it for +300 and EMP charge. If it escapes, nothing happens.

**Next-wave preview.** The bottom right corner above the keyboard shows what comes next, for example *NEXT: BOSS*, *NEXT: CENTIPEDE* or *NEXT: WAVE 7 · TURBO*, so you can get ready.

**Wave modifiers** (about three waves in ten, never in wave 1, boss waves or Challenge Stages). A banner announces the modifier and the corner shows *NOW: ...* while it lasts. The preview tells you one wave ahead.
- **SLOW-MO:** everything moves about 30% slower.
- **DOUBLE POINTS:** your score for the wave counts twice.
- **TURBO:** everything moves about 30% faster and score counts 1.5 times. Not used on Beginner or Academy.

**The wave clock.** From wave 3 the next wave arrives on a timer, whether or not you cleared the last one. The thin bar just above the danger line, with *NEXT:* beside it, shows the time left. When it runs out, the bar flashes *NEXT WAVE ARRIVING*, any letters you left behind get a short fuse (1.5 seconds) and then **dive**, and the next wave arrives. The time allowed is what a typist at the *required speed* would need for the wave's letters, plus a little time per word for finding it. Those allowances shrink as waves pass. That required speed starts low and rises every wave, faster on Apex than on Contender and Academy. If you keep up, you never notice the clock. If you fall behind, leftovers pile up and attack. There are never more than 3 (Academy), 4 (Contender) or 5 (Apex) words on screen at once, and a late wave brings only as many new words as fit. New words never start with the same letter as a word already on screen, and each takes a free row, so words never sit on top of each other. Waves 1 and 2, boss waves, Challenge Stages and the wave before a boss have no clock and must be cleared. This is what makes a run end: everybody is eventually outpaced, and the ranking is how far you get.

**Last stand.** When your health drops to 20% or less, the screen edge pulses red, time runs 15% slower and your points count 1.5 times. It switches off when you heal above 20%. It stacks with wave modifiers.

**Music.** A short loop plays during the game and follows your play. It starts with just the beat. At a combo of **10** a bass line joins, at **25** an arpeggio, at **50** a lead melody. **They all drop out the moment you slip**, so a clean streak is something you can hear. The tempo rises slowly as waves pass and speeds up a little during bosses. In last stand the music is muffled. Pausing silences it. Switch it off in Setup, Display. The same setting controls the start-screen tune.

**Sector badges and pace.** Just under the status bar, the top-right shows your sector and a badge for every sector you have cleared: a cyan chevron for each, a purple star for every 5, and a gold diamond for every 10. On the top-left, **PACE** compares your score at the start of each wave with your best run's score at the start of the same wave, for example *PACE +1,240 VS BEST* in green when you are ahead and red when you are behind. It appears from wave 2 once you have a best run saved with this feature (runs saved by older versions have no pace data until you set a new best), and it is not shown in daily runs.

**Perks (after every sector).** A sector is 5 waves, ending with a boss. When you beat the boss, the game stops for a moment and shows 3 upgrade cards, a bit like choosing a power-up in a roguelike. This is not a level you play: you pick **one** card (press its number key **1**, **2** or **3**, or tap it), it gives you a small boost for the rest of the run, and then the next sector starts. If you do not want this screen, untick **Upgrade picks** in Setup. The end screen lists the upgrades you took.
- **REPAIR:** restore 30% health (only offered when you are hurt).
- **AEGIS:** a shield now and a fresh one at the start of every sector.
- **SLOW DIVES:** diving letters fall 15% slower (twice at most).
- **CAPACITOR:** the EMP charges 30% faster (twice at most).
- **STEADY HANDS:** a typo keeps half your combo instead of wiping it.
- **TWIN LASERS:** two random keys fire double shots (up to three times).
- **LONG CLOCK:** the wave clock gives you 25% more time.
- **ARCADE LINK:** an arcade drone is guaranteed on the next wave that can have one.
In a daily run the offers depend only on the date and the sector, so everyone sees the same choices and the shared word sequence is not affected.

**Arcade mode (optional bonus fight).** Now and then a purple **ARCADE** drone flies across (at most one per wave, from wave 2; never during bosses, rescues or Centipede waves). Type its letter to shoot it. The game freezes and asks **ARCADE MODE Y or N**. **N** drops the drone and the typing game carries on. **Y** hides the keyboard and the letters and starts four shoot-out levels. The typing game, its wave clock and your WPM clock are paused the whole time, so nothing can hurt your run while you fly. (Y and N only count after a short pause, so a letter you were still typing cannot answer by accident.)

Fly with the **arrow keys or WASD** (up and down reach as far as 58% of the screen height), **Space** fires double plasma shots (hold it to keep firing), and **Enter** fires your EMP as a smart bomb: it clears every bomb and hits every enemy once.

- **Level 1, Swarm Assault.** Bees, butterflies and four commanders swoop in on curved paths and settle into a swaying formation. Then they break off, loop and dive at you, dropping bombs on the way. Commanders take two hits, bring escorts and fire aimed bolts. Shooting a diver scores double. As the swarm thins out the dives get faster.
- **Level 2, Crawler Strike.** A 12-segment crawler snakes down through a field of mushrooms and drops a row at each edge or mushroom. Every segment you shoot turns into a mushroom and splits the snake. Its heads drop bombs when they pass over you, a spider scuttles through your zone and saucers sweep over, dropping bombs.
- **Level 3, Challenge Stage.** A breather in the Galaga tradition: five waves of enemies fly looping paths across the screen. Nothing shoots and nothing hurts. Shoot as many as you can; hitting every single one pays a **perfect bonus**.
- **Level 4, Tractor Boss.** A boss fires fans of bolts, sends homing escorts and every so often charges a **tractor beam** (a blinking outline warns you first, so move out from under it). If the beam catches your ship, the keyboard comes back: **type the word on screen** to break free before the bar runs out. The word is built around one of your weak pairs, a slip costs a little time, and breaking free hurts the boss. While the beam is on, the boss takes **double damage**. Too slow and you lose the ship.

**Power-ups.** Commanders and saucers always drop a capsule, other enemies sometimes do. Fly into it: **3** = triple shot (10 s), **S** = shield (absorbs one hit; the tractor beam ignores it), **Z** = time warp (enemies and bombs at half speed for 7 s). Each level starts without power-ups.

You start with **3 ships** (**5 in Academy**). A bomb or a collision costs a ship and **10% health** (**5% in Academy**) (health never drops below 1% in here), and you respawn safely after a moment. Running out of ships ends the flight early. Every enemy scores flat points (times your score multiplier); each level adds a clear bonus and a perfect bonus (no ship lost). **Clear all four levels for +20% health and +50% EMP charge.** Combo, accuracy and WPM are never touched. **Academy is much gentler:** slower and fewer enemies (no bottom row of bees, an 8-segment crawler, fewer mushrooms), far fewer bombs, no aimed bolts. On screen, the controls are shown in plain words: *ARROW KEYS = MOVE, SPACE = SHOOT*. All the numbers are in the `ARC` block at the top of `js/arcade.js`.

**Challenge Stage tally.** When a Challenge Stage ends, a message shows how many letters you hit out of the total, for example *CHALLENGE STAGE: 7/8 HIT*, with *PERFECT!* if you got them all. A perfect wave (no wrong key) now plays a short rising jingle.

**Combo milestones.** Every 25 in a row gives EMP charge, and every 50 also restores some health.

---

## Health and score

### Health

| Event | Effect |
|---|---|
| A letter reaches the danger line | −2 (Beginner), −5 (Academy), −8 (Contender), −10 (Apex), plus 1 more for every 10 waves. Blocked by a shield. None in Challenge Stages. |
| Boss strike (you stopped typing) | −10, plus 1 more for every 10 waves. The strike timer also shortens as waves pass. |
| Boss rescue: typo | −2 |
| Boss rescue: word falls past the line | −5 |
| A typo in a normal wave | −1 (it can never take you below 1%) |
| Clearing a boss sector | +30 (Beginner), +20 (Academy), +12 (Contender), +8 (Apex) |
| A perfect wave | +8 (Beginner), +5 (Academy), +3 (Contender), +2 (Apex) |
| Every 50 combo | +8 (Beginner), +5 (Academy), +3 (Contender), +2 (Apex) |

### Score

- **Each letter you shoot** = (100 + 10 × your current combo) × the **accuracy multiplier** × the **difficulty multiplier**. The combo part stops growing at a combo of 50, so one long streak cannot run away with the score.
- **Accuracy multiplier** (your last 100 keystrokes): 100% ×2, 98%+ ×1.5, 95%+ ×1, 90%+ ×0.5, below 90% ×0.1.
- **Difficulty multiplier:** Beginner ×0.5, Academy ×1, Contender ×2, Apex ×3.
- **Word bonuses** (all multiplied by the difficulty multiplier): CLEAN (no mistakes) +10 per letter; BLAZING (clean and well above your usual speed) +25 more per letter; golden word +100 per letter; UFO +300.
- **Boss:** finishing a boss pays 500 × the multipliers.
- **Perfect wave:** 1,000 × the wave number × the difficulty multiplier (doubled in a Challenge Stage).
- **EMP:** 50 points for each letter it clears.
- **Mushrooms** (Centipede waves): 20 points each when harvested at the start of the next wave.

Scores are only comparable within the same difficulty.

---

## Difficulty levels

**Beginner is for people who have never touched a typing game.**
- **Flight training.** Your first Beginner run opens with a one-minute lesson on the real keyboard: find the glowing key, finish a word, handle two words, make a mistake on purpose (it costs nothing), then two short cards on health, keys, bosses and the arcade. The letters wait for you and nothing can hurt you. **SPACE** moves on from a card and **TAB** skips the training. It plays on Beginner runs until you have finished or skipped it once. You can replay it from the **How to play** screen.
- **The keys open in three stages:** home row, then the rows above it, then the rows below it (it follows your physical layout, so it works for every keyboard and layout). Words only use open letters. Keys that are not open yet are drawn dim and are ignored (no penalty). After about 16 correct letters at 88% accuracy or better, the next stage opens with a *NEW KEYS* message and the new keys pulse green. Your stage is remembered between runs.
- **Bosses use simple words too:** a Beginner boss word and its practice words are always 3 to 4 letters, made only of the keys that are open.
- **Everything is gentler:** 3 to 4 letter words, the slowest letters, a wrong key never costs health and never jams your weapon, at most 2 words at a time, and bigger heals. The arcade levels are the easiest too (6 ships, 3% health per ship, a short boss fight).
- Because the first stage has few real words on some layouts, a few short drill words made of the open letters are mixed in.


| Level | Word length | Letters hover before diving | Score | Word pool |
|---|---|---|---|---|
| **Beginner** | 3 to 4 | About 12 s | ×0.5 | Starts on the home row only (a guided lesson first); the top row and then the bottom row open as you type clean. Easiest everything: slowest letters, lots of healing, wrong keys never cost health. |
| **Academy** | 3 to 5 | About 7 s | ×1 | Only the most common words, widening wave by wave. Avoids Q, X, Z, J. |
| **Contender** | 4 to 7 | About 4 s | ×2 | Common words, widening faster. |
| **Apex** | 5 to 8 | About 1.5 s | ×3 | A wide pool from the start. |

On every level on **Apex** words get one letter longer every 8 waves (up to two extra, capped at 8), and on every level rarer words are mixed in as waves progress, letters keep falling faster and diving sooner as you play, with no upper limit on the waves, and the speed also follows your typing speed.

---

## Settings

**Accessibility (Setup, Display tab; remembered between visits).**
- **Reduced motion:** no screen shake, and explosions use fewer sparks. Until you choose, it follows your system's "reduce motion" setting.
- **Colour-blind friendly:** enemies, lasers and keys use **blue** (left hand) and **orange** (right hand) instead of cyan and pink.

All settings are in **Setup** on the start screen. **They cannot be changed mid-run.** Your division is chosen on the title screen.

**Keyboard tab**
- **Hardware:** MoErgo Go60, MoErgo Glove80, Corne (42-key), ZSA Voyager, Keychron Orca Echo (49-key), Standard ANSI 60%.
- **Logical Layout:** QWERTY, Colemak-DH or Dvorak.
- A drawn **keyboard preview** shows the letters the game will use.
- **Custom layout:** use **Upload MoErgo json** to load a layout exported from the MoErgo/ZMK layout editor. The hardware is detected from the file. A **layer picker** appears so you choose which layer to train (for example your alpha layer). Only letters on that layer are used for words. Your layout, all its layers and your chosen layer are remembered in your browser, so you do not need to upload the file again. **A custom layout belongs to the keyboard it was made for** (Glove80 and Go60 can each keep their own at the same time). When you change the hardware, the layout goes back to **QWERTY**. To use your saved layout again, switch back to its keyboard and pick *Custom JSON (Glove80)* under Logical Layout. You are warned if the layer does not have the number of keys the hardware expects. *View layout data* shows the raw key list.

**Startup switch: launch straight into your keyboard**

Add `?kb=<keyboard>` to the game's address and it opens with that keyboard already selected, so you can bookmark one link per board and skip the Hardware dropdown.

| Keyboard | Launch link | `kb` value |
|---|---|---|
| MoErgo Go60 | [`?kb=go60`](https://moosylog.github.io/galactic/?kb=go60) | `go60` |
| MoErgo Glove80 | [`?kb=glove80`](https://moosylog.github.io/galactic/?kb=glove80) | `glove80` |
| Corne (42-key) | [`?kb=corne`](https://moosylog.github.io/galactic/?kb=corne) | `corne` |
| ZSA Voyager | [`?kb=voyager`](https://moosylog.github.io/galactic/?kb=voyager) | `voyager` |
| Keychron Orca Echo | [`?kb=orca`](https://moosylog.github.io/galactic/?kb=orca) | `orca` (or `orcaecho`, `echo`) |
| Standard ANSI 60% | [`?kb=ansi60`](https://moosylog.github.io/galactic/?kb=ansi60) | `ansi60` (or `ansi`) |

- **Case and punctuation do not matter:** `?kb=Orca-Echo` is the same as `?kb=orca`. `?keyboard=` and `?hw=` also work in place of `?kb=`.
- **It wins over your saved keyboard.** Starting on a different keyboard behaves exactly like picking it in Setup: it starts on QWERTY, or on the custom layout you saved for that board if you chose *Custom JSON* there. If the switch names the keyboard you were already on, your saved layout choice is left alone.
- **It is remembered.** Like any Setup choice, the keyboard is saved, so opening the plain address next time starts on the same board.
- **An unknown value is ignored.** The game opens on your saved (or default) keyboard and the browser console lists the valid names.
- **Running locally:** open `index.html?kb=voyager` in your browser the same way.

**Display tab**
- **Keyboard Size:** Small, Compact or Large (see above).
- **Menu Animation:** the moving stars on the start screen.
- **Music:** the music that builds with your combo (on by default).

**Data tab**
- **Export progress** saves a backup file with your records, typing statistics, layout and settings.
- **Import progress** restores such a file, for example on another computer.
- **Reset settings** puts the hardware, layout, division, keyboard size and menu animation back to their defaults. Your records, statistics and saved custom layouts are kept.
- **Clear word list cache** forgets the downloaded word list so it is downloaded again next time.
- **Wipe everything** deletes records, statistics, saved layouts, settings and the word list cache after a confirmation. It cannot be undone, so export a backup first.

---

## Controls

| Input | Action |
|---|---|
| **Enter** (start screen) | Drop a coin and start the game. |
| **H** / **S** / **?** (start screen) | Open Hall of fame, Setup or How to play. |
| **Left / Right arrow** (start screen) | Change the division. |
| **Esc** (a start sub-screen) | Back to the title screen. |
| Letter keys | Start a word with its first letter, then type it in order. |
| **1 / 2 / 3** (perk screen) | Choose a perk after a sector. |
| **Enter** | Detonate EMP when the bar is full. On the end screen: play again. |
| **Y / N** (after shooting the ARCADE drone) | Start arcade mode, or skip it. During it: **arrows or WASD** fly, **Space** fires, **Enter** fires the EMP as a smart bomb. |
| **Esc** | Pause or resume. |
| **PAUSE** button (bottom left) | Same as Esc. |
| **EXIT** button / **EXIT TO MAIN SCREEN** | End the run and return to the title screen. See below. |

**Pause and exit.** Pausing freezes everything, and your WPM and combo timing are not affected. The game also pauses by itself if the tab or window loses focus. **Exiting ends the run with no score and cannot be resumed**, so settings can never be changed mid-run. Your typing statistics are still saved.

---

## Training and progress

**What the game measures.** For every pair of keys you type in sequence, it records how fast you were and how often you slipped. This is stored in your browser and grows over time.

**Where it shows up**
- **Focus keys and focus waves:** your weakest pairs get a yellow dot on the keyboard and show up more often in words.
- **Suspect bigrams:** before you have any history, the game flags same-finger pairs that are common in English on *your* layout, so a new player already gets targeted words.
- **Hand and finger aware:** keys are tagged by hand and finger from the layout. Pairs are classed as same-finger, same-hand, alternating or thumb.
- **Tiers and ranks:** each pair earns **Bronze, Silver or Gold** from accuracy and speed over time. The points add up to a rank: **Cadet, Pilot, Ace, Commander, Admiral**.
- **End screen:** your rank, any pairs that levelled up, your most improved pair, the difficulty, your **top 5 problem keys** as text, and a keyboard heatmap (blue = fast and accurate, pink = slow or error-prone). Press **Enter** to play again.
- **Records:** the Hall of fame keeps your **all-time high** and your **last 10 runs**. Each shows date and time, how long you played, the **difficulty**, the wave, the score and the **top 5 problem keys** of that run. Exited runs are not recorded.

The effect of the game on real typing speed has not been measured. It is built on deliberate-practice ideas: target weaknesses and give immediate feedback.

---

## Words

Words are the most common English words of 3 to 8 letters. The list is fetched once from the public *google-10000-english* list and cached in your browser. Names, places, brands and abbreviations are filtered out, and a smaller built-in word list is used if the download is unavailable. Easier levels start with the most common words and widen as waves progress.

If you meet a word you do not like, add it to `BLOCKED_WORDS` in `js/config.js`.

---

## Tips for beginners
- Brand new to typing? Start on **Beginner**. Otherwise start on **Academy**, keep the **Compact** keyboard, and follow the **white glow** to learn where each key is.
- **Accuracy before speed.** The score multiplier rewards clean typing far more than fast typing.
- Look at the **word helper**, pick one word, finish it, then pick the next.
- A typo costs only a little in normal waves. Do not freeze. Keep typing.
- Ignore the purple **UFO** until you are comfortable. It is only a bonus.
- In a **Centipede wave**, a slip splits the snake. Do not panic: finish the front part first, then the rear.
- Use **Pause** to take a breather. Press Esc any time.
- After a run, look at your **problem keys** and let the yellow dots tell you what to practise.

---

## Questions and troubleshooting

**Why are some letters purple?**
That is the optional Bonus UFO. You never have to type it.

**What are the pink mushrooms?**
Letters you shot in a Centipede wave. They are worth 20 points each at the start of the next wave.

**Why are some of my keys gray with a padlock?**
A boss stole them after a mistake. They stay on the keyboard as gray ghosts so you can still find them. Type the 5 practice words to win them back.

**Why are some keys very dim on Beginner?**
Those keys are not open yet. Beginner starts with the home row and opens more keys as you type clean.

**Why can't I resume after pressing Exit?**
On purpose: it stops settings from being changed mid-run. Use **Pause** (Esc) to take a break.

**Why does the game pause when I switch tabs?**
So you cannot lose health while away. Resume with Esc or the RESUME button.

**I changed the keyboard and my custom layout is gone.**
It is not gone. Switching hardware starts on QWERTY. Switch back to the keyboard your JSON was made for and choose *Custom JSON* in the Logical Layout list.

**Some letters do not appear in my custom layout.**
Only letters on the chosen layer are used. Pick another layer, or check the layer has the right number of keys.

**The end screen is too tall for my window.**
It scrolls. Making the browser window taller, or zooming out, also helps.

**Can I open the game straight on my keyboard?**
Yes. Add `?kb=voyager` (or `glove80`, `go60`, `corne`, `orca`, `ansi60`) to the address. See *Startup switch* under Settings.

**How do I start over?**
Open **Setup, Data tab** and use **Reset settings** (keeps your records and layouts), **Clear word list cache**, or **Wipe everything** (deletes all saved data after a confirmation).

---

## Your data
Records, typing statistics, your custom layout, the keyboard size and your chosen keyboard (including one picked with the `?kb=` startup switch) are stored **in your browser** (localStorage). Nothing is sent anywhere. The only network request is the one-time download of the word list. Clearing your browser data removes everything. Wipe everything in Setup, Data removes all of it.

---

## For developers
- Plain HTML, CSS and JavaScript. No build step.
  - `index.html`, `css/styles.css`
  - `js/config.js` (hardware geometry, difficulty, words, helpers)
  - `js/entities.js` (enemies, boss, lasers)
  - `js/music.js` (the combo-driven music and the start-screen tune)
  - `js/arcade.js` (the optional arcade mode: Y/N question and two shoot-out levels)
  - `js/perks.js` (the perk picks after each sector)
  - `js/main.js` (game loop, input, interface, records, the `?kb=` startup switch: `KB_ALIASES` and `applyStartupKeyboard()`)
- **Tests:** `npm test` runs the smoke, practice and pacing tests.
- **Balance tool:** `node tools/balance-sim.js` runs the real game code headlessly with scripted typists of different skill and prints survival, waves and score. Use it to tune difficulty before changing numbers.
- **Publishing:** the game is a static site. Upload the files to the repository root and enable GitHub Pages on the `main` branch.

---

## Credits and licence
Inspired by the capture-and-rescue mechanic of Galaga (Namco). Not affiliated.

The word list is *google-10000-english*, derived from the Google Web Trillion Word Corpus (Norvig / Kaufman). It is fetched at run time, not included here, and its own licence (educational and personal use) applies to it.

© 2026 Moosy Research. All rights reserved. See `LICENSE`.

## Releasing

Browsers cache files, so every release needs a new build number. **Do not touch `CURRENT_VERSION`** in `js/config.js`: that is the *save format* version, and changing it wipes every player's saved records, bigram stats and custom layouts. Only bump it if the save format itself changes.

1. Change `BUILD_VERSION` in `js/config.js`.
2. In `index.html`, change `window.GK_BUILD` and the `?v=` on every script and stylesheet tag to the same number.
3. Run `npm test`. `tests/version.test.js` fails if anything is missed (a tag without `?v=`, a different number, a script that `index.html` or the test harness does not load).
4. Ship, and tell returning players to hard-reload once (Ctrl+Shift+R).

How it protects players: a fresh `index.html` asks for new file URLs, so it never mixes with stale files. If a browser keeps a stale `index.html` next to fresh scripts, the cache guard at the top of `js/config.js` notices the mismatch and reloads once onto an uncached address, with a short "Game updated. Reloading..." message. It cannot loop (it remembers the attempt for the session).
