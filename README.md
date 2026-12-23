# Character Recaller

> **Status: Work in Progress (WIP)** — Actively being developed and refined. Features, UI layouts, and settings formats may still evolve between updates.

A **read-only** SillyTavern extension that lets you recall character cards and lorebook entries dynamically per chat, per scenario card, or through reusable cast presets—without duplicating cards into separate lorebooks, cluttering group chats, or modifying your chat/character/lorebook files on disk.

---

## Why Character Recaller?

* **Single source of truth:** Keep every character card once in your Character Library and pull them into any chat or RPG scenario dynamically—edits to a card apply everywhere automatically.
* **Group Chat alternative:** Add, remove, or temporarily disable characters per chat without creating bloated group chats or altering shared scenarios.
* **100% Read-Only & Clean Storage:** Never edits `.png` character cards, never writes to `.json` lorebook files, and never injects foreign metadata into `.jsonl` chat files. All extension configs are stored in SillyTavern's `settings.json` and linked per chat via SillyTavern's built-in `chatMetadata.integrity` UUID (so renaming chats never breaks your setup).

---

## Requirements

* **SillyTavern 1.15+** *(tested on 1.19.1)* with the Macro Engine enabled.
* **`lazyLoadCharacters: false`** in SillyTavern's `config.yaml` *(default in SillyTavern)*.
  > If `lazyLoadCharacters: true` is enabled, SillyTavern only loads card stubs until a card is manually opened in the library, which prevents unloaded cards from resolving in macros or injections.

---

## Installation

1. Open SillyTavern and go to **Extensions → Install Extension**.
2. Paste the repository URL:
   ```text
   https://github.com/Crashmania468/Character-Recaller
   ```
3. Click **Install** and reload SillyTavern.

---

## Opening the Panel

* **Floating Launcher Button:** Draggable circular button showing a live badge of active characters/entries for the current session.
  * **Click:** Open/close Character Recaller.
  * **Hold (0.5s) or Right-Click:** View a grouped **Active Cast & Lore** quick list (`This Chat`, `This Scenario`, `Preset`).
* **Wand Menu:** Click **Character Recaller** in the chat bar extensions menu.
* **Extensions Panel:** **Extensions → Character Recaller → Open Character Recaller**.
* **Slash Command:** `/recaller` *(supports `open`, `close`, `toggle`)*.

---

## Core Features

### 1. Layered Cast & Override System
* **`This Scenario`:** Set global baseline characters/lore entries that automatically load whenever you chat using a specific scenario/character card.
* **`This Chat`:** Shows the final merged cast and lets you add per-chat guests or override inherited Scenario/Preset entries just for the current chat.
  * **Priority order:** `This Chat Override` → `This Scenario` → `Chat-linked Presets` → `Scenario-linked Presets`.
  * **Overriding Info & Auto-Revert:** Overridden cards display an `Overriding:` source list and a **`↺ Reset`** button to snap back to their baseline. Toggling or editing an override back to match its baseline automatically clears the override.
* **Color-Coded Sources:** Distinct customizable border, dot, and badge colors for **This Chat** *(green)*, **This Scenario** *(blue)*, **Preset** *(purple/custom)*, and **Override** *(amber)*.

### 2. Reusable Presets (`Presets` Tab)
* Group characters into reusable sets (e.g., cast rosters from a show or setting) with instant auto-numbered creation (`Group Preset`, `Group Preset (2)`).
* Customize each preset with a **custom color**, **Markdown description** (with Preview/Edit toggle), and an optional **custom cover image** (replaces the 2×4 mini-avatar preview grid).
* Link presets live to **`Chat`** or **`Scenario`**—updating a preset updates every linked chat/scenario automatically.
* Search preset names/descriptions or filter presets containing a specific character.

### 3. Pinned Read-Only Lorebook Tabs (`+` Button)
* Click **`+`** next to the tabs to pin any SillyTavern Lorebook as its own tab (great for persona powers, traits, status effects, or scenario toggles).
* Toggle entries per **`This Chat`** or **`This Scenario`**, override placement/strategy/order/trigger %, and optionally attach custom portrait images.
* **Active-in-ST Failsafe:** If an entry is already turned on and active in SillyTavern's Lorebooks for the current chat or scenario (Global, Chat-bound, Scenario, or Persona), Character Recaller skips duplicate injection and shows a 3-second warning prompting you to disable it in ST's Lorebook Manager first.

### 4. List & Gallery Views + Customization (`⚙` Settings)
* **Gallery & List modes:** Tap/click cards to toggle; hold (0.5s), right-click, or click the corner **`⚙`** button to open per-card placement controls (`Strategy`, `Keywords`, `Position` across all 9 Lorebook positions, `Depth`, `Order`, `Trigger %`, and `Field`).
* **Stay-in-place toggling:** Toggling items inside `Enabled` or `Disabled` filters updates their state in place until you close the panel or change tabs/filters.
* **Performance & Mobile UX:**
  * Loads SillyTavern thumbnails first with automatic fallback to full PNGs *(or toggle Full PNG directly)*.
  * Configurable pagination (`25`, `50`, `100`, `200`, `All`, `Custom`) and adjustable Gallery card size slider.
  * Fixed & centered panel by default, with 4-way **Drag & 8-Border Resize** modes (`Enabled`, `Desktop only`, `Mobile only`, `Disabled`), popup animation toggle, and full **Interface Theme** customization.

---

## Macros & Custom Combos

You can pull card fields dynamically inside **Author's Note**, **Lorebooks / Outlets**, or **Character Card fields**:

* **`{{card::Character Name}}`** — Pulls the configured default field from `⚙` Settings.
* **`{{cardfield::Character Name::field}}`** — Pulls a specific field, saved Custom Combo, or inline `+` combo.
* **Duplicate name fallback:** Reference the exact PNG filename if two cards share a display name (e.g., `{{card::Amy Rose.png}}`).
* Automatically replaces `{{char}}` inside pulled card text with that character's name and `{{user}}` with your active persona name *(configurable in Settings)*.

### Saved Custom Combos & Inline Combos
* Create up to **10 named Custom Combos** in **`⚙ → Saved Custom Combos`** and select them by name from any card's `Field` dropdown or macro settings.
* Use **`custom`** to pull your default Macro Combo, **`Custom (On the Fly)`** on individual cards, or combine any fields inline with `+`:
  ```text
  {{cardfield::Amy Rose::pers+scen+examples}}
  ```

### Available Fields & Aliases

| Field | Alias(es) | Pulls |
|---|---|---|
| `description` | `desc` | Description |
| `personality` | `pers` | Personality |
| `scenario` | `scen` | Scenario |
| `first_mes` | `first`, `greeting` | First Message |
| `mes_example` | `examples`, `dialogue` | Dialogue Examples |
| `creator_notes` | `notes`, `creatorcomment` | Creator's Notes |
| `system_prompt` | `system` | System Prompt |
| `post_history_instructions` | `phi`, `jailbreak` | Post-History Instructions |
| `tags` | — | Comma-separated tags |
| `name` | — | Display name |
| `custom_combo` | `custom` | Default Macro Combo setting |
| `all` | `profile`, `summary` | Name, Description, Personality, Scenario |
