const MODULE_NAME = 'character_recaller';
const LEGACY_MODULE_NAME = 'card_macros';

const DEFAULT_THEME = {
    srcChat: '#4caf7d',
    srcScenario: '#4d9eff',
    srcPreset: '#b06cff',
    srcOverride: '#f5b041',
    bg: 'rgba(10, 10, 14, 0.94)',
    text: '#e2e2e6',
    muted: 'rgb(176, 176, 176)',
    accent: 'rgb(24, 71, 255)',
    accentDim: 'rgba(0, 51, 255, 0.4)',
    accentBg: 'rgba(98, 160, 234, 0.08)',
    headerBg: 'rgba(255, 255, 255, 0.04)',
    inputBg: 'rgba(0, 0, 0, 0.30)',
    danger: '#ff5c5c',
    border: '2px solid rgba(255, 255, 255, 0.09)',
    radius: '10px',
    blur: 'blur(14px)',
    font: 'system-ui, sans-serif',
};

const DEFAULT_COMBO = ['description', 'personality'];

const DEFAULT_PLACEMENT = {
    strategy: 'constant',
    position: 'before_char',
    depth: 4,
    order: 100,
    trigger: 100,
    field: 'description',
    customCombo: [...DEFAULT_COMBO],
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
    { key: 'bg', label: 'Background', isColor: true },
{ key: 'text', label: 'Text', isColor: true },
{ key: 'muted', label: 'Muted Text', isColor: true },
{ key: 'accent', label: 'Accent', isColor: true },
{ key: 'accentDim', label: 'Accent Dim', isColor: true },
{ key: 'accentBg', label: 'Accent BG', isColor: true },
{ key: 'headerBg', label: 'Header BG', isColor: true },
{ key: 'inputBg', label: 'Input BG', isColor: true },
{ key: 'danger', label: 'Disabled / Danger Color', isColor: true },
{ key: 'blur', label: 'Blur', isColor: false },
{ key: 'border', label: 'Border', isColor: false },
{ key: 'radius', label: 'Corner Radius', isColor: false },
{ key: 'font', label: 'Font Family', isColor: false },
];

const DEFAULT_SETTINGS = {
    enabled: true,
    showFloatingButton: true,
    floatingButtonPos: null,
    missingMode: 'empty',
    defaultField: 'description',
        defaultMacroCombo: [...DEFAULT_COMBO],
            replaceCharMacro: true,
            replaceUserMacro: true,
            defaultViewMode: 'remember',
                lastViewMode: 'list',
                imageQuality: 'thumbnail',
                galleryCardSize: 126,
                animationsEnabled: true,
                pageSizeMode: '25',
                pageSizeCustom: 25,
                panelSize: 'default',
                dragMode: 'disabled',
                closeOnOutsideClick: false,
                defaultPlacement: { ...DEFAULT_PLACEMENT, customCombo: [...DEFAULT_COMBO] },
                    chats: {},
                    scenarios: {},
                    presets: [],
                    chatPresets: {},
                    scenarioPresets: {},
                    theme: { ...DEFAULT_THEME },
};

const FIELD_ALIASES = {
    name: 'name',
    description: 'description',
    desc: 'description',
    personality: 'personality',
    pers: 'personality',
    scenario: 'scenario',
    scen: 'scenario',
    first_mes: 'first_mes',
    first_message: 'first_mes',
    first: 'first_mes',
    greeting: 'first_mes',
    mes_example: 'mes_example',
    examples: 'mes_example',
    example: 'mes_example',
    dialogue: 'mes_example',
    creator_notes: 'creator_notes',
    creatorcomment: 'creator_notes',
    notes: 'creator_notes',
    system_prompt: 'system_prompt',
    system: 'system_prompt',
    post_history_instructions: 'post_history_instructions',
    phi: 'post_history_instructions',
    jailbreak: 'post_history_instructions',
    tags: 'tags',
    custom: 'custom_combo',
    custom_combo: 'custom_combo',
    description_personality: 'description_personality',
    desc_pers: 'description_personality',
    all: 'all',
    profile: 'all',
    summary: 'all',
};

const POSITION_OPTIONS = [
    { value: 'before_char', label: '↑ Char' },
{ value: 'after_char', label: '↓ Char' },
{ value: 'before_em', label: '↑ EM' },
{ value: 'after_em', label: '↓ EM' },
{ value: 'before_an', label: '↑ AN' },
{ value: 'after_an', label: '↓ AN' },
{ value: 'at_depth_system', label: '@D ⚙️ System' },
{ value: 'at_depth_user', label: '@D 👤 User' },
{ value: 'at_depth_assistant', label: '@D 🤖 Assistant' },
];

const POSITION_TO_WI = {
    before_char: { position: 0, role: 0 },
    after_char: { position: 1, role: 0 },
    before_an: { position: 2, role: 0 },
    after_an: { position: 3, role: 0 },
    at_depth_system: { position: 4, role: 0 },
    at_depth_user: { position: 4, role: 1 },
    at_depth_assistant: { position: 4, role: 2 },
    before_em: { position: 5, role: 0 },
    after_em: { position: 6, role: 0 },
};

const FIELD_OPTIONS = [
    { value: 'default', label: 'Default' },
{ value: 'description', label: 'Description' },
{ value: 'personality', label: 'Personality' },
{ value: 'scenario', label: 'Scenario' },
{ value: 'all', label: 'Full Profile' },
{ value: 'mes_example', label: 'Examples' },
{ value: 'custom_combo', label: 'Custom Combo' },
];

const DEFAULT_VIEW_BUTTONS = [
    { value: 'remember', label: 'Remember last' },
{ value: 'list', label: 'List' },
{ value: 'gallery', label: 'Gallery' },
];

const PANEL_SIZE_BUTTONS = [
    { value: 'default', label: 'Default' },
{ value: 'expanded', label: 'Expanded' },
];

const DRAG_MODE_BUTTONS = [
    { value: 'enabled', label: 'Enabled' },
{ value: 'desktop', label: 'Desktop only' },
{ value: 'mobile', label: 'Mobile only' },
{ value: 'disabled', label: 'Disabled' },
];

const IMAGE_QUALITY_BUTTONS = [
    { value: 'thumbnail', label: 'Thumbnails' },
{ value: 'full', label: 'Full PNG' },
];

const PAGE_SIZE_BUTTONS = [
    { value: '25', label: '25' },
{ value: '50', label: '50' },
{ value: '100', label: '100' },
{ value: '200', label: '200' },
{ value: 'all', label: 'All' },
{ value: 'custom', label: 'Custom' },
];

const DEFAULT_MACRO_FIELD_BUTTONS = [
    { value: 'description', label: 'Description' },
{ value: 'personality', label: 'Personality' },
{ value: 'scenario', label: 'Scenario' },
{ value: 'all', label: 'Full Profile' },
{ value: 'custom_combo', label: 'Custom Combo' },
];

let macrosRegistered = false;
let slashRegistered = false;
let wiHookRegistered = false;
let inlineDialogCallback = null;
const activeStack = new Set();

const uiState = {
    tab: 'chat',
    viewMode: 'list',
    showTheme: false,
    search: '',
    filter: 'all',
    presetSearch: '',
    presetCharFilter: '',
    page: 1,
    editingPresetId: null,
    editorPresetId: null,
    editorDescMode: 'preview',
    editorImageDraft: '',
    popoverAvatar: null,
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
    if (!ctx) {
        return {
            ...DEFAULT_SETTINGS,
            defaultMacroCombo: [...DEFAULT_COMBO],
                defaultPlacement: { ...DEFAULT_PLACEMENT, customCombo: [...DEFAULT_COMBO] },
                    theme: { ...DEFAULT_THEME },
                    chats: {}, scenarios: {}, presets: [], chatPresets: {}, scenarioPresets: {},
        };
    }

    if (!ctx.extensionSettings[MODULE_NAME]) {
        const legacy = ctx.extensionSettings[LEGACY_MODULE_NAME];
        ctx.extensionSettings[MODULE_NAME] = legacy ? { ...legacy } : {};
    }

    const store = ctx.extensionSettings[MODULE_NAME];
    if (store.dragMode === undefined && store.allowPanelDrag !== undefined) {
        store.dragMode = store.allowPanelDrag ? 'enabled' : 'disabled';
    }
    for (const [key, val] of Object.entries(DEFAULT_SETTINGS)) {
        if (store[key] === undefined) {
            if (key === 'theme') store[key] = { ...DEFAULT_THEME };
            else if (key === 'defaultPlacement') store[key] = { ...DEFAULT_PLACEMENT, customCombo: [...DEFAULT_COMBO] };
            else if (key === 'defaultMacroCombo') store[key] = [...DEFAULT_COMBO];
            else if (key === 'chats' || key === 'scenarios' || key === 'chatPresets' || key === 'scenarioPresets') store[key] = {};
            else if (key === 'presets') store[key] = [];
            else store[key] = val;
        }
    }
    if (store.injectionEnabled !== undefined && store.enabled === undefined) store.enabled = Boolean(store.injectionEnabled);
    if (store.viewMode && !store.lastViewMode) store.lastViewMode = store.viewMode;
    store.chats ??= {};
    store.scenarios ??= {};
    store.presets ??= [];
    store.chatPresets ??= {};
    store.scenarioPresets ??= {};
    if (!Array.isArray(store.defaultMacroCombo)) store.defaultMacroCombo = [...DEFAULT_COMBO];
    store.defaultPlacement ??= {};
    for (const [k, v] of Object.entries(DEFAULT_PLACEMENT)) {
        if (store.defaultPlacement[k] === undefined) store.defaultPlacement[k] = k === 'customCombo' ? [...DEFAULT_COMBO] : v;
    }
    if (!Array.isArray(store.defaultPlacement.customCombo)) store.defaultPlacement.customCombo = [...DEFAULT_COMBO];
    store.theme ??= {};
    if (store.theme.srcChat === undefined && store.theme.success !== undefined) store.theme.srcChat = store.theme.success;
    for (const [k, v] of Object.entries(DEFAULT_THEME)) {
        if (store.theme[k] === undefined) store.theme[k] = v;
    }
    return store;
}

function getPresetColor(preset) {
    const c = String(preset?.color ?? '').trim();
    return c || getSettings().theme.srcPreset || DEFAULT_THEME.srcPreset;
}

function getUniquePresetName(rawName, excludeId = null) {
    const base = String(rawName ?? '').trim() || 'Group Preset';
    const existing = new Set(getSettings().presets.filter(p => p.id !== excludeId).map(p => String(p.name ?? '').trim().toLowerCase()));
    if (!existing.has(base.toLowerCase())) return base;
    let n = 2;
    while (existing.has(`${base} (${n})`.toLowerCase())) n++;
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
    if (mode === 'desktop') return !isMobileDevice();
    if (mode === 'mobile') return isMobileDevice();
    return false;
}

function getEffectivePageSize() {
    const settings = getSettings();
    const mode = String(settings.pageSizeMode || '25');
    if (mode === 'all') return Infinity;
    if (mode === 'custom') {
        const n = Number.parseInt(settings.pageSizeCustom, 10);
        return Number.isFinite(n) && n >= 1 ? n : 25;
    }
    const n = Number.parseInt(mode, 10);
    return Number.isFinite(n) && n >= 1 ? n : 25;
}

function pruneLegacyEntries() {
    const ctx = globalThis.SillyTavern?.getContext?.();
    if (!ctx) return;
    const settings = getSettings();
    let changed = false;

    const migrateDepField = (obj) => {
        if (!obj || obj.field !== 'description_personality') return;
        obj.field = 'custom_combo';
        if (!Array.isArray(obj.customCombo) || !obj.customCombo.length) obj.customCombo = [...DEFAULT_COMBO];
        changed = true;
    };

    if (settings.defaultField === 'description_personality') {
        settings.defaultField = 'custom_combo';
        settings.defaultMacroCombo = [...DEFAULT_COMBO];
        changed = true;
    }
    migrateDepField(settings.defaultPlacement);

    for (const [scenAv, map] of Object.entries(settings.scenarios)) {
        if (!map || typeof map !== 'object') { delete settings.scenarios[scenAv]; changed = true; continue; }
        for (const [av, entry] of Object.entries(map)) {
            if (!entry || !entry.enabled) { delete map[av]; changed = true; }
            else migrateDepField(entry);
        }
        if (!Object.keys(map).length) { delete settings.scenarios[scenAv]; changed = true; }
    }

    for (const map of Object.values(settings.chats)) {
        if (!map || typeof map !== 'object') continue;
        for (const entry of Object.values(map)) migrateDepField(entry);
    }

    for (const p of settings.presets) {
        if (!p?.entries || typeof p.entries !== 'object') continue;
        for (const [av, entry] of Object.entries(p.entries)) {
            if (!entry || !entry.enabled) { delete p.entries[av]; changed = true; }
            else migrateDepField(entry);
        }
    }

    if (changed) ctx.saveSettingsDebounced?.();
}

function getCurrentScenarioAvatar() {
    const ctx = globalThis.SillyTavern?.getContext?.();
    if (!ctx || ctx.characterId == null) return null;
    return ctx.characters?.[ctx.characterId]?.avatar || null;
}

function getCurrentChatKey() {
    const ctx = globalThis.SillyTavern?.getContext?.();
    if (!ctx) return null;
    const chatId = ctx.getCurrentChatId?.();
    if (!chatId) return null;

    const integrity = ctx.chatMetadata?.integrity;
    if (integrity && typeof integrity === 'string') {
        const key = `integrity:${integrity}`;
        const legacyKey = `chatid:${chatId}`;
        const settings = getSettings();
        let migrated = false;
        if (!settings.chats[key] && settings.chats[legacyKey]) { settings.chats[key] = settings.chats[legacyKey]; delete settings.chats[legacyKey]; migrated = true; }
        if (!settings.chatPresets[key] && settings.chatPresets[legacyKey]) { settings.chatPresets[key] = settings.chatPresets[legacyKey]; delete settings.chatPresets[legacyKey]; migrated = true; }
        if (migrated) ctx.saveSettingsDebounced();
        return key;
    }
    return `chatid:${chatId}`;
}

function escapeHtml(str) {
    return String(str ?? '')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function renderSafeMarkdown(raw) {
    let text = escapeHtml(String(raw ?? '').trim());
    if (!text) return '';
    const tokens = [];
    text = text.replace(/`([^`\n]+)`/g, (_, code) => `\u0000${tokens.push(`<code>${code}</code>`) - 1}\u0000`);
    text = text.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
    text = text.replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>');
    text = text.replace(/__([^_\n]+)__/g, '<strong>$1</strong>');
    text = text.replace(/\*([^*\n]+)\*/g, '<em>$1</em>');
    text = text.replace(/~~([^~\n]+)~~/g, '<del>$1</del>');

    const lines = text.split('\n');
    const out = [];
    let inList = false;
    for (const line of lines) {
        const hMatch = line.match(/^(#{1,3})\s+(.+)$/);
        const liMatch = line.match(/^\s*[-*]\s+(.+)$/);
        const bqMatch = line.match(/^&gt;\s?(.*)$/);
        if (liMatch) {
            if (!inList) { out.push('<ul>'); inList = true; }
            out.push(`<li>${liMatch[1]}</li>`);
        } else {
            if (inList) { out.push('</ul>'); inList = false; }
            if (hMatch) out.push(`<h${hMatch[1].length + 2}>${hMatch[2]}</h${hMatch[1].length + 2}>`);
            else if (bqMatch) out.push(`<blockquote>${bqMatch[1]}</blockquote>`);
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
    if (rgb) {
        const toHex = n => Math.min(255, Math.max(0, Number(n))).toString(16).padStart(2, '0');
        return `#${toHex(rgb[1])}${toHex(rgb[2])}${toHex(rgb[3])}`;
    }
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
    return `
    <button type="button" id="${escapeHtml(id)}" class="cr-check-row${checked ? ' is-checked' : ''}" role="checkbox" aria-checked="${checked ? 'true' : 'false'}" data-setting-toggle="${escapeHtml(settingKey)}">
    <span class="cr-circle-check"><i class="fa-solid fa-check"></i></span>
    <span>${labelHtml}</span>
    </button>
    `;
}

function applyTheme() {
    const settings = getSettings();
    const theme = settings.theme;
    const cardSize = Math.min(400, Math.max(60, Number.parseInt(settings.galleryCardSize, 10) || 126));
    const vars = {
        '--cr-src-chat': theme.srcChat, '--cr-src-scenario': theme.srcScenario,
        '--cr-src-preset': theme.srcPreset, '--cr-src-override': theme.srcOverride,
        '--cr-bg': theme.bg, '--cr-text': theme.text, '--cr-muted': theme.muted,
        '--cr-accent': theme.accent, '--cr-accent-dim': theme.accentDim, '--cr-accent-bg': theme.accentBg,
        '--cr-header-bg': theme.headerBg, '--cr-input-bg': theme.inputBg, '--cr-danger': theme.danger,
        '--cr-border': theme.border, '--cr-radius': theme.radius, '--cr-blur': theme.blur,
        '--cr-font': theme.font, '--cr-card-size': `${cardSize}px`,
    };
    const selectors = ['#cr_floating_panel', '#cr_floating_launcher', '#cr_card_popover', '#cr_active_list_popover', '#cr_macros_modal', '#cr_inline_dialog', '#cr_preset_editor_modal'];
    for (const selector of selectors) {
        const el = document.querySelector(selector);
        if (!el) continue;
        for (const [prop, val] of Object.entries(vars)) el.style.setProperty(prop, String(val));
        el.classList.toggle('cr-no-anim', !settings.animationsEnabled);
    }
}

