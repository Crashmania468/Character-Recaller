const MODULE_NAME = 'character_recaller';
const LEGACY_MODULE_NAME = 'card_macros';
const MAX_CUSTOM_COMBOS = 10;

const DEFAULT_THEME = {
    srcChat: '#4caf7d', srcScenario: '#4d9eff', srcPreset: '#b06cff', srcOverride: '#f5b041',
    bg: 'rgba(10, 10, 14, 0.94)', text: '#e2e2e6', muted: 'rgb(176, 176, 176)',
    accent: 'rgb(24, 71, 255)', accentDim: 'rgba(0, 51, 255, 0.4)', accentBg: 'rgba(98, 160, 234, 0.08)',
    headerBg: 'rgba(255, 255, 255, 0.04)', inputBg: 'rgba(0, 0, 0, 0.30)', danger: '#ff5c5c',
    border: '2px solid rgba(255, 255, 255, 0.09)', radius: '10px', blur: 'blur(14px)', font: 'system-ui, sans-serif',
};

const DEFAULT_COMBO = ['description', 'personality'];

const DEFAULT_PLACEMENT = {
    strategy: 'constant', position: 'before_char', depth: 4, order: 100, trigger: 100,
    field: 'description', customCombo: [...DEFAULT_COMBO],
};

const COMBO_FIELDS = [
    { key: 'name', short: 'Name', heading: 'Name' },
    { key: 'description', short: 'Desc', heading: 'Description' },
    { key: 'personality', short: 'Pers', heading: 'Personality' },
    { key: 'scenario', short: 'Scen', heading: 'Scenario' },
    { key: 'mes_example', short: 'Examples', heading: 'Dialogue Examples' },
    { key: 'first_mes', short: 'First Mes', heading: 'First Message' },
    { key: 'system_prompt', short: 'Sys Prompt', heading: 'System Prompt' },
    { key: 'post_history_instructions', short: 'Post-Hist', heading: 'Post-History Instructions' },
    { key: 'creator_notes', short: 'Notes', heading: "Creator's Notes" },
    { key: 'tags', short: 'Tags', heading: 'Tags' },
];

const SOURCE_COLOR_FIELDS = [
    { key: 'srcChat', label: 'This Chat Color' },
    { key: 'srcScenario', label: 'This Scenario Color' },
    { key: 'srcPreset', label: 'Preset Color (default)' },
    { key: 'srcOverride', label: 'Override Color' },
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
    defaultField: 'description', defaultMacroCombo: [...DEFAULT_COMBO],
    replaceCharMacro: true, replaceUserMacro: true,
    defaultViewMode: 'remember', lastViewMode: 'list', imageQuality: 'thumbnail',
    galleryCardSize: 126, animationsEnabled: true, pageSizeMode: '25', pageSizeCustom: 25,
    panelSize: 'default', dragMode: 'disabled', closeOnOutsideClick: false,
    defaultPlacement: { ...DEFAULT_PLACEMENT, customCombo: [...DEFAULT_COMBO] },
    customCombos: [], // [{ id, name, fields: [...] }] up to MAX_CUSTOM_COMBOS
    pinnedLorebooks: [], // ['Book Name', ...]
    loreImages: {}, // { [wiKey]: dataUrlOrUrl }
    chats: {}, scenarios: {}, chatLore: {}, scenarioLore: {},
    presets: [], chatPresets: {}, scenarioPresets: {},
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
    { value: 'at_depth_system', label: '@D ⚙️ System' },
    { value: 'at_depth_user', label: '@D 👤 User' },
    { value: 'at_depth_assistant', label: '@D 🤖 Assistant' },
];

const WI_NUM_TO_POS = { 0: 'before_char', 1: 'after_char', 2: 'before_an', 3: 'after_an', 5: 'before_em', 6: 'after_em' };
const POSITION_TO_WI = {
    before_char: { position: 0, role: 0 }, after_char: { position: 1, role: 0 },
    before_an: { position: 2, role: 0 }, after_an: { position: 3, role: 0 },
    at_depth_system: { position: 4, role: 0 }, at_depth_user: { position: 4, role: 1 }, at_depth_assistant: { position: 4, role: 2 },
    before_em: { position: 5, role: 0 }, after_em: { position: 6, role: 0 },
};

const BASE_FIELD_OPTIONS = [
    { value: 'default', label: 'Default' }, { value: 'description', label: 'Description' },
    { value: 'personality', label: 'Personality' }, { value: 'scenario', label: 'Scenario' },
    { value: 'all', label: 'Full Profile' }, { value: 'mes_example', label: 'Examples' },
];

const DEFAULT_VIEW_BUTTONS = [{ value: 'remember', label: 'Remember last' }, { value: 'list', label: 'List' }, { value: 'gallery', label: 'Gallery' }];
const PANEL_SIZE_BUTTONS = [{ value: 'default', label: 'Default' }, { value: 'expanded', label: 'Expanded' }];
const DRAG_MODE_BUTTONS = [{ value: 'enabled', label: 'Enabled' }, { value: 'desktop', label: 'Desktop only' }, { value: 'mobile', label: 'Mobile only' }, { value: 'disabled', label: 'Disabled' }];
const IMAGE_QUALITY_BUTTONS = [{ value: 'thumbnail', label: 'Thumbnails' }, { value: 'full', label: 'Full PNG' }];
const PAGE_SIZE_BUTTONS = [{ value: '25', label: '25' }, { value: '50', label: '50' }, { value: '100', label: '100' }, { value: '200', label: '200' }, { value: 'all', label: 'All' }, { value: 'custom', label: 'Custom' }];
const DEFAULT_MACRO_FIELD_BUTTONS = [{ value: 'description', label: 'Description' }, { value: 'personality', label: 'Personality' }, { value: 'scenario', label: 'Scenario' }, { value: 'all', label: 'Full Profile' }];

let macrosRegistered = false, slashRegistered = false, wiHookRegistered = false, inlineDialogCallback = null;
const activeStack = new Set();
const loreBookCache = new Map();
let lastActiveSTEntries = new Set();

const uiState = {
    tab: 'chat', // 'chat' | 'scenario' | 'presets' | 'lore:<bookName>'
    loreScope: 'chat', // 'chat' | 'scenario' (active inside lore tabs)
    viewMode: 'list', showTheme: false, search: '', filter: 'all',
    presetSearch: '', presetCharFilter: '', page: 1,
    editingPresetId: null, editorPresetId: null, editorDescMode: 'preview', editorImageDraft: '',
    popoverItem: null, // { kind: 'char'|'lore', key: avatarOrWiKey }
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
    for (const k of ['chats', 'scenarios', 'chatLore', 'scenarioLore', 'loreImages', 'chatPresets', 'scenarioPresets']) store[k] ??= {};
    for (const k of ['presets', 'customCombos', 'pinnedLorebooks']) if (!Array.isArray(store[k])) store[k] = [];
    if (!Array.isArray(store.defaultMacroCombo)) store.defaultMacroCombo = [...DEFAULT_COMBO];
    store.defaultPlacement ??= {};
    for (const [k, v] of Object.entries(DEFAULT_PLACEMENT)) {
        if (store.defaultPlacement[k] === undefined) store.defaultPlacement[k] = k === 'customCombo' ? [...DEFAULT_COMBO] : v;
    }
    if (!Array.isArray(store.defaultPlacement.customCombo)) store.defaultPlacement.customCombo = [...DEFAULT_COMBO];
    store.theme ??= {};
    if (store.theme.srcChat === undefined && store.theme.success !== undefined) store.theme.srcChat = store.theme.success;
    for (const [k, v] of Object.entries(DEFAULT_THEME)) if (store.theme[k] === undefined) store.theme[k] = v;
    return store;
}

function getPresetColor(preset) { return String(preset?.color ?? '').trim() || getSettings().theme.srcPreset || DEFAULT_THEME.srcPreset; }

function getUniqueName(rawName, existingList, fallback) {
    const base = String(rawName ?? '').trim() || fallback;
    const set = new Set(existingList.map(n => String(n ?? '').trim().toLowerCase()));
    if (!set.has(base.toLowerCase())) return base;
    let n = 2;
    while (set.has(`${base} (${n})`.toLowerCase())) n++;
    return `${base} (${n})`;
}

function isMobileDevice() {
    if (window.matchMedia?.('(max-width: 768px)').matches) return true;
    return Boolean(window.matchMedia?.('(pointer: coarse)').matches && window.innerWidth <= 1024);
}

function isDragEnabledNow() {
    const mode = getSettings().dragMode || 'disabled';
    if (mode === 'enabled') return true;
    if (mode === 'disabled') return false;
    return mode === 'desktop' ? !isMobileDevice() : isMobileDevice();
}

function getEffectivePageSize() {
    const settings = getSettings();
    const mode = String(settings.pageSizeMode || '25');
    if (mode === 'all') return Infinity;
    if (mode === 'custom') { const n = Number.parseInt(settings.pageSizeCustom, 10); return Number.isFinite(n) && n >= 1 ? n : 25; }
    const n = Number.parseInt(mode, 10);
    return Number.isFinite(n) && n >= 1 ? n : 25;
}

function pruneLegacyEntries() {
    const ctx = globalThis.SillyTavern?.getContext?.();
    if (!ctx) return;
    const settings = getSettings();
    let changed = false;
    const migrateDep = obj => {
        if (!obj || obj.field !== 'description_personality') return;
        obj.field = 'custom_combo';
        if (!Array.isArray(obj.customCombo) || !obj.customCombo.length) obj.customCombo = [...DEFAULT_COMBO];
        changed = true;
    };
    if (settings.defaultField === 'description_personality') { settings.defaultField = 'custom_combo'; settings.defaultMacroCombo = [...DEFAULT_COMBO]; changed = true; }
    migrateDep(settings.defaultPlacement);
    for (const mapName of ['scenarios', 'scenarioLore']) {
        for (const [key, map] of Object.entries(settings[mapName])) {
            if (!map || typeof map !== 'object') { delete settings[mapName][key]; changed = true; continue; }
            for (const [k, e] of Object.entries(map)) { if (!e || !e.enabled) { delete map[k]; changed = true; } else migrateDep(e); }
            if (!Object.keys(map).length) { delete settings[mapName][key]; changed = true; }
        }
    }
    for (const map of Object.values(settings.chats)) if (map && typeof map === 'object') for (const e of Object.values(map)) migrateDep(e);
    for (const p of settings.presets) {
        if (!p?.entries || typeof p.entries !== 'object') continue;
        for (const [av, e] of Object.entries(p.entries)) { if (!e || !e.enabled) { delete p.entries[av]; changed = true; } else migrateDep(e); }
    }
    if (changed) ctx.saveSettingsDebounced?.();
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
        for (const storeName of ['chats', 'chatLore', 'chatPresets']) {
            if (!settings[storeName][key] && settings[storeName][legacyKey]) {
                settings[storeName][key] = settings[storeName][legacyKey];
                delete settings[storeName][legacyKey];
                migrated = true;
            }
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
    text = text.replace(/`([^`\n]+)`/g, (_, code) => `\u0000${tokens.push(`<code>${code}</code>`) - 1}\u0000`);
    text = text.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
    text = text.replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>').replace(/__([^_\n]+)__/g, '<strong>$1</strong>')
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
    const shortHex = s.match(/^#([0-9a-f])([0-9a-f])([0-9a-f])$/i);
    if (shortHex) return `#${shortHex[1]}${shortHex[1]}${shortHex[2]}${shortHex[2]}${shortHex[3]}${shortHex[3]}`.toLowerCase();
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
    const settings = getSettings();
    let primary = fullUrl, fallback = '';
    if (settings.imageQuality !== 'full') {
        const thumbUrl = typeof ctx.getThumbnailUrl === 'function' ? ctx.getThumbnailUrl('avatar', avatar) : fullUrl;
        primary = thumbUrl;
        if (thumbUrl !== fullUrl) fallback = fullUrl;
    }
    const cls = extraClass ? ` class="${escapeHtml(extraClass)}"` : '';
    const fbAttr = fallback ? ` data-fallback="${escapeHtml(fallback)}"` : '';
    return `<img${cls} src="${escapeHtml(primary)}"${fbAttr} alt="${escapeHtml(altText)}" loading="lazy" draggable="false" onerror="if(this.dataset.fallback&&!this.dataset.triedFallback){this.dataset.triedFallback='1';this.src=this.dataset.fallback;}else{this.style.visibility='hidden';}" />`;
}

function buildCircleToggleHtml(id, settingKey, checked, labelHtml) {
    return `<button type="button" id="${escapeHtml(id)}" class="cr-check-row${checked ? ' is-checked' : ''}" role="checkbox" aria-checked="${checked ? 'true' : 'false'}" data-setting-toggle="${escapeHtml(settingKey)}"><span class="cr-circle-check"><i class="fa-solid fa-check"></i></span><span>${labelHtml}</span></button>`;
}

function applyTheme() {
    const settings = getSettings(), theme = settings.theme;
    const cardSize = Math.min(400, Math.max(60, Number.parseInt(settings.galleryCardSize, 10) || 126));
    const vars = {
        '--cr-src-chat': theme.srcChat, '--cr-src-scenario': theme.srcScenario, '--cr-src-preset': theme.srcPreset, '--cr-src-override': theme.srcOverride,
        '--cr-bg': theme.bg, '--cr-text': theme.text, '--cr-muted': theme.muted, '--cr-accent': theme.accent,
        '--cr-accent-dim': theme.accentDim, '--cr-accent-bg': theme.accentBg, '--cr-header-bg': theme.headerBg, '--cr-input-bg': theme.inputBg,
        '--cr-danger': theme.danger, '--cr-border': theme.border, '--cr-radius': theme.radius, '--cr-blur': theme.blur,
        '--cr-font': theme.font, '--cr-card-size': `${cardSize}px`,
    };
    for (const sel of ['#cr_floating_panel', '#cr_floating_launcher', '#cr_card_popover', '#cr_active_list_popover', '#cr_macros_modal', '#cr_inline_dialog', '#cr_preset_editor_modal', '#cr_lore_picker_modal']) {
        const el = document.querySelector(sel);
        if (!el) continue;
        for (const [p, v] of Object.entries(vars)) el.style.setProperty(p, String(v));
        el.classList.toggle('cr-no-anim', !settings.animationsEnabled);
    }
}

function applyPanelLayout({ recenter = false } = {}) {
    const $panel = $('#cr_floating_panel');
    if (!$panel.length) return;
    const settings = getSettings(), draggable = isDragEnabledNow();
    $panel.toggleClass('is-expanded', settings.panelSize === 'expanded');
    if (!draggable) { $panel.removeClass('is-draggable').css({ left: '', top: '', width: '', height: '' }); return; }
    const wasDraggable = $panel.hasClass('is-draggable');
    if (recenter || !wasDraggable || !$panel[0].style.left) {
        $panel.removeClass('is-draggable').css({ left: '', top: '', width: '', height: '' });
        if ($panel.hasClass('cr-open')) {
            const rect = $panel[0].getBoundingClientRect();
            const w = Math.min(rect.width, window.innerWidth - 16), h = Math.min(rect.height, window.innerHeight - 16);
            $panel.addClass('is-draggable').css({ left: `${Math.max(8, Math.round((window.innerWidth - w) / 2))}px`, top: `${Math.max(8, Math.round((window.innerHeight - h) / 2))}px`, width: `${Math.round(w)}px`, height: `${Math.round(h)}px` });
        } else $panel.addClass('is-draggable');
    } else clampPanelInBounds();
}

function clampPanelInBounds() {
    const $panel = $('#cr_floating_panel');
    if (!$panel.length || !$panel.hasClass('cr-open') || !isDragEnabledNow()) return;
    const rect = $panel[0].getBoundingClientRect();
    const width = Math.min(rect.width, Math.max(300, window.innerWidth - 12));
    const height = Math.min(rect.height, Math.max(280, window.innerHeight - 12));
    const left = Math.min(Math.max(6, window.innerWidth - width - 6), Math.max(6, rect.left));
    const top = Math.min(Math.max(6, window.innerHeight - height - 6), Math.max(6, rect.top));
    $panel.css({ left: `${Math.round(left)}px`, top: `${Math.round(top)}px`, width: `${Math.round(width)}px`, height: `${Math.round(height)}px` });
}

function clampPopoverInBounds($pop) {
    if (!$pop?.length || !$pop.hasClass('cr-open')) return;
    const rect = $pop[0].getBoundingClientRect();
    let left = rect.left, top = rect.top;
    if (left + rect.width > window.innerWidth - 10) left = Math.max(10, window.innerWidth - rect.width - 10);
    if (top + rect.height > window.innerHeight - 10) top = Math.max(10, window.innerHeight - rect.height - 10);
    if (left !== rect.left || top !== rect.top) $pop.css({ left: `${left}px`, top: `${top}px` });
}

function applyFloatingButtonPosition() {
    const settings = getSettings(), $btn = $('#cr_floating_launcher');
    if (!$btn.length) return;
    const btnW = $btn.outerWidth() || 42, btnH = $btn.outerHeight() || 42, pad = 6, pos = settings.floatingButtonPos;
    if (!pos) { $btn.css({ left: 'auto', top: 'auto', right: '16px', bottom: '260px' }); return; }
    let left = pos.anchorX === 'right' && typeof pos.right === 'number' ? window.innerWidth - pos.right - btnW : (typeof pos.left === 'number' ? pos.left : window.innerWidth - 16 - btnW);
    let top = pos.anchorY === 'bottom' && typeof pos.bottom === 'number' ? window.innerHeight - pos.bottom - btnH : (typeof pos.top === 'number' ? pos.top : window.innerHeight - 260 - btnH);
    $btn.css({ right: 'auto', bottom: 'auto', left: `${Math.min(Math.max(pad, window.innerWidth - btnW - pad), Math.max(pad, left))}px`, top: `${Math.min(Math.max(pad, window.innerHeight - btnH - pad), Math.max(pad, top))}px` });
}

// ---------- Lorebook Data Helpers + Active-in-ST Failsafe ----------

function makeLoreKey(bookName, uid) { return `wi::${bookName}::${String(uid)}`; }

function parseLoreKey(wiKey) {
    if (!String(wiKey).startsWith('wi::')) return null;
    const rest = String(wiKey).slice(4);
    const idx = rest.lastIndexOf('::');
    if (idx === -1) return null;
    return { bookName: rest.slice(0, idx), uid: rest.slice(idx + 2) };
}

function getAvailableLorebooks() {
    const ctx = globalThis.SillyTavern?.getContext?.();
    if (typeof ctx?.getWorldInfoNames === 'function') {
        return ctx.getWorldInfoNames().filter(Boolean).sort((a, b) => a.localeCompare(b));
    }
    const opts = $('#world_editor_select option, #world_info option')
        .map((_, o) => $(o).text().trim())
        .get()
        .filter(n => n && !n.startsWith('--'));
    return [...new Set(opts)].sort((a, b) => a.localeCompare(b));
}

async function fetchLorebook(bookName, force = false) {
    if (!bookName) return null;
    if (!force && loreBookCache.has(bookName)) return loreBookCache.get(bookName);
    const ctx = globalThis.SillyTavern?.getContext?.();
    if (typeof ctx?.loadWorldInfo !== 'function') return null;
    try {
        const data = await ctx.loadWorldInfo(bookName);
        if (data && typeof data === 'object') {
            loreBookCache.set(bookName, data);
            return data;
        }
    } catch (err) {
        console.warn(`[Character Recaller] Failed to load lorebook "${bookName}":`, err);
    }
    return null;
}

async function ensureLorebooksCached(names) {
    const unique = [...new Set((names || []).filter(Boolean))];
    await Promise.all(unique.filter(n => !loreBookCache.has(n)).map(n => fetchLorebook(n)));
}

function loreRawToConfig(rawEntry, enabled = false) {
    const posNum = Number(rawEntry?.position ?? 0);
    let position = WI_NUM_TO_POS[posNum] || 'before_char';
    if (posNum === 4) {
        const roleNum = Number(rawEntry?.role ?? 0);
        position = roleNum === 1 ? 'at_depth_user' : (roleNum === 2 ? 'at_depth_assistant' : 'at_depth_system');
    }
    const keys = Array.isArray(rawEntry?.key) ? rawEntry.key.join(', ') : String(rawEntry?.key ?? '');
    const prob = Number.parseInt(rawEntry?.probability, 10);
    const ord = Number.parseInt(rawEntry?.order, 10);
    const dep = Number.parseInt(rawEntry?.depth, 10);
    return {
        enabled: Boolean(enabled),
        strategy: rawEntry?.constant ? 'constant' : 'keyword',
        keywords: keys,
        position,
        depth: Number.isFinite(dep) ? Math.max(0, dep) : 4,
        order: Number.isFinite(ord) ? Math.max(0, ord) : 100,
        trigger: Number.isFinite(prob) ? Math.min(100, Math.max(0, prob)) : 100,
    };
}

function getLoreEntryTitle(rawEntry) {
    const c = String(rawEntry?.comment ?? '').trim();
    if (c) return c;
    if (Array.isArray(rawEntry?.key) && rawEntry.key.length) return rawEntry.key.join(', ');
    return `Entry #${rawEntry?.uid ?? '?'}`;
}

