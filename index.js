const MODULE_NAME = 'character_recaller';
const LEGACY_MODULE_NAME = 'card_macros';
const MAX_CUSTOM_COMBOS = 10;
const DEFAULT_LORE_ICON = '📖';

const PRESET_COLOR_PALETTE = [
    '#b06cff', '#ff5c8a', '#00c2a8', '#ff8c42', '#e056fd', '#ff6b6b',
    '#20bf6b', '#f7b731', '#a55eea', '#0fb9b1', '#fd79a8', '#74b9ff',
];
const QUICK_EMOJIS = ['📖', '⚔️', '🛡️', '✨', '❤️', '🔥', '⚡', '👑', '💀', '🧬', '🎭', '🕵️', '💎', '🌟', '🌙', '🔮'];

const DEFAULT_THEME = {
    srcChat: '#4caf7d', srcScenario: '#4d9eff', srcPreset: '#b06cff', srcOverride: '#f5b041',
    bg: 'rgba(10, 10, 14, 0.94)', text: '#e2e2e6', muted: 'rgb(176, 176, 176)',
    accent: 'rgb(24, 71, 255)', accentDim: 'rgba(0, 51, 255, 0.4)', accentBg: 'rgba(98, 160, 234, 0.08)',
    headerBg: 'rgba(255, 255, 255, 0.04)', inputBg: 'rgba(0, 0, 0, 0.30)', danger: '#ff5c5c',
    border: '2px solid rgba(255, 255, 255, 0.09)', radius: '10px', blur: 'blur(14px)', font: 'system-ui, sans-serif',
};

const DEFAULT_COMBO = ['description', 'personality'];
const DEFAULT_PLACEMENT = { strategy: 'constant', position: 'before_char', depth: 4, order: 100, trigger: 100, field: 'description', customCombo: [...DEFAULT_COMBO] };

const COMBO_FIELDS = [
    { key: 'name', short: 'Name', heading: 'Name' }, { key: 'description', short: 'Desc', heading: 'Description' },
    { key: 'personality', short: 'Pers', heading: 'Personality' }, { key: 'scenario', short: 'Scen', heading: 'Scenario' },
    { key: 'mes_example', short: 'Examples', heading: 'Dialogue Examples' }, { key: 'first_mes', short: 'First Mes', heading: 'First Message' },
    { key: 'system_prompt', short: 'Sys Prompt', heading: 'System Prompt' }, { key: 'post_history_instructions', short: 'Post-Hist', heading: 'Post-History Instructions' },
    { key: 'creator_notes', short: 'Notes', heading: "Creator's Notes" }, { key: 'tags', short: 'Tags', heading: 'Tags' },
];

const SOURCE_COLOR_FIELDS = [
    { key: 'srcChat', label: 'This Chat Color' }, { key: 'srcScenario', label: 'This Scenario Color' },
    { key: 'srcPreset', label: 'Preset Color (default)' }, { key: 'srcOverride', label: 'Override Color' },
];

const THEME_FIELDS = [
    { key: 'bg', label: 'Background', isColor: true }, { key: 'text', label: 'Text', isColor: true },
    { key: 'muted', label: 'Muted Text', isColor: true }, { key: 'accent', label: 'Accent', isColor: true },
    { key: 'accentDim', label: 'Accent Dim', isColor: true }, { key: 'accentBg', label: 'Accent BG', isColor: true },
    { key: 'headerBg', label: 'Header BG', isColor: true }, { key: 'inputBg', label: 'Input BG', isColor: true },
    { key: 'danger', label: 'Disabled / Danger Color', isColor: true },
    { key: 'blur', label: 'Blur', isColor: false }, { key: 'border', label: 'Border', isColor: false },
    { key: 'radius', label: 'Corner Radius', isColor: false }, { key: 'font', label: 'Font Family', isColor: false },
];

const DEFAULT_SETTINGS = {
    enabled: true, showFloatingButton: true, floatingButtonPos: null, missingMode: 'empty',
    defaultField: 'description', defaultMacroCombo: [...DEFAULT_COMBO], replaceCharMacro: true, replaceUserMacro: true,
    defaultViewMode: 'remember', lastViewMode: 'list', imageQuality: 'thumbnail', galleryCardSize: 126,
    animationsEnabled: true, pageSizeMode: '25', pageSizeCustom: 25, panelSize: 'default', dragMode: 'disabled',
    closeOnOutsideClick: false, defaultPlacement: { ...DEFAULT_PLACEMENT, customCombo: [...DEFAULT_COMBO] },
    customCombos: [], pinnedLorebooks: [], loreIcons: {}, loreImages: {},
    chats: {}, scenarios: {}, chatLore: {}, scenarioLore: {}, presets: [], chatPresets: {}, scenarioPresets: {},
    theme: { ...DEFAULT_THEME },
};

const FIELD_ALIASES = {
    name: 'name', description: 'description', desc: 'description', personality: 'personality', pers: 'personality',
    scenario: 'scenario', scen: 'scenario', first_mes: 'first_mes', first_message: 'first_mes', first: 'first_mes',
    greeting: 'first_mes', mes_example: 'mes_example', examples: 'mes_example', example: 'mes_example', dialogue: 'mes_example',
    creator_notes: 'creator_notes', creatorcomment: 'creator_notes', notes: 'creator_notes',
    system_prompt: 'system_prompt', system: 'system_prompt', post_history_instructions: 'post_history_instructions',
    phi: 'post_history_instructions', jailbreak: 'post_history_instructions', tags: 'tags',
    custom: 'custom_combo', custom_combo: 'custom_combo', description_personality: 'description_personality',
    desc_pers: 'description_personality', all: 'all', profile: 'all', summary: 'all',
};

const POSITION_OPTIONS = [
    { value: 'before_char', label: '↑ Char' }, { value: 'after_char', label: '↓ Char' },
    { value: 'before_em', label: '↑ EM' }, { value: 'after_em', label: '↓ EM' },
    { value: 'before_an', label: '↑ AN' }, { value: 'after_an', label: '↓ AN' },
    { value: 'at_depth_system', label: '@D ⚙️ System' }, { value: 'at_depth_user', label: '@D 👤 User' }, { value: 'at_depth_assistant', label: '@D 🤖 Assistant' },
];
const WI_NUM_TO_POS = { 0: 'before_char', 1: 'after_char', 2: 'before_an', 3: 'after_an', 5: 'before_em', 6: 'after_em' };
const POSITION_TO_WI = {
    before_char: { position: 0, role: 0 }, after_char: { position: 1, role: 0 }, before_an: { position: 2, role: 0 }, after_an: { position: 3, role: 0 },
    at_depth_system: { position: 4, role: 0 }, at_depth_user: { position: 4, role: 1 }, at_depth_assistant: { position: 4, role: 2 },
    before_em: { position: 5, role: 0 }, after_em: { position: 6, role: 0 },
};

const BASE_FIELD_OPTIONS = [
    { value: 'default', label: 'Default' }, { value: 'description', label: 'Description' }, { value: 'personality', label: 'Personality' },
    { value: 'scenario', label: 'Scenario' }, { value: 'all', label: 'Full Profile' }, { value: 'mes_example', label: 'Examples' },
];
const DEFAULT_VIEW_BUTTONS = [{ value: 'remember', label: 'Remember last' }, { value: 'list', label: 'List' }, { value: 'gallery', label: 'Gallery' }];
const PANEL_SIZE_BUTTONS = [{ value: 'default', label: 'Default' }, { value: 'expanded', label: 'Expanded' }];
const DRAG_MODE_BUTTONS = [{ value: 'enabled', label: 'Enabled' }, { value: 'desktop', label: 'Desktop only' }, { value: 'mobile', label: 'Mobile only' }, { value: 'disabled', label: 'Disabled' }];
const IMAGE_QUALITY_BUTTONS = [{ value: 'thumbnail', label: 'Thumbnails' }, { value: 'full', label: 'Full PNG' }];
const PAGE_SIZE_BUTTONS = [{ value: '25', label: '25' }, { value: '50', label: '50' }, { value: '100', label: '100' }, { value: '200', label: '200' }, { value: 'all', label: 'All' }, { value: 'custom', label: 'Custom' }];
const DEFAULT_MACRO_FIELD_BUTTONS = [{ value: 'description', label: 'Description' }, { value: 'personality', label: 'Personality' }, { value: 'scenario', label: 'Scenario' }, { value: 'all', label: 'Full Profile' }];

let macrosRegistered = false, slashRegistered = false, wiHookRegistered = false, inlineDialogCallback = null;
const activeStack = new Set();
const loreBookCache = new Map(); // bookName -> data object | null (missing)
let lastActiveSTEntries = new Set();
let charMapCache = { ref: null, len: -1, byAvatar: new Map() };
let searchTimer = null, presetSearchTimer = null;

const uiState = {
    tab: 'chat', loreScope: 'chat', viewMode: 'list', showTheme: false, search: '', filter: 'all',
    presetSearch: '', presetCharFilter: '', page: 1, editingPresetId: null, editorPresetId: null,
    editorDescMode: 'preview', editorImageDraft: '', popoverItem: null,
};

const measureCanvas = document.createElement('canvas');
const measureCtx = measureCanvas.getContext('2d');

function normalizeComboArray(arr) {
    if (!Array.isArray(arr)) return [];
    const valid = new Set(COMBO_FIELDS.map(f => f.key));
    const picked = new Set(arr.map(x => FIELD_ALIASES[String(x).toLowerCase()]).filter(k => valid.has(k)));
    return COMBO_FIELDS.map(f => f.key).filter(k => picked.has(k));
}

function getSettings() {
    const ctx = globalThis.SillyTavern?.getContext?.();
    if (!ctx) return { ...DEFAULT_SETTINGS, defaultMacroCombo: [...DEFAULT_COMBO], defaultPlacement: { ...DEFAULT_PLACEMENT, customCombo: [...DEFAULT_COMBO] }, theme: { ...DEFAULT_THEME } };
    if (!ctx.extensionSettings[MODULE_NAME]) {
        const legacy = ctx.extensionSettings[LEGACY_MODULE_NAME];
        ctx.extensionSettings[MODULE_NAME] = legacy ? { ...legacy } : {};
    }
    const store = ctx.extensionSettings[MODULE_NAME];
    if (store.dragMode === undefined && store.allowPanelDrag !== undefined) store.dragMode = store.allowPanelDrag ? 'enabled' : 'disabled';
    for (const [key, val] of Object.entries(DEFAULT_SETTINGS)) {
        if (store[key] === undefined) {
            if (key === 'theme') store[key] = { ...DEFAULT_THEME };
            else if (key === 'defaultPlacement') store[key] = { ...DEFAULT_PLACEMENT, customCombo: [...DEFAULT_COMBO] };
            else if (key === 'defaultMacroCombo') store[key] = [...DEFAULT_COMBO];
            else if (Array.isArray(val)) store[key] = [];
            else if (val && typeof val === 'object') store[key] = {};
            else store[key] = val;
        }
    }
    if (store.injectionEnabled !== undefined && store.enabled === undefined) store.enabled = Boolean(store.injectionEnabled);
    if (store.viewMode && !store.lastViewMode) store.lastViewMode = store.viewMode;
    for (const k of ['chats', 'scenarios', 'chatLore', 'scenarioLore', 'loreImages', 'loreIcons', 'chatPresets', 'scenarioPresets']) store[k] ??= {};
    for (const k of ['presets', 'customCombos', 'pinnedLorebooks']) if (!Array.isArray(store[k])) store[k] = [];
    if (!Array.isArray(store.defaultMacroCombo)) store.defaultMacroCombo = [...DEFAULT_COMBO];
    store.defaultPlacement ??= {};
    for (const [k, v] of Object.entries(DEFAULT_PLACEMENT)) if (store.defaultPlacement[k] === undefined) store.defaultPlacement[k] = k === 'customCombo' ? [...DEFAULT_COMBO] : v;
    if (!Array.isArray(store.defaultPlacement.customCombo)) store.defaultPlacement.customCombo = [...DEFAULT_COMBO];
    store.theme ??= {};
    if (store.theme.srcChat === undefined && store.theme.success !== undefined) store.theme.srcChat = store.theme.success;
    for (const [k, v] of Object.entries(DEFAULT_THEME)) if (store.theme[k] === undefined) store.theme[k] = v;
    return store;
}

// Fast O(1) character lookup map (rebuilt only when array ref/length changes)
function getCharByAvatarMap() {
    const chars = globalThis.SillyTavern?.getContext?.()?.characters;
    if (!Array.isArray(chars)) return new Map();
    if (charMapCache.ref !== chars || charMapCache.len !== chars.length) {
        const m = new Map();
        for (const c of chars) if (c?.avatar) m.set(c.avatar, c);
        charMapCache = { ref: chars, len: chars.length, byAvatar: m };
    }
    return charMapCache.byAvatar;
}

function getLorebookIcon(bookName) { return String(getSettings().loreIcons?.[bookName] || '').trim() || DEFAULT_LORE_ICON; }
function getPresetColor(preset) { return String(preset?.color ?? '').trim() || getSettings().theme.srcPreset || DEFAULT_THEME.srcPreset; }

function pickRandomPresetColor() {
    const used = new Set(getSettings().presets.map(p => String(p.color || '').toLowerCase()));
    const unused = PRESET_COLOR_PALETTE.filter(c => !used.has(c.toLowerCase()));
    const pool = unused.length ? unused : PRESET_COLOR_PALETTE;
    return pool[Math.floor(Math.random() * pool.length)];
}

function getUniqueName(rawName, existingList, fallback) {
    const base = String(rawName ?? '').trim() || fallback;
    const set = new Set(existingList.map(n => String(n ?? '').trim().toLowerCase()));
    if (!set.has(base.toLowerCase())) return base;
    let n = 2; while (set.has(`${base} (${n})`.toLowerCase())) n++;
    return `${base} (${n})`;
}

// Upload compressed images to ST's /user/files/ (keeps settings.json lean, syncs desktop + mobile)
async function uploadImageToSTFiles(dataUrl, prefix = 'img') {
    const ctx = globalThis.SillyTavern?.getContext?.();
    if (!ctx?.getRequestHeaders || !String(dataUrl).startsWith('data:')) return dataUrl;
    try {
        const base64 = String(dataUrl).split(',')[1];
        const name = `character-recaller_${prefix}_${Date.now()}_${Math.floor(Math.random() * 1e4)}.jpg`;
        const res = await fetch('/api/files/upload', { method: 'POST', headers: ctx.getRequestHeaders(), body: JSON.stringify({ name, data: base64 }) });
        if (!res.ok) return dataUrl;
        const json = await res.json();
        return json?.path || dataUrl;
    } catch { return dataUrl; }
}

async function deleteUploadedFileIfOwned(path) {
    if (!path || !String(path).includes('character-recaller_')) return;
    const ctx = globalThis.SillyTavern?.getContext?.();
    if (!ctx?.getRequestHeaders) return;
    try { await fetch('/api/files/delete', { method: 'POST', headers: ctx.getRequestHeaders(), body: JSON.stringify({ path }) }); } catch {}
}

function isMobileDevice() {
    return Boolean(window.matchMedia?.('(max-width: 768px)').matches || (window.matchMedia?.('(pointer: coarse)').matches && window.innerWidth <= 1024));
}

function isDragEnabledNow() {
    const mode = getSettings().dragMode || 'disabled';
    if (mode === 'enabled') return true;
    if (mode === 'disabled') return false;
    return mode === 'desktop' ? !isMobileDevice() : isMobileDevice();
}

function getEffectivePageSize() {
    const s = getSettings(), mode = String(s.pageSizeMode || '25');
    if (mode === 'all') return Infinity;
    const n = Number.parseInt(mode === 'custom' ? s.pageSizeCustom : mode, 10);
    return Number.isFinite(n) && n >= 1 ? n : 25;
}

// Safe orphan/garbage cleanup for deleted cards, deleted lore entries, & broken combo refs
function cleanupOrphanData() {
    const ctx = globalThis.SillyTavern?.getContext?.();
    if (!ctx) return 0;
    const settings = getSettings();
    let removed = 0;

    // 1. Migrate deprecated Desc + Pers
    const fixCombo = obj => {
        if (!obj) return;
        if (obj.field === 'description_personality') {
            obj.field = 'custom_combo';
            if (!Array.isArray(obj.customCombo) || !obj.customCombo.length) obj.customCombo = [...DEFAULT_COMBO];
            removed++;
        } else if (String(obj.field || '').startsWith('combo:')) {
            const cid = String(obj.field).slice(6);
            if (!settings.customCombos.some(c => c.id === cid)) { obj.field = 'description'; removed++; }
        }
    };
    if (settings.defaultField === 'description_personality') { settings.defaultField = 'custom_combo'; settings.defaultMacroCombo = [...DEFAULT_COMBO]; removed++; }
    else if (String(settings.defaultField || '').startsWith('combo:') && !settings.customCombos.some(c => c.id === settings.defaultField.slice(6))) { settings.defaultField = 'description'; removed++; }
    fixCombo(settings.defaultPlacement);

    // 2. Clean deleted character avatars ONLY when library is confirmed non-empty
    const validAvatars = new Set((ctx.characters || []).map(c => c?.avatar).filter(Boolean));
    if (validAvatars.size > 0) {
        for (const [chatKey, map] of Object.entries(settings.chats)) {
            if (!map || typeof map !== 'object') { delete settings.chats[chatKey]; removed++; continue; }
            for (const [av, e] of Object.entries(map)) {
                if (!validAvatars.has(av)) { delete map[av]; removed++; } else fixCombo(e);
            }
            if (!Object.keys(map).length) delete settings.chats[chatKey];
        }
        for (const [scenAv, map] of Object.entries(settings.scenarios)) {
            if (!validAvatars.has(scenAv) || !map || typeof map !== 'object') { delete settings.scenarios[scenAv]; removed++; continue; }
            for (const [av, e] of Object.entries(map)) {
                if (!validAvatars.has(av) || !e?.enabled) { delete map[av]; removed++; } else fixCombo(e);
            }
            if (!Object.keys(map).length) delete settings.scenarios[scenAv];
        }
        for (const scenAv of Object.keys(settings.scenarioLore)) {
            if (!validAvatars.has(scenAv)) { delete settings.scenarioLore[scenAv]; removed++; }
        }
        for (const scenAv of Object.keys(settings.scenarioPresets)) {
            if (!validAvatars.has(scenAv)) { delete settings.scenarioPresets[scenAv]; removed++; }
        }
        for (const p of settings.presets) {
            if (!p?.entries) continue;
            for (const [av, e] of Object.entries(p.entries)) {
                if (!validAvatars.has(av) || !e?.enabled) { delete p.entries[av]; removed++; } else fixCombo(e);
            }
        }
    }

    // 3. Clean stale lorebook entry UIDs (only for books currently pinned & successfully loaded)
    const pinnedSet = new Set(settings.pinnedLorebooks);
    const isLoreKeyValid = (wiKey) => {
        const p = parseLoreKey(wiKey);
        if (!p || !pinnedSet.has(p.bookName)) return false;
        const bookData = loreBookCache.get(p.bookName);
        if (bookData === undefined) return true; // not loaded yet; keep safe
        if (bookData === null) return true;
        return Boolean(bookData.entries?.[p.uid]);
    };
    for (const storeName of ['chatLore', 'scenarioLore']) {
        for (const [k, map] of Object.entries(settings[storeName])) {
            if (!map || typeof map !== 'object') { delete settings[storeName][k]; removed++; continue; }
            for (const [wiKey, e] of Object.entries(map)) {
                if (!isLoreKeyValid(wiKey) || (storeName === 'scenarioLore' && !e?.enabled)) { delete map[wiKey]; removed++; }
            }
            if (!Object.keys(map).length) delete settings[storeName][k];
        }
    }
    for (const [wiKey, url] of Object.entries(settings.loreImages)) {
        if (!isLoreKeyValid(wiKey)) { deleteUploadedFileIfOwned(url); delete settings.loreImages[wiKey]; removed++; }
    }

    if (removed > 0) ctx.saveSettingsDebounced?.();
    return removed;
}

function purgeLorebookData(bookName) {
    const settings = getSettings();
    const prefix = `wi::${bookName}::`;
    for (const storeName of ['chatLore', 'scenarioLore']) {
        for (const [k, map] of Object.entries(settings[storeName])) {
            for (const wiKey of Object.keys(map || {})) if (wiKey.startsWith(prefix)) delete map[wiKey];
            if (!Object.keys(map || {}).length) delete settings[storeName][k];
        }
    }
    for (const [wiKey, url] of Object.entries(settings.loreImages)) {
        if (wiKey.startsWith(prefix)) { deleteUploadedFileIfOwned(url); delete settings.loreImages[wiKey]; }
    }
    delete settings.loreIcons[bookName];
    loreBookCache.delete(bookName);
    settings.pinnedLorebooks = settings.pinnedLorebooks.filter(b => b !== bookName);
}

function getCurrentScenarioAvatar() {
    const ctx = globalThis.SillyTavern?.getContext?.();
    return (!ctx || ctx.characterId == null) ? null : (ctx.characters?.[ctx.characterId]?.avatar || null);
}

function getCurrentChatKey() {
    const ctx = globalThis.SillyTavern?.getContext?.();
    if (!ctx) return null;
    const chatId = ctx.getCurrentChatId?.();
    if (!chatId) return null;
    const integrity = ctx.chatMetadata?.integrity;
    if (integrity && typeof integrity === 'string') {
        const key = `integrity:${integrity}`, legacyKey = `chatid:${chatId}`, settings = getSettings();
        let migrated = false;
        for (const name of ['chats', 'chatLore', 'chatPresets']) {
            if (!settings[name][key] && settings[name][legacyKey]) { settings[name][key] = settings[name][legacyKey]; delete settings[name][legacyKey]; migrated = true; }
        }
        if (migrated) ctx.saveSettingsDebounced();
        return key;
    }
    return `chatid:${chatId}`;
}