function applyPanelLayout({ recenter = false } = {}) {
    const $panel = $('#cr_floating_panel');
    if (!$panel.length) return;
    const settings = getSettings();
    const expanded = settings.panelSize === 'expanded';
    const draggable = isDragEnabledNow();
    $panel.toggleClass('is-expanded', expanded);

    if (!draggable) {
        $panel.removeClass('is-draggable').css({ left: '', top: '', width: '', height: '' });
        return;
    }

    const wasDraggable = $panel.hasClass('is-draggable');
    if (recenter || !wasDraggable || !$panel[0].style.left) {
        $panel.removeClass('is-draggable').css({ left: '', top: '', width: '', height: '' });
        if ($panel.hasClass('cr-open')) {
            const rect = $panel[0].getBoundingClientRect();
            const w = Math.min(rect.width, window.innerWidth - 16);
            const h = Math.min(rect.height, window.innerHeight - 16);
            const left = Math.max(8, Math.round((window.innerWidth - w) / 2));
            const top = Math.max(8, Math.round((window.innerHeight - h) / 2));
            $panel.addClass('is-draggable').css({ left: `${left}px`, top: `${top}px`, width: `${Math.round(w)}px`, height: `${Math.round(h)}px` });
        } else {
            $panel.addClass('is-draggable');
        }
    } else {
        clampPanelInBounds();
    }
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
    let left = rect.left;
    let top = rect.top;
    if (left + rect.width > window.innerWidth - 10) left = Math.max(10, window.innerWidth - rect.width - 10);
    if (top + rect.height > window.innerHeight - 10) top = Math.max(10, window.innerHeight - rect.height - 10);
    if (left !== rect.left || top !== rect.top) $pop.css({ left: `${left}px`, top: `${top}px` });
}

function applyFloatingButtonPosition() {
    const settings = getSettings();
    const $btn = $('#cr_floating_launcher');
    if (!$btn.length) return;
    const btnW = $btn.outerWidth() || 42, btnH = $btn.outerHeight() || 42, pad = 6;
    const pos = settings.floatingButtonPos;
    if (!pos) { $btn.css({ left: 'auto', top: 'auto', right: '16px', bottom: '260px' }); return; }

    let left = pos.anchorX === 'right' && typeof pos.right === 'number'
    ? window.innerWidth - pos.right - btnW : (typeof pos.left === 'number' ? pos.left : window.innerWidth - 16 - btnW);
    let top = pos.anchorY === 'bottom' && typeof pos.bottom === 'number'
    ? window.innerHeight - pos.bottom - btnH : (typeof pos.top === 'number' ? pos.top : window.innerHeight - 260 - btnH);

    left = Math.min(Math.max(pad, window.innerWidth - btnW - pad), Math.max(pad, left));
    top = Math.min(Math.max(pad, window.innerHeight - btnH - pad), Math.max(pad, top));
    $btn.css({ right: 'auto', bottom: 'auto', left: `${left}px`, top: `${top}px` });
}

// ---------- Effective Resolution + Multi-Source Tracking + Auto-Revert ----------

function defaultEntryConfig() {
    const dp = getSettings().defaultPlacement || DEFAULT_PLACEMENT;
    return {
        enabled: false,
        strategy: dp.strategy || 'constant',
        keywords: '',
        position: dp.position || 'before_char',
        depth: Number.isFinite(Number(dp.depth)) ? Number(dp.depth) : 4,
                        order: Number.isFinite(Number(dp.order)) ? Number(dp.order) : 100,
                        trigger: Number.isFinite(Number(dp.trigger)) ? Number(dp.trigger) : 100,
                        field: 'default',
                        customCombo: [...(dp.customCombo || DEFAULT_COMBO)],
    };
}

function configsEqual(a, b) {
    if (!a || !b) return false;
    const norm = c => {
        const strat = c.strategy || 'constant';
        const pos = c.position || 'before_char';
        const fld = c.field || 'default';
        return {
            enabled: Boolean(c.enabled),
                        strategy: strat,
                        keywords: strat === 'keyword' ? String(c.keywords ?? '').trim() : '',
                        position: pos,
                        depth: pos.startsWith('at_depth_') ? (Number.parseInt(c.depth, 10) || 0) : 0,
                        order: Number.parseInt(c.order, 10) || 0,
                        trigger: Number.parseInt(c.trigger, 10) || 0,
                        field: fld,
                        combo: fld === 'custom_combo' ? normalizeComboArray(c.customCombo).join(',') : '',
        };
    };
    const na = norm(a), nb = norm(b);
    return (
        na.enabled === nb.enabled && na.strategy === nb.strategy && na.keywords === nb.keywords &&
        na.position === nb.position && na.depth === nb.depth && na.order === nb.order &&
        na.trigger === nb.trigger && na.field === nb.field && na.combo === nb.combo
    );
}

function getLinkedPresets(scope, key) {
    const settings = getSettings();
    const ids = scope === 'chat' ? (key ? (settings.chatPresets?.[key] || []) : []) : (key ? (settings.scenarioPresets?.[key] || []) : []);
    if (!Array.isArray(ids) || !ids.length) return [];
    return ids.map(id => settings.presets.find(p => p.id === id)).filter(Boolean);
}

function collectBaseSources(avatar) {
    const settings = getSettings();
    const chatKey = getCurrentChatKey();
    const scenarioAvatar = getCurrentScenarioAvatar();
    const sources = [];

    const scenRaw = scenarioAvatar ? settings.scenarios?.[scenarioAvatar]?.[avatar] : null;
    if (scenRaw && scenRaw.enabled) {
        sources.push({ type: 'scenario', label: 'Scenario', color: settings.theme.srcScenario || DEFAULT_THEME.srcScenario, presetId: null, presetName: null, cfg: { ...defaultEntryConfig(), ...scenRaw } });
    }

    const seenPresets = new Set();
    for (const preset of getLinkedPresets('chat', chatKey)) {
        seenPresets.add(preset.id);
        const raw = preset.entries?.[avatar];
        if (raw && raw.enabled) sources.push({ type: 'preset', label: `Preset: ${preset.name}`, color: getPresetColor(preset), presetId: preset.id, presetName: preset.name, cfg: { ...defaultEntryConfig(), ...raw } });
    }
    for (const preset of getLinkedPresets('scenario', scenarioAvatar)) {
        if (seenPresets.has(preset.id)) continue;
        const raw = preset.entries?.[avatar];
        if (raw && raw.enabled) sources.push({ type: 'preset', label: `Preset: ${preset.name}`, color: getPresetColor(preset), presetId: preset.id, presetName: preset.name, cfg: { ...defaultEntryConfig(), ...raw } });
    }
    return sources;
}

function resolveEffectiveChatEntry(avatar) {
    const settings = getSettings();
    const chatKey = getCurrentChatKey();
    const chatRaw = chatKey ? (settings.chats?.[chatKey]?.[avatar] || null) : null;
    const baseSources = collectBaseSources(avatar);
    const topBase = baseSources[0] || null;
    const hasBase = Boolean(topBase);

    if (chatRaw) {
        const cfg = { ...defaultEntryConfig(), ...chatRaw };
        if (hasBase && !configsEqual(cfg, topBase.cfg)) {
            return { cfg, source: 'override', sourceColor: settings.theme.srcOverride || DEFAULT_THEME.srcOverride, presetName: topBase.presetName, baseSources, hasChatOverride: true, hasBase: true };
        }
        if (hasBase && configsEqual(cfg, topBase.cfg)) {
            return { cfg: { ...topBase.cfg }, source: topBase.type, sourceColor: topBase.color, presetName: topBase.presetName, baseSources, hasChatOverride: false, hasBase: true };
        }
        if (cfg.enabled) {
            return { cfg, source: 'chat', sourceColor: settings.theme.srcChat || DEFAULT_THEME.srcChat, presetName: null, baseSources: [], hasChatOverride: true, hasBase: false };
        }
        return { cfg: defaultEntryConfig(), source: 'none', sourceColor: null, presetName: null, baseSources: [], hasChatOverride: false, hasBase: false };
    }

    if (topBase) {
        return { cfg: { ...topBase.cfg }, source: topBase.type, sourceColor: topBase.color, presetName: topBase.presetName, baseSources, hasChatOverride: false, hasBase: true };
    }
    return { cfg: defaultEntryConfig(), source: 'none', sourceColor: null, presetName: null, baseSources: [], hasChatOverride: false, hasBase: false };
}

function getEffectiveActiveCast() {
    const ctx = globalThis.SillyTavern?.getContext?.();
    const settings = getSettings();
    if (!ctx || !settings.enabled) return [];

    const chatKey = getCurrentChatKey();
    const scenarioAvatar = getCurrentScenarioAvatar();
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
        active.push({ avatar, name: readRawField(c, 'name') || avatar, char: c, ...entry });
    }
    return active.sort((a, b) => a.name.localeCompare(b.name));
}

function getActiveSessionGroups() {
    const active = getEffectiveActiveCast();
    const groups = [];
    const chatItems = active.filter(item => item.source === 'chat' || item.source === 'override');
    const scenarioItems = active.filter(item => item.source === 'scenario');
    const presetItems = active.filter(item => item.source === 'preset');

    if (chatItems.length) groups.push({ title: 'This Chat', cls: 'is-chat', color: '', items: chatItems });
    if (scenarioItems.length) groups.push({ title: 'This Scenario', cls: 'is-scenario', color: '', items: scenarioItems });
    if (presetItems.length) {
        const byPreset = new Map();
        for (const item of presetItems) {
            const pName = item.presetName || 'Preset';
            if (!byPreset.has(pName)) byPreset.set(pName, { color: item.sourceColor, items: [] });
            byPreset.get(pName).items.push(item);
        }
        for (const [pName, data] of byPreset.entries()) groups.push({ title: `Preset: ${pName}`, cls: 'is-preset', color: data.color || '', items: data.items });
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
    const settings = getSettings();
    const $btn = $('#cr_floating_launcher');
    if (!$btn.length) return;
    $btn.toggleClass('cr-hidden', !settings.enabled || !settings.showFloatingButton);
    applyFloatingButtonPosition();
    updateLauncherBadge();
}

function togglePresetLink(scope, key, presetId) {
    if (!key || !presetId) return;
    const settings = getSettings();
    const store = scope === 'chat' ? settings.chatPresets : settings.scenarioPresets;
    store[key] ??= [];
    const idx = store[key].indexOf(presetId);
    if (idx === -1) store[key].push(presetId);
    else store[key].splice(idx, 1);
    if (!store[key].length) delete store[key];
    SillyTavern.getContext().saveSettingsDebounced();
    updateLauncherBadge();
}

function isPresetLinked(scope, key, presetId) {
    if (!key || !presetId) return false;
    const settings = getSettings();
    const store = scope === 'chat' ? settings.chatPresets : settings.scenarioPresets;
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
    const padLeft = parseFloat(style.paddingLeft) || 7;
    const padRight = parseFloat(style.paddingRight) || 20;
    const borderX = (parseFloat(style.borderLeftWidth) || 0) + (parseFloat(style.borderRightWidth) || 0);
    selectEl.style.width = `${Math.ceil(textWidth + padLeft + padRight + borderX + 8)}px`;
}

function autoSizeAllSelects(root) { $(root).find('select.cr-autosize').each(function () { autoSizeSelect(this); }); }

function getSourceClass(source) {
    if (source === 'chat') return 'src-chat';
    if (source === 'scenario') return 'src-scenario';
    if (source === 'preset') return 'src-preset';
    if (source === 'override') return 'src-override';
    return 'src-none';
}

function getItemColorStyle(entry) { return entry?.source === 'preset' && entry.sourceColor ? `--cr-item-color:${entry.sourceColor};` : ''; }

function getSortRank(entry) {
    if (uiState.tab === 'chat') {
        if (entry.source === 'chat' && entry.cfg.enabled) return 0;
        if (entry.source === 'scenario' && entry.cfg.enabled) return 1;
        if (entry.source === 'preset' && entry.cfg.enabled) return 2;
        if (entry.source === 'override' && entry.cfg.enabled) return 3;
        if (entry.source === 'override' && !entry.cfg.enabled) return 4;
        return 5;
    }
    return entry.cfg.enabled ? 0 : 5;
}

// ---------- Read-Only Character Card Access & Combo Resolution ----------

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
        case 'tags': {
            const tags = data.tags ?? char.tags;
            return Array.isArray(tags) ? tags.join(', ') : String(tags ?? '');
        }
        default: return '';
    }
}

function findCharacter(characters, rawQuery) {
    const query = String(rawQuery ?? '').trim();
    if (!query || !Array.isArray(characters)) return null;
    const lower = query.toLowerCase();
    const stripPng = s => String(s ?? '').replace(/\.png$/i, '').toLowerCase();
    return (
        characters.find(c => readRawField(c, 'name') === query) ||
        characters.find(c => readRawField(c, 'name').toLowerCase() === lower) ||
        characters.find(c => String(c?.avatar ?? '').toLowerCase() === lower) ||
        characters.find(c => stripPng(c?.avatar) === stripPng(query)) ||
        null
    );
}

function formatComboFields(char, rawFieldKeys) {
    const keys = normalizeComboArray(rawFieldKeys);
    if (!keys.length) return '';
    if (keys.length === 1) return readRawField(char, keys[0]);

    const parts = [];
    for (const k of keys) {
        const meta = COMBO_FIELDS.find(f => f.key === k);
        const val = readRawField(char, k).trim();
        if (!val || !meta) continue;
        parts.push((k === 'name' || k === 'tags') ? `${meta.heading}: ${val}` : `${meta.heading}:\n${val}`);
    }
    return parts.join('\n\n');
}

function resolveCardContent(char, rawField, ctx, settings, customCombo = null) {
    const rawStr = String(rawField ?? settings.defaultField).trim().toLowerCase();
    const charName = readRawField(char, 'name') || String(char.avatar ?? '');

    // Inline "+" macro combo support (e.g., {{cardfield::Amy Rose::pers+scen+examples}})
    if (rawStr.includes('+')) {
        const inlineKeys = rawStr.split('+').map(s => FIELD_ALIASES[s.trim()]).filter(Boolean);
        if (!inlineKeys.length) return null;
        const guardKey = `${String(char.avatar || charName)}::${inlineKeys.join('+')}`;
        if (activeStack.has(guardKey)) return '';
        activeStack.add(guardKey);
        try {
            let output = formatComboFields(char, inlineKeys);
            if (settings.replaceCharMacro && charName) output = output.replace(/\{\{char\}\}/gi, charName);
            if (settings.replaceUserMacro) output = output.replace(/\{\{user\}\}/gi, String(ctx.name1 ?? 'User'));
            return output;
        } finally {
            activeStack.delete(guardKey);
        }
    }

    const fieldKey = FIELD_ALIASES[rawStr];
    if (!fieldKey) return null;

    const guardKey = `${String(char.avatar || charName)}::${fieldKey}`;
    if (activeStack.has(guardKey)) return '';

    activeStack.add(guardKey);
    try {
        let output = '';
        if (fieldKey === 'custom_combo') {
            output = formatComboFields(char, customCombo || settings.defaultMacroCombo);
        } else if (fieldKey === 'description_personality') {
            output = formatComboFields(char, ['description', 'personality']);
        } else if (fieldKey === 'all') {
            output = formatComboFields(char, ['name', 'description', 'personality', 'scenario']);
        } else {
            output = readRawField(char, fieldKey);
        }

        if (settings.replaceCharMacro && charName) output = output.replace(/\{\{char\}\}/gi, charName);
        if (settings.replaceUserMacro) output = output.replace(/\{\{user\}\}/gi, String(ctx.name1 ?? 'User'));
        return output;
    } finally {
        activeStack.delete(guardKey);
    }
}

function resolveCardMacro(rawName, rawField) {
    const ctx = globalThis.SillyTavern?.getContext?.();
    const settings = getSettings();
    if (!settings.enabled) return '';
    const query = String(rawName ?? '').trim();
    if (!ctx || !query) return '';

    const char = findCharacter(ctx.characters, query);
    if (!char) {
        console.warn(`[Character Recaller] Character not found: "${query}"`);
        return settings.missingMode === 'placeholder' ? `[Missing card: ${query}]` : '';
    }

    const content = resolveCardContent(char, rawField, ctx, settings, settings.defaultMacroCombo);
    if (content === null) {
        console.warn(`[Character Recaller] Unknown field "${rawField}" for "${query}"`);
        return settings.missingMode === 'placeholder' ? `[Unknown field: ${rawField}]` : '';
    }
    return content;
}