// Checks whether a lorebook entry is ALREADY turned on AND its book is active in ST for this chat or scenario
function getActiveLorebooksInST(scope = 'chat') {
    const ctx = globalThis.SillyTavern?.getContext?.();
    const active = new Set();
    if (!ctx) return active;

    // 1. Global active lorebooks
    $('#world_info option:selected').each((_, o) => {
        const txt = $(o).text().trim();
        if (txt) active.add(txt);
    });
    const globalSel = ctx.extensionSettings?.world_info?.globalSelect || ctx.worldInfo?.globalSelect;
    if (Array.isArray(globalSel)) for (const b of globalSel) if (b) active.add(b);

    // 2. Scenario / Character primary & extra lorebooks
    const char = ctx.characterId != null ? ctx.characters?.[ctx.characterId] : null;
    const primaryWorld = char?.data?.extensions?.world;
    if (primaryWorld) active.add(primaryWorld);
    const extraWorlds = char?.data?.extensions?.extra_worlds;
    if (Array.isArray(extraWorlds)) for (const b of extraWorlds) if (b) active.add(b);

    // 3. Chat-bound & Persona lorebooks (when checking for chat)
    if (scope === 'chat') {
        if (ctx.chatMetadata?.world_info) active.add(ctx.chatMetadata.world_info);
        if (ctx.powerUserSettings?.persona_description_lorebook) active.add(ctx.powerUserSettings.persona_description_lorebook);
    }

    return active;
}

function isLoreEntryActiveInST(bookName, uid, rawEntry, scope = 'chat') {
    if (!rawEntry || rawEntry.disable === true) return false;
    const wiKey = makeLoreKey(bookName, uid);
    if (lastActiveSTEntries.has(wiKey)) return true;
    return getActiveLorebooksInST(scope).has(bookName);
}

function showAlreadyActiveInSTWarning(title) {
    const msg = `"${title}" is already turned on and active in SillyTavern's Lorebooks for this chat/scenario. Disable it in ST's Lorebook Manager first to manage it here.`;
    if (globalThis.toastr?.warning) {
        toastr.warning(msg, 'Character Recaller', { timeOut: 3000, extendedTimeOut: 1000 });
    } else {
        openInlineDialog({ title: 'Already Active in ST', message: msg, confirmLabel: 'OK', onConfirm: () => {} });
    }
}

// ---------- Effective Resolution (Characters + Lorebook Entries) ----------