function escapeHtml(str) {
    return String(str ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function renderSafeMarkdown(raw) {
    let text = escapeHtml(String(raw ?? '').trim());
    if (!text) return '';
    const tokens = [];
    text = text.replace(/`([^`\n]+)`/g, (_, code) => `\u0000${tokens.push(`<code>${code}</code>`) - 1}\u0000`)
        .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>')
        .replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>').replace(/__([^_\n]+)__/g, '<strong>$1</strong>')
        .replace(/\*([^*\n]+)\*/g, '<em>$1</em>').replace(/~~([^~\n]+)~~/g, '<del>$1</del>');
    const out = []; let inList = false;
    for (const line of text.split('\n')) {
        const h = line.match(/^(#{1,3})\s+(.+)$/), li = line.match(/^\s*[-*]\s+(.+)$/), bq = line.match(/^&gt;\s?(.*)$/);
        if (li) { if (!inList) { out.push('<ul>'); inList = true; } out.push(`<li>${li[1]}</li>`); }
        else {
            if (inList) { out.push('</ul>'); inList = false; }
            if (h) out.push(`<h${h[1].length + 2}>${h[2]}</h${h[1].length + 2}>`);
            else if (bq) out.push(`<blockquote>${bq[1]}</blockquote>`);
            else if (!line.trim()) out.push('<div class="cr-md-gap"></div>');
            else out.push(`<p>${line}</p>`);
        }
    }
    if (inList) out.push('</ul>');
    return out.join('\n').replace(/\u0000(\d+)\u0000/g, (_, i) => tokens[Number(i)]);
}

function cssColorToHex(str) {
    const s = String(str ?? '').trim();
    if (/^#[0-9a-f]{6}$/i.test(s)) return s.toLowerCase();
    const sh = s.match(/^#([0-9a-f])([0-9a-f])([0-9a-f])$/i);
    if (sh) return `#${sh[1]}${sh[1]}${sh[2]}${sh[2]}${sh[3]}${sh[3]}`.toLowerCase();
    const rgb = s.match(/^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i);
    if (rgb) return `#${[rgb[1], rgb[2], rgb[3]].map(n => Math.min(255, Math.max(0, Number(n))).toString(16).padStart(2, '0')).join('')}`;
    return '#b06cff';
}

function hashStringToUid(str) {
    let h = 2166136261;
    const s = String(str ?? '');
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return 900000000 + (Math.abs(h >>> 0) % 99999999);
}

function buildAvatarImgHtml(ctx, avatar, altText, extraClass = '') {
    if (!avatar) return '';
    const fullUrl = `/characters/${encodeURIComponent(avatar)}`;
    let primary = fullUrl, fallback = '';
    if (getSettings().imageQuality !== 'full') {
        const thumbUrl = typeof ctx.getThumbnailUrl === 'function' ? ctx.getThumbnailUrl('avatar', avatar) : fullUrl;
        primary = thumbUrl; if (thumbUrl !== fullUrl) fallback = fullUrl;
    }
    const cls = extraClass ? ` class="${escapeHtml(extraClass)}"` : '', fb = fallback ? ` data-fallback="${escapeHtml(fallback)}"` : '';
    return `<img${cls} src="${escapeHtml(primary)}"${fb} alt="${escapeHtml(altText)}" loading="lazy" decoding="async" draggable="false" onerror="if(this.dataset.fallback&&!this.dataset.triedFallback){this.dataset.triedFallback='1';this.src=this.dataset.fallback;}else{this.style.visibility='hidden';}" />`;
}

function buildCircleToggleHtml(id, settingKey, checked, labelHtml) {
    return `<button type="button" id="${escapeHtml(id)}" class="cr-check-row${checked ? ' is-checked' : ''}" role="checkbox" aria-checked="${checked ? 'true' : 'false'}" data-setting-toggle="${escapeHtml(settingKey)}"><span class="cr-circle-check"><i class="fa-solid fa-check"></i></span><span>${labelHtml}</span></button>`;
}

function applyTheme() {
    const s = getSettings(), t = s.theme, sz = Math.min(400, Math.max(60, Number.parseInt(s.galleryCardSize, 10) || 126));
    const vars = {
        '--cr-src-chat': t.srcChat, '--cr-src-scenario': t.srcScenario, '--cr-src-preset': t.srcPreset, '--cr-src-override': t.srcOverride,
        '--cr-bg': t.bg, '--cr-text': t.text, '--cr-muted': t.muted, '--cr-accent': t.accent, '--cr-accent-dim': t.accentDim,
        '--cr-accent-bg': t.accentBg, '--cr-header-bg': t.headerBg, '--cr-input-bg': t.inputBg, '--cr-danger': t.danger,
        '--cr-border': t.border, '--cr-radius': t.radius, '--cr-blur': t.blur, '--cr-font': t.font, '--cr-card-size': `${sz}px`,
    };
    for (const sel of ['#cr_floating_panel', '#cr_floating_launcher', '#cr_card_popover', '#cr_active_list_popover', '#cr_macros_modal', '#cr_inline_dialog', '#cr_preset_editor_modal', '#cr_lore_picker_modal']) {
        const el = document.querySelector(sel);
        if (!el) continue;
        for (const [p, v] of Object.entries(vars)) el.style.setProperty(p, String(v));
        el.classList.toggle('cr-no-anim', !s.animationsEnabled);
    }
}

function positionFixedPanel() {
    const $p = $('#cr_floating_panel');
    if (!$p.length || !$p.hasClass('cr-open') || isDragEnabledNow()) return;
    const vv = window.visualViewport;
    const vw = vv ? vv.width : window.innerWidth;
    const vh = vv ? vv.height : window.innerHeight;
    const ox = vv ? vv.offsetLeft : 0;
    const oy = vv ? vv.offsetTop : 0;
    const expanded = getSettings().panelSize === 'expanded';
    const isMob = vw <= 640;

    const w = expanded
        ? Math.round(vw * 0.98)
        : (isMob ? Math.round(vw * 0.96) : Math.min(940, Math.round(vw * 0.95)));
    const h = expanded
        ? Math.round(vh * (isMob ? 0.95 : 0.94))
        : (isMob ? Math.round(vh * 0.84) : Math.min(760, Math.round(vh * 0.88)));

    const left = Math.round(ox + Math.max(4, (vw - w) / 2));
    const top = Math.round(oy + Math.max(4, (vh - h) / 2));
    const st = $p[0].style;

    st.setProperty('position', 'fixed', 'important');
    st.setProperty('transform', 'none', 'important');
    st.setProperty('margin', '0', 'important');
    st.setProperty('right', 'auto', 'important');
    st.setProperty('bottom', 'auto', 'important');
    st.setProperty('width', `${w}px`, 'important');
    st.setProperty('height', `${h}px`, 'important');
    st.setProperty('left', `${left}px`, 'important');
    st.setProperty('top', `${top}px`, 'important');
    st.setProperty('animation-name', getSettings().animationsEnabled ? 'crPopFree' : 'none', 'important');
}

function applyPanelLayout({ recenter = false } = {}) {
    const $p = $('#cr_floating_panel');
    if (!$p.length) return;
    const s = getSettings(), draggable = isDragEnabledNow();
    $p.toggleClass('is-expanded', s.panelSize === 'expanded');
    if (!draggable) {
        $p.removeClass('is-draggable');
        positionFixedPanel();
        return;
    }
    if (recenter || !$p.hasClass('is-draggable') || !$p[0].style.left) {
        $p.addClass('is-draggable');
        if ($p.hasClass('cr-open')) {
            const vv = window.visualViewport;
            const vw = vv ? vv.width : window.innerWidth;
            const vh = vv ? vv.height : window.innerHeight;
            const expanded = s.panelSize === 'expanded';
            const w = Math.min(expanded ? 1240 : 940, Math.round(vw * (expanded ? 0.98 : 0.95)));
            const h = Math.min(expanded ? Math.round(vh * 0.94) : 760, Math.round(vh * 0.88));
            const st = $p[0].style;
            st.setProperty('transform', 'none', 'important');
            st.setProperty('margin', '0', 'important');
            st.setProperty('right', 'auto', 'important');
            st.setProperty('bottom', 'auto', 'important');
            st.setProperty('left', `${Math.max(6, Math.round((vw - w) / 2))}px`, 'important');
            st.setProperty('top', `${Math.max(6, Math.round((vh - h) / 2))}px`, 'important');
            st.setProperty('width', `${w}px`, 'important');
            st.setProperty('height', `${h}px`, 'important');
        }
    } else {
        clampPanelInBounds();
    }
}

function clampPanelInBounds() {
    const $p = $('#cr_floating_panel');
    if (!$p.length || !$p.hasClass('cr-open') || !isDragEnabledNow()) return;
    const r = $p[0].getBoundingClientRect(), w = Math.min(r.width, Math.max(300, window.innerWidth - 12)), h = Math.min(r.height, Math.max(280, window.innerHeight - 12));
    $p.css({ left: `${Math.round(Math.min(Math.max(6, window.innerWidth - w - 6), Math.max(6, r.left)))}px`, top: `${Math.round(Math.min(Math.max(6, window.innerHeight - h - 6), Math.max(6, r.top)))}px`, width: `${Math.round(w)}px`, height: `${Math.round(h)}px` });
}

function clampPopoverInBounds($pop) {
    if (!$pop?.length || !$pop.hasClass('cr-open')) return;
    const r = $pop[0].getBoundingClientRect();
    let l = r.left, t = r.top;
    if (l + r.width > window.innerWidth - 10) l = Math.max(10, window.innerWidth - r.width - 10);
    if (t + r.height > window.innerHeight - 10) t = Math.max(10, window.innerHeight - r.height - 10);
    if (l !== r.left || t !== r.top) $pop.css({ left: `${l}px`, top: `${t}px` });
}

function applyFloatingButtonPosition() {
    const $btn = $('#cr_floating_launcher'), pos = getSettings().floatingButtonPos;
    if (!$btn.length) return;
    if (!pos) { $btn.css({ left: 'auto', top: 'auto', right: '16px', bottom: '260px' }); return; }
    const bw = $btn.outerWidth() || 42, bh = $btn.outerHeight() || 42, pad = 6;
    let l = pos.anchorX === 'right' && typeof pos.right === 'number' ? window.innerWidth - pos.right - bw : (typeof pos.left === 'number' ? pos.left : window.innerWidth - 16 - bw);
    let t = pos.anchorY === 'bottom' && typeof pos.bottom === 'number' ? window.innerHeight - pos.bottom - bh : (typeof pos.top === 'number' ? pos.top : window.innerHeight - 260 - bh);
    $btn.css({ right: 'auto', bottom: 'auto', left: `${Math.min(Math.max(pad, window.innerWidth - bw - pad), Math.max(pad, l))}px`, top: `${Math.min(Math.max(pad, window.innerHeight - bh - pad), Math.max(pad, t))}px` });
}

// ---------- Lorebook Helpers ----------

function makeLoreKey(bookName, uid) { return `wi::${bookName}::${String(uid)}`; }
function parseLoreKey(wiKey) {
    if (!String(wiKey).startsWith('wi::')) return null;
    const rest = String(wiKey).slice(4), idx = rest.lastIndexOf('::');
    return idx === -1 ? null : { bookName: rest.slice(0, idx), uid: rest.slice(idx + 2) };
}

function getAvailableLorebooks() {
    const ctx = globalThis.SillyTavern?.getContext?.();
    if (typeof ctx?.getWorldInfoNames === 'function') return ctx.getWorldInfoNames().filter(Boolean).sort((a, b) => a.localeCompare(b));
    return [...new Set($('#world_editor_select option, #world_info option').map((_, o) => $(o).text().trim()).get().filter(n => n && !n.startsWith('--')))].sort((a, b) => a.localeCompare(b));
}

async function fetchLorebook(bookName, force = false) {
    if (!bookName) return null;
    if (!force && loreBookCache.has(bookName)) return loreBookCache.get(bookName);
    const ctx = globalThis.SillyTavern?.getContext?.();
    if (typeof ctx?.loadWorldInfo !== 'function') { loreBookCache.set(bookName, null); return null; }
    try {
        const data = await ctx.loadWorldInfo(bookName);
        if (data && typeof data === 'object' && data.entries) { loreBookCache.set(bookName, data); return data; }
    } catch {}
    loreBookCache.set(bookName, null);
    return null;
}

async function ensureLorebooksCached(names) {
    await Promise.all([...new Set((names || []).filter(Boolean))].filter(n => !loreBookCache.has(n)).map(n => fetchLorebook(n)));
}

function loreRawToConfig(raw, enabled = false) {
    const posNum = Number(raw?.position ?? 0);
    let position = WI_NUM_TO_POS[posNum] || 'before_char';
    if (posNum === 4) position = Number(raw?.role ?? 0) === 1 ? 'at_depth_user' : (Number(raw?.role ?? 0) === 2 ? 'at_depth_assistant' : 'at_depth_system');
    const prob = Number.parseInt(raw?.probability, 10), ord = Number.parseInt(raw?.order, 10), dep = Number.parseInt(raw?.depth, 10);
    return {
        enabled: Boolean(enabled), strategy: raw?.constant ? 'constant' : 'keyword',
        keywords: Array.isArray(raw?.key) ? raw.key.join(', ') : String(raw?.key ?? ''), position,
        depth: Number.isFinite(dep) ? Math.max(0, dep) : 4, order: Number.isFinite(ord) ? Math.max(0, ord) : 100,
        trigger: Number.isFinite(prob) ? Math.min(100, Math.max(0, prob)) : 100,
    };
}

function getLoreEntryTitle(raw) {
    const c = String(raw?.comment ?? '').trim();
    return c || ((Array.isArray(raw?.key) && raw.key.length) ? raw.key.join(', ') : `Entry #${raw?.uid ?? '?'}`);
}

function getActiveLorebooksInST(scope = 'chat') {
    const ctx = globalThis.SillyTavern?.getContext?.(), active = new Set();
    if (!ctx) return active;
    $('#world_info option:selected').each((_, o) => { const t = $(o).text().trim(); if (t) active.add(t); });
    const g = ctx.extensionSettings?.world_info?.globalSelect || ctx.worldInfo?.globalSelect;
    if (Array.isArray(g)) for (const b of g) if (b) active.add(b);
    const char = ctx.characterId != null ? ctx.characters?.[ctx.characterId] : null;
    if (char?.data?.extensions?.world) active.add(char.data.extensions.world);
    if (Array.isArray(char?.data?.extensions?.extra_worlds)) for (const b of char.data.extensions.extra_worlds) if (b) active.add(b);
    if (scope === 'chat') {
        if (ctx.chatMetadata?.world_info) active.add(ctx.chatMetadata.world_info);
        if (ctx.powerUserSettings?.persona_description_lorebook) active.add(ctx.powerUserSettings.persona_description_lorebook);
    }
    return active;
}

function isLoreEntryActiveInST(bookName, uid, rawEntry, scope = 'chat') {
    if (!rawEntry || rawEntry.disable === true) return false;
    return lastActiveSTEntries.has(makeLoreKey(bookName, uid)) || getActiveLorebooksInST(scope).has(bookName);
}

function showAlreadyActiveInSTWarning(title) {
    const msg = `"${title}" is already turned on and active in SillyTavern's Lorebooks for this chat/scenario. Disable it in ST's Lorebook Manager first to manage it here.`;
    if (globalThis.toastr?.warning) toastr.warning(msg, 'Character Recaller', { timeOut: 6000, extendedTimeOut: 2000 });
    else openInlineDialog({ title: 'Already Active in ST', message: msg, confirmLabel: 'OK', onConfirm: () => {} });
}

// ---------- Effective Resolution ----------

function defaultEntryConfig() {
    const dp = getSettings().defaultPlacement || DEFAULT_PLACEMENT;
    return {
        enabled: false, strategy: dp.strategy || 'constant', keywords: '', position: dp.position || 'before_char',
        depth: Number.isFinite(Number(dp.depth)) ? Number(dp.depth) : 4,
        order: Number.isFinite(Number(dp.order)) ? Number(dp.order) : 100,
        trigger: Number.isFinite(Number(dp.trigger)) ? Number(dp.trigger) : 100,
        field: 'default', customCombo: [...(dp.customCombo || DEFAULT_COMBO)],
    };
}

function configsEqual(a, b, isLore = false) {
    if (!a || !b) return false;
    const norm = c => {
        const strat = c.strategy || 'constant', pos = c.position || 'before_char', fld = c.field || 'default';
        return {
            enabled: Boolean(c.enabled), strategy: strat, keywords: strat === 'keyword' ? String(c.keywords ?? '').trim() : '',
            position: pos, depth: pos.startsWith('at_depth_') ? (Number.parseInt(c.depth, 10) || 0) : 0,
            order: Number.parseInt(c.order, 10) || 0, trigger: Number.parseInt(c.trigger, 10) || 0,
            field: isLore ? '' : fld, combo: (!isLore && fld === 'custom_combo') ? normalizeComboArray(c.customCombo).join(',') : '',
        };
    };
    const na = norm(a), nb = norm(b);
    return na.enabled === nb.enabled && na.strategy === nb.strategy && na.keywords === nb.keywords &&
        na.position === nb.position && na.depth === nb.depth && na.order === nb.order &&
        na.trigger === nb.trigger && na.field === nb.field && na.combo === nb.combo;
}

function getLinkedPresets(scope, key) {
    const s = getSettings(), ids = scope === 'chat' ? (key ? (s.chatPresets?.[key] || []) : []) : (key ? (s.scenarioPresets?.[key] || []) : []);
    return Array.isArray(ids) && ids.length ? ids.map(id => s.presets.find(p => p.id === id)).filter(Boolean) : [];
}

function collectBaseSources(avatar) {
    const s = getSettings(), chatKey = getCurrentChatKey(), scenAv = getCurrentScenarioAvatar(), sources = [];
    const scenRaw = scenAv ? s.scenarios?.[scenAv]?.[avatar] : null;
    if (scenRaw?.enabled) sources.push({ type: 'scenario', label: 'Scenario', color: s.theme.srcScenario || DEFAULT_THEME.srcScenario, presetId: null, presetName: null, cfg: { ...defaultEntryConfig(), ...scenRaw } });
    const seen = new Set();
    for (const p of [...getLinkedPresets('chat', chatKey), ...getLinkedPresets('scenario', scenAv)]) {
        if (seen.has(p.id)) continue; seen.add(p.id);
        const raw = p.entries?.[avatar];
        if (raw?.enabled) sources.push({ type: 'preset', label: `Preset: ${p.name}`, color: getPresetColor(p), presetId: p.id, presetName: p.name, cfg: { ...defaultEntryConfig(), ...raw } });
    }
    return sources;
}

function resolveEffectiveChatEntry(avatar) {
    const s = getSettings(), chatKey = getCurrentChatKey(), chatRaw = chatKey ? (s.chats?.[chatKey]?.[avatar] || null) : null;
    const baseSources = collectBaseSources(avatar), topBase = baseSources[0] || null;
    if (chatRaw) {
        const cfg = { ...defaultEntryConfig(), ...chatRaw };
        if (topBase && !configsEqual(cfg, topBase.cfg)) return { cfg, source: 'override', sourceColor: s.theme.srcOverride, presetName: topBase.presetName, baseSources, hasChatOverride: true, hasBase: true };
        if (topBase) return { cfg: { ...topBase.cfg }, source: topBase.type, sourceColor: topBase.color, presetName: topBase.presetName, baseSources, hasChatOverride: false, hasBase: true };
        if (cfg.enabled) return { cfg, source: 'chat', sourceColor: s.theme.srcChat, presetName: null, baseSources: [], hasChatOverride: true, hasBase: false };
    } else if (topBase) {
        return { cfg: { ...topBase.cfg }, source: topBase.type, sourceColor: topBase.color, presetName: topBase.presetName, baseSources, hasChatOverride: false, hasBase: true };
    }
    return { cfg: defaultEntryConfig(), source: 'none', sourceColor: null, presetName: null, baseSources: [], hasChatOverride: false, hasBase: false };
}

function resolveEffectiveLoreEntry(wiKey, rawEntry) {
    const s = getSettings(), chatKey = getCurrentChatKey(), scenAv = getCurrentScenarioAvatar();
    const chatRaw = chatKey ? (s.chatLore?.[chatKey]?.[wiKey] || null) : null;
    const scenRaw = scenAv ? (s.scenarioLore?.[scenAv]?.[wiKey] || null) : null;
    const baseCfg = loreRawToConfig(rawEntry, false), scenActive = Boolean(scenRaw?.enabled);
    const baseSources = scenActive ? [{ type: 'scenario', label: 'Scenario', color: s.theme.srcScenario, cfg: { ...baseCfg, ...scenRaw } }] : [];
    if (chatRaw) {
        const cfg = { ...baseCfg, ...chatRaw };
        if (scenActive && !configsEqual(cfg, baseSources[0].cfg, true)) return { cfg, source: 'override', sourceColor: s.theme.srcOverride, presetName: null, baseSources, hasChatOverride: true, hasBase: true };
        if (scenActive) return { cfg: { ...baseSources[0].cfg }, source: 'scenario', sourceColor: s.theme.srcScenario, presetName: null, baseSources, hasChatOverride: false, hasBase: true };
        if (cfg.enabled) return { cfg, source: 'chat', sourceColor: s.theme.srcChat, presetName: null, baseSources: [], hasChatOverride: true, hasBase: false };
    } else if (scenActive) {
        return { cfg: { ...baseSources[0].cfg }, source: 'scenario', sourceColor: s.theme.srcScenario, presetName: null, baseSources, hasChatOverride: false, hasBase: true };
    }
    return { cfg: baseCfg, source: 'none', sourceColor: null, presetName: null, baseSources: [], hasChatOverride: false, hasBase: false };
}

function getEffectiveActiveCast() {
    const ctx = globalThis.SillyTavern?.getContext?.(), s = getSettings();
    if (!ctx || !s.enabled) return [];
    const charMap = getCharByAvatarMap(), chatKey = getCurrentChatKey(), scenAv = getCurrentScenarioAvatar();
    const avatars = new Set([...Object.keys((scenAv && s.scenarios?.[scenAv]) || {}), ...Object.keys((chatKey && s.chats?.[chatKey]) || {})]);
    for (const p of [...getLinkedPresets('chat', chatKey), ...getLinkedPresets('scenario', scenAv)]) for (const av of Object.keys(p.entries || {})) avatars.add(av);

    const active = [];
    for (const av of avatars) {
        const c = charMap.get(av); if (!c) continue;
        const entry = resolveEffectiveChatEntry(av); if (!entry.cfg.enabled) continue;
        active.push({ kind: 'char', key: av, avatar: av, name: readRawField(c, 'name') || av, char: c, ...entry });
    }
    const wiKeys = new Set([...Object.keys((scenAv && s.scenarioLore?.[scenAv]) || {}), ...Object.keys((chatKey && s.chatLore?.[chatKey]) || {})]);
    const pinnedSet = new Set(s.pinnedLorebooks);
    for (const wiKey of wiKeys) {
        const p = parseLoreKey(wiKey); if (!p || !pinnedSet.has(p.bookName)) continue;
        const raw = loreBookCache.get(p.bookName)?.entries?.[p.uid]; if (!raw) continue;
        const entry = resolveEffectiveLoreEntry(wiKey, raw); if (!entry.cfg.enabled) continue;
        active.push({ kind: 'lore', key: wiKey, bookName: p.bookName, uid: p.uid, rawEntry: raw, name: getLoreEntryTitle(raw), ...entry });
    }
    return active.sort((a, b) => a.name.localeCompare(b.name));
}

function getActiveSessionGroups() {
    const active = getEffectiveActiveCast(), groups = [];
    const chatItems = active.filter(i => i.source === 'chat' || i.source === 'override');
    const scenItems = active.filter(i => i.source === 'scenario');
    const prsItems = active.filter(i => i.source === 'preset');
    if (chatItems.length) groups.push({ title: 'This Chat', cls: 'is-chat', color: '', items: chatItems });
    if (scenItems.length) groups.push({ title: 'This Scenario', cls: 'is-scenario', color: '', items: scenItems });
    if (prsItems.length) {
        const byP = new Map();
        for (const item of prsItems) {
            const pn = item.presetName || 'Preset';
            if (!byP.has(pn)) byP.set(pn, { color: item.sourceColor, items: [] });
            byP.get(pn).items.push(item);
        }
        for (const [pn, d] of byP.entries()) groups.push({ title: `Preset: ${pn}`, cls: 'is-preset', color: d.color || '', items: d.items });
    }
    return groups;
}

function updateLauncherBadge() {
    const $b = $('#cr_launcher_badge');
    if (!$b.length) return;
    const count = getEffectiveActiveCast().length;
    $b.text(String(count)).toggleClass('cr-hidden', count === 0);
}

function applyFloatingButtonVisibility() {
    const s = getSettings(), $btn = $('#cr_floating_launcher');
    if (!$btn.length) return;
    $btn.toggleClass('cr-hidden', !s.enabled || !s.showFloatingButton);
    applyFloatingButtonPosition(); updateLauncherBadge();
}

function togglePresetLink(scope, key, presetId) {
    if (!key || !presetId) return;
    const s = getSettings(), store = scope === 'chat' ? s.chatPresets : s.scenarioPresets;
    store[key] ??= [];
    const i = store[key].indexOf(presetId);
    if (i === -1) store[key].push(presetId); else store[key].splice(i, 1);
    if (!store[key].length) delete store[key];
    SillyTavern.getContext().saveSettingsDebounced(); updateLauncherBadge();
}

function isPresetLinked(scope, key, presetId) {
    const store = scope === 'chat' ? getSettings().chatPresets : getSettings().scenarioPresets;
    return Boolean(key && presetId && Array.isArray(store?.[key]) && store[key].includes(presetId));
}

function purgePresetLinks(presetId) {
    const s = getSettings();
    for (const store of [s.chatPresets, s.scenarioPresets]) {
        for (const k of Object.keys(store || {})) {
            store[k] = (store[k] || []).filter(id => id !== presetId);
            if (!store[k].length) delete store[k];
        }
    }
}

function autoSizeSelect(el) {
    if (!el || el.tagName !== 'SELECT') return;
    const opt = el.options[el.selectedIndex]; if (!opt) return;
    const st = window.getComputedStyle(el);
    measureCtx.font = `${st.fontWeight} ${st.fontSize} ${st.fontFamily}`;
    el.style.width = `${Math.ceil(measureCtx.measureText(opt.text).width + (parseFloat(st.paddingLeft) || 7) + (parseFloat(st.paddingRight) || 20) + (parseFloat(st.borderLeftWidth) || 0) + (parseFloat(st.borderRightWidth) || 0) + 8)}px`;
}

function autoSizeAllSelects(root) { $(root).find('select.cr-autosize').each(function () { autoSizeSelect(this); }); }
function getSourceClass(s) { return s === 'chat' ? 'src-chat' : s === 'scenario' ? 'src-scenario' : s === 'preset' ? 'src-preset' : s === 'override' ? 'src-override' : 'src-none'; }
function getItemColorStyle(e) { return e?.source === 'preset' && e.sourceColor ? `--cr-item-color:${e.sourceColor};` : ''; }
function getSortRank(e, isChat) {
    if (!isChat) return e.cfg.enabled ? 0 : 5;
    if (e.source === 'chat' && e.cfg.enabled) return 0;
    if (e.source === 'scenario' && e.cfg.enabled) return 1;
    if (e.source === 'preset' && e.cfg.enabled) return 2;
    if (e.source === 'override' && e.cfg.enabled) return 3;
    return e.source === 'override' ? 4 : 5;
}

// ---------- Card Fields, Combos & Macros ----------

function readRawField(char, key) {
    if (!char) return '';
    const d = char.data || {};
    switch (key) {
        case 'name': return String(d.name ?? char.name ?? '');
        case 'description': return String(d.description ?? char.description ?? '');
        case 'personality': return String(d.personality ?? char.personality ?? '');
        case 'scenario': return String(d.scenario ?? char.scenario ?? '');
        case 'first_mes': return String(d.first_mes ?? char.first_mes ?? '');
        case 'mes_example': return String(d.mes_example ?? char.mes_example ?? '');
        case 'creator_notes': return String(d.creator_notes ?? char.creatorcomment ?? '');
        case 'system_prompt': return String(d.system_prompt ?? '');
        case 'post_history_instructions': return String(d.post_history_instructions ?? '');
        case 'tags': { const t = d.tags ?? char.tags; return Array.isArray(t) ? t.join(', ') : String(t ?? ''); }
        default: return '';
    }
}

function findCharacter(characters, rawQuery) {
    const q = String(rawQuery ?? '').trim();
    if (!q || !Array.isArray(characters)) return null;
    const ql = q.toLowerCase(), strip = s => String(s ?? '').replace(/\.png$/i, '').toLowerCase();
    return getCharByAvatarMap().get(q) || characters.find(c => readRawField(c, 'name') === q) ||
        characters.find(c => readRawField(c, 'name').toLowerCase() === ql) || characters.find(c => String(c?.avatar ?? '').toLowerCase() === ql) ||
        characters.find(c => strip(c?.avatar) === strip(q)) || null;
}

function formatComboFields(char, rawFieldKeys) {
    const keys = normalizeComboArray(rawFieldKeys);
    if (!keys.length) return '';
    if (keys.length === 1) return readRawField(char, keys[0]);
    const parts = [];
    for (const k of keys) {
        const meta = COMBO_FIELDS.find(f => f.key === k), val = readRawField(char, k).trim();
        if (val && meta) parts.push((k === 'name' || k === 'tags') ? `${meta.heading}: ${val}` : `${meta.heading}:\n${val}`);
    }
    return parts.join('\n\n');
}

function resolveCardContent(char, rawField, ctx, settings, customCombo = null) {
    const rawStr = String(rawField ?? settings.defaultField).trim(), lower = rawStr.toLowerCase();
    const charName = readRawField(char, 'name') || String(char.avatar ?? '');
    const wrapNames = txt => {
        let o = txt;
        if (settings.replaceCharMacro && charName) o = o.replace(/\{\{char\}\}/gi, charName);
        if (settings.replaceUserMacro) o = o.replace(/\{\{user\}\}/gi, String(ctx.name1 ?? 'User'));
        return o;
    };

    let saved = lower.startsWith('combo:') ? settings.customCombos.find(c => c.id === rawStr.slice(6)) : settings.customCombos.find(c => String(c.name ?? '').trim().toLowerCase() === lower);
    if (lower.startsWith('combo:') && !saved) return wrapNames(readRawField(char, 'description')); // graceful fallback if combo was deleted
    if (saved) {
        const gk = `${String(char.avatar || charName)}::combo::${saved.id}`;
        if (activeStack.has(gk)) return '';
        activeStack.add(gk);
        try { return wrapNames(formatComboFields(char, saved.fields)); } finally { activeStack.delete(gk); }
    }
    if (lower.includes('+')) {
        const inlineKeys = lower.split('+').map(s => FIELD_ALIASES[s.trim()]).filter(Boolean);
        if (!inlineKeys.length) return null;
        const gk = `${String(char.avatar || charName)}::${inlineKeys.join('+')}`;
        if (activeStack.has(gk)) return '';
        activeStack.add(gk);
        try { return wrapNames(formatComboFields(char, inlineKeys)); } finally { activeStack.delete(gk); }
    }
    const fk = FIELD_ALIASES[lower]; if (!fk) return null;
    const gk = `${String(char.avatar || charName)}::${fk}`;
    if (activeStack.has(gk)) return '';
    activeStack.add(gk);
    try {
        const out = fk === 'custom_combo' ? formatComboFields(char, customCombo || settings.defaultMacroCombo)
            : fk === 'description_personality' ? formatComboFields(char, ['description', 'personality'])
            : fk === 'all' ? formatComboFields(char, ['name', 'description', 'personality', 'scenario'])
            : readRawField(char, fk);
        return wrapNames(out);
    } finally { activeStack.delete(gk); }
}

function resolveCardMacro(rawName, rawField) {
    const ctx = globalThis.SillyTavern?.getContext?.(), s = getSettings(), q = String(rawName ?? '').trim();
    if (!ctx || !s.enabled || !q) return '';
    const char = findCharacter(ctx.characters, q);
    if (!char) return s.missingMode === 'placeholder' ? `[Missing card: ${q}]` : '';
    const out = resolveCardContent(char, rawField, ctx, s, s.defaultMacroCombo);
    return out === null ? (s.missingMode === 'placeholder' ? `[Unknown field: ${rawField}]` : '') : out;
}

function registerCardMacros() {
    if (macrosRegistered) return;
    const macros = globalThis.SillyTavern?.getContext?.()?.macros; if (!macros?.register) return;
    const category = macros.category?.CHARACTER ?? macros.category?.UTILITY;
    macros.register('card', { description: 'Inserts a character card field (read-only).', category, unnamedArgs: [{ name: 'character', description: 'Character name or avatar' }], handler: ({ unnamedArgs }) => resolveCardMacro(unnamedArgs[0], getSettings().defaultField) });
    macros.register('cardfield', { description: 'Inserts a field, saved combo, or + combo (read-only).', category, unnamedArgs: [{ name: 'character', description: 'Character name or avatar' }, { name: 'field', description: 'Field, combo name, or + combo' }], handler: ({ unnamedArgs }) => resolveCardMacro(unnamedArgs[0], unnamedArgs[1]) });
    macrosRegistered = true;
}

// ---------- World Info Injection + Index-0 Activated Guard ----------

function buildVirtualLoreEntries(existingSTSet) {
    const ctx = globalThis.SillyTavern?.getContext?.(), s = getSettings();
    if (!ctx || !s.enabled) return [];
    const entries = [];
    for (const item of getEffectiveActiveCast()) {
        const { cfg, source, name } = item, posSpec = POSITION_TO_WI[cfg.position] || POSITION_TO_WI.before_char;
        const isKw = cfg.strategy === 'keyword', keys = isKw ? String(cfg.keywords ?? '').split(',').map(k => k.trim()).filter(Boolean) : [];
        const pP = Number.parseInt(cfg.trigger, 10), pO = Number.parseInt(cfg.order, 10), pD = Number.parseInt(cfg.depth, 10);
        const probability = Number.isFinite(pP) ? Math.min(100, Math.max(0, pP)) : 100;
        const order = Number.isFinite(pO) ? Math.max(0, pO) : 100, depth = Number.isFinite(pD) ? Math.max(0, pD) : 4;

        if (item.kind === 'char') {
            const useDef = !cfg.field || cfg.field === 'default';
            const fk = useDef ? (s.defaultPlacement?.field || s.defaultField) : cfg.field;
            const combo = useDef ? (s.defaultPlacement?.customCombo || s.defaultMacroCombo) : (cfg.customCombo || s.defaultPlacement?.customCombo);
            const content = resolveCardContent(item.char, fk, ctx, s, combo);
            if (!content || !content.trim()) continue;
            const uid = hashStringToUid(item.avatar);
            entries.push({
                uid, key: keys, keysecondary: [], comment: `[Character Recaller:${source}] ${name}`, content, constant: !isKw,
                vectorized: false, selective: false, selectiveLogic: 0, addMemo: true, order, position: posSpec.position,
                disable: false, ignoreBudget: false, excludeRecursion: false, preventRecursion: false, delayUntilRecursion: false,
                probability, useProbability: true, depth, role: posSpec.role, group: '', groupOverride: false, groupWeight: 100,
                scanDepth: null, caseSensitive: null, matchWholeWords: null, useGroupScoring: null, automationId: '',
                sticky: 0, cooldown: 0, delay: 0, displayIndex: uid, world: '', _crVirtual: true, _crStripActivated: true,
            });
        } else {
            if (existingSTSet.has(makeLoreKey(item.bookName, item.uid)) || isLoreEntryActiveInST(item.bookName, item.uid, item.rawEntry, 'chat')) continue;
            const content = String(item.rawEntry.content ?? ''); if (!content.trim()) continue;
            entries.push({
                ...item.rawEntry, uid: item.rawEntry.uid, key: keys, content, constant: !isKw, order,
                position: posSpec.position, depth, role: posSpec.role, probability, useProbability: true,
                disable: false, sticky: 0, cooldown: 0, delay: 0, world: item.bookName, _crVirtual: true,
            });
        }
    }
    return entries;
}

function installActivatedEntriesGuard() {
    const ctx = globalThis.SillyTavern?.getContext?.(), evt = ctx?.event_types?.WORLD_INFO_ACTIVATED, evObj = ctx?.eventSource?.events;
    if (!ctx?.eventSource || !evt || !evObj) return;
    if (!evObj[evt]) evObj[evt] = [];
    const list = evObj[evt], existing = list.find(fn => fn?._crGuard);
    if (existing) { if (list[0] !== existing) { list.splice(list.indexOf(existing), 1); list.unshift(existing); } return; }
    const guard = arr => { if (Array.isArray(arr)) for (let i = arr.length - 1; i >= 0; i--) if (arr[i]?._crStripActivated) arr.splice(i, 1); };
    guard._crGuard = true; list.unshift(guard);
}

function registerWorldInfoHook() {
    if (wiHookRegistered) return;
    const ctx = globalThis.SillyTavern?.getContext?.(), evt = ctx?.event_types?.WORLDINFO_ENTRIES_LOADED;
    if (!ctx?.eventSource || !evt) return;

    ctx.eventSource.on(evt, async (data) => {
        if (!data || typeof data !== 'object') return;
        if (!Array.isArray(data.chatLore)) data.chatLore = [];
        for (let i = data.chatLore.length - 1; i >= 0; i--) if (data.chatLore[i]?._crVirtual) data.chatLore.splice(i, 1);
        const s = getSettings();
        if (s.pinnedLorebooks.length) await ensureLorebooksCached(s.pinnedLorebooks);
        const stActive = new Set();
        for (const arr of [data.globalLore, data.characterLore, data.chatLore, data.personaLore]) {
            if (!Array.isArray(arr)) continue;
            for (const e of arr) if (e && !e._crVirtual && !e.disable && e.world && e.uid !== undefined) stActive.add(makeLoreKey(e.world, e.uid));
        }
        lastActiveSTEntries = stActive;
        installActivatedEntriesGuard();
        const virtualEntries = buildVirtualLoreEntries(stActive);
        if (virtualEntries.length) data.chatLore.push(...virtualEntries);
    });

    if (ctx.event_types?.WORLDINFO_UPDATED) {
        ctx.eventSource.on(ctx.event_types.WORLDINFO_UPDATED, (book) => {
            if (book) loreBookCache.delete(book); else loreBookCache.clear();
            if ($('#cr_floating_panel').hasClass('cr-open') && uiState.tab.startsWith('lore:')) fetchLorebook(uiState.tab.slice(5), true).then(() => renderRecallerPanel());
        });
    }
    wiHookRegistered = true;
}

// ---------- Read/Write Items ----------

function isLoreTab() { return String(uiState.tab).startsWith('lore:'); }
function getTabLoreBookName() { return isLoreTab() ? String(uiState.tab).slice(5) : null; }
function getTargetScopeForEdits() { return (uiState.tab === 'chat' || uiState.tab === 'scenario' || uiState.tab === 'presets') ? uiState.tab : (uiState.loreScope === 'scenario' ? 'scenario' : 'chat'); }

function getDisplayItem(kind, key) {
    if (kind === 'lore') {
        const p = parseLoreKey(key), raw = p ? loreBookCache.get(p.bookName)?.entries?.[p.uid] : null;
        if (getTargetScopeForEdits() === 'chat') return resolveEffectiveLoreEntry(key, raw);
        const stored = getCurrentScenarioAvatar() ? getSettings().scenarioLore?.[getCurrentScenarioAvatar()]?.[key] : null;
        const baseCfg = loreRawToConfig(raw, false);
        return stored?.enabled ? { cfg: { ...baseCfg, ...stored }, source: 'scenario', sourceColor: null, presetName: null, baseSources: [], hasChatOverride: false, hasBase: false }
            : { cfg: baseCfg, source: 'none', sourceColor: null, presetName: null, baseSources: [], hasChatOverride: false, hasBase: false };
    }
    if (uiState.tab === 'chat') return resolveEffectiveChatEntry(key);
    if (uiState.tab === 'scenario') {
        const stored = getCurrentScenarioAvatar() ? getSettings().scenarios?.[getCurrentScenarioAvatar()]?.[key] : null;
        return stored?.enabled ? { cfg: { ...defaultEntryConfig(), ...stored }, source: 'scenario', sourceColor: null, presetName: null, baseSources: [], hasChatOverride: false, hasBase: false }
            : { cfg: defaultEntryConfig(), source: 'none', sourceColor: null, presetName: null, baseSources: [], hasChatOverride: false, hasBase: false };
    }
    const preset = getSettings().presets.find(p => p.id === uiState.editingPresetId), stored = preset?.entries?.[key];
    return stored?.enabled ? { cfg: { ...defaultEntryConfig(), ...stored }, source: 'preset', sourceColor: getPresetColor(preset), presetName: preset?.name || null, baseSources: [], hasChatOverride: false, hasBase: false }
        : { cfg: defaultEntryConfig(), source: 'none', sourceColor: preset ? getPresetColor(preset) : null, presetName: null, baseSources: [], hasChatOverride: false, hasBase: false };
}

function getWriteMap(kind, scope, create = false) {
    const s = getSettings();
    if (scope === 'presets') return (uiState.editingPresetId && kind === 'char') ? (s.presets.find(x => x.id === uiState.editingPresetId)?.entries || null) : null;
    const store = kind === 'lore' ? (scope === 'chat' ? 'chatLore' : 'scenarioLore') : (scope === 'chat' ? 'chats' : 'scenarios');
    const k = scope === 'chat' ? getCurrentChatKey() : getCurrentScenarioAvatar();
    if (!k) return null;
    if (!s[store][k] && create) s[store][k] = {};
    return s[store][k] || null;
}

function cleanupWriteMap(kind, scope) {
    if (scope === 'presets') return;
    const s = getSettings(), store = kind === 'lore' ? (scope === 'chat' ? 'chatLore' : 'scenarioLore') : (scope === 'chat' ? 'chats' : 'scenarios');
    const k = scope === 'chat' ? getCurrentChatKey() : getCurrentScenarioAvatar();
    if (k && s[store][k] && !Object.keys(s[store][k]).length) delete s[store][k];
}

function writeDisplayItem(kind, key, updater) {
    const scope = getTargetScopeForEdits(), map = getWriteMap(kind, scope, true);
    if (!map) return getDisplayItem(kind, key);
    if (!map[key]) { const b = getDisplayItem(kind, key).cfg; map[key] = { ...b, customCombo: [...(b.customCombo || DEFAULT_COMBO)] }; }
    updater(map[key]);

    if (kind === 'lore') {
        const p = parseLoreKey(key), raw = p ? loreBookCache.get(p.bookName)?.entries?.[p.uid] : null;
        if (map[key].enabled && raw && isLoreEntryActiveInST(p.bookName, p.uid, raw, scope)) {
            delete map[key]; cleanupWriteMap('lore', scope); SillyTavern.getContext().saveSettingsDebounced(); updateLauncherBadge();
            showAlreadyActiveInSTWarning(getLoreEntryTitle(raw)); return getDisplayItem('lore', key);
        }
        if (scope === 'chat') {
            const scenRaw = getCurrentScenarioAvatar() ? getSettings().scenarioLore?.[getCurrentScenarioAvatar()]?.[key] : null;
            const top = scenRaw?.enabled ? { ...loreRawToConfig(raw, false), ...scenRaw } : null;
            if ((top && configsEqual(map[key], top, true)) || (!top && !map[key].enabled)) { delete map[key]; cleanupWriteMap('lore', 'chat'); }
        } else if (!map[key].enabled) { delete map[key]; cleanupWriteMap('lore', 'scenario'); }
    } else if (scope === 'chat') {
        const top = collectBaseSources(key)[0] || null;
        if ((top && configsEqual(map[key], top.cfg)) || (!top && !map[key].enabled)) { delete map[key]; cleanupWriteMap('char', 'chat'); }
    } else if (!map[key].enabled) { delete map[key]; if (scope === 'scenario') cleanupWriteMap('char', 'scenario'); }

    SillyTavern.getContext().saveSettingsDebounced(); updateLauncherBadge();
    return getDisplayItem(kind, key);
}

function resetItemOverride(kind, key) {
    if (getTargetScopeForEdits() !== 'chat') return getDisplayItem(kind, key);
    const map = getWriteMap(kind, 'chat', false);
    if (!map || !Object.prototype.hasOwnProperty.call(map, key)) return getDisplayItem(kind, key);
    delete map[key]; cleanupWriteMap(kind, 'chat'); SillyTavern.getContext().saveSettingsDebounced(); updateLauncherBadge();
    return getDisplayItem(kind, key);
}

function buildFieldSelectHtml(selectedVal, includeDefault = true) {
    const saved = (getSettings().customCombos || []).map(c => ({ value: `combo:${c.id}`, label: c.name }));
    const baseOpts = (includeDefault ? BASE_FIELD_OPTIONS : BASE_FIELD_OPTIONS.filter(o => o.value !== 'default'))
        .map(o => `<option value="${escapeHtml(o.value)}"${selectedVal === o.value ? ' selected' : ''}>${escapeHtml(o.label)}</option>`).join('');
    const savedOpts = saved.length ? `<optgroup label="Saved Combos">${saved.map(o => `<option value="${escapeHtml(o.value)}"${selectedVal === o.value ? ' selected' : ''}>${escapeHtml(o.label)}</option>`).join('')}</optgroup>` : '';
    return `${baseOpts}${savedOpts}<option value="custom_combo"${selectedVal === 'custom_combo' ? ' selected' : ''}>Custom</option>`;
}

function canResetItem(entry) { return getTargetScopeForEdits() === 'chat' && entry.hasChatOverride && entry.hasBase; }

function buildSourceTagHtml(entry, isCurrentCard, isLore = false) {
    const parts = [];
    if (getTargetScopeForEdits() === 'chat') {
        if (entry.source === 'chat' && entry.cfg.enabled) parts.push('<span class="cr-source-tag is-chat">Chat</span>');
        else if (entry.source === 'scenario') parts.push('<span class="cr-source-tag is-scenario">Scenario</span>');
        else if (entry.source === 'preset') parts.push(`<span class="cr-source-tag is-preset">${escapeHtml(entry.presetName ? `Preset: ${entry.presetName}` : 'Preset')}</span>`);
        else if (entry.source === 'override') parts.push('<span class="cr-source-tag is-override">Override</span>');
    }
    if (isLore) parts.push('<span class="cr-source-tag">Lore</span>');
    if (isCurrentCard) parts.push('<span class="cr-source-tag">Current</span>');
    return parts.join('');
}

function buildOverridingSourcesHtml(entry) {
    if (getTargetScopeForEdits() !== 'chat' || entry.source !== 'override' || !entry.baseSources?.length) return '';
    return `<div class="cr-overriding-box"><span class="cr-overriding-label">Overriding:</span>${entry.baseSources.map((src, i) => `<span class="cr-ovr-src-pill" style="--cr-pill-color:${escapeHtml(src.color)};" title="${i === 0 ? 'Reset reverts to this source' : 'Also includes this item'}">${escapeHtml(src.label)}</span>`).join('')}</div>`;
}

function buildComboPillsHtml(selectedKeys, attrName = 'data-combo-field') {
    const active = new Set(normalizeComboArray(selectedKeys));
    return COMBO_FIELDS.map(f => `<button type="button" class="cr-combo-pill${active.has(f.key) ? ' cr-active' : ''}" ${attrName}="${escapeHtml(f.key)}">${escapeHtml(f.short)}</button>`).join('');
}

function buildControlsHtml(cfg, kind = 'char') {
    const isAtDepth = cfg.position.startsWith('at_depth_'), isKw = cfg.strategy === 'keyword', isCombo = kind === 'char' && cfg.field === 'custom_combo';
    const comboKeys = cfg.customCombo || getSettings().defaultPlacement?.customCombo || DEFAULT_COMBO;
    const posOpts = POSITION_OPTIONS.map(o => `<option value="${o.value}"${cfg.position === o.value ? ' selected' : ''}>${escapeHtml(o.label)}</option>`).join('');
    const fieldBlock = kind === 'char' ? `<div class="cr-ctrl"><label>Field</label><select class="cr-autosize" data-prop="field">${buildFieldSelectHtml(cfg.field, true)}</select></div><div class="cr-combo-tray cr-ctrl-combo${isCombo ? '' : ' cr-hidden'}"><span class="cr-combo-tray-label">Fields:</span>${buildComboPillsHtml(comboKeys)}</div>` : '';
    return `<div class="cr-controls"><div class="cr-ctrl"><label>Strategy</label><select class="cr-autosize" data-prop="strategy"><option value="constant"${cfg.strategy === 'constant' ? ' selected' : ''}>🔵 Constant</option><option value="keyword"${cfg.strategy === 'keyword' ? ' selected' : ''}>🟢 Keyword</option></select></div><div class="cr-ctrl"><label>Position</label><select class="cr-autosize" data-prop="position">${posOpts}</select></div><div class="cr-ctrl cr-ctrl-depth${isAtDepth ? '' : ' cr-hidden'}"><label>Depth</label><input type="number" min="0" max="1000" data-prop="depth" value="${escapeHtml(cfg.depth)}" /></div><div class="cr-ctrl"><label>Order</label><input class="cr-num-wide" type="number" min="0" step="1" data-prop="order" value="${escapeHtml(cfg.order)}" /></div><div class="cr-ctrl"><label>Trigger %</label><input type="number" min="0" max="100" step="1" data-prop="trigger" value="${escapeHtml(cfg.trigger)}" /></div>${fieldBlock}<div class="cr-ctrl cr-ctrl-keywords${isKw ? '' : ' cr-hidden'}"><label>Keywords (comma-separated, empty = won't trigger)</label><input type="text" data-prop="keywords" placeholder="e.g., FBI, Fallen Angel" value="${escapeHtml(cfg.keywords)}" /></div></div>`;
}

// ---------- Modals & Popovers ----------

function closeCardPopover() { uiState.popoverItem = null; $('#cr_card_popover').removeClass('cr-open'); }
function closeActiveListPopover() { $('#cr_active_list_popover').removeClass('cr-open'); $('#cr_floating_launcher').removeClass('cr-suppress-tooltip'); }
function closeMacrosModal() { $('#cr_macros_modal').removeClass('cr-open'); }
function closeInlineDialog() { inlineDialogCallback = null; $('#cr_inline_dialog').removeClass('cr-open'); $('#cr_dlg_extra').empty(); }
function closePresetEditorModal() { uiState.editorPresetId = null; $('#cr_preset_editor_modal').removeClass('cr-open'); }
function closeLorePickerModal() { $('#cr_lore_picker_modal').removeClass('cr-open'); }

function openInlineDialog({ title, message = '', inputValue = null, placeholder = '', confirmLabel = 'OK', danger = false, extraHtml = '', onConfirm }) {
    const $dlg = $('#cr_inline_dialog'); inlineDialogCallback = onConfirm;
    $dlg.find('#cr_dlg_title').text(title);
    $dlg.find('#cr_dlg_msg').text(message).toggleClass('cr-hidden', !message);
    $dlg.find('#cr_dlg_extra').html(extraHtml);
    const $in = $dlg.find('#cr_dlg_input');
    if (inputValue !== null) $in.removeClass('cr-hidden').attr('placeholder', placeholder).val(inputValue); else $in.addClass('cr-hidden');
    $dlg.find('#cr_dlg_ok').text(confirmLabel).toggleClass('cr-danger-solid-btn', Boolean(danger)).toggleClass('cr-accent-btn', !danger);
    $dlg.addClass('cr-open'); applyTheme();
    if (inputValue !== null) setTimeout(() => { $in[0].focus(); $in[0].select(); }, 10);
    else setTimeout(() => $dlg.find('#cr_dlg_ok')[0].focus(), 10);
}

function doubleConfirmDialog({ title, firstMessage, secondMessage, confirmLabel = 'Yes, Clear', onConfirmed }) {
    openInlineDialog({ title, message: firstMessage, confirmLabel: 'Continue', danger: true, onConfirm: () => openInlineDialog({ title: 'Final Confirmation', message: secondMessage, confirmLabel, danger: true, onConfirm: onConfirmed }) });
}

function compressImageFile(file, maxDim = 640) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onerror = () => reject(new Error('Failed to read file'));
        reader.onload = () => {
            const img = new Image(); img.onerror = () => reject(new Error('Invalid image file'));
            img.onload = () => {
                let w = img.width, h = img.height;
                if (w > maxDim || h > maxDim) { const s = maxDim / Math.max(w, h); w = Math.round(w * s); h = Math.round(h * s); }
                const c = document.createElement('canvas'); c.width = w; c.height = h;
                c.getContext('2d').drawImage(img, 0, 0, w, h); resolve(c.toDataURL('image/jpeg', 0.84));
            };
            img.src = String(reader.result);
        };
        reader.readAsDataURL(file);
    });
}