function registerCardMacros() {
    if (macrosRegistered) return;
    const ctx = globalThis.SillyTavern?.getContext?.();
    const macros = ctx?.macros;
    if (!macros?.register) return;

    const category = macros.category?.CHARACTER ?? macros.category?.UTILITY;
    macros.register('card', {
        description: 'Inserts a character card field from your library (read-only) using the default field setting.',
                    category,
                    unnamedArgs: [{ name: 'character', description: 'Character name or avatar filename' }],
                    handler: ({ unnamedArgs }) => resolveCardMacro(unnamedArgs[0], getSettings().defaultField),
    });
    macros.register('cardfield', {
        description: 'Inserts a specific field (or + combo) from a character card in your library (read-only).',
                    category,
                    unnamedArgs: [
                        { name: 'character', description: 'Character name or avatar filename' },
                        { name: 'field', description: 'Field or + combo (e.g., personality, pers+scen+examples, all, custom)' },
                    ],
                    handler: ({ unnamedArgs }) => resolveCardMacro(unnamedArgs[0], unnamedArgs[1]),
    });
    macrosRegistered = true;
}

// ---------- Native World Info Prompt Injection ----------

function buildVirtualLoreEntries() {
    const ctx = globalThis.SillyTavern?.getContext?.();
    if (!ctx) return [];
    const settings = getSettings();
    if (!settings.enabled) return [];

    const activeCast = getEffectiveActiveCast();
    const entries = [];

    for (const { avatar, name, char, cfg, source } of activeCast) {
        const useDefault = !cfg.field || cfg.field === 'default';
        const fieldKey = useDefault ? (settings.defaultPlacement?.field || settings.defaultField) : cfg.field;
        const comboList = useDefault
        ? (settings.defaultPlacement?.customCombo || settings.defaultMacroCombo)
        : (cfg.customCombo || settings.defaultPlacement?.customCombo);
        const content = resolveCardContent(char, fieldKey, ctx, settings, comboList);

        if (!content || !content.trim()) {
            console.warn(`[Character Recaller] Skipping "${name}" (${source}): field "${fieldKey}" is empty.`);
            continue;
        }

        const posSpec = POSITION_TO_WI[cfg.position] || POSITION_TO_WI.before_char;
        const isKeyword = cfg.strategy === 'keyword';
        const keys = isKeyword ? String(cfg.keywords ?? '').split(',').map(k => k.trim()).filter(Boolean) : [];
        const uid = hashStringToUid(avatar);
        const parsedProb = Number.parseInt(cfg.trigger, 10);
        const probability = Number.isFinite(parsedProb) ? Math.min(100, Math.max(0, parsedProb)) : 100;
        const parsedOrder = Number.parseInt(cfg.order, 10);
        const order = Number.isFinite(parsedOrder) ? Math.max(0, parsedOrder) : 100;
        const parsedDepth = Number.parseInt(cfg.depth, 10);
        const depth = Number.isFinite(parsedDepth) ? Math.max(0, parsedDepth) : 4;

        entries.push({
            uid, key: keys, keysecondary: [], comment: `[Character Recaller:${source}] ${name}`,
            content, constant: !isKeyword, vectorized: false, selective: false, selectiveLogic: 0,
            addMemo: true, order, position: posSpec.position, disable: false, ignoreBudget: false,
            excludeRecursion: false, preventRecursion: false, delayUntilRecursion: false,
            probability, useProbability: true, depth, role: posSpec.role, group: '',
            groupOverride: false, groupWeight: 100, scanDepth: null, caseSensitive: null,
            matchWholeWords: null, useGroupScoring: null, automationId: '',
            sticky: 0, cooldown: 0, delay: 0, displayIndex: uid, world: '', _crVirtual: true,
        });
    }
    return entries;
}

function registerWorldInfoHook() {
    if (wiHookRegistered) return;
    const ctx = globalThis.SillyTavern?.getContext?.();
    const evt = ctx?.event_types?.WORLDINFO_ENTRIES_LOADED;
    if (!ctx?.eventSource || !evt) return;

    ctx.eventSource.on(evt, (data) => {
        if (!data || typeof data !== 'object') return;
        if (!Array.isArray(data.chatLore)) data.chatLore = [];
        for (let i = data.chatLore.length - 1; i >= 0; i--) {
            if (data.chatLore[i]?._crVirtual) data.chatLore.splice(i, 1);
        }
        const virtualEntries = buildVirtualLoreEntries();
        if (virtualEntries.length) {
            data.chatLore.push(...virtualEntries);
            console.info(`[Character Recaller] Injected ${virtualEntries.length} character(s) into chatLore.`);
        }
    });
    wiHookRegistered = true;
}

// ---------- Tab-Aware Entry Read / Write / Auto-Revert / Reset ----------

function getTabEntryMap(tab, createIfMissing = false) {
    const settings = getSettings();
    if (tab === 'chat') {
        const key = getCurrentChatKey();
        if (!key) return null;
        if (!settings.chats[key] && createIfMissing) settings.chats[key] = {};
        return settings.chats[key] || null;
    }
    if (tab === 'scenario') {
        const scenarioAvatar = getCurrentScenarioAvatar();
        if (!scenarioAvatar) return null;
        if (!settings.scenarios[scenarioAvatar] && createIfMissing) settings.scenarios[scenarioAvatar] = {};
        return settings.scenarios[scenarioAvatar] || null;
    }
    if (!uiState.editingPresetId) return null;
    const preset = settings.presets.find(p => p.id === uiState.editingPresetId);
    return preset ? preset.entries : null;
}

function getDisplayEntry(avatar) {
    if (uiState.tab === 'chat') return resolveEffectiveChatEntry(avatar);

    if (uiState.tab === 'scenario') {
        const stored = getTabEntryMap('scenario', false)?.[avatar];
        if (stored && stored.enabled) {
            return { cfg: { ...defaultEntryConfig(), ...stored }, source: 'scenario', sourceColor: null, presetName: null, baseSources: [], hasChatOverride: false, hasBase: false };
        }
        return { cfg: defaultEntryConfig(), source: 'none', sourceColor: null, presetName: null, baseSources: [], hasChatOverride: false, hasBase: false };
    }

    const editingPreset = getSettings().presets.find(p => p.id === uiState.editingPresetId);
    const stored = getTabEntryMap('presets', false)?.[avatar];
    if (stored && stored.enabled) {
        return { cfg: { ...defaultEntryConfig(), ...stored }, source: 'preset', sourceColor: editingPreset ? getPresetColor(editingPreset) : null, presetName: editingPreset?.name || null, baseSources: [], hasChatOverride: false, hasBase: false };
    }
    return { cfg: defaultEntryConfig(), source: 'none', sourceColor: editingPreset ? getPresetColor(editingPreset) : null, presetName: null, baseSources: [], hasChatOverride: false, hasBase: false };
}

function cleanupEmptyMapIfNeeded(tab, key) {
    const settings = getSettings();
    if (tab === 'chat' && key && settings.chats[key] && !Object.keys(settings.chats[key]).length) delete settings.chats[key];
    else if (tab === 'scenario' && key && settings.scenarios[key] && !Object.keys(settings.scenarios[key]).length) delete settings.scenarios[key];
}

function writeDisplayEntry(avatar, updater) {
    const map = getTabEntryMap(uiState.tab, true);
    if (!map) return getDisplayEntry(avatar);

    if (!map[avatar]) {
        const baseCfg = getDisplayEntry(avatar).cfg;
        map[avatar] = { ...baseCfg, customCombo: [...(baseCfg.customCombo || DEFAULT_COMBO)] };
    }
    updater(map[avatar]);

    if (uiState.tab === 'chat') {
        const baseSources = collectBaseSources(avatar);
        const topBase = baseSources[0] || null;
        if (topBase && configsEqual(map[avatar], topBase.cfg)) {
            delete map[avatar];
            cleanupEmptyMapIfNeeded('chat', getCurrentChatKey());
        } else if (!topBase && !map[avatar].enabled) {
            delete map[avatar];
            cleanupEmptyMapIfNeeded('chat', getCurrentChatKey());
        }
    } else if (!map[avatar].enabled) {
        delete map[avatar];
        if (uiState.tab === 'scenario') cleanupEmptyMapIfNeeded('scenario', getCurrentScenarioAvatar());
    }

    SillyTavern.getContext().saveSettingsDebounced();
    updateLauncherBadge();
    return getDisplayEntry(avatar);
}

function resetChatOverride(avatar) {
    const map = getTabEntryMap('chat', false);
    if (!map || !Object.prototype.hasOwnProperty.call(map, avatar)) return getDisplayEntry(avatar);
    delete map[avatar];
    cleanupEmptyMapIfNeeded('chat', getCurrentChatKey());
    SillyTavern.getContext().saveSettingsDebounced();
    updateLauncherBadge();
    return getDisplayEntry(avatar);
}

function getCurrentTabEnabledCount(characters) {
    if (uiState.tab === 'chat') return getEffectiveActiveCast().length;
    let count = 0;
    for (const c of characters) if (c?.avatar && getDisplayEntry(c.avatar).cfg.enabled) count++;
    return count;
}

function canResetEntry(entry) { return uiState.tab === 'chat' && entry.hasChatOverride && entry.hasBase; }

function buildSourceTagHtml(entry, isCurrentCard) {
    const parts = [];
    if (uiState.tab === 'chat') {
        if (entry.source === 'chat' && entry.cfg.enabled) parts.push('<span class="cr-source-tag is-chat">Chat</span>');
        else if (entry.source === 'scenario') parts.push('<span class="cr-source-tag is-scenario">Scenario</span>');
        else if (entry.source === 'preset') {
            const label = entry.presetName ? `Preset: ${entry.presetName}` : 'Preset';
            parts.push(`<span class="cr-source-tag is-preset">${escapeHtml(label)}</span>`);
        } else if (entry.source === 'override') parts.push('<span class="cr-source-tag is-override">Override</span>');
    }
    if (isCurrentCard) parts.push('<span class="cr-source-tag">Current</span>');
    return parts.join('');
}

function buildOverridingSourcesHtml(entry) {
    if (uiState.tab !== 'chat' || entry.source !== 'override' || !entry.baseSources?.length) return '';
    const pills = entry.baseSources.map((src, idx) =>
    `<span class="cr-ovr-src-pill" style="--cr-pill-color:${escapeHtml(src.color)};" title="${idx === 0 ? 'Reset reverts to this source' : 'Also includes this card'}">${escapeHtml(src.label)}</span>`,
    ).join('');
    return `<div class="cr-overriding-box"><span class="cr-overriding-label">Overriding:</span>${pills}</div>`;
}

function buildComboPillsHtml(selectedKeys, attrName = 'data-combo-field') {
    const active = new Set(normalizeComboArray(selectedKeys));
    return COMBO_FIELDS.map(f =>
    `<button type="button" class="cr-combo-pill${active.has(f.key) ? ' cr-active' : ''}" ${attrName}="${escapeHtml(f.key)}">${escapeHtml(f.short)}</button>`,
    ).join('');
}

function buildControlsHtml(cfg) {
    const isAtDepth = cfg.position.startsWith('at_depth_');
    const isKeyword = cfg.strategy === 'keyword';
    const isCombo = cfg.field === 'custom_combo';
    const comboKeys = cfg.customCombo || getSettings().defaultPlacement?.customCombo || DEFAULT_COMBO;

    const posOptionsHtml = POSITION_OPTIONS.map(opt =>
    `<option value="${opt.value}"${cfg.position === opt.value ? ' selected' : ''}>${escapeHtml(opt.label)}</option>`,
    ).join('');

    const fieldOptionsHtml = FIELD_OPTIONS.map(opt =>
    `<option value="${opt.value}"${cfg.field === opt.value ? ' selected' : ''}>${escapeHtml(opt.label)}</option>`,
    ).join('');

    return `
    <div class="cr-controls">
    <div class="cr-ctrl">
    <label>Strategy</label>
    <select class="cr-autosize" data-prop="strategy">
    <option value="constant"${cfg.strategy === 'constant' ? ' selected' : ''}>🔵 Constant</option>
    <option value="keyword"${cfg.strategy === 'keyword' ? ' selected' : ''}>🟢 Keyword</option>
    </select>
    </div>
    <div class="cr-ctrl">
    <label>Position</label>
    <select class="cr-autosize" data-prop="position">${posOptionsHtml}</select>
    </div>
    <div class="cr-ctrl cr-ctrl-depth${isAtDepth ? '' : ' cr-hidden'}">
    <label>Depth</label>
    <input type="number" min="0" max="1000" data-prop="depth" value="${escapeHtml(cfg.depth)}" />
    </div>
    <div class="cr-ctrl">
    <label>Order</label>
    <input class="cr-num-wide" type="number" min="0" step="1" data-prop="order" value="${escapeHtml(cfg.order)}" />
    </div>
    <div class="cr-ctrl">
    <label>Trigger %</label>
    <input type="number" min="0" max="100" step="1" data-prop="trigger" value="${escapeHtml(cfg.trigger)}" />
    </div>
    <div class="cr-ctrl">
    <label>Field</label>
    <select class="cr-autosize" data-prop="field">${fieldOptionsHtml}</select>
    </div>
    <div class="cr-combo-tray cr-ctrl-combo${isCombo ? '' : ' cr-hidden'}">
    <span class="cr-combo-tray-label">Fields:</span>
    ${buildComboPillsHtml(comboKeys)}
    </div>
    <div class="cr-ctrl cr-ctrl-keywords${isKeyword ? '' : ' cr-hidden'}">
    <label>Keywords (comma-separated, empty = won't trigger)</label>
    <input type="text" data-prop="keywords" placeholder="e.g., Rias, Gremory" value="${escapeHtml(cfg.keywords)}" />
    </div>
    </div>
    `;
}

// ---------- Popovers / Modals ----------

function closeCardPopover() { uiState.popoverAvatar = null; $('#cr_card_popover').removeClass('cr-open'); }
function closeActiveListPopover() { $('#cr_active_list_popover').removeClass('cr-open'); $('#cr_floating_launcher').removeClass('cr-suppress-tooltip'); }
function closeMacrosModal() { $('#cr_macros_modal').removeClass('cr-open'); }
function closeInlineDialog() { inlineDialogCallback = null; $('#cr_inline_dialog').removeClass('cr-open'); }
function closePresetEditorModal() { uiState.editorPresetId = null; $('#cr_preset_editor_modal').removeClass('cr-open'); }

function openInlineDialog({ title, message = '', inputValue = null, placeholder = '', confirmLabel = 'OK', danger = false, onConfirm }) {
    const $dlg = $('#cr_inline_dialog');
    inlineDialogCallback = onConfirm;
    $dlg.find('#cr_dlg_title').text(title);
    $dlg.find('#cr_dlg_msg').text(message).toggleClass('cr-hidden', !message);
    const $input = $dlg.find('#cr_dlg_input');
    if (inputValue !== null) $input.removeClass('cr-hidden').attr('placeholder', placeholder).val(inputValue);
    else $input.addClass('cr-hidden');
    $dlg.find('#cr_dlg_ok').text(confirmLabel).toggleClass('cr-danger-solid-btn', Boolean(danger)).toggleClass('cr-accent-btn', !danger);
    $dlg.addClass('cr-open');
    applyTheme();
    if (inputValue !== null) setTimeout(() => { $input[0].focus(); $input[0].select(); }, 10);
    else setTimeout(() => $dlg.find('#cr_dlg_ok')[0].focus(), 10);
}

function doubleConfirmDialog({ title, firstMessage, secondMessage, confirmLabel = 'Yes, Clear', onConfirmed }) {
    openInlineDialog({
        title, message: firstMessage, confirmLabel: 'Continue', danger: true,
        onConfirm: () => openInlineDialog({ title: 'Final Confirmation', message: secondMessage, confirmLabel, danger: true, onConfirm: onConfirmed }),
    });
}

function compressImageFile(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onerror = () => reject(new Error('Failed to read file'));
        reader.onload = () => {
            const img = new Image();
            img.onerror = () => reject(new Error('Invalid image file'));
            img.onload = () => {
                const maxDim = 640;
                let w = img.width, h = img.height;
                if (w > maxDim || h > maxDim) {
                    const scale = maxDim / Math.max(w, h);
                    w = Math.round(w * scale);
                    h = Math.round(h * scale);
                }
                const canvas = document.createElement('canvas');
                canvas.width = w; canvas.height = h;
                canvas.getContext('2d').drawImage(img, 0, 0, w, h);
                resolve(canvas.toDataURL('image/jpeg', 0.84));
            };
            img.src = String(reader.result);
        };
        reader.readAsDataURL(file);
    });
}