function defaultEntryConfig() {
    const dp = getSettings().defaultPlacement || DEFAULT_PLACEMENT;
    return {
        enabled: false, strategy: dp.strategy || 'constant', keywords: '',
        position: dp.position || 'before_char', depth: Number.isFinite(Number(dp.depth)) ? Number(dp.depth) : 4,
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
            enabled: Boolean(c.enabled), strategy: strat,
            keywords: strat === 'keyword' ? String(c.keywords ?? '').trim() : '',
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
    const settings = getSettings();
    const ids = scope === 'chat' ? (key ? (settings.chatPresets?.[key] || []) : []) : (key ? (settings.scenarioPresets?.[key] || []) : []);
    return Array.isArray(ids) && ids.length ? ids.map(id => settings.presets.find(p => p.id === id)).filter(Boolean) : [];
}

function collectBaseSources(avatar) {
    const settings = getSettings(), chatKey = getCurrentChatKey(), scenarioAvatar = getCurrentScenarioAvatar(), sources = [];
    const scenRaw = scenarioAvatar ? settings.scenarios?.[scenarioAvatar]?.[avatar] : null;
    if (scenRaw && scenRaw.enabled) {
        sources.push({ type: 'scenario', label: 'Scenario', color: settings.theme.srcScenario || DEFAULT_THEME.srcScenario, presetId: null, presetName: null, cfg: { ...defaultEntryConfig(), ...scenRaw } });
    }
    const seen = new Set();
    for (const preset of getLinkedPresets('chat', chatKey)) {
        seen.add(preset.id);
        const raw = preset.entries?.[avatar];
        if (raw && raw.enabled) sources.push({ type: 'preset', label: `Preset: ${preset.name}`, color: getPresetColor(preset), presetId: preset.id, presetName: preset.name, cfg: { ...defaultEntryConfig(), ...raw } });
    }
    for (const preset of getLinkedPresets('scenario', scenarioAvatar)) {
        if (seen.has(preset.id)) continue;
        const raw = preset.entries?.[avatar];
        if (raw && raw.enabled) sources.push({ type: 'preset', label: `Preset: ${preset.name}`, color: getPresetColor(preset), presetId: preset.id, presetName: preset.name, cfg: { ...defaultEntryConfig(), ...raw } });
    }
    return sources;
}

function resolveEffectiveChatEntry(avatar) {
    const settings = getSettings(), chatKey = getCurrentChatKey();
    const chatRaw = chatKey ? (settings.chats?.[chatKey]?.[avatar] || null) : null;
    const baseSources = collectBaseSources(avatar), topBase = baseSources[0] || null, hasBase = Boolean(topBase);

    if (chatRaw) {
        const cfg = { ...defaultEntryConfig(), ...chatRaw };
        if (hasBase && !configsEqual(cfg, topBase.cfg)) return { cfg, source: 'override', sourceColor: settings.theme.srcOverride || DEFAULT_THEME.srcOverride, presetName: topBase.presetName, baseSources, hasChatOverride: true, hasBase: true };
        if (hasBase && configsEqual(cfg, topBase.cfg)) return { cfg: { ...topBase.cfg }, source: topBase.type, sourceColor: topBase.color, presetName: topBase.presetName, baseSources, hasChatOverride: false, hasBase: true };
        if (cfg.enabled) return { cfg, source: 'chat', sourceColor: settings.theme.srcChat || DEFAULT_THEME.srcChat, presetName: null, baseSources: [], hasChatOverride: true, hasBase: false };
        return { cfg: defaultEntryConfig(), source: 'none', sourceColor: null, presetName: null, baseSources: [], hasChatOverride: false, hasBase: false };
    }
    if (topBase) return { cfg: { ...topBase.cfg }, source: topBase.type, sourceColor: topBase.color, presetName: topBase.presetName, baseSources, hasChatOverride: false, hasBase: true };
    return { cfg: defaultEntryConfig(), source: 'none', sourceColor: null, presetName: null, baseSources: [], hasChatOverride: false, hasBase: false };
}

function resolveEffectiveLoreEntry(wiKey, rawEntry) {
    const settings = getSettings(), chatKey = getCurrentChatKey(), scenarioAvatar = getCurrentScenarioAvatar();
    const chatRaw = chatKey ? (settings.chatLore?.[chatKey]?.[wiKey] || null) : null;
    const scenRaw = scenarioAvatar ? (settings.scenarioLore?.[scenarioAvatar]?.[wiKey] || null) : null;
    const baseCfg = loreRawToConfig(rawEntry, false);
    const scenActive = Boolean(scenRaw && scenRaw.enabled);
    const baseSources = scenActive ? [{ type: 'scenario', label: 'Scenario', color: settings.theme.srcScenario || DEFAULT_THEME.srcScenario, cfg: { ...baseCfg, ...scenRaw } }] : [];

    if (chatRaw) {
        const cfg = { ...baseCfg, ...chatRaw };
        if (scenActive && !configsEqual(cfg, baseSources[0].cfg, true)) {
            return { cfg, source: 'override', sourceColor: settings.theme.srcOverride || DEFAULT_THEME.srcOverride, presetName: null, baseSources, hasChatOverride: true, hasBase: true };
        }
        if (scenActive && configsEqual(cfg, baseSources[0].cfg, true)) {
            return { cfg: { ...baseSources[0].cfg }, source: 'scenario', sourceColor: settings.theme.srcScenario || DEFAULT_THEME.srcScenario, presetName: null, baseSources, hasChatOverride: false, hasBase: true };
        }
        if (cfg.enabled) {
            return { cfg, source: 'chat', sourceColor: settings.theme.srcChat || DEFAULT_THEME.srcChat, presetName: null, baseSources: [], hasChatOverride: true, hasBase: false };
        }
        return { cfg: baseCfg, source: 'none', sourceColor: null, presetName: null, baseSources: [], hasChatOverride: false, hasBase: false };
    }
    if (scenActive) return { cfg: { ...baseSources[0].cfg }, source: 'scenario', sourceColor: settings.theme.srcScenario || DEFAULT_THEME.srcScenario, presetName: null, baseSources, hasChatOverride: false, hasBase: true };
    return { cfg: baseCfg, source: 'none', sourceColor: null, presetName: null, baseSources: [], hasChatOverride: false, hasBase: false };
}

function getEffectiveActiveCast() {
    const ctx = globalThis.SillyTavern?.getContext?.(), settings = getSettings();
    if (!ctx || !settings.enabled) return [];
    const chatKey = getCurrentChatKey(), scenarioAvatar = getCurrentScenarioAvatar();
    const chatMap = chatKey ? (settings.chats?.[chatKey] || {}) : {};
    const scenarioMap = scenarioAvatar ? (settings.scenarios?.[scenarioAvatar] || {}) : {};
    const allPresets = [...getLinkedPresets('chat', chatKey), ...getLinkedPresets('scenario', scenarioAvatar)];
    const avatars = new Set([...Object.keys(scenarioMap), ...Object.keys(chatMap)]);
    for (const p of allPresets) for (const av of Object.keys(p.entries || {})) avatars.add(av);

    const characters = Array.isArray(ctx.characters) ? ctx.characters : [];
    const active = [];
    for (const avatar of avatars) {
        const entry = resolveEffectiveChatEntry(avatar);
        if (!entry.cfg.enabled) continue;
        const c = characters.find(x => x?.avatar === avatar);
        if (!c) continue;
        active.push({ kind: 'char', key: avatar, avatar, name: readRawField(c, 'name') || avatar, char: c, ...entry });
    }

    // Include active managed Lorebook entries
    const chatLoreMap = chatKey ? (settings.chatLore?.[chatKey] || {}) : {};
    const scenLoreMap = scenarioAvatar ? (settings.scenarioLore?.[scenarioAvatar] || {}) : {};
    const wiKeys = new Set([...Object.keys(scenLoreMap), ...Object.keys(chatLoreMap)]);
    for (const wiKey of wiKeys) {
        const parsed = parseLoreKey(wiKey);
        if (!parsed || !settings.pinnedLorebooks.includes(parsed.bookName)) continue;
        const bookData = loreBookCache.get(parsed.bookName);
        const rawEntry = bookData?.entries?.[parsed.uid];
        if (!rawEntry) continue;
        const entry = resolveEffectiveLoreEntry(wiKey, rawEntry);
        if (!entry.cfg.enabled) continue;
        active.push({ kind: 'lore', key: wiKey, bookName: parsed.bookName, uid: parsed.uid, rawEntry, name: getLoreEntryTitle(rawEntry), ...entry });
    }

    return active.sort((a, b) => a.name.localeCompare(b.name));
}

function getActiveSessionGroups() {
    const active = getEffectiveActiveCast(), groups = [];
    const chatItems = active.filter(i => i.source === 'chat' || i.source === 'override');
    const scenarioItems = active.filter(i => i.source === 'scenario');
    const presetItems = active.filter(i => i.source === 'preset');

    if (chatItems.length) groups.push({ title: 'This Chat', cls: 'is-chat', color: '', items: chatItems });
    if (scenarioItems.length) groups.push({ title: 'This Scenario', cls: 'is-scenario', color: '', items: scenarioItems });
    if (presetItems.length) {
        const byPreset = new Map();
        for (const item of presetItems) {
            const pName = item.presetName || 'Preset';
            if (!byPreset.has(pName)) byPreset.set(pName, { color: item.sourceColor, items: [] });
            byPreset.get(pName).items.push(item);
        }
        for (const [pName, d] of byPreset.entries()) groups.push({ title: `Preset: ${pName}`, cls: 'is-preset', color: d.color || '', items: d.items });
    }
    return groups;
}

function updateLauncherBadge() {
    const $badge = $('#cr_launcher_badge');
    if (!$badge.length) return;
    const count = getEffectiveActiveCast().length;
    $badge.text(String(count)).toggleClass('cr-hidden', count === 0);
}

function applyFloatingButtonVisibility() {
    const settings = getSettings(), $btn = $('#cr_floating_launcher');
    if (!$btn.length) return;
    $btn.toggleClass('cr-hidden', !settings.enabled || !settings.showFloatingButton);
    applyFloatingButtonPosition();
    updateLauncherBadge();
}

function togglePresetLink(scope, key, presetId) {
    if (!key || !presetId) return;
    const settings = getSettings(), store = scope === 'chat' ? settings.chatPresets : settings.scenarioPresets;
    store[key] ??= [];
    const idx = store[key].indexOf(presetId);
    if (idx === -1) store[key].push(presetId); else store[key].splice(idx, 1);
    if (!store[key].length) delete store[key];
    SillyTavern.getContext().saveSettingsDebounced();
    updateLauncherBadge();
}

function isPresetLinked(scope, key, presetId) {
    if (!key || !presetId) return false;
    const store = scope === 'chat' ? getSettings().chatPresets : getSettings().scenarioPresets;
    return Array.isArray(store?.[key]) && store[key].includes(presetId);
}

function purgePresetLinks(presetId) {
    const settings = getSettings();
    for (const store of [settings.chatPresets, settings.scenarioPresets]) {
        for (const key of Object.keys(store || {})) {
            store[key] = (store[key] || []).filter(id => id !== presetId);
            if (!store[key].length) delete store[key];
        }
    }
}

function autoSizeSelect(selectEl) {
    if (!selectEl || selectEl.tagName !== 'SELECT') return;
    const opt = selectEl.options[selectEl.selectedIndex];
    if (!opt) return;
    const style = window.getComputedStyle(selectEl);
    measureCtx.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    const textWidth = measureCtx.measureText(opt.text).width;
    selectEl.style.width = `${Math.ceil(textWidth + (parseFloat(style.paddingLeft) || 7) + (parseFloat(style.paddingRight) || 20) + (parseFloat(style.borderLeftWidth) || 0) + (parseFloat(style.borderRightWidth) || 0) + 8)}px`;
}

function autoSizeAllSelects(root) { $(root).find('select.cr-autosize').each(function () { autoSizeSelect(this); }); }
function getSourceClass(source) { return source === 'chat' ? 'src-chat' : source === 'scenario' ? 'src-scenario' : source === 'preset' ? 'src-preset' : source === 'override' ? 'src-override' : 'src-none'; }
function getItemColorStyle(entry) { return entry?.source === 'preset' && entry.sourceColor ? `--cr-item-color:${entry.sourceColor};` : ''; }

function getSortRank(entry, isChatContext) {
    if (isChatContext) {
        if (entry.source === 'chat' && entry.cfg.enabled) return 0;
        if (entry.source === 'scenario' && entry.cfg.enabled) return 1;
        if (entry.source === 'preset' && entry.cfg.enabled) return 2;
        if (entry.source === 'override' && entry.cfg.enabled) return 3;
        if (entry.source === 'override' && !entry.cfg.enabled) return 4;
        return 5;
    }
    return entry.cfg.enabled ? 0 : 5;
}

// ---------- Read-Only Character Card Access & Saved Custom Combos ----------

function readRawField(char, key) {
    if (!char) return '';
    const data = char.data || {};
    switch (key) {
        case 'name': return String(data.name ?? char.name ?? '');
        case 'description': return String(data.description ?? char.description ?? '');
        case 'personality': return String(data.personality ?? char.personality ?? '');
        case 'scenario': return String(data.scenario ?? char.scenario ?? '');
        case 'first_mes': return String(data.first_mes ?? char.first_mes ?? '');
        case 'mes_example': return String(data.mes_example ?? char.mes_example ?? '');
        case 'creator_notes': return String(data.creator_notes ?? char.creatorcomment ?? '');
        case 'system_prompt': return String(data.system_prompt ?? '');
        case 'post_history_instructions': return String(data.post_history_instructions ?? '');
        case 'tags': { const t = data.tags ?? char.tags; return Array.isArray(t) ? t.join(', ') : String(t ?? ''); }
        default: return '';
    }
}

function findCharacter(characters, rawQuery) {
    const query = String(rawQuery ?? '').trim();
    if (!query || !Array.isArray(characters)) return null;
    const lower = query.toLowerCase(), stripPng = s => String(s ?? '').replace(/\.png$/i, '').toLowerCase();
    return characters.find(c => readRawField(c, 'name') === query) || characters.find(c => readRawField(c, 'name').toLowerCase() === lower) ||
        characters.find(c => String(c?.avatar ?? '').toLowerCase() === lower) || characters.find(c => stripPng(c?.avatar) === stripPng(query)) || null;
}

function formatComboFields(char, rawFieldKeys) {
    const keys = normalizeComboArray(rawFieldKeys);
    if (!keys.length) return '';
    if (keys.length === 1) return readRawField(char, keys[0]);
    const parts = [];
    for (const k of keys) {
        const meta = COMBO_FIELDS.find(f => f.key === k), val = readRawField(char, k).trim();
        if (!val || !meta) continue;
        parts.push((k === 'name' || k === 'tags') ? `${meta.heading}: ${val}` : `${meta.heading}:\n${val}`);
    }
    return parts.join('\n\n');
}

function resolveCardContent(char, rawField, ctx, settings, customCombo = null) {
    const rawStr = String(rawField ?? settings.defaultField).trim();
    const lower = rawStr.toLowerCase();
    const charName = readRawField(char, 'name') || String(char.avatar ?? '');

    const applyNameReplacements = (txt) => {
        let out = txt;
        if (settings.replaceCharMacro && charName) out = out.replace(/\{\{char\}\}/gi, charName);
        if (settings.replaceUserMacro) out = out.replace(/\{\{user\}\}/gi, String(ctx.name1 ?? 'User'));
        return out;
    };

    // 1. Saved named combo by "combo:<id>" or by combo display name
    let savedCombo = null;
    if (lower.startsWith('combo:')) savedCombo = settings.customCombos.find(c => c.id === rawStr.slice(6));
    else savedCombo = settings.customCombos.find(c => String(c.name ?? '').trim().toLowerCase() === lower);
    if (savedCombo) {
        const guardKey = `${String(char.avatar || charName)}::combo::${savedCombo.id}`;
        if (activeStack.has(guardKey)) return '';
        activeStack.add(guardKey);
        try { return applyNameReplacements(formatComboFields(char, savedCombo.fields)); }
        finally { activeStack.delete(guardKey); }
    }

    // 2. Inline "+" macro combo
    if (lower.includes('+')) {
        const inlineKeys = lower.split('+').map(s => FIELD_ALIASES[s.trim()]).filter(Boolean);
        if (!inlineKeys.length) return null;
        const guardKey = `${String(char.avatar || charName)}::${inlineKeys.join('+')}`;
        if (activeStack.has(guardKey)) return '';
        activeStack.add(guardKey);
        try { return applyNameReplacements(formatComboFields(char, inlineKeys)); }
        finally { activeStack.delete(guardKey); }
    }

    // 3. Standard field / on-the-fly custom_combo / all
    const fieldKey = FIELD_ALIASES[lower];
    if (!fieldKey) return null;
    const guardKey = `${String(char.avatar || charName)}::${fieldKey}`;
    if (activeStack.has(guardKey)) return '';
    activeStack.add(guardKey);
    try {
        let output = '';
        if (fieldKey === 'custom_combo') output = formatComboFields(char, customCombo || settings.defaultMacroCombo);
        else if (fieldKey === 'description_personality') output = formatComboFields(char, ['description', 'personality']);
        else if (fieldKey === 'all') output = formatComboFields(char, ['name', 'description', 'personality', 'scenario']);
        else output = readRawField(char, fieldKey);
        return applyNameReplacements(output);
    } finally {
        activeStack.delete(guardKey);
    }
}

function resolveCardMacro(rawName, rawField) {
    const ctx = globalThis.SillyTavern?.getContext?.(), settings = getSettings();
    if (!settings.enabled) return '';
    const query = String(rawName ?? '').trim();
    if (!ctx || !query) return '';
    const char = findCharacter(ctx.characters, query);
    if (!char) return settings.missingMode === 'placeholder' ? `[Missing card: ${query}]` : '';
    const content = resolveCardContent(char, rawField, ctx, settings, settings.defaultMacroCombo);
    if (content === null) return settings.missingMode === 'placeholder' ? `[Unknown field: ${rawField}]` : '';
    return content;
}

function registerCardMacros() {
    if (macrosRegistered) return;
    const macros = globalThis.SillyTavern?.getContext?.()?.macros;
    if (!macros?.register) return;
    const category = macros.category?.CHARACTER ?? macros.category?.UTILITY;
    macros.register('card', {
        description: 'Inserts a character card field from your library (read-only) using the default field setting.',
        category, unnamedArgs: [{ name: 'character', description: 'Character name or avatar filename' }],
        handler: ({ unnamedArgs }) => resolveCardMacro(unnamedArgs[0], getSettings().defaultField),
    });
    macros.register('cardfield', {
        description: 'Inserts a field, saved combo, or + combo from a character card in your library (read-only).',
        category, unnamedArgs: [{ name: 'character', description: 'Character name or avatar filename' }, { name: 'field', description: 'Field, saved combo name, or + combo' }],
        handler: ({ unnamedArgs }) => resolveCardMacro(unnamedArgs[0], unnamedArgs[1]),
    });
    macrosRegistered = true;
}

// ---------- World Info Injection + Index-0 WORLD_INFO_ACTIVATED Filter ----------

function buildVirtualLoreEntries(existingSTSet) {
    const ctx = globalThis.SillyTavern?.getContext?.(), settings = getSettings();
    if (!ctx || !settings.enabled) return [];

    const activeCast = getEffectiveActiveCast();
    const entries = [];

    for (const item of activeCast) {
        const { cfg, source, name } = item;
        const posSpec = POSITION_TO_WI[cfg.position] || POSITION_TO_WI.before_char;
        const isKeyword = cfg.strategy === 'keyword';
        const keys = isKeyword ? String(cfg.keywords ?? '').split(',').map(k => k.trim()).filter(Boolean) : [];
        const parsedProb = Number.parseInt(cfg.trigger, 10), probability = Number.isFinite(parsedProb) ? Math.min(100, Math.max(0, parsedProb)) : 100;
        const parsedOrder = Number.parseInt(cfg.order, 10), order = Number.isFinite(parsedOrder) ? Math.max(0, parsedOrder) : 100;
        const parsedDepth = Number.parseInt(cfg.depth, 10), depth = Number.isFinite(parsedDepth) ? Math.max(0, parsedDepth) : 4;

        if (item.kind === 'char') {
            const useDefault = !cfg.field || cfg.field === 'default';
            const fieldKey = useDefault ? (settings.defaultPlacement?.field || settings.defaultField) : cfg.field;
            const comboList = useDefault ? (settings.defaultPlacement?.customCombo || settings.defaultMacroCombo) : (cfg.customCombo || settings.defaultPlacement?.customCombo);
            const content = resolveCardContent(item.char, fieldKey, ctx, settings, comboList);
            if (!content || !content.trim()) continue;
            const uid = hashStringToUid(item.avatar);
            entries.push({
                uid, key: keys, keysecondary: [], comment: `[Character Recaller:${source}] ${name}`, content,
                constant: !isKeyword, vectorized: false, selective: false, selectiveLogic: 0, addMemo: true,
                order, position: posSpec.position, disable: false, ignoreBudget: false, excludeRecursion: false,
                preventRecursion: false, delayUntilRecursion: false, probability, useProbability: true, depth, role: posSpec.role,
                group: '', groupOverride: false, groupWeight: 100, scanDepth: null, caseSensitive: null,
                matchWholeWords: null, useGroupScoring: null, automationId: '', sticky: 0, cooldown: 0, delay: 0,
                displayIndex: uid, world: '', _crVirtual: true, _crStripActivated: true,
            });
        } else if (item.kind === 'lore') {
            const wiKey = makeLoreKey(item.bookName, item.uid);
            // Failsafe: never double-inject if ST itself already loaded this entry enabled
            if (existingSTSet.has(wiKey) || isLoreEntryActiveInST(item.bookName, item.uid, item.rawEntry, 'chat')) {
                console.warn(`[Character Recaller] Skipping lorebook entry "${name}" (${item.bookName}): already active in ST.`);
                continue;
            }
            const raw = item.rawEntry;
            const content = String(raw.content ?? '');
            if (!content.trim()) continue;
            entries.push({
                ...raw,
                uid: raw.uid, key: keys, content, constant: !isKeyword, order,
                position: posSpec.position, depth, role: posSpec.role, probability, useProbability: true,
                disable: false, sticky: 0, cooldown: 0, delay: 0, world: item.bookName, _crVirtual: true,
            });
        }
    }
    return entries;
}

function installActivatedEntriesGuard() {
    const ctx = globalThis.SillyTavern?.getContext?.();
    const evt = ctx?.event_types?.WORLD_INFO_ACTIVATED;
    const eventsObj = ctx?.eventSource?.events;
    if (!ctx?.eventSource || !evt || !eventsObj) return;

    if (!eventsObj[evt]) eventsObj[evt] = [];
    const list = eventsObj[evt];
    const existing = list.find(fn => fn?._crGuard);
    if (existing) {
        if (list[0] !== existing) { list.splice(list.indexOf(existing), 1); list.unshift(existing); }
        return;
    }

    const guard = (activatedEntries) => {
        if (!Array.isArray(activatedEntries)) return;
        for (let i = activatedEntries.length - 1; i >= 0; i--) {
            if (activatedEntries[i]?._crStripActivated) activatedEntries.splice(i, 1);
        }
    };
    guard._crGuard = true;
    list.unshift(guard);
}

function registerWorldInfoHook() {
    if (wiHookRegistered) return;
    const ctx = globalThis.SillyTavern?.getContext?.();
    const evt = ctx?.event_types?.WORLDINFO_ENTRIES_LOADED;
    if (!ctx?.eventSource || !evt) return;

    ctx.eventSource.on(evt, async (data) => {
        if (!data || typeof data !== 'object') return;
        if (!Array.isArray(data.chatLore)) data.chatLore = [];
        for (let i = data.chatLore.length - 1; i >= 0; i--) {
            if (data.chatLore[i]?._crVirtual) data.chatLore.splice(i, 1);
        }

        const settings = getSettings();
        if (settings.pinnedLorebooks.length) await ensureLorebooksCached(settings.pinnedLorebooks);

        // Snapshot real active ST entries before injecting virtual ones
        const stActiveSet = new Set();
        for (const arr of [data.globalLore, data.characterLore, data.chatLore, data.personaLore]) {
            if (!Array.isArray(arr)) continue;
            for (const e of arr) {
                if (e && !e._crVirtual && !e.disable && e.world && e.uid !== undefined) {
                    stActiveSet.add(makeLoreKey(e.world, e.uid));
                }
            }
        }
        lastActiveSTEntries = stActiveSet;

        installActivatedEntriesGuard();
        const virtualEntries = buildVirtualLoreEntries(stActiveSet);
        if (virtualEntries.length) data.chatLore.push(...virtualEntries);
    });

    const updEvt = ctx?.event_types?.WORLDINFO_UPDATED;
    if (updEvt) {
        ctx.eventSource.on(updEvt, (bookName) => {
            if (bookName) loreBookCache.delete(bookName); else loreBookCache.clear();
            if ($('#cr_floating_panel').hasClass('cr-open') && uiState.tab.startsWith('lore:')) {
                fetchLorebook(uiState.tab.slice(5), true).then(() => renderRecallerPanel());
            }
        });
    }

    wiHookRegistered = true;
}

// ---------- Unified Entry Read / Write / Auto-Revert (Char & Lore) ----------

function isLoreTab() { return String(uiState.tab).startsWith('lore:'); }
function getTabLoreBookName() { return isLoreTab() ? String(uiState.tab).slice(5) : null; }

function getTargetScopeForEdits() {
    if (uiState.tab === 'chat') return 'chat';
    if (uiState.tab === 'scenario') return 'scenario';
    if (uiState.tab === 'presets') return 'presets';
    return uiState.loreScope === 'scenario' ? 'scenario' : 'chat';
}

function getLoreDefaultFromCache(wiKey) {
    const parsed = parseLoreKey(wiKey);
    if (!parsed) return defaultEntryConfig();
    const raw = loreBookCache.get(parsed.bookName)?.entries?.[parsed.uid];
    return raw ? loreRawToConfig(raw, false) : defaultEntryConfig();
}

function getDisplayItem(kind, key) {
    if (kind === 'lore') {
        const parsed = parseLoreKey(key);
        const raw = parsed ? loreBookCache.get(parsed.bookName)?.entries?.[parsed.uid] : null;
        if (getTargetScopeForEdits() === 'chat') return resolveEffectiveLoreEntry(key, raw);
        const scenAv = getCurrentScenarioAvatar();
        const stored = scenAv ? getSettings().scenarioLore?.[scenAv]?.[key] : null;
        const baseCfg = loreRawToConfig(raw, false);
        if (stored && stored.enabled) return { cfg: { ...baseCfg, ...stored }, source: 'scenario', sourceColor: null, presetName: null, baseSources: [], hasChatOverride: false, hasBase: false };
        return { cfg: baseCfg, source: 'none', sourceColor: null, presetName: null, baseSources: [], hasChatOverride: false, hasBase: false };
    }

    if (uiState.tab === 'chat') return resolveEffectiveChatEntry(key);
    if (uiState.tab === 'scenario') {
        const scenAv = getCurrentScenarioAvatar();
        const stored = scenAv ? getSettings().scenarios?.[scenAv]?.[key] : null;
        if (stored && stored.enabled) return { cfg: { ...defaultEntryConfig(), ...stored }, source: 'scenario', sourceColor: null, presetName: null, baseSources: [], hasChatOverride: false, hasBase: false };
        return { cfg: defaultEntryConfig(), source: 'none', sourceColor: null, presetName: null, baseSources: [], hasChatOverride: false, hasBase: false };
    }
    const preset = getSettings().presets.find(p => p.id === uiState.editingPresetId);
    const stored = preset?.entries?.[key];
    if (stored && stored.enabled) return { cfg: { ...defaultEntryConfig(), ...stored }, source: 'preset', sourceColor: getPresetColor(preset), presetName: preset?.name || null, baseSources: [], hasChatOverride: false, hasBase: false };
    return { cfg: defaultEntryConfig(), source: 'none', sourceColor: preset ? getPresetColor(preset) : null, presetName: null, baseSources: [], hasChatOverride: false, hasBase: false };
}

function getWriteMap(kind, scope, createIfMissing = false) {
    const settings = getSettings();
    if (scope === 'presets') {
        if (!uiState.editingPresetId || kind !== 'char') return null;
        const p = settings.presets.find(x => x.id === uiState.editingPresetId);
        return p ? p.entries : null;
    }
    const storeName = kind === 'lore' ? (scope === 'chat' ? 'chatLore' : 'scenarioLore') : (scope === 'chat' ? 'chats' : 'scenarios');
    const key = scope === 'chat' ? getCurrentChatKey() : getCurrentScenarioAvatar();
    if (!key) return null;
    if (!settings[storeName][key] && createIfMissing) settings[storeName][key] = {};
    return settings[storeName][key] || null;
}

function cleanupWriteMap(kind, scope) {
    const settings = getSettings();
    if (scope === 'presets') return;
    const storeName = kind === 'lore' ? (scope === 'chat' ? 'chatLore' : 'scenarioLore') : (scope === 'chat' ? 'chats' : 'scenarios');
    const key = scope === 'chat' ? getCurrentChatKey() : getCurrentScenarioAvatar();
    if (key && settings[storeName][key] && !Object.keys(settings[storeName][key]).length) delete settings[storeName][key];
}

function writeDisplayItem(kind, key, updater) {
    const scope = getTargetScopeForEdits();
    const map = getWriteMap(kind, scope, true);
    if (!map) return getDisplayItem(kind, key);

    if (!map[key]) {
        const baseCfg = getDisplayItem(kind, key).cfg;
        map[key] = { ...baseCfg, customCombo: [...(baseCfg.customCombo || DEFAULT_COMBO)] };
    }
    updater(map[key]);

    if (kind === 'lore') {
        const parsed = parseLoreKey(key);
        const raw = parsed ? loreBookCache.get(parsed.bookName)?.entries?.[parsed.uid] : null;
        // Failsafe: block enabling if already active in ST's Lorebooks
        if (map[key].enabled && raw && isLoreEntryActiveInST(parsed.bookName, parsed.uid, raw, scope)) {
            delete map[key];
            cleanupWriteMap('lore', scope);
            SillyTavern.getContext().saveSettingsDebounced();
            updateLauncherBadge();
            showAlreadyActiveInSTWarning(getLoreEntryTitle(raw));
            return getDisplayItem('lore', key);
        }
        if (scope === 'chat') {
            const scenAv = getCurrentScenarioAvatar();
            const scenRaw = scenAv ? getSettings().scenarioLore?.[scenAv]?.[key] : null;
            const topBase = (scenRaw && scenRaw.enabled) ? { ...loreRawToConfig(raw, false), ...scenRaw } : null;
            if ((topBase && configsEqual(map[key], topBase, true)) || (!topBase && !map[key].enabled)) {
                delete map[key];
                cleanupWriteMap('lore', 'chat');
            }
        } else if (!map[key].enabled) {
            delete map[key];
            cleanupWriteMap('lore', 'scenario');
        }
    } else {
        if (scope === 'chat') {
            const topBase = collectBaseSources(key)[0] || null;
            if ((topBase && configsEqual(map[key], topBase.cfg)) || (!topBase && !map[key].enabled)) {
                delete map[key];
                cleanupWriteMap('char', 'chat');
            }
        } else if (!map[key].enabled) {
            delete map[key];
            if (scope === 'scenario') cleanupWriteMap('char', 'scenario');
        }
    }

    SillyTavern.getContext().saveSettingsDebounced();
    updateLauncherBadge();
    return getDisplayItem(kind, key);
}

function resetItemOverride(kind, key) {
    const scope = getTargetScopeForEdits();
    if (scope !== 'chat') return getDisplayItem(kind, key);
    const map = getWriteMap(kind, 'chat', false);
    if (!map || !Object.prototype.hasOwnProperty.call(map, key)) return getDisplayItem(kind, key);
    delete map[key];
    cleanupWriteMap(kind, 'chat');
    SillyTavern.getContext().saveSettingsDebounced();
    updateLauncherBadge();
    return getDisplayItem(kind, key);
}

function getAllFieldOptions() {
    const saved = (getSettings().customCombos || []).map(c => ({ value: `combo:${c.id}`, label: c.name }));
    return { base: BASE_FIELD_OPTIONS, saved, custom: { value: 'custom_combo', label: 'Custom (On the Fly)' } };
}

function buildFieldSelectHtml(selectedVal, includeDefault = true) {
    const opts = getAllFieldOptions();
    const baseOpts = (includeDefault ? opts.base : opts.base.filter(o => o.value !== 'default'))
        .map(o => `<option value="${escapeHtml(o.value)}"${selectedVal === o.value ? ' selected' : ''}>${escapeHtml(o.label)}</option>`).join('');
    const savedOpts = opts.saved.length
        ? `<optgroup label="Saved Combos">${opts.saved.map(o => `<option value="${escapeHtml(o.value)}"${selectedVal === o.value ? ' selected' : ''}>${escapeHtml(o.label)}</option>`).join('')}</optgroup>`
        : '';
    const customOpt = `<option value="${opts.custom.value}"${selectedVal === opts.custom.value ? ' selected' : ''}>${escapeHtml(opts.custom.label)}</option>`;
    return `${baseOpts}${savedOpts}${customOpt}`;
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
    const pills = entry.baseSources.map((src, idx) =>
        `<span class="cr-ovr-src-pill" style="--cr-pill-color:${escapeHtml(src.color)};" title="${idx === 0 ? 'Reset reverts to this source' : 'Also includes this item'}">${escapeHtml(src.label)}</span>`,
    ).join('');
    return `<div class="cr-overriding-box"><span class="cr-overriding-label">Overriding:</span>${pills}</div>`;
}

function buildComboPillsHtml(selectedKeys, attrName = 'data-combo-field') {
    const active = new Set(normalizeComboArray(selectedKeys));
    return COMBO_FIELDS.map(f =>
        `<button type="button" class="cr-combo-pill${active.has(f.key) ? ' cr-active' : ''}" ${attrName}="${escapeHtml(f.key)}">${escapeHtml(f.short)}</button>`,
    ).join('');
}

function buildControlsHtml(cfg, kind = 'char') {
    const isAtDepth = cfg.position.startsWith('at_depth_');
    const isKeyword = cfg.strategy === 'keyword';
    const isCombo = kind === 'char' && cfg.field === 'custom_combo';
    const comboKeys = cfg.customCombo || getSettings().defaultPlacement?.customCombo || DEFAULT_COMBO;
    const posOptionsHtml = POSITION_OPTIONS.map(o => `<option value="${o.value}"${cfg.position === o.value ? ' selected' : ''}>${escapeHtml(o.label)}</option>`).join('');

    const fieldBlockHtml = kind === 'char' ? `
        <div class="cr-ctrl">
            <label>Field</label>
            <select class="cr-autosize" data-prop="field">${buildFieldSelectHtml(cfg.field, true)}</select>
        </div>
        <div class="cr-combo-tray cr-ctrl-combo${isCombo ? '' : ' cr-hidden'}">
            <span class="cr-combo-tray-label">Fields:</span>
            ${buildComboPillsHtml(comboKeys)}
        </div>` : '';

    return `
        <div class="cr-controls">
            <div class="cr-ctrl"><label>Strategy</label><select class="cr-autosize" data-prop="strategy"><option value="constant"${cfg.strategy === 'constant' ? ' selected' : ''}>🔵 Constant</option><option value="keyword"${cfg.strategy === 'keyword' ? ' selected' : ''}>🟢 Keyword</option></select></div>
            <div class="cr-ctrl"><label>Position</label><select class="cr-autosize" data-prop="position">${posOptionsHtml}</select></div>
            <div class="cr-ctrl cr-ctrl-depth${isAtDepth ? '' : ' cr-hidden'}"><label>Depth</label><input type="number" min="0" max="1000" data-prop="depth" value="${escapeHtml(cfg.depth)}" /></div>
            <div class="cr-ctrl"><label>Order</label><input class="cr-num-wide" type="number" min="0" step="1" data-prop="order" value="${escapeHtml(cfg.order)}" /></div>
            <div class="cr-ctrl"><label>Trigger %</label><input type="number" min="0" max="100" step="1" data-prop="trigger" value="${escapeHtml(cfg.trigger)}" /></div>
            ${fieldBlockHtml}
            <div class="cr-ctrl cr-ctrl-keywords${isKeyword ? '' : ' cr-hidden'}"><label>Keywords (comma-separated, empty = won't trigger)</label><input type="text" data-prop="keywords" placeholder="e.g., FBI, Fallen Angel" value="${escapeHtml(cfg.keywords)}" /></div>
        </div>
    `;
}

// ---------- Popovers / Modals / Lorebook Picker ----------

function closeCardPopover() { uiState.popoverItem = null; $('#cr_card_popover').removeClass('cr-open'); }
function closeActiveListPopover() { $('#cr_active_list_popover').removeClass('cr-open'); $('#cr_floating_launcher').removeClass('cr-suppress-tooltip'); }
function closeMacrosModal() { $('#cr_macros_modal').removeClass('cr-open'); }
function closeInlineDialog() { inlineDialogCallback = null; $('#cr_inline_dialog').removeClass('cr-open'); }
function closePresetEditorModal() { uiState.editorPresetId = null; $('#cr_preset_editor_modal').removeClass('cr-open'); }
function closeLorePickerModal() { $('#cr_lore_picker_modal').removeClass('cr-open'); }

function openInlineDialog({ title, message = '', inputValue = null, placeholder = '', confirmLabel = 'OK', danger = false, onConfirm }) {
    const $dlg = $('#cr_inline_dialog');
    inlineDialogCallback = onConfirm;
    $dlg.find('#cr_dlg_title').text(title);
    $dlg.find('#cr_dlg_msg').text(message).toggleClass('cr-hidden', !message);
    const $input = $dlg.find('#cr_dlg_input');
    if (inputValue !== null) $input.removeClass('cr-hidden').attr('placeholder', placeholder).val(inputValue); else $input.addClass('cr-hidden');
    $dlg.find('#cr_dlg_ok').text(confirmLabel).toggleClass('cr-danger-solid-btn', Boolean(danger)).toggleClass('cr-accent-btn', !danger);
    $dlg.addClass('cr-open'); applyTheme();
    if (inputValue !== null) setTimeout(() => { $input[0].focus(); $input[0].select(); }, 10);
    else setTimeout(() => $dlg.find('#cr_dlg_ok')[0].focus(), 10);
}

function doubleConfirmDialog({ title, firstMessage, secondMessage, confirmLabel = 'Yes, Clear', onConfirmed }) {
    openInlineDialog({
        title, message: firstMessage, confirmLabel: 'Continue', danger: true,
        onConfirm: () => openInlineDialog({ title: 'Final Confirmation', message: secondMessage, confirmLabel, danger: true, onConfirm: onConfirmed }),
    });
}

function compressImageFile(file, maxDim = 640) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onerror = () => reject(new Error('Failed to read file'));
        reader.onload = () => {
            const img = new Image();
            img.onerror = () => reject(new Error('Invalid image file'));
            img.onload = () => {
                let w = img.width, h = img.height;
                if (w > maxDim || h > maxDim) { const s = maxDim / Math.max(w, h); w = Math.round(w * s); h = Math.round(h * s); }
                const c = document.createElement('canvas'); c.width = w; c.height = h;
                c.getContext('2d').drawImage(img, 0, 0, w, h);
                resolve(c.toDataURL('image/jpeg', 0.84));
            };
            img.src = String(reader.result);
        };
        reader.readAsDataURL(file);
    });
}