function openLoreIconEditor(bookName) {
    const cur = getLorebookIcon(bookName);
    const quick = `<div class="cr-emoji-quick-row">${QUICK_EMOJIS.map(em => `<button type="button" class="cr-emoji-btn" data-pick-emoji="${em}">${em}</button>`).join('')}</div>`;
    openInlineDialog({
        title: `Icon for "${bookName}"`, message: 'Enter any emoji/symbol or pick one below:',
        inputValue: cur, placeholder: DEFAULT_LORE_ICON, confirmLabel: 'Save', extraHtml: quick,
        onConfirm: (val) => {
            const s = getSettings(), icon = String(val ?? '').trim();
            if (!icon || icon === DEFAULT_LORE_ICON) delete s.loreIcons[bookName]; else s.loreIcons[bookName] = icon;
            SillyTavern.getContext().saveSettingsDebounced(); renderRecallerPanel();
        },
    });
    $('#cr_dlg_extra').off('click', '[data-pick-emoji]').on('click', '[data-pick-emoji]', function () { $('#cr_dlg_input').val(String($(this).attr('data-pick-emoji'))); });
}

function openLorePickerModal() {
    closeCardPopover(); closeMacrosModal(); closePresetEditorModal(); closeInlineDialog();
    const books = getAvailableLorebooks(), settings = getSettings(), $modal = $('#cr_lore_picker_modal');
    const renderList = (query = '') => {
        const ql = query.trim().toLowerCase(), shown = books.filter(b => !ql || b.toLowerCase().includes(ql));
        $('#cr_lp_list').html(!shown.length ? '<div style="text-align:center;padding:20px;color:var(--cr-muted);">No lorebooks found.</div>' : shown.map(book => {
            const pinned = settings.pinnedLorebooks.includes(book);
            return `<div class="cr-lore-picker-row"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escapeHtml(getLorebookIcon(book))} ${escapeHtml(book)}</span><button type="button" class="${pinned ? 'cr-pill-btn cr-active' : 'cr-accent-btn'}" data-pick-lore="${escapeHtml(book)}">${pinned ? 'Pinned ✓' : '+ Add Tab'}</button></div>`;
        }).join(''));
    };
    $modal.html(`<div class="cr-header" style="cursor:default;"><div class="cr-title-wrap"><i class="fa-solid fa-book-open cr-title-icon"></i><span class="cr-title">Add Lorebook Tab</span></div><button type="button" id="cr_lp_close" class="cr-icon-btn cr-close-btn" title="Close">✕</button></div><div class="cr-modal-body"><input id="cr_lp_search" class="cr-search" type="search" placeholder="Search lorebooks..." /><div id="cr_lp_list" style="display:flex;flex-direction:column;gap:6px;max-height:48vh;overflow-y:auto;"></div><div style="font-size:0.8em;color:var(--cr-muted);">Read-only to Lorebook files. Removing a pinned tab later clears its saved selections in Character Recaller.</div></div>`).addClass('cr-open');
    applyTheme(); renderList(''); setTimeout(() => $('#cr_lp_search')[0]?.focus(), 10);
    $('#cr_lp_close').on('click', closeLorePickerModal);
    $('#cr_lp_search').on('input', function () { renderList(String($(this).val() ?? '')); });
    $('#cr_lp_list').on('click', '[data-pick-lore]', async function () {
        const book = String($(this).attr('data-pick-lore'));
        if (!settings.pinnedLorebooks.includes(book)) {
            settings.pinnedLorebooks.push(book); SillyTavern.getContext().saveSettingsDebounced();
            await fetchLorebook(book); closeLorePickerModal(); uiState.showTheme = false; uiState.tab = `lore:${book}`; uiState.page = 1; renderRecallerPanel();
        } else {
            openInlineDialog({
                title: 'Remove Lorebook Tab',
                message: `Remove "${book}" and forget all saved selections, overrides, custom images, and icon settings for it across all chats and scenarios? (Your actual ST lorebook file is NOT affected.)`,
                confirmLabel: 'Remove & Clear', danger: true,
                onConfirm: () => { purgeLorebookData(book); if (uiState.tab === `lore:${book}`) uiState.tab = 'chat'; SillyTavern.getContext().saveSettingsDebounced(); updateLauncherBadge(); renderList(String($('#cr_lp_search').val() ?? '')); renderRecallerPanel(); },
            });
        }
    });
}