function renderPresetEditorDescSection(descText) {
    const $wrap = $('#cr_pe_desc_wrap');
    if (!$wrap.length) return;
    if (uiState.editorDescMode === 'edit') {
        $wrap.html(`<textarea id="cr_pe_desc_input" class="cr-md-textarea" placeholder="Write a description (supports **bold**, *italic*, - lists, # headings, [links](https://...))..."></textarea>`);
        $('#cr_pe_desc_input').val(descText);
        $('#cr_pe_desc_toggle').text('Preview');
    } else {
        const rendered = renderSafeMarkdown(descText);
        $wrap.html(`<div class="cr-md-box cr-md">${rendered || '<span style="opacity:0.5;">No description. Click Edit to add one.</span>'}</div>`);
        $('#cr_pe_desc_toggle').text('Edit');
    }
}

function openPresetEditorModal(presetId) {
    const preset = getSettings().presets.find(p => p.id === presetId);
    if (!preset) return;
    closeCardPopover(); closeMacrosModal(); closeInlineDialog();

    uiState.editorPresetId = presetId;
    uiState.editorImageDraft = String(preset.customImage ?? '');
    const currentDesc = String(preset.description ?? '');
    uiState.editorDescMode = currentDesc.trim() ? 'preview' : 'edit';
    const currentColor = getPresetColor(preset);

    const $modal = $('#cr_preset_editor_modal');
    $modal.css('border-color', currentColor);
    $modal.html(`
    <div class="cr-header" style="cursor:default;">
    <div class="cr-title-wrap"><i class="fa-solid fa-pen cr-title-icon" style="color:${escapeHtml(currentColor)};"></i><span class="cr-title">Edit Preset</span></div>
    <button type="button" id="cr_pe_close" class="cr-icon-btn cr-close-btn" title="Close">✕</button>
    </div>
    <div class="cr-modal-body">
    <div class="cr-theme-row"><label for="cr_pe_name">Preset Name</label><input id="cr_pe_name" class="cr-dialog-input" type="text" placeholder="Group Preset" /></div>
    <div class="cr-theme-row">
    <label>Preset Color</label>
    <div class="cr-theme-input-wrap">
    <input type="color" id="cr_pe_color_swatch" class="cr-color-swatch" value="${escapeHtml(cssColorToHex(currentColor))}" />
    <input type="text" id="cr_pe_color_text" class="cr-theme-text" value="${escapeHtml(preset.color || '')}" placeholder="Using global Preset color (${escapeHtml(getSettings().theme.srcPreset)})" />
    <button type="button" id="cr_pe_color_reset" class="cr-theme-reset-btn" title="Reset to global Preset color">↺</button>
    </div>
    </div>
    <div class="cr-theme-row">
    <label>Custom Cover Image (replaces avatar grid)</label>
    <div id="cr_pe_cover_preview" class="cr-preset-cover-preview"></div>
    <div style="display:flex; flex-wrap:wrap; gap:6px; align-items:center;">
    <input id="cr_pe_file" type="file" accept="image/*" class="cr-hidden" />
    <button type="button" id="cr_pe_upload_btn" class="cr-pill-btn"><i class="fa-solid fa-upload"></i> Upload Image</button>
    <button type="button" id="cr_pe_img_remove" class="cr-pill-btn cr-danger-btn"><i class="fa-solid fa-xmark"></i> Remove</button>
    </div>
    <input id="cr_pe_img_url" class="cr-theme-text" type="text" placeholder="Or paste image URL (https://...)" />
    </div>
    <div class="cr-theme-row">
    <div style="display:flex; align-items:center; justify-content:space-between;">
    <label style="font-size:0.72em; letter-spacing:0.5px; text-transform:uppercase; color:var(--cr-muted);">Description (Markdown)</label>
    <button type="button" id="cr_pe_desc_toggle" class="cr-pill-btn" style="height:24px; padding:2px 9px; font-size:0.76em;"></button>
    </div>
    <div id="cr_pe_desc_wrap"></div>
    </div>
    </div>
    <div class="cr-modal-footer">
    <button type="button" id="cr_pe_cancel" class="cr-pill-btn">Cancel</button>
    <button type="button" id="cr_pe_save" class="cr-accent-btn">Save Changes</button>
    </div>
    `).addClass('cr-open');

    applyTheme();
    $('#cr_pe_name').val(preset.name);
    let descDraft = currentDesc;

    const refreshCoverPreview = () => {
        const $prev = $('#cr_pe_cover_preview');
        const src = String(uiState.editorImageDraft ?? '').trim();
        if (src) $prev.html(`<img src="${escapeHtml(src)}" alt="Preset cover" onerror="this.parentElement.textContent='Image failed to load';" />`);
        else $prev.text('Using character avatar grid');
        $('#cr_pe_img_remove').prop('disabled', !src);
    };

    if (!uiState.editorImageDraft.startsWith('data:')) $('#cr_pe_img_url').val(uiState.editorImageDraft);
    refreshCoverPreview();
    renderPresetEditorDescSection(descDraft);

    const syncEditorColor = (val) => {
        const effective = String(val ?? '').trim() || getSettings().theme.srcPreset;
        $modal.css('border-color', effective);
        $modal.find('.cr-title-icon').css('color', effective);
    };

    $('#cr_pe_color_swatch').on('input', function () { const hex = String($(this).val()); $('#cr_pe_color_text').val(hex); syncEditorColor(hex); });
    $('#cr_pe_color_text').on('input change', function () { const val = String($(this).val() ?? ''); if (val.trim()) $('#cr_pe_color_swatch').val(cssColorToHex(val)); syncEditorColor(val); });
    $('#cr_pe_color_reset').on('click', () => { $('#cr_pe_color_text').val(''); $('#cr_pe_color_swatch').val(cssColorToHex(getSettings().theme.srcPreset)); syncEditorColor(''); });
    $('#cr_pe_upload_btn').on('click', () => $('#cr_pe_file').trigger('click'));
    $('#cr_pe_file').on('change', async function () {
        const file = this.files?.[0];
        if (!file) return;
        try {
            uiState.editorImageDraft = await compressImageFile(file);
            $('#cr_pe_img_url').val('');
            refreshCoverPreview();
        } catch (err) {
            toastr?.error?.(err.message || 'Could not load image.', 'Character Recaller');
        }
    });
    $('#cr_pe_img_url').on('input change', function () {
        const url = String($(this).val() ?? '').trim();
        if (url) uiState.editorImageDraft = url;
        else if (!uiState.editorImageDraft.startsWith('data:')) uiState.editorImageDraft = '';
        refreshCoverPreview();
    });
    $('#cr_pe_img_remove').on('click', () => { uiState.editorImageDraft = ''; $('#cr_pe_img_url').val(''); $('#cr_pe_file').val(''); refreshCoverPreview(); });
    $('#cr_pe_desc_toggle').on('click', () => {
        if (uiState.editorDescMode === 'edit') { descDraft = String($('#cr_pe_desc_input').val() ?? ''); uiState.editorDescMode = 'preview'; }
        else uiState.editorDescMode = 'edit';
        renderPresetEditorDescSection(descDraft);
    });
    $('#cr_pe_close, #cr_pe_cancel').on('click', closePresetEditorModal);
    $('#cr_pe_save').on('click', () => {
        if (uiState.editorDescMode === 'edit') descDraft = String($('#cr_pe_desc_input').val() ?? '');
        const rawName = String($('#cr_pe_name').val() ?? '').trim() || 'Group Preset';
        preset.name = getUniquePresetName(rawName, preset.id);
        preset.color = String($('#cr_pe_color_text').val() ?? '').trim();
        preset.customImage = String(uiState.editorImageDraft ?? '').trim();
        preset.description = descDraft;
        SillyTavern.getContext().saveSettingsDebounced();
        closePresetEditorModal();
        updateLauncherBadge();
        renderRecallerPanel();
    });
}

function openActiveListPopover() {
    const $pop = $('#cr_active_list_popover'), $btn = $('#cr_floating_launcher');
    if (!$pop.length || !$btn.length) return;
    $btn.addClass('cr-suppress-tooltip');
    const groups = getActiveSessionGroups();
    const bodyHtml = !groups.length
    ? '<div style="font-size:0.82em; color:var(--cr-muted); padding:4px 0;">No characters enabled for this session.</div>'
    : groups.map(g => {
        const rows = g.items.map(({ name, cfg }) => {
            const posLabel = cfg.position.startsWith('at_depth_') ? `@D${cfg.depth}` : (POSITION_OPTIONS.find(p => p.value === cfg.position)?.label || '');
            return `<div class="cr-active-row"><span class="cr-active-dot ${cfg.strategy === 'keyword' ? 'is-keyword' : 'is-constant'}"></span><span class="cr-active-name">${escapeHtml(name)}</span><span class="cr-active-pos">${escapeHtml(posLabel)}</span></div>`;
        }).join('');
        const styleAttr = g.color ? ` style="--cr-item-color:${escapeHtml(g.color)};"` : '';
        return `<div><div class="cr-active-section-title ${g.cls}"${styleAttr}>${escapeHtml(g.title)}</div>${rows}</div>`;
    }).join('');

    $pop.html(`<div class="cr-popover-head" style="padding-bottom:6px;"><span class="cr-popover-title">Active Characters</span><button type="button" class="cr-icon-btn cr-close-btn" id="cr_active_list_close" style="width:24px;height:24px;font-size:0.8em;" title="Close">✕</button></div>${bodyHtml}`).addClass('cr-open');
    applyTheme();

    const btnRect = $btn[0].getBoundingClientRect(), popRect = $pop[0].getBoundingClientRect();
    let left = btnRect.left - popRect.width - 10;
    if (left < 10) left = Math.min(window.innerWidth - popRect.width - 10, btnRect.right + 10);
    let top = Math.max(10, Math.min(window.innerHeight - popRect.height - 10, btnRect.top + (btnRect.height / 2) - (popRect.height / 2)));
    $pop.css({ left: `${left}px`, top: `${top}px` });
}

function openMacrosModal() { closeCardPopover(); closeInlineDialog(); closePresetEditorModal(); applyTheme(); $('#cr_macros_modal').addClass('cr-open'); }

function syncListRowUi($row, avatar, entry) {
    const activeAvatar = getCurrentScenarioAvatar() || '';
    const customColor = entry.source === 'preset' && entry.sourceColor ? entry.sourceColor : '';
    $row.removeClass('src-chat src-scenario src-preset src-override src-none').addClass(getSourceClass(entry.source))
    .toggleClass('is-enabled', entry.cfg.enabled).toggleClass('is-disabled', !entry.cfg.enabled);
    if (customColor) $row[0].style.setProperty('--cr-item-color', customColor);
    else $row[0].style.removeProperty('--cr-item-color');

    $row.find('.cr-tags-slot').html(buildSourceTagHtml(entry, avatar === activeAvatar));
    $row.find('.cr-reset-override-btn').toggleClass('cr-hidden', !canResetEntry(entry));

    const ovrHtml = buildOverridingSourcesHtml(entry);
    const $existingOvr = $row.find('.cr-overriding-box');
    if (ovrHtml) { if ($existingOvr.length) $existingOvr.replaceWith(ovrHtml); else $row.find('.cr-card-top').after(ovrHtml); }
    else $existingOvr.remove();
}

function updateCardChips($card, avatar, entry) {
    const activeAvatar = getCurrentScenarioAvatar() || '';
    const posLabel = POSITION_OPTIONS.find(p => p.value === entry.cfg.position)?.label || '';
    const customColor = entry.source === 'preset' && entry.sourceColor ? entry.sourceColor : '';
    if (customColor) $card[0].style.setProperty('--cr-item-color', customColor);
    else $card[0].style.removeProperty('--cr-item-color');

    let sourceChip = '';
    if (uiState.tab === 'chat') {
        if (entry.source === 'scenario') sourceChip = '<span class="cr-gallery-chip is-scenario">Scen</span>';
        else if (entry.source === 'preset') sourceChip = '<span class="cr-gallery-chip is-preset">Prs</span>';
        else if (entry.source === 'override') sourceChip = '<span class="cr-gallery-chip is-override">Ovr</span>';
    }
    $card.removeClass('src-chat src-scenario src-preset src-override src-none').addClass(getSourceClass(entry.source))
    .find('.cr-gallery-meta').html(`
    ${entry.cfg.enabled ? `<span class="cr-gallery-chip">${escapeHtml(posLabel)}</span>` : ''}
    ${entry.cfg.strategy === 'keyword' ? '<span class="cr-gallery-chip">🟢 KW</span>' : ''}
    ${sourceChip}
    ${avatar === activeAvatar ? '<span class="cr-gallery-chip">Current</span>' : ''}
    `);
}

function syncPopoverUi($pop, avatar, entry) {
    const customColor = entry.source === 'preset' && entry.sourceColor ? entry.sourceColor : '';
    $pop.removeClass('src-chat src-scenario src-preset src-override src-none').addClass(getSourceClass(entry.source))
    .toggleClass('is-enabled', entry.cfg.enabled).toggleClass('is-disabled', !entry.cfg.enabled);
    if (customColor) $pop[0].style.setProperty('--cr-item-color', customColor);
    else $pop[0].style.removeProperty('--cr-item-color');

    $pop.find('.cr-tags-slot').html(buildSourceTagHtml(entry, avatar === getCurrentScenarioAvatar()));
    $pop.find('#cr_pop_reset_ovr').toggleClass('cr-hidden', !canResetEntry(entry));

    const ovrHtml = buildOverridingSourcesHtml(entry);
    const $existingOvr = $pop.find('.cr-overriding-box');
    if (ovrHtml) { if ($existingOvr.length) $existingOvr.replaceWith(ovrHtml); else $pop.find('.cr-toggle-group').after(ovrHtml); }
    else $existingOvr.remove();
}

function openCardPopover(avatar, anchorEl) {
    const ctx = SillyTavern.getContext();
    const char = (ctx.characters || []).find(c => c && c.avatar === avatar);
    if (!char) return;
    const name = readRawField(char, 'name') || avatar;
    const entry = getDisplayEntry(avatar);
    uiState.popoverAvatar = avatar;

    const $pop = $('#cr_card_popover');
    $pop.html(`
    <div class="cr-popover-head">
    <div class="cr-name-wrap">
    <span class="cr-popover-title" title="${escapeHtml(avatar)}">${escapeHtml(name)}</span>
    <span class="cr-tags-slot" style="display:flex;gap:4px;">${buildSourceTagHtml(entry, avatar === getCurrentScenarioAvatar())}</span>
    </div>
    <button type="button" class="cr-icon-btn cr-close-btn" id="cr_popover_close" title="Close">✕</button>
    </div>
    <div class="cr-toggle-group">
    <button type="button" class="cr-state-btn cr-btn-enabled" data-pop-action="enable">Enabled</button>
    <button type="button" class="cr-state-btn cr-btn-disabled" data-pop-action="disable">Disabled</button>
    <button type="button" class="cr-reset-override-btn${canResetEntry(entry) ? '' : ' cr-hidden'}" id="cr_pop_reset_ovr" title="Reset this character back to its baseline">↺ Reset</button>
    </div>
    ${buildOverridingSourcesHtml(entry)}
    ${buildControlsHtml(entry.cfg)}
    `).addClass('cr-open');

    applyTheme();
    syncPopoverUi($pop, avatar, entry);
    autoSizeAllSelects($pop);

    const rect = anchorEl.getBoundingClientRect(), popRect = $pop[0].getBoundingClientRect();
    let left = rect.right + 8;
    if (left + popRect.width > window.innerWidth - 10) left = rect.left - popRect.width - 8;
    if (left < 10) left = Math.max(10, Math.min(window.innerWidth - popRect.width - 10, rect.left));
    let top = rect.top;
    if (top + popRect.height > window.innerHeight - 10) top = Math.max(10, window.innerHeight - popRect.height - 10);
    $pop.css({ left: `${left}px`, top: `${top}px` });
}

// ---------- Rendering ----------

function renderPresetStrip() {
    const $strip = $('#cr_preset_strip');
    const settings = getSettings();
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
    const prev = uiState.presetCharFilter;
    const characters = Array.isArray(ctx.characters) ? ctx.characters : [];
    const usedAvatars = new Set();
    for (const p of settings.presets) for (const [av, e] of Object.entries(p.entries || {})) if (e?.enabled) usedAvatars.add(av);
    const items = [...usedAvatars].map(av => {
        const c = characters.find(x => x?.avatar === av);
        return { avatar: av, name: c ? (readRawField(c, 'name') || av) : av };
    }).sort((a, b) => a.name.localeCompare(b.name));

    $sel.empty().append($('<option>').val('').text('All characters'));
    for (const item of items) $sel.append($('<option>').val(item.avatar).text(item.name));
    if (prev && usedAvatars.has(prev)) $sel.val(prev);
    else { uiState.presetCharFilter = ''; $sel.val(''); }
    $('#cr_preset_filter_clear').toggleClass('cr-hidden', !Boolean(uiState.presetSearch.trim() || uiState.presetCharFilter));
}