function openLorePickerModal() {
    closeCardPopover(); closeMacrosModal(); closePresetEditorModal(); closeInlineDialog();
    const books = getAvailableLorebooks();
    const settings = getSettings();
    const $modal = $('#cr_lore_picker_modal');

    const renderList = (query = '') => {
        const ql = query.trim().toLowerCase();
        const shown = books.filter(b => !ql || b.toLowerCase().includes(ql));
        const rows = !shown.length
            ? '<div style="text-align:center; padding:20px; color:var(--cr-muted);">No lorebooks found.</div>'
            : shown.map(book => {
                const pinned = settings.pinnedLorebooks.includes(book);
                return `
                    <div class="cr-lore-picker-row">
                        <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">📖 ${escapeHtml(book)}</span>
                        <button type="button" class="${pinned ? 'cr-pill-btn cr-active' : 'cr-accent-btn'}" data-pick-lore="${escapeHtml(book)}">
                            ${pinned ? 'Pinned ✓' : '+ Add Tab'}
                        </button>
                    </div>
                `;
            }).join('');
        $('#cr_lp_list').html(rows);
    };

    $modal.html(`
        <div class="cr-header" style="cursor:default;">
            <div class="cr-title-wrap"><i class="fa-solid fa-book-open cr-title-icon"></i><span class="cr-title">Add Lorebook Tab</span></div>
            <button type="button" id="cr_lp_close" class="cr-icon-btn cr-close-btn" title="Close">✕</button>
        </div>
        <div class="cr-modal-body">
            <input id="cr_lp_search" class="cr-search" type="search" placeholder="Search lorebooks..." />
            <div id="cr_lp_list" style="display:flex; flex-direction:column; gap:6px; max-height:48vh; overflow-y:auto;"></div>
            <div style="font-size:0.8em; color:var(--cr-muted);">Read-only to your Lorebook files — entries are toggled in Character Recaller without editing the file on disk.</div>
        </div>
    `).addClass('cr-open');

    applyTheme();
    renderList('');
    setTimeout(() => $('#cr_lp_search')[0]?.focus(), 10);

    $('#cr_lp_close').on('click', closeLorePickerModal);
    $('#cr_lp_search').on('input', function () { renderList(String($(this).val() ?? '')); });
    $('#cr_lp_list').on('click', '[data-pick-lore]', async function () {
        const book = String($(this).data('pick-lore'));
        const idx = settings.pinnedLorebooks.indexOf(book);
        if (idx === -1) {
            settings.pinnedLorebooks.push(book);
            SillyTavern.getContext().saveSettingsDebounced();
            await fetchLorebook(book);
            closeLorePickerModal();
            uiState.showTheme = false;
            uiState.tab = `lore:${book}`;
            uiState.page = 1;
            renderRecallerPanel();
        } else {
            settings.pinnedLorebooks.splice(idx, 1);
            SillyTavern.getContext().saveSettingsDebounced();
            if (uiState.tab === `lore:${book}`) uiState.tab = 'chat';
            renderList(String($('#cr_lp_search').val() ?? ''));
            renderRecallerPanel();
        }
    });
}

function renderPresetEditorDescSection(descText) {
    const $wrap = $('#cr_pe_desc_wrap');
    if (!$wrap.length) return;
    if (uiState.editorDescMode === 'edit') {
        $wrap.html(`<textarea id="cr_pe_desc_input" class="cr-md-textarea" placeholder="Write a description (supports **bold**, *italic*, - lists, # headings, [links](https://...))..."></textarea>`);
        $('#cr_pe_desc_input').val(descText); $('#cr_pe_desc_toggle').text('Preview');
    } else {
        $wrap.html(`<div class="cr-md-box cr-md">${renderSafeMarkdown(descText) || '<span style="opacity:0.5;">No description. Click Edit to add one.</span>'}</div>`);
        $('#cr_pe_desc_toggle').text('Edit');
    }
}

function openPresetEditorModal(presetId) {
    const preset = getSettings().presets.find(p => p.id === presetId);
    if (!preset) return;
    closeCardPopover(); closeMacrosModal(); closeInlineDialog(); closeLorePickerModal();
    uiState.editorPresetId = presetId;
    uiState.editorImageDraft = String(preset.customImage ?? '');
    const currentDesc = String(preset.description ?? '');
    uiState.editorDescMode = currentDesc.trim() ? 'preview' : 'edit';
    const currentColor = getPresetColor(preset);

    const $modal = $('#cr_preset_editor_modal');
    $modal.css('border-color', currentColor).html(`
        <div class="cr-header" style="cursor:default;"><div class="cr-title-wrap"><i class="fa-solid fa-pen cr-title-icon" style="color:${escapeHtml(currentColor)};"></i><span class="cr-title">Edit Preset</span></div><button type="button" id="cr_pe_close" class="cr-icon-btn cr-close-btn" title="Close">✕</button></div>
        <div class="cr-modal-body">
            <div class="cr-theme-row"><label for="cr_pe_name">Preset Name</label><input id="cr_pe_name" class="cr-dialog-input" type="text" placeholder="Group Preset" /></div>
            <div class="cr-theme-row"><label>Preset Color</label><div class="cr-theme-input-wrap"><input type="color" id="cr_pe_color_swatch" class="cr-color-swatch" value="${escapeHtml(cssColorToHex(currentColor))}" /><input type="text" id="cr_pe_color_text" class="cr-theme-text" value="${escapeHtml(preset.color || '')}" placeholder="Using global Preset color" /><button type="button" id="cr_pe_color_reset" class="cr-theme-reset-btn" title="Reset">↺</button></div></div>
            <div class="cr-theme-row">
                <label>Custom Cover Image (replaces avatar grid)</label>
                <div id="cr_pe_cover_preview" class="cr-preset-cover-preview"></div>
                <div style="display:flex; flex-wrap:wrap; gap:6px; align-items:center;"><input id="cr_pe_file" type="file" accept="image/*" class="cr-hidden" /><button type="button" id="cr_pe_upload_btn" class="cr-pill-btn"><i class="fa-solid fa-upload"></i> Upload Image</button><button type="button" id="cr_pe_img_remove" class="cr-pill-btn cr-danger-btn"><i class="fa-solid fa-xmark"></i> Remove</button></div>
                <input id="cr_pe_img_url" class="cr-theme-text" type="text" placeholder="Or paste image URL (https://...)" />
            </div>
            <div class="cr-theme-row">
                <div style="display:flex; align-items:center; justify-content:space-between;"><label style="font-size:0.72em; letter-spacing:0.5px; text-transform:uppercase; color:var(--cr-muted);">Description (Markdown)</label><button type="button" id="cr_pe_desc_toggle" class="cr-pill-btn" style="height:24px; padding:2px 9px; font-size:0.76em;"></button></div>
                <div id="cr_pe_desc_wrap"></div>
            </div>
        </div>
        <div class="cr-modal-footer"><button type="button" id="cr_pe_cancel" class="cr-pill-btn">Cancel</button><button type="button" id="cr_pe_save" class="cr-accent-btn">Save Changes</button></div>
    `).addClass('cr-open');

    applyTheme();
    $('#cr_pe_name').val(preset.name);
    let descDraft = currentDesc;
    const refreshCoverPreview = () => {
        const src = String(uiState.editorImageDraft ?? '').trim();
        $('#cr_pe_cover_preview').html(src ? `<img src="${escapeHtml(src)}" alt="Preset cover" onerror="this.parentElement.textContent='Image failed to load';" />` : 'Using character avatar grid');
        $('#cr_pe_img_remove').prop('disabled', !src);
    };
    if (!uiState.editorImageDraft.startsWith('data:')) $('#cr_pe_img_url').val(uiState.editorImageDraft);
    refreshCoverPreview(); renderPresetEditorDescSection(descDraft);

    const syncEditorColor = v => { const eff = String(v ?? '').trim() || getSettings().theme.srcPreset; $modal.css('border-color', eff); $modal.find('.cr-title-icon').css('color', eff); };
    $('#cr_pe_color_swatch').on('input', function () { const h = String($(this).val()); $('#cr_pe_color_text').val(h); syncEditorColor(h); });
    $('#cr_pe_color_text').on('input change', function () { const v = String($(this).val() ?? ''); if (v.trim()) $('#cr_pe_color_swatch').val(cssColorToHex(v)); syncEditorColor(v); });
    $('#cr_pe_color_reset').on('click', () => { $('#cr_pe_color_text').val(''); $('#cr_pe_color_swatch').val(cssColorToHex(getSettings().theme.srcPreset)); syncEditorColor(''); });
    $('#cr_pe_upload_btn').on('click', () => $('#cr_pe_file').trigger('click'));
    $('#cr_pe_file').on('change', async function () { const f = this.files?.[0]; if (!f) return; try { uiState.editorImageDraft = await compressImageFile(f); $('#cr_pe_img_url').val(''); refreshCoverPreview(); } catch (e) { toastr?.error?.(e.message, 'Character Recaller'); } });
    $('#cr_pe_img_url').on('input change', function () { const u = String($(this).val() ?? '').trim(); if (u) uiState.editorImageDraft = u; else if (!uiState.editorImageDraft.startsWith('data:')) uiState.editorImageDraft = ''; refreshCoverPreview(); });
    $('#cr_pe_img_remove').on('click', () => { uiState.editorImageDraft = ''; $('#cr_pe_img_url').val(''); $('#cr_pe_file').val(''); refreshCoverPreview(); });
    $('#cr_pe_desc_toggle').on('click', () => { if (uiState.editorDescMode === 'edit') { descDraft = String($('#cr_pe_desc_input').val() ?? ''); uiState.editorDescMode = 'preview'; } else uiState.editorDescMode = 'edit'; renderPresetEditorDescSection(descDraft); });
    $('#cr_pe_close, #cr_pe_cancel').on('click', closePresetEditorModal);
    $('#cr_pe_save').on('click', () => {
        if (uiState.editorDescMode === 'edit') descDraft = String($('#cr_pe_desc_input').val() ?? '');
        const otherNames = getSettings().presets.filter(p => p.id !== preset.id).map(p => p.name);
        preset.name = getUniqueName(String($('#cr_pe_name').val() ?? '').trim() || 'Group Preset', otherNames, 'Group Preset');
        preset.color = String($('#cr_pe_color_text').val() ?? '').trim();
        preset.customImage = String(uiState.editorImageDraft ?? '').trim();
        preset.description = descDraft;
        SillyTavern.getContext().saveSettingsDebounced();
        closePresetEditorModal(); updateLauncherBadge(); renderRecallerPanel();
    });
}

function openActiveListPopover() {
    const $pop = $('#cr_active_list_popover'), $btn = $('#cr_floating_launcher');
    if (!$pop.length || !$btn.length) return;
    $btn.addClass('cr-suppress-tooltip');
    const groups = getActiveSessionGroups();
    const bodyHtml = !groups.length
        ? '<div style="font-size:0.82em; color:var(--cr-muted); padding:4px 0;">No characters or lore entries enabled.</div>'
        : groups.map(g => {
            const rows = g.items.map(({ name, cfg, kind }) => {
                const posLabel = cfg.position.startsWith('at_depth_') ? `@D${cfg.depth}` : (POSITION_OPTIONS.find(p => p.value === cfg.position)?.label || '');
                const icon = kind === 'lore' ? '📖 ' : '';
                return `<div class="cr-active-row"><span class="cr-active-dot ${cfg.strategy === 'keyword' ? 'is-keyword' : 'is-constant'}"></span><span class="cr-active-name">${icon}${escapeHtml(name)}</span><span class="cr-active-pos">${escapeHtml(posLabel)}</span></div>`;
            }).join('');
            const styleAttr = g.color ? ` style="--cr-item-color:${escapeHtml(g.color)};"` : '';
            return `<div><div class="cr-active-section-title ${g.cls}"${styleAttr}>${escapeHtml(g.title)}</div>${rows}</div>`;
        }).join('');

    $pop.html(`<div class="cr-popover-head" style="padding-bottom:6px;"><span class="cr-popover-title">Active Cast &amp; Lore</span><button type="button" class="cr-icon-btn cr-close-btn" id="cr_active_list_close" style="width:24px;height:24px;font-size:0.8em;" title="Close">✕</button></div>${bodyHtml}`).addClass('cr-open');
    applyTheme();
    const btnRect = $btn[0].getBoundingClientRect(), popRect = $pop[0].getBoundingClientRect();
    let left = btnRect.left - popRect.width - 10;
    if (left < 10) left = Math.min(window.innerWidth - popRect.width - 10, btnRect.right + 10);
    let top = Math.max(10, Math.min(window.innerHeight - popRect.height - 10, btnRect.top + (btnRect.height / 2) - (popRect.height / 2)));
    $pop.css({ left: `${left}px`, top: `${top}px` });
}

function openMacrosModal() { closeCardPopover(); closeInlineDialog(); closePresetEditorModal(); closeLorePickerModal(); applyTheme(); $('#cr_macros_modal').addClass('cr-open'); }

function getVisualCardEl(kind, key) {
    return $('#cr_body').find('.cr-gallery-card, .cr-card-row').filter((_, el) => $(el).data('kind') === kind && String($(el).data('key')) === key);
}

function syncListRowUi($row, kind, key, entry) {
    const activeAvatar = getCurrentScenarioAvatar() || '';
    const customColor = entry.source === 'preset' && entry.sourceColor ? entry.sourceColor : '';
    $row.removeClass('src-chat src-scenario src-preset src-override src-none').addClass(getSourceClass(entry.source))
        .toggleClass('is-enabled', entry.cfg.enabled).toggleClass('is-disabled', !entry.cfg.enabled);
    if (customColor) $row[0].style.setProperty('--cr-item-color', customColor);
    else $row[0].style.removeProperty('--cr-item-color');

    $row.find('.cr-tags-slot').html(buildSourceTagHtml(entry, kind === 'char' && key === activeAvatar, kind === 'lore'));
    $row.find('.cr-reset-override-btn').toggleClass('cr-hidden', !canResetItem(entry));

    const ovrHtml = buildOverridingSourcesHtml(entry);
    const $existingOvr = $row.find('.cr-overriding-box');
    if (ovrHtml) { if ($existingOvr.length) $existingOvr.replaceWith(ovrHtml); else $row.find('.cr-card-top').after(ovrHtml); }
    else $existingOvr.remove();
}

function updateCardChips($card, kind, key, entry) {
    const activeAvatar = getCurrentScenarioAvatar() || '';
    const posLabel = POSITION_OPTIONS.find(p => p.value === entry.cfg.position)?.label || '';
    const customColor = entry.source === 'preset' && entry.sourceColor ? entry.sourceColor : '';
    if (customColor) $card[0].style.setProperty('--cr-item-color', customColor);
    else $card[0].style.removeProperty('--cr-item-color');

    let sourceChip = '';
    if (getTargetScopeForEdits() === 'chat') {
        if (entry.source === 'scenario') sourceChip = '<span class="cr-gallery-chip is-scenario">Scen</span>';
        else if (entry.source === 'preset') sourceChip = '<span class="cr-gallery-chip is-preset">Prs</span>';
        else if (entry.source === 'override') sourceChip = '<span class="cr-gallery-chip is-override">Ovr</span>';
    }
    const typeChip = kind === 'lore' ? '<span class="cr-gallery-chip">📖</span>' : '';
    const currentChip = (kind === 'char' && key === activeAvatar) ? '<span class="cr-gallery-chip">Current</span>' : '';
    $card.removeClass('src-chat src-scenario src-preset src-override src-none').addClass(getSourceClass(entry.source))
        .find('.cr-gallery-meta').html(`
            ${entry.cfg.enabled ? `<span class="cr-gallery-chip">${escapeHtml(posLabel)}</span>` : ''}
            ${entry.cfg.strategy === 'keyword' ? '<span class="cr-gallery-chip">🟢 KW</span>' : ''}
            ${sourceChip}${typeChip}${currentChip}
        `);
}

function syncPopoverUi($pop, kind, key, entry) {
    const customColor = entry.source === 'preset' && entry.sourceColor ? entry.sourceColor : '';
    $pop.removeClass('src-chat src-scenario src-preset src-override src-none').addClass(getSourceClass(entry.source))
        .toggleClass('is-enabled', entry.cfg.enabled).toggleClass('is-disabled', !entry.cfg.enabled);
    if (customColor) $pop[0].style.setProperty('--cr-item-color', customColor);
    else $pop[0].style.removeProperty('--cr-item-color');

    $pop.find('.cr-tags-slot').html(buildSourceTagHtml(entry, kind === 'char' && key === getCurrentScenarioAvatar(), kind === 'lore'));
    $pop.find('#cr_pop_reset_ovr').toggleClass('cr-hidden', !canResetItem(entry));

    const ovrHtml = buildOverridingSourcesHtml(entry);
    const $existingOvr = $pop.find('.cr-overriding-box');
    if (ovrHtml) { if ($existingOvr.length) $existingOvr.replaceWith(ovrHtml); else $pop.find('.cr-toggle-group').after(ovrHtml); }
    else $existingOvr.remove();
}

function openItemPopover(kind, key, anchorEl) {
    const ctx = SillyTavern.getContext(), settings = getSettings();
    let title = '';
    if (kind === 'char') {
        const char = (ctx.characters || []).find(c => c && c.avatar === key);
        if (!char) return;
        title = readRawField(char, 'name') || key;
    } else {
        const p = parseLoreKey(key);
        const raw = p ? loreBookCache.get(p.bookName)?.entries?.[p.uid] : null;
        if (!raw) return;
        title = getLoreEntryTitle(raw);
    }

    const entry = getDisplayItem(kind, key);
    uiState.popoverItem = { kind, key };
    const hasCustomImg = kind === 'lore' && Boolean(settings.loreImages?.[key]);

    const loreImageBar = kind === 'lore' ? `
        <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
            <input id="cr_pop_lore_file" type="file" accept="image/*" class="cr-hidden" />
            <button type="button" id="cr_pop_lore_img_btn" class="cr-pill-btn"><i class="fa-solid fa-image"></i> ${hasCustomImg ? 'Change Image' : 'Attach Image'}</button>
            <button type="button" id="cr_pop_lore_img_del" class="cr-pill-btn cr-danger-btn${hasCustomImg ? '' : ' cr-hidden'}"><i class="fa-solid fa-xmark"></i> Remove Image</button>
            <span style="font-size:0.74em; color:var(--cr-muted); margin-left:auto;">Content read-only</span>
        </div>
    ` : '';

    const $pop = $('#cr_card_popover');
    $pop.html(`
        <div class="cr-popover-head">
            <div class="cr-name-wrap">
                <span class="cr-popover-title" title="${escapeHtml(key)}">${escapeHtml(title)}</span>
                <span class="cr-tags-slot" style="display:flex;gap:4px;">${buildSourceTagHtml(entry, kind === 'char' && key === getCurrentScenarioAvatar(), kind === 'lore')}</span>
            </div>
            <button type="button" class="cr-icon-btn cr-close-btn" id="cr_popover_close" title="Close">✕</button>
        </div>
        <div class="cr-toggle-group">
            <button type="button" class="cr-state-btn cr-btn-enabled" data-pop-action="enable">Enabled</button>
            <button type="button" class="cr-state-btn cr-btn-disabled" data-pop-action="disable">Disabled</button>
            <button type="button" class="cr-reset-override-btn${canResetItem(entry) ? '' : ' cr-hidden'}" id="cr_pop_reset_ovr" title="Reset this item back to its baseline">↺ Reset</button>
        </div>
        ${buildOverridingSourcesHtml(entry)}
        ${buildControlsHtml(entry.cfg, kind)}
        ${loreImageBar}
    `).addClass('cr-open');

    applyTheme();
    syncPopoverUi($pop, kind, key, entry);
    autoSizeAllSelects($pop);

    const rect = anchorEl.getBoundingClientRect(), popRect = $pop[0].getBoundingClientRect();
    let left = rect.right + 8;
    if (left + popRect.width > window.innerWidth - 10) left = rect.left - popRect.width - 8;
    if (left < 10) left = Math.max(10, Math.min(window.innerWidth - popRect.width - 10, rect.left));
    let top = rect.top;
    if (top + popRect.height > window.innerHeight - 10) top = Math.max(10, window.innerHeight - popRect.height - 10);
    $pop.css({ left: `${left}px`, top: `${top}px` });
}

// ---------- Rendering Tabs, Settings, Presets & Grid ----------

function renderTabsBar() {
    const settings = getSettings();
    const pinnedHtml = (settings.pinnedLorebooks || []).map(book => {
        const tabKey = `lore:${book}`;
        const activeCls = !uiState.showTheme && uiState.tab === tabKey ? ' cr-active' : '';
        return `<button type="button" class="cr-tab${activeCls}" data-tab="${escapeHtml(tabKey)}"><span>📖 ${escapeHtml(book)}</span><span class="cr-tab-unpin" data-unpin-lore="${escapeHtml(book)}" title="Remove lorebook tab">✕</span></button>`;
    }).join('');

    $('#cr_tabs').html(`
        <button type="button" class="cr-tab${!uiState.showTheme && uiState.tab === 'chat' ? ' cr-active' : ''}" data-tab="chat">This Chat</button>
        <button type="button" class="cr-tab${!uiState.showTheme && uiState.tab === 'scenario' ? ' cr-active' : ''}" data-tab="scenario">This Scenario</button>
        <button type="button" class="cr-tab${!uiState.showTheme && uiState.tab === 'presets' ? ' cr-active' : ''}" data-tab="presets">Presets</button>
        ${pinnedHtml}
        <button type="button" id="cr_add_lore_tab" class="cr-tab-add" title="Add Lorebook tab">+</button>
    `);
}