function renderPresetEditorDescSection(descText) {
    const $w = $('#cr_pe_desc_wrap'); if (!$w.length) return;
    if (uiState.editorDescMode === 'edit') {
        $w.html(`<textarea id="cr_pe_desc_input" class="cr-md-textarea" placeholder="Write a description (Markdown supported)..."></textarea>`);
        $('#cr_pe_desc_input').val(descText); $('#cr_pe_desc_toggle').text('Preview');
    } else {
        $w.html(`<div class="cr-md-box cr-md">${renderSafeMarkdown(descText) || '<span style="opacity:0.5;">No description. Click Edit to add one.</span>'}</div>`);
        $('#cr_pe_desc_toggle').text('Edit');
    }
}

function openPresetEditorModal(presetId) {
    const preset = getSettings().presets.find(p => p.id === presetId); if (!preset) return;
    closeCardPopover(); closeMacrosModal(); closeInlineDialog(); closeLorePickerModal();
    uiState.editorPresetId = presetId; uiState.editorImageDraft = String(preset.customImage ?? '');
    const curDesc = String(preset.description ?? ''), curColor = getPresetColor(preset);
    uiState.editorDescMode = curDesc.trim() ? 'preview' : 'edit';
    const $m = $('#cr_preset_editor_modal');
    $m.css('border-color', curColor).html(`
        <div class="cr-header" style="cursor:default;"><div class="cr-title-wrap"><i class="fa-solid fa-pen cr-title-icon" style="color:${escapeHtml(curColor)};"></i><span class="cr-title">Edit Preset</span></div><button type="button" id="cr_pe_close" class="cr-icon-btn cr-close-btn">✕</button></div>
        <div class="cr-modal-body">
            <div class="cr-theme-row"><label for="cr_pe_name">Preset Name</label><input id="cr_pe_name" class="cr-dialog-input" type="text" placeholder="Group Preset" /></div>
            <div class="cr-theme-row"><label>Preset Color</label><div class="cr-theme-input-wrap"><input type="color" id="cr_pe_color_swatch" class="cr-color-swatch" value="${escapeHtml(cssColorToHex(curColor))}" /><input type="text" id="cr_pe_color_text" class="cr-theme-text" value="${escapeHtml(preset.color || '')}" placeholder="Using global Preset color" /><button type="button" id="cr_pe_color_reset" class="cr-theme-reset-btn" title="Reset">↺</button></div></div>
            <div class="cr-theme-row"><label>Custom Cover Image</label><div id="cr_pe_cover_preview" class="cr-preset-cover-preview"></div><div style="display:flex;flex-wrap:wrap;gap:6px;"><input id="cr_pe_file" type="file" accept="image/*" class="cr-hidden" /><button type="button" id="cr_pe_upload_btn" class="cr-pill-btn"><i class="fa-solid fa-upload"></i> Upload Image</button><button type="button" id="cr_pe_img_remove" class="cr-pill-btn cr-danger-btn"><i class="fa-solid fa-xmark"></i> Remove</button></div><input id="cr_pe_img_url" class="cr-theme-text" type="text" placeholder="Or paste image URL (https://...)" /></div>
            <div class="cr-theme-row"><div style="display:flex;align-items:center;justify-content:space-between;"><label style="font-size:0.72em;letter-spacing:0.5px;text-transform:uppercase;color:var(--cr-muted);">Description (Markdown)</label><button type="button" id="cr_pe_desc_toggle" class="cr-pill-btn" style="height:24px;padding:2px 9px;font-size:0.76em;"></button></div><div id="cr_pe_desc_wrap"></div></div>
        </div>
        <div class="cr-modal-footer"><button type="button" id="cr_pe_cancel" class="cr-pill-btn">Cancel</button><button type="button" id="cr_pe_save" class="cr-accent-btn">Save Changes</button></div>
    `).addClass('cr-open');
    applyTheme(); $('#cr_pe_name').val(preset.name);
    let descDraft = curDesc;
    const refreshPrev = () => {
        const src = String(uiState.editorImageDraft ?? '').trim();
        $('#cr_pe_cover_preview').html(src ? `<img src="${escapeHtml(src)}" alt="Cover" decoding="async" onerror="this.parentElement.textContent='Image failed to load';" />` : 'Using character avatar grid');
        $('#cr_pe_img_remove').prop('disabled', !src);
    };
    if (!uiState.editorImageDraft.startsWith('data:')) $('#cr_pe_img_url').val(uiState.editorImageDraft);
    refreshPrev(); renderPresetEditorDescSection(descDraft);
    const syncCol = v => { const eff = String(v ?? '').trim() || getSettings().theme.srcPreset; $m.css('border-color', eff); $m.find('.cr-title-icon').css('color', eff); };
    $('#cr_pe_color_swatch').on('input', function () { $('#cr_pe_color_text').val(String($(this).val())); syncCol($(this).val()); });
    $('#cr_pe_color_text').on('input change', function () { const v = String($(this).val() ?? ''); if (v.trim()) $('#cr_pe_color_swatch').val(cssColorToHex(v)); syncCol(v); });
    $('#cr_pe_color_reset').on('click', () => { $('#cr_pe_color_text').val(''); $('#cr_pe_color_swatch').val(cssColorToHex(getSettings().theme.srcPreset)); syncCol(''); });
    $('#cr_pe_upload_btn').on('click', () => $('#cr_pe_file').trigger('click'));
    $('#cr_pe_file').on('change', async function () {
        const f = this.files?.[0]; if (!f) return;
        try {
            const compressed = await compressImageFile(f);
            uiState.editorImageDraft = await uploadImageToSTFiles(compressed, `preset_${preset.id}`);
            $('#cr_pe_img_url').val(uiState.editorImageDraft.startsWith('data:') ? '' : uiState.editorImageDraft);
            refreshPrev();
        } catch (e) { toastr?.error?.(e.message, 'Character Recaller'); }
    });
    $('#cr_pe_img_url').on('input change', function () { const u = String($(this).val() ?? '').trim(); if (u) uiState.editorImageDraft = u; else if (!uiState.editorImageDraft.startsWith('data:')) uiState.editorImageDraft = ''; refreshPrev(); });
    $('#cr_pe_img_remove').on('click', () => { uiState.editorImageDraft = ''; $('#cr_pe_img_url').val(''); $('#cr_pe_file').val(''); refreshPrev(); });
    $('#cr_pe_desc_toggle').on('click', () => { if (uiState.editorDescMode === 'edit') { descDraft = String($('#cr_pe_desc_input').val() ?? ''); uiState.editorDescMode = 'preview'; } else uiState.editorDescMode = 'edit'; renderPresetEditorDescSection(descDraft); });
    $('#cr_pe_close, #cr_pe_cancel').on('click', closePresetEditorModal);
    $('#cr_pe_save').on('click', () => {
        if (uiState.editorDescMode === 'edit') descDraft = String($('#cr_pe_desc_input').val() ?? '');
        const oldImg = preset.customImage, nextImg = String(uiState.editorImageDraft ?? '').trim();
        if (oldImg && oldImg !== nextImg) deleteUploadedFileIfOwned(oldImg);
        preset.name = getUniqueName(String($('#cr_pe_name').val() ?? '').trim() || 'Group Preset', getSettings().presets.filter(p => p.id !== preset.id).map(p => p.name), 'Group Preset');
        preset.color = String($('#cr_pe_color_text').val() ?? '').trim();
        preset.customImage = nextImg; preset.description = descDraft;
        SillyTavern.getContext().saveSettingsDebounced(); closePresetEditorModal(); updateLauncherBadge(); renderRecallerPanel();
    });
}

function openActiveListPopover() {
    const $pop = $('#cr_active_list_popover'), $btn = $('#cr_floating_launcher');
    if (!$pop.length || !$btn.length) return;
    $btn.addClass('cr-suppress-tooltip');
    const groups = getActiveSessionGroups();
    const bodyHtml = !groups.length ? '<div style="font-size:0.82em;color:var(--cr-muted);padding:4px 0;">No characters or lore entries enabled.</div>'
        : groups.map(g => `<div><div class="cr-active-section-title ${g.cls}"${g.color ? ` style="--cr-item-color:${escapeHtml(g.color)};"` : ''}>${escapeHtml(g.title)}</div>${g.items.map(it => {
            const posLabel = it.cfg.position.startsWith('at_depth_') ? `@D${it.cfg.depth}` : (POSITION_OPTIONS.find(p => p.value === it.cfg.position)?.label || '');
            const ico = it.kind === 'lore' ? `${escapeHtml(getLorebookIcon(it.bookName))} ` : '';
            return `<div class="cr-active-row"><span class="cr-active-dot ${it.cfg.strategy === 'keyword' ? 'is-keyword' : 'is-constant'}"></span><span class="cr-active-name">${ico}${escapeHtml(it.name)}</span><span class="cr-active-pos">${escapeHtml(posLabel)}</span></div>`;
        }).join('')}</div>`).join('');
    $pop.html(`<div class="cr-popover-head" style="padding-bottom:6px;"><span class="cr-popover-title">Active Cast &amp; Lore</span><button type="button" class="cr-icon-btn cr-close-btn" id="cr_active_list_close" style="width:24px;height:24px;font-size:0.8em;">✕</button></div>${bodyHtml}`).addClass('cr-open');
    applyTheme();
    const br = $btn[0].getBoundingClientRect(), pr = $pop[0].getBoundingClientRect();
    let l = br.left - pr.width - 10; if (l < 10) l = Math.min(window.innerWidth - pr.width - 10, br.right + 10);
    $pop.css({ left: `${l}px`, top: `${Math.max(10, Math.min(window.innerHeight - pr.height - 10, br.top + br.height / 2 - pr.height / 2))}px` });
}

function openMacrosModal() { closeCardPopover(); closeInlineDialog(); closePresetEditorModal(); closeLorePickerModal(); applyTheme(); $('#cr_macros_modal').addClass('cr-open'); }
function getVisualCardEl(kind, key) { return $('#cr_body').find('.cr-gallery-card, .cr-card-row').filter((_, el) => $(el).attr('data-kind') === kind && $(el).attr('data-key') === key); }

