# 🚀 Galactic Keystroke

**Shoot words. Train your fingers. Defeat the boss.**

Galactic Keystroke is a Galaga-style typing shooter built for keyboard enthusiasts. Words fly in as swarms of letters, you blast them out of the sky by typing, and while you're having a blast the game quietly figures out which key transitions (bigrams) you're slow or sloppy at, then *drills exactly those*.

And it knows **your real keyboard**: Go60, Glove80, Corne, Voyager, Keychron Orca Echo, a standard 60%, or your own MoErgo/ZMK layout, complete with hands, fingers and layers.

### ▶ Play now: https://moosylog.github.io/galactic

**What makes it special**

- 🎯 **It trains what you actually need.** Weak bigrams get a yellow dot on the keyboard and show up in your words more often.
- ⌨️ **Your layout, your game.** Upload a MoErgo/ZMK JSON, pick a layer, and every word is built from the letters that are really under your fingers.
- 👾 **A real arcade hidden inside.** Shoot a purple ARCADE drone and the typing game freezes while you fly a four-level shoot-'em-up, tractor-beam boss included!
- 🎵 **Music that reacts to you.** Bass, arpeggio and lead join as your combo grows, and they all drop out the instant you slip.
- 🏆 **A real progression.** Bronze, Silver and Gold bigrams, ranks from Cadet to Admiral, perks after every sector, daily runs, pace tracking against your best.

---

## Contents