function renderPresetStrip() {
    const $strip = $('#cr_preset_strip'), settings = getSettings();
    if (uiState.tab !== 'chat' || !settings.presets.length) { $strip.addClass('cr-hidden').empty(); return; }
    const chatKey = getCurrentChatKey();
    const pills = settings.presets.map(p =>
        `<button type="button" class="cr-preset-toggle-pill${isPresetLinked('chat', chatKey, p.id) ? ' cr-active' : ''}" style="--cr-item-color:${escapeHtml(getPresetColor(p))};" data-strip-preset="${escapeHtml(p.id)}">${escapeHtml(p.name)}</button>`,
    ).join('');
    $strip.removeClass('cr-hidden').html(`<span class="cr-preset-strip-label">Presets:</span>${pills}`);
}

function populatePresetCharFilter(ctx, settings) {
    const $sel = $('#cr_preset_char_filter');
    if (!$sel.length) return;
    const prev = uiState.presetCharFilter, characters = Array.isArray(ctx.characters) ? ctx.characters : [], used = new Set();
    for (const p of settings.presets) for (const [av, e] of Object.entries(p.entries || {})) if (e?.enabled) used.add(av);
    const items = [...used].map(av => { const c = characters.find(x => x?.avatar === av); return { avatar: av, name: c ? (readRawField(c, 'name') || av) : av }; }).sort((a, b) => a.name.localeCompare(b.name));
    $sel.empty().append($('<option>').val('').text('All characters'));
    for (const i of items) $sel.append($('<option>').val(i.avatar).text(i.name));
    if (prev && used.has(prev)) $sel.val(prev); else { uiState.presetCharFilter = ''; $sel.val(''); }
    $('#cr_preset_filter_clear').toggleClass('cr-hidden', !Boolean(uiState.presetSearch.trim() || uiState.presetCharFilter));
}

function renderPaginationBar(totalItems, pageSize) {
    const $bar = $('#cr_pagination');
    if (!Number.isFinite(pageSize) || totalItems <= pageSize) { $bar.addClass('cr-hidden').empty(); return { startIdx: 0, endIdx: totalItems }; }
    const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
    uiState.page = Math.min(totalPages, Math.max(1, uiState.page));
    const startIdx = (uiState.page - 1) * pageSize, endIdx = Math.min(totalItems, startIdx + pageSize);
    $bar.removeClass('cr-hidden').html(`
        <button type="button" class="cr-pill-btn" data-page-nav="first" ${uiState.page <= 1 ? 'disabled' : ''}>«</button>
        <button type="button" class="cr-pill-btn" data-page-nav="prev" ${uiState.page <= 1 ? 'disabled' : ''}>‹</button>
        <span class="cr-page-info">${startIdx + 1}–${endIdx} of ${totalItems} · Page ${uiState.page} / ${totalPages}</span>
        <button type="button" class="cr-pill-btn" data-page-nav="next" ${uiState.page >= totalPages ? 'disabled' : ''}>›</button>
        <button type="button" class="cr-pill-btn" data-page-nav="last" ${uiState.page >= totalPages ? 'disabled' : ''}>»</button>
    `);
    return { startIdx, endIdx };
}

function renderSavedCombosList() {
    const settings = getSettings();
    const combos = settings.customCombos || [];
    $('#cr_combos_count').text(`${combos.length} / ${MAX_CUSTOM_COMBOS}`);
    $('#cr_combo_create_btn').prop('disabled', combos.length >= MAX_CUSTOM_COMBOS);

    const $list = $('#cr_saved_combos_list');
    if (!combos.length) {
        $list.html('<div style="font-size:0.82em; color:var(--cr-muted); padding:4px 0;">No custom combos created yet. Create up to 10 to pick them quickly from any card\'s Field menu.</div>');
        return;
    }

    $list.html(combos.map(c => `
        <div class="cr-saved-combo-card" data-saved-combo-id="${escapeHtml(c.id)}">
            <div class="cr-saved-combo-head">
                <input type="text" class="cr-theme-text" data-saved-combo-name="${escapeHtml(c.id)}" value="${escapeHtml(c.name)}" placeholder="Combo name" />
                <button type="button" class="cr-pill-btn cr-danger-btn" data-saved-combo-del="${escapeHtml(c.id)}" title="Delete combo"><i class="fa-solid fa-trash"></i></button>
            </div>
            <div class="cr-combo-tray" style="margin-top:0;">
                ${buildComboPillsHtml(c.fields, 'data-saved-combo-pill')}
            </div>
        </div>
    `).join(''));
}

function refreshThemeFieldDropdowns() {
    const settings = getSettings();
    const macroBtns = [
        ...DEFAULT_MACRO_FIELD_BUTTONS,
        ...(settings.customCombos || []).map(c => ({ value: `combo:${c.id}`, label: c.name })),
        { value: 'custom_combo', label: 'Custom (Inline)' },
    ];
    $('#cr_default_macro_field_group').html(
        macroBtns.map(b => `<button type="button" class="cr-pill-btn${settings.defaultField === b.value ? ' cr-active' : ''}" data-default-field="${escapeHtml(b.value)}">${escapeHtml(b.label)}</button>`).join(''),
    );
    const $dpField = $('#cr_dp_field');
    if ($dpField.length) {
        $dpField.html(buildFieldSelectHtml(settings.defaultPlacement.field, false));
        autoSizeSelect($dpField[0]);
    }
}

function renderThemeView($body) {
    const settings = getSettings(), { saveSettingsDebounced } = SillyTavern.getContext(), dp = settings.defaultPlacement;
    const mkBtns = (arr, cur, attr) => arr.map(b => `<button type="button" class="cr-pill-btn${cur === b.value ? ' cr-active' : ''}" ${attr}="${escapeHtml(b.value)}">${escapeHtml(b.label)}</button>`).join('');
    const posOptions = POSITION_OPTIONS.map(o => `<option value="${o.value}">${escapeHtml(o.label)}</option>`).join('');
    const renderColorRow = (f, sw = true) => {
        const val = settings.theme[f.key] ?? DEFAULT_THEME[f.key];
        return `<div class="cr-theme-row"><label>${escapeHtml(f.label)}</label><div class="cr-theme-input-wrap">${sw ? `<input type="color" class="cr-color-swatch" data-theme-swatch="${f.key}" value="${escapeHtml(cssColorToHex(val))}" />` : ''}<input type="text" class="cr-theme-text" data-theme-key="${f.key}" value="${escapeHtml(val)}" /><button type="button" class="cr-theme-reset-btn" data-theme-reset="${f.key}" title="Reset">↺</button></div></div>`;
    };
    const cardSizeVal = Math.min(400, Math.max(60, Number.parseInt(settings.galleryCardSize, 10) || 126));

    $body.html(`
        <div class="cr-theme-section">
            <div class="cr-theme-heading"><span><i class="fa-solid fa-sliders"></i>&nbsp; General &amp; Behavior</span></div>
            <div class="cr-theme-row"><label>Default View Mode</label><div class="cr-btn-group" id="cr_default_view_group">${mkBtns(DEFAULT_VIEW_BUTTONS, settings.defaultViewMode, 'data-default-view')}</div></div>
            <div class="cr-theme-row">
                <label>Gallery Card Size (px)</label>
                <div class="cr-slider-wrap">
                    <input id="cr_card_size_slider" class="cr-slider" type="range" min="84" max="240" step="2" value="${Math.min(240, Math.max(84, cardSizeVal))}" />
                    <input id="cr_card_size_num" class="cr-slider-num" type="number" min="60" max="400" step="1" value="${cardSizeVal}" />
                    <button type="button" id="cr_card_size_reset" class="cr-theme-reset-btn" title="Reset (126px)">↺</button>
                </div>
            </div>
            <div class="cr-theme-row"><label>Image Quality (Thumbnails fall back to full PNG if missing)</label><div class="cr-btn-group" id="cr_img_quality_group">${mkBtns(IMAGE_QUALITY_BUTTONS, settings.imageQuality, 'data-img-quality')}</div></div>
            <div class="cr-theme-row"><label>Cards Per Page</label><div class="cr-btn-group" id="cr_page_size_group">${mkBtns(PAGE_SIZE_BUTTONS, settings.pageSizeMode, 'data-page-size')}<input id="cr_page_size_custom" class="cr-page-size-custom${settings.pageSizeMode === 'custom' ? '' : ' cr-hidden'}" type="number" min="1" max="9999" step="1" value="${escapeHtml(settings.pageSizeCustom)}" /></div></div>
            <div class="cr-theme-row"><label>Panel Size</label><div class="cr-btn-group" id="cr_panel_size_group">${mkBtns(PANEL_SIZE_BUTTONS, settings.panelSize, 'data-panel-size')}</div></div>
            <div class="cr-theme-row"><label>Allow Dragging &amp; Resizing</label><div class="cr-btn-group" id="cr_drag_mode_group">${mkBtns(DRAG_MODE_BUTTONS, settings.dragMode, 'data-drag-mode')}</div></div>
            ${buildCircleToggleHtml('cr_set_animations', 'animationsEnabled', Boolean(settings.animationsEnabled), 'Enable popup animations')}
            ${buildCircleToggleHtml('cr_set_outside_close', 'closeOnOutsideClick', Boolean(settings.closeOnOutsideClick), 'Close menu when clicking outside')}
            <div class="cr-theme-row">
                <label>Default field for <code>{{card::Name}}</code> macro</label>
                <div class="cr-btn-group" id="cr_default_macro_field_group"></div>
                <div id="cr_macro_combo_tray" class="cr-combo-tray${settings.defaultField === 'custom_combo' ? '' : ' cr-hidden'}">
                    <span class="cr-combo-tray-label">Macro Combo:</span>
                    ${buildComboPillsHtml(settings.defaultMacroCombo, 'data-macro-combo-field')}
                </div>
            </div>
            ${buildCircleToggleHtml('cr_set_rep_char', 'replaceCharMacro', Boolean(settings.replaceCharMacro), 'Replace <code>{{char}}</code> inside pulled text with that character\'s name')}
            ${buildCircleToggleHtml('cr_set_rep_user', 'replaceUserMacro', Boolean(settings.replaceUserMacro), 'Replace <code>{{user}}</code> inside pulled text with your persona name')}
        </div>

        <div class="cr-theme-section">
            <div class="cr-theme-heading"><span><i class="fa-solid fa-layer-group"></i>&nbsp; Saved Custom Combos (<span id="cr_combos_count"></span>)</span><button type="button" id="cr_combo_create_btn" class="cr-accent-btn">+ New Combo</button></div>
            <div id="cr_saved_combos_list" style="display:flex; flex-direction:column; gap:8px;"></div>
        </div>

        <div class="cr-theme-section">
            <div class="cr-theme-heading"><span><i class="fa-solid fa-location-dot"></i>&nbsp; Default Character Placement</span></div>
            <div class="cr-controls" style="background:rgba(0,0,0,0.22);">
                <div class="cr-ctrl"><label>Strategy</label><select id="cr_dp_strategy" class="cr-autosize"><option value="constant">🔵 Constant</option><option value="keyword">🟢 Keyword</option></select></div>
                <div class="cr-ctrl"><label>Position</label><select id="cr_dp_position" class="cr-autosize">${posOptions}</select></div>
                <div class="cr-ctrl" id="cr_dp_depth_wrap"><label>Depth</label><input id="cr_dp_depth" type="number" min="0" max="1000" value="${escapeHtml(dp.depth)}" /></div>
                <div class="cr-ctrl"><label>Order</label><input id="cr_dp_order" class="cr-num-wide" type="number" min="0" step="1" value="${escapeHtml(dp.order)}" /></div>
                <div class="cr-ctrl"><label>Trigger %</label><input id="cr_dp_trigger" type="number" min="0" max="100" step="1" value="${escapeHtml(dp.trigger)}" /></div>
                <div class="cr-ctrl"><label>Field</label><select id="cr_dp_field" class="cr-autosize"></select></div>
                <div id="cr_dp_combo_tray" class="cr-combo-tray${dp.field === 'custom_combo' ? '' : ' cr-hidden'}"><span class="cr-combo-tray-label">Default Combo:</span>${buildComboPillsHtml(dp.customCombo, 'data-dp-combo-field')}</div>
            </div>
        </div>

        <div class="cr-theme-section">
            <div class="cr-theme-heading"><span><i class="fa-solid fa-swatchbook"></i>&nbsp; Source Colors</span><button type="button" id="cr_source_colors_reset" class="cr-pill-btn">Reset Colors</button></div>
            ${SOURCE_COLOR_FIELDS.map(f => renderColorRow(f, true)).join('')}
        </div>

        <div class="cr-theme-section">
            <div class="cr-theme-heading"><span><i class="fa-solid fa-palette"></i>&nbsp; Interface Theme</span><button type="button" id="cr_theme_reset_all" class="cr-pill-btn">Reset Theme</button></div>
            ${THEME_FIELDS.map(f => renderColorRow(f, f.isColor)).join('')}
        </div>

        <div class="cr-theme-section">
            <div class="cr-theme-heading"><span><i class="fa-solid fa-triangle-exclamation"></i>&nbsp; Reset &amp; Data Management</span></div>
            <div class="cr-danger-grid">
                <button type="button" id="cr_reset_settings_btn" class="cr-pill-btn">Reset Settings to Default</button>
                <button type="button" id="cr_clear_chats_btn" class="cr-danger-outline-btn">Clear Per-Chat Selections</button>
                <button type="button" id="cr_clear_scenarios_btn" class="cr-danger-outline-btn">Clear Per-Scenario Selections</button>
                <button type="button" id="cr_clear_presets_btn" class="cr-danger-outline-btn">Clear All Presets</button>
            </div>
        </div>
    `);

    renderSavedCombosList();
    refreshThemeFieldDropdowns();

    $('#cr_default_view_group').on('click', '[data-default-view]', function () { settings.defaultViewMode = String($(this).data('default-view')); $('#cr_default_view_group [data-default-view]').removeClass('cr-active'); $(this).addClass('cr-active'); saveSettingsDebounced(); });
    const applyCardSize = val => { const c = Math.min(400, Math.max(60, Number.parseInt(val, 10) || 126)); settings.galleryCardSize = c; $('#cr_card_size_slider').val(Math.min(240, Math.max(84, c))); $('#cr_card_size_num').val(c); applyTheme(); saveSettingsDebounced(); };
    $('#cr_card_size_slider').on('input', function () { applyCardSize($(this).val()); });
    $('#cr_card_size_num').on('change input', function () { const n = Number.parseInt($(this).val(), 10); if (Number.isFinite(n) && n >= 60) applyCardSize(n); });
    $('#cr_card_size_reset').on('click', () => applyCardSize(DEFAULT_SETTINGS.galleryCardSize));
    $('#cr_img_quality_group').on('click', '[data-img-quality]', function () { settings.imageQuality = String($(this).data('img-quality')); $('#cr_img_quality_group [data-img-quality]').removeClass('cr-active'); $(this).addClass('cr-active'); saveSettingsDebounced(); });
    $('#cr_page_size_group').on('click', '[data-page-size]', function () {
        const mode = String($(this).data('page-size')); settings.pageSizeMode = mode; uiState.page = 1;
        $('#cr_page_size_group [data-page-size]').removeClass('cr-active'); $(this).addClass('cr-active');
        $('#cr_page_size_custom').toggleClass('cr-hidden', mode !== 'custom');
        if (mode === 'custom') setTimeout(() => { $('#cr_page_size_custom')[0].focus(); $('#cr_page_size_custom')[0].select(); }, 10);
        saveSettingsDebounced();
    });
    $('#cr_page_size_custom').on('change input', function () { const n = Number.parseInt($(this).val(), 10); if (Number.isFinite(n) && n >= 1) { settings.pageSizeCustom = Math.min(9999, n); uiState.page = 1; saveSettingsDebounced(); } });
    $('#cr_panel_size_group').on('click', '[data-panel-size]', function () { settings.panelSize = String($(this).data('panel-size')); $('#cr_panel_size_group [data-panel-size]').removeClass('cr-active'); $(this).addClass('cr-active'); applyPanelLayout({ recenter: true }); saveSettingsDebounced(); });
    $('#cr_drag_mode_group').on('click', '[data-drag-mode]', function () { settings.dragMode = String($(this).data('drag-mode')); $('#cr_drag_mode_group [data-drag-mode]').removeClass('cr-active'); $(this).addClass('cr-active'); applyPanelLayout({ recenter: true }); saveSettingsDebounced(); });

    $('#cr_default_macro_field_group').on('click', '[data-default-field]', function () {
        settings.defaultField = String($(this).data('default-field'));
        $('#cr_default_macro_field_group [data-default-field]').removeClass('cr-active'); $(this).addClass('cr-active');
        $('#cr_macro_combo_tray').toggleClass('cr-hidden', settings.defaultField !== 'custom_combo');
        saveSettingsDebounced();
    });
    $('#cr_macro_combo_tray').on('click', '[data-macro-combo-field]', function () {
        const f = String($(this).data('macro-combo-field')), set = new Set(settings.defaultMacroCombo || DEFAULT_COMBO);
        if (set.has(f)) set.delete(f); else set.add(f);
        settings.defaultMacroCombo = normalizeComboArray([...set]);
        $(this).toggleClass('cr-active', set.has(f)); saveSettingsDebounced();
    });

    // Saved Custom Combos management (max 10)
    $('#cr_combo_create_btn').on('click', () => {
        if (settings.customCombos.length >= MAX_CUSTOM_COMBOS) return;
        const name = getUniqueName('Custom Combo', settings.customCombos.map(c => c.name), 'Custom Combo');
        settings.customCombos.push({ id: `combo_${Date.now()}`, name, fields: [...DEFAULT_COMBO] });
        saveSettingsDebounced(); renderSavedCombosList(); refreshThemeFieldDropdowns();
    });
    $('#cr_saved_combos_list').on('change', '[data-saved-combo-name]', function () {
        const id = String($(this).data('saved-combo-name'));
        const combo = settings.customCombos.find(c => c.id === id);
        if (!combo) return;
        const others = settings.customCombos.filter(c => c.id !== id).map(c => c.name);
        combo.name = getUniqueName($(this).val(), others, 'Custom Combo');
        $(this).val(combo.name); saveSettingsDebounced(); refreshThemeFieldDropdowns();
    });
    $('#cr_saved_combos_list').on('click', '[data-saved-combo-del]', function () {
        const id = String($(this).data('saved-combo-del'));
        settings.customCombos = settings.customCombos.filter(c => c.id !== id);
        if (settings.defaultField === `combo:${id}`) settings.defaultField = 'description';
        if (dp.field === `combo:${id}`) dp.field = 'description';
        saveSettingsDebounced(); renderSavedCombosList(); refreshThemeFieldDropdowns();
    });
    $('#cr_saved_combos_list').on('click', '[data-saved-combo-pill]', function () {
        const id = String($(this).closest('.cr-saved-combo-card').data('saved-combo-id'));
        const combo = settings.customCombos.find(c => c.id === id);
        if (!combo) return;
        const f = String($(this).data('saved-combo-pill')), set = new Set(combo.fields || []);
        if (set.has(f)) set.delete(f); else set.add(f);
        combo.fields = normalizeComboArray([...set]);
        $(this).toggleClass('cr-active', set.has(f)); saveSettingsDebounced();
    });

    $body.find('[data-setting-toggle]').on('click', function () {
        const key = String($(this).data('setting-toggle')), next = !settings[key];
        settings[key] = next; $(this).toggleClass('is-checked', next).attr('aria-checked', String(next));
        if (key === 'animationsEnabled') applyTheme();
        saveSettingsDebounced();
    });

    $('#cr_dp_strategy').val(dp.strategy).on('change', function () { dp.strategy = String($(this).val()); autoSizeSelect(this); saveSettingsDebounced(); });
    $('#cr_dp_position').val(dp.position).on('change', function () { dp.position = String($(this).val()); $('#cr_dp_depth_wrap').toggleClass('cr-hidden', !dp.position.startsWith('at_depth_')); autoSizeSelect(this); saveSettingsDebounced(); });
    $('#cr_dp_depth_wrap').toggleClass('cr-hidden', !String(dp.position).startsWith('at_depth_'));
    $('#cr_dp_depth').on('change input', function () { const n = Number.parseInt($(this).val(), 10); dp.depth = Number.isFinite(n) ? Math.max(0, n) : 4; saveSettingsDebounced(); });
    $('#cr_dp_order').on('change input', function () { const n = Number.parseInt($(this).val(), 10); dp.order = Number.isFinite(n) ? Math.max(0, n) : 100; saveSettingsDebounced(); });
    $('#cr_dp_trigger').on('change input', function () { const n = Number.parseInt($(this).val(), 10); dp.trigger = Number.isFinite(n) ? Math.min(100, Math.max(0, n)) : 100; saveSettingsDebounced(); });
    $('#cr_dp_field').on('change', function () { dp.field = String($(this).val()); $('#cr_dp_combo_tray').toggleClass('cr-hidden', dp.field !== 'custom_combo'); autoSizeSelect(this); saveSettingsDebounced(); });
    $('#cr_dp_combo_tray').on('click', '[data-dp-combo-field]', function () {
        const f = String($(this).data('dp-combo-field')), set = new Set(dp.customCombo || DEFAULT_COMBO);
        if (set.has(f)) set.delete(f); else set.add(f);
        dp.customCombo = normalizeComboArray([...set]); $(this).toggleClass('cr-active', set.has(f)); saveSettingsDebounced();
    });

    autoSizeAllSelects($body);

    $('#cr_source_colors_reset').on('click', () => { for (const f of SOURCE_COLOR_FIELDS) settings.theme[f.key] = DEFAULT_THEME[f.key]; applyTheme(); saveSettingsDebounced(); renderRecallerPanel(); });
    $('#cr_theme_reset_all').on('click', () => { settings.theme = { ...DEFAULT_THEME }; applyTheme(); saveSettingsDebounced(); renderRecallerPanel(); });
    $('#cr_reset_settings_btn').on('click', () => {
        doubleConfirmDialog({
            title: 'Reset Settings to Default',
            firstMessage: 'Reset theme, source colors, card size, animations, image quality, pagination, panel size/drag, view mode, outside-click, macro options, and default placement? Your chat/scenario selections, presets, custom combos, and lorebooks stay safe.',
            secondMessage: 'Final confirmation: restore all extension settings to defaults?', confirmLabel: 'Reset Settings',
            onConfirmed: () => {
                Object.assign(settings, {
                    defaultField: DEFAULT_SETTINGS.defaultField, defaultMacroCombo: [...DEFAULT_COMBO],
                    replaceCharMacro: DEFAULT_SETTINGS.replaceCharMacro, replaceUserMacro: DEFAULT_SETTINGS.replaceUserMacro,
                    defaultViewMode: DEFAULT_SETTINGS.defaultViewMode, lastViewMode: DEFAULT_SETTINGS.lastViewMode,
                    imageQuality: DEFAULT_SETTINGS.imageQuality, galleryCardSize: DEFAULT_SETTINGS.galleryCardSize,
                    animationsEnabled: DEFAULT_SETTINGS.animationsEnabled, pageSizeMode: DEFAULT_SETTINGS.pageSizeMode,
                    pageSizeCustom: DEFAULT_SETTINGS.pageSizeCustom, panelSize: DEFAULT_SETTINGS.panelSize,
                    dragMode: DEFAULT_SETTINGS.dragMode, closeOnOutsideClick: DEFAULT_SETTINGS.closeOnOutsideClick,
                    defaultPlacement: { ...DEFAULT_PLACEMENT, customCombo: [...DEFAULT_COMBO] }, theme: { ...DEFAULT_THEME }, floatingButtonPos: null,
                });
                uiState.page = 1; applyTheme(); applyPanelLayout({ recenter: true }); applyFloatingButtonVisibility(); saveSettingsDebounced(); renderRecallerPanel();
            },
        });
    });
    $('#cr_clear_chats_btn').on('click', () => {
        const c1 = Object.keys(settings.chats || {}).length + Object.keys(settings.chatLore || {}).length;
        doubleConfirmDialog({
            title: 'Clear All Per-Chat Selections', firstMessage: `Clear all per-chat character & lore overrides (${c1} record(s)) and preset links?`,
            secondMessage: 'Final confirmation: delete all per-chat selections?', confirmLabel: 'Delete All Chats',
            onConfirmed: () => { settings.chats = {}; settings.chatLore = {}; settings.chatPresets = {}; saveSettingsDebounced(); updateLauncherBadge(); renderRecallerPanel(); },
        });
    });
    $('#cr_clear_scenarios_btn').on('click', () => {
        const c1 = Object.keys(settings.scenarios || {}).length + Object.keys(settings.scenarioLore || {}).length;
        doubleConfirmDialog({
            title: 'Clear All Per-Scenario Selections', firstMessage: `Clear all per-scenario character & lore baselines (${c1} record(s)) and preset links?`,
            secondMessage: 'Final confirmation: delete all per-scenario selections?', confirmLabel: 'Delete All Scenarios',
            onConfirmed: () => { settings.scenarios = {}; settings.scenarioLore = {}; settings.scenarioPresets = {}; saveSettingsDebounced(); updateLauncherBadge(); renderRecallerPanel(); },
        });
    });
    $('#cr_clear_presets_btn').on('click', () => {
        const count = (settings.presets || []).length;
        doubleConfirmDialog({
            title: 'Clear All Presets', firstMessage: `Delete all ${count} created preset(s) and unlink them everywhere?`,
            secondMessage: `Final confirmation: delete all ${count} preset(s)?`, confirmLabel: 'Delete All Presets',
            onConfirmed: () => { settings.presets = []; settings.chatPresets = {}; settings.scenarioPresets = {}; uiState.editingPresetId = null; saveSettingsDebounced(); updateLauncherBadge(); renderRecallerPanel(); },
        });
    });
}