function syncListRowUi($row, kind, key, entry) {
    const customColor = entry.source === 'preset' && entry.sourceColor ? entry.sourceColor : '';
    $row.removeClass('src-chat src-scenario src-preset src-override src-none').addClass(getSourceClass(entry.source)).toggleClass('is-enabled', entry.cfg.enabled).toggleClass('is-disabled', !entry.cfg.enabled);
    if (customColor) $row[0].style.setProperty('--cr-item-color', customColor); else $row[0].style.removeProperty('--cr-item-color');
    $row.find('.cr-tags-slot').html(buildSourceTagHtml(entry, kind === 'char' && key === getCurrentScenarioAvatar(), kind === 'lore'));
    $row.find('.cr-reset-override-btn').toggleClass('cr-hidden', !canResetItem(entry));
    const ovr = buildOverridingSourcesHtml(entry), $ex = $row.find('.cr-overriding-box');
    if (ovr) { if ($ex.length) $ex.replaceWith(ovr); else $row.find('.cr-card-top').after(ovr); } else $ex.remove();
}

function updateCardChips($card, kind, key, entry) {
    const customColor = entry.source === 'preset' && entry.sourceColor ? entry.sourceColor : '';
    if (customColor) $card[0].style.setProperty('--cr-item-color', customColor); else $card[0].style.removeProperty('--cr-item-color');
    const posLabel = POSITION_OPTIONS.find(p => p.value === entry.cfg.position)?.label || '';
    const srcChip = getTargetScopeForEdits() === 'chat' ? (entry.source === 'scenario' ? '<span class="cr-gallery-chip is-scenario">Scen</span>' : entry.source === 'preset' ? '<span class="cr-gallery-chip is-preset">Prs</span>' : entry.source === 'override' ? '<span class="cr-gallery-chip is-override">Ovr</span>' : '') : '';
    const typeChip = kind === 'lore' ? `<span class="cr-gallery-chip">${escapeHtml(getLorebookIcon(parseLoreKey(key)?.bookName))}</span>` : '';
    const curChip = (kind === 'char' && key === getCurrentScenarioAvatar()) ? '<span class="cr-gallery-chip">Current</span>' : '';
    $card.removeClass('src-chat src-scenario src-preset src-override src-none').addClass(getSourceClass(entry.source))
        .find('.cr-gallery-meta').html(`${entry.cfg.enabled ? `<span class="cr-gallery-chip">${escapeHtml(posLabel)}</span>` : ''}${entry.cfg.strategy === 'keyword' ? '<span class="cr-gallery-chip">🟢 KW</span>' : ''}${srcChip}${typeChip}${curChip}`);
}

function syncPopoverUi($pop, kind, key, entry) {
    const customColor = entry.source === 'preset' && entry.sourceColor ? entry.sourceColor : '';
    $pop.removeClass('src-chat src-scenario src-preset src-override src-none').addClass(getSourceClass(entry.source)).toggleClass('is-enabled', entry.cfg.enabled).toggleClass('is-disabled', !entry.cfg.enabled);
    if (customColor) $pop[0].style.setProperty('--cr-item-color', customColor); else $pop[0].style.removeProperty('--cr-item-color');
    $pop.find('.cr-tags-slot').html(buildSourceTagHtml(entry, kind === 'char' && key === getCurrentScenarioAvatar(), kind === 'lore'));
    $pop.find('#cr_pop_reset_ovr').toggleClass('cr-hidden', !canResetItem(entry));
    const ovr = buildOverridingSourcesHtml(entry), $ex = $pop.find('.cr-overriding-box');
    if (ovr) { if ($ex.length) $ex.replaceWith(ovr); else $pop.find('.cr-toggle-group').after(ovr); } else $ex.remove();
}

function openItemPopover(kind, key, anchorEl) {
    const s = getSettings(); let title = '';
    if (kind === 'char') { const c = getCharByAvatarMap().get(key); if (!c) return; title = readRawField(c, 'name') || key; }
    else { const p = parseLoreKey(key), raw = p ? loreBookCache.get(p.bookName)?.entries?.[p.uid] : null; if (!raw) return; title = getLoreEntryTitle(raw); }
    const entry = getDisplayItem(kind, key); uiState.popoverItem = { kind, key };
    const hasImg = kind === 'lore' && Boolean(s.loreImages?.[key]);
    const loreBar = kind === 'lore' ? `<div class="cr-lore-img-bar"><input id="cr_pop_lore_file" type="file" accept="image/*" class="cr-hidden" /><button type="button" id="cr_pop_lore_img_btn" class="cr-pill-btn"><i class="fa-solid fa-image"></i> ${hasImg ? 'Change Image' : 'Attach Image'}</button><button type="button" id="cr_pop_lore_img_del" class="cr-pill-btn cr-danger-btn${hasImg ? '' : ' cr-hidden'}"><i class="fa-solid fa-xmark"></i> Remove Image</button></div><div class="cr-lore-readonly-note">Entry text is read-only — edit content in ST's Lorebooks panel.</div>` : '';
    const $pop = $('#cr_card_popover');
    $pop.html(`<div class="cr-popover-head"><div class="cr-name-wrap"><span class="cr-popover-title" title="${escapeHtml(key)}">${escapeHtml(title)}</span><span class="cr-tags-slot" style="display:flex;gap:4px;">${buildSourceTagHtml(entry, kind === 'char' && key === getCurrentScenarioAvatar(), kind === 'lore')}</span></div><button type="button" class="cr-icon-btn cr-close-btn" id="cr_popover_close">✕</button></div><div class="cr-toggle-group"><button type="button" class="cr-state-btn cr-btn-enabled" data-pop-action="enable">Enabled</button><button type="button" class="cr-state-btn cr-btn-disabled" data-pop-action="disable">Disabled</button><button type="button" class="cr-reset-override-btn${canResetItem(entry) ? '' : ' cr-hidden'}" id="cr_pop_reset_ovr" title="Reset back to baseline">↺ Reset</button></div>${buildOverridingSourcesHtml(entry)}${buildControlsHtml(entry.cfg, kind)}${loreBar}`).addClass('cr-open');
    applyTheme(); syncPopoverUi($pop, kind, key, entry); autoSizeAllSelects($pop);
    const r = anchorEl.getBoundingClientRect(), pr = $pop[0].getBoundingClientRect();
    let l = r.right + 8; if (l + pr.width > window.innerWidth - 10) l = r.left - pr.width - 8; if (l < 10) l = Math.max(10, Math.min(window.innerWidth - pr.width - 10, r.left));
    $pop.css({ left: `${l}px`, top: `${Math.max(10, Math.min(window.innerHeight - pr.height - 10, r.top))}px` });
}

// ---------- Rendering Views ----------

function renderTabsBar() {
    const s = getSettings();
    const pinnedHtml = s.pinnedLorebooks.map(book => {
        const tabKey = `lore:${book}`, active = !uiState.showTheme && uiState.tab === tabKey ? ' cr-active' : '';
        return `<button type="button" class="cr-tab${active}" data-tab="${escapeHtml(tabKey)}"><span>${escapeHtml(getLorebookIcon(book))} ${escapeHtml(book)}</span><span class="cr-tab-unpin" data-unpin-lore="${escapeHtml(book)}" title="Remove lorebook tab">✕</span></button>`;
    }).join('');
    $('#cr_tabs').html(`<button type="button" class="cr-tab${!uiState.showTheme && uiState.tab === 'chat' ? ' cr-active' : ''}" data-tab="chat">This Chat</button><button type="button" class="cr-tab${!uiState.showTheme && uiState.tab === 'scenario' ? ' cr-active' : ''}" data-tab="scenario">This Scenario</button><button type="button" class="cr-tab${!uiState.showTheme && uiState.tab === 'presets' ? ' cr-active' : ''}" data-tab="presets">Presets</button>${pinnedHtml}<button type="button" id="cr_add_lore_tab" class="cr-tab-add" title="Add Lorebook tab">+</button>`);
}

function renderPresetStrip() {
    const $st = $('#cr_preset_strip'), s = getSettings();
    if (uiState.tab !== 'chat' || !s.presets.length) { $st.addClass('cr-hidden').empty(); return; }
    const ck = getCurrentChatKey();
    $st.removeClass('cr-hidden').html(`<span class="cr-preset-strip-label">Presets:</span>${s.presets.map(p => `<button type="button" class="cr-preset-toggle-pill${isPresetLinked('chat', ck, p.id) ? ' cr-active' : ''}" style="--cr-item-color:${escapeHtml(getPresetColor(p))};" data-strip-preset="${escapeHtml(p.id)}">${escapeHtml(p.name)}</button>`).join('')}`);
}

function populatePresetCharFilter(ctx, s) {
    const $sel = $('#cr_preset_char_filter'); if (!$sel.length) return;
    const prev = uiState.presetCharFilter, cmap = getCharByAvatarMap(), used = new Set();
    for (const p of s.presets) for (const [av, e] of Object.entries(p.entries || {})) if (e?.enabled) used.add(av);
    const items = [...used].map(av => ({ avatar: av, name: cmap.has(av) ? (readRawField(cmap.get(av), 'name') || av) : av })).sort((a, b) => a.name.localeCompare(b.name));
    $sel.empty().append($('<option>').val('').text('All characters'));
    for (const i of items) $sel.append($('<option>').val(i.avatar).text(i.name));
    if (prev && used.has(prev)) $sel.val(prev); else { uiState.presetCharFilter = ''; $sel.val(''); }
    $('#cr_preset_filter_clear').toggleClass('cr-hidden', !Boolean(uiState.presetSearch.trim() || uiState.presetCharFilter));
}

function renderPaginationBar(totalItems, pageSize) {
    const $b = $('#cr_pagination');
    if (!Number.isFinite(pageSize) || totalItems <= pageSize) { $b.addClass('cr-hidden').empty(); return { startIdx: 0, endIdx: totalItems }; }
    const tp = Math.max(1, Math.ceil(totalItems / pageSize)); uiState.page = Math.min(tp, Math.max(1, uiState.page));
    const s = (uiState.page - 1) * pageSize, e = Math.min(totalItems, s + pageSize);
    $b.removeClass('cr-hidden').html(`<button type="button" class="cr-pill-btn" data-page-nav="first" ${uiState.page <= 1 ? 'disabled' : ''}>«</button><button type="button" class="cr-pill-btn" data-page-nav="prev" ${uiState.page <= 1 ? 'disabled' : ''}>‹</button><span class="cr-page-info">${s + 1}–${e} of ${totalItems} · Page ${uiState.page} / ${tp}</span><button type="button" class="cr-pill-btn" data-page-nav="next" ${uiState.page >= tp ? 'disabled' : ''}>›</button><button type="button" class="cr-pill-btn" data-page-nav="last" ${uiState.page >= tp ? 'disabled' : ''}>»</button>`);
    return { startIdx: s, endIdx: e };
}

function renderSavedCombosList() {
    const combos = getSettings().customCombos || [];
    $('#cr_combos_count').text(`${combos.length} / ${MAX_CUSTOM_COMBOS}`);
    $('#cr_combo_create_btn').prop('disabled', combos.length >= MAX_CUSTOM_COMBOS);
    $('#cr_saved_combos_list').html(!combos.length ? '<div style="font-size:0.82em;color:var(--cr-muted);padding:4px 0;">No saved combos yet. Create up to 10 to select them from any card\'s Field menu.</div>'
        : combos.map(c => `<div class="cr-saved-combo-card" data-saved-combo-id="${escapeHtml(c.id)}"><div class="cr-saved-combo-head"><input type="text" class="cr-theme-text" data-saved-combo-name="${escapeHtml(c.id)}" value="${escapeHtml(c.name)}" placeholder="Combo name" /><button type="button" class="cr-pill-btn cr-danger-btn" data-saved-combo-del="${escapeHtml(c.id)}" title="Delete"><i class="fa-solid fa-trash"></i></button></div><div class="cr-combo-tray" style="margin-top:0;">${buildComboPillsHtml(c.fields, 'data-saved-combo-pill')}</div></div>`).join(''));
}

function refreshThemeFieldDropdowns() {
    const s = getSettings();
    const btns = [...DEFAULT_MACRO_FIELD_BUTTONS, ...(s.customCombos || []).map(c => ({ value: `combo:${c.id}`, label: c.name })), { value: 'custom_combo', label: 'Custom' }];
    $('#cr_default_macro_field_group').html(btns.map(b => `<button type="button" class="cr-pill-btn${s.defaultField === b.value ? ' cr-active' : ''}" data-default-field="${escapeHtml(b.value)}">${escapeHtml(b.label)}</button>`).join(''));
    const $dp = $('#cr_dp_field'); if ($dp.length) { $dp.html(buildFieldSelectHtml(s.defaultPlacement.field, false)); autoSizeSelect($dp[0]); }
}

function renderThemeView($body) {
    const s = getSettings(), { saveSettingsDebounced } = SillyTavern.getContext(), dp = s.defaultPlacement;
    const mkBtns = (arr, cur, attr) => arr.map(b => `<button type="button" class="cr-pill-btn${cur === b.value ? ' cr-active' : ''}" ${attr}="${escapeHtml(b.value)}">${escapeHtml(b.label)}</button>`).join('');
    const posOpts = POSITION_OPTIONS.map(o => `<option value="${o.value}">${escapeHtml(o.label)}</option>`).join('');
    const cRow = (f, sw = true) => { const v = s.theme[f.key] ?? DEFAULT_THEME[f.key]; return `<div class="cr-theme-row"><label>${escapeHtml(f.label)}</label><div class="cr-theme-input-wrap">${sw ? `<input type="color" class="cr-color-swatch" data-theme-swatch="${f.key}" value="${escapeHtml(cssColorToHex(v))}" />` : ''}<input type="text" class="cr-theme-text" data-theme-key="${f.key}" value="${escapeHtml(v)}" /><button type="button" class="cr-theme-reset-btn" data-theme-reset="${f.key}" title="Reset">↺</button></div></div>`; };
    const sz = Math.min(400, Math.max(60, Number.parseInt(s.galleryCardSize, 10) || 126));

    $body.html(`
        <div class="cr-theme-section">
            <div class="cr-theme-heading"><span><i class="fa-solid fa-sliders"></i>&nbsp; General &amp; Behavior</span></div>
            <div class="cr-theme-row"><label>Default View Mode</label><div class="cr-btn-group" id="cr_default_view_group">${mkBtns(DEFAULT_VIEW_BUTTONS, s.defaultViewMode, 'data-default-view')}</div></div>
            <div class="cr-theme-row"><label>Gallery Card Size (px)</label><div class="cr-slider-wrap"><input id="cr_card_size_slider" class="cr-slider" type="range" min="84" max="240" step="2" value="${Math.min(240, Math.max(84, sz))}" /><input id="cr_card_size_num" class="cr-slider-num" type="number" min="60" max="400" value="${sz}" /><button type="button" id="cr_card_size_reset" class="cr-theme-reset-btn" title="Reset (126px)">↺</button></div></div>
            <div class="cr-theme-row"><label>Image Quality (Thumbnails fall back to full PNG)</label><div class="cr-btn-group" id="cr_img_quality_group">${mkBtns(IMAGE_QUALITY_BUTTONS, s.imageQuality, 'data-img-quality')}</div></div>
            <div class="cr-theme-row"><label>Cards Per Page</label><div class="cr-btn-group" id="cr_page_size_group">${mkBtns(PAGE_SIZE_BUTTONS, s.pageSizeMode, 'data-page-size')}<input id="cr_page_size_custom" class="cr-page-size-custom${s.pageSizeMode === 'custom' ? '' : ' cr-hidden'}" type="number" min="1" max="9999" value="${escapeHtml(s.pageSizeCustom)}" /></div></div>
            <div class="cr-theme-row"><label>Panel Size</label><div class="cr-btn-group" id="cr_panel_size_group">${mkBtns(PANEL_SIZE_BUTTONS, s.panelSize, 'data-panel-size')}</div></div>
            <div class="cr-theme-row"><label>Allow Dragging &amp; Resizing</label><div class="cr-btn-group" id="cr_drag_mode_group">${mkBtns(DRAG_MODE_BUTTONS, s.dragMode, 'data-drag-mode')}</div></div>
            ${buildCircleToggleHtml('cr_set_animations', 'animationsEnabled', Boolean(s.animationsEnabled), 'Enable popup animations')}
            ${buildCircleToggleHtml('cr_set_outside_close', 'closeOnOutsideClick', Boolean(s.closeOnOutsideClick), 'Close menu when clicking outside')}
            <div class="cr-theme-row"><label>Default field for <code>{{card::Name}}</code> macro</label><div class="cr-btn-group" id="cr_default_macro_field_group"></div><div id="cr_macro_combo_tray" class="cr-combo-tray${s.defaultField === 'custom_combo' ? '' : ' cr-hidden'}"><span class="cr-combo-tray-label">Macro Combo:</span>${buildComboPillsHtml(s.defaultMacroCombo, 'data-macro-combo-field')}</div></div>
            ${buildCircleToggleHtml('cr_set_rep_char', 'replaceCharMacro', Boolean(s.replaceCharMacro), 'Replace <code>{{char}}</code> inside pulled text with that character\'s name')}
            ${buildCircleToggleHtml('cr_set_rep_user', 'replaceUserMacro', Boolean(s.replaceUserMacro), 'Replace <code>{{user}}</code> inside pulled text with your persona name')}
        </div>
        <div class="cr-theme-section"><div class="cr-theme-heading"><span><i class="fa-solid fa-layer-group"></i>&nbsp; Saved Custom Combos (<span id="cr_combos_count"></span>)</span><button type="button" id="cr_combo_create_btn" class="cr-accent-btn">+ New Combo</button></div><div id="cr_saved_combos_list" style="display:flex;flex-direction:column;gap:8px;"></div></div>
        <div class="cr-theme-section">
            <div class="cr-theme-heading"><span><i class="fa-solid fa-location-dot"></i>&nbsp; Default Character Placement</span></div>
            <div class="cr-controls" style="background:rgba(0,0,0,0.22);"><div class="cr-ctrl"><label>Strategy</label><select id="cr_dp_strategy" class="cr-autosize"><option value="constant">🔵 Constant</option><option value="keyword">🟢 Keyword</option></select></div><div class="cr-ctrl"><label>Position</label><select id="cr_dp_position" class="cr-autosize">${posOpts}</select></div><div class="cr-ctrl" id="cr_dp_depth_wrap"><label>Depth</label><input id="cr_dp_depth" type="number" min="0" max="1000" value="${escapeHtml(dp.depth)}" /></div><div class="cr-ctrl"><label>Order</label><input id="cr_dp_order" class="cr-num-wide" type="number" min="0" value="${escapeHtml(dp.order)}" /></div><div class="cr-ctrl"><label>Trigger %</label><input id="cr_dp_trigger" type="number" min="0" max="100" value="${escapeHtml(dp.trigger)}" /></div><div class="cr-ctrl"><label>Field</label><select id="cr_dp_field" class="cr-autosize"></select></div><div id="cr_dp_combo_tray" class="cr-combo-tray${dp.field === 'custom_combo' ? '' : ' cr-hidden'}"><span class="cr-combo-tray-label">Default Combo:</span>${buildComboPillsHtml(dp.customCombo, 'data-dp-combo-field')}</div></div>
        </div>
        <div class="cr-theme-section"><div class="cr-theme-heading"><span><i class="fa-solid fa-swatchbook"></i>&nbsp; Source Colors</span><button type="button" id="cr_source_colors_reset" class="cr-pill-btn">Reset Colors</button></div>${SOURCE_COLOR_FIELDS.map(f => cRow(f, true)).join('')}</div>
        <div class="cr-theme-section"><div class="cr-theme-heading"><span><i class="fa-solid fa-palette"></i>&nbsp; Interface Theme</span><button type="button" id="cr_theme_reset_all" class="cr-pill-btn">Reset Theme</button></div>${THEME_FIELDS.map(f => cRow(f, f.isColor)).join('')}</div>
        <div class="cr-theme-section">
            <div class="cr-theme-heading"><span><i class="fa-solid fa-triangle-exclamation"></i>&nbsp; Reset &amp; Data Management</span></div>
            <div class="cr-danger-grid"><button type="button" id="cr_cleanup_orphans_btn" class="cr-pill-btn">Clean Up Orphaned Data</button><button type="button" id="cr_reset_settings_btn" class="cr-pill-btn">Reset Settings to Default</button><button type="button" id="cr_clear_chats_btn" class="cr-danger-outline-btn">Clear Per-Chat Selections</button><button type="button" id="cr_clear_scenarios_btn" class="cr-danger-outline-btn">Clear Per-Scenario Selections</button><button type="button" id="cr_clear_presets_btn" class="cr-danger-outline-btn">Clear All Presets</button></div>
            <div style="font-size:0.74em;color:var(--cr-muted);">Config is stored safely in <code>extension_settings.character_recaller</code> inside ST's <code>settings.json</code>. Uploaded images are stored in <code>/user/files/</code> (uncheck <code>character-recaller_*</code> if running ST's Clean-Up tool).</div>
        </div>
    `);

    renderSavedCombosList(); refreshThemeFieldDropdowns();

    $('#cr_default_view_group').on('click', '[data-default-view]', function () { s.defaultViewMode = String($(this).attr('data-default-view')); $('#cr_default_view_group [data-default-view]').removeClass('cr-active'); $(this).addClass('cr-active'); saveSettingsDebounced(); });
    const applySz = v => { const c = Math.min(400, Math.max(60, Number.parseInt(v, 10) || 126)); s.galleryCardSize = c; $('#cr_card_size_slider').val(Math.min(240, Math.max(84, c))); $('#cr_card_size_num').val(c); applyTheme(); saveSettingsDebounced(); };
    $('#cr_card_size_slider').on('input', function () { applySz($(this).val()); });
    $('#cr_card_size_num').on('change input', function () { const n = Number.parseInt($(this).val(), 10); if (Number.isFinite(n) && n >= 60) applySz(n); });
    $('#cr_card_size_reset').on('click', () => applySz(126));
    $('#cr_img_quality_group').on('click', '[data-img-quality]', function () { s.imageQuality = String($(this).attr('data-img-quality')); $('#cr_img_quality_group [data-img-quality]').removeClass('cr-active'); $(this).addClass('cr-active'); saveSettingsDebounced(); });
    $('#cr_page_size_group').on('click', '[data-page-size]', function () { const m = String($(this).attr('data-page-size')); s.pageSizeMode = m; uiState.page = 1; $('#cr_page_size_group [data-page-size]').removeClass('cr-active'); $(this).addClass('cr-active'); $('#cr_page_size_custom').toggleClass('cr-hidden', m !== 'custom'); saveSettingsDebounced(); });
    $('#cr_page_size_custom').on('change input', function () { const n = Number.parseInt($(this).val(), 10); if (Number.isFinite(n) && n >= 1) { s.pageSizeCustom = Math.min(9999, n); uiState.page = 1; saveSettingsDebounced(); } });
    $('#cr_panel_size_group').on('click', '[data-panel-size]', function () { s.panelSize = String($(this).attr('data-panel-size')); $('#cr_panel_size_group [data-panel-size]').removeClass('cr-active'); $(this).addClass('cr-active'); applyPanelLayout({ recenter: true }); saveSettingsDebounced(); });
    $('#cr_drag_mode_group').on('click', '[data-drag-mode]', function () { s.dragMode = String($(this).attr('data-drag-mode')); $('#cr_drag_mode_group [data-drag-mode]').removeClass('cr-active'); $(this).addClass('cr-active'); applyPanelLayout({ recenter: true }); saveSettingsDebounced(); });
    $('#cr_default_macro_field_group').on('click', '[data-default-field]', function () { s.defaultField = String($(this).attr('data-default-field')); $('#cr_default_macro_field_group [data-default-field]').removeClass('cr-active'); $(this).addClass('cr-active'); $('#cr_macro_combo_tray').toggleClass('cr-hidden', s.defaultField !== 'custom_combo'); saveSettingsDebounced(); });
    $('#cr_macro_combo_tray').on('click', '[data-macro-combo-field]', function () { const f = String($(this).attr('data-macro-combo-field')), set = new Set(s.defaultMacroCombo || DEFAULT_COMBO); if (set.has(f)) set.delete(f); else set.add(f); s.defaultMacroCombo = normalizeComboArray([...set]); $(this).toggleClass('cr-active', set.has(f)); saveSettingsDebounced(); });

    $('#cr_combo_create_btn').on('click', () => { if (s.customCombos.length >= MAX_CUSTOM_COMBOS) return; s.customCombos.push({ id: `combo_${Date.now()}`, name: getUniqueName('Custom Combo', s.customCombos.map(c => c.name), 'Custom Combo'), fields: [...DEFAULT_COMBO] }); saveSettingsDebounced(); renderSavedCombosList(); refreshThemeFieldDropdowns(); });
    $('#cr_saved_combos_list').on('change', '[data-saved-combo-name]', function () { const id = String($(this).attr('data-saved-combo-name')), c = s.customCombos.find(x => x.id === id); if (!c) return; c.name = getUniqueName($(this).val(), s.customCombos.filter(x => x.id !== id).map(x => x.name), 'Custom Combo'); $(this).val(c.name); saveSettingsDebounced(); refreshThemeFieldDropdowns(); });
    $('#cr_saved_combos_list').on('click', '[data-saved-combo-del]', function () { const id = String($(this).attr('data-saved-combo-del')); s.customCombos = s.customCombos.filter(x => x.id !== id); if (s.defaultField === `combo:${id}`) s.defaultField = 'description'; if (dp.field === `combo:${id}`) dp.field = 'description'; saveSettingsDebounced(); renderSavedCombosList(); refreshThemeFieldDropdowns(); });
    $('#cr_saved_combos_list').on('click', '[data-saved-combo-pill]', function () { const id = String($(this).closest('.cr-saved-combo-card').attr('data-saved-combo-id')), c = s.customCombos.find(x => x.id === id); if (!c) return; const f = String($(this).attr('data-saved-combo-pill')), set = new Set(c.fields || []); if (set.has(f)) set.delete(f); else set.add(f); c.fields = normalizeComboArray([...set]); $(this).toggleClass('cr-active', set.has(f)); saveSettingsDebounced(); });

    $body.find('[data-setting-toggle]').on('click', function () { const k = String($(this).attr('data-setting-toggle')), nx = !s[k]; s[k] = nx; $(this).toggleClass('is-checked', nx).attr('aria-checked', String(nx)); if (k === 'animationsEnabled') applyTheme(); saveSettingsDebounced(); });
    $('#cr_dp_strategy').val(dp.strategy).on('change', function () { dp.strategy = String($(this).val()); autoSizeSelect(this); saveSettingsDebounced(); });
    $('#cr_dp_position').val(dp.position).on('change', function () { dp.position = String($(this).val()); $('#cr_dp_depth_wrap').toggleClass('cr-hidden', !dp.position.startsWith('at_depth_')); autoSizeSelect(this); saveSettingsDebounced(); });
    $('#cr_dp_depth_wrap').toggleClass('cr-hidden', !String(dp.position).startsWith('at_depth_'));
    $('#cr_dp_depth').on('change input', function () { const n = Number.parseInt($(this).val(), 10); dp.depth = Number.isFinite(n) ? Math.max(0, n) : 4; saveSettingsDebounced(); });
    $('#cr_dp_order').on('change input', function () { const n = Number.parseInt($(this).val(), 10); dp.order = Number.isFinite(n) ? Math.max(0, n) : 100; saveSettingsDebounced(); });
    $('#cr_dp_trigger').on('change input', function () { const n = Number.parseInt($(this).val(), 10); dp.trigger = Number.isFinite(n) ? Math.min(100, Math.max(0, n)) : 100; saveSettingsDebounced(); });
    $('#cr_dp_field').on('change', function () { dp.field = String($(this).val()); $('#cr_dp_combo_tray').toggleClass('cr-hidden', dp.field !== 'custom_combo'); autoSizeSelect(this); saveSettingsDebounced(); });
    $('#cr_dp_combo_tray').on('click', '[data-dp-combo-field]', function () { const f = String($(this).attr('data-dp-combo-field')), set = new Set(dp.customCombo || DEFAULT_COMBO); if (set.has(f)) set.delete(f); else set.add(f); dp.customCombo = normalizeComboArray([...set]); $(this).toggleClass('cr-active', set.has(f)); saveSettingsDebounced(); });
    autoSizeAllSelects($body);

    $('#cr_source_colors_reset').on('click', () => { for (const f of SOURCE_COLOR_FIELDS) s.theme[f.key] = DEFAULT_THEME[f.key]; applyTheme(); saveSettingsDebounced(); renderRecallerPanel(); });
    $('#cr_theme_reset_all').on('click', () => { s.theme = { ...DEFAULT_THEME }; applyTheme(); saveSettingsDebounced(); renderRecallerPanel(); });
    $('#cr_cleanup_orphans_btn').on('click', async () => {
        if (s.pinnedLorebooks.length) await ensureLorebooksCached(s.pinnedLorebooks);
        const n = cleanupOrphanData();
        toastr?.info?.(n > 0 ? `Cleaned up ${n} orphaned record(s).` : 'No orphaned data found — everything is clean!', 'Character Recaller');
        updateLauncherBadge();
    });
    $('#cr_reset_settings_btn').on('click', () => doubleConfirmDialog({
        title: 'Reset Settings to Default', firstMessage: 'Reset theme, colors, layout, combos default, and placement defaults? Your chat/scenario selections, presets, saved combos, and lorebooks stay safe.',
        secondMessage: 'Final confirmation: restore settings to defaults?', confirmLabel: 'Reset Settings',
        onConfirmed: () => {
            Object.assign(s, { defaultField: 'description', defaultMacroCombo: [...DEFAULT_COMBO], replaceCharMacro: true, replaceUserMacro: true, defaultViewMode: 'remember', lastViewMode: 'list', imageQuality: 'thumbnail', galleryCardSize: 126, animationsEnabled: true, pageSizeMode: '25', pageSizeCustom: 25, panelSize: 'default', dragMode: 'disabled', closeOnOutsideClick: false, defaultPlacement: { ...DEFAULT_PLACEMENT, customCombo: [...DEFAULT_COMBO] }, theme: { ...DEFAULT_THEME }, floatingButtonPos: null });
            uiState.page = 1; applyTheme(); applyPanelLayout({ recenter: true }); applyFloatingButtonVisibility(); saveSettingsDebounced(); renderRecallerPanel();
        },
    }));
    $('#cr_clear_chats_btn').on('click', () => doubleConfirmDialog({ title: 'Clear All Per-Chat Selections', firstMessage: 'Clear all per-chat character & lore overrides and preset links?', secondMessage: 'Final confirmation: delete all per-chat selections?', confirmLabel: 'Delete All Chats', onConfirmed: () => { s.chats = {}; s.chatLore = {}; s.chatPresets = {}; saveSettingsDebounced(); updateLauncherBadge(); renderRecallerPanel(); } }));
    $('#cr_clear_scenarios_btn').on('click', () => doubleConfirmDialog({ title: 'Clear All Per-Scenario Selections', firstMessage: 'Clear all per-scenario character & lore baselines and preset links?', secondMessage: 'Final confirmation: delete all per-scenario selections?', confirmLabel: 'Delete All Scenarios', onConfirmed: () => { s.scenarios = {}; s.scenarioLore = {}; s.scenarioPresets = {}; saveSettingsDebounced(); updateLauncherBadge(); renderRecallerPanel(); } }));
    $('#cr_clear_presets_btn').on('click', () => doubleConfirmDialog({ title: 'Clear All Presets', firstMessage: `Delete all ${s.presets.length} preset(s) and their uploaded cover images?`, secondMessage: 'Final confirmation: delete all presets?', confirmLabel: 'Delete All Presets', onConfirmed: () => { for (const p of s.presets) deleteUploadedFileIfOwned(p.customImage); s.presets = []; s.chatPresets = {}; s.scenarioPresets = {}; uiState.editingPresetId = null; saveSettingsDebounced(); updateLauncherBadge(); renderRecallerPanel(); } }));
}