1. [Quick start](#quick-start)
2. [The start screen](#the-start-screen)
3. [How to play](#how-to-play)
4. [Reading the screen](#reading-the-screen)
5. [The keyboard panel](#the-keyboard-panel)
6. [Waves, bosses and bonuses](#waves-bosses-and-bonuses)
7. [Perks](#perks)
8. [Arcade mode](#arcade-mode)
9. [Health and score](#health-and-score)
10. [Difficulty levels](#difficulty-levels)
11. [Settings](#settings)
12. [Controls](#controls)
13. [Training and progress](#training-and-progress)
14. [Words](#words)
15. [Tips for beginners](#tips-for-beginners)
16. [Questions and troubleshooting](#questions-and-troubleshooting)
17. [Your data](#your-data)
18. [For developers](#for-developers)
19. [Releasing](#releasing)
20. [Credits and licence](#credits-and-licence)

---

## Quick start

1. **Open the game.** On your first visit a short *How to play* screen appears once.
2. *(Optional)* Launch with a [startup switch](#startup-switch-launch-straight-into-your-keyboard) such as `?kb=voyager` to start on your own keyboard.
3. **Pick a division** on the title screen: Beginner, Academy, Contender or Apex. The line above the buttons shows your current hardware and layout. Click it to change them.
4. Press **Enter** (or click PLAY). A coin drops, and you're in!
5. **Type the first letter of a word, then finish it in order.** Keep your **health** above zero. **Esc** pauses.

---

## The start screen

The start screen is split into four small screens, so nothing ever needs scrolling.

| Screen | What it is for | How to open |
|---|---|---|
| **Title** | Pick a division and press PLAY. | Starts here after the first visit |
| **Hall of fame** | Your all-time high, your last 10 runs, and a progress card with your rank, Bronze/Silver/Gold pairs and focus keys. | **H** or the link |
| **Setup** | Three tabs: Keyboard, Display and Data. | **S** or the link |
| **How to play** | Three short cards. Shown automatically on the first visit only. | **?** or the link |

**Insert coin.** The blinking *INSERT COIN* line is pure flavour. **Enter** (or PLAY) drops a coin with a short sound and starts the game a moment later. There's nothing to earn or spend. The same key starts a new game from the end screen.

**Menu music.** A short, upbeat tune plays as soon as the game loads if your browser allows sound. Most browsers wait for a key press or click first, so a small *PRESS ANY KEY OR CLICK FOR SOUND* hint shows. The tune stops the moment you press Enter or PLAY, and follows the Music setting under Setup, Display.

**Menu animation.** Stars, falling letters and a little ship play behind the menu. Switch it off under Setup, Display. It's also off automatically if your system asks for reduced motion.

---

## How to play

1. **Words arrive as letters.** Each word flies in as a group of letters and settles into a row near the top. Every word in a wave starts with a different letter.
2. **Choose a word** by typing its first letter. The *word helper*, one fixed row just above the keyboard, lists every word in the same order all the time, with first letters in green.
3. **Finish it in order.** Once you've started a word you're *locked on*: only its next letter counts. If letters of your word fall past the line, you carry on from the next letter still on screen.
4. **A wrong key is a mistake, not a switch.** It breaks your combo and lowers your accuracy, but you keep your word.
5. **Letters that reach the danger line cost health.** After a short grace period the letters of a word dive together toward the line above the keyboard. Finish the word before they land!
6. **Clear all words** to start the next wave. Every 5th wave is a boss.

You can only start a word from its first letter, and you can't jump between words halfway. That's what makes this train real typing and not just letter spotting.

---

## Reading the screen

| Part | What it shows |
|---|---|
| **Status bar** | Score, **HI** (your best run; turns yellow and follows your score once you pass it), wave/sector, combo, words per minute, accuracy, **HEALTH** and the **EMP** charge bar. |
| **HEALTH** | Starts at 100%. Shown as ship icons (one per 20%) plus the percentage. Reaching 0 ends the run. |
| **EMP bar** | Fills as you hit letters and earn bonuses. When full it glows, and **Enter** detonates it. |
| **Word helper** | All current words in **one fixed row**, in the order they appeared, so a word never jumps around. Words keep their spot as neighbours are finished, and when a snake splits. New words go into free space, or a second line above. Before you start a word, first letters are green. Once locked, your word gets a green box, finished letters fade and the next letter glows while the others dim. Golden words are gold. |
| **Danger line** | The horizontal line above the keyboard. A letter that crosses it costs health. |
| **Keyboard panel** | Your real layout. See below. |
| **Pop-up messages** | Short notices such as WAVE, FOCUS, CLEAN, BLAZING, COMBO, BOSS CHARGING, SHIELD READY. |
| **Sector badges** | Top right: your sector, plus a badge for every sector cleared: a cyan chevron each, a purple star for every 5, a gold diamond for every 10. |
| **PACE** | Top left: your score at the start of each wave versus your best run at the same wave, e.g. *PACE +1,240 VS BEST* (green when ahead, red when behind). Appears from wave 2 once a best run with pace data exists. Not shown in daily runs. |
| **Next-wave preview** | Bottom right above the keyboard: *NEXT: BOSS*, *NEXT: CENTIPEDE*, *NEXT: WAVE 7 · TURBO*... so you can get ready. |

---

## The keyboard panel

The panel at the bottom mirrors the layout you chose. Letters dive toward their own key, and your lasers fire from the key you press.

- **Blue keys** are left hand, **pink keys** are right hand. Hands come from the layout itself, not from screen position.
- **A white glow marks the next key to press.** Before you start a word it marks the first letter of every word. While typing, it marks that word's next letter. During a boss, it marks the boss's next letter. This teaches finger positions, especially on a custom layout.
- **A yellow dot marks your focus keys**: the keys behind your weakest bigrams right now. It shows what the game is currently training.
- **A blinking orange ring marks a diving word.** When a word breaks away and dives at you, its letters' keys on the keyboard blink orange (a wider flash for the first moment) and a short falling two-tone alarm plays. So you can follow the game by looking at the keyboard only. With *Reduced motion* on, the ring stays steady instead of blinking.
- **Stolen keys stay visible, gray and locked.** When a boss captures keys after a mistake they fly off to the boss, but the keyboard keeps a ghost of each one (dashed outline, small padlock, dimmed letter). You still need to see them: they're exactly the keys to practise. During the rescue the outline pulses amber and the white *next key* glow still works on them. Win them back and they return glowing yellow (dual fire).
- **A small legend** above the danger line explains the glow and the dot.

**Keyboard Size** (Setup, Display; remembered):

| Size | Share of screen height | Notes |
|---|---|---|
| Small | 20% | Most room for the playfield. Keys are small. |
| **Compact** | **28%** (default) | A good balance. |
| Large | 40% | The original size. |

A smaller panel gives letters more room to fall, so the game is a little easier. Letters are given less time to reach the line on Large.

---

## Waves, bosses and bonuses

**Normal waves.** One word in waves 1 to 4, two in waves 5 to 8, three from wave 9 (a fourth for players averaging 90+ WPM). Words enter from the sides or top in one of six patterns (loop, spiral, pincer, snake, arc, figure-eight), settle into their own rows, and later dive in S-curves.

**Focus waves.** Every third wave is themed on one of your weak bigrams. The wave announces it (*FOCUS: TH*) and the words contain that pair. In other waves, about a third of the words also contain your weakest or suspected-weak bigrams.

**Centipede waves** (every 4th wave from wave 2: 2, 6, 14, 22, 26...; boss and Challenge waves are never Centipede waves). The usual number of words crawl down the screen as snakes, zig-zagging across and dropping a row at each edge, and they **speed up with every row**. Type each one from its **head** (the first letter, ringed in yellow).
- **A slip splits the snake.** A wrong key cuts the remaining letters in two: the front part speeds up and the rear part slows down. Each part is now its own shorter word, so finish either first.
- **Mushrooms.** Every snake letter you shoot leaves a pink mushroom, harvested for 20 points each when the next wave starts.
- A letter that reaches the danger line costs health as usual.

**Challenge Stage** (waves 3, 8, 13, 18...). Two words at first (wave 3), three from wave 8, four from wave 13 fly through the screen and leave. **Nothing hurts you here:** escaped letters cost no health and typos cost nothing. A **perfect clear pays double** the usual perfect-wave bonus. When it ends, a tally shows how many letters you hit (e.g. *CHALLENGE STAGE: 7/8 HIT*, with *PERFECT!* for a clean sweep).

**Boss waves** (every 5th wave). One long word, up to 8 letters. Type it cleanly to win!
- **A wrong key** lets the boss **capture the two keys** involved (the previous and the current letter). They vanish from your keyboard.
- The boss word is usually built around **one of your weak pairs** (not in daily runs), because that's the pair you most need to practise.
- To rescue the keys, type **5 practice words** built around that pair. A typo resets the word (small health cost). A word that falls past the line costs health and is replaced. **EMP is disabled during a rescue.**
- **An idle boss strikes** for 10 health if you stop typing for a while. *BOSS CHARGING* warns you at 70% of the timer.
- **Rescued keys get dual fire.** Keys freed by typing the 5 rescue words fire two lasers (yellow) and score **10% more** per letter for the rest of the run. Beating the boss before the rescue frees the keys without the bonus. The bonus is small on purpose, so it's never worth getting captured.
- Beating a boss moves you to the next sector and restores some health.

**EMP.** Fill the bar, press **Enter**: every letter on screen is cleared (50 points each) and a boss takes 2 damage. Not usable during a rescue.

**Weapon jam.** Three wrong keys within a tenth of a second (key mashing) jam your weapon for half a second.

**Golden word** (from wave 3, not every wave). One word turns gold. Type it with no mistakes for a large bonus and a **shield** that blocks the next letter that would have hurt you.

**Bonus UFO** (from wave 4, occasionally, never in Centipede or Challenge waves). A purple three-letter word glides across the top. It's **optional and never listed in the word helper**. Finish it for +300 and EMP charge. If it escapes, nothing happens.

**Wave modifiers** (about three waves in ten; never wave 1, boss waves or Challenge Stages). A banner announces the modifier and the corner shows *NOW: ...* while it lasts. The preview warns you one wave ahead.
- **SLOW-MO:** everything about 30% slower.
- **DOUBLE POINTS:** the wave's score counts twice.
- **TURBO:** everything about 30% faster, score ×1.5. Not used on Beginner or Academy.

**The wave clock.** From wave 3 the next wave arrives on a timer whether or not you cleared the last one. The thin bar above the danger line (with *NEXT:* beside it) shows the time left. When it runs out the bar flashes *NEXT WAVE ARRIVING*, leftover letters get a short fuse (1.5 s) and then **dive**, and the next wave arrives. The time allowed is what a typist at the *required speed* would need for the wave's letters, plus a little per word for finding it, and that speed rises every wave (faster on Apex than Contender and Academy). Keep up and you'll never notice the clock; fall behind and leftovers pile up and attack. There are never more than 3 (Academy), 4 (Contender) or 5 (Apex) words on screen, new words never start with the same letter as one already there, and every word takes a free row. Waves 1 and 2, boss waves, Challenge Stages and the wave before a boss have no clock and must be cleared. This is what ends a run: everybody is eventually outpaced, and the ranking is how far you get.

**Last stand.** At 20% health or less, the screen edge pulses red, time runs 15% slower and your points count ×1.5. It switches off when you heal above 20%, and stacks with wave modifiers.

**Combo milestones.** Every 25 in a row gives EMP charge, and every 50 also restores some health. A perfect wave (no wrong key) plays a rising jingle.

**Music.** A short loop plays during the game and follows your play. It starts with just the beat. At a combo of **10** a bass line joins, at **25** an arpeggio, at **50** a lead melody. **They all drop out the moment you slip**, so a clean streak is something you can *hear*. The tempo rises slowly as waves pass and speeds up a little during bosses. In last stand the music is muffled, and pausing silences it.

---

## Perks

A sector is 5 waves, ending with a boss. When you beat the boss the game pauses and shows **3 upgrade cards**, a bit like picking a power-up in a roguelike. Pick **one** (press **1**, **2** or **3**, or tap it) and it boosts you for the rest of the run. Don't want the screen? Untick **Upgrade picks** in Setup. The end screen lists the perks you took.

| Perk | Effect |
|---|---|
| **REPAIR** | Restore 30% health (only offered when you're hurt). |
| **AEGIS** | A shield now, and a fresh one at the start of every sector. |
| **SLOW DIVES** | Diving letters fall 15% slower (twice at most). |
| **CAPACITOR** | The EMP charges 30% faster (twice at most). |
| **STEADY HANDS** | A typo keeps half your combo instead of wiping it. |
| **TWIN LASERS** | Two random keys fire double shots (up to three times). |
| **LONG CLOCK** | The wave clock gives you 25% more time. |
| **ARCADE LINK** | An arcade drone is guaranteed on the next wave that can have one. |

In a daily run the offers depend only on the date and the sector, so everyone sees the same choices and the shared word sequence isn't affected.

---

## Arcade mode

*The secret game inside the game!*

Now and then a purple **ARCADE** drone flies across (at most one per wave, from wave 2; never during bosses, rescues or Centipede waves). Type its letter to shoot it. The game freezes and asks **ARCADE MODE Y or N**.

- **N** drops the drone and the typing game carries on.
- **Y** hides the keyboard and letters and launches **four shoot-out levels**.

The typing game, its wave clock and your WPM clock are all paused the whole time, so nothing can hurt your run while you fly. (Y and N only count after a short pause, so a letter you were still typing can't answer by accident.)

**Fly:** **arrow keys or WASD** to move (up and down reach as far as 58% of the screen height), **Space** fires double plasma shots (hold to keep firing), **Enter** fires your EMP as a smart bomb that clears every bomb and hits every enemy once.

### The four levels

1. **Swarm Assault.** Bees, butterflies and four commanders swoop in on curved paths and settle into a swaying formation. Then they break off, loop and dive at you, dropping bombs. Commanders take two hits, bring escorts and fire aimed bolts. Shooting a diver scores double, and as the swarm thins out the dives get faster.
2. **Crawler Strike.** A 12-segment crawler snakes down through a field of mushrooms, dropping a row at each edge or mushroom. Every segment you shoot becomes a mushroom and splits the snake. Its heads drop bombs when they pass over you, a spider scuttles through your zone and saucers sweep over.
3. **Challenge Stage.** A breather in the Galaga tradition: five waves of enemies fly looping paths across the screen. Nothing shoots and nothing hurts. Hit every single one for a **perfect bonus**.
4. **Tractor Boss.** A boss fires fans of bolts, sends homing escorts and every so often charges a **tractor beam** (a blinking outline warns you first, so move out from under it). If the beam catches you, the keyboard comes back: **type the word on screen** to break free before the bar runs out. The word is built around one of your weak pairs, a slip costs a little time, and breaking free hurts the boss. While the beam is on, the boss takes **double damage**. Too slow? You lose the ship, *unless you're carrying a shield* (see below).

### Power-ups

Commanders and saucers always drop a capsule; other enemies sometimes do. Fly into it!

| Capsule | Effect |
|---|---|
| **3** Triple shot | Extra side shots for 10 seconds. |
| **S** Shield | Absorbs one hit (bomb or collision), then you get a moment of invulnerability. **Also snaps the tractor beam:** if the capture timer runs out while you hold a shield, the shield breaks and frees you instead of costing a ship. |
| **Z** Time warp | Enemies and bombs at half speed for 7 seconds (you stay at full speed). |

- Triple shot and Time warp reset at the start of each level. **An unused shield is kept** until it absorbs a hit.
- You can only hold one shield at a time, and shield capsules don't drop in the Challenge Stage (nothing can hurt you there).

### Ships, health and rewards

You start with **3 ships** (**5 in Academy**, **6 in Beginner**). A bomb or a collision costs a ship and **10% health** (**5% Academy**, **3% Beginner**); health never drops below 1% in here, and you respawn safely after a moment. Running out of ships ends the flight early.

Every enemy scores flat points (times your score multiplier). Each level adds a clear bonus and a perfect bonus (no ship lost). **Clear all four levels for +20% health and +50% EMP charge!** Combo, accuracy and WPM are never touched.

**Academy is much gentler:** slower and fewer enemies (no bottom row of bees, an 8-segment crawler, fewer mushrooms), far fewer bombs and no aimed bolts. Beginner is gentler still. On screen the controls are shown in plain words: *ARROW KEYS = MOVE, SPACE = SHOOT*. All the numbers live in the `ARC` block at the top of `js/arcade.js`.

---

## Health and score

### Health

| Event | Effect |
|---|---|
| A letter reaches the danger line | −2 (Beginner), −5 (Academy), −8 (Contender), −10 (Apex), plus 1 more for every 10 waves. Blocked by a shield. None in Challenge Stages. |
| Boss strike (you stopped typing) | −10, plus 1 more for every 10 waves. The strike timer also shortens as waves pass. |
| Boss rescue: typo | −2 |
| Boss rescue: word falls past the line | −5 |
| A typo in a normal wave | −1 (can never take you below 1%) |
| Clearing a boss sector | +30 (Beginner), +20 (Academy), +12 (Contender), +8 (Apex) |
| A perfect wave | +8 (Beginner), +5 (Academy), +3 (Contender), +2 (Apex) |
| Every 50 combo | +8 (Beginner), +5 (Academy), +3 (Contender), +2 (Apex) |

### Score

- **Each letter you shoot** = (100 + 10 × your current combo) × the **accuracy multiplier** × the **difficulty multiplier**. The combo part stops growing at 50, so one long streak can't run away with the score.
- **Accuracy multiplier** (last 100 keystrokes): 100% ×2, 98%+ ×1.5, 95%+ ×1, 90%+ ×0.5, below 90% ×0.1.
- **Difficulty multiplier:** Beginner ×0.5, Academy ×1, Contender ×2, Apex ×3.
- **Word bonuses** (× difficulty): CLEAN (no mistakes) +10 per letter; BLAZING (clean and well above your usual speed) +25 more per letter; golden word +100 per letter; UFO +300.
- **Boss:** 500 × the multipliers.
- **Perfect wave:** 1,000 × the wave number × the difficulty multiplier (doubled in a Challenge Stage).
- **EMP:** 50 points per letter cleared.
- **Mushrooms** (Centipede waves): 20 points each, harvested at the start of the next wave.

Scores are only comparable within the same difficulty.

---

## Difficulty levels

| Level | Word length | Letters hover before diving | Score | Word pool |
|---|---|---|---|---|
| **Beginner** | 3 to 4 | About 12 s | ×0.5 | Starts on the home row only (guided lesson first); top row, then bottom row open as you type clean. Slowest letters, lots of healing, wrong keys never cost health. |
| **Academy** | 3 to 5 | About 7 s | ×1 | Only the most common words, widening wave by wave. Avoids Q, X, Z, J. |
| **Contender** | 4 to 7 | About 4 s | ×2 | Common words, widening faster. |
| **Apex** | 5 to 8 | About 1.5 s | ×3 | A wide pool from the start. |

On **Apex**, words get one letter longer every 8 waves (up to two extra, capped at 8). On every level, rarer words mix in as waves progress, and letters keep falling faster and diving sooner with no upper limit on waves. Speed also follows your typing speed.

### Beginner: made for people who've never touched a typing game

- **Flight training.** Your first Beginner run opens with a one-minute lesson on the real keyboard: find the glowing key, finish a word, handle two words, make a mistake on purpose (it costs nothing), then two short cards on health, keys, bosses and the arcade. Letters wait for you and nothing can hurt you. **SPACE** moves on, **TAB** skips. It plays until you've finished or skipped it once, and you can replay it from the *How to play* screen.
- **Keys open in three stages:** home row, then the rows above, then the rows below. It follows your physical layout, so it works for every keyboard. Words only use open letters; closed keys are drawn dim and ignored (no penalty). After about 16 correct letters at 88%+ accuracy the next stage opens with a *NEW KEYS* message and the new keys pulse green. Your stage is remembered between runs.
- **Bosses use simple words too:** a Beginner boss word and its practice words are always 3 to 4 letters, made only of open keys.
- **Everything is gentler:** at most 2 words at a time, bigger heals, and the easiest arcade levels (6 ships, 3% health per ship, a short boss fight).
- Because the first stage has few real words on some layouts, a few short drill words made of the open letters are mixed in.

---

## Settings

All settings live in **Setup** on the start screen. **They can't be changed mid-run.** Your division is chosen on the title screen.

### Keyboard tab

- **Hardware:** MoErgo Go60, MoErgo Glove80, Corne (42-key), ZSA Voyager, Keychron Orca Echo (49-key), Standard ANSI 60%.
- **Logical Layout:** QWERTY, Colemak-DH or Dvorak.
- A drawn **keyboard preview** shows the letters the game will use.
- **Custom layout:** **Upload MoErgo json** loads a layout exported from the MoErgo/ZMK layout editor. The hardware is detected from the file, and a **layer picker** lets you choose which layer to train (e.g. your alpha layer). Only letters on that layer are used. The layout, all its layers and your chosen layer are remembered in your browser.
  - **A custom layout belongs to the keyboard it was made for** (Glove80 and Go60 can each keep their own). Changing hardware goes back to **QWERTY**. To use your saved layout again, switch back to its keyboard and pick *Custom JSON* under Logical Layout.
  - You're warned if the layer doesn't have the number of keys the hardware expects.
- **Edit your layout right in the preview.** **Drag a key onto another key to swap them** (or tap one key, then another). Changes save automatically, so you can tweak a layout without leaving the game.
- **[ EDIT KEY ORDER ]** opens a text box with one value per key (left half, then right half; `NONE` for an empty key). Hit **APPLY & SAVE** to use your edits, or **UNDO CHANGES** to go back.

#### Startup switch: launch straight into your keyboard

Add `?kb=<keyboard>` to the game's address and it opens with that keyboard selected. Bookmark one link per board and skip the Hardware dropdown!

| Keyboard | Launch link | `kb` value |
|---|---|---|
| MoErgo Go60 | [`?kb=go60`](https://moosylog.github.io/galactic/?kb=go60) | `go60` |
| MoErgo Glove80 | [`?kb=glove80`](https://moosylog.github.io/galactic/?kb=glove80) | `glove80` |
| Corne (42-key) | [`?kb=corne`](https://moosylog.github.io/galactic/?kb=corne) | `corne` |
| ZSA Voyager | [`?kb=voyager`](https://moosylog.github.io/galactic/?kb=voyager) | `voyager` |
| Keychron Orca Echo | [`?kb=orca`](https://moosylog.github.io/galactic/?kb=orca) | `orca` (or `orcaecho`, `echo`) |
| Standard ANSI 60% | [`?kb=ansi60`](https://moosylog.github.io/galactic/?kb=ansi60) | `ansi60` (or `ansi`) |

- **Case and punctuation don't matter:** `?kb=Orca-Echo` equals `?kb=orca`. `?keyboard=` and `?hw=` work too.
- **It wins over your saved keyboard.** It behaves exactly like picking the board in Setup: QWERTY, or your saved custom layout for that board. If it names the keyboard you were already on, your saved layout choice is left alone.
- **It's remembered**, so the plain address next time starts on the same board.
- **An unknown value is ignored**, and the browser console lists the valid names.
- **Running locally:** open `index.html?kb=voyager` the same way.

### Display tab

- **Keyboard Size:** Small, Compact or Large.
- **Menu Animation:** the moving stars on the start screen.
- **Music:** the combo-driven music (on by default). Also controls the start-screen tune.
- **Reduced motion:** no screen shake, and explosions use fewer sparks. Until you choose, it follows your system's "reduce motion" setting.
- **Colour-blind friendly:** enemies, lasers and keys use **blue** (left hand) and **orange** (right hand) instead of cyan and pink.
- **Upgrade picks:** turn the perk screen on or off.

### Data tab

- **Export progress** saves a backup file with your records, typing statistics, layout and settings.
- **Import progress** restores such a file, e.g. on another computer.
- **Reset settings** puts hardware, layout, division, keyboard size and menu animation back to defaults. Records, statistics and saved custom layouts are kept.
- **Clear word list cache** forgets the downloaded word list so it's downloaded again next time.
- **Wipe everything** deletes records, statistics, saved layouts, settings and the word cache after a confirmation. It can't be undone, so export a backup first.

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
| **Y / N** (after shooting the ARCADE drone) | Start arcade mode or skip it. In arcade: **arrows or WASD** fly, **Space** fires, **Enter** fires the EMP smart bomb. |
| **Esc** | Pause or resume. |
| **PAUSE** button (bottom left) | Same as Esc. |
| **EXIT** button / **EXIT TO MAIN SCREEN** | End the run and return to the title screen. |

**Pause and exit.** Pausing freezes everything, and your WPM and combo timing aren't affected. The game also pauses itself if the tab or window loses focus. **Exiting ends the run with no score and can't be resumed**, so settings can never change mid-run. Your typing statistics are still saved.

---

## Training and progress

**What the game measures.** For every pair of keys you type in sequence, it records how fast you were and how often you slipped. That's stored in your browser and grows over time.

**Where it shows up**

- **Focus keys and focus waves:** your weakest pairs get a yellow dot on the keyboard and show up more often in words.
- **Suspect bigrams:** before you have history, the game flags same-finger pairs that are common in English on *your* layout, so a brand-new player already gets targeted words.
- **Hand and finger aware:** keys are tagged by hand and finger from the layout. Pairs are classed as same-finger, same-hand, alternating or thumb.
- **Tiers and ranks:** each pair earns **Bronze, Silver or Gold** from accuracy and speed over time. The points add up to a rank: **Cadet, Pilot, Ace, Commander, Admiral**.
- **End screen:** your rank, pairs that levelled up, your most improved pair, the difficulty, your **top 5 problem keys** as text, and a keyboard heatmap (blue = fast and accurate, pink = slow or error-prone). **Enter** plays again.
- **Records:** the Hall of fame keeps your **all-time high** and your **last 10 runs** (date and time, duration, difficulty, wave, score and top 5 problem keys). Exited runs aren't recorded.

The effect of the game on real typing speed hasn't been measured. It's built on deliberate-practice ideas: target weaknesses, give immediate feedback.

---

## Words

Words are the most common English words of 3 to 8 letters. The list is fetched once from the public *google-10000-english* list and cached in your browser. Names, places, brands and abbreviations are filtered out, and a smaller built-in list is used if the download fails. Easier levels start with the most common words and widen as waves progress.

Meet a word you don't like? Add it to `BLOCKED_WORDS` in `js/config.js`.

---

## Tips for beginners

- Brand new to typing? Start on **Beginner**. Otherwise start on **Academy**, keep the **Compact** keyboard, and follow the **white glow** to learn where each key lives.
- **Accuracy before speed.** The score multiplier rewards clean typing far more than fast typing.
- Look at the **word helper**, pick one word, finish it, pick the next.
- A typo costs only a little in normal waves. Don't freeze, keep typing!
- Ignore the purple **UFO** until you're comfortable. It's only a bonus.
- In a **Centipede wave**, a slip splits the snake. Finish the front part first, then the rear.
- In **arcade mode**, grab a shield before the boss: it can save you from the tractor beam.
- Use **Pause** to take a breather. Esc any time.
- After a run, check your **problem keys** and let the yellow dots tell you what to practise.

---

## Questions and troubleshooting

**Why are some letters purple?**
That's the optional Bonus UFO. You never have to type it.

**What are the pink mushrooms?**
Letters you shot in a Centipede wave, worth 20 points each at the start of the next wave.

**Why are some of my keys gray with a padlock?**
A boss stole them after a mistake. They stay as gray ghosts so you can still find them. Type the 5 practice words to win them back.

**Why are some keys very dim on Beginner?**
They're not open yet. Beginner starts with the home row and opens more keys as you type clean.

**Why can't I resume after pressing Exit?**
On purpose: it stops settings from changing mid-run. Use **Pause** (Esc) for a break.

**Why does the game pause when I switch tabs?**
So you can't lose health while away. Resume with Esc or the RESUME button.

**I changed the keyboard and my custom layout is gone.**
It isn't! Switching hardware starts on QWERTY. Switch back to the keyboard your JSON was made for and choose *Custom JSON* in the Logical Layout list.

**Some letters don't appear in my custom layout.**
Only letters on the chosen layer are used. Pick another layer, or check the layer has the right number of keys.

**The end screen is too tall for my window.**
It scrolls. A taller window or zooming out also helps.

**Can I open the game straight on my keyboard?**
Yes. Add `?kb=voyager` (or `glove80`, `go60`, `corne`, `orca`, `ansi60`) to the address. See *Startup switch* under Settings.

**How do I start over?**
Setup, Data tab: **Reset settings** (keeps records and layouts), **Clear word list cache**, or **Wipe everything** (deletes all saved data after a confirmation).

---

## Your data

Records, typing statistics, your custom layout, keyboard size and chosen keyboard (including one picked with `?kb=`) are stored **in your browser** (localStorage). Nothing is sent anywhere. The only network request is the one-time download of the word list. Clearing your browser data removes everything, and *Wipe everything* in Setup, Data does too.

---

## For developers

Plain HTML, CSS and JavaScript. **No build step.**

| File | What's in it |
|---|---|
| `index.html`, `css/styles.css` | The page and its styles |
| `js/config.js` | Hardware geometry, difficulty, words, helpers, build/save versions |
| `js/entities.js` | Enemies, boss, lasers |
| `js/arcade.js` | The optional arcade mode: the Y/N question, four shoot-out levels, power-ups and the tractor-beam capture. All tuning numbers are in the `ARC` block at the top |
| `js/coach.js` | The Beginner flight training |
| `js/perks.js` | The perk picks after each sector |
| `js/music.js` | The combo-driven music and the start-screen tune |
| `js/main.js` | Game loop, input, interface, records, and the `?kb=` startup switch (`KB_ALIASES`, `applyStartupKeyboard()`) |
| `tools/balance-sim.js` | Balance tool: runs the real game code headlessly with scripted typists of different skill and prints survival, waves and score. Use it to tune difficulty before changing numbers |
| `tools/harness.js` | The headless harness the tests and balance tool run on |

- **Tests:** `npm test` runs the full suite (smoke, practice, pacing, snake, persistence, menu, hardware, css, modifiers, curve, music, input, clutter, boss, arcade, perks, stage, access, beginner and version tests).
- **Publishing:** the game is a static site. Upload the files to the repository root and enable GitHub Pages on the `main` branch.

---

## Releasing

Browsers cache files, so every release needs a new build number. **Do not touch `CURRENT_VERSION`** in `js/config.js`: that's the *save format* version, and changing it wipes every player's saved records, bigram stats and custom layouts. Only bump it if the save format itself changes.

1. Change `BUILD_VERSION` in `js/config.js`.
2. In `index.html`, change `window.GK_BUILD` and the `?v=` on every script and stylesheet tag to the same number.
3. Run `npm test`. `tests/version.test.js` fails if anything is missed (a tag without `?v=`, a different number, or a script that `index.html` or the test harness doesn't load).
4. Ship, and tell returning players to hard-reload once (Ctrl+Shift+R).

**How it protects players:** a fresh `index.html` asks for new file URLs, so it never mixes with stale files. If a browser keeps a stale `index.html` next to fresh scripts, the cache guard at the top of `js/config.js` notices the mismatch and reloads once onto an uncached address with a short "Game updated. Reloading..." message. It can't loop, because it remembers the attempt for the session.

---

## Credits and licence

Inspired by the capture-and-rescue mechanic of Galaga (Namco). Not affiliated.

The word list is *google-10000-english*, derived from the Google Web Trillion Word Corpus (Norvig / Kaufman). It's fetched at run time, not included here, and its own licence (educational and personal use) applies to it.

© 2026 Moosy Research. All rights reserved. See `LICENSE`.