function renderPresetsOverview($body, ctx, settings) {
    const characters = Array.isArray(ctx.characters) ? ctx.characters : [], allPresets = settings.presets;
    const chatKey = getCurrentChatKey(), scenarioAvatar = getCurrentScenarioAvatar();
    populatePresetCharFilter(ctx, settings);

    if (!allPresets.length) {
        $body.html(`<div class="cr-empty"><i class="fa-solid fa-layer-group" style="font-size:2em; opacity:0.5;"></i><div class="cr-empty-title">No Presets Created</div><div class="cr-empty-sub">Group character cards into reusable sets (for example, "Power Girls") to link them live into any chat or scenario.</div><button type="button" class="cr-accent-btn" id="cr_preset_create_btn">+ New Preset</button></div>`);
        return;
    }

    const q = uiState.presetSearch.trim().toLowerCase(), cf = uiState.presetCharFilter;
    const filtered = allPresets.filter(p => (!q || String(p.name ?? '').toLowerCase().includes(q) || String(p.description ?? '').toLowerCase().includes(q)) && (!cf || p.entries?.[cf]?.enabled));
    if (!filtered.length) {
        $body.html(`<div class="cr-presets-header"><span style="font-size:0.85em; color:var(--cr-muted);">0 of ${allPresets.length} presets match</span><button type="button" class="cr-accent-btn" id="cr_preset_create_btn">+ New Preset</button></div><div class="cr-empty"><div class="cr-empty-sub">No presets match your search or character filter.</div></div>`);
        return;
    }

    const cardsHtml = filtered.map(preset => {
        const enabledAvatars = Object.entries(preset.entries || {}).filter(([, c]) => c?.enabled).map(([a]) => a);
        const chatLinked = isPresetLinked('chat', chatKey, preset.id), scenLinked = isPresetLinked('scenario', scenarioAvatar, preset.id);
        const customImg = String(preset.customImage ?? '').trim(), descRaw = String(preset.description ?? '').trim();
        let visualHtml = '<div class="cr-preset-empty-avatars">No characters enabled yet</div>';
        if (customImg) visualHtml = `<div class="cr-preset-cover"><img src="${escapeHtml(customImg)}" alt="${escapeHtml(preset.name)}" loading="lazy" onerror="this.parentElement.style.display='none';" /></div>`;
        else if (enabledAvatars.length) {
            visualHtml = `<div class="cr-preset-avatars-grid">${enabledAvatars.slice(0, 8).map(av => { const c = characters.find(x => x?.avatar === av); return c ? buildAvatarImgHtml(ctx, av, readRawField(c, 'name'), 'cr-preset-grid-avatar') : ''; }).join('')}</div>`;
        }
        return `
            <div class="cr-preset-card${(chatLinked || scenLinked) ? ' is-linked' : ''}" style="--cr-item-color:${escapeHtml(getPresetColor(preset))};" data-preset-id="${escapeHtml(preset.id)}">
                <div class="cr-preset-card-top"><span class="cr-preset-name">${escapeHtml(preset.name)}</span><span class="cr-preset-count">${enabledAvatars.length} card${enabledAvatars.length === 1 ? '' : 's'}</span></div>
                ${visualHtml}
                <div class="cr-preset-actions">
                    <button type="button" class="cr-pill-btn cr-preset-card-sel-btn" data-preset-action="edit">Card Selection</button>
                    <button type="button" class="cr-pill-btn cr-link-chat${chatLinked ? ' cr-active' : ''}" data-preset-action="toggle-chat" ${chatKey ? '' : 'disabled'}>Chat</button>
                    <button type="button" class="cr-pill-btn cr-link-scen${scenLinked ? ' cr-active' : ''}" data-preset-action="toggle-scenario" ${scenarioAvatar ? '' : 'disabled'}>Scenario</button>
                    <button type="button" class="cr-pill-btn" data-preset-action="details" title="Edit details"><i class="fa-solid fa-pen"></i></button>
                    <button type="button" class="cr-pill-btn cr-danger-btn" data-preset-action="delete" title="Delete"><i class="fa-solid fa-trash"></i></button>
                </div>
                ${descRaw ? `<div class="cr-preset-desc-preview cr-md">${renderSafeMarkdown(descRaw)}</div>` : ''}
            </div>
        `;
    }).join('');
    $body.html(`<div class="cr-presets-header"><span style="font-size:0.85em; color:var(--cr-muted);">${filtered.length === allPresets.length ? `${allPresets.length} preset${allPresets.length === 1 ? '' : 's'}` : `${filtered.length} of ${allPresets.length} presets`}</span><button type="button" class="cr-accent-btn" id="cr_preset_create_btn">+ New Preset</button></div><div class="cr-preset-grid">${cardsHtml}</div>`);
}

function renderRecallerPanel() {
    const $panel = $('#cr_floating_panel');
    if (!$panel.length) return;
    closeCardPopover();
    renderTabsBar();

    const ctx = SillyTavern.getContext(), settings = getSettings();
    const characters = Array.isArray(ctx.characters) ? ctx.characters : [];
    const activeAvatar = getCurrentScenarioAvatar() || '';
    const activeChar = activeAvatar ? characters.find(c => c?.avatar === activeAvatar) : null;
    const chatLabel = ctx.getCurrentChatId?.() || 'No active chat', chatKey = getCurrentChatKey();
    const scenarioLabel = activeChar ? readRawField(activeChar, 'name') : 'No active scenario card';

    $('#cr_theme_toggle_btn').toggleClass('cr-active', uiState.showTheme);
    const $body = $('#cr_body').empty();
    $('#cr_preset_toolbar, #cr_lore_scope_bar, #cr_preset_strip, #cr_preset_edit_bar').addClass('cr-hidden');

    if (uiState.showTheme) {
        $('#cr_context_bar, #cr_toolbar').addClass('cr-hidden');
        $('#cr_pagination').addClass('cr-hidden').empty();
        renderThemeView($body);
        return;
    }

    $('#cr_context_bar').removeClass('cr-hidden');
    const loreBookName = getTabLoreBookName();

    if (uiState.tab === 'chat') {
        $('#cr_context_label').text('Current Chat:');
        $('#cr_context_value').text(chatLabel).attr('title', chatKey ? `Key: ${chatKey}` : '');
        $('#cr_phase_note').text(settings.enabled ? (chatKey ? 'Final active mix' : 'Open a chat to save') : 'Extension disabled').toggleClass('is-live', Boolean(settings.enabled && chatKey));
        renderPresetStrip();
    } else if (uiState.tab === 'scenario') {
        $('#cr_context_label').text('Current Scenario:');
        $('#cr_context_value').text(scenarioLabel).attr('title', activeAvatar ? `Key: ${activeAvatar}` : '');
        $('#cr_phase_note').text(settings.enabled ? (activeAvatar ? 'Global card config · Final mix shows in This Chat' : 'Open a character/scenario card') : 'Extension disabled').toggleClass('is-live', Boolean(settings.enabled && activeAvatar));
    } else if (uiState.tab === 'presets') {
        const editingPreset = uiState.editingPresetId ? settings.presets.find(p => p.id === uiState.editingPresetId) : null;
        if (!editingPreset) {
            uiState.editingPresetId = null;
            $('#cr_context_label').text('Presets:'); $('#cr_context_value').text('Reusable cast groups').attr('title', '');
            $('#cr_phase_note').text('Link live to Chat or Scenario').removeClass('is-live');
            $('#cr_toolbar').addClass('cr-hidden'); $('#cr_pagination').addClass('cr-hidden').empty();
            $('#cr_preset_toolbar').toggleClass('cr-hidden', !settings.presets.length);
            renderPresetsOverview($body, ctx, settings);
            return;
        }
        $('#cr_context_label').text('Card Selection:'); $('#cr_context_value').text(editingPreset.name).attr('title', '');
        $('#cr_phase_note').text('Changes sync live to linked chats & scenarios').removeClass('is-live');
        $('#cr_preset_edit_bar').css('--cr-item-color', getPresetColor(editingPreset)).removeClass('cr-hidden');
        $('#cr_preset_edit_name').text(editingPreset.name);
    } else if (loreBookName) {
        $('#cr_context_label').text('Lorebook:'); $('#cr_context_value').text(loreBookName).attr('title', '');
        $('#cr_phase_note').text('Read-only entries · Toggle per Chat or Scenario').toggleClass('is-live', Boolean(settings.enabled));
        $('#cr_lore_scope_bar').removeClass('cr-hidden');
        $('#cr_lore_scope_bar [data-lore-scope]').removeClass('cr-active');
        $(`#cr_lore_scope_bar [data-lore-scope="${uiState.loreScope}"]`).addClass('cr-active');
    }

    $('#cr_toolbar').removeClass('cr-hidden');
    $panel.find('.cr-filter-btn').removeClass('cr-active'); $panel.find(`.cr-filter-btn[data-filter="${uiState.filter}"]`).addClass('cr-active');
    $panel.find('.cr-view-btn').removeClass('cr-active'); $panel.find(`.cr-view-btn[data-view="${uiState.viewMode}"]`).addClass('cr-active');
    $('#cr_search').attr('placeholder', loreBookName ? 'Search lorebook entries...' : 'Search characters...');

    const searchLower = uiState.search.trim().toLowerCase();
    let rawItems = [];
    let totalEnabled = 0, totalUniverse = 0;

    if (loreBookName) {
        const bookData = loreBookCache.get(loreBookName);
        if (!bookData) {
            $('#cr_count').text('Loading...');
            $('#cr_pagination').addClass('cr-hidden').empty();
            $body.html('<div class="cr-empty"><div class="cr-empty-sub">Loading lorebook entries...</div></div>');
            fetchLorebook(loreBookName).then(d => { if (d && uiState.tab === `lore:${loreBookName}`) renderRecallerPanel(); });
            return;
        }
        const entriesObj = bookData.entries || {};
        const allEntries = Object.values(entriesObj).filter(Boolean);
        totalUniverse = allEntries.length;
        rawItems = allEntries.map(raw => {
            const wiKey = makeLoreKey(loreBookName, raw.uid);
            const name = getLoreEntryTitle(raw);
            const entry = getDisplayItem('lore', wiKey);
            if (entry.cfg.enabled) totalEnabled++;
            return { kind: 'lore', key: wiKey, name, bookName: loreBookName, rawEntry: raw, entry };
        });
    } else {
        const validChars = characters.filter(c => c && c.avatar);
        totalUniverse = validChars.length;
        rawItems = validChars.map(c => {
            const name = readRawField(c, 'name') || c.avatar;
            const entry = getDisplayItem('char', c.avatar);
            if (entry.cfg.enabled) totalEnabled++;
            return { kind: 'char', key: c.avatar, name, char: c, entry };
        });

        // In This Chat or This Scenario, also surface active/overridden pinned Lorebook entries
        if (uiState.tab === 'chat' || uiState.tab === 'scenario') {
            for (const book of settings.pinnedLorebooks) {
                const bookData = loreBookCache.get(book);
                if (!bookData?.entries) continue;
                for (const raw of Object.values(bookData.entries)) {
                    if (!raw) continue;
                    const wiKey = makeLoreKey(book, raw.uid);
                    const entry = getDisplayItem('lore', wiKey);
                    if (!entry.cfg.enabled && entry.source !== 'override') continue;
                    if (entry.cfg.enabled) totalEnabled++;
                    totalUniverse++;
                    rawItems.push({ kind: 'lore', key: wiKey, name: getLoreEntryTitle(raw), bookName: book, rawEntry: raw, entry });
                }
            }
        }
    }

    const isChatCtx = getTargetScopeForEdits() === 'chat';
    const fullList = rawItems
        .filter(item => {
            if (searchLower && !item.name.toLowerCase().includes(searchLower) && !item.key.toLowerCase().includes(searchLower)) return false;
            if (uiState.filter === 'enabled') return item.entry.cfg.enabled;
            if (uiState.filter === 'disabled') return !item.entry.cfg.enabled;
            return true;
        })
        .sort((a, b) => (getSortRank(a.entry, isChatCtx) - getSortRank(b.entry, isChatCtx)) || a.name.localeCompare(b.name));

    $('#cr_count').text(`${totalEnabled} / ${totalUniverse}`);

    if (!fullList.length) {
        $('#cr_pagination').addClass('cr-hidden').empty();
        $body.html(`<div class="cr-empty"><div class="cr-empty-sub">${loreBookName && totalUniverse === 0 ? 'This lorebook has no entries.' : 'No items match this filter.'}</div></div>`);
        return;
    }

    const { startIdx, endIdx } = renderPaginationBar(fullList.length, getEffectivePageSize());
    const list = fullList.slice(startIdx, endIdx);

    if (uiState.viewMode === 'gallery') {
        $body.html(`<div class="cr-gallery-grid">${list.map(({ kind, key, name, bookName, entry }) => {
            const cfg = entry.cfg, stateClass = cfg.enabled ? 'is-enabled' : 'is-disabled', srcClass = getSourceClass(entry.source);
            const styleAttr = getItemColorStyle(entry) ? ` style="${escapeHtml(getItemColorStyle(entry))}"` : '';
            const posLabel = POSITION_OPTIONS.find(p => p.value === cfg.position)?.label || '';
            const stratChip = cfg.strategy === 'keyword' ? '<span class="cr-gallery-chip">🟢 KW</span>' : '';
            let sourceChip = '';
            if (isChatCtx) {
                if (entry.source === 'scenario') sourceChip = '<span class="cr-gallery-chip is-scenario">Scen</span>';
                else if (entry.source === 'preset') sourceChip = '<span class="cr-gallery-chip is-preset">Prs</span>';
                else if (entry.source === 'override') sourceChip = '<span class="cr-gallery-chip is-override">Ovr</span>';
            }
            const typeChip = kind === 'lore' ? '<span class="cr-gallery-chip">📖</span>' : '';
            const currentChip = (kind === 'char' && key === activeAvatar) ? '<span class="cr-gallery-chip">Current</span>' : '';

            let mediaHtml = '';
            if (kind === 'char') {
                mediaHtml = buildAvatarImgHtml(ctx, key, name);
            } else {
                const customImg = settings.loreImages?.[key];
                mediaHtml = customImg
                    ? `<img src="${escapeHtml(customImg)}" alt="${escapeHtml(name)}" loading="lazy" draggable="false" onerror="this.style.visibility='hidden'" />`
                    : `<div class="cr-lore-text-tile"><span class="cr-lore-tile-book">📖 ${escapeHtml(bookName || '')}</span><span class="cr-lore-tile-title">${escapeHtml(name)}</span></div>`;
            }

            return `
                <div class="cr-gallery-card ${stateClass} ${srcClass}"${styleAttr} data-kind="${kind}" data-key="${escapeHtml(key)}">
                    ${mediaHtml}
                    <div class="cr-gallery-dot"></div>
                    <button type="button" class="cr-gallery-gear" title="Settings"><i class="fa-solid fa-gear"></i></button>
                    <div class="cr-gallery-overlay">
                        <div class="cr-gallery-name">${escapeHtml(name)}</div>
                        <div class="cr-gallery-meta">${cfg.enabled ? `<span class="cr-gallery-chip">${escapeHtml(posLabel)}</span>` : ''}${stratChip}${sourceChip}${typeChip}${currentChip}</div>
                    </div>
                </div>
            `;
        }).join('')}</div>`);
        return;
    }

    $body.html(list.map(({ kind, key, name, entry }) => {
        const cfg = entry.cfg, stateClass = cfg.enabled ? 'is-enabled' : 'is-disabled', srcClass = getSourceClass(entry.source);
        const styleAttr = getItemColorStyle(entry) ? ` style="${escapeHtml(getItemColorStyle(entry))}"` : '';
        let thumbHtml = '';
        if (kind === 'char') thumbHtml = buildAvatarImgHtml(ctx, key, name);
        else {
            const customImg = settings.loreImages?.[key];
            thumbHtml = customImg
                ? `<img src="${escapeHtml(customImg)}" alt="${escapeHtml(name)}" loading="lazy" onerror="this.style.visibility='hidden'" />`
                : '<div class="cr-lore-list-placeholder"><i class="fa-solid fa-book-open"></i></div>';
        }
        return `
            <div class="cr-card-row ${stateClass} ${srcClass}"${styleAttr} data-kind="${kind}" data-key="${escapeHtml(key)}">
                <div class="cr-avatar-wrap">${thumbHtml}</div>
                <div class="cr-card-main">
                    <div class="cr-card-top">
                        <div class="cr-name-wrap">
                            <span class="cr-char-name" title="${escapeHtml(key)}">${escapeHtml(name)}</span>
                            <span class="cr-tags-slot" style="display:flex;gap:4px;">${buildSourceTagHtml(entry, kind === 'char' && key === activeAvatar, kind === 'lore')}</span>
                        </div>
                        <div class="cr-toggle-group">
                            <button type="button" class="cr-reset-override-btn${canResetItem(entry) ? '' : ' cr-hidden'}" data-action="reset-override" title="Reset to baseline">↺</button>
                            <button type="button" class="cr-state-btn cr-btn-enabled" data-action="enable">Enabled</button>
                            <button type="button" class="cr-state-btn cr-btn-disabled" data-action="disable">Disabled</button>
                        </div>
                    </div>
                    ${buildOverridingSourcesHtml(entry)}
                    ${buildControlsHtml(cfg, kind)}
                </div>
            </div>
        `;
    }).join(''));
    autoSizeAllSelects($body);
}