function renderPresetsOverview($body, ctx, s) {
    const cmap = getCharByAvatarMap(), allP = s.presets, ck = getCurrentChatKey(), sa = getCurrentScenarioAvatar();
    populatePresetCharFilter(ctx, s);
    if (!allP.length) { $body.html(`<div class="cr-empty"><i class="fa-solid fa-layer-group" style="font-size:2em;opacity:0.5;"></i><div class="cr-empty-title">No Presets Created</div><div class="cr-empty-sub">Group character cards into reusable sets to link live into any chat or scenario.</div><button type="button" class="cr-accent-btn" id="cr_preset_create_btn">+ New Preset</button></div>`); return; }
    const q = uiState.presetSearch.trim().toLowerCase(), cf = uiState.presetCharFilter;
    const filtered = allP.filter(p => (!q || String(p.name ?? '').toLowerCase().includes(q) || String(p.description ?? '').toLowerCase().includes(q)) && (!cf || p.entries?.[cf]?.enabled));
    if (!filtered.length) { $body.html(`<div class="cr-presets-header"><span style="font-size:0.85em;color:var(--cr-muted);">0 of ${allP.length} presets match</span><button type="button" class="cr-accent-btn" id="cr_preset_create_btn">+ New Preset</button></div><div class="cr-empty"><div class="cr-empty-sub">No presets match your search or filter.</div></div>`); return; }
    const cardsHtml = filtered.map(p => {
        const avs = Object.entries(p.entries || {}).filter(([, c]) => c?.enabled).map(([a]) => a);
        const cl = isPresetLinked('chat', ck, p.id), sl = isPresetLinked('scenario', sa, p.id);
        const ci = String(p.customImage ?? '').trim(), dr = String(p.description ?? '').trim();
        const vis = ci ? `<div class="cr-preset-cover"><img src="${escapeHtml(ci)}" alt="${escapeHtml(p.name)}" loading="lazy" decoding="async" onerror="this.parentElement.style.display='none';" /></div>`
            : avs.length ? `<div class="cr-preset-avatars-grid">${avs.slice(0, 8).map(av => cmap.has(av) ? buildAvatarImgHtml(ctx, av, readRawField(cmap.get(av), 'name'), 'cr-preset-grid-avatar') : '').join('')}</div>`
            : '<div class="cr-preset-empty-avatars">No characters enabled yet</div>';
        return `<div class="cr-preset-card${(cl || sl) ? ' is-linked' : ''}" style="--cr-item-color:${escapeHtml(getPresetColor(p))};" data-preset-id="${escapeHtml(p.id)}"><div class="cr-preset-card-top"><span class="cr-preset-name">${escapeHtml(p.name)}</span><span class="cr-preset-count">${avs.length} card${avs.length === 1 ? '' : 's'}</span></div>${vis}<div class="cr-preset-actions"><button type="button" class="cr-pill-btn cr-preset-card-sel-btn" data-preset-action="edit">Card Selection</button><button type="button" class="cr-pill-btn cr-link-chat${cl ? ' cr-active' : ''}" data-preset-action="toggle-chat" ${ck ? '' : 'disabled'}>Chat</button><button type="button" class="cr-pill-btn cr-link-scen${sl ? ' cr-active' : ''}" data-preset-action="toggle-scenario" ${sa ? '' : 'disabled'}>Scenario</button><button type="button" class="cr-pill-btn" data-preset-action="details" title="Edit details"><i class="fa-solid fa-pen"></i></button><button type="button" class="cr-pill-btn cr-danger-btn" data-preset-action="delete" title="Delete"><i class="fa-solid fa-trash"></i></button></div>${dr ? `<div class="cr-preset-desc-preview cr-md">${renderSafeMarkdown(dr)}</div>` : ''}</div>`;
    }).join('');
    $body.html(`<div class="cr-presets-header"><span style="font-size:0.85em;color:var(--cr-muted);">${filtered.length === allP.length ? `${allP.length} preset${allP.length === 1 ? '' : 's'}` : `${filtered.length} of ${allP.length} presets`}</span><button type="button" class="cr-accent-btn" id="cr_preset_create_btn">+ New Preset</button></div><div class="cr-preset-grid">${cardsHtml}</div>`);
}

function renderRecallerPanel() {
    const $panel = $('#cr_floating_panel'); if (!$panel.length) return;
    closeCardPopover(); renderTabsBar();
    const ctx = SillyTavern.getContext(), s = getSettings(), chars = Array.isArray(ctx.characters) ? ctx.characters : [];
    const activeAv = getCurrentScenarioAvatar() || '', activeChar = getCharByAvatarMap().get(activeAv) || null;
    const chatLabel = ctx.getCurrentChatId?.() || 'No active chat', ck = getCurrentChatKey(), scenLabel = activeChar ? readRawField(activeChar, 'name') : 'No active scenario card';

    $('#cr_theme_toggle_btn').toggleClass('cr-active', uiState.showTheme);
    const $body = $('#cr_body').empty();
    $('#cr_preset_toolbar, #cr_lore_scope_bar, #cr_preset_strip, #cr_preset_edit_bar').addClass('cr-hidden');

    if (uiState.showTheme) { $('#cr_context_bar, #cr_toolbar').addClass('cr-hidden'); $('#cr_pagination').addClass('cr-hidden').empty(); renderThemeView($body); return; }
    $('#cr_context_bar').removeClass('cr-hidden');
    const loreBook = getTabLoreBookName();

    if (uiState.tab === 'chat') {
        $('#cr_context_label').text('Current Chat:'); $('#cr_context_value').text(chatLabel).attr('title', ck ? `Key: ${ck}` : '');
        $('#cr_phase_note').text(s.enabled ? (ck ? 'Final active mix' : 'Open a chat to save') : 'Extension disabled').toggleClass('is-live', Boolean(s.enabled && ck));
        renderPresetStrip();
    } else if (uiState.tab === 'scenario') {
        $('#cr_context_label').text('Current Scenario:'); $('#cr_context_value').text(scenLabel).attr('title', activeAv);
        $('#cr_phase_note').text(s.enabled ? (activeAv ? 'Global card config · Final mix shows in This Chat' : 'Open a character/scenario card') : 'Extension disabled').toggleClass('is-live', Boolean(s.enabled && activeAv));
    } else if (uiState.tab === 'presets') {
        const ep = uiState.editingPresetId ? s.presets.find(p => p.id === uiState.editingPresetId) : null;
        if (!ep) {
            uiState.editingPresetId = null; $('#cr_context_label').text('Presets:'); $('#cr_context_value').text('Reusable cast groups'); $('#cr_phase_note').text('Link live to Chat or Scenario').removeClass('is-live');
            $('#cr_toolbar').addClass('cr-hidden'); $('#cr_pagination').addClass('cr-hidden').empty(); $('#cr_preset_toolbar').toggleClass('cr-hidden', !s.presets.length);
            renderPresetsOverview($body, ctx, s); return;
        }
        $('#cr_context_label').text('Card Selection:'); $('#cr_context_value').text(ep.name); $('#cr_phase_note').text('Changes sync live to linked chats & scenarios').removeClass('is-live');
        $('#cr_preset_edit_bar').css('--cr-item-color', getPresetColor(ep)).removeClass('cr-hidden'); $('#cr_preset_edit_name').text(ep.name);
    } else if (loreBook) {
        const ico = getLorebookIcon(loreBook);
        $('#cr_context_label').text('Lorebook:'); $('#cr_context_value').text(`${ico} ${loreBook}`);
        $('#cr_phase_note').text('Read-only entries · Toggle per Chat or Scenario').toggleClass('is-live', Boolean(s.enabled));
        $('#cr_lore_icon_btn').text(ico);
        $('#cr_lore_scope_bar').removeClass('cr-hidden').find('[data-lore-scope]').removeClass('cr-active');
        $(`#cr_lore_scope_bar [data-lore-scope="${uiState.loreScope}"]`).addClass('cr-active');
    }

    $('#cr_toolbar').removeClass('cr-hidden');
    $panel.find('.cr-filter-btn').removeClass('cr-active'); $panel.find(`.cr-filter-btn[data-filter="${uiState.filter}"]`).addClass('cr-active');
    $panel.find('.cr-view-btn').removeClass('cr-active'); $panel.find(`.cr-view-btn[data-view="${uiState.viewMode}"]`).addClass('cr-active');
    $('#cr_search').attr('placeholder', loreBook ? 'Search lorebook entries...' : 'Search characters...');

    const ql = uiState.search.trim().toLowerCase(); let rawItems = [], totEn = 0, totAll = 0;

    if (loreBook) {
        if (!loreBookCache.has(loreBook)) {
            $('#cr_count').text('Loading...'); $('#cr_pagination').addClass('cr-hidden').empty();
            $body.html('<div class="cr-empty"><div class="cr-empty-sub">Loading lorebook entries...</div></div>');
            fetchLorebook(loreBook).then(() => { if (uiState.tab === `lore:${loreBook}`) renderRecallerPanel(); });
            return;
        }
        const bd = loreBookCache.get(loreBook);
        if (bd === null) {
            $('#cr_count').text('0 / 0'); $('#cr_pagination').addClass('cr-hidden').empty();
            $body.html(`<div class="cr-empty"><div class="cr-empty-title">Lorebook Not Found</div><div class="cr-empty-sub">"${escapeHtml(loreBook)}" may have been renamed or deleted in SillyTavern.</div><button type="button" class="cr-danger-outline-btn" id="cr_remove_missing_lore">Remove Tab &amp; Clear Data</button></div>`);
            return;
        }
        const all = Object.values(bd.entries || {}).filter(Boolean); totAll = all.length;
        rawItems = all.map(raw => { const k = makeLoreKey(loreBook, raw.uid), e = getDisplayItem('lore', k); if (e.cfg.enabled) totEn++; return { kind: 'lore', key: k, name: getLoreEntryTitle(raw), bookName: loreBook, entry: e }; });
    } else {
        const vc = chars.filter(c => c && c.avatar); totAll = vc.length;
        rawItems = vc.map(c => { const e = getDisplayItem('char', c.avatar); if (e.cfg.enabled) totEn++; return { kind: 'char', key: c.avatar, name: readRawField(c, 'name') || c.avatar, entry: e }; });
        if (uiState.tab === 'chat' || uiState.tab === 'scenario') {
            for (const b of s.pinnedLorebooks) {
                const bd = loreBookCache.get(b); if (!bd?.entries) continue;
                for (const raw of Object.values(bd.entries)) {
                    if (!raw) continue;
                    const k = makeLoreKey(b, raw.uid), e = getDisplayItem('lore', k);
                    if (!e.cfg.enabled && e.source !== 'override') continue;
                    totAll++; if (e.cfg.enabled) totEn++;
                    rawItems.push({ kind: 'lore', key: k, name: getLoreEntryTitle(raw), bookName: b, entry: e });
                }
            }
        }
    }

    const isChatCtx = getTargetScopeForEdits() === 'chat';
    const full = rawItems.filter(it => (!ql || it.name.toLowerCase().includes(ql) || it.key.toLowerCase().includes(ql)) && (uiState.filter === 'all' || (uiState.filter === 'enabled' ? it.entry.cfg.enabled : !it.entry.cfg.enabled)))
        .sort((a, b) => (getSortRank(a.entry, isChatCtx) - getSortRank(b.entry, isChatCtx)) || a.name.localeCompare(b.name));
    $('#cr_count').text(`${totEn} / ${totAll}`);
    if (!full.length) { $('#cr_pagination').addClass('cr-hidden').empty(); $body.html(`<div class="cr-empty"><div class="cr-empty-sub">${loreBook && totAll === 0 ? 'This lorebook has no entries.' : 'No items match this filter.'}</div></div>`); return; }

    const { startIdx, endIdx } = renderPaginationBar(full.length, getEffectivePageSize()), list = full.slice(startIdx, endIdx);

    if (uiState.viewMode === 'gallery') {
        $body.html(`<div class="cr-gallery-grid">${list.map(({ kind, key, name, bookName, entry }) => {
            const cfg = entry.cfg, st = cfg.enabled ? 'is-enabled' : 'is-disabled', sc = getSourceClass(entry.source), sa = getItemColorStyle(entry) ? ` style="${escapeHtml(getItemColorStyle(entry))}"` : '';
            const posL = POSITION_OPTIONS.find(p => p.value === cfg.position)?.label || '', kw = cfg.strategy === 'keyword' ? '<span class="cr-gallery-chip">🟢 KW</span>' : '';
            const srcC = isChatCtx ? (entry.source === 'scenario' ? '<span class="cr-gallery-chip is-scenario">Scen</span>' : entry.source === 'preset' ? '<span class="cr-gallery-chip is-preset">Prs</span>' : entry.source === 'override' ? '<span class="cr-gallery-chip is-override">Ovr</span>' : '') : '';
            const ico = kind === 'lore' ? getLorebookIcon(bookName) : '', typC = kind === 'lore' ? `<span class="cr-gallery-chip">${escapeHtml(ico)}</span>` : '';
            const curC = (kind === 'char' && key === activeAv) ? '<span class="cr-gallery-chip">Current</span>' : '';
            const customImg = kind === 'lore' ? s.loreImages?.[key] : null;
            const isTextTile = kind === 'lore' && !customImg;
            const media = kind === 'char' ? buildAvatarImgHtml(ctx, key, name)
                : customImg ? `<img src="${escapeHtml(customImg)}" alt="${escapeHtml(name)}" loading="lazy" decoding="async" draggable="false" onerror="this.style.visibility='hidden'" />`
                : `<div class="cr-lore-text-tile"><span class="cr-lore-tile-book">${escapeHtml(ico)} ${escapeHtml(bookName || '')}</span><span class="cr-lore-tile-title">${escapeHtml(name)}</span></div>`;
            return `<div class="cr-gallery-card ${st} ${sc}${isTextTile ? ' has-text-tile' : ''}"${sa} data-kind="${kind}" data-key="${escapeHtml(key)}">${media}<div class="cr-gallery-dot"></div><button type="button" class="cr-gallery-gear" title="Settings"><i class="fa-solid fa-gear"></i></button><div class="cr-gallery-overlay"><div class="cr-gallery-name">${escapeHtml(name)}</div><div class="cr-gallery-meta">${cfg.enabled ? `<span class="cr-gallery-chip">${escapeHtml(posL)}</span>` : ''}${kw}${srcC}${typC}${curC}</div></div></div>`;
        }).join('')}</div>`);
        return;
    }

    $body.html(list.map(({ kind, key, name, bookName, entry }) => {
        const cfg = entry.cfg, st = cfg.enabled ? 'is-enabled' : 'is-disabled', sc = getSourceClass(entry.source), sa = getItemColorStyle(entry) ? ` style="${escapeHtml(getItemColorStyle(entry))}"` : '';
        const customImg = kind === 'lore' ? s.loreImages?.[key] : null;
        const thumb = kind === 'char' ? buildAvatarImgHtml(ctx, key, name)
            : customImg ? `<img src="${escapeHtml(customImg)}" alt="${escapeHtml(name)}" loading="lazy" decoding="async" onerror="this.style.visibility='hidden'" />`
            : `<div class="cr-lore-list-placeholder">${escapeHtml(getLorebookIcon(bookName))}</div>`;
        return `<div class="cr-card-row ${st} ${sc}"${sa} data-kind="${kind}" data-key="${escapeHtml(key)}"><div class="cr-avatar-wrap">${thumb}</div><div class="cr-card-main"><div class="cr-card-top"><div class="cr-name-wrap"><span class="cr-char-name" title="${escapeHtml(key)}">${escapeHtml(name)}</span><span class="cr-tags-slot" style="display:flex;gap:4px;">${buildSourceTagHtml(entry, kind === 'char' && key === activeAv, kind === 'lore')}</span></div><div class="cr-toggle-group"><button type="button" class="cr-reset-override-btn${canResetItem(entry) ? '' : ' cr-hidden'}" data-action="reset-override" title="Reset">↺</button><button type="button" class="cr-state-btn cr-btn-enabled" data-action="enable">Enabled</button><button type="button" class="cr-state-btn cr-btn-disabled" data-action="disable">Disabled</button></div></div>${buildOverridingSourcesHtml(entry)}${buildControlsHtml(cfg, kind)}</div></div>`;
    }).join(''));
    autoSizeAllSelects($body);
}

