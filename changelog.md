## v2.5.0

### Added
- **Custom Lorebook Tab Icons:** Assign any emoji or symbol to each pinned Lorebook tab (with quick-pick emojis) inside the Lorebook tab bar. Updates the tab, gallery tile, card badge, list placeholder, Lorebook picker, and Active Cast popup.
- **Random Preset Colors:** Newly created presets now automatically pick a distinct color from a curated dark-theme palette (preferring unused colors) instead of always defaulting to purple.
- **Server File Storage for Uploaded Images:** Newly uploaded Preset cover images and Lorebook entry images now upload to SillyTavern's `/user/files/` (`character-recaller_*.jpg`) instead of embedding large base64 strings inside `settings.json`, keeping settings saves fast and synced across desktop and mobile. Owned files are automatically deleted when replaced, removed, or cleared. *(Fallback to compressed Data URL if upload fails. Note: exclude `character-recaller_*` if running ST's Clean-Up tool.)*
- **Orphaned Data Cleanup:** Added a **Clean Up Orphaned Data** button under `⚙ → Reset & Data Management` (also runs safely on `APP_READY` once characters finish loading) to remove stale records for deleted/renamed character PNGs, deleted lorebook entry UIDs (for loaded books), and removed Custom Combo references.
- **Tab Removal Warning:** Unpinning a Lorebook tab now clearly warns that saved selections, overrides, custom images, and icon settings for that lorebook will be cleared across all chats and scenarios (without touching your actual SillyTavern lorebook file).

### Changed
- Renamed **`Custom (On the Fly)`** / **`Custom (Inline)`** to **`Custom`** for cleaner labeling.
- Extended the **"already active in ST's Lorebooks"** warning toast from **3 seconds** to **6 seconds**.

### Fixed
- Fixed deleted/renamed pinned Lorebooks getting stuck on *"Loading lorebook entries..."* — now displays a clear *"Lorebook Not Found"* state with a remove button.
- Fixed deleted Saved Combo references falling back cleanly to `description` instead of logging unknown field warnings.
- Fixed jQuery `.data()` auto-casting numeric/boolean-like IDs/names by switching internal key lookups to `.attr()`.
- Fixed white `<optgroup>` dropdown popups in Firefox (`color-scheme: dark` + explicit `optgroup` styling).
- Removed duplicate entry title on text-only Lorebook gallery cards and moved *"Content read-only"* to its own centered footer line in the Lorebook popover so it doesn't clip the border.

### Performance
- Added an `O(1)` cached character `Map` lookup (replacing repeated linear scans across cast resolution, badge counts, and rendering).
- Added a `120ms` debounce on character and preset search inputs.
- Added `decoding="async"` to all gallery, list, and preset images for smoother scrolling.