// ---------- Open / Close / Drag / Resize ----------

function openRecallerPanel() {
    ensureUI(); closeActiveListPopover();
    const settings = getSettings();
    uiState.viewMode = (settings.defaultViewMode === 'list' || settings.defaultViewMode === 'gallery') ? settings.defaultViewMode : (settings.lastViewMode || 'list');
    uiState.page = 1;
    applyTheme();
    if (settings.pinnedLorebooks.length) ensureLorebooksCached(settings.pinnedLorebooks).then(() => renderRecallerPanel());
    else renderRecallerPanel();
    $('#cr_floating_panel').addClass('cr-open');
    applyPanelLayout();
    requestAnimationFrame(() => autoSizeAllSelects($('#cr_floating_panel')));
}

function closeRecallerPanel() { closeInlineDialog(); closePresetEditorModal(); closeLorePickerModal(); closeMacrosModal(); closeCardPopover(); $('#cr_floating_panel').removeClass('cr-open'); }
function toggleRecallerPanel() { ensureUI(); if ($('#cr_floating_panel').hasClass('cr-open')) closeRecallerPanel(); else openRecallerPanel(); }

function makePanelDraggableAndResizable($panel, $handle) {
    let dragging = false, offsetX = 0, offsetY = 0;
    $handle.on('pointerdown', (e) => {
        if (!isDragEnabledNow() || $(e.target).closest('button, input, select, .cr-resize-handle').length) return;
        const rect = $panel[0].getBoundingClientRect(); dragging = true; offsetX = e.clientX - rect.left; offsetY = e.clientY - rect.top;
        $panel.css({ left: `${rect.left}px`, top: `${rect.top}px`, width: `${rect.width}px`, height: `${rect.height}px` });
        $handle[0].setPointerCapture?.(e.pointerId);
    });
    $handle.on('pointermove', (e) => {
        if (!dragging) return;
        const rect = $panel[0].getBoundingClientRect();
        $panel.css({ left: `${Math.min(Math.max(4, window.innerWidth - Math.min(rect.width, window.innerWidth - 8) - 4), Math.max(4, e.clientX - offsetX))}px`, top: `${Math.min(Math.max(4, window.innerHeight - 56), Math.max(4, e.clientY - offsetY))}px` });
    });
    $handle.on('pointerup pointercancel', () => { dragging = false; });

    let resizeState = null;
    $panel.on('pointerdown', '.cr-resize-handle', function (e) {
        if (!isDragEnabledNow()) return;
        e.preventDefault(); e.stopPropagation();
        const rect = $panel[0].getBoundingClientRect();
        resizeState = { dir: String($(this).data('dir')), el: this, startX: e.clientX, startY: e.clientY, startLeft: rect.left, startTop: rect.top, startW: rect.width, startH: rect.height };
        $(this).addClass('is-resizing');
        $panel.css({ left: `${rect.left}px`, top: `${rect.top}px`, width: `${rect.width}px`, height: `${rect.height}px` });
        this.setPointerCapture?.(e.pointerId);
    });
    $panel.on('pointermove', '.cr-resize-handle', (e) => {
        if (!resizeState) return;
        e.preventDefault();
        const { dir, startX, startY, startLeft, startTop, startW, startH } = resizeState, dx = e.clientX - startX, dy = e.clientY - startY;
        const minW = Math.min(320, window.innerWidth - 16), minH = Math.min(320, window.innerHeight - 16), maxW = window.innerWidth - 8, maxH = window.innerHeight - 8;
        let left = startLeft, top = startTop, width = startW, height = startH;
        if (dir.includes('e')) width = Math.min(window.innerWidth - 4 - startLeft, Math.max(minW, startW + dx));
        if (dir.includes('s')) height = Math.min(window.innerHeight - 4 - startTop, Math.max(minH, startH + dy));
        if (dir.includes('w')) { const r = startLeft + startW; width = Math.min(maxW, Math.max(minW, r - Math.max(4, startLeft + dx))); left = r - width; }
        if (dir.includes('n')) { const b = startTop + startH; height = Math.min(maxH, Math.max(minH, b - Math.max(4, startTop + dy))); top = b - height; }
        $panel.css({ left: `${Math.round(left)}px`, top: `${Math.round(top)}px`, width: `${Math.round(width)}px`, height: `${Math.round(height)}px` });
    });
    $panel.on('pointerup pointercancel', '.cr-resize-handle', () => { if (!resizeState) return; $(resizeState.el).removeClass('is-resizing'); resizeState = null; });
}