// ---------- Open / Close / Drag / Resize ----------

function openRecallerPanel() {
    ensureUI(); closeActiveListPopover();
    const s = getSettings();
    uiState.viewMode = (s.defaultViewMode === 'list' || s.defaultViewMode === 'gallery') ? s.defaultViewMode : (s.lastViewMode || 'list');
    uiState.page = 1; applyTheme();
    if (s.pinnedLorebooks.length) ensureLorebooksCached(s.pinnedLorebooks).then(() => renderRecallerPanel()); else renderRecallerPanel();
    $('#cr_floating_panel').addClass('cr-open'); applyPanelLayout();
    requestAnimationFrame(() => autoSizeAllSelects($('#cr_floating_panel')));
}
function closeRecallerPanel() { closeInlineDialog(); closePresetEditorModal(); closeLorePickerModal(); closeMacrosModal(); closeCardPopover(); $('#cr_floating_panel').removeClass('cr-open'); }
function toggleRecallerPanel() { ensureUI(); if ($('#cr_floating_panel').hasClass('cr-open')) closeRecallerPanel(); else openRecallerPanel(); }

function makePanelDraggableAndResizable($panel, $handle) {
    let dragging = false, ox = 0, oy = 0, rs = null;
    $handle.on('pointerdown', e => {
        if (!isDragEnabledNow() || $(e.target).closest('button, input, select, .cr-resize-handle').length) return;
        const r = $panel[0].getBoundingClientRect(); dragging = true; ox = e.clientX - r.left; oy = e.clientY - r.top;
        $panel.css({ left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px`, height: `${r.height}px` }); $handle[0].setPointerCapture?.(e.pointerId);
    });
    $handle.on('pointermove', e => {
        if (!dragging) return; const r = $panel[0].getBoundingClientRect();
        $panel.css({ left: `${Math.min(Math.max(4, window.innerWidth - Math.min(r.width, window.innerWidth - 8) - 4), Math.max(4, e.clientX - ox))}px`, top: `${Math.min(Math.max(4, window.innerHeight - 56), Math.max(4, e.clientY - oy))}px` });
    });
    $handle.on('pointerup pointercancel', () => { dragging = false; });

    $panel.on('pointerdown', '.cr-resize-handle', function (e) {
        if (!isDragEnabledNow()) return; e.preventDefault(); e.stopPropagation();
        const r = $panel[0].getBoundingClientRect();
        rs = { dir: String($(this).attr('data-dir')), el: this, sx: e.clientX, sy: e.clientY, sl: r.left, st: r.top, sw: r.width, sh: r.height };
        $(this).addClass('is-resizing'); $panel.css({ left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px`, height: `${r.height}px` });
        this.setPointerCapture?.(e.pointerId);
    });
    $panel.on('pointermove', '.cr-resize-handle', e => {
        if (!rs) return; e.preventDefault();
        const { dir, sx, sy, sl, st, sw, sh } = rs, dx = e.clientX - sx, dy = e.clientY - sy;
        const minW = Math.min(320, window.innerWidth - 16), minH = Math.min(320, window.innerHeight - 16), maxW = window.innerWidth - 8, maxH = window.innerHeight - 8;
        let l = sl, t = st, w = sw, h = sh;
        if (dir.includes('e')) w = Math.min(window.innerWidth - 4 - sl, Math.max(minW, sw + dx));
        if (dir.includes('s')) h = Math.min(window.innerHeight - 4 - st, Math.max(minH, sh + dy));
        if (dir.includes('w')) { const re = sl + sw; w = Math.min(maxW, Math.max(minW, re - Math.max(4, sl + dx))); l = re - w; }
        if (dir.includes('n')) { const be = st + sh; h = Math.min(maxH, Math.max(minH, be - Math.max(4, st + dy))); t = be - h; }
        $panel.css({ left: `${Math.round(l)}px`, top: `${Math.round(t)}px`, width: `${Math.round(w)}px`, height: `${Math.round(h)}px` });
    });
    $panel.on('pointerup pointercancel', '.cr-resize-handle', () => { if (!rs) return; $(rs.el).removeClass('is-resizing'); rs = null; });
}