function renderPaginationBar(totalItems, pageSize) {
    const $bar = $('#cr_pagination');
    if (!Number.isFinite(pageSize) || totalItems <= pageSize) { $bar.addClass('cr-hidden').empty(); return { startIdx: 0, endIdx: totalItems }; }
    const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
    uiState.page = Math.min(totalPages, Math.max(1, uiState.page));
    const startIdx = (uiState.page - 1) * pageSize;
    const endIdx = Math.min(totalItems, startIdx + pageSize);
    $bar.removeClass('cr-hidden').html(`
    <button type="button" class="cr-pill-btn" data-page-nav="first" ${uiState.page <= 1 ? 'disabled' : ''} title="First page">«</button>
    <button type="button" class="cr-pill-btn" data-page-nav="prev" ${uiState.page <= 1 ? 'disabled' : ''} title="Previous page">‹</button>
    <span class="cr-page-info">${startIdx + 1}–${endIdx} of ${totalItems} · Page ${uiState.page} / ${totalPages}</span>
    <button type="button" class="cr-pill-btn" data-page-nav="next" ${uiState.page >= totalPages ? 'disabled' : ''} title="Next page">›</button>
    <button type="button" class="cr-pill-btn" data-page-nav="last" ${uiState.page >= totalPages ? 'disabled' : ''} title="Last page">»</button>
    `);
    return { startIdx, endIdx };
}