function setupFloatingLauncher() {
    if ($('#cr_floating_launcher').length) return;
    $('body').append(`<div id="cr_floating_launcher" role="button" tabindex="0" aria-label="Character Recaller"><i class="fa-solid fa-users"></i><span id="cr_launcher_badge" class="cr-launcher-badge cr-hidden">0</span><span class="cr-launcher-tooltip">Character Recaller — click to open</span></div><div id="cr_active_list_popover" role="dialog" aria-label="Active Characters"></div>`);
    const $btn = $('#cr_floating_launcher');
    let pointerDown = false, dragged = false, longPressFired = false, pressTimer = null, startX = 0, startY = 0, offsetX = 0, offsetY = 0;

    $btn.on('contextmenu', (e) => { e.preventDefault(); clearTimeout(pressTimer); pressTimer = null; if (!longPressFired) openActiveListPopover(); });
    $btn.on('pointerdown', (e) => {
        if (e.button !== 0 && e.pointerType === 'mouse') return;
        const rect = $btn[0].getBoundingClientRect();
        pointerDown = true; dragged = false; longPressFired = false; startX = e.clientX; startY = e.clientY; offsetX = e.clientX - rect.left; offsetY = e.clientY - rect.top;
        $btn[0].setPointerCapture?.(e.pointerId);
        clearTimeout(pressTimer);
        pressTimer = setTimeout(() => { if (!dragged && pointerDown) { longPressFired = true; openActiveListPopover(); } }, 500);
    });
    $btn.on('pointermove', (e) => {
        if (!pointerDown) return;
        if (Math.hypot(e.clientX - startX, e.clientY - startY) > 6) { dragged = true; clearTimeout(pressTimer); pressTimer = null; $btn.addClass('cr-suppress-tooltip'); }
        if (!dragged) return;
        $btn.css({ right: 'auto', bottom: 'auto', left: `${Math.min(Math.max(6, window.innerWidth - $btn.outerWidth() - 6), Math.max(6, e.clientX - offsetX))}px`, top: `${Math.min(Math.max(6, window.innerHeight - $btn.outerHeight() - 6), Math.max(6, e.clientY - offsetY))}px` });
    });
    $btn.on('pointerup pointercancel', () => {
        clearTimeout(pressTimer); pressTimer = null;
        if (!pointerDown) return;
        pointerDown = false;
        if (dragged) {
            const rect = $btn[0].getBoundingClientRect();
            getSettings().floatingButtonPos = {
                anchorX: (rect.left + rect.width / 2) >= window.innerWidth / 2 ? 'right' : 'left',
                anchorY: (rect.top + rect.height / 2) >= window.innerHeight / 2 ? 'bottom' : 'top',
                left: Math.round(rect.left), top: Math.round(rect.top),
                right: Math.round(Math.max(6, window.innerWidth - rect.right)), bottom: Math.round(Math.max(6, window.innerHeight - rect.bottom)),
            };
            SillyTavern.getContext().saveSettingsDebounced(); $btn.removeClass('cr-suppress-tooltip');
        } else if (!longPressFired) toggleRecallerPanel();
    });
    $btn.on('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleRecallerPanel(); } });
    $('#cr_active_list_popover').on('click', '#cr_active_list_close', closeActiveListPopover);

    applyFloatingButtonVisibility();
    const onViewportChange = () => { applyFloatingButtonPosition(); applyPanelLayout(); clampPanelInBounds(); };
    $(window).on('resize', onViewportChange);
    window.visualViewport?.addEventListener('resize', onViewportChange);
}

function buildMacrosModalHtml() {
    const examples = [
        { code: '{{card::Amy Rose}}', desc: 'Default field from settings' },
        { code: '{{cardfield::Amy Rose::pers}}', desc: 'Personality only' },
        { code: '{{cardfield::Amy Rose::pers+scen+examples}}', desc: 'Inline custom combo' },
        { code: '{{cardfield::Amy Rose::custom}}', desc: 'Uses Macro Combo setting' },
        { code: '{{cardfield::Amy Rose::all}}', desc: 'Name + Desc + Pers + Scenario' },
        { code: '{{card::Amy Rose.png}}', desc: 'Match exact PNG filename' },
    ];
    return `
        <div class="cr-header" style="cursor:default;"><div class="cr-title-wrap"><i class="fa-solid fa-code cr-title-icon"></i><span class="cr-title">Macros Cheatsheet</span></div><button type="button" id="cr_macros_close" class="cr-icon-btn cr-close-btn" title="Close">✕</button></div>
        <div class="cr-macros-body">
            <div><div style="font-weight:700; margin-bottom:6px;">Formats &amp; Examples</div><div style="display:flex; flex-direction:column; gap:6px;">${examples.map(ex => `<div class="cr-macro-example"><code>${escapeHtml(ex.code)}</code><span class="cr-macro-desc">${escapeHtml(ex.desc)}</span><button type="button" class="cr-pill-btn cr-copy-btn" data-copy="${escapeHtml(ex.code)}" title="Copy"><i class="fa-regular fa-copy"></i></button></div>`).join('')}</div></div>
            <div><div style="font-weight:700; margin-bottom:6px;">Available Fields (combine any with <code>+</code> or use a Saved Combo name)</div><table class="cr-macros-table"><thead><tr><th>Field</th><th>Aliases</th><th>Pulls</th></tr></thead><tbody><tr><td><code>description</code></td><td><code>desc</code></td><td>Description</td></tr><tr><td><code>personality</code></td><td><code>pers</code></td><td>Personality</td></tr><tr><td><code>scenario</code></td><td><code>scen</code></td><td>Scenario</td></tr><tr><td><code>first_mes</code></td><td><code>first</code>, <code>greeting</code></td><td>First Message</td></tr><tr><td><code>mes_example</code></td><td><code>examples</code>, <code>dialogue</code></td><td>Dialogue Examples</td></tr><tr><td><code>creator_notes</code></td><td><code>notes</code>, <code>creatorcomment</code></td><td>Creator's Notes</td></tr><tr><td><code>system_prompt</code></td><td><code>system</code></td><td>System Prompt</td></tr><tr><td><code>post_history_instructions</code></td><td><code>phi</code>, <code>jailbreak</code></td><td>Post-History Instructions</td></tr><tr><td><code>tags</code></td><td>—</td><td>Comma-separated tags</td></tr><tr><td><code>name</code></td><td>—</td><td>Display name</td></tr><tr><td><code>custom_combo</code></td><td><code>custom</code></td><td>Macro Combo setting</td></tr><tr><td><code>all</code></td><td><code>profile</code>, <code>summary</code></td><td>Name, Desc, Pers, Scenario</td></tr></tbody></table></div>
            <div style="font-size:0.88em; color:var(--cr-muted); line-height:1.4;">Works in <b>Author's Note</b>, <b>Lorebooks / Outlets</b>, and <b>Character Card fields</b>. Read-only — never edits cards in your library.</div>
        </div>
    `;
}

function ensureUI() {
    setupFloatingLauncher();
    if ($('#cr_floating_panel').length) return;
    const resizeHandlesHtml = ['n', 's', 'e', 'w', 'nw', 'ne', 'sw', 'se'].map(d => `<div class="cr-resize-handle cr-resize-${d}" data-dir="${d}"></div>`).join('');

    $('body').append(`
        <div id="cr_floating_panel" role="dialog" aria-label="Character Recaller">
            ${resizeHandlesHtml}
            <div id="cr_header" class="cr-header">
                <div class="cr-title-wrap"><i class="fa-solid fa-users cr-title-icon"></i><span class="cr-title">Character Recaller</span><span class="cr-version-badge">v2.4</span></div>
                <div class="cr-header-actions"><button type="button" id="cr_theme_toggle_btn" class="cr-icon-btn" title="Settings & Theme"><i class="fa-solid fa-gear"></i></button><button type="button" id="cr_close_btn" class="cr-icon-btn cr-close-btn" title="Close">✕</button></div>
            </div>
            <div id="cr_tabs" class="cr-tabs"></div>
            <div id="cr_context_bar" class="cr-context-bar"><div class="cr-context-info"><span id="cr_context_label" class="cr-context-label">Current Chat:</span><span id="cr_context_value" class="cr-context-value"></span></div><span id="cr_phase_note" class="cr-phase-note"></span></div>
            <div id="cr_lore_scope_bar" class="cr-lore-scope-bar cr-hidden">
                <div style="display:flex; align-items:center; gap:6px;"><span style="color:var(--cr-muted); font-weight:600;">Target:</span><button type="button" class="cr-pill-btn cr-active" data-lore-scope="chat">This Chat</button><button type="button" class="cr-pill-btn" data-lore-scope="scenario">This Scenario</button></div>
                <span style="color:var(--cr-muted); font-size:0.9em;">Hold / right-click entry to attach custom image</span>
            </div>
            <div id="cr_preset_strip" class="cr-preset-strip cr-hidden"></div>
            <div id="cr_preset_toolbar" class="cr-preset-toolbar cr-hidden"><input id="cr_preset_search" class="cr-search" type="search" placeholder="Search presets..." /><select id="cr_preset_char_filter" class="cr-preset-char-filter"><option value="">All characters</option></select><button type="button" id="cr_preset_filter_clear" class="cr-pill-btn cr-hidden">✕</button></div>
            <div id="cr_preset_edit_bar" class="cr-preset-edit-bar cr-hidden"><button type="button" id="cr_preset_back" class="cr-pill-btn"><i class="fa-solid fa-arrow-left"></i>&nbsp; Presets</button><span id="cr_preset_edit_name" class="cr-preset-edit-name"></span><button type="button" id="cr_preset_details_active" class="cr-pill-btn"><i class="fa-solid fa-pen"></i> Details</button><button type="button" id="cr_preset_delete_active" class="cr-pill-btn cr-danger-btn"><i class="fa-solid fa-trash"></i> Delete</button></div>
            <div id="cr_toolbar" class="cr-toolbar"><input id="cr_search" class="cr-search" type="search" placeholder="Search characters..." /><div class="cr-btn-group"><button type="button" class="cr-pill-btn cr-filter-btn cr-active" data-filter="all">All</button><button type="button" class="cr-pill-btn cr-filter-btn" data-filter="enabled">Enabled</button><button type="button" class="cr-pill-btn cr-filter-btn" data-filter="disabled">Disabled</button></div><div class="cr-btn-group"><button type="button" class="cr-pill-btn cr-view-btn" data-view="list"><i class="fa-solid fa-list"></i></button><button type="button" class="cr-pill-btn cr-view-btn" data-view="gallery"><i class="fa-solid fa-grip"></i></button></div><span id="cr_count" class="cr-count"></span></div>
            <div id="cr_body" class="cr-body"></div>
            <div class="cr-footer"><div id="cr_pagination" class="cr-pagination cr-hidden"></div><button type="button" id="cr_macros_btn" class="cr-macros-btn">Macros</button></div>
        </div>
        <div id="cr_card_popover" role="dialog" aria-label="Settings"></div>
        <div id="cr_macros_modal" role="dialog" aria-label="Macros Cheatsheet">${buildMacrosModalHtml()}</div>
        <div id="cr_preset_editor_modal" role="dialog" aria-modal="true" aria-label="Edit Preset"></div>
        <div id="cr_lore_picker_modal" role="dialog" aria-modal="true" aria-label="Add Lorebook"></div>
        <div id="cr_inline_dialog" role="dialog" aria-modal="true" aria-labelledby="cr_dlg_title"><div id="cr_dlg_title" class="cr-dialog-title"></div><div id="cr_dlg_msg" class="cr-dialog-text cr-hidden"></div><input id="cr_dlg_input" class="cr-dialog-input cr-hidden" type="text" /><div class="cr-dialog-actions"><button type="button" id="cr_dlg_cancel" class="cr-pill-btn">Cancel</button><button type="button" id="cr_dlg_ok" class="cr-accent-btn">OK</button></div></div>
    `);

    const $panel = $('#cr_floating_panel');
    makePanelDraggableAndResizable($panel, $('#cr_header'));
    applyTheme(); applyPanelLayout();

    $('#cr_floating_panel, #cr_card_popover, #cr_macros_modal, #cr_inline_dialog, #cr_preset_editor_modal, #cr_lore_picker_modal').on('keydown', 'input, select, textarea', e => e.stopPropagation());
    $('#cr_close_btn').on('click', closeRecallerPanel);
    $('#cr_macros_btn').on('click', openMacrosModal);
    $('#cr_macros_close').on('click', closeMacrosModal);
    $('#cr_macros_modal').on('click', '.cr-copy-btn', function () {
        navigator.clipboard?.writeText(String($(this).data('copy') ?? '')).then(() => {
            const $i = $(this).find('i'); $i.removeClass('fa-regular fa-copy').addClass('fa-solid fa-check');
            setTimeout(() => $i.removeClass('fa-solid fa-check').addClass('fa-regular fa-copy'), 1100);
        }).catch(() => {});
    });

    const submitDlg = () => { const cb = inlineDialogCallback, v = String($('#cr_dlg_input').val() ?? '').trim(); closeInlineDialog(); if (cb) cb(v); };
    $('#cr_dlg_cancel').on('click', closeInlineDialog);
    $('#cr_dlg_ok').on('click', submitDlg);
    $('#cr_dlg_input').on('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); submitDlg(); } else if (e.key === 'Escape') { e.preventDefault(); closeInlineDialog(); } });
    $('#cr_theme_toggle_btn').on('click', () => { uiState.showTheme = !uiState.showTheme; renderRecallerPanel(); });

    // Tabs + Unpin + Add Lorebook (+)
    $('#cr_tabs').on('click', '[data-unpin-lore]', function (e) {
        e.stopPropagation();
        const book = String($(this).data('unpin-lore'));
        openInlineDialog({
            title: 'Remove Lorebook Tab',
            message: `Remove "${book}" from tabs? (Your lorebook file and saved selections won't be deleted.)`,
            confirmLabel: 'Remove', danger: true,
            onConfirm: () => {
                const s = getSettings(); s.pinnedLorebooks = s.pinnedLorebooks.filter(b => b !== book);
                if (uiState.tab === `lore:${book}`) uiState.tab = 'chat';
                SillyTavern.getContext().saveSettingsDebounced(); updateLauncherBadge(); renderRecallerPanel();
            },
        });
    });
    $('#cr_tabs').on('click', '.cr-tab', function (e) {
        if ($(e.target).closest('[data-unpin-lore]').length) return;
        uiState.showTheme = false; uiState.tab = String($(this).data('tab')); uiState.page = 1;
        if (uiState.tab !== 'presets') uiState.editingPresetId = null;
        renderRecallerPanel();
    });
    $('#cr_tabs').on('click', '#cr_add_lore_tab', openLorePickerModal);
    $('#cr_lore_scope_bar').on('click', '[data-lore-scope]', function () { uiState.loreScope = String($(this).data('lore-scope')); uiState.page = 1; renderRecallerPanel(); });

    $panel.on('click', '.cr-filter-btn', function () { uiState.filter = String($(this).data('filter')); uiState.page = 1; renderRecallerPanel(); });
    $panel.on('click', '.cr-view-btn', function () { const s = getSettings(); uiState.viewMode = String($(this).data('view')); s.lastViewMode = uiState.viewMode; SillyTavern.getContext().saveSettingsDebounced(); renderRecallerPanel(); });
    $('#cr_search').on('input', function () { uiState.search = String($(this).val() ?? ''); uiState.page = 1; renderRecallerPanel(); });
    $('#cr_preset_search').on('input', function () { uiState.presetSearch = String($(this).val() ?? ''); renderPresetsOverview($('#cr_body'), SillyTavern.getContext(), getSettings()); });
    $('#cr_preset_char_filter').on('change', function () { uiState.presetCharFilter = String($(this).val() ?? ''); renderPresetsOverview($('#cr_body'), SillyTavern.getContext(), getSettings()); });
    $('#cr_preset_filter_clear').on('click', () => { uiState.presetSearch = ''; uiState.presetCharFilter = ''; $('#cr_preset_search').val(''); $('#cr_preset_char_filter').val(''); renderPresetsOverview($('#cr_body'), SillyTavern.getContext(), getSettings()); });

    $('#cr_pagination').on('click', '[data-page-nav]', function () {
        const nav = String($(this).data('page-nav'));
        const maxP = Math.max(1, Number.parseInt($('#cr_pagination .cr-page-info').text().split('/').pop(), 10) || 1);
        if (nav === 'first') uiState.page = 1; else if (nav === 'prev') uiState.page = Math.max(1, uiState.page - 1);
        else if (nav === 'next') uiState.page = Math.min(maxP, uiState.page + 1); else if (nav === 'last') uiState.page = maxP;
        renderRecallerPanel();
        if ($('#cr_body')[0]) $('#cr_body')[0].scrollTop = 0;
    });

    $('#cr_preset_strip').on('click', '[data-strip-preset]', function () { const k = getCurrentChatKey(); if (!k) return; togglePresetLink('chat', k, String($(this).data('strip-preset'))); renderRecallerPanel(); });
    $('#cr_body').on('click', '#cr_preset_create_btn', () => {
        const s = getSettings(), id = `preset_${Date.now()}_${Math.floor(Math.random() * 1000)}`;
        s.presets.push({ id, name: getUniqueName('Group Preset', s.presets.map(p => p.name), 'Group Preset'), color: '', description: '', customImage: '', entries: {} });
        SillyTavern.getContext().saveSettingsDebounced(); renderRecallerPanel();
    });

    function promptDeletePreset(preset, exitEdit = false) {
        openInlineDialog({
            title: 'Delete Preset', message: `Delete "${preset.name}" and unlink it everywhere?`, confirmLabel: 'Delete', danger: true,
            onConfirm: () => {
                const s = getSettings(); s.presets = s.presets.filter(p => p.id !== preset.id); purgePresetLinks(preset.id);
                if (exitEdit || uiState.editingPresetId === preset.id) uiState.editingPresetId = null;
                SillyTavern.getContext().saveSettingsDebounced(); updateLauncherBadge(); renderRecallerPanel();
            },
        });
    }

    $('#cr_body').on('click', '[data-preset-action]', function () {
        const id = String($(this).closest('.cr-preset-card').data('preset-id')), action = String($(this).data('preset-action'));
        const preset = getSettings().presets.find(p => p.id === id);
        if (!preset) return;
        if (action === 'toggle-chat') { togglePresetLink('chat', getCurrentChatKey(), id); renderRecallerPanel(); }
        else if (action === 'toggle-scenario') { togglePresetLink('scenario', getCurrentScenarioAvatar(), id); renderRecallerPanel(); }
        else if (action === 'edit') { uiState.editingPresetId = id; uiState.page = 1; uiState.search = ''; $('#cr_search').val(''); renderRecallerPanel(); }
        else if (action === 'details') openPresetEditorModal(id);
        else if (action === 'delete') promptDeletePreset(preset);
    });
    $('#cr_preset_back').on('click', () => { uiState.editingPresetId = null; renderRecallerPanel(); });
    $('#cr_preset_details_active').on('click', () => { if (uiState.editingPresetId) openPresetEditorModal(uiState.editingPresetId); });
    $('#cr_preset_delete_active').on('click', () => { const p = getSettings().presets.find(x => x.id === uiState.editingPresetId); if (p) promptDeletePreset(p, true); });

    $('#cr_body').on('input change', '[data-theme-key]', function () { const k = String($(this).data('theme-key')), v = String($(this).val() ?? ''); getSettings().theme[k] = v; $(this).siblings('[data-theme-swatch]').val(cssColorToHex(v)); applyTheme(); SillyTavern.getContext().saveSettingsDebounced(); });
    $('#cr_body').on('input', '[data-theme-swatch]', function () { const k = String($(this).data('theme-swatch')), h = String($(this).val() ?? ''); getSettings().theme[k] = h; $(this).siblings('[data-theme-key]').val(h); applyTheme(); SillyTavern.getContext().saveSettingsDebounced(); });
    $('#cr_body').on('click', '[data-theme-reset]', function () { const k = String($(this).data('theme-reset')); getSettings().theme[k] = DEFAULT_THEME[k]; const $w = $(this).closest('.cr-theme-input-wrap'); $w.find('[data-theme-key]').val(DEFAULT_THEME[k]); $w.find('[data-theme-swatch]').val(cssColorToHex(DEFAULT_THEME[k])); applyTheme(); SillyTavern.getContext().saveSettingsDebounced(); });

    const refreshTabCounter = () => {
        const ctx = SillyTavern.getContext(), loreBook = getTabLoreBookName();
        if (loreBook) {
            const entries = Object.values(loreBookCache.get(loreBook)?.entries || {});
            $('#cr_count').text(`${entries.filter(r => getDisplayItem('lore', makeLoreKey(loreBook, r.uid)).cfg.enabled).length} / ${entries.length}`);
        } else {
            const chars = (ctx.characters || []).filter(c => c && c.avatar);
            let en = chars.filter(c => getDisplayItem('char', c.avatar).cfg.enabled).length, tot = chars.length;
            if (uiState.tab === 'chat' || uiState.tab === 'scenario') {
                for (const b of getSettings().pinnedLorebooks) for (const r of Object.values(loreBookCache.get(b)?.entries || {})) {
                    const e = getDisplayItem('lore', makeLoreKey(b, r.uid));
                    if (e.cfg.enabled || e.source === 'override') { tot++; if (e.cfg.enabled) en++; }
                }
            }
            $('#cr_count').text(`${en} / ${tot}`);
        }
    };

    $('#cr_body').on('click', '.cr-card-row .cr-state-btn, .cr-card-row .cr-reset-override-btn', function () {
        const $row = $(this).closest('.cr-card-row'), kind = String($row.data('kind')), key = String($row.data('key')), action = String($(this).data('action'));
        if (action === 'reset-override') {
            const entry = resetItemOverride(kind, key);
            syncListRowUi($row, kind, key, entry);
            $row.find('.cr-controls').replaceWith(buildControlsHtml(entry.cfg, kind));
            autoSizeAllSelects($row); refreshTabCounter(); return;
        }
        const entry = writeDisplayItem(kind, key, cfg => { cfg.enabled = (action === 'enable'); });
        syncListRowUi($row, kind, key, entry); refreshTabCounter();
    });

    let pressTimer = null, longPressFired = false, pressStartX = 0, pressStartY = 0;
    $('#cr_body').on('click', '.cr-gallery-gear', function (e) { e.stopPropagation(); const $c = $(this).closest('.cr-gallery-card'); openItemPopover(String($c.data('kind')), String($c.data('key')), $c[0]); });
    $('#cr_body').on('pointerdown', '.cr-gallery-card', function (e) {
        if ($(e.target).closest('.cr-gallery-gear').length || (e.button !== 0 && e.pointerType === 'mouse')) return;
        clearTimeout(pressTimer); longPressFired = false; pressStartX = e.clientX; pressStartY = e.clientY;
        const el = this, kind = String($(el).data('kind')), key = String($(el).data('key'));
        pressTimer = setTimeout(() => { longPressFired = true; openItemPopover(kind, key, el); }, 500);
    });
    $('#cr_body').on('pointermove', '.cr-gallery-card', function (e) { if (pressTimer && Math.hypot(e.clientX - pressStartX, e.clientY - pressStartY) > 8) { clearTimeout(pressTimer); pressTimer = null; } });
    $('#cr_body').on('pointerup pointercancel pointerleave', '.cr-gallery-card', () => { clearTimeout(pressTimer); pressTimer = null; });
    $('#cr_body').on('contextmenu', '.cr-gallery-card', function (e) {
        e.preventDefault(); clearTimeout(pressTimer); pressTimer = null;
        if (!longPressFired) openItemPopover(String($(this).data('kind')), String($(this).data('key')), this);
    });
    $('#cr_body').on('click', '.cr-gallery-card', function (e) {
        if ($(e.target).closest('.cr-gallery-gear').length) return;
        if (longPressFired) { longPressFired = false; return; }
        const kind = String($(this).data('kind')), key = String($(this).data('key'));
        const cur = getDisplayItem(kind, key), entry = writeDisplayItem(kind, key, c => { c.enabled = !cur.cfg.enabled; });
        const $card = $(this);
        $card.toggleClass('is-enabled', entry.cfg.enabled).toggleClass('is-disabled', !entry.cfg.enabled);
        updateCardChips($card, kind, key, entry);
        if ($('#cr_card_popover').hasClass('cr-open') && uiState.popoverItem?.kind === kind && uiState.popoverItem?.key === key) {
            syncPopoverUi($('#cr_card_popover'), kind, key, entry);
        }
        refreshTabCounter();
    });

    function handleControlUpdate(el, kind, key) {
        if (!key) return;
        const prop = String($(el).data('prop')), rawVal = $(el).val();
        const entry = writeDisplayItem(kind, key, (c) => {
            if (prop === 'depth' || prop === 'order' || prop === 'trigger') {
                let n = Number.parseInt(rawVal, 10); if (!Number.isFinite(n)) n = 0;
                if (prop === 'trigger') n = Math.min(100, Math.max(0, n)); else n = Math.max(0, n);
                c[prop] = n;
            } else {
                c[prop] = String(rawVal ?? '');
                if (prop === 'field' && c.field === 'custom_combo' && (!Array.isArray(c.customCombo) || !c.customCombo.length)) {
                    c.customCombo = [...(getSettings().defaultPlacement?.customCombo || DEFAULT_COMBO)];
                }
            }
        });
        const $scope = $(el).closest('.cr-controls');
        if (prop === 'position') $scope.find('.cr-ctrl-depth').toggleClass('cr-hidden', !entry.cfg.position.startsWith('at_depth_'));
        else if (prop === 'strategy') $scope.find('.cr-ctrl-keywords').toggleClass('cr-hidden', entry.cfg.strategy !== 'keyword');
        else if (prop === 'field') {
            const isCombo = entry.cfg.field === 'custom_combo';
            $scope.find('.cr-ctrl-combo').toggleClass('cr-hidden', !isCombo);
            if (isCombo) $scope.find('.cr-ctrl-combo').html(`<span class="cr-combo-tray-label">Fields:</span>${buildComboPillsHtml(entry.cfg.customCombo)}`);
        }
        if (el.tagName === 'SELECT') autoSizeSelect(el);

        if (uiState.viewMode === 'gallery') {
            const $c = getVisualCardEl(kind, key); if ($c.length) updateCardChips($c, kind, key, entry);
            if ($('#cr_card_popover').hasClass('cr-open') && uiState.popoverItem?.key === key) { syncPopoverUi($('#cr_card_popover'), kind, key, entry); clampPopoverInBounds($('#cr_card_popover')); }
        } else {
            const $r = $(el).closest('.cr-card-row'); if ($r.length) syncListRowUi($r, kind, key, entry);
        }
    }

    function handleComboToggle(btnEl, kind, key) {
        if (!key || kind !== 'char') return;
        const fieldKey = String($(btnEl).data('combo-field'));
        const entry = writeDisplayItem(kind, key, (c) => {
            const cur = Array.isArray(c.customCombo) ? c.customCombo : (getSettings().defaultPlacement?.customCombo || DEFAULT_COMBO);
            const set = new Set(cur); if (set.has(fieldKey)) set.delete(fieldKey); else set.add(fieldKey);
            c.customCombo = normalizeComboArray([...set]);
        });
        const activeSet = new Set(normalizeComboArray(entry.cfg.customCombo));
        $(btnEl).closest('.cr-ctrl-combo').find('[data-combo-field]').each(function () { $(this).toggleClass('cr-active', activeSet.has(String($(this).data('combo-field')))); });
        if (uiState.viewMode === 'gallery') {
            const $c = getVisualCardEl(kind, key); if ($c.length) updateCardChips($c, kind, key, entry);
            if ($('#cr_card_popover').hasClass('cr-open') && uiState.popoverItem?.key === key) syncPopoverUi($('#cr_card_popover'), kind, key, entry);
        } else {
            const $r = $(btnEl).closest('.cr-card-row'); if ($r.length) syncListRowUi($r, kind, key, entry);
        }
    }

    $('#cr_body').on('change input', '.cr-card-row [data-prop]', function () { const $r = $(this).closest('.cr-card-row'); handleControlUpdate(this, String($r.data('kind')), String($r.data('key'))); });
    $('#cr_body').on('click', '.cr-card-row [data-combo-field]', function () { const $r = $(this).closest('.cr-card-row'); handleComboToggle(this, String($r.data('kind')), String($r.data('key'))); });

    $('#cr_card_popover').on('click', '#cr_popover_close', closeCardPopover);
    $('#cr_card_popover').on('click', '#cr_pop_reset_ovr', function () {
        if (!uiState.popoverItem) return;
        const { kind, key } = uiState.popoverItem, entry = resetItemOverride(kind, key), $pop = $('#cr_card_popover');
        syncPopoverUi($pop, kind, key, entry);
        $pop.find('.cr-controls').replaceWith(buildControlsHtml(entry.cfg, kind));
        autoSizeAllSelects($pop); clampPopoverInBounds($pop);
        const $c = getVisualCardEl(kind, key);
        if ($c.length) { $c.toggleClass('is-enabled', entry.cfg.enabled).toggleClass('is-disabled', !entry.cfg.enabled); updateCardChips($c, kind, key, entry); }
        refreshTabCounter();
    });
    $('#cr_card_popover').on('click', '[data-pop-action]', function () {
        if (!uiState.popoverItem) return;
        const { kind, key } = uiState.popoverItem, entry = writeDisplayItem(kind, key, c => { c.enabled = ($(this).data('pop-action') === 'enable'); });
        syncPopoverUi($('#cr_card_popover'), kind, key, entry);
        const $c = getVisualCardEl(kind, key);
        if ($c.length) { $c.toggleClass('is-enabled', entry.cfg.enabled).toggleClass('is-disabled', !entry.cfg.enabled); updateCardChips($c, kind, key, entry); }
        refreshTabCounter();
    });
    $('#cr_card_popover').on('change input', '[data-prop]', function () { if (uiState.popoverItem) handleControlUpdate(this, uiState.popoverItem.kind, uiState.popoverItem.key); });
    $('#cr_card_popover').on('click', '[data-combo-field]', function () { if (uiState.popoverItem) handleComboToggle(this, uiState.popoverItem.kind, uiState.popoverItem.key); });

    // Custom image upload / removal for Lorebook entries
    $('#cr_card_popover').on('click', '#cr_pop_lore_img_btn', () => $('#cr_pop_lore_file').trigger('click'));
    $('#cr_card_popover').on('change', '#cr_pop_lore_file', async function () {
        const file = this.files?.[0];
        if (!file || uiState.popoverItem?.kind !== 'lore') return;
        const wiKey = uiState.popoverItem.key;
        try {
            const dataUrl = await compressImageFile(file, 480);
            getSettings().loreImages[wiKey] = dataUrl;
            SillyTavern.getContext().saveSettingsDebounced();
            $('#cr_pop_lore_img_del').removeClass('cr-hidden');
            $('#cr_pop_lore_img_btn').html('<i class="fa-solid fa-image"></i> Change Image');
            renderRecallerPanel();
        } catch (err) { toastr?.error?.(err.message, 'Character Recaller'); }
    });
    $('#cr_card_popover').on('click', '#cr_pop_lore_img_del', () => {
        if (uiState.popoverItem?.kind !== 'lore') return;
        delete getSettings().loreImages[uiState.popoverItem.key];
        SillyTavern.getContext().saveSettingsDebounced();
        renderRecallerPanel();
    });

    $(document).on('pointerdown', (e) => {
        const $t = $(e.target);
        if ($('#cr_inline_dialog').hasClass('cr-open')) { if (!$t.closest('#cr_inline_dialog').length) closeInlineDialog(); return; }
        if ($('#cr_lore_picker_modal').hasClass('cr-open')) { if (!$t.closest('#cr_lore_picker_modal, #cr_add_lore_tab').length) closeLorePickerModal(); return; }
        if ($('#cr_preset_editor_modal').hasClass('cr-open')) { if (!$t.closest('#cr_preset_editor_modal').length) closePresetEditorModal(); return; }
        if ($('#cr_macros_modal').hasClass('cr-open')) { if (!$t.closest('#cr_macros_modal, #cr_macros_btn').length) closeMacrosModal(); return; }
        if ($('#cr_active_list_popover').hasClass('cr-open')) { if (!$t.closest('#cr_active_list_popover, #cr_floating_launcher').length) closeActiveListPopover(); return; }
        if (uiState.popoverItem) {
            const $c = $t.closest('.cr-gallery-card');
            const same = $c.length && $c.data('kind') === uiState.popoverItem.kind && String($c.data('key')) === uiState.popoverItem.key;
            if (!$t.closest('#cr_card_popover, .cr-gallery-gear').length && !same) closeCardPopover();
            return;
        }
        if ($('#cr_floating_panel').hasClass('cr-open') && getSettings().closeOnOutsideClick) {
            if (!$t.closest('#cr_floating_panel, #cr_floating_launcher, #cm_open_recaller, #cr_wand_btn').length) closeRecallerPanel();
        }
    });

    $(document).on('keydown', (e) => {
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
    const ctx = globalThis.SillyTavern?.getContext?.();
    if (!ctx) return;
    const handler = (_args, value) => {
        const a = String(value ?? '').trim().toLowerCase();
        if (a === 'open' || a === 'show') openRecallerPanel(); else if (a === 'close' || a === 'hide') closeRecallerPanel(); else toggleRecallerPanel();
        return '';
    };
    try {
        if (ctx.SlashCommandParser?.addCommandObject && ctx.SlashCommand?.fromProps) {
            ctx.SlashCommandParser.addCommandObject(ctx.SlashCommand.fromProps({ name: 'recaller', callback: handler, helpString: 'Opens, closes, or toggles Character Recaller.' }));
            slashRegistered = true;
        } else if (typeof ctx.registerSlashCommand === 'function') {
            ctx.registerSlashCommand('recaller', handler, [], 'Opens, closes, or toggles Character Recaller.');
            slashRegistered = true;
        }
    } catch (err) { console.warn('[Character Recaller] Could not register /recaller:', err); }
}

function addWandMenuButton() {
    if (!$('#extensionsMenu').length || $('#cr_wand_btn').length) return;
    const $item = $(`<div id="cr_wand_btn" class="list-group-item flex-container flexGap5" title="Open Character Recaller"><div class="fa-solid fa-users extensionsMenuExtensionButton"></div><span>Character Recaller</span></div>`);
    $item.on('click', () => { $('#extensionsMenu').hide(); toggleRecallerPanel(); });
    $('#extensionsMenu').append($item);
}

jQuery(() => {
    pruneLegacyEntries();
    registerCardMacros();
    registerWorldInfoHook();
    registerSlashCommands();

    const ctx = SillyTavern.getContext();
    if (ctx.eventSource && ctx.event_types?.APP_READY) {
        ctx.eventSource.once(ctx.event_types.APP_READY, async () => {
            registerCardMacros(); registerWorldInfoHook(); installActivatedEntriesGuard(); registerSlashCommands(); addWandMenuButton();
            const pinned = getSettings().pinnedLorebooks;
            if (pinned.length) await ensureLorebooksCached(pinned);
            updateLauncherBadge();
        });
    }
    if (ctx.eventSource && ctx.event_types?.CHAT_CHANGED) {
        ctx.eventSource.on(ctx.event_types.CHAT_CHANGED, () => {
            uiState.page = 1; updateLauncherBadge();
            if ($('#cr_floating_panel').hasClass('cr-open')) renderRecallerPanel();
        });
    }

    const settings = getSettings(), { saveSettingsDebounced } = ctx;
    const html = `
        <div id="character_recaller_settings" class="character-recaller-settings">
            <div class="inline-drawer">
                <div class="inline-drawer-toggle inline-drawer-header"><b>Character Recaller</b><div class="inline-drawer-icon fa-solid fa-circle-chevron-down down"></div></div>
                <div class="inline-drawer-content">
                    <button type="button" id="cm_open_recaller" class="menu_button marginBot5" style="width:100%;"><i class="fa-solid fa-users"></i>&nbsp; Open Character Recaller</button>
                    <label class="checkbox_label marginBot5" for="cm_enabled"><input id="cm_enabled" type="checkbox" /><span>Enable Character Recaller</span></label>
                    <label class="checkbox_label marginBot5" for="cm_show_fab"><input id="cm_show_fab" type="checkbox" /><span>Show floating quick-open button</span></label>
                    <div class="flex-container flexFlowColumn marginTop5"><label for="cm_missing_mode">When character or field is missing</label><select id="cm_missing_mode" class="text_pole"><option value="empty">Output nothing (silent)</option><option value="placeholder">Show [Missing card: Name]</option></select></div>
                    <small class="marginTop5" style="display:block; opacity:0.78; line-height:1.4;">Custom combos, lorebooks, placement, card size, theme &amp; reset options are inside <b>⚙ Settings</b> in Character Recaller.<br/><b>Command:</b> <code>/recaller</code></small>
                </div>
            </div>
        </div>
    `;

    ($('#extensions_settings2').length ? $('#extensions_settings2') : $('#extensions_settings')).append(html);
    $('#cm_open_recaller').on('click', openRecallerPanel);
    $('#cm_enabled').prop('checked', Boolean(settings.enabled)).on('change', function () {
        settings.enabled = $(this).prop('checked'); applyFloatingButtonVisibility(); saveSettingsDebounced();
        if ($('#cr_floating_panel').hasClass('cr-open')) renderRecallerPanel();
    });
    $('#cm_show_fab').prop('checked', Boolean(settings.showFloatingButton)).on('change', function () { settings.showFloatingButton = $(this).prop('checked'); applyFloatingButtonVisibility(); saveSettingsDebounced(); });
    $('#cm_missing_mode').val(settings.missingMode).on('change', function () { settings.missingMode = String($(this).val()); saveSettingsDebounced(); });

    setupFloatingLauncher();
    addWandMenuButton();
});