function setupFloatingLauncher() {
    if ($('#cr_floating_launcher').length) return;
    $('html').append(`<div id="cr_floating_launcher" role="button" tabindex="0" aria-label="Character Recaller"><i class="fa-solid fa-users"></i><span id="cr_launcher_badge" class="cr-launcher-badge cr-hidden">0</span><span class="cr-launcher-tooltip">Character Recaller — click to open</span></div><div id="cr_active_list_popover" role="dialog" aria-label="Active Cast & Lore"></div>`);
    const $btn = $('#cr_floating_launcher');
    let pd = false, dr = false, lp = false, pt = null, sx = 0, sy = 0, ox = 0, oy = 0;
    $btn.on('contextmenu', e => { e.preventDefault(); clearTimeout(pt); pt = null; if (!lp) openActiveListPopover(); });
    $btn.on('pointerdown', e => {
        if (e.button !== 0 && e.pointerType === 'mouse') return;
        const r = $btn[0].getBoundingClientRect(); pd = true; dr = false; lp = false; sx = e.clientX; sy = e.clientY; ox = e.clientX - r.left; oy = e.clientY - r.top;
        $btn[0].setPointerCapture?.(e.pointerId); clearTimeout(pt);
        pt = setTimeout(() => { if (!dr && pd) { lp = true; openActiveListPopover(); } }, 500);
    });
    $btn.on('pointermove', e => {
        if (!pd) return;
        if (Math.hypot(e.clientX - sx, e.clientY - sy) > 6) { dr = true; clearTimeout(pt); pt = null; $btn.addClass('cr-suppress-tooltip'); }
        if (!dr) return;
        $btn.css({ right: 'auto', bottom: 'auto', left: `${Math.min(Math.max(6, window.innerWidth - $btn.outerWidth() - 6), Math.max(6, e.clientX - ox))}px`, top: `${Math.min(Math.max(6, window.innerHeight - $btn.outerHeight() - 6), Math.max(6, e.clientY - oy))}px` });
    });
    $btn.on('pointerup pointercancel', () => {
        clearTimeout(pt); pt = null; if (!pd) return; pd = false;
        if (dr) {
            const r = $btn[0].getBoundingClientRect();
            getSettings().floatingButtonPos = { anchorX: (r.left + r.width / 2) >= window.innerWidth / 2 ? 'right' : 'left', anchorY: (r.top + r.height / 2) >= window.innerHeight / 2 ? 'bottom' : 'top', left: Math.round(r.left), top: Math.round(r.top), right: Math.round(Math.max(6, window.innerWidth - r.right)), bottom: Math.round(Math.max(6, window.innerHeight - r.bottom)) };
            SillyTavern.getContext().saveSettingsDebounced(); $btn.removeClass('cr-suppress-tooltip');
        } else if (!lp) toggleRecallerPanel();
    });
    $btn.on('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleRecallerPanel(); } });
    $('#cr_active_list_popover').on('click', '#cr_active_list_close', closeActiveListPopover);
    applyFloatingButtonVisibility();
    const onVp = () => { applyFloatingButtonPosition(); applyPanelLayout(); clampPanelInBounds(); positionFixedPanel(); };
    $(window).on('resize', onVp);
    window.visualViewport?.addEventListener('resize', onVp);
    window.visualViewport?.addEventListener('scroll', positionFixedPanel);
}

function buildMacrosModalHtml() {
    const exs = [
        { code: '{{card::Amy Rose}}', desc: 'Default field from settings' }, { code: '{{cardfield::Amy Rose::pers}}', desc: 'Personality only' },
        { code: '{{cardfield::Amy Rose::pers+scen+examples}}', desc: 'Inline custom combo' }, { code: '{{cardfield::Amy Rose::custom}}', desc: 'Default Macro Combo' },
        { code: '{{cardfield::Amy Rose::all}}', desc: 'Name + Desc + Pers + Scenario' }, { code: '{{card::Amy Rose.png}}', desc: 'Match PNG filename' },
    ];
    return `<div class="cr-header" style="cursor:default;"><div class="cr-title-wrap"><i class="fa-solid fa-code cr-title-icon"></i><span class="cr-title">Macros Cheatsheet</span></div><button type="button" id="cr_macros_close" class="cr-icon-btn cr-close-btn">✕</button></div><div class="cr-macros-body"><div><div style="font-weight:700;margin-bottom:6px;">Formats &amp; Examples</div><div style="display:flex;flex-direction:column;gap:6px;">${exs.map(ex => `<div class="cr-macro-example"><code>${escapeHtml(ex.code)}</code><span class="cr-macro-desc">${escapeHtml(ex.desc)}</span><button type="button" class="cr-pill-btn cr-copy-btn" data-copy="${escapeHtml(ex.code)}"><i class="fa-regular fa-copy"></i></button></div>`).join('')}</div></div><div><div style="font-weight:700;margin-bottom:6px;">Available Fields (combine with <code>+</code> or use a Saved Combo name)</div><table class="cr-macros-table"><thead><tr><th>Field</th><th>Aliases</th><th>Pulls</th></tr></thead><tbody><tr><td><code>description</code></td><td><code>desc</code></td><td>Description</td></tr><tr><td><code>personality</code></td><td><code>pers</code></td><td>Personality</td></tr><tr><td><code>scenario</code></td><td><code>scen</code></td><td>Scenario</td></tr><tr><td><code>first_mes</code></td><td><code>first</code>, <code>greeting</code></td><td>First Message</td></tr><tr><td><code>mes_example</code></td><td><code>examples</code>, <code>dialogue</code></td><td>Dialogue Examples</td></tr><tr><td><code>creator_notes</code></td><td><code>notes</code></td><td>Creator's Notes</td></tr><tr><td><code>system_prompt</code></td><td><code>system</code></td><td>System Prompt</td></tr><tr><td><code>post_history_instructions</code></td><td><code>phi</code>, <code>jailbreak</code></td><td>Post-History Inst.</td></tr><tr><td><code>tags</code></td><td>—</td><td>Tags</td></tr><tr><td><code>name</code></td><td>—</td><td>Display name</td></tr><tr><td><code>custom_combo</code></td><td><code>custom</code></td><td>Macro Combo setting</td></tr><tr><td><code>all</code></td><td><code>profile</code>, <code>summary</code></td><td>Name, Desc, Pers, Scen</td></tr></tbody></table></div></div>`;
}

function ensureUI() {
    setupFloatingLauncher();
    if ($('#cr_floating_panel').length) return;
    const handles = ['n', 's', 'e', 'w', 'nw', 'ne', 'sw', 'se'].map(d => `<div class="cr-resize-handle cr-resize-${d}" data-dir="${d}"></div>`).join('');
    $('html').append(`
        <div id="cr_floating_panel" role="dialog" aria-label="Character Recaller">${handles}
            <div id="cr_header" class="cr-header"><div class="cr-title-wrap"><i class="fa-solid fa-users cr-title-icon"></i><span class="cr-title">Character Recaller</span><span class="cr-version-badge">v2.5</span></div><div class="cr-header-actions"><button type="button" id="cr_theme_toggle_btn" class="cr-icon-btn" title="Settings & Theme"><i class="fa-solid fa-gear"></i></button><button type="button" id="cr_close_btn" class="cr-icon-btn cr-close-btn">✕</button></div></div>
            <div id="cr_tabs" class="cr-tabs"></div>
            <div id="cr_context_bar" class="cr-context-bar"><div class="cr-context-info"><span id="cr_context_label" class="cr-context-label"></span><span id="cr_context_value" class="cr-context-value"></span></div><span id="cr_phase_note" class="cr-phase-note"></span></div>
            <div id="cr_lore_scope_bar" class="cr-lore-scope-bar cr-hidden"><div style="display:flex;align-items:center;gap:6px;"><span style="color:var(--cr-muted);font-weight:600;">Target:</span><button type="button" class="cr-pill-btn cr-active" data-lore-scope="chat">This Chat</button><button type="button" class="cr-pill-btn" data-lore-scope="scenario">This Scenario</button></div><button type="button" id="cr_lore_icon_edit" class="cr-pill-btn" title="Change lorebook tab icon">Icon: <span id="cr_lore_icon_btn">📖</span></button></div>
            <div id="cr_preset_strip" class="cr-preset-strip cr-hidden"></div>
            <div id="cr_preset_toolbar" class="cr-preset-toolbar cr-hidden"><input id="cr_preset_search" class="cr-search" type="search" placeholder="Search presets..." /><select id="cr_preset_char_filter" class="cr-preset-char-filter"><option value="">All characters</option></select><button type="button" id="cr_preset_filter_clear" class="cr-pill-btn cr-hidden">✕</button></div>
            <div id="cr_preset_edit_bar" class="cr-preset-edit-bar cr-hidden"><button type="button" id="cr_preset_back" class="cr-pill-btn"><i class="fa-solid fa-arrow-left"></i>&nbsp; Presets</button><span id="cr_preset_edit_name" class="cr-preset-edit-name"></span><button type="button" id="cr_preset_details_active" class="cr-pill-btn"><i class="fa-solid fa-pen"></i> Details</button><button type="button" id="cr_preset_delete_active" class="cr-pill-btn cr-danger-btn"><i class="fa-solid fa-trash"></i> Delete</button></div>
            <div id="cr_toolbar" class="cr-toolbar"><input id="cr_search" class="cr-search" type="search" placeholder="Search characters..." /><div class="cr-btn-group"><button type="button" class="cr-pill-btn cr-filter-btn cr-active" data-filter="all">All</button><button type="button" class="cr-pill-btn cr-filter-btn" data-filter="enabled">Enabled</button><button type="button" class="cr-pill-btn cr-filter-btn" data-filter="disabled">Disabled</button></div><div class="cr-btn-group"><button type="button" class="cr-pill-btn cr-view-btn" data-view="list"><i class="fa-solid fa-list"></i></button><button type="button" class="cr-pill-btn cr-view-btn" data-view="gallery"><i class="fa-solid fa-grip"></i></button></div><span id="cr_count" class="cr-count"></span></div>
            <div id="cr_body" class="cr-body"></div>
            <div class="cr-footer"><div id="cr_pagination" class="cr-pagination cr-hidden"></div><button type="button" id="cr_macros_btn" class="cr-macros-btn">Macros</button></div>
        </div>
        <div id="cr_card_popover" role="dialog"></div>
        <div id="cr_macros_modal" role="dialog">${buildMacrosModalHtml()}</div>
        <div id="cr_preset_editor_modal" role="dialog" aria-modal="true"></div>
        <div id="cr_lore_picker_modal" role="dialog" aria-modal="true"></div>
        <div id="cr_inline_dialog" role="dialog" aria-modal="true"><div id="cr_dlg_title" class="cr-dialog-title"></div><div id="cr_dlg_msg" class="cr-dialog-text cr-hidden"></div><input id="cr_dlg_input" class="cr-dialog-input cr-hidden" type="text" /><div id="cr_dlg_extra"></div><div class="cr-dialog-actions"><button type="button" id="cr_dlg_cancel" class="cr-pill-btn">Cancel</button><button type="button" id="cr_dlg_ok" class="cr-accent-btn">OK</button></div></div>
    `);

    const $panel = $('#cr_floating_panel'); makePanelDraggableAndResizable($panel, $('#cr_header')); applyTheme(); applyPanelLayout();
    $('#cr_floating_panel, #cr_card_popover, #cr_macros_modal, #cr_inline_dialog, #cr_preset_editor_modal, #cr_lore_picker_modal').on('keydown', 'input, select, textarea', e => e.stopPropagation());
    $('#cr_close_btn').on('click', closeRecallerPanel); $('#cr_macros_btn').on('click', openMacrosModal); $('#cr_macros_close').on('click', closeMacrosModal);
    $('#cr_macros_modal').on('click', '.cr-copy-btn', function () { navigator.clipboard?.writeText(String($(this).attr('data-copy') ?? '')).then(() => { const $i = $(this).find('i'); $i.removeClass('fa-regular fa-copy').addClass('fa-solid fa-check'); setTimeout(() => $i.removeClass('fa-solid fa-check').addClass('fa-regular fa-copy'), 1100); }).catch(() => {}); });

    const submitDlg = () => { const cb = inlineDialogCallback, v = String($('#cr_dlg_input').val() ?? '').trim(); closeInlineDialog(); if (cb) cb(v); };
    $('#cr_dlg_cancel').on('click', closeInlineDialog); $('#cr_dlg_ok').on('click', submitDlg);
    $('#cr_dlg_input').on('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); submitDlg(); } else if (e.key === 'Escape') { e.preventDefault(); closeInlineDialog(); } });
    $('#cr_theme_toggle_btn').on('click', () => { uiState.showTheme = !uiState.showTheme; renderRecallerPanel(); });

    const confirmUnpinLore = book => openInlineDialog({
        title: 'Remove Lorebook Tab',
        message: `Remove "${book}" from tabs? This will forget all saved selections, overrides, custom images, and icon settings for this lorebook across all chats and scenarios. (Your actual SillyTavern lorebook file is NOT affected.)`,
        confirmLabel: 'Remove & Clear', danger: true,
        onConfirm: () => { purgeLorebookData(book); if (uiState.tab === `lore:${book}`) uiState.tab = 'chat'; SillyTavern.getContext().saveSettingsDebounced(); updateLauncherBadge(); renderRecallerPanel(); },
    });

    $('#cr_tabs').on('click', '[data-unpin-lore]', function (e) { e.stopPropagation(); confirmUnpinLore(String($(this).attr('data-unpin-lore'))); });
    $('#cr_tabs').on('click', '.cr-tab', function (e) { if ($(e.target).closest('[data-unpin-lore]').length) return; uiState.showTheme = false; uiState.tab = String($(this).attr('data-tab')); uiState.page = 1; if (uiState.tab !== 'presets') uiState.editingPresetId = null; renderRecallerPanel(); });
    $('#cr_tabs').on('click', '#cr_add_lore_tab', openLorePickerModal);
    $('#cr_body').on('click', '#cr_remove_missing_lore', () => { const b = getTabLoreBookName(); if (b) confirmUnpinLore(b); });
    $('#cr_lore_scope_bar').on('click', '[data-lore-scope]', function () { uiState.loreScope = String($(this).attr('data-lore-scope')); uiState.page = 1; renderRecallerPanel(); });
    $('#cr_lore_icon_edit').on('click', () => { const b = getTabLoreBookName(); if (b) openLoreIconEditor(b); });

    $panel.on('click', '.cr-filter-btn', function () { uiState.filter = String($(this).attr('data-filter')); uiState.page = 1; renderRecallerPanel(); });
    $panel.on('click', '.cr-view-btn', function () { const s = getSettings(); uiState.viewMode = String($(this).attr('data-view')); s.lastViewMode = uiState.viewMode; SillyTavern.getContext().saveSettingsDebounced(); renderRecallerPanel(); });

    // Debounced search (120ms) for smooth typing on large libraries
    $('#cr_search').on('input', function () { const v = String($(this).val() ?? ''); clearTimeout(searchTimer); searchTimer = setTimeout(() => { uiState.search = v; uiState.page = 1; renderRecallerPanel(); }, 120); });
    $('#cr_preset_search').on('input', function () { const v = String($(this).val() ?? ''); clearTimeout(presetSearchTimer); presetSearchTimer = setTimeout(() => { uiState.presetSearch = v; renderPresetsOverview($('#cr_body'), SillyTavern.getContext(), getSettings()); }, 120); });
    $('#cr_preset_char_filter').on('change', function () { uiState.presetCharFilter = String($(this).val() ?? ''); renderPresetsOverview($('#cr_body'), SillyTavern.getContext(), getSettings()); });
    $('#cr_preset_filter_clear').on('click', () => { uiState.presetSearch = ''; uiState.presetCharFilter = ''; $('#cr_preset_search').val(''); $('#cr_preset_char_filter').val(''); renderPresetsOverview($('#cr_body'), SillyTavern.getContext(), getSettings()); });

    $('#cr_pagination').on('click', '[data-page-nav]', function () {
        const nav = String($(this).attr('data-page-nav')), maxP = Math.max(1, Number.parseInt($('#cr_pagination .cr-page-info').text().split('/').pop(), 10) || 1);
        uiState.page = nav === 'first' ? 1 : nav === 'prev' ? Math.max(1, uiState.page - 1) : nav === 'next' ? Math.min(maxP, uiState.page + 1) : maxP;
        renderRecallerPanel(); if ($('#cr_body')[0]) $('#cr_body')[0].scrollTop = 0;
    });

    $('#cr_preset_strip').on('click', '[data-strip-preset]', function () { const k = getCurrentChatKey(); if (k) { togglePresetLink('chat', k, String($(this).attr('data-strip-preset'))); renderRecallerPanel(); } });
    $('#cr_body').on('click', '#cr_preset_create_btn', () => {
        const s = getSettings(), id = `preset_${Date.now()}_${Math.floor(Math.random() * 1000)}`;
        s.presets.push({ id, name: getUniqueName('Group Preset', s.presets.map(p => p.name), 'Group Preset'), color: pickRandomPresetColor(), description: '', customImage: '', entries: {} });
        SillyTavern.getContext().saveSettingsDebounced(); renderRecallerPanel();
    });

    const delPreset = (p, exit = false) => openInlineDialog({
        title: 'Delete Preset', message: `Delete "${p.name}" and unlink it everywhere?`, confirmLabel: 'Delete', danger: true,
        onConfirm: () => { const s = getSettings(); deleteUploadedFileIfOwned(p.customImage); s.presets = s.presets.filter(x => x.id !== p.id); purgePresetLinks(p.id); if (exit || uiState.editingPresetId === p.id) uiState.editingPresetId = null; SillyTavern.getContext().saveSettingsDebounced(); updateLauncherBadge(); renderRecallerPanel(); },
    });
    $('#cr_body').on('click', '[data-preset-action]', function () {
        const id = String($(this).closest('.cr-preset-card').attr('data-preset-id')), act = String($(this).attr('data-preset-action')), p = getSettings().presets.find(x => x.id === id);
        if (!p) return;
        if (act === 'toggle-chat') { togglePresetLink('chat', getCurrentChatKey(), id); renderRecallerPanel(); }
        else if (act === 'toggle-scenario') { togglePresetLink('scenario', getCurrentScenarioAvatar(), id); renderRecallerPanel(); }
        else if (act === 'edit') { uiState.editingPresetId = id; uiState.page = 1; uiState.search = ''; $('#cr_search').val(''); renderRecallerPanel(); }
        else if (act === 'details') openPresetEditorModal(id);
        else if (act === 'delete') delPreset(p);
    });
    $('#cr_preset_back').on('click', () => { uiState.editingPresetId = null; renderRecallerPanel(); });
    $('#cr_preset_details_active').on('click', () => { if (uiState.editingPresetId) openPresetEditorModal(uiState.editingPresetId); });
    $('#cr_preset_delete_active').on('click', () => { const p = getSettings().presets.find(x => x.id === uiState.editingPresetId); if (p) delPreset(p, true); });

    $('#cr_body').on('input change', '[data-theme-key]', function () { const k = String($(this).attr('data-theme-key')), v = String($(this).val() ?? ''); getSettings().theme[k] = v; $(this).siblings('[data-theme-swatch]').val(cssColorToHex(v)); applyTheme(); SillyTavern.getContext().saveSettingsDebounced(); });
    $('#cr_body').on('input', '[data-theme-swatch]', function () { const k = String($(this).attr('data-theme-swatch')), h = String($(this).val() ?? ''); getSettings().theme[k] = h; $(this).siblings('[data-theme-key]').val(h); applyTheme(); SillyTavern.getContext().saveSettingsDebounced(); });
    $('#cr_body').on('click', '[data-theme-reset]', function () { const k = String($(this).attr('data-theme-reset')); getSettings().theme[k] = DEFAULT_THEME[k]; const $w = $(this).closest('.cr-theme-input-wrap'); $w.find('[data-theme-key]').val(DEFAULT_THEME[k]); $w.find('[data-theme-swatch]').val(cssColorToHex(DEFAULT_THEME[k])); applyTheme(); SillyTavern.getContext().saveSettingsDebounced(); });

    const refreshCounter = () => {
        const ctx = SillyTavern.getContext(), lb = getTabLoreBookName();
        if (lb) { const arr = Object.values(loreBookCache.get(lb)?.entries || {}); $('#cr_count').text(`${arr.filter(r => getDisplayItem('lore', makeLoreKey(lb, r.uid)).cfg.enabled).length} / ${arr.length}`); return; }
        const chars = (ctx.characters || []).filter(c => c && c.avatar);
        let en = chars.filter(c => getDisplayItem('char', c.avatar).cfg.enabled).length, tot = chars.length;
        if (uiState.tab === 'chat' || uiState.tab === 'scenario') for (const b of getSettings().pinnedLorebooks) for (const r of Object.values(loreBookCache.get(b)?.entries || {})) { const e = getDisplayItem('lore', makeLoreKey(b, r.uid)); if (e.cfg.enabled || e.source === 'override') { tot++; if (e.cfg.enabled) en++; } }
        $('#cr_count').text(`${en} / ${tot}`);
    };

    $('#cr_body').on('click', '.cr-card-row .cr-state-btn, .cr-card-row .cr-reset-override-btn', function () {
        const $r = $(this).closest('.cr-card-row'), kind = String($r.attr('data-kind')), key = String($r.attr('data-key')), act = String($(this).attr('data-action'));
        if (act === 'reset-override') { const e = resetItemOverride(kind, key); syncListRowUi($r, kind, key, e); $r.find('.cr-controls').replaceWith(buildControlsHtml(e.cfg, kind)); autoSizeAllSelects($r); refreshCounter(); return; }
        syncListRowUi($r, kind, key, writeDisplayItem(kind, key, cfg => { cfg.enabled = (act === 'enable'); })); refreshCounter();
    });

    let pt = null, lp = false, px = 0, py = 0;
    $('#cr_body').on('click', '.cr-gallery-gear', function (e) { e.stopPropagation(); const $c = $(this).closest('.cr-gallery-card'); openItemPopover(String($c.attr('data-kind')), String($c.attr('data-key')), $c[0]); });
    $('#cr_body').on('pointerdown', '.cr-gallery-card', function (e) {
        if ($(e.target).closest('.cr-gallery-gear').length || (e.button !== 0 && e.pointerType === 'mouse')) return;
        clearTimeout(pt); lp = false; px = e.clientX; py = e.clientY;
        const el = this, kind = String($(el).attr('data-kind')), key = String($(el).attr('data-key'));
        pt = setTimeout(() => { lp = true; openItemPopover(kind, key, el); }, 500);
    });
    $('#cr_body').on('pointermove', '.cr-gallery-card', e => { if (pt && Math.hypot(e.clientX - px, e.clientY - py) > 8) { clearTimeout(pt); pt = null; } });
    $('#cr_body').on('pointerup pointercancel pointerleave', '.cr-gallery-card', () => { clearTimeout(pt); pt = null; });
    $('#cr_body').on('contextmenu', '.cr-gallery-card', function (e) { e.preventDefault(); clearTimeout(pt); pt = null; if (!lp) openItemPopover(String($(this).attr('data-kind')), String($(this).attr('data-key')), this); });
    $('#cr_body').on('click', '.cr-gallery-card', function (e) {
        if ($(e.target).closest('.cr-gallery-gear').length) return; if (lp) { lp = false; return; }
        const kind = String($(this).attr('data-kind')), key = String($(this).attr('data-key')), cur = getDisplayItem(kind, key), entry = writeDisplayItem(kind, key, c => { c.enabled = !cur.cfg.enabled; });
        const $c = $(this); $c.toggleClass('is-enabled', entry.cfg.enabled).toggleClass('is-disabled', !entry.cfg.enabled); updateCardChips($c, kind, key, entry);
        if ($('#cr_card_popover').hasClass('cr-open') && uiState.popoverItem?.kind === kind && uiState.popoverItem?.key === key) syncPopoverUi($('#cr_card_popover'), kind, key, entry);
        refreshCounter();
    });

    const handleCtrl = (el, kind, key) => {
        if (!key) return; const prop = String($(el).attr('data-prop')), rv = $(el).val();
        const entry = writeDisplayItem(kind, key, c => {
            if (prop === 'depth' || prop === 'order' || prop === 'trigger') { const n = Number.parseInt(rv, 10); c[prop] = !Number.isFinite(n) ? 0 : prop === 'trigger' ? Math.min(100, Math.max(0, n)) : Math.max(0, n); }
            else { c[prop] = String(rv ?? ''); if (prop === 'field' && c.field === 'custom_combo' && (!Array.isArray(c.customCombo) || !c.customCombo.length)) c.customCombo = [...(getSettings().defaultPlacement?.customCombo || DEFAULT_COMBO)]; }
        });
        const $sc = $(el).closest('.cr-controls');
        if (prop === 'position') $sc.find('.cr-ctrl-depth').toggleClass('cr-hidden', !entry.cfg.position.startsWith('at_depth_'));
        else if (prop === 'strategy') $sc.find('.cr-ctrl-keywords').toggleClass('cr-hidden', entry.cfg.strategy !== 'keyword');
        else if (prop === 'field') { const ic = entry.cfg.field === 'custom_combo'; $sc.find('.cr-ctrl-combo').toggleClass('cr-hidden', !ic); if (ic) $sc.find('.cr-ctrl-combo').html(`<span class="cr-combo-tray-label">Fields:</span>${buildComboPillsHtml(entry.cfg.customCombo)}`); }
        if (el.tagName === 'SELECT') autoSizeSelect(el);
        if (uiState.viewMode === 'gallery') {
            const $c = getVisualCardEl(kind, key); if ($c.length) updateCardChips($c, kind, key, entry);
            if ($('#cr_card_popover').hasClass('cr-open') && uiState.popoverItem?.key === key) { syncPopoverUi($('#cr_card_popover'), kind, key, entry); clampPopoverInBounds($('#cr_card_popover')); }
        } else { const $r = $(el).closest('.cr-card-row'); if ($r.length) syncListRowUi($r, kind, key, entry); }
    };
    const handleCombo = (btn, kind, key) => {
        if (!key || kind !== 'char') return; const fk = String($(btn).attr('data-combo-field'));
        const entry = writeDisplayItem(kind, key, c => { const set = new Set(Array.isArray(c.customCombo) ? c.customCombo : (getSettings().defaultPlacement?.customCombo || DEFAULT_COMBO)); if (set.has(fk)) set.delete(fk); else set.add(fk); c.customCombo = normalizeComboArray([...set]); });
        const as = new Set(normalizeComboArray(entry.cfg.customCombo));
        $(btn).closest('.cr-ctrl-combo').find('[data-combo-field]').each(function () { $(this).toggleClass('cr-active', as.has(String($(this).attr('data-combo-field')))); });
        if (uiState.viewMode === 'gallery') { const $c = getVisualCardEl(kind, key); if ($c.length) updateCardChips($c, kind, key, entry); if ($('#cr_card_popover').hasClass('cr-open') && uiState.popoverItem?.key === key) syncPopoverUi($('#cr_card_popover'), kind, key, entry); }
        else { const $r = $(btn).closest('.cr-card-row'); if ($r.length) syncListRowUi($r, kind, key, entry); }
    };

    $('#cr_body').on('change input', '.cr-card-row [data-prop]', function () { const $r = $(this).closest('.cr-card-row'); handleCtrl(this, String($r.attr('data-kind')), String($r.attr('data-key'))); });
    $('#cr_body').on('click', '.cr-card-row [data-combo-field]', function () { const $r = $(this).closest('.cr-card-row'); handleCombo(this, String($r.attr('data-kind')), String($r.attr('data-key'))); });
    $('#cr_card_popover').on('click', '#cr_popover_close', closeCardPopover);
    $('#cr_card_popover').on('click', '#cr_pop_reset_ovr', function () {
        if (!uiState.popoverItem) return; const { kind, key } = uiState.popoverItem, e = resetItemOverride(kind, key), $p = $('#cr_card_popover');
        syncPopoverUi($p, kind, key, e); $p.find('.cr-controls').replaceWith(buildControlsHtml(e.cfg, kind)); autoSizeAllSelects($p); clampPopoverInBounds($p);
        const $c = getVisualCardEl(kind, key); if ($c.length) { $c.toggleClass('is-enabled', e.cfg.enabled).toggleClass('is-disabled', !e.cfg.enabled); updateCardChips($c, kind, key, e); } refreshCounter();
    });
    $('#cr_card_popover').on('click', '[data-pop-action]', function () {
        if (!uiState.popoverItem) return; const { kind, key } = uiState.popoverItem, e = writeDisplayItem(kind, key, c => { c.enabled = ($(this).attr('data-pop-action') === 'enable'); });
        syncPopoverUi($('#cr_card_popover'), kind, key, e); const $c = getVisualCardEl(kind, key);
        if ($c.length) { $c.toggleClass('is-enabled', e.cfg.enabled).toggleClass('is-disabled', !e.cfg.enabled); updateCardChips($c, kind, key, e); } refreshCounter();
    });
    $('#cr_card_popover').on('change input', '[data-prop]', function () { if (uiState.popoverItem) handleCtrl(this, uiState.popoverItem.kind, uiState.popoverItem.key); });
    $('#cr_card_popover').on('click', '[data-combo-field]', function () { if (uiState.popoverItem) handleCombo(this, uiState.popoverItem.kind, uiState.popoverItem.key); });

    $('#cr_card_popover').on('click', '#cr_pop_lore_img_btn', () => $('#cr_pop_lore_file').trigger('click'));
    $('#cr_card_popover').on('change', '#cr_pop_lore_file', async function () {
        const f = this.files?.[0]; if (!f || uiState.popoverItem?.kind !== 'lore') return;
        const wk = uiState.popoverItem.key, s = getSettings();
        try {
            const old = s.loreImages[wk], compressed = await compressImageFile(f, 480);
            s.loreImages[wk] = await uploadImageToSTFiles(compressed, 'lore');
            if (old && old !== s.loreImages[wk]) deleteUploadedFileIfOwned(old);
            SillyTavern.getContext().saveSettingsDebounced(); renderRecallerPanel();
        } catch (err) { toastr?.error?.(err.message, 'Character Recaller'); }
    });
    $('#cr_card_popover').on('click', '#cr_pop_lore_img_del', () => {
        if (uiState.popoverItem?.kind !== 'lore') return; const wk = uiState.popoverItem.key, s = getSettings();
        deleteUploadedFileIfOwned(s.loreImages[wk]); delete s.loreImages[wk]; SillyTavern.getContext().saveSettingsDebounced(); renderRecallerPanel();
    });

    $(document).on('pointerdown', e => {
        const $t = $(e.target);
        if ($('#cr_inline_dialog').hasClass('cr-open')) { if (!$t.closest('#cr_inline_dialog').length) closeInlineDialog(); return; }
        if ($('#cr_lore_picker_modal').hasClass('cr-open')) { if (!$t.closest('#cr_lore_picker_modal, #cr_add_lore_tab').length) closeLorePickerModal(); return; }
        if ($('#cr_preset_editor_modal').hasClass('cr-open')) { if (!$t.closest('#cr_preset_editor_modal').length) closePresetEditorModal(); return; }
        if ($('#cr_macros_modal').hasClass('cr-open')) { if (!$t.closest('#cr_macros_modal, #cr_macros_btn').length) closeMacrosModal(); return; }
        if ($('#cr_active_list_popover').hasClass('cr-open')) { if (!$t.closest('#cr_active_list_popover, #cr_floating_launcher').length) closeActiveListPopover(); return; }
        if (uiState.popoverItem) {
            const $c = $t.closest('.cr-gallery-card');
            const same = $c.length && $c.attr('data-kind') === uiState.popoverItem.kind && $c.attr('data-key') === uiState.popoverItem.key;
            if (!$t.closest('#cr_card_popover, .cr-gallery-gear').length && !same) closeCardPopover(); return;
        }
        if ($('#cr_floating_panel').hasClass('cr-open') && getSettings().closeOnOutsideClick && !$t.closest('#cr_floating_panel, #cr_floating_launcher, #cm_open_recaller, #cr_wand_btn').length) closeRecallerPanel();
    });
    $(document).on('keydown', e => {
        if (e.key !== 'Escape') return;
        if ($('#cr_inline_dialog').hasClass('cr-open')) closeInlineDialog();
        else if ($('#cr_lore_picker_modal').hasClass('cr-open')) closeLorePickerModal();
        else if ($('#cr_preset_editor_modal').hasClass('cr-open')) closePresetEditorModal();
        else if ($('#cr_macros_modal').hasClass('cr-open')) closeMacrosModal();
        else if ($('#cr_active_list_popover').hasClass('cr-open')) closeActiveListPopover();
        else if (uiState.popoverItem) closeCardPopover();
        else if ($('#cr_floating_panel').hasClass('cr-open')) closeRecallerPanel();
    });
}

function registerSlashCommands() {
    if (slashRegistered) return;
    const ctx = globalThis.SillyTavern?.getContext?.(); if (!ctx) return;
    const h = (_a, v) => { const a = String(v ?? '').trim().toLowerCase(); if (a === 'open' || a === 'show') openRecallerPanel(); else if (a === 'close' || a === 'hide') closeRecallerPanel(); else toggleRecallerPanel(); return ''; };
    try {
        if (ctx.SlashCommandParser?.addCommandObject && ctx.SlashCommand?.fromProps) { ctx.SlashCommandParser.addCommandObject(ctx.SlashCommand.fromProps({ name: 'recaller', callback: h, helpString: 'Opens, closes, or toggles Character Recaller.' })); slashRegistered = true; }
        else if (typeof ctx.registerSlashCommand === 'function') { ctx.registerSlashCommand('recaller', h, [], 'Opens, closes, or toggles Character Recaller.'); slashRegistered = true; }
    } catch {}
}

function addWandMenuButton() {
    if (!$('#extensionsMenu').length || $('#cr_wand_btn').length) return;
    const $item = $(`<div id="cr_wand_btn" class="list-group-item flex-container flexGap5" title="Open Character Recaller"><div class="fa-solid fa-users extensionsMenuExtensionButton"></div><span>Character Recaller</span></div>`);
    $item.on('click', () => { $('#extensionsMenu').hide(); toggleRecallerPanel(); });
    $('#extensionsMenu').append($item);
}

jQuery(() => {
    registerCardMacros(); registerWorldInfoHook(); registerSlashCommands();
    const ctx = SillyTavern.getContext();
    if (ctx.eventSource && ctx.event_types?.APP_READY) {
        ctx.eventSource.once(ctx.event_types.APP_READY, async () => {
            registerCardMacros(); registerWorldInfoHook(); installActivatedEntriesGuard(); registerSlashCommands(); addWandMenuButton();
            const pinned = getSettings().pinnedLorebooks;
            if (pinned.length) await ensureLorebooksCached(pinned);
            cleanupOrphanData();
            updateLauncherBadge();
        });
    }
    if (ctx.eventSource && ctx.event_types?.CHAT_CHANGED) {
        ctx.eventSource.on(ctx.event_types.CHAT_CHANGED, () => { uiState.page = 1; updateLauncherBadge(); if ($('#cr_floating_panel').hasClass('cr-open')) renderRecallerPanel(); });
    }
    const s = getSettings(), { saveSettingsDebounced } = ctx;
    ($('#extensions_settings2').length ? $('#extensions_settings2') : $('#extensions_settings')).append(`
        <div id="character_recaller_settings" class="character-recaller-settings"><div class="inline-drawer"><div class="inline-drawer-toggle inline-drawer-header"><b>Character Recaller</b><div class="inline-drawer-icon fa-solid fa-circle-chevron-down down"></div></div><div class="inline-drawer-content">
            <button type="button" id="cm_open_recaller" class="menu_button marginBot5" style="width:100%;"><i class="fa-solid fa-users"></i>&nbsp; Open Character Recaller</button>
            <label class="checkbox_label marginBot5" for="cm_enabled"><input id="cm_enabled" type="checkbox" /><span>Enable Character Recaller</span></label>
            <label class="checkbox_label marginBot5" for="cm_show_fab"><input id="cm_show_fab" type="checkbox" /><span>Show floating quick-open button</span></label>
            <div class="flex-container flexFlowColumn marginTop5"><label for="cm_missing_mode">When character or field is missing</label><select id="cm_missing_mode" class="text_pole"><option value="empty">Output nothing (silent)</option><option value="placeholder">Show [Missing card: Name]</option></select></div>
            <small class="marginTop5" style="display:block;opacity:0.78;line-height:1.4;">All other options are inside <b>⚙ Settings</b> in Character Recaller. Command: <code>/recaller</code></small>
        </div></div></div>
    `);
    $('#cm_open_recaller').on('click', openRecallerPanel);
    $('#cm_enabled').prop('checked', Boolean(s.enabled)).on('change', function () { s.enabled = $(this).prop('checked'); applyFloatingButtonVisibility(); saveSettingsDebounced(); if ($('#cr_floating_panel').hasClass('cr-open')) renderRecallerPanel(); });
    $('#cm_show_fab').prop('checked', Boolean(s.showFloatingButton)).on('change', function () { s.showFloatingButton = $(this).prop('checked'); applyFloatingButtonVisibility(); saveSettingsDebounced(); });
    $('#cm_missing_mode').val(s.missingMode).on('change', function () { s.missingMode = String($(this).val()); saveSettingsDebounced(); });
    setupFloatingLauncher(); addWandMenuButton();
});