function renderThemeView($body) {
    const settings = getSettings();
    const { saveSettingsDebounced } = SillyTavern.getContext();
    const dp = settings.defaultPlacement;

    const mkBtns = (arr, cur, attr) => arr.map(b => `<button type="button" class="cr-pill-btn${cur === b.value ? ' cr-active' : ''}" ${attr}="${b.value}">${escapeHtml(b.label)}</button>`).join('');
    const posOptions = POSITION_OPTIONS.map(o => `<option value="${o.value}">${escapeHtml(o.label)}</option>`).join('');

    const renderColorRow = (f, includeSwatch = true) => {
        const val = settings.theme[f.key] ?? DEFAULT_THEME[f.key];
        const sw = includeSwatch ? `<input type="color" class="cr-color-swatch" data-theme-swatch="${f.key}" value="${escapeHtml(cssColorToHex(val))}" />` : '';
        return `<div class="cr-theme-row"><label>${escapeHtml(f.label)}</label><div class="cr-theme-input-wrap">${sw}<input type="text" class="cr-theme-text" data-theme-key="${f.key}" value="${escapeHtml(val)}" /><button type="button" class="cr-theme-reset-btn" data-theme-reset="${f.key}" title="Reset to default">↺</button></div></div>`;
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
    <button type="button" id="cr_card_size_reset" class="cr-theme-reset-btn" title="Reset card size (126px)">↺</button>
    </div>
    </div>
    <div class="cr-theme-row"><label>Image Quality (Thumbnails fall back to full PNG if missing)</label><div class="cr-btn-group" id="cr_img_quality_group">${mkBtns(IMAGE_QUALITY_BUTTONS, settings.imageQuality, 'data-img-quality')}</div></div>
    <div class="cr-theme-row">
    <label>Cards Per Page</label>
    <div class="cr-btn-group" id="cr_page_size_group">
    ${mkBtns(PAGE_SIZE_BUTTONS, settings.pageSizeMode, 'data-page-size')}
    <input id="cr_page_size_custom" class="cr-page-size-custom${settings.pageSizeMode === 'custom' ? '' : ' cr-hidden'}" type="number" min="1" max="9999" step="1" value="${escapeHtml(settings.pageSizeCustom)}" title="Custom cards per page" />
    </div>
    </div>
    <div class="cr-theme-row"><label>Panel Size</label><div class="cr-btn-group" id="cr_panel_size_group">${mkBtns(PANEL_SIZE_BUTTONS, settings.panelSize, 'data-panel-size')}</div></div>
    <div class="cr-theme-row"><label>Allow Dragging &amp; Resizing</label><div class="cr-btn-group" id="cr_drag_mode_group">${mkBtns(DRAG_MODE_BUTTONS, settings.dragMode, 'data-drag-mode')}</div></div>
    ${buildCircleToggleHtml('cr_set_animations', 'animationsEnabled', Boolean(settings.animationsEnabled), 'Enable popup animations')}
    ${buildCircleToggleHtml('cr_set_outside_close', 'closeOnOutsideClick', Boolean(settings.closeOnOutsideClick), 'Close menu when clicking outside')}
    <div class="cr-theme-row">
    <label>Default field for <code>{{card::Name}}</code> macro</label>
    <div class="cr-btn-group" id="cr_default_macro_field_group">${mkBtns(DEFAULT_MACRO_FIELD_BUTTONS, settings.defaultField, 'data-default-field')}</div>
    <div id="cr_macro_combo_tray" class="cr-combo-tray${settings.defaultField === 'custom_combo' ? '' : ' cr-hidden'}">
    <span class="cr-combo-tray-label">Macro Combo:</span>
    ${buildComboPillsHtml(settings.defaultMacroCombo, 'data-macro-combo-field')}
    </div>
    </div>
    ${buildCircleToggleHtml('cr_set_rep_char', 'replaceCharMacro', Boolean(settings.replaceCharMacro), 'Replace <code>{{char}}</code> inside pulled text with that character\'s name')}
    ${buildCircleToggleHtml('cr_set_rep_user', 'replaceUserMacro', Boolean(settings.replaceUserMacro), 'Replace <code>{{user}}</code> inside pulled text with your persona name')}
    </div>

    <div class="cr-theme-section">
    <div class="cr-theme-heading"><span><i class="fa-solid fa-location-dot"></i>&nbsp; Default Character Placement</span></div>
    <div class="cr-controls" style="background:rgba(0,0,0,0.22);">
    <div class="cr-ctrl"><label>Strategy</label><select id="cr_dp_strategy" class="cr-autosize"><option value="constant">🔵 Constant</option><option value="keyword">🟢 Keyword</option></select></div>
    <div class="cr-ctrl"><label>Position</label><select id="cr_dp_position" class="cr-autosize">${posOptions}</select></div>
    <div class="cr-ctrl" id="cr_dp_depth_wrap"><label>Depth</label><input id="cr_dp_depth" type="number" min="0" max="1000" value="${escapeHtml(dp.depth)}" /></div>
    <div class="cr-ctrl"><label>Order</label><input id="cr_dp_order" class="cr-num-wide" type="number" min="0" step="1" value="${escapeHtml(dp.order)}" /></div>
    <div class="cr-ctrl"><label>Trigger %</label><input id="cr_dp_trigger" type="number" min="0" max="100" step="1" value="${escapeHtml(dp.trigger)}" /></div>
    <div class="cr-ctrl"><label>Field</label><select id="cr_dp_field" class="cr-autosize"><option value="description">Description</option><option value="personality">Personality</option><option value="scenario">Scenario</option><option value="all">Full Profile</option><option value="mes_example">Examples</option><option value="custom_combo">Custom Combo</option></select></div>
    <div id="cr_dp_combo_tray" class="cr-combo-tray${dp.field === 'custom_combo' ? '' : ' cr-hidden'}">
    <span class="cr-combo-tray-label">Default Combo:</span>
    ${buildComboPillsHtml(dp.customCombo, 'data-dp-combo-field')}
    </div>
    </div>
    <div style="font-size:0.78em; color:var(--cr-muted);">Applies to newly configured characters and entries whose Field is set to <b>Default</b>.</div>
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

    $('#cr_default_view_group').on('click', '[data-default-view]', function () {
        settings.defaultViewMode = String($(this).data('default-view'));
        $('#cr_default_view_group [data-default-view]').removeClass('cr-active'); $(this).addClass('cr-active');
        saveSettingsDebounced();
    });

    const applyCardSize = (val) => {
        const clamped = Math.min(400, Math.max(60, Number.parseInt(val, 10) || 126));
        settings.galleryCardSize = clamped;
        $('#cr_card_size_slider').val(Math.min(240, Math.max(84, clamped)));
        $('#cr_card_size_num').val(clamped);
        applyTheme(); saveSettingsDebounced();
    };
    $('#cr_card_size_slider').on('input', function () { applyCardSize($(this).val()); });
    $('#cr_card_size_num').on('change input', function () { const n = Number.parseInt($(this).val(), 10); if (Number.isFinite(n) && n >= 60) applyCardSize(n); });
    $('#cr_card_size_reset').on('click', () => applyCardSize(DEFAULT_SETTINGS.galleryCardSize));

    $('#cr_img_quality_group').on('click', '[data-img-quality]', function () {
        settings.imageQuality = String($(this).data('img-quality'));
        $('#cr_img_quality_group [data-img-quality]').removeClass('cr-active'); $(this).addClass('cr-active');
        saveSettingsDebounced();
    });

    $('#cr_page_size_group').on('click', '[data-page-size]', function () {
        const mode = String($(this).data('page-size'));
        settings.pageSizeMode = mode; uiState.page = 1;
        $('#cr_page_size_group [data-page-size]').removeClass('cr-active'); $(this).addClass('cr-active');
        const $custom = $('#cr_page_size_custom');
        $custom.toggleClass('cr-hidden', mode !== 'custom');
        if (mode === 'custom') setTimeout(() => { $custom[0].focus(); $custom[0].select(); }, 10);
        saveSettingsDebounced();
    });
    $('#cr_page_size_custom').on('change input', function () {
        const n = Number.parseInt($(this).val(), 10);
        if (Number.isFinite(n) && n >= 1) { settings.pageSizeCustom = Math.min(9999, n); uiState.page = 1; saveSettingsDebounced(); }
    });

    $('#cr_panel_size_group').on('click', '[data-panel-size]', function () {
        settings.panelSize = String($(this).data('panel-size'));
        $('#cr_panel_size_group [data-panel-size]').removeClass('cr-active'); $(this).addClass('cr-active');
        applyPanelLayout({ recenter: true }); saveSettingsDebounced();
    });

    $('#cr_drag_mode_group').on('click', '[data-drag-mode]', function () {
        settings.dragMode = String($(this).data('drag-mode'));
        $('#cr_drag_mode_group [data-drag-mode]').removeClass('cr-active'); $(this).addClass('cr-active');
        applyPanelLayout({ recenter: true }); saveSettingsDebounced();
    });

    $('#cr_default_macro_field_group').on('click', '[data-default-field]', function () {
        settings.defaultField = String($(this).data('default-field'));
        $('#cr_default_macro_field_group [data-default-field]').removeClass('cr-active'); $(this).addClass('cr-active');
        $('#cr_macro_combo_tray').toggleClass('cr-hidden', settings.defaultField !== 'custom_combo');
        saveSettingsDebounced();
    });

    $('#cr_macro_combo_tray').on('click', '[data-macro-combo-field]', function () {
        const field = String($(this).data('macro-combo-field'));
        const set = new Set(settings.defaultMacroCombo || DEFAULT_COMBO);
        if (set.has(field)) set.delete(field); else set.add(field);
        settings.defaultMacroCombo = normalizeComboArray([...set]);
        $(this).toggleClass('cr-active', set.has(field));
        saveSettingsDebounced();
    });

    $body.find('[data-setting-toggle]').on('click', function () {
        const key = String($(this).data('setting-toggle'));
        const next = !settings[key];
        settings[key] = next;
        $(this).toggleClass('is-checked', next).attr('aria-checked', String(next));
        if (key === 'animationsEnabled') applyTheme();
        saveSettingsDebounced();
    });

    $('#cr_dp_strategy').val(dp.strategy).on('change', function () { dp.strategy = String($(this).val()); autoSizeSelect(this); saveSettingsDebounced(); });
    $('#cr_dp_position').val(dp.position).on('change', function () { dp.position = String($(this).val()); $('#cr_dp_depth_wrap').toggleClass('cr-hidden', !dp.position.startsWith('at_depth_')); autoSizeSelect(this); saveSettingsDebounced(); });
    $('#cr_dp_depth_wrap').toggleClass('cr-hidden', !String(dp.position).startsWith('at_depth_'));
    $('#cr_dp_depth').on('change input', function () { const n = Number.parseInt($(this).val(), 10); dp.depth = Number.isFinite(n) ? Math.max(0, n) : 4; saveSettingsDebounced(); });
    $('#cr_dp_order').on('change input', function () { const n = Number.parseInt($(this).val(), 10); dp.order = Number.isFinite(n) ? Math.max(0, n) : 100; saveSettingsDebounced(); });
    $('#cr_dp_trigger').on('change input', function () { const n = Number.parseInt($(this).val(), 10); dp.trigger = Number.isFinite(n) ? Math.min(100, Math.max(0, n)) : 100; saveSettingsDebounced(); });
    $('#cr_dp_field').val(dp.field).on('change', function () {
        dp.field = String($(this).val());
        $('#cr_dp_combo_tray').toggleClass('cr-hidden', dp.field !== 'custom_combo');
        autoSizeSelect(this); saveSettingsDebounced();
    });

    $('#cr_dp_combo_tray').on('click', '[data-dp-combo-field]', function () {
        const field = String($(this).data('dp-combo-field'));
        const set = new Set(dp.customCombo || DEFAULT_COMBO);
        if (set.has(field)) set.delete(field); else set.add(field);
        dp.customCombo = normalizeComboArray([...set]);
        $(this).toggleClass('cr-active', set.has(field));
        saveSettingsDebounced();
    });

    autoSizeAllSelects($body);

    $('#cr_source_colors_reset').on('click', () => {
        for (const f of SOURCE_COLOR_FIELDS) settings.theme[f.key] = DEFAULT_THEME[f.key];
        applyTheme(); saveSettingsDebounced(); renderRecallerPanel();
    });
    $('#cr_theme_reset_all').on('click', () => {
        settings.theme = { ...DEFAULT_THEME };
        applyTheme(); saveSettingsDebounced(); renderRecallerPanel();
    });

    $('#cr_reset_settings_btn').on('click', () => {
        doubleConfirmDialog({
            title: 'Reset Settings to Default',
            firstMessage: 'Reset theme, source colors, gallery card size, animations, image quality, pagination, panel size/drag mode, view mode, outside-click, macro options, and default placement back to defaults? Your chat selections, scenario selections, and presets stay safe.',
            secondMessage: 'Final confirmation: restore all extension settings to their defaults?',
            confirmLabel: 'Reset Settings',
            onConfirmed: () => {
                Object.assign(settings, {
                    defaultField: DEFAULT_SETTINGS.defaultField,
                        defaultMacroCombo: [...DEFAULT_COMBO],
                            replaceCharMacro: DEFAULT_SETTINGS.replaceCharMacro,
                            replaceUserMacro: DEFAULT_SETTINGS.replaceUserMacro,
                            defaultViewMode: DEFAULT_SETTINGS.defaultViewMode,
                                lastViewMode: DEFAULT_SETTINGS.lastViewMode,
                                imageQuality: DEFAULT_SETTINGS.imageQuality,
                                galleryCardSize: DEFAULT_SETTINGS.galleryCardSize,
                                animationsEnabled: DEFAULT_SETTINGS.animationsEnabled,
                                pageSizeMode: DEFAULT_SETTINGS.pageSizeMode,
                                pageSizeCustom: DEFAULT_SETTINGS.pageSizeCustom,
                                panelSize: DEFAULT_SETTINGS.panelSize,
                                dragMode: DEFAULT_SETTINGS.dragMode,
                                closeOnOutsideClick: DEFAULT_SETTINGS.closeOnOutsideClick,
                                defaultPlacement: { ...DEFAULT_PLACEMENT, customCombo: [...DEFAULT_COMBO] },
                                    theme: { ...DEFAULT_THEME },
                                    floatingButtonPos: null,
                });
                uiState.page = 1;
                applyTheme(); applyPanelLayout({ recenter: true }); applyFloatingButtonVisibility(); saveSettingsDebounced(); renderRecallerPanel();
            },
        });
    });

    $('#cr_clear_chats_btn').on('click', () => {
        const count = Object.keys(settings.chats || {}).length;
        const linkCount = Object.keys(settings.chatPresets || {}).length;
        doubleConfirmDialog({
            title: 'Clear All Per-Chat Selections',
            firstMessage: `This will clear saved character overrides (${count}) and preset links (${linkCount}) across all chats.`,
                            secondMessage: 'Final confirmation: permanently delete all per-chat selections?',
                            confirmLabel: 'Delete All Chats',
                            onConfirmed: () => { settings.chats = {}; settings.chatPresets = {}; saveSettingsDebounced(); updateLauncherBadge(); renderRecallerPanel(); },
        });
    });
    $('#cr_clear_scenarios_btn').on('click', () => {
        const count = Object.keys(settings.scenarios || {}).length;
        const linkCount = Object.keys(settings.scenarioPresets || {}).length;
        doubleConfirmDialog({
            title: 'Clear All Per-Scenario Selections',
            firstMessage: `This will clear saved baseline characters (${count}) and scenario preset links (${linkCount}) across all scenario cards.`,
                            secondMessage: 'Final confirmation: permanently delete all per-scenario selections?',
                            confirmLabel: 'Delete All Scenarios',
                            onConfirmed: () => { settings.scenarios = {}; settings.scenarioPresets = {}; saveSettingsDebounced(); updateLauncherBadge(); renderRecallerPanel(); },
        });
    });
    $('#cr_clear_presets_btn').on('click', () => {
        const count = (settings.presets || []).length;
        doubleConfirmDialog({
            title: 'Clear All Presets',
            firstMessage: `This will permanently delete all ${count} created preset(s) and unlink them everywhere.`,
                            secondMessage: `Final confirmation: delete all ${count} preset(s)?`,
                            confirmLabel: 'Delete All Presets',
                            onConfirmed: () => { settings.presets = []; settings.chatPresets = {}; settings.scenarioPresets = {}; uiState.editingPresetId = null; saveSettingsDebounced(); updateLauncherBadge(); renderRecallerPanel(); },
        });
    });
}

function renderPresetsOverview($body, ctx, settings) {
    const characters = Array.isArray(ctx.characters) ? ctx.characters : [];
    const allPresets = settings.presets;
    const chatKey = getCurrentChatKey();
    const scenarioAvatar = getCurrentScenarioAvatar();

    populatePresetCharFilter(ctx, settings);

    if (!allPresets.length) {
        $body.html(`
        <div class="cr-empty">
        <i class="fa-solid fa-layer-group" style="font-size:2em; opacity:0.5;"></i>
        <div class="cr-empty-title">No Presets Created</div>
        <div class="cr-empty-sub">Group character cards into reusable sets (for example, "Power Girls") to link them live into any chat or scenario.</div>
        <button type="button" class="cr-accent-btn" id="cr_preset_create_btn">+ New Preset</button>
        </div>
        `);
        return;
    }

    const q = uiState.presetSearch.trim().toLowerCase();
    const charFilter = uiState.presetCharFilter;
    const filtered = allPresets.filter(p => {
        if (q && !String(p.name ?? '').toLowerCase().includes(q) && !String(p.description ?? '').toLowerCase().includes(q)) return false;
        if (charFilter && !p.entries?.[charFilter]?.enabled) return false;
        return true;
    });

    if (!filtered.length) {
        $body.html(`
        <div class="cr-presets-header"><span style="font-size:0.85em; color:var(--cr-muted);">0 of ${allPresets.length} presets match</span><button type="button" class="cr-accent-btn" id="cr_preset_create_btn">+ New Preset</button></div>
        <div class="cr-empty"><div class="cr-empty-sub">No presets match your search or character filter.</div></div>
        `);
        return;
    }

    const cardsHtml = filtered.map(preset => {
        const enabledAvatars = Object.entries(preset.entries || {}).filter(([, cfg]) => cfg?.enabled).map(([av]) => av);
        const chatLinked = isPresetLinked('chat', chatKey, preset.id);
        const scenLinked = isPresetLinked('scenario', scenarioAvatar, preset.id);
        const presetColor = getPresetColor(preset);
        const customImg = String(preset.customImage ?? '').trim();
        const descRaw = String(preset.description ?? '').trim();

        let visualHtml = '';
        if (customImg) {
            visualHtml = `<div class="cr-preset-cover"><img src="${escapeHtml(customImg)}" alt="${escapeHtml(preset.name)}" loading="lazy" onerror="this.parentElement.style.display='none';" /></div>`;
        } else if (enabledAvatars.length) {
            const imgs = enabledAvatars.slice(0, 8).map(av => {
                const c = characters.find(x => x?.avatar === av);
                return c ? buildAvatarImgHtml(ctx, av, readRawField(c, 'name'), 'cr-preset-grid-avatar') : '';
            }).join('');
            visualHtml = `<div class="cr-preset-avatars-grid">${imgs}</div>`;
        } else {
            visualHtml = '<div class="cr-preset-empty-avatars">No characters enabled yet</div>';
        }

        const descHtml = descRaw ? `<div class="cr-preset-desc-preview cr-md">${renderSafeMarkdown(descRaw)}</div>` : '';
        return `
        <div class="cr-preset-card${(chatLinked || scenLinked) ? ' is-linked' : ''}" style="--cr-item-color:${escapeHtml(presetColor)};" data-preset-id="${escapeHtml(preset.id)}">
        <div class="cr-preset-card-top">
        <span class="cr-preset-name">${escapeHtml(preset.name)}</span>
        <span class="cr-preset-count">${enabledAvatars.length} card${enabledAvatars.length === 1 ? '' : 's'}</span>
        </div>
        ${visualHtml}
        <div class="cr-preset-actions">
        <button type="button" class="cr-pill-btn cr-preset-card-sel-btn" data-preset-action="edit">Card Selection</button>
        <button type="button" class="cr-pill-btn cr-link-chat${chatLinked ? ' cr-active' : ''}" data-preset-action="toggle-chat" title="Link/unlink on This Chat" ${chatKey ? '' : 'disabled'}>Chat</button>
        <button type="button" class="cr-pill-btn cr-link-scen${scenLinked ? ' cr-active' : ''}" data-preset-action="toggle-scenario" title="Link/unlink on This Scenario" ${scenarioAvatar ? '' : 'disabled'}>Scenario</button>
        <button type="button" class="cr-pill-btn" data-preset-action="details" title="Edit preset details (name, color, image, description)"><i class="fa-solid fa-pen"></i></button>
        <button type="button" class="cr-pill-btn cr-danger-btn" data-preset-action="delete" title="Delete"><i class="fa-solid fa-trash"></i></button>
        </div>
        ${descHtml}
        </div>
        `;
    }).join('');

    $body.html(`
    <div class="cr-presets-header">
    <span style="font-size:0.85em; color:var(--cr-muted);">${filtered.length === allPresets.length ? `${allPresets.length} preset${allPresets.length === 1 ? '' : 's'}` : `${filtered.length} of ${allPresets.length} presets`}</span>
    <button type="button" class="cr-accent-btn" id="cr_preset_create_btn">+ New Preset</button>
    </div>
    <div class="cr-preset-grid">${cardsHtml}</div>
    `);
}

function renderRecallerPanel() {
    const $panel = $('#cr_floating_panel');
    if (!$panel.length) return;
    closeCardPopover();

    const ctx = SillyTavern.getContext();
    const settings = getSettings();
    const characters = Array.isArray(ctx.characters) ? ctx.characters : [];
    const activeAvatar = getCurrentScenarioAvatar() || '';
    const activeChar = activeAvatar ? characters.find(c => c?.avatar === activeAvatar) : null;
    const chatLabel = ctx.getCurrentChatId?.() || 'No active chat';
    const chatKey = getCurrentChatKey();
    const scenarioLabel = activeChar ? readRawField(activeChar, 'name') : 'No active scenario card';

    $('#cr_theme_toggle_btn').toggleClass('cr-active', uiState.showTheme);
    $panel.find('.cr-tab').removeClass('cr-active');
    if (!uiState.showTheme) $panel.find(`.cr-tab[data-tab="${uiState.tab}"]`).addClass('cr-active');

    const $body = $('#cr_body').empty();
    $('#cr_preset_toolbar').addClass('cr-hidden');

    if (uiState.showTheme) {
        $('#cr_context_bar').addClass('cr-hidden');
        $('#cr_preset_strip').addClass('cr-hidden');
        $('#cr_preset_edit_bar').addClass('cr-hidden');
        $('#cr_toolbar').addClass('cr-hidden');
        $('#cr_pagination').addClass('cr-hidden').empty();
        renderThemeView($body);
        return;
    }

    $('#cr_context_bar').removeClass('cr-hidden');

    if (uiState.tab === 'chat') {
        $('#cr_context_label').text('Current Chat:');
        $('#cr_context_value').text(chatLabel).attr('title', chatKey ? `Rename-safe key: ${chatKey}` : 'No active chat');
        $('#cr_phase_note').text(settings.enabled ? (chatKey ? 'Final active mix' : 'Open a chat to save') : 'Extension disabled').toggleClass('is-live', Boolean(settings.enabled && chatKey));
        $('#cr_preset_edit_bar').addClass('cr-hidden');
        renderPresetStrip();
    } else if (uiState.tab === 'scenario') {
        $('#cr_context_label').text('Current Scenario:');
        $('#cr_context_value').text(scenarioLabel).attr('title', activeAvatar ? `Key: ${activeAvatar}` : '');
        $('#cr_phase_note').text(settings.enabled ? (activeAvatar ? 'Global card config · Final mix shows in This Chat' : 'Open a character/scenario card') : 'Extension disabled').toggleClass('is-live', Boolean(settings.enabled && activeAvatar));
        $('#cr_preset_strip').addClass('cr-hidden');
        $('#cr_preset_edit_bar').addClass('cr-hidden');
    } else {
        $('#cr_preset_strip').addClass('cr-hidden');
        const editingPreset = uiState.editingPresetId ? settings.presets.find(p => p.id === uiState.editingPresetId) : null;
        if (!editingPreset) {
            uiState.editingPresetId = null;
            $('#cr_context_label').text('Presets:');
            $('#cr_context_value').text('Reusable cast groups').attr('title', '');
            $('#cr_phase_note').text('Link live to Chat or Scenario').removeClass('is-live');
            $('#cr_preset_edit_bar').addClass('cr-hidden');
            $('#cr_toolbar').addClass('cr-hidden');
            $('#cr_pagination').addClass('cr-hidden').empty();
            $('#cr_preset_toolbar').toggleClass('cr-hidden', !settings.presets.length);
            renderPresetsOverview($body, ctx, settings);
            return;
        }
        $('#cr_context_label').text('Card Selection:');
        $('#cr_context_value').text(editingPreset.name).attr('title', '');
        $('#cr_phase_note').text('Changes sync live to linked chats & scenarios').removeClass('is-live');
        $('#cr_preset_edit_bar').css('--cr-item-color', getPresetColor(editingPreset)).removeClass('cr-hidden');
        $('#cr_preset_edit_name').text(editingPreset.name);
    }

    $('#cr_toolbar').removeClass('cr-hidden');
    $panel.find('.cr-filter-btn').removeClass('cr-active');
    $panel.find(`.cr-filter-btn[data-filter="${uiState.filter}"]`).addClass('cr-active');
    $panel.find('.cr-view-btn').removeClass('cr-active');
    $panel.find(`.cr-view-btn[data-view="${uiState.viewMode}"]`).addClass('cr-active');

    const searchLower = uiState.search.trim().toLowerCase();
    let totalEnabled = 0;

    const fullList = characters
    .filter(c => c && c.avatar)
    .map(c => {
        const name = readRawField(c, 'name') || c.avatar;
        const entry = getDisplayEntry(c.avatar);
        if (entry.cfg.enabled) totalEnabled++;
        return { name, avatar: c.avatar, entry };
    })
    .filter(item => {
        if (searchLower && !item.name.toLowerCase().includes(searchLower) && !item.avatar.toLowerCase().includes(searchLower)) return false;
        if (uiState.filter === 'enabled') return item.entry.cfg.enabled;
        if (uiState.filter === 'disabled') return !item.entry.cfg.enabled;
        return true;
    })
    .sort((a, b) => (getSortRank(a.entry) - getSortRank(b.entry)) || a.name.localeCompare(b.name));

    $('#cr_count').text(`${totalEnabled} / ${characters.length}`);

    if (!fullList.length) {
        $('#cr_pagination').addClass('cr-hidden').empty();
        $body.html('<div class="cr-empty"><div class="cr-empty-sub">No characters match this filter.</div></div>');
        return;
    }

    const { startIdx, endIdx } = renderPaginationBar(fullList.length, getEffectivePageSize());
    const list = fullList.slice(startIdx, endIdx);

    if (uiState.viewMode === 'gallery') {
        const cardsHtml = list.map(({ name, avatar, entry }) => {
            const cfg = entry.cfg;
            const stateClass = cfg.enabled ? 'is-enabled' : 'is-disabled';
            const srcClass = getSourceClass(entry.source);
            const styleAttr = getItemColorStyle(entry) ? ` style="${escapeHtml(getItemColorStyle(entry))}"` : '';
            const posLabel = POSITION_OPTIONS.find(p => p.value === cfg.position)?.label || '';
            const stratChip = cfg.strategy === 'keyword' ? '<span class="cr-gallery-chip">🟢 KW</span>' : '';
            let sourceChip = '';
            if (uiState.tab === 'chat') {
                if (entry.source === 'scenario') sourceChip = '<span class="cr-gallery-chip is-scenario">Scen</span>';
                else if (entry.source === 'preset') sourceChip = '<span class="cr-gallery-chip is-preset">Prs</span>';
                else if (entry.source === 'override') sourceChip = '<span class="cr-gallery-chip is-override">Ovr</span>';
            }
            const currentChip = avatar === activeAvatar ? '<span class="cr-gallery-chip">Current</span>' : '';
            return `
            <div class="cr-gallery-card ${stateClass} ${srcClass}"${styleAttr} data-avatar="${escapeHtml(avatar)}">
            ${buildAvatarImgHtml(ctx, avatar, name)}
            <div class="cr-gallery-dot"></div>
            <button type="button" class="cr-gallery-gear" title="Settings"><i class="fa-solid fa-gear"></i></button>
            <div class="cr-gallery-overlay">
            <div class="cr-gallery-name">${escapeHtml(name)}</div>
            <div class="cr-gallery-meta">
            ${cfg.enabled ? `<span class="cr-gallery-chip">${escapeHtml(posLabel)}</span>` : ''}
            ${stratChip}${sourceChip}${currentChip}
            </div>
            </div>
            </div>
            `;
        }).join('');
        $body.html(`<div class="cr-gallery-grid">${cardsHtml}</div>`);
        return;
    }

    const rowsHtml = list.map(({ name, avatar, entry }) => {
        const cfg = entry.cfg;
        const stateClass = cfg.enabled ? 'is-enabled' : 'is-disabled';
        const srcClass = getSourceClass(entry.source);
        const styleAttr = getItemColorStyle(entry) ? ` style="${escapeHtml(getItemColorStyle(entry))}"` : '';
        return `
        <div class="cr-card-row ${stateClass} ${srcClass}"${styleAttr} data-avatar="${escapeHtml(avatar)}">
        <div class="cr-avatar-wrap">${buildAvatarImgHtml(ctx, avatar, name)}</div>
        <div class="cr-card-main">
        <div class="cr-card-top">
        <div class="cr-name-wrap">
        <span class="cr-char-name" title="${escapeHtml(avatar)}">${escapeHtml(name)}</span>
        <span class="cr-tags-slot" style="display:flex;gap:4px;">${buildSourceTagHtml(entry, avatar === activeAvatar)}</span>
        </div>
        <div class="cr-toggle-group">
        <button type="button" class="cr-reset-override-btn${canResetEntry(entry) ? '' : ' cr-hidden'}" data-action="reset-override" title="Reset this character back to its baseline">↺</button>
        <button type="button" class="cr-state-btn cr-btn-enabled" data-action="enable">Enabled</button>
        <button type="button" class="cr-state-btn cr-btn-disabled" data-action="disable">Disabled</button>
        </div>
        </div>
        ${buildOverridingSourcesHtml(entry)}
        ${buildControlsHtml(cfg)}
        </div>
        </div>
        `;
    }).join('');

    $body.html(rowsHtml);
    autoSizeAllSelects($body);
}

// ---------- Open / Close / Drag / 8-Way Resize ----------

function openRecallerPanel() {
    ensureUI();
    closeActiveListPopover();
    const settings = getSettings();
    uiState.viewMode = (settings.defaultViewMode === 'list' || settings.defaultViewMode === 'gallery') ? settings.defaultViewMode : (settings.lastViewMode || 'list');
    uiState.page = 1;
    applyTheme();
    renderRecallerPanel();
    $('#cr_floating_panel').addClass('cr-open');
    applyPanelLayout();
    requestAnimationFrame(() => autoSizeAllSelects($('#cr_floating_panel')));
}

function closeRecallerPanel() { closeInlineDialog(); closePresetEditorModal(); closeMacrosModal(); closeCardPopover(); $('#cr_floating_panel').removeClass('cr-open'); }
function toggleRecallerPanel() { ensureUI(); if ($('#cr_floating_panel').hasClass('cr-open')) closeRecallerPanel(); else openRecallerPanel(); }

function makePanelDraggableAndResizable($panel, $handle) {
    let dragging = false, offsetX = 0, offsetY = 0;

    $handle.on('pointerdown', (e) => {
        if (!isDragEnabledNow()) return;
        if ($(e.target).closest('button, input, select, .cr-resize-handle').length) return;
        const rect = $panel[0].getBoundingClientRect();
        dragging = true; offsetX = e.clientX - rect.left; offsetY = e.clientY - rect.top;
        $panel.css({ left: `${rect.left}px`, top: `${rect.top}px`, width: `${rect.width}px`, height: `${rect.height}px` });
        $handle[0].setPointerCapture?.(e.pointerId);
    });
    $handle.on('pointermove', (e) => {
        if (!dragging) return;
        const rect = $panel[0].getBoundingClientRect();
        const maxLeft = Math.max(4, window.innerWidth - Math.min(rect.width, window.innerWidth - 8) - 4);
        const maxTop = Math.max(4, window.innerHeight - 56);
        $panel.css({ left: `${Math.min(maxLeft, Math.max(4, e.clientX - offsetX))}px`, top: `${Math.min(maxTop, Math.max(4, e.clientY - offsetY))}px` });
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
        const { dir, startX, startY, startLeft, startTop, startW, startH } = resizeState;
        const dx = e.clientX - startX, dy = e.clientY - startY;
        const minW = Math.min(320, window.innerWidth - 16), minH = Math.min(320, window.innerHeight - 16);
        const maxW = window.innerWidth - 8, maxH = window.innerHeight - 8;
        let left = startLeft, top = startTop, width = startW, height = startH;
        if (dir.includes('e')) width = Math.min(window.innerWidth - 4 - startLeft, Math.max(minW, startW + dx));
        if (dir.includes('s')) height = Math.min(window.innerHeight - 4 - startTop, Math.max(minH, startH + dy));
        if (dir.includes('w')) { const r = startLeft + startW; width = Math.min(maxW, Math.max(minW, r - Math.max(4, startLeft + dx))); left = r - width; }
        if (dir.includes('n')) { const b = startTop + startH; height = Math.min(maxH, Math.max(minH, b - Math.max(4, startTop + dy))); top = b - height; }
        $panel.css({ left: `${Math.round(left)}px`, top: `${Math.round(top)}px`, width: `${Math.round(width)}px`, height: `${Math.round(height)}px` });
    });
    $panel.on('pointerup pointercancel', '.cr-resize-handle', () => {
        if (!resizeState) return;
        $(resizeState.el).removeClass('is-resizing');
        resizeState = null;
    });
}

function setupFloatingLauncher() {
    if ($('#cr_floating_launcher').length) return;
    $('body').append(`
    <div id="cr_floating_launcher" role="button" tabindex="0" aria-label="Character Recaller">
    <i class="fa-solid fa-users"></i>
    <span id="cr_launcher_badge" class="cr-launcher-badge cr-hidden">0</span>
    <span class="cr-launcher-tooltip">Character Recaller — click to open</span>
    </div>
    <div id="cr_active_list_popover" role="dialog" aria-label="Active Characters"></div>
    `);

    const $btn = $('#cr_floating_launcher');
    let pointerDown = false, dragged = false, longPressFired = false, pressTimer = null;
    let startX = 0, startY = 0, offsetX = 0, offsetY = 0;

    $btn.on('contextmenu', (e) => { e.preventDefault(); clearTimeout(pressTimer); pressTimer = null; if (!longPressFired) openActiveListPopover(); });
    $btn.on('pointerdown', (e) => {
        if (e.button !== 0 && e.pointerType === 'mouse') return;
        const rect = $btn[0].getBoundingClientRect();
        pointerDown = true; dragged = false; longPressFired = false;
        startX = e.clientX; startY = e.clientY; offsetX = e.clientX - rect.left; offsetY = e.clientY - rect.top;
        $btn[0].setPointerCapture?.(e.pointerId);
        clearTimeout(pressTimer);
        pressTimer = setTimeout(() => { if (!dragged && pointerDown) { longPressFired = true; openActiveListPopover(); } }, 500);
    });
    $btn.on('pointermove', (e) => {
        if (!pointerDown) return;
        if (Math.hypot(e.clientX - startX, e.clientY - startY) > 6) { dragged = true; clearTimeout(pressTimer); pressTimer = null; $btn.addClass('cr-suppress-tooltip'); }
        if (!dragged) return;
        const maxLeft = Math.max(6, window.innerWidth - $btn.outerWidth() - 6);
        const maxTop = Math.max(6, window.innerHeight - $btn.outerHeight() - 6);
        $btn.css({ right: 'auto', bottom: 'auto', left: `${Math.min(maxLeft, Math.max(6, e.clientX - offsetX))}px`, top: `${Math.min(maxTop, Math.max(6, e.clientY - offsetY))}px` });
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
            right: Math.round(Math.max(6, window.innerWidth - rect.right)),
            bottom: Math.round(Math.max(6, window.innerHeight - rect.bottom)),
            };
            SillyTavern.getContext().saveSettingsDebounced();
            $btn.removeClass('cr-suppress-tooltip');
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
    const exampleRows = examples.map(ex => `
    <div class="cr-macro-example">
    <code>${escapeHtml(ex.code)}</code>
    <span class="cr-macro-desc">${escapeHtml(ex.desc)}</span>
    <button type="button" class="cr-pill-btn cr-copy-btn" data-copy="${escapeHtml(ex.code)}" title="Copy"><i class="fa-regular fa-copy"></i></button>
    </div>
    `).join('');

    return `
    <div class="cr-header" style="cursor:default;">
    <div class="cr-title-wrap"><i class="fa-solid fa-code cr-title-icon"></i><span class="cr-title">Macros Cheatsheet</span></div>
    <button type="button" id="cr_macros_close" class="cr-icon-btn cr-close-btn" title="Close">✕</button>
    </div>
    <div class="cr-macros-body">
    <div><div style="font-weight:700; margin-bottom:6px;">Formats &amp; Examples</div><div style="display:flex; flex-direction:column; gap:6px;">${exampleRows}</div></div>
    <div>
    <div style="font-weight:700; margin-bottom:6px;">Available Fields (combine any with <code>+</code>)</div>
    <table class="cr-macros-table">
    <thead><tr><th>Field</th><th>Aliases</th><th>Pulls</th></tr></thead>
    <tbody>
    <tr><td><code>description</code></td><td><code>desc</code></td><td>Description</td></tr>
    <tr><td><code>personality</code></td><td><code>pers</code></td><td>Personality</td></tr>
    <tr><td><code>scenario</code></td><td><code>scen</code></td><td>Scenario</td></tr>
    <tr><td><code>first_mes</code></td><td><code>first</code>, <code>greeting</code></td><td>First Message</td></tr>
    <tr><td><code>mes_example</code></td><td><code>examples</code>, <code>dialogue</code></td><td>Dialogue Examples</td></tr>
    <tr><td><code>creator_notes</code></td><td><code>notes</code>, <code>creatorcomment</code></td><td>Creator's Notes</td></tr>
    <tr><td><code>system_prompt</code></td><td><code>system</code></td><td>System Prompt</td></tr>
    <tr><td><code>post_history_instructions</code></td><td><code>phi</code>, <code>jailbreak</code></td><td>Post-History Instructions</td></tr>
    <tr><td><code>tags</code></td><td>—</td><td>Comma-separated tags</td></tr>
    <tr><td><code>name</code></td><td>—</td><td>Display name</td></tr>
    <tr><td><code>custom_combo</code></td><td><code>custom</code></td><td>Your Macro Combo setting</td></tr>
    <tr><td><code>all</code></td><td><code>profile</code>, <code>summary</code></td><td>Name, Desc, Pers, Scenario</td></tr>
    </tbody>
    </table>
    </div>
    <div style="font-size:0.88em; color:var(--cr-muted); line-height:1.4;">Works in <b>Author's Note</b>, <b>Lorebooks / Outlets</b>, and <b>Character Card fields</b>. Read-only — never edits cards in your library.</div>
    </div>
    `;
}

function ensureUI() {
    setupFloatingLauncher();
    if ($('#cr_floating_panel').length) return;

    const resizeHandlesHtml = ['n', 's', 'e', 'w', 'nw', 'ne', 'sw', 'se']
    .map(dir => `<div class="cr-resize-handle cr-resize-${dir}" data-dir="${dir}"></div>`)
    .join('');

    $('body').append(`
    <div id="cr_floating_panel" role="dialog" aria-label="Character Recaller">
    ${resizeHandlesHtml}
    <div id="cr_header" class="cr-header">
    <div class="cr-title-wrap"><i class="fa-solid fa-users cr-title-icon"></i><span class="cr-title">Character Recaller</span><span class="cr-version-badge">v2.3</span></div>
    <div class="cr-header-actions">
    <button type="button" id="cr_theme_toggle_btn" class="cr-icon-btn" title="Settings & Theme"><i class="fa-solid fa-gear"></i></button>
    <button type="button" id="cr_close_btn" class="cr-icon-btn cr-close-btn" title="Close">✕</button>
    </div>
    </div>
    <div class="cr-tabs">
    <button type="button" class="cr-tab cr-active" data-tab="chat">This Chat</button>
    <button type="button" class="cr-tab" data-tab="scenario">This Scenario</button>
    <button type="button" class="cr-tab" data-tab="presets">Presets</button>
    </div>
    <div id="cr_context_bar" class="cr-context-bar">
    <div class="cr-context-info"><span id="cr_context_label" class="cr-context-label">Current Chat:</span><span id="cr_context_value" class="cr-context-value"></span></div>
    <span id="cr_phase_note" class="cr-phase-note"></span>
    </div>
    <div id="cr_preset_strip" class="cr-preset-strip cr-hidden"></div>
    <div id="cr_preset_toolbar" class="cr-preset-toolbar cr-hidden">
    <input id="cr_preset_search" class="cr-search" type="search" placeholder="Search presets..." />
    <select id="cr_preset_char_filter" class="cr-preset-char-filter" title="Filter presets containing a character"><option value="">All characters</option></select>
    <button type="button" id="cr_preset_filter_clear" class="cr-pill-btn cr-hidden" title="Clear filters">✕</button>
    </div>
    <div id="cr_preset_edit_bar" class="cr-preset-edit-bar cr-hidden">
    <button type="button" id="cr_preset_back" class="cr-pill-btn"><i class="fa-solid fa-arrow-left"></i>&nbsp; Presets</button>
    <span id="cr_preset_edit_name" class="cr-preset-edit-name"></span>
    <button type="button" id="cr_preset_details_active" class="cr-pill-btn"><i class="fa-solid fa-pen"></i> Details</button>
    <button type="button" id="cr_preset_delete_active" class="cr-pill-btn cr-danger-btn"><i class="fa-solid fa-trash"></i> Delete</button>
    </div>
    <div id="cr_toolbar" class="cr-toolbar">
    <input id="cr_search" class="cr-search" type="search" placeholder="Search characters..." />
    <div class="cr-btn-group">
    <button type="button" class="cr-pill-btn cr-filter-btn cr-active" data-filter="all">All</button>
    <button type="button" class="cr-pill-btn cr-filter-btn" data-filter="enabled">Enabled</button>
    <button type="button" class="cr-pill-btn cr-filter-btn" data-filter="disabled">Disabled</button>
    </div>
    <div class="cr-btn-group">
    <button type="button" class="cr-pill-btn cr-view-btn" data-view="list" title="List view"><i class="fa-solid fa-list"></i></button>
    <button type="button" class="cr-pill-btn cr-view-btn" data-view="gallery" title="Gallery view"><i class="fa-solid fa-grip"></i></button>
    </div>
    <span id="cr_count" class="cr-count"></span>
    </div>
    <div id="cr_body" class="cr-body"></div>
    <div class="cr-footer">
    <div id="cr_pagination" class="cr-pagination cr-hidden"></div>
    <button type="button" id="cr_macros_btn" class="cr-macros-btn" title="Open macro cheatsheet">Macros</button>
    </div>
    </div>
    <div id="cr_card_popover" role="dialog" aria-label="Character Settings"></div>
    <div id="cr_macros_modal" role="dialog" aria-label="Macros Cheatsheet">${buildMacrosModalHtml()}</div>
    <div id="cr_preset_editor_modal" role="dialog" aria-modal="true" aria-label="Edit Preset"></div>
    <div id="cr_inline_dialog" role="dialog" aria-modal="true" aria-labelledby="cr_dlg_title">
    <div id="cr_dlg_title" class="cr-dialog-title"></div>
    <div id="cr_dlg_msg" class="cr-dialog-text cr-hidden"></div>
    <input id="cr_dlg_input" class="cr-dialog-input cr-hidden" type="text" />
    <div class="cr-dialog-actions">
    <button type="button" id="cr_dlg_cancel" class="cr-pill-btn">Cancel</button>
    <button type="button" id="cr_dlg_ok" class="cr-accent-btn">OK</button>
    </div>
    </div>
    `);

    const $panel = $('#cr_floating_panel');
    makePanelDraggableAndResizable($panel, $('#cr_header'));
    applyTheme();
    applyPanelLayout();

    $('#cr_floating_panel, #cr_card_popover, #cr_macros_modal, #cr_inline_dialog, #cr_preset_editor_modal')
    .on('keydown', 'input, select, textarea', e => e.stopPropagation());

    $('#cr_close_btn').on('click', closeRecallerPanel);
    $('#cr_macros_btn').on('click', openMacrosModal);
    $('#cr_macros_close').on('click', closeMacrosModal);

    $('#cr_macros_modal').on('click', '.cr-copy-btn', function () {
        const text = String($(this).data('copy') ?? '');
        navigator.clipboard?.writeText(text).then(() => {
            const $icon = $(this).find('i');
            $icon.removeClass('fa-regular fa-copy').addClass('fa-solid fa-check');
            setTimeout(() => $icon.removeClass('fa-solid fa-check').addClass('fa-regular fa-copy'), 1100);
        }).catch(() => {});
    });

    function submitInlineDialog() {
        const cb = inlineDialogCallback;
        const val = String($('#cr_dlg_input').val() ?? '').trim();
        closeInlineDialog();
        if (cb) cb(val);
    }

    $('#cr_dlg_cancel').on('click', closeInlineDialog);
    $('#cr_dlg_ok').on('click', submitInlineDialog);
    $('#cr_dlg_input').on('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); submitInlineDialog(); } else if (e.key === 'Escape') { e.preventDefault(); closeInlineDialog(); } });
    $('#cr_theme_toggle_btn').on('click', () => { uiState.showTheme = !uiState.showTheme; renderRecallerPanel(); });

    $panel.on('click', '.cr-tab', function () {
        uiState.showTheme = false; uiState.tab = String($(this).data('tab')); uiState.page = 1;
        if (uiState.tab !== 'presets') uiState.editingPresetId = null;
        renderRecallerPanel();
    });
    $panel.on('click', '.cr-filter-btn', function () { uiState.filter = String($(this).data('filter')); uiState.page = 1; renderRecallerPanel(); });
    $panel.on('click', '.cr-view-btn', function () {
        const settings = getSettings();
        uiState.viewMode = String($(this).data('view'));
        settings.lastViewMode = uiState.viewMode;
        SillyTavern.getContext().saveSettingsDebounced();
        renderRecallerPanel();
    });
    $('#cr_search').on('input', function () { uiState.search = String($(this).val() ?? ''); uiState.page = 1; renderRecallerPanel(); });

    $('#cr_preset_search').on('input', function () { uiState.presetSearch = String($(this).val() ?? ''); renderPresetsOverview($('#cr_body'), SillyTavern.getContext(), getSettings()); });
    $('#cr_preset_char_filter').on('change', function () { uiState.presetCharFilter = String($(this).val() ?? ''); renderPresetsOverview($('#cr_body'), SillyTavern.getContext(), getSettings()); });
    $('#cr_preset_filter_clear').on('click', () => { uiState.presetSearch = ''; uiState.presetCharFilter = ''; $('#cr_preset_search').val(''); $('#cr_preset_char_filter').val(''); renderPresetsOverview($('#cr_body'), SillyTavern.getContext(), getSettings()); });

    $('#cr_pagination').on('click', '[data-page-nav]', function () {
        const nav = String($(this).data('page-nav'));
        const chars = SillyTavern.getContext().characters || [];
        const searchLower = uiState.search.trim().toLowerCase();
        const filteredCount = chars.filter(c => {
            if (!c || !c.avatar) return false;
            const name = readRawField(c, 'name') || c.avatar;
            if (searchLower && !name.toLowerCase().includes(searchLower) && !c.avatar.toLowerCase().includes(searchLower)) return false;
            const entry = getDisplayEntry(c.avatar);
            if (uiState.filter === 'enabled') return entry.cfg.enabled;
            if (uiState.filter === 'disabled') return !entry.cfg.enabled;
            return true;
        }).length;
        const totalPages = Math.max(1, Math.ceil(filteredCount / getEffectivePageSize()));
        if (nav === 'first') uiState.page = 1;
        else if (nav === 'prev') uiState.page = Math.max(1, uiState.page - 1);
        else if (nav === 'next') uiState.page = Math.min(totalPages, uiState.page + 1);
        else if (nav === 'last') uiState.page = totalPages;
        renderRecallerPanel();
        if ($('#cr_body')[0]) $('#cr_body')[0].scrollTop = 0;
    });

        $('#cr_preset_strip').on('click', '[data-strip-preset]', function () {
            const chatKey = getCurrentChatKey();
            if (!chatKey) return;
            togglePresetLink('chat', chatKey, String($(this).data('strip-preset')));
            renderRecallerPanel();
        });

        $('#cr_body').on('click', '#cr_preset_create_btn', () => {
            const settings = getSettings();
            const id = `preset_${Date.now()}_${Math.floor(Math.random() * 1000)}`;
            settings.presets.push({ id, name: getUniquePresetName('Group Preset'), color: '', description: '', customImage: '', entries: {} });
            SillyTavern.getContext().saveSettingsDebounced();
            renderRecallerPanel();
        });

        function promptDeletePreset(preset, exitEdit = false) {
            openInlineDialog({
                title: 'Delete Preset',
                message: `Delete "${preset.name}" and unlink it from all chats and scenarios? Your character cards won't be affected.`,
                confirmLabel: 'Delete', danger: true,
                onConfirm: () => {
                    const settings = getSettings();
                    settings.presets = settings.presets.filter(p => p.id !== preset.id);
                    purgePresetLinks(preset.id);
                    if (exitEdit || uiState.editingPresetId === preset.id) uiState.editingPresetId = null;
                    SillyTavern.getContext().saveSettingsDebounced();
                    updateLauncherBadge();
                    renderRecallerPanel();
                },
            });
        }

        $('#cr_body').on('click', '[data-preset-action]', function () {
            const id = String($(this).closest('.cr-preset-card').data('preset-id'));
            const action = String($(this).data('preset-action'));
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

            $('#cr_body').on('input change', '[data-theme-key]', function () {
                const key = String($(this).data('theme-key'));
                const val = String($(this).val() ?? '');
                getSettings().theme[key] = val;
                $(this).siblings('[data-theme-swatch]').val(cssColorToHex(val));
                applyTheme(); SillyTavern.getContext().saveSettingsDebounced();
            });
            $('#cr_body').on('input', '[data-theme-swatch]', function () {
                const key = String($(this).data('theme-swatch'));
                const hex = String($(this).val() ?? '');
                getSettings().theme[key] = hex;
                $(this).siblings('[data-theme-key]').val(hex);
                applyTheme(); SillyTavern.getContext().saveSettingsDebounced();
            });
            $('#cr_body').on('click', '[data-theme-reset]', function () {
                const key = String($(this).data('theme-reset'));
                getSettings().theme[key] = DEFAULT_THEME[key];
                const $wrap = $(this).closest('.cr-theme-input-wrap');
                $wrap.find('[data-theme-key]').val(DEFAULT_THEME[key]);
                $wrap.find('[data-theme-swatch]').val(cssColorToHex(DEFAULT_THEME[key]));
                applyTheme(); SillyTavern.getContext().saveSettingsDebounced();
            });

            $('#cr_body').on('click', '.cr-state-btn, .cr-reset-override-btn', function () {
                const $row = $(this).closest('.cr-card-row');
                const avatar = String($row.data('avatar'));
                const action = String($(this).data('action'));
                const chars = SillyTavern.getContext().characters || [];

                if (action === 'reset-override') {
                    const entry = resetChatOverride(avatar);
                    syncListRowUi($row, avatar, entry);
                    $row.find('.cr-controls').replaceWith(buildControlsHtml(entry.cfg));
                    autoSizeAllSelects($row);
                    $('#cr_count').text(`${getCurrentTabEnabledCount(chars)} / ${chars.length}`);
                    return;
                }
                const entry = writeDisplayEntry(avatar, cfg => { cfg.enabled = (action === 'enable'); });
                syncListRowUi($row, avatar, entry);
                $('#cr_count').text(`${getCurrentTabEnabledCount(chars)} / ${chars.length}`);
            });

            let pressTimer = null, longPressFired = false, pressStartX = 0, pressStartY = 0;

            $('#cr_body').on('click', '.cr-gallery-gear', function (e) {
                e.stopPropagation();
                const $card = $(this).closest('.cr-gallery-card');
                openCardPopover(String($card.data('avatar')), $card[0]);
            });
            $('#cr_body').on('pointerdown', '.cr-gallery-card', function (e) {
                if ($(e.target).closest('.cr-gallery-gear').length) return;
                if (e.button !== 0 && e.pointerType === 'mouse') return;
                clearTimeout(pressTimer); longPressFired = false;
                pressStartX = e.clientX; pressStartY = e.clientY;
                const cardEl = this, avatar = String($(cardEl).data('avatar'));
                pressTimer = setTimeout(() => { longPressFired = true; openCardPopover(avatar, cardEl); }, 500);
            });
            $('#cr_body').on('pointermove', '.cr-gallery-card', function (e) {
                if (pressTimer && Math.hypot(e.clientX - pressStartX, e.clientY - pressStartY) > 8) { clearTimeout(pressTimer); pressTimer = null; }
            });
            $('#cr_body').on('pointerup pointercancel pointerleave', '.cr-gallery-card', () => { clearTimeout(pressTimer); pressTimer = null; });
            $('#cr_body').on('contextmenu', '.cr-gallery-card', function (e) {
                e.preventDefault(); clearTimeout(pressTimer); pressTimer = null;
                if (!longPressFired) openCardPopover(String($(this).data('avatar')), this);
            });
                $('#cr_body').on('click', '.cr-gallery-card', function (e) {
                    if ($(e.target).closest('.cr-gallery-gear').length) return;
                    if (longPressFired) { longPressFired = false; return; }
                    const avatar = String($(this).data('avatar'));
                    const current = getDisplayEntry(avatar);
                    const entry = writeDisplayEntry(avatar, c => { c.enabled = !current.cfg.enabled; });
                    const $card = $(this);
                    $card.toggleClass('is-enabled', entry.cfg.enabled).toggleClass('is-disabled', !entry.cfg.enabled);
                    updateCardChips($card, avatar, entry);
                    if ($('#cr_card_popover').hasClass('cr-open') && uiState.popoverAvatar === avatar) {
                        syncPopoverUi($('#cr_card_popover'), avatar, entry);
                    }
                    const chars = SillyTavern.getContext().characters || [];
                    $('#cr_count').text(`${getCurrentTabEnabledCount(chars)} / ${chars.length}`);
                });

                function handleControlUpdate(el, avatar) {
                    if (!avatar) return;
                    const prop = String($(el).data('prop'));
                    const rawVal = $(el).val();

                    const entry = writeDisplayEntry(avatar, (c) => {
                        if (prop === 'depth' || prop === 'order' || prop === 'trigger') {
                            let num = Number.parseInt(rawVal, 10);
                            if (!Number.isFinite(num)) num = 0;
                            if (prop === 'trigger') num = Math.min(100, Math.max(0, num));
                            if (prop === 'depth' || prop === 'order') num = Math.max(0, num);
                            c[prop] = num;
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
                        if (isCombo) {
                            $scope.find('.cr-ctrl-combo').html(`<span class="cr-combo-tray-label">Fields:</span>${buildComboPillsHtml(entry.cfg.customCombo)}`);
                        }
                    }
                    if (el.tagName === 'SELECT') autoSizeSelect(el);

                    if (uiState.viewMode === 'gallery') {
                        const $card = $('#cr_body').find('.cr-gallery-card').filter((_, c) => String($(c).data('avatar')) === avatar);
                        if ($card.length) updateCardChips($card, avatar, entry);
                        if ($('#cr_card_popover').hasClass('cr-open') && uiState.popoverAvatar === avatar) {
                            syncPopoverUi($('#cr_card_popover'), avatar, entry);
                            clampPopoverInBounds($('#cr_card_popover'));
                        }
                    } else {
                        const $row = $(el).closest('.cr-card-row');
                        if ($row.length) syncListRowUi($row, avatar, entry);
                    }
                }

                function handleComboToggle(btnEl, avatar) {
                    if (!avatar) return;
                    const fieldKey = String($(btnEl).data('combo-field'));
                    const entry = writeDisplayEntry(avatar, (c) => {
                        const cur = Array.isArray(c.customCombo) ? c.customCombo : (getSettings().defaultPlacement?.customCombo || DEFAULT_COMBO);
                        const set = new Set(cur);
                        if (set.has(fieldKey)) set.delete(fieldKey); else set.add(fieldKey);
                        c.customCombo = normalizeComboArray([...set]);
                    });
                    const $tray = $(btnEl).closest('.cr-ctrl-combo');
                    const activeSet = new Set(normalizeComboArray(entry.cfg.customCombo));
                    $tray.find('[data-combo-field]').each(function () {
                        $(this).toggleClass('cr-active', activeSet.has(String($(this).data('combo-field'))));
                    });

                    if (uiState.viewMode === 'gallery') {
                        const $card = $('#cr_body').find('.cr-gallery-card').filter((_, c) => String($(c).data('avatar')) === avatar);
                        if ($card.length) updateCardChips($card, avatar, entry);
                        if ($('#cr_card_popover').hasClass('cr-open') && uiState.popoverAvatar === avatar) syncPopoverUi($('#cr_card_popover'), avatar, entry);
                    } else {
                        const $row = $(btnEl).closest('.cr-card-row');
                        if ($row.length) syncListRowUi($row, avatar, entry);
                    }
                }

                $('#cr_body').on('change input', '.cr-card-row [data-prop]', function () { handleControlUpdate(this, String($(this).closest('.cr-card-row').data('avatar'))); });
                $('#cr_body').on('click', '.cr-card-row [data-combo-field]', function () { handleComboToggle(this, String($(this).closest('.cr-card-row').data('avatar'))); });

                $('#cr_card_popover').on('click', '#cr_popover_close', closeCardPopover);
                $('#cr_card_popover').on('click', '#cr_pop_reset_ovr', function () {
                    const avatar = uiState.popoverAvatar;
                    if (!avatar) return;
                    const entry = resetChatOverride(avatar);
                    const $pop = $('#cr_card_popover');
                    syncPopoverUi($pop, avatar, entry);
                    $pop.find('.cr-controls').replaceWith(buildControlsHtml(entry.cfg));
                    autoSizeAllSelects($pop);
                    clampPopoverInBounds($pop);

                    const $card = $('#cr_body').find('.cr-gallery-card').filter((_, c) => String($(c).data('avatar')) === avatar);
                    if ($card.length) { $card.toggleClass('is-enabled', entry.cfg.enabled).toggleClass('is-disabled', !entry.cfg.enabled); updateCardChips($card, avatar, entry); }
                    const chars = SillyTavern.getContext().characters || [];
                    $('#cr_count').text(`${getCurrentTabEnabledCount(chars)} / ${chars.length}`);
                });
                $('#cr_card_popover').on('click', '[data-pop-action]', function () {
                    const avatar = uiState.popoverAvatar;
                    if (!avatar) return;
                    const entry = writeDisplayEntry(avatar, c => { c.enabled = ($(this).data('pop-action') === 'enable'); });
                    syncPopoverUi($('#cr_card_popover'), avatar, entry);

                    const $card = $('#cr_body').find('.cr-gallery-card').filter((_, c) => String($(c).data('avatar')) === avatar);
                    if ($card.length) { $card.toggleClass('is-enabled', entry.cfg.enabled).toggleClass('is-disabled', !entry.cfg.enabled); updateCardChips($card, avatar, entry); }
                    const chars = SillyTavern.getContext().characters || [];
                    $('#cr_count').text(`${getCurrentTabEnabledCount(chars)} / ${chars.length}`);
                });
                $('#cr_card_popover').on('change input', '[data-prop]', function () { handleControlUpdate(this, uiState.popoverAvatar); });
                $('#cr_card_popover').on('click', '[data-combo-field]', function () { handleComboToggle(this, uiState.popoverAvatar); });

                $(document).on('pointerdown', (e) => {
                    const $target = $(e.target);
                    if ($('#cr_inline_dialog').hasClass('cr-open')) { if (!$target.closest('#cr_inline_dialog').length) closeInlineDialog(); return; }
                    if ($('#cr_preset_editor_modal').hasClass('cr-open')) { if (!$target.closest('#cr_preset_editor_modal').length) closePresetEditorModal(); return; }
                    if ($('#cr_macros_modal').hasClass('cr-open')) { if (!$target.closest('#cr_macros_modal, #cr_macros_btn').length) closeMacrosModal(); return; }
                    if ($('#cr_active_list_popover').hasClass('cr-open')) { if (!$target.closest('#cr_active_list_popover, #cr_floating_launcher').length) closeActiveListPopover(); return; }
                    if (uiState.popoverAvatar) {
                        const $clickedCard = $target.closest('.cr-gallery-card');
                        const sameCard = $clickedCard.length && String($clickedCard.data('avatar')) === uiState.popoverAvatar;
                        if (!$target.closest('#cr_card_popover, .cr-gallery-gear').length && !sameCard) closeCardPopover();
                        return;
                    }
                    if ($('#cr_floating_panel').hasClass('cr-open') && getSettings().closeOnOutsideClick) {
                        if (!$target.closest('#cr_floating_panel, #cr_floating_launcher, #cm_open_recaller, #cr_wand_btn').length) closeRecallerPanel();
                    }
                });

                $(document).on('keydown', (e) => {
                    if (e.key !== 'Escape') return;
                    if ($('#cr_inline_dialog').hasClass('cr-open')) closeInlineDialog();
                    else if ($('#cr_preset_editor_modal').hasClass('cr-open')) closePresetEditorModal();
                    else if ($('#cr_macros_modal').hasClass('cr-open')) closeMacrosModal();
                    else if ($('#cr_active_list_popover').hasClass('cr-open')) closeActiveListPopover();
                    else if (uiState.popoverAvatar) closeCardPopover();
                    else if ($('#cr_floating_panel').hasClass('cr-open')) closeRecallerPanel();
                });
}

function registerSlashCommands() {
    if (slashRegistered) return;
    const ctx = globalThis.SillyTavern?.getContext?.();
    if (!ctx) return;
    const handler = (_args, value) => {
        const action = String(value ?? '').trim().toLowerCase();
        if (action === 'open' || action === 'show') openRecallerPanel();
        else if (action === 'close' || action === 'hide') closeRecallerPanel();
        else toggleRecallerPanel();
        return '';
    };
    try {
        if (ctx.SlashCommandParser?.addCommandObject && ctx.SlashCommand?.fromProps) {
            ctx.SlashCommandParser.addCommandObject(ctx.SlashCommand.fromProps({ name: 'recaller', callback: handler, helpString: 'Opens, closes, or toggles Character Recaller. Usage: /recaller [open|close|toggle]' }));
            slashRegistered = true;
        } else if (typeof ctx.registerSlashCommand === 'function') {
            ctx.registerSlashCommand('recaller', handler, [], 'Opens, closes, or toggles Character Recaller.');
            slashRegistered = true;
        }
    } catch (err) {
        console.warn('[Character Recaller] Could not register /recaller command:', err);
    }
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
        ctx.eventSource.once(ctx.event_types.APP_READY, () => {
            registerCardMacros(); registerWorldInfoHook(); registerSlashCommands(); addWandMenuButton(); updateLauncherBadge();
        });
    }
    if (ctx.eventSource && ctx.event_types?.CHAT_CHANGED) {
        ctx.eventSource.on(ctx.event_types.CHAT_CHANGED, () => {
            uiState.page = 1; updateLauncherBadge();
            if ($('#cr_floating_panel').hasClass('cr-open')) renderRecallerPanel();
        });
    }

    const settings = getSettings();
    const { saveSettingsDebounced } = ctx;

    const html = `
    <div id="character_recaller_settings" class="character-recaller-settings">
    <div class="inline-drawer">
    <div class="inline-drawer-toggle inline-drawer-header">
    <b>Character Recaller</b>
    <div class="inline-drawer-icon fa-solid fa-circle-chevron-down down"></div>
    </div>
    <div class="inline-drawer-content">
    <button type="button" id="cm_open_recaller" class="menu_button marginBot5" style="width:100%;">
    <i class="fa-solid fa-users"></i>&nbsp; Open Character Recaller
    </button>
    <label class="checkbox_label marginBot5" for="cm_enabled"><input id="cm_enabled" type="checkbox" /><span>Enable Character Recaller</span></label>
    <label class="checkbox_label marginBot5" for="cm_show_fab"><input id="cm_show_fab" type="checkbox" /><span>Show floating quick-open button</span></label>
    <div class="flex-container flexFlowColumn marginTop5">
    <label for="cm_missing_mode">When character or field is missing</label>
    <select id="cm_missing_mode" class="text_pole">
    <option value="empty">Output nothing (silent)</option>
    <option value="placeholder">Show [Missing card: Name]</option>
    </select>
    </div>
    <small class="marginTop5" style="display:block; opacity:0.78; line-height:1.4;">
    Placement, view mode, custom combos, card size, pagination, image quality, drag/resize, animations, theme &amp; reset options are inside the <b>⚙ Settings</b> button inside Character Recaller.<br/>
    <b>Command:</b> <code>/recaller</code>
    </small>
    </div>
    </div>
    </div>
    `;

    const container = $('#extensions_settings2').length ? $('#extensions_settings2') : $('#extensions_settings');
    container.append(html);

    $('#cm_open_recaller').on('click', openRecallerPanel);
    $('#cm_enabled').prop('checked', Boolean(settings.enabled)).on('change', function () {
        settings.enabled = $(this).prop('checked'); applyFloatingButtonVisibility(); saveSettingsDebounced();
        if ($('#cr_floating_panel').hasClass('cr-open')) renderRecallerPanel();
    });
        $('#cm_show_fab').prop('checked', Boolean(settings.showFloatingButton)).on('change', function () {
            settings.showFloatingButton = $(this).prop('checked'); applyFloatingButtonVisibility(); saveSettingsDebounced();
        });
        $('#cm_missing_mode').val(settings.missingMode).on('change', function () {
            settings.missingMode = String($(this).val()); saveSettingsDebounced();
        });

        setupFloatingLauncher();
        addWandMenuButton();
});