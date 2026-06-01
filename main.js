var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
	for (var name in all)
		__defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
	if ((from && typeof from === 'object') || typeof from === 'function') {
		for (let key of __getOwnPropNames(from))
			if (!__hasOwnProp.call(to, key) && key !== except)
				__defProp(to, key, {
					get: () => from[key],
					enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable,
				});
	}
	return to;
};
var __toCommonJS = (mod) =>
	__copyProps(__defProp({}, '__esModule', { value: true }), mod);

// src/main.ts
var main_exports = {};
__export(main_exports, {
	default: () => EngramTracePlugin,
});
module.exports = __toCommonJS(main_exports);
var import_obsidian = require('obsidian');
var DEFAULT_ACTIVITIES = [
	{
		id: 'rest',
		label: '\u041E\u0442\u0434\u044B\u0445',
		color: '#37d79a',
		icon: '\u{1F634}',
	},
	{
		id: 'walk',
		label: '\u041F\u0440\u043E\u0433\u0443\u043B\u043A\u0430',
		color: '#34d399',
		icon: '\u{1F6B6}',
	},
	{
		id: 'shorts',
		label: '\u0412\u0438\u0434\u0435\u043E Shorts',
		color: '#2d9a67',
		icon: '\u{1F4F1}',
	},
	{
		id: 'video_stupid',
		label: '\u0412\u0438\u0434\u0435\u043E \u0442\u0443\u043F\u044B\u0435',
		color: '#2bb675',
		icon: '\u{1F4FA}',
	},
	{
		id: 'video_smart',
		label: '\u0412\u0438\u0434\u0435\u043E \u0443\u043C\u043D\u044B\u0435',
		color: '#49d0b9',
		icon: '\u{1F393}',
	},
	{
		id: 'reading',
		label: '\u0427\u0442\u0435\u043D\u0438\u0435',
		color: '#a59eff',
		icon: '\u{1F4DA}',
	},
	{
		id: 'learning',
		label: '\u041E\u0431\u0443\u0447\u0435\u043D\u0438\u0435',
		color: '#84a1f5',
		icon: '\u{1F9E0}',
	},
	{
		id: 'english',
		label: '\u0410\u043D\u0433\u043B\u0438\u0439\u0441\u043A\u0438\u0439',
		color: '#60a5fa',
		icon: '\u{1F1EC}\u{1F1E7}',
	},
	{ id: 'obsidian', label: 'Obsidian', color: '#7c3aed', icon: '\u{1F4DD}' },
	{
		id: 'coding',
		label: '\u041A\u043E\u0434',
		color: '#ab6cf9',
		icon: '\u{1F4BB}',
	},
	{
		id: 'programming_theory',
		label:
			'\u041F\u0440\u043E\u0433\u0440\u0430\u043C\u043C\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 \u0442\u0435\u043E\u0440\u0438\u044F',
		color: '#9b4ef9',
		icon: '\u{1F4D6}',
	},
	{
		id: 'react_theory',
		label: 'React \u0442\u0435\u043E\u0440\u0438\u044F',
		color: '#58c4dc',
		icon: '\u269B\uFE0F',
	},
	{
		id: 'angular_theory',
		label: 'Angular \u0442\u0435\u043E\u0440\u0438\u044F',
		color: '#e23267',
		icon: '\u{1F170}\uFE0F',
	},
	{
		id: 'code_problems',
		label: 'Code Problems',
		color: '#ee7e4f',
		icon: '\u{1F9E9}',
	},
	{
		id: 'creativity',
		label: '\u0422\u0432\u043E\u0440\u0447\u0435\u0441\u0442\u0432\u043E',
		color: '#e9589e',
		icon: '\u{1F3A8}',
	},
	{
		id: 'guitar',
		label: '\u0413\u0438\u0442\u0430\u0440\u0430',
		color: '#e63775',
		icon: '\u{1F3B8}',
	},
	{
		id: 'sport',
		label: '\u0421\u043F\u043E\u0440\u0442',
		color: '#f25731',
		icon: '\u{1F3CB}\uFE0F',
	},
	{
		id: 'work',
		label: '\u0420\u0430\u0431\u043E\u0442\u0430',
		color: '#eea34f',
		icon: '\u{1F4BC}',
	},
	{
		id: 'eat',
		label: '\u0415\u0441\u0442\u044C',
		color: '#d9202a',
		icon: '\u{1F37D}\uFE0F',
	},
	{
		id: 'cooking',
		label: '\u0413\u043E\u0442\u043E\u0432\u043A\u0430',
		color: '#c11f27',
		icon: '\u{1F373}',
	},
	{
		id: 'communication',
		label: '\u041E\u0431\u0449\u0435\u043D\u0438\u0435',
		color: '#ee878c',
		icon: '\u{1F4AC}',
	},
	{
		id: 'planning',
		label:
			'\u041F\u043B\u0430\u043D\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435',
		color: '#78716C',
		icon: '\u{1F4C5}',
	},
	{
		id: 'road',
		label: '\u0414\u043E\u0440\u043E\u0433\u0430',
		color: '#949dad',
		icon: '\u{1F697}',
	},
	{
		id: 'misc',
		label: '\u0415\u0440\u0443\u043D\u0434\u0430',
		color: '#6b7280',
		icon: '\u{1F937}',
	},
	{
		id: 'forgot',
		label: '\u0417\u0430\u0431\u044B\u043B',
		color: '#52525b',
		icon: '\u2753',
	},
];
var DEFAULT_SETTINGS = {
	defaultHatchSpacing: 7,
	defaultHatchAngle: 45,
	defaultHatchWidth: 1.5,
	defaultShowStats: true,
	defaultShowLegend: true,
	defaultShowTicks: true,
	defaultBarHeight: 40,
	defaultHeatmapMode: 'year',
	defaultHeatmapShowSwitcher: true,
	activityTypes: DEFAULT_ACTIVITIES,
	dailyNoteFolder: '01 Daily',
	dailyNoteDateFormat: 'YYYY-MM-DD',
	activityEntryKey: 'ehht-entries',
};
function hexToRgb(hex) {
	const c = hex.replace('#', '');
	const full =
		c.length === 3
			? c
					.split('')
					.map((x) => x + x)
					.join('')
			: c;
	return [
		parseInt(full.slice(0, 2), 16),
		parseInt(full.slice(2, 4), 16),
		parseInt(full.slice(4, 6), 16),
	];
}
function rgba(hex, alpha) {
	const [r, g, b] = hexToRgb(hex);
	return `rgba(${r},${g},${b},${alpha})`;
}
function isDark() {
	return document.body.classList.contains('theme-dark');
}
function randomId() {
	return Math.random().toString(36).slice(2, 9);
}
function nowHHMM() {
	const d = /* @__PURE__ */ new Date();
	return `${d.getHours().toString().padStart(2, '0')}:${d.getMinutes().toString().padStart(2, '0')}`;
}
function hhmmToFrac(hhmm) {
	const [h, m] = hhmm.split(':').map(Number);
	return h + (m || 0) / 60;
}
function fracToHHMM(value) {
	const hours = Math.floor(value);
	const minutes = Math.round((value - hours) * 60);
	return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
}
function hhmmToMinutes(hhmm) {
	if (!hhmm || !/^\d{1,2}:\d{2}$/.test(hhmm)) return null;
	const [h, m] = hhmm.split(':').map(Number);
	if (h < 0 || h > 23 || m < 0 || m > 59) return null;
	return h * 60 + m;
}
function entryKey(settings) {
	return settings.activityEntryKey || 'ehht-entries';
}
function dateKeyForFile(file) {
	const fromName =
		file == null ? void 0 : file.basename.match(/(\d{4}-\d{2}-\d{2})/);
	if (fromName) return fromName[1];
	return (0, import_obsidian.moment)().format('YYYY-MM-DD');
}
function escapeRegExp(value) {
	return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
function roundHours(value) {
	return Math.round(value * 100) / 100;
}
function slugifyActivityId(label) {
	const slug = label
		.toLowerCase()
		.normalize('NFKD')
		.replace(/[^\w\s-]/g, '')
		.replace(/[\s_-]+/g, '-')
		.replace(/^-+|-+$/g, '');
	return slug || `activity-${randomId()}`;
}
function cfgBool(val, fallback) {
	if (val === void 0) return fallback;
	return val !== 'false' && val !== '0';
}
function normalizeEntry(raw, fallbackDate) {
	if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
	const src = raw;
	const from =
		typeof src.from === 'number'
			? fracToHHMM(src.from)
			: String(src.from || '');
	const to =
		src.to === void 0 || src.to === null
			? void 0
			: typeof src.to === 'number'
				? fracToHHMM(src.to)
				: String(src.to);
	if (hhmmToMinutes(from) === null) return null;
	if (to && hhmmToMinutes(to) === null) return null;
	const label = String(
		src.label ||
			src.activityId ||
			'\u0410\u043A\u0442\u0438\u0432\u043D\u043E\u0441\u0442\u044C',
	);
	const activityId = String(src.activityId || slugifyActivityId(label));
	return {
		id: String(src.id || randomId()),
		date: String(src.date || fallbackDate),
		activityId,
		label,
		color: String(src.color || '#3b7dd8'),
		from,
		to,
		note: src.note ? String(src.note) : void 0,
		done: Boolean(src.done || to),
	};
}
function normalizeEntries(raw, fallbackDate) {
	if (!Array.isArray(raw)) return [];
	return raw.map((item) => normalizeEntry(item, fallbackDate)).filter(Boolean);
}
function entryDurationHours(entry) {
	if (!entry.done || !entry.to) return 0;
	const from = hhmmToMinutes(entry.from);
	const to = hhmmToMinutes(entry.to);
	if (from === null || to === null || to <= from) return 0;
	return (to - from) / 60;
}
function isDoneEntry(entry) {
	return entry.done && !!entry.to && entryDurationHours(entry) > 0;
}
function sortEntriesByTime(entries) {
	return [...entries].sort((a, b) => {
		var _a, _b;
		const am = (_a = hhmmToMinutes(a.from)) != null ? _a : 0;
		const bm = (_b = hhmmToMinutes(b.from)) != null ? _b : 0;
		return am - bm;
	});
}
function entriesToTimeSegments(entries, dateFilter) {
	return entries
		.filter((e) => isDoneEntry(e) && (!dateFilter || e.date === dateFilter))
		.map((e) => ({
			from: hhmmToFrac(e.from),
			to: hhmmToFrac(e.to),
			label: e.label,
			color: e.color,
		}));
}
function aggregateEntries(entries, dateFilter) {
	const map = {};
	entries
		.filter((e) => isDoneEntry(e) && (!dateFilter || e.date === dateFilter))
		.forEach((e) => {
			if (!map[e.activityId])
				map[e.activityId] = {
					id: e.activityId,
					label: e.label,
					color: e.color,
					count: 0,
					hours: 0,
				};
			map[e.activityId].count += 1;
			map[e.activityId].hours += entryDurationHours(e);
		});
	return Object.values(map).map((item) => ({
		...item,
		hours: roundHours(item.hours),
	}));
}
function entriesToProgressSegments(entries, valueMode, dateFilter) {
	const mode = valueMode === 'count' ? 'count' : 'hours';
	return aggregateEntries(entries, dateFilter)
		.map((item) => ({
			val: mode === 'count' ? item.count : item.hours,
			label: item.label,
			color: item.color,
		}))
		.filter((item) => item.val > 0);
}
function entryMatchesMetric(entry, metric, activityTypes) {
	const n = metric.toLowerCase();
	if (['all', 'events', 'event', 'hours', 'activity', 'activities'].includes(n))
		return true;
	if (entry.activityId.toLowerCase() === n || entry.label.toLowerCase() === n)
		return true;
	// Group support: if metric is a group id, match any activity that has it in groupIds[]
	// Also support legacy parentId for backward compatibility during migration
	if (activityTypes) {
		const entryAct = activityTypes.find((a) => a.id === entry.activityId);
		if (entryAct) {
			// New: groupIds[] many-to-many
			if (
				Array.isArray(entryAct.groupIds) &&
				entryAct.groupIds.some((gid) => gid.toLowerCase() === n)
			)
				return true;
			// Legacy: parentId single string (backward compat)
			if (entryAct.parentId && entryAct.parentId.toLowerCase() === n)
				return true;
		}
		// Also check if metric itself is an activity that acts as a group:
		// if metric matches a group (isGroup:true or has members), match its members
		const metricAct = activityTypes.find((a) => a.id.toLowerCase() === n);
		if (metricAct && metricAct.isGroup) {
			// Already handled above via groupIds on entry side
		}
	}
	return false;
}
function heatmapFromEntries(
	entries,
	metric,
	valueMode,
	fallbackDate,
	activityTypes,
) {
	const mode = valueMode === 'count' || metric === 'events' ? 'count' : 'hours';
	const result = {};
	entries.filter(isDoneEntry).forEach((e) => {
		if (!entryMatchesMetric(e, metric, activityTypes)) return;
		const dk = e.date || fallbackDate;
		const val = mode === 'count' ? 1 : entryDurationHours(e);
		result[dk] = roundHours((result[dk] || 0) + val);
	});
	return result;
}
function syncTrackerFrontmatter(fm, settings, entries, dateKey) {
	const key = entryKey(settings);
	const normalized = entries.map((e) => ({
		id: e.id,
		date: e.date || dateKey,
		activityId: e.activityId,
		label: e.label,
		color: e.color,
		from: e.from,
		...(e.to ? { to: e.to } : {}),
		...(e.note ? { note: e.note } : {}),
		done: Boolean(e.done && e.to),
	}));
	fm[key] = normalized;
	const done = normalizeEntries(normalized, dateKey).filter(isDoneEntry);
	const aggregates = aggregateEntries(done, dateKey);
	const totalHours = roundHours(
		done.reduce((sum, e) => sum + entryDurationHours(e), 0),
	);
	fm['tracker-day'] = entriesToTimeSegments(done, dateKey);
	fm['tracker-progress'] = entriesToProgressSegments(done, 'hours', dateKey);
	fm['ehht-stats'] = {
		date: dateKey,
		count: done.length,
		hours: totalHours,
		activities: Object.fromEntries(
			aggregates.map((item) => [
				item.id,
				{
					label: item.label,
					color: item.color,
					count: item.count,
					hours: item.hours,
				},
			]),
		),
	};
	fm['tracker-heatmap-events'] = { [dateKey]: done.length };
	fm['tracker-heatmap-hours'] = { [dateKey]: totalHours };
	aggregates.forEach((item) => {
		fm[`tracker-heatmap-${item.id}`] = { [dateKey]: item.hours };
	});
}
function drawHatch(
	ctx,
	x,
	y,
	w,
	h,
	color,
	angle = 45,
	spacing = 7,
	lineW = 1.5,
) {
	ctx.save();
	ctx.beginPath();
	ctx.rect(x, y, w, h);
	ctx.clip();
	ctx.strokeStyle = color;
	ctx.lineWidth = lineW;
	const diag = Math.sqrt(w * w + h * h);
	const rad = (angle * Math.PI) / 180;
	const cos = Math.cos(rad),
		sin = Math.sin(rad);
	for (let i = -diag; i < diag + w + h; i += spacing) {
		const sx = x + i * cos,
			sy = y + i * sin;
		ctx.beginPath();
		ctx.moveTo(sx + diag * sin, sy - diag * cos);
		ctx.lineTo(sx - diag * sin, sy + diag * cos);
		ctx.stroke();
	}
	ctx.restore();
}
function drawSegmentToCanvas(canvas, color, settings) {
	canvas.width = 20;
	canvas.height = 10;
	const ctx = canvas.getContext('2d');
	const alpha = isDark() ? 0.75 : 0.7;
	ctx.fillStyle = rgba(color, isDark() ? 0.18 : 0.13);
	ctx.fillRect(0, 0, 20, 10);
	drawHatch(
		ctx,
		0,
		0,
		20,
		10,
		rgba(color, alpha),
		settings.defaultHatchAngle,
		settings.defaultHatchSpacing - 2,
		settings.defaultHatchWidth,
	);
}
function parseBlock(raw) {
	const lines = raw
		.split('\n')
		.map((l) => l.trim())
		.filter(Boolean);
	const config = {};
	const dataLines = [];
	for (const line of lines) {
		if (line.startsWith('//') || line.startsWith('#!')) continue;
		const kv = line.match(/^([a-zA-Z0-9_-]+)\s*:\s*(.+)$/);
		if (kv && !line.startsWith('[')) {
			config[kv[1]] = kv[2].trim();
		} else {
			dataLines.push(line);
		}
	}
	return { config, lines: dataLines };
}
function parseDayLine(line) {
	const m = line.match(
		/^\[(\d{1,2})(?::(\d{2}))?[-–](\d{1,2})(?::(\d{2}))?\]\s*(.+?)(?:\s+(#[0-9a-fA-F]{3,6}))?$/,
	);
	if (!m) return null;
	const from = parseInt(m[1]) + (m[2] ? parseInt(m[2]) / 60 : 0);
	const to = parseInt(m[3]) + (m[4] ? parseInt(m[4]) / 60 : 0);
	const color = m[6] || '#3b7dd8';
	if (from >= to || to > 24) return null;
	return { from, to, label: m[5].trim(), color };
}
function parseProgressLine(line) {
	const m = line.match(
		/^\[(\d+(?:\.\d+)?)(%?)\]\s*(.+?)(?:\s+(#[0-9a-fA-F]{3,6}))?$/,
	);
	if (!m) return null;
	return {
		val: parseFloat(m[1]),
		label: m[3].trim(),
		color: m[4] || '#6b4fbb',
	};
}
function renderTitle(container, title) {
	if (title) container.createDiv({ cls: 'tracker-title', text: title });
}
function renderDayTimeline(container, segments, settings, config = {}) {
	container.empty();
	container.addClass('tracker-day-timeline');
	const showStats = cfgBool(config.showStats, settings.defaultShowStats);
	const showLegend = cfgBool(config.showLegend, settings.defaultShowLegend);
	const showTicks = cfgBool(config.showTicks, settings.defaultShowTicks);
	const barH = parseInt(config.height || String(settings.defaultBarHeight));
	const showBg = cfgBool(config.showBg, true);
	const showFrame = cfgBool(config.showFrame, true);
	renderTitle(container, config.title);
	if (showStats) {
		const usedH = segments.reduce((s, seg) => s + (seg.to - seg.from), 0);
		if (segments.length) {
			container.createDiv({
				cls: 'tracker-stats',
				text: `${usedH.toFixed(1)}\u0447 \u0438\u0437 24 \xB7 ${Math.round((usedH / 24) * 100)}% \u0434\u043D\u044F`,
			});
		}
	}
	const barWrap = container.createDiv({ cls: 'tracker-bar-wrap' });
	if (!showFrame) barWrap.addClass('tracker-no-frame');
	barWrap.style.height = barH + 'px';
	const canvas = barWrap.createEl('canvas', { cls: 'tracker-canvas' });
	const redraw = () => {
		const W = barWrap.clientWidth || 600,
			H = barH,
			dpr = window.devicePixelRatio || 1;
		canvas.width = W * dpr;
		canvas.height = H * dpr;
		canvas.style.width = W + 'px';
		canvas.style.height = H + 'px';
		const ctx = canvas.getContext('2d');
		ctx.scale(dpr, dpr);
		ctx.clearRect(0, 0, W, H);
		const dark = isDark();
		if (showBg) {
			ctx.fillStyle = dark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.04)';
			ctx.beginPath();
			ctx.roundRect(0, 0, W, H, 6);
			ctx.fill();
		}
		segments.forEach((seg) => {
			const x = (seg.from / 24) * W,
				w = ((seg.to - seg.from) / 24) * W;
			if (w < 1) return;
			ctx.fillStyle = rgba(seg.color, dark ? 0.18 : 0.13);
			ctx.fillRect(x, 0, w, H);
			drawHatch(
				ctx,
				x,
				0,
				w,
				H,
				rgba(seg.color, dark ? 0.75 : 0.7),
				settings.defaultHatchAngle,
				settings.defaultHatchSpacing,
				settings.defaultHatchWidth,
			);
			if (w > 30) {
				ctx.fillStyle = rgba(seg.color, dark ? 0.95 : 0.85);
				ctx.font = `bold ${Math.min(10, Math.floor(H * 0.28))}px monospace`;
				ctx.textAlign = 'center';
				ctx.textBaseline = 'middle';
				const lbl =
					seg.label.length > 9 ? seg.label.slice(0, 8) + '\u2026' : seg.label;
				ctx.fillText(lbl, x + w / 2, H / 2);
			}
		});
		const gridAlpha = dark ? 0.12 : 0.09;
		for (let h = 0; h <= 24; h++) {
			const gx = (h / 24) * W;
			ctx.strokeStyle = dark
				? `rgba(255,255,255,${gridAlpha})`
				: `rgba(0,0,0,${gridAlpha})`;
			ctx.lineWidth = h % 6 === 0 ? 0.8 : 0.35;
			ctx.beginPath();
			ctx.moveTo(gx, 0);
			ctx.lineTo(gx, H);
			ctx.stroke();
		}
	};
	redraw();
	if (segments.length === 0)
		barWrap.createDiv({
			cls: 'tracker-empty-bar',
			text: '\u043D\u0435\u0442 \u0434\u0430\u043D\u043D\u044B\u0445',
		});
	if (showTicks) {
		const ticks = container.createDiv({ cls: 'tracker-ticks' });
		[0, 3, 6, 9, 12, 15, 18, 21, 24].forEach((h) =>
			ticks.createSpan({ cls: 'tracker-tick', text: h + ':00' }),
		);
	}
	if (showLegend && segments.length > 0) {
		const legend = container.createDiv({ cls: 'tracker-legend' });
		segments.forEach((seg) => {
			const item = legend.createDiv({ cls: 'tracker-legend-item' });
			const sw = item.createDiv({ cls: 'tracker-swatch' });
			sw.style.background = rgba(seg.color, 0.15);
			drawSegmentToCanvas(sw.createEl('canvas'), seg.color, settings);
			const fromH = Math.floor(seg.from),
				fromM = Math.round((seg.from % 1) * 60);
			const toH = Math.floor(seg.to),
				toM = Math.round((seg.to % 1) * 60);
			const fmt = (h, m) => `${h}:${m.toString().padStart(2, '0')}`;
			item.createSpan({
				text: `${seg.label} ${fmt(fromH, fromM)}\u2013${fmt(toH, toM)} (${(seg.to - seg.from).toFixed(1)}\u0447)`,
			});
		});
	}
	new ResizeObserver(redraw).observe(barWrap);
}
function renderProgressBar(
	container,
	segments,
	totalOverride,
	unit,
	title,
	settings,
	config = {},
) {
	container.empty();
	container.addClass('tracker-progress-bar');
	const showStats = cfgBool(config.showStats, settings.defaultShowStats);
	const showLegend = cfgBool(config.showLegend, settings.defaultShowLegend);
	const showLabels = cfgBool(config.showLabels, true);
	const barH = parseInt(config.height || String(settings.defaultBarHeight));
	const showBg = cfgBool(config.showBg, true);
	const showFrame = cfgBool(config.showFrame, true);
	renderTitle(container, title || config.title);
	const rawSum = segments.reduce((s, g) => s + g.val, 0);
	const displayTotal = totalOverride != null ? totalOverride : rawSum;
	const totalVal = displayTotal > 0 ? displayTotal : 1;
	if (showStats && segments.length) {
		container.createDiv({
			cls: 'tracker-stats',
			text: `${rawSum.toFixed(1)}${unit} \u0438\u0437 ${displayTotal.toFixed(1)}${unit} \xB7 ${Math.round((rawSum / totalVal) * 100)}%`,
		});
	}
	const barWrap = container.createDiv({ cls: 'tracker-bar-wrap' });
	if (!showFrame) barWrap.addClass('tracker-no-frame');
	barWrap.style.height = barH + 'px';
	const canvas = barWrap.createEl('canvas', { cls: 'tracker-canvas' });
	const redraw = () => {
		const W = barWrap.clientWidth || 600,
			H = barH,
			dpr = window.devicePixelRatio || 1;
		canvas.width = W * dpr;
		canvas.height = H * dpr;
		canvas.style.width = W + 'px';
		canvas.style.height = H + 'px';
		const ctx = canvas.getContext('2d');
		ctx.scale(dpr, dpr);
		ctx.clearRect(0, 0, W, H);
		const dark = isDark();
		if (showBg) {
			ctx.fillStyle = dark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.04)';
			ctx.beginPath();
			ctx.roundRect(0, 0, W, H, 6);
			ctx.fill();
		}
		let cursor = 0;
		segments.forEach((seg) => {
			const frac = Math.min(seg.val / totalVal, 1 - cursor);
			if (frac <= 0) return;
			const x = cursor * W,
				w = frac * W;
			ctx.fillStyle = rgba(seg.color, dark ? 0.18 : 0.13);
			ctx.fillRect(x, 0, w, H);
			drawHatch(
				ctx,
				x,
				0,
				w,
				H,
				rgba(seg.color, dark ? 0.75 : 0.7),
				settings.defaultHatchAngle,
				settings.defaultHatchSpacing,
				settings.defaultHatchWidth,
			);
			if (w > 28) {
				ctx.fillStyle = rgba(seg.color, dark ? 0.95 : 0.85);
				ctx.font = `bold ${Math.min(10, Math.floor(H * 0.28))}px monospace`;
				ctx.textAlign = 'center';
				ctx.textBaseline = 'middle';
				const lbl =
					seg.label.length > 8 ? seg.label.slice(0, 7) + '\u2026' : seg.label;
				ctx.fillText(lbl, x + w / 2, H / 2);
			}
			cursor += frac;
		});
		if (cursor < 0.999) {
			const x2 = cursor * W,
				w2 = (1 - cursor) * W;
			ctx.strokeStyle = dark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)';
			ctx.setLineDash([4, 4]);
			ctx.lineWidth = 0.5;
			ctx.strokeRect(x2 + 0.5, 0.5, w2 - 1, H - 1);
			ctx.setLineDash([]);
		}
	};
	redraw();
	if (showLabels) {
		const pctRow = container.createDiv({ cls: 'tracker-pct-row' });
		let cur = 0;
		segments.forEach((seg) => {
			const frac = Math.min(seg.val / totalVal, 1 - cur);
			if (frac <= 0) return;
			const lbl = pctRow.createSpan({ cls: 'tracker-pct-label' });
			lbl.style.left = Math.round((cur + frac / 2) * 100) + '%';
			lbl.style.color = rgba(seg.color, 0.9);
			lbl.setText(Math.round(frac * 100) + '%');
			cur += frac;
		});
	}
	if (showLegend) {
		const legend = container.createDiv({ cls: 'tracker-legend' });
		segments.forEach((seg) => {
			const item = legend.createDiv({ cls: 'tracker-legend-item' });
			const sw = item.createDiv({ cls: 'tracker-swatch' });
			sw.style.background = rgba(seg.color, 0.15);
			drawSegmentToCanvas(sw.createEl('canvas'), seg.color, settings);
			const pct = Math.round((seg.val / totalVal) * 100);
			item.createSpan({
				text: `${seg.label} \xB7 ${seg.val}${unit} (${pct}%)`,
			});
		});
	}
	new ResizeObserver(redraw).observe(barWrap);
}
var DAYS_SHORT = [
	'\u041F\u043D',
	'\u0412\u0442',
	'\u0421\u0440',
	'\u0427\u0442',
	'\u041F\u0442',
	'\u0421\u0431',
	'\u0412\u0441',
];
var MONTHS_SHORT = [
	'\u044F\u043D\u0432',
	'\u0444\u0435\u0432',
	'\u043C\u0430\u0440',
	'\u0430\u043F\u0440',
	'\u043C\u0430\u0439',
	'\u0438\u044E\u043D',
	'\u0438\u044E\u043B',
	'\u0430\u0432\u0433',
	'\u0441\u0435\u043D',
	'\u043E\u043A\u0442',
	'\u043D\u043E\u044F',
	'\u0434\u0435\u043A',
];
function buildHeatmapGrid(opts) {
	if (opts.mode === 'year') {
		// Start from Monday on or before Jan 1
		const jan1 = new Date(opts.year, 0, 1);
		const dow = (jan1.getDay() + 6) % 7;
		const startDate = new Date(jan1);
		startDate.setDate(jan1.getDate() - dow);
		// End at Sunday on or after Dec 31
		const dec31 = new Date(opts.year, 11, 31);
		const dec31dow = (dec31.getDay() + 6) % 7;
		const endDate = new Date(dec31);
		endDate.setDate(dec31.getDate() + (6 - dec31dow));
		// Count only weeks that contain at least one day of the target year
		let totalWeeks = 0;
		const cur = new Date(startDate);
		while (cur <= endDate) {
			// Check if any day of this week belongs to opts.year
			const weekHasYear = [0, 1, 2, 3, 4, 5, 6].some((d) => {
				const dd = new Date(cur);
				dd.setDate(cur.getDate() + d);
				return dd.getFullYear() === opts.year;
			});
			if (weekHasYear) totalWeeks++;
			cur.setDate(cur.getDate() + 7);
		}
		return { startDate, totalWeeks };
	} else {
		// Rolling: same number of weeks as a year view (53), ending with current week
		// Grid goes left-to-right but represents last 53 weeks ending today's week
		const today = /* @__PURE__ */ new Date();
		const todayDow = (today.getDay() + 6) % 7; // 0=Mon ... 6=Sun
		// End of current week (Sunday)
		const endDate = new Date(today);
		endDate.setDate(today.getDate() + (6 - todayDow));
		// Start = 52 weeks back from current week's Monday
		const startDate = new Date(today);
		startDate.setDate(today.getDate() - todayDow - 52 * 7);
		return { startDate, totalWeeks: 53 };
	}
}
function renderHeatmapGrid(container, opts, startDate, totalWeeks) {
	const today = /* @__PURE__ */ new Date();
	today.setHours(23, 59, 59, 999);
	const monthRow = container.createDiv({ cls: 'tracker-hm-month-row' });
	monthRow.createDiv({ cls: 'tracker-hm-day-label' });
	let lastMonth = -1;
	for (let w = 0; w < totalWeeks; w++) {
		const d = new Date(startDate);
		d.setDate(startDate.getDate() + w * 7);
		const monthLbl = monthRow.createDiv({ cls: 'tracker-hm-month-label' });
		if (d.getMonth() !== lastMonth) {
			monthLbl.setText(MONTHS_SHORT[d.getMonth()]);
			lastMonth = d.getMonth();
		}
	}
	for (let day = 0; day < 7; day++) {
		const row = container.createDiv({ cls: 'tracker-hm-row' });
		row.createDiv({ cls: 'tracker-hm-day-label', text: DAYS_SHORT[day] });
		for (let w = 0; w < totalWeeks; w++) {
			const d = new Date(startDate);
			d.setDate(startDate.getDate() + w * 7 + day);
			const dateKey = d.toISOString().slice(0, 10);
			const val = opts.data[dateKey] || 0;
			const isFuture = d > today;
			const cell = row.createDiv({ cls: 'tracker-hm-cell' });
			if (isFuture) {
				cell.addClass('tracker-hm-future');
			} else {
				const alpha = val === 0 ? 0 : 0.1 + (val / opts.maxVal) * 0.82;
				cell.style.background =
					val === 0
						? isDark()
							? 'rgba(255,255,255,0.05)'
							: 'rgba(0,0,0,0.05)'
						: rgba(opts.color, Math.min(alpha, 0.92));
				const valStr = Number.isInteger(val) ? String(val) : val.toFixed(1);
				cell.setAttribute('title', `${dateKey}  ${valStr} ${opts.metric}`);
			}
		}
	}
}
function renderHeatmap(
	container,
	datasets,
	title,
	settings,
	config = {},
	initialMetricIndex = 0,
) {
	container.empty();
	container.addClass('tracker-heatmap');
	const showStats = cfgBool(config.showStats, settings.defaultShowStats);
	const showLegend = cfgBool(config.showLegend, settings.defaultShowLegend);
	const showSwitcher = cfgBool(
		config.showSwitcher,
		settings.defaultHeatmapShowSwitcher,
	);
	const modeCfg = config.mode || settings.defaultHeatmapMode;
	const currentYear = /* @__PURE__ */ new Date().getFullYear();
	const yearCfg =
		config.year === 'rolling'
			? currentYear
			: config.year
				? parseInt(config.year)
				: currentYear;
	const weeks = parseInt(config.weeks || '17');
	renderTitle(container, title || config.title);
	let activeYear = yearCfg;
	let activeMetricIdx = Math.min(initialMetricIndex, datasets.length - 1);

	// Resolve color for the active dataset from activityTypes if available
	const resolveActiveColor = (metricIdx) => {
		const ds = datasets[metricIdx] || datasets[0];
		const actMatch =
			settings.activityTypes &&
			settings.activityTypes.find((a) => a.id === ds.metric);
		return actMatch ? actMatch.color : ds.color;
	};

	const gridEl = container.createDiv({ cls: 'tracker-hm-grid' });
	const statsEl = container.createDiv({ cls: 'tracker-stats' });
	if (!showStats) statsEl.addClass('ehht-hidden');

	// Single controls row: [yearNav + switcher select] [spacer] [legend]
	const controlsEl = container.createDiv({ cls: 'tracker-hm-controls' });

	// Left side: year nav + switcher
	const controlsLeftEl = controlsEl.createDiv({
		cls: 'tracker-hm-controls-left',
	});
	const yearNavEl = controlsLeftEl.createDiv({ cls: 'tracker-hm-year-nav' });
	if (modeCfg !== 'year') yearNavEl.addClass('ehht-hidden');
	const switcherEl = controlsLeftEl.createDiv({ cls: 'tracker-hm-switcher' });
	if (!showSwitcher || datasets.length <= 1) switcherEl.addClass('ehht-hidden');

	// Right side: legend
	const legendEl = controlsEl.createDiv({ cls: 'tracker-hm-legend' });
	if (!showLegend) legendEl.addClass('ehht-hidden');

	const redraw = () => {
		const activeColor = resolveActiveColor(activeMetricIdx);
		const ds = datasets[activeMetricIdx] || datasets[0];
		const opts = {
			data: ds.data,
			color: activeColor,
			metric: ds.metric,
			maxVal: ds.maxVal,
			title: '',
			mode: modeCfg,
			weeks,
			year: activeYear,
			settings,
			config,
		};
		const { startDate, totalWeeks } = buildHeatmapGrid(opts);
		gridEl.empty();
		renderHeatmapGrid(gridEl, opts, startDate, totalWeeks);
		if (showStats) {
			const totalSum = Object.values(ds.data).reduce((a, b) => a + b, 0);
			const roundedSum = Number.isInteger(totalSum)
				? totalSum
				: totalSum.toFixed(1);
			const periodLabel =
				modeCfg === 'year'
					? `${activeYear} \u0433\u043E\u0434`
					: `${weeks} \u043D\u0435\u0434.`;
			statsEl.setText(`${ds.metric}: ${roundedSum} \xB7 ${periodLabel}`);
		}
		if (showLegend) {
			legendEl.empty();
			legendEl.createSpan({ text: '\u043C\u0435\u043D\u044C\u0448\u0435' });
			[0, 0.25, 0.5, 0.75, 1].forEach((a) => {
				const cell = legendEl.createDiv({ cls: 'tracker-hm-legend-cell' });
				cell.style.background =
					a === 0
						? isDark()
							? 'rgba(255,255,255,0.05)'
							: 'rgba(0,0,0,0.05)'
						: rgba(activeColor, 0.12 + a * 0.8);
			});
			legendEl.createSpan({ text: '\u0431\u043E\u043B\u044C\u0448\u0435' });
		}
		if (modeCfg === 'year') {
			yearNavEl.empty();
			const prevBtn = yearNavEl.createEl('button', {
				cls: 'ehht-btn-year',
				text: '\u25C0',
			});
			yearNavEl.createSpan({
				cls: 'tracker-hm-year-label',
				text: String(activeYear),
			});
			const nextBtn = yearNavEl.createEl('button', {
				cls: 'ehht-btn-year',
				text: '\u25B6',
			});
			nextBtn.disabled = activeYear >= currentYear;
			if (nextBtn.disabled) nextBtn.addClass('ehht-btn-year-disabled');
			prevBtn.addEventListener('click', () => {
				activeYear--;
				redraw();
			});
			nextBtn.addEventListener('click', () => {
				if (activeYear < currentYear) {
					activeYear++;
					redraw();
				}
			});
		}
		switcherEl.empty();
		if (datasets.length > 1) {
			const selectWrap = switcherEl.createDiv({ cls: 'ehht-hm-select-wrap' });
			const select = selectWrap.createEl('select', {
				cls: 'ehht-hm-metric-select',
			});
			datasets.forEach((d, idx) => {
				const actMatch =
					settings.activityTypes &&
					settings.activityTypes.find((a) => a.id === d.metric);
				const label = actMatch
					? `${actMatch.icon || ''} ${actMatch.label || d.metric}`.trim()
					: d.metric;
				const opt = select.createEl('option', {
					value: String(idx),
					text: label,
				});
				if (idx === activeMetricIdx) opt.selected = true;
			});
			select.addEventListener('change', () => {
				activeMetricIdx = parseInt(select.value);
				redraw();
			});
		}
	};
	redraw();
}
function expandSourcePattern(settings, pattern) {
	const source = pattern.trim().replace(/\\/g, '/');
	if (source === 'daily' || source === 'daily/*') {
		return settings.dailyNoteFolder ? `${settings.dailyNoteFolder}/*` : '*';
	}
	return source;
}
async function ensureFolder(app, folderPath) {
	const clean = folderPath.replace(/\\/g, '/').replace(/^\/+|\/+$/g, '');
	if (!clean) return;
	let cursor = '';
	for (const part of clean.split('/')) {
		cursor = cursor ? `${cursor}/${part}` : part;
		if (!app.vault.getAbstractFileByPath(cursor))
			await app.vault.createFolder(cursor);
	}
}
function getDailyNotePath(
	settings,
	dateStr = (0, import_obsidian.moment)().format(settings.dailyNoteDateFormat),
) {
	return settings.dailyNoteFolder
		? `${settings.dailyNoteFolder}/${dateStr}.md`
		: `${dateStr}.md`;
}
var DAILY_TEMPLATE_MARKER = '<!-- ehht-daily-template -->';
var ENTRIES_UPDATED_EVENT = 'ehht-entries-updated';
function dailyTemplateContent(dateStr, notes = '') {
	const cleanNotes = notes.trim();
	return `# ${dateStr}
${DAILY_TEMPLATE_MARKER}

\`\`\`ehht-timeline-day
source: current
showStats: false
showLegend: false
showTicks: false
height: 40
\`\`\`

\`\`\`ehht-log-form
source: current
hideDone: false
\`\`\`

\`\`\`ehht-entry-list
source: current
hideDone: false
\`\`\`

---

## \u0417\u0430\u043C\u0435\u0442\u043A\u0438 \u0434\u043D\u044F

${
	cleanNotes
		? `${cleanNotes}
`
		: ''
}`;
}
function initialDailyFrontmatter(settings, dateStr) {
	return `---
${entryKey(settings)}: []
tracker-day: []
tracker-progress: []
ehht-stats:
  date: ${dateStr}
  count: 0
  hours: 0
---

`;
}
function notifyEntriesUpdated(file) {
	document.dispatchEvent(
		new CustomEvent(ENTRIES_UPDATED_EVENT, { detail: { path: file.path } }),
	);
}
function shouldRerenderForSource(
	source,
	sourceFile,
	changedPath,
	settings,
	currentFilePath,
) {
	if (sourceFile && sourceFile.path === changedPath) return true;
	const srcNorm = (source || 'current').trim().toLowerCase();
	if (['current', 'this', '.'].includes(srcNorm))
		return currentFilePath ? changedPath === currentFilePath : false;
	if (!source) return false;
	const pattern = expandSourcePattern(settings, source);
	if (!pattern.includes('*')) return false;
	const folder = pattern.replace(/\/?\/\*.*$/, '');
	return folder ? changedPath.startsWith(folder + '/') : true;
}
function registerEntriesUpdated(
	ctx,
	source,
	sourceFile,
	settings,
	callback,
	currentFilePath,
) {
	const child = new import_obsidian.MarkdownRenderChild(
		document.createElement('span'),
	);
	child.registerDomEvent(document, ENTRIES_UPDATED_EVENT, (evt) => {
		var _a;
		const changedPath = (_a = evt.detail) == null ? void 0 : _a.path;
		if (
			typeof changedPath === 'string' &&
			shouldRerenderForSource(
				source,
				sourceFile,
				changedPath,
				settings,
				currentFilePath,
			)
		) {
			void callback();
		}
	});
	ctx.addChild(child);
}
async function getDailyNoteFile(app, settings) {
	const dateStr = (0, import_obsidian.moment)().format(
		settings.dailyNoteDateFormat,
	);
	const path = getDailyNotePath(settings, dateStr);
	let file = app.vault.getAbstractFileByPath(path);
	if (!file) {
		const content = `${initialDailyFrontmatter(settings, dateStr)}# ${dateStr}
`;
		try {
			if (settings.dailyNoteFolder)
				await ensureFolder(app, settings.dailyNoteFolder);
			await app.vault.create(path, content);
			file = app.vault.getAbstractFileByPath(path);
		} catch (e) {
			new import_obsidian.Notice(
				`\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u043E\u0437\u0434\u0430\u0442\u044C \u0437\u0430\u043C\u0435\u0442\u043A\u0443: ${path}`,
			);
			return null;
		}
	}
	return file instanceof import_obsidian.TFile ? file : null;
}
async function getDailyNoteWithTemplate(app, settings) {
	const dateStr = (0, import_obsidian.moment)().format(
		settings.dailyNoteDateFormat,
	);
	const path = getDailyNotePath(settings, dateStr);
	let file = app.vault.getAbstractFileByPath(path);
	if (!file) {
		try {
			if (settings.dailyNoteFolder)
				await ensureFolder(app, settings.dailyNoteFolder);
			await app.vault.create(
				path,
				`${initialDailyFrontmatter(settings, dateStr)}${dailyTemplateContent(dateStr)}`,
			);
			file = app.vault.getAbstractFileByPath(path);
		} catch (e) {
			new import_obsidian.Notice(
				`\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u043E\u0437\u0434\u0430\u0442\u044C \u0437\u0430\u043C\u0435\u0442\u043A\u0443: ${path}`,
			);
			return null;
		}
		return file instanceof import_obsidian.TFile ? file : null;
	}
	if (!(file instanceof import_obsidian.TFile)) return null;
	const content = await app.vault.read(file);
	if (content.includes(DAILY_TEMPLATE_MARKER)) return file;
	const fmMatch = content.match(/^---\n([\s\S]*?)\n---\n?/);
	const fmBlock = fmMatch
		? fmMatch[0]
		: initialDailyFrontmatter(settings, dateStr);
	let body = fmMatch ? content.slice(fmMatch[0].length) : content;
	body = body.replace(new RegExp(`^#\\s+${escapeRegExp(dateStr)}\\s*\\n+`), '');
	await app.vault.modify(
		file,
		`${fmBlock}${dailyTemplateContent(dateStr, body)}`,
	);
	new import_obsidian.Notice(
		'\u0428\u0430\u0431\u043B\u043E\u043D \u0434\u043D\u044F \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D',
	);
	return file;
}
async function resolveSourceFile(
	app,
	settings,
	sourcePath,
	currentFile,
	_createDaily = false,
) {
	var _a;
	const source = (sourcePath || 'current').trim().toLowerCase();
	if (!source || ['current', 'this', '.'].includes(source)) return currentFile;
	if (['today', 'daily-today', 'daily'].includes(source))
		return getDailyNoteFile(app, settings);
	let targetPath = (sourcePath || '').trim().replace(/\\/g, '/');
	if (!targetPath.endsWith('.md')) targetPath += '.md';
	const folder = ((_a = currentFile.parent) == null ? void 0 : _a.path) || '';
	const relativePath = folder ? `${folder}/${targetPath}` : targetPath;
	let file =
		app.vault.getAbstractFileByPath(relativePath) ||
		app.vault.getAbstractFileByPath(targetPath);
	if (!file || !(file instanceof import_obsidian.TFile)) {
		const basename = targetPath.replace(/\.md$/, '').split('/').pop() || '';
		const found = app.vault
			.getFiles()
			.find(
				(f) =>
					f.basename === basename ||
					f.path === targetPath ||
					f.path === relativePath,
			);
		if (found) file = found;
	}
	return file instanceof import_obsidian.TFile ? file : null;
}
async function readFrontmatterFromFile(app, file) {
	try {
		const content = await app.vault.read(file);
		const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
		if (match) {
			try {
				const parsed = (0, import_obsidian.parseYaml)(match[1]);
				return parsed && typeof parsed === 'object' && !Array.isArray(parsed)
					? parsed
					: {};
			} catch (e) {
				return {};
			}
		}
	} catch (e) {
		const meta = app.metadataCache.getFileCache(file);
		return (meta == null ? void 0 : meta.frontmatter) || {};
	}
	return {};
}
async function updateFrontmatter(app, file, updater) {
	const fm2 = app.fileManager;
	if (fm2.processFrontMatter) {
		await fm2.processFrontMatter(file, updater);
		return;
	}
	const content = await app.vault.read(file);
	const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
	const fm = match ? (0, import_obsidian.parseYaml)(match[1]) : {};
	updater(fm);
	const body = match ? content.slice(match[0].length) : content;
	await app.vault.modify(
		file,
		`---
${(0, import_obsidian.stringifyYaml)(fm).trimEnd()}
---
${body}`,
	);
}
function frontmatterEntries(fm, settings, fallbackDate, key) {
	return normalizeEntries(fm[key || entryKey(settings)], fallbackDate);
}
async function readEntriesFromFile(app, settings, file, key) {
	const fm = await readFrontmatterFromFile(app, file);
	return frontmatterEntries(fm, settings, dateKeyForFile(file), key);
}
async function writeEntriesToFile(app, settings, file, entries, key) {
	const activeKey = key || entryKey(settings);
	const dateKey = dateKeyForFile(file);
	await updateFrontmatter(app, file, (fm) => {
		syncTrackerFrontmatter(
			fm,
			{ ...settings, activityEntryKey: activeKey },
			entries,
			dateKey,
		);
	});
	notifyEntriesUpdated(file);
}
function heatmapFromFrontmatter(fm, key) {
	const raw = fm[key];
	if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
	return raw;
}
async function aggregateHeatmapFromFiles(
	app,
	settings,
	pattern,
	metricKey,
	valueMode,
	dataKey,
) {
	const result = {};
	const normalizedPattern = expandSourcePattern(settings, pattern);
	const _hasGlobStar = normalizedPattern.includes('*');
	const _hasTrailingSlash = !_hasGlobStar && normalizedPattern.endsWith('/');
	const isGlob = _hasGlobStar || _hasTrailingSlash;
	const folder = _hasGlobStar
		? normalizedPattern.replace(/\/?\/*.*$/, '')
		: _hasTrailingSlash
			? normalizedPattern.replace(/\/$/, '')
			: normalizedPattern;
	const files = app.vault.getFiles().filter((f) => {
		if (isGlob) return folder ? f.path.startsWith(folder + '/') : true;
		return (
			f.path === normalizedPattern ||
			f.basename === normalizedPattern.replace(/\.md$/, '')
		);
	});
	for (const file of files) {
		const meta = app.metadataCache.getFileCache(file);
		const fm = meta == null ? void 0 : meta.frontmatter;
		if (!fm) continue;
		const dateKey = dateKeyForFile(file);
		const configuredKeyIsEntryList = dataKey && Array.isArray(fm[dataKey]);
		const entries = frontmatterEntries(
			fm,
			settings,
			dateKey,
			configuredKeyIsEntryList ? dataKey : void 0,
		);
		if (entries.length) {
			const data = heatmapFromEntries(
				entries,
				metricKey,
				valueMode,
				dateKey,
				settings.activityTypes,
			);
			Object.entries(data).forEach(([k, v]) => {
				result[k] = roundHours((result[k] || 0) + (Number(v) || 0));
			});
			continue;
		}
		const heatKey =
			dataKey && !configuredKeyIsEntryList
				? dataKey
				: `tracker-heatmap-${metricKey}`;
		if (fm[heatKey] && typeof fm[heatKey] === 'object') {
			Object.entries(fm[heatKey]).forEach(([k, v]) => {
				result[k] = roundHours((result[k] || 0) + (Number(v) || 0));
			});
		}
		const val = fm[metricKey];
		if (typeof val === 'number')
			result[dateKey] = roundHours((result[dateKey] || 0) + val);
	}
	return result;
}
function guardFormEvent(evt) {
	evt.stopPropagation();
}
function attachFormGuards(container) {
	if (container.dataset.ehhtGuards === 'true') return;
	container.dataset.ehhtGuards = 'true';
	['click', 'mousedown', 'mouseup', 'pointerdown', 'pointerup'].forEach((ev) =>
		container.addEventListener(ev, guardFormEvent),
	);
}
async function resolveActivityForForm(plugin, typeId, customLabel, color) {
	if (typeId === '__custom__') {
		const label =
			customLabel.trim() ||
			'\u0410\u043A\u0442\u0438\u0432\u043D\u043E\u0441\u0442\u044C';
		const id = slugifyActivityId(label);
		let existing = plugin.settings.activityTypes.find(
			(a) => a.id === id || a.label.toLowerCase() === label.toLowerCase(),
		);
		if (!existing) {
			existing = { id, label, color, icon: '\u2022' };
			plugin.settings.activityTypes.push(existing);
			await plugin.saveSettings();
		}
		return { ...existing, label, color };
	}
	const activity = plugin.settings.activityTypes.find((a) => a.id === typeId);
	if (!activity) return null;
	return { ...activity, color: color || activity.color };
}
async function renderEntryRows(
	container,
	plugin,
	file,
	entries,
	config,
	rerender,
	isEditMode = true,
) {
	var _a;
	const listEl = container.createDiv({ cls: 'ehht-entries' });
	const key = config.key || entryKey(plugin.settings);
	const hideDone = cfgBool(config.hideDone, false);
	let visibleEntries = hideDone ? entries.filter((e) => !e.done) : entries;
	const sortMode = (_a = config.sort) != null ? _a : 'time';
	if (sortMode === 'time') visibleEntries = sortEntriesByTime(visibleEntries);
	if (visibleEntries.length === 0) {
		listEl.createDiv({
			cls: 'ehht-empty',
			text: '\u041D\u0435\u0442 \u0437\u0430\u043F\u0438\u0441\u0435\u0439',
		});
		return;
	}
	const save = async () => {
		await writeEntriesToFile(plugin.app, plugin.settings, file, entries, key);
	};
	visibleEntries.forEach((entry) => {
		const row = listEl.createDiv({
			cls: `ehht-entry-row${entry.done ? ' ehht-done' : ''}`,
		});
		const dot = row.createDiv({ cls: 'ehht-dot' });
		dot.style.background = entry.color;
		const info = row.createDiv({ cls: 'ehht-entry-info' });
		if (!isEditMode) {
			const timeStr = entry.to ? `${entry.from}\u2013${entry.to}` : entry.from;
			info.createSpan({ cls: 'ehht-entry-label', text: `${entry.label}` });
			info.createSpan({ cls: 'ehht-entry-time', text: ` \xB7 ${timeStr}` });
			if (entry.note)
				info.createDiv({ cls: 'ehht-entry-note', text: entry.note });
			return;
		}
		const editGrid = info.createDiv({ cls: 'ehht-entry-edit-grid' });
		const activitySelect = editGrid.createEl('select', {
			cls: 'ehht-entry-activity-select',
		});
		plugin.settings.activityTypes.forEach((a) => {
			const opt = activitySelect.createEl('option', { value: a.id });
			opt.text = `${a.icon || ''} ${a.label}`.trim();
		});
		if (!plugin.settings.activityTypes.some((a) => a.id === entry.activityId)) {
			activitySelect.createEl('option', {
				value: entry.activityId,
				text: entry.label,
			});
		}
		activitySelect.value = entry.activityId;
		const labelInput = editGrid.createEl('input', {
			type: 'text',
			value: entry.label,
			cls: 'ehht-entry-label-input',
			placeholder: '\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435',
		});
		const fromInput = editGrid.createEl('input', {
			type: 'time',
			value: entry.from,
		});
		const toInput = editGrid.createEl('input', {
			type: 'time',
			value: entry.to || '',
		});
		const noteInput = editGrid.createEl('input', {
			type: 'text',
			value: entry.note || '',
			placeholder: '\u041E\u043F\u0438\u0441\u0430\u043D\u0438\u0435',
		});
		const colorInput = editGrid.createEl('input', {
			type: 'color',
			value: entry.color,
			cls: 'ehht-entry-color-input',
		});
		const persistFromInputs = async () => {
			entry.label =
				labelInput.value.trim() ||
				'\u0410\u043A\u0442\u0438\u0432\u043D\u043E\u0441\u0442\u044C';
			entry.color = colorInput.value;
			dot.style.background = entry.color;
			entry.from = fromInput.value || nowHHMM();
			entry.to = toInput.value || void 0;
			entry.note = noteInput.value.trim() || void 0;
			entry.done = Boolean(entry.to);
			await save();
		};
		activitySelect.addEventListener('change', async (evt) => {
			evt.stopPropagation();
			const a = plugin.settings.activityTypes.find(
				(item) => item.id === activitySelect.value,
			);
			if (!a) return;
			entry.activityId = a.id;
			entry.label = a.label;
			entry.color = a.color;
			labelInput.value = a.label;
			colorInput.value = a.color;
			dot.style.background = a.color;
			await save();
		});
		[labelInput, colorInput, fromInput, toInput, noteInput].forEach((input) => {
			input.addEventListener('change', async (evt) => {
				evt.stopPropagation();
				await persistFromInputs();
			});
		});
		const actions = row.createDiv({ cls: 'ehht-entry-actions' });
		if (!entry.done) {
			const finBtn = actions.createEl('button', {
				cls: 'ehht-btn-sm ehht-btn-finish',
				text: '\u0417\u0430\u0432\u0435\u0440\u0448\u0438\u0442\u044C',
			});
			finBtn.type = 'button';
			finBtn.addEventListener('click', async (evt) => {
				evt.preventDefault();
				evt.stopPropagation();
				finBtn.disabled = true;
				entry.to = nowHHMM();
				entry.done = true;
				await save();
				await rerender();
			});
		}
		const delBtn = actions.createEl('button', {
			cls: 'ehht-btn-sm ehht-btn-del',
			text: '\u0423\u0434\u0430\u043B\u0438\u0442\u044C',
		});
		delBtn.type = 'button';
		delBtn.addEventListener('click', async (evt) => {
			evt.preventDefault();
			evt.stopPropagation();
			delBtn.disabled = true;
			const idx = entries.findIndex((item) => item.id === entry.id);
			if (idx >= 0) entries.splice(idx, 1);
			await save();
			await rerender();
		});
	});
}
async function renderLogWorkspace(
	container,
	plugin,
	file,
	config = {},
	title = '',
	providedEntries,
	showEntries = true,
	isEditMode = true,
) {
	var _a;
	container.empty();
	container.addClass('ehht-log-workspace');
	attachFormGuards(container);
	if (title) container.createEl('h2', { text: title });
	const showLabels = cfgBool(config.showLabels, true);
	const key = config.key || entryKey(plugin.settings);
	const dateKey = dateKeyForFile(file);
	let entries =
		providedEntries ||
		(await readEntriesFromFile(plugin.app, plugin.settings, file, key));
	entries = entries.map((e) => ({ ...e, date: e.date || dateKey }));
	if (isEditMode) {
		const form = container.createDiv({ cls: 'ehht-form' });
		const typeRow = form.createDiv({ cls: 'ehht-form-row ehht-type-row' });
		if (showLabels) typeRow.createEl('label', { text: '\u0422\u0438\u043F' });
		const typeSelect = typeRow.createEl('select', { cls: 'ehht-select' });
		plugin.settings.activityTypes.forEach((at) => {
			const opt = typeSelect.createEl('option', { value: at.id });
			opt.text = `${at.icon || ''} ${at.label}`.trim();
		});
		typeSelect.createEl('option', {
			value: '__custom__',
			text: '+ \u0421\u0432\u043E\u044F\u2026',
		});
		const customRow = form.createDiv({
			cls: 'ehht-form-row ehht-custom-row ehht-hidden',
		});
		if (showLabels)
			customRow.createEl('label', {
				text: '\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435',
			});
		const customInput = customRow.createEl('input', {
			type: 'text',
			placeholder:
				'\u041C\u043E\u044F \u0430\u043A\u0442\u0438\u0432\u043D\u043E\u0441\u0442\u044C',
		});
		const colorRow = form.createDiv({ cls: 'ehht-form-row ehht-color-row' });
		if (showLabels)
			colorRow.createEl('label', { text: '\u0426\u0432\u0435\u0442' });
		const colorInput = colorRow.createEl('input', {
			type: 'color',
			value:
				((_a = plugin.settings.activityTypes[0]) == null ? void 0 : _a.color) ||
				'#3b7dd8',
		});
		const syncActivityFields = () => {
			const isCustom = typeSelect.value === '__custom__';
			customRow.toggleClass('ehht-hidden', !isCustom);
			const a = plugin.settings.activityTypes.find(
				(at) => at.id === typeSelect.value,
			);
			if (!isCustom && a) colorInput.value = a.color;
		};
		typeSelect.addEventListener('change', syncActivityFields);
		syncActivityFields();
		const timeRow = form.createDiv({ cls: 'ehht-form-row ehht-time-row' });
		if (showLabels)
			timeRow.createEl('label', { text: '\u0412\u0440\u0435\u043C\u044F' });
		const fromInput = timeRow.createEl('input', {
			type: 'time',
			value: nowHHMM(),
		});
		const fromNowBtn = timeRow.createEl('button', {
			cls: 'ehht-btn-sm',
			text: '\u0421\u0435\u0439\u0447\u0430\u0441',
		});
		fromNowBtn.type = 'button';
		fromNowBtn.addEventListener('click', (evt) => {
			evt.preventDefault();
			evt.stopPropagation();
			fromInput.value = nowHHMM();
		});
		const toInput = timeRow.createEl('input', { type: 'time' });
		const toNowBtn = timeRow.createEl('button', {
			cls: 'ehht-btn-sm',
			text: '\u0424\u0438\u043D\u0438\u0448',
		});
		toNowBtn.type = 'button';
		toNowBtn.addEventListener('click', (evt) => {
			evt.preventDefault();
			evt.stopPropagation();
			toInput.value = nowHHMM();
		});
		const noteRow = form.createDiv({ cls: 'ehht-form-row ehht-note-row' });
		if (showLabels)
			noteRow.createEl('label', {
				text: '\u041E\u043F\u0438\u0441\u0430\u043D\u0438\u0435',
			});
		const noteInput = noteRow.createEl('input', {
			type: 'text',
			placeholder: '\u0427\u0442\u043E \u0434\u0435\u043B\u0430\u043B',
		});
		const addBtn = form.createEl('button', {
			cls: 'ehht-btn ehht-btn-primary',
			text: '\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C',
		});
		addBtn.type = 'button';
		addBtn.addEventListener('click', async (evt) => {
			evt.preventDefault();
			evt.stopPropagation();
			addBtn.disabled = true;
			addBtn.textContent = '\u2026';
			try {
				const activity = await resolveActivityForForm(
					plugin,
					typeSelect.value,
					customInput.value,
					colorInput.value,
				);
				if (!activity) return;
				const entry = {
					id: randomId(),
					date: dateKey,
					activityId: activity.id,
					label: activity.label,
					color: colorInput.value || activity.color,
					from: fromInput.value || nowHHMM(),
					to: toInput.value || void 0,
					note: noteInput.value.trim() || void 0,
					done: Boolean(toInput.value),
				};
				entries.push(entry);
				await writeEntriesToFile(
					plugin.app,
					plugin.settings,
					file,
					entries,
					key,
				);
				noteInput.value = '';
				toInput.value = '';
				fromInput.value = nowHHMM();
				await renderLogWorkspace(
					container,
					plugin,
					file,
					config,
					title,
					entries,
					showEntries,
					isEditMode,
				);
			} finally {
				addBtn.disabled = false;
				addBtn.textContent = '\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C';
			}
		});
	}
	if (showEntries) {
		await renderEntryRows(
			container,
			plugin,
			file,
			entries,
			config,
			async () => {
				await renderLogWorkspace(
					container,
					plugin,
					file,
					config,
					title,
					entries,
					showEntries,
					isEditMode,
				);
			},
			isEditMode,
		);
	}
}
var ActivityLoggerModal = class extends import_obsidian.Modal {
	constructor(app, plugin) {
		super(app);
		this.plugin = plugin;
	}
	async onOpen() {
		const { contentEl } = this;
		contentEl.addClass('ehht-logger-modal');
		const file = await getDailyNoteFile(this.app, this.plugin.settings);
		if (!file) {
			contentEl.createDiv({
				cls: 'ehht-empty',
				text: '\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u0434\u043D\u0435\u0432\u043D\u0443\u044E \u0437\u0430\u043C\u0435\u0442\u043A\u0443',
			});
			return;
		}
		await renderLogWorkspace(
			contentEl,
			this.plugin,
			file,
			{},
			'\u041B\u043E\u0433 \u0430\u043A\u0442\u0438\u0432\u043D\u043E\u0441\u0442\u0438',
		);
	}
	onClose() {
		this.contentEl.empty();
	}
};
async function openGuideNote(app, plugin) {
	const path = 'EH Engram Trace \u2014 Guide.md';
	let file = app.vault.getAbstractFileByPath(path);
	if (!file) {
		await app.vault.create(path, buildGuideNoteContent());
		file = app.vault.getAbstractFileByPath(path);
	}
	if (file instanceof import_obsidian.TFile) {
		const leaf = app.workspace.getUnpinnedLeaf();
		await leaf.openFile(file);
	}
}
function buildGuideNoteContent() {
	return `---
tags: [ehht-guide]
---

# EH Engram Trace \u2014 \u0420\u0443\u043A\u043E\u0432\u043E\u0434\u0441\u0442\u0432\u043E

\u041F\u043B\u0430\u0433\u0438\u043D \u0434\u043B\u044F \u0432\u0438\u0437\u0443\u0430\u043B\u0438\u0437\u0430\u0446\u0438\u0438 \u0430\u043A\u0442\u0438\u0432\u043D\u043E\u0441\u0442\u0435\u0439: \u0432\u0440\u0435\u043C\u0435\u043D\u043D\u044B\u0435 \u0448\u043A\u0430\u043B\u044B, \u043F\u0440\u043E\u0433\u0440\u0435\u0441\u0441-\u0431\u0430\u0440\u044B \u0438 heatmap-\u044B.
\u0414\u0430\u043D\u043D\u044B\u0435 \u0445\u0440\u0430\u043D\u044F\u0442\u0441\u044F \u0432 frontmatter \u0434\u043D\u0435\u0432\u043D\u044B\u0445 \u0437\u0430\u043C\u0435\u0442\u043E\u043A.

---

## \u0411\u043B\u043E\u043A\u0438

\u0412\u0441\u0435 \u0431\u043B\u043E\u043A\u0438 \u0437\u0430\u0434\u0430\u044E\u0442\u0441\u044F \u0447\u0435\u0440\u0435\u0437 code-fence \u0441 \u0438\u043C\u0435\u043D\u0435\u043C \u0431\u043B\u043E\u043A\u0430. \u041F\u043E\u0434\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0435\u0442\u0441\u044F \u043F\u0440\u0435\u0444\u0438\u043A\u0441 \`ehht-\` \u0438 \u0431\u0435\u0437 \u043D\u0435\u0433\u043E.

---

## \`ehht-timeline-day\` \u2014 \u0412\u0440\u0435\u043C\u0435\u043D\u043D\u0430\u044F \u0448\u043A\u0430\u043B\u0430 \u0434\u043D\u044F

\u041F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u0442 \u0430\u043A\u0442\u0438\u0432\u043D\u043E\u0441\u0442\u0438 \u043D\u0430 \u0448\u043A\u0430\u043B\u0435 0\u201324 \u0447\u0430\u0441\u0430.

\`\`\`ehht-timeline-day
source: current
title: \u041C\u043E\u0439 \u0434\u0435\u043D\u044C
showStats: true
showLegend: true
showTicks: true
height: 40
\`\`\`

**\u0418\u043D\u043B\u0430\u0439\u043D-\u0434\u0430\u043D\u043D\u044B\u0435** (\u0431\u0435\u0437 source):
\`\`\`ehht-timeline-day
[8-10] \u0423\u0442\u0440\u043E #60a5fa
[10-12:30] \u0420\u0430\u0431\u043E\u0442\u0430 #eea34f
[14-16] \u0427\u0442\u0435\u043D\u0438\u0435 #a59eff
\`\`\`

| \u041F\u0430\u0440\u0430\u043C\u0435\u0442\u0440 | \u041E\u043F\u0438\u0441\u0430\u043D\u0438\u0435 |
|---|---|
| \`source\` | \`current\` / \`daily\` / \u043F\u0443\u0442\u044C \u043A \u0444\u0430\u0439\u043B\u0443 |
| \`title\` | \u0417\u0430\u0433\u043E\u043B\u043E\u0432\u043E\u043A \u0431\u043B\u043E\u043A\u0430 |
| \`showStats\` | \u0421\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0430 (\u0447\u0430\u0441\u044B, %) |
| \`showLegend\` | \u041B\u0435\u0433\u0435\u043D\u0434\u0430 |
| \`showTicks\` | \u041C\u0435\u0442\u043A\u0438 0:00\u201324:00 |
| \`height\` | \u0412\u044B\u0441\u043E\u0442\u0430 (px) |
| \`showBg\` | \u0424\u043E\u043D \u043F\u043E\u043B\u043E\u0441\u044B |
| \`showFrame\` | \u0420\u0430\u043C\u043A\u0430 |

---

## \`ehht-progress-bar\` \u2014 \u041F\u0440\u043E\u0433\u0440\u0435\u0441\u0441-\u0431\u0430\u0440

\`\`\`ehht-progress-bar
source: current
title: \u041F\u0440\u043E\u0434\u0443\u043A\u0442\u0438\u0432\u043D\u043E\u0441\u0442\u044C
unit: \u0447
value: hours
total: 8
showStats: true
showLegend: true
showLabels: true
height: 40
\`\`\`

**\u0418\u043D\u043B\u0430\u0439\u043D-\u0434\u0430\u043D\u043D\u044B\u0435**:
\`\`\`ehht-progress-bar
[3] \u041A\u043E\u0434 #ab6cf9
[2] \u041E\u0431\u0443\u0447\u0435\u043D\u0438\u0435 #84a1f5
[1.5] \u0427\u0442\u0435\u043D\u0438\u0435 #a59eff
\`\`\`

| \u041F\u0430\u0440\u0430\u043C\u0435\u0442\u0440 | \u041E\u043F\u0438\u0441\u0430\u043D\u0438\u0435 |
|---|---|
| \`title\` | \u0417\u0430\u0433\u043E\u043B\u043E\u0432\u043E\u043A \u0431\u043B\u043E\u043A\u0430 |
| \`value\` | \`hours\` / \`count\` |
| \`total\` | \u041C\u0430\u043A\u0441\u0438\u043C\u0443\u043C (\u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E \u2014 \u0441\u0443\u043C\u043C\u0430) |
| \`unit\` | \u0415\u0434\u0438\u043D\u0438\u0446\u0430 (\u0447, \u043C\u0438\u043D, \u2026) |
| \`showLabels\` | % \u043F\u043E\u0434 \u043F\u043E\u043B\u043E\u0441\u043E\u0439 |

---

## \`ehht-log-form\` \u2014 \u0424\u043E\u0440\u043C\u0430 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u0438\u044F \u0430\u043A\u0442\u0438\u0432\u043D\u043E\u0441\u0442\u0438

\u041E\u0442\u043E\u0431\u0440\u0430\u0436\u0430\u0435\u0442\u0441\u044F \u0442\u043E\u043B\u044C\u043A\u043E \u0432 \u0440\u0435\u0436\u0438\u043C\u0435 **\u0440\u0435\u0434\u0430\u043A\u0442\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u044F** \u0437\u0430\u043C\u0435\u0442\u043A\u0438.

\`\`\`ehht-log-form
source: current
showLabels: true
hideDone: false
\`\`\`

| \u041F\u0430\u0440\u0430\u043C\u0435\u0442\u0440 | \u041E\u043F\u0438\u0441\u0430\u043D\u0438\u0435 |
|---|---|
| \`showLabels\` | \u041F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0442\u044C \u043F\u043E\u0434\u043F\u0438\u0441\u0438 \u043F\u043E\u043B\u0435\u0439 (true/false) |
| \`hideDone\` | \u0421\u043A\u0440\u044B\u0432\u0430\u0442\u044C \u0437\u0430\u0432\u0435\u0440\u0448\u0451\u043D\u043D\u044B\u0435 |
| \`key\` | \u041A\u043B\u044E\u0447 frontmatter (\u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E ehht-entries) |

---

## \`ehht-entry-list\` \u2014 \u0421\u043F\u0438\u0441\u043E\u043A \u0430\u043A\u0442\u0438\u0432\u043D\u043E\u0441\u0442\u0435\u0439

\u041E\u0442\u043E\u0431\u0440\u0430\u0436\u0430\u0435\u0442\u0441\u044F \u0442\u043E\u043B\u044C\u043A\u043E \u0432 \u0440\u0435\u0436\u0438\u043C\u0435 **\u0440\u0435\u0434\u0430\u043A\u0442\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u044F**. \u041F\u043E\u0434\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0435\u0442 \u0441\u043E\u0440\u0442\u0438\u0440\u043E\u0432\u043A\u0443.

\`\`\`ehht-entry-list
source: current
sort: time
hideDone: false
\`\`\`

| \u041F\u0430\u0440\u0430\u043C\u0435\u0442\u0440 | \u041E\u043F\u0438\u0441\u0430\u043D\u0438\u0435 |
|---|---|
| \`sort\` | \`time\` \u2014 \u043F\u043E \u0432\u0440\u0435\u043C\u0435\u043D\u0438 \u043D\u0430\u0447\u0430\u043B\u0430; \`none\` \u2014 \u043F\u043E\u0440\u044F\u0434\u043E\u043A \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u0438\u044F |
| \`hideDone\` | \u0421\u043A\u0440\u044B\u0432\u0430\u0442\u044C \u0437\u0430\u0432\u0435\u0440\u0448\u0451\u043D\u043D\u044B\u0435 |

---

## \`ehht-heatmap\` \u2014 \u0422\u0435\u043F\u043B\u043E\u0432\u0430\u044F \u043A\u0430\u0440\u0442\u0430

\u041F\u043E\u0434\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0435\u0442 \u043D\u0435\u0441\u043A\u043E\u043B\u044C\u043A\u043E \u043C\u0435\u0442\u0440\u0438\u043A, \u0440\u0435\u0436\u0438\u043C\u044B \u043E\u0442\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u044F \u0438 \u043D\u0430\u0432\u0438\u0433\u0430\u0446\u0438\u044E \u043F\u043E \u0433\u043E\u0434\u0430\u043C.

### \u041E\u0434\u0438\u043D \u043C\u0435\u0442\u0440\u0438\u043A:
\`\`\`ehht-heatmap
title: \u041A\u043E\u0434
source: daily/*
metric: coding
value: hours
color: #ab6cf9
max: 8
mode: year
showSwitcher: false
showStats: true
showLegend: true
\`\`\`

### \u041D\u0435\u0441\u043A\u043E\u043B\u044C\u043A\u043E \u043C\u0435\u0442\u0440\u0438\u043A\u043E\u0432 (\u043F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0430\u0442\u0435\u043B\u044C):
\`\`\`ehht-heatmap
source: daily/*
metric: coding,reading,sport
color: #ab6cf9
max: 6
mode: year
showSwitcher: true
\`\`\`

### Rolling (\u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0435 N \u043D\u0435\u0434\u0435\u043B\u044C):
\`\`\`ehht-heatmap
source: daily/*
metric: events
mode: rolling
weeks: 17
color: #60a5fa
\`\`\`

| \u041F\u0430\u0440\u0430\u043C\u0435\u0442\u0440 | \u041E\u043F\u0438\u0441\u0430\u043D\u0438\u0435 |
|---|---|
| \`metric\` | ID \u0430\u043A\u0442\u0438\u0432\u043D\u043E\u0441\u0442\u0438, \`events\` \u0438\u043B\u0438 \`hours\`. \u041D\u0435\u0441\u043A\u043E\u043B\u044C\u043A\u043E \u0447\u0435\u0440\u0435\u0437 \u0437\u0430\u043F\u044F\u0442\u0443\u044E |
| \`value\` | \`hours\` / \`count\` |
| \`color\` | \u0426\u0432\u0435\u0442. \u041F\u0440\u0438 \u043D\u0435\u0441\u043A\u043E\u043B\u044C\u043A\u0438\u0445 \u043C\u0435\u0442\u0440\u0438\u043A\u0430\u0445 \u2014 \u0446\u0432\u0435\u0442 \u043F\u0435\u0440\u0432\u043E\u0433\u043E |
| \`max\` | \u041C\u0430\u043A\u0441\u0438\u043C\u0443\u043C \u0448\u043A\u0430\u043B\u044B |
| \`mode\` | \`year\` \u2014 \u043A\u0430\u043B\u0435\u043D\u0434\u0430\u0440\u043D\u044B\u0439 \u0433\u043E\u0434; \`rolling\` \u2014 \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0435 N \u043D\u0435\u0434\u0435\u043B\u044C |
| \`year\` | \u0413\u043E\u0434 (\u0447\u0438\u0441\u043B\u043E, \u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E \u2014 \u0442\u0435\u043A\u0443\u0449\u0438\u0439) |
| \`weeks\` | \u0427\u0438\u0441\u043B\u043E \u043D\u0435\u0434\u0435\u043B\u044C \u0432 rolling-\u0440\u0435\u0436\u0438\u043C\u0435 |
| \`showSwitcher\` | \u041A\u043D\u043E\u043F\u043A\u0438 \u043F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u044F \u043C\u0435\u0442\u0440\u0438\u043A (true/false) |
| \`showStats\` | \u0421\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0430 |
| \`showLegend\` | \u041B\u0435\u0433\u0435\u043D\u0434\u0430 |

---

## \u0417\u0430\u0433\u043E\u043B\u043E\u0432\u043A\u0438 \u0443 \u0431\u043B\u043E\u043A\u043E\u0432

\u041F\u0430\u0440\u0430\u043C\u0435\u0442\u0440 \`title\` \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0435\u0442\u0441\u044F \u0443 \u0432\u0441\u0435\u0445 \u0431\u043B\u043E\u043A\u043E\u0432:

\`\`\`ehht-timeline-day
title: \u041C\u043E\u0439 \u0434\u0435\u043D\u044C \u0441\u0435\u0433\u043E\u0434\u043D\u044F
source: current
\`\`\`

---

## \u0418\u0441\u0442\u043E\u0447\u043D\u0438\u043A\u0438 \u0434\u0430\u043D\u043D\u044B\u0445 (source)

| \u0417\u043D\u0430\u0447\u0435\u043D\u0438\u0435 | \u041E\u043F\u0438\u0441\u0430\u043D\u0438\u0435 |
|---|---|
| \`current\` / \`this\` / \`. | \u0422\u0435\u043A\u0443\u0449\u0430\u044F \u0437\u0430\u043C\u0435\u0442\u043A\u0430 |
| \`daily\` / \`today\` | \u0421\u0435\u0433\u043E\u0434\u043D\u044F\u0448\u043D\u044F\u044F \u0434\u043D\u0435\u0432\u043D\u0430\u044F \u0437\u0430\u043C\u0435\u0442\u043A\u0430 |
| \`daily/*\` | \u0412\u0441\u0435 \u0444\u0430\u0439\u043B\u044B \u0432 \u043F\u0430\u043F\u043A\u0435 \u0434\u043D\u0435\u0432\u043D\u044B\u0445 \u0437\u0430\u043C\u0435\u0442\u043E\u043A |
| \`\u0418\u043C\u044F\u0424\u0430\u0439\u043B\u0430\` | \u041A\u043E\u043D\u043A\u0440\u0435\u0442\u043D\u044B\u0439 \u0444\u0430\u0439\u043B \u043F\u043E \u0438\u043C\u0435\u043D\u0438 |
| \`path/to/file\` | \u041A\u043E\u043D\u043A\u0440\u0435\u0442\u043D\u044B\u0439 \u043F\u0443\u0442\u044C |

---

## \u0414\u043D\u0435\u0432\u043D\u0430\u044F \u0437\u0430\u043C\u0435\u0442\u043A\u0430

\u041A\u043E\u043C\u0430\u043D\u0434\u0430 **\xAB\u0421\u043E\u0437\u0434\u0430\u0442\u044C/\u043E\u0442\u043A\u0440\u044B\u0442\u044C \u0441\u0435\u0433\u043E\u0434\u043D\u044F\u0448\u043D\u044E\u044E \u0437\u0430\u043C\u0435\u0442\u043A\u0443 \u0441 \u0448\u0430\u0431\u043B\u043E\u043D\u043E\u043C\xBB** \u0441\u043E\u0437\u0434\u0430\u0451\u0442 \u0437\u0430\u043C\u0435\u0442\u043A\u0443 \u0441 \u0433\u043E\u0442\u043E\u0432\u044B\u043C\u0438 \u0431\u043B\u043E\u043A\u0430\u043C\u0438.

\u0421\u0442\u0440\u0443\u043A\u0442\u0443\u0440\u0430 frontmatter, \u043A\u043E\u0442\u043E\u0440\u0443\u044E \u0437\u0430\u043F\u043E\u043B\u043D\u044F\u0435\u0442 \u043F\u043B\u0430\u0433\u0438\u043D:
\`\`\`yaml
ehht-entries:
  - id: abc123
    activityId: coding
    label: \u041A\u043E\u0434
    color: "#ab6cf9"
    from: "09:00"
    to: "11:30"
    done: true
    date: "2025-06-01"
tracker-day: [...]
tracker-progress: [...]
tracker-heatmap-events: { "2025-06-01": 4 }
tracker-heatmap-hours:  { "2025-06-01": 7.5 }
tracker-heatmap-coding: { "2025-06-01": 2.5 }
\`\`\`

---

## \u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u043F\u043B\u0430\u0433\u0438\u043D\u0430

- **\u0428\u0442\u0440\u0438\u0445\u043E\u0432\u043A\u0430** \u2014 \u0443\u0433\u043E\u043B, \u0440\u0430\u0441\u0441\u0442\u043E\u044F\u043D\u0438\u0435, \u0442\u043E\u043B\u0449\u0438\u043D\u0430 \u043B\u0438\u043D\u0438\u0439
- **\u041F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E** \u2014 \u0441\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0430, \u043B\u0435\u0433\u0435\u043D\u0434\u0430, \u043C\u0435\u0442\u043A\u0438, \u0432\u044B\u0441\u043E\u0442\u0430
- **Heatmap** \u2014 \u0440\u0435\u0436\u0438\u043C (year/rolling), \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0442\u044C \u043F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0430\u0442\u0435\u043B\u044C
- **\u0414\u043D\u0435\u0432\u043D\u044B\u0435 \u0437\u0430\u043C\u0435\u0442\u043A\u0438** \u2014 \u043F\u0430\u043F\u043A\u0430, \u0444\u043E\u0440\u043C\u0430\u0442 \u0434\u0430\u0442\u044B, \u043A\u043B\u044E\u0447 frontmatter
- **\u0422\u0438\u043F\u044B \u0430\u043A\u0442\u0438\u0432\u043D\u043E\u0441\u0442\u0435\u0439** \u2014 \u0438\u043A\u043E\u043D\u043A\u0430, \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435, \u0446\u0432\u0435\u0442; drag-and-drop \u0434\u043B\u044F \u0441\u043E\u0440\u0442\u0438\u0440\u043E\u0432\u043A\u0438

---

## \u041A\u043E\u043C\u0430\u043D\u0434\u044B

| \u041A\u043E\u043C\u0430\u043D\u0434\u0430 | \u041E\u043F\u0438\u0441\u0430\u043D\u0438\u0435 |
|---|---|
| \`\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043B\u043E\u0433 \u0430\u043A\u0442\u0438\u0432\u043D\u043E\u0441\u0442\u0438\` | \u041C\u043E\u0434\u0430\u043B\u044C\u043D\u043E\u0435 \u043E\u043A\u043D\u043E \u043B\u043E\u0433\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u044F |
| \`\u0421\u043E\u0437\u0434\u0430\u0442\u044C/\u043E\u0442\u043A\u0440\u044B\u0442\u044C \u0441\u0435\u0433\u043E\u0434\u043D\u044F\u0448\u043D\u044E\u044E \u0437\u0430\u043C\u0435\u0442\u043A\u0443\` | \u0414\u043D\u0435\u0432\u043D\u0430\u044F \u0437\u0430\u043C\u0435\u0442\u043A\u0430 \u0441 \u0448\u0430\u0431\u043B\u043E\u043D\u043E\u043C |
| \`\u0412\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u0431\u043B\u043E\u043A: ...\` | \u0412\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u0433\u043E\u0442\u043E\u0432\u044B\u0439 \u0441\u043D\u0438\u043F\u043F\u0435\u0442 |
`;
}
var EngramTracePlugin = class extends import_obsidian.Plugin {
	constructor() {
		super(...arguments);
		this.settings = DEFAULT_SETTINGS;
	}
	async onload() {
		await this.loadSettings();
		this.addCommand({
			id: 'ehht-open-logger',
			name: '\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043B\u043E\u0433 \u0430\u043A\u0442\u0438\u0432\u043D\u043E\u0441\u0442\u0438',
			callback: () => new ActivityLoggerModal(this.app, this).open(),
		});
		this.addCommand({
			id: 'ehht-open-daily',
			name: '\u0421\u043E\u0437\u0434\u0430\u0442\u044C/\u043E\u0442\u043A\u0440\u044B\u0442\u044C \u0441\u0435\u0433\u043E\u0434\u043D\u044F\u0448\u043D\u044E\u044E \u0437\u0430\u043C\u0435\u0442\u043A\u0443 \u0441 \u0448\u0430\u0431\u043B\u043E\u043D\u043E\u043C',
			callback: async () => {
				const file = await getDailyNoteWithTemplate(this.app, this.settings);
				if (file) await this.app.workspace.getUnpinnedLeaf().openFile(file);
			},
		});
		this.addCommand({
			id: 'ehht-open-guide',
			name: '\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0440\u0443\u043A\u043E\u0432\u043E\u0434\u0441\u0442\u0432\u043E \u043F\u043B\u0430\u0433\u0438\u043D\u0430',
			callback: () => openGuideNote(this.app, this),
		});
		const insertCmd = (id, name, snippet) => {
			this.addCommand({
				id,
				name,
				editorCallback: (editor) => editor.replaceSelection(snippet),
			});
		};
		insertCmd(
			'ehht-insert-log-form',
			'\u0412\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u0431\u043B\u043E\u043A: \u0444\u043E\u0440\u043C\u0430 \u0430\u043A\u0442\u0438\u0432\u043D\u043E\u0441\u0442\u0438',
			'```ehht-log-form\nsource: current\n// showLabels: true\n// hideDone: false\n```\n',
		);
		insertCmd(
			'ehht-insert-entry-list',
			'\u0412\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u0431\u043B\u043E\u043A: \u0441\u043F\u0438\u0441\u043E\u043A \u0430\u043A\u0442\u0438\u0432\u043D\u043E\u0441\u0442\u0435\u0439',
			'```ehht-entry-list\nsource: current\nsort: time\n// hideDone: false\n```\n',
		);
		insertCmd(
			'ehht-insert-timeline-day',
			'\u0412\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u0431\u043B\u043E\u043A: timeline-day',
			'```ehht-timeline-day\nsource: current\n// title: \u041C\u043E\u0439 \u0434\u0435\u043D\u044C\nshowStats: false\nshowLegend: false\nshowTicks: false\nheight: 40\n```\n',
		);
		insertCmd(
			'ehht-insert-progress-bar',
			'\u0412\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u0431\u043B\u043E\u043A: progress-bar',
			'```ehht-progress-bar\nsource: current\ntitle: \u0410\u043A\u0442\u0438\u0432\u043D\u043E\u0441\u0442\u044C\nunit: \u0447\nvalue: hours\n// total: 8\nshowStats: false\nshowLegend: false\nshowLabels: true\nheight: 40\n```\n',
		);
		insertCmd(
			'ehht-insert-heatmap',
			'\u0412\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u0431\u043B\u043E\u043A: heatmap',
			'```ehht-heatmap\ntitle: \u041A\u043E\u0434\nsource: daily/*\nmetric: coding\nvalue: hours\ncolor: #ab6cf9\nmax: 8\nmode: year\nshowSwitcher: true\nshowStats: false\nshowLegend: false\n```\n',
		);
		this.addRibbonIcon(
			'activity',
			'EH Engram Trace \u2014 \u043B\u043E\u0433',
			() => new ActivityLoggerModal(this.app, this).open(),
		);
		const registerProcessor = (name, handler) => {
			this.registerMarkdownCodeBlockProcessor(name, handler);
			this.registerMarkdownCodeBlockProcessor('ehht-' + name, handler);
		};
		registerProcessor('log-form', async (source, el, ctx) => {
			var _a;
			const { config } = parseBlock(source);
			const container = el.createDiv({
				cls: 'tracker-container ehht-log-form-block',
			});
			if (config.title)
				container.createDiv({ cls: 'tracker-title', text: config.title });
			const currentFile = this.app.vault.getAbstractFileByPath(ctx.sourcePath);
			if (
				!ctx.sourcePath ||
				!(
					this.app.vault.getAbstractFileByPath(ctx.sourcePath) instanceof
					import_obsidian.TFile
				)
			)
				return;
			const isEdit =
				((_a = ctx.state) == null ? void 0 : _a.mode) === 'source' ||
				ctx.isEditing !== false;
			if (!isEdit) {
				container.createDiv({
					cls: 'ehht-view-placeholder',
					text: '\u270F\uFE0F \u0444\u043E\u0440\u043C\u0430 \u0430\u043A\u0442\u0438\u0432\u043D\u043E\u0441\u0442\u0438 (\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430 \u0432 \u0440\u0435\u0436\u0438\u043C\u0435 \u0440\u0435\u0434\u0430\u043A\u0442\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u044F)',
				});
				return;
			}
			const file = await resolveSourceFile(
				this.app,
				this.settings,
				config.source || 'current',
				currentFile,
				true,
			);
			if (!file) {
				container.createDiv({
					cls: 'ehht-empty',
					text: '\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043D\u0430\u0439\u0442\u0438 source-\u0437\u0430\u043C\u0435\u0442\u043A\u0443',
				});
				return;
			}
			await renderLogWorkspace(
				container,
				this,
				file,
				config,
				'',
				void 0,
				false,
				true,
			);
		});
		registerProcessor('entry-list', async (source, el, ctx) => {
			const { config } = parseBlock(source);
			const container = el.createDiv({
				cls: 'tracker-container ehht-entry-list-block',
			});
			if (config.title)
				container.createDiv({ cls: 'tracker-title', text: config.title });
			const currentFile = this.app.vault.getAbstractFileByPath(ctx.sourcePath);
			const file = await resolveSourceFile(
				this.app,
				this.settings,
				config.source || 'current',
				currentFile,
				true,
			);
			if (!file) {
				container.createDiv({
					cls: 'ehht-empty',
					text: '\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043D\u0430\u0439\u0442\u0438 source-\u0437\u0430\u043C\u0435\u0442\u043A\u0443',
				});
				return;
			}
			const renderList = async () => {
				var _a;
				const listContainer =
					container.querySelector('.ehht-entries-wrapper') ||
					(() => {
						const el2 = container.createDiv({ cls: 'ehht-entries-wrapper' });
						return el2;
					})();
				listContainer.empty();
				const entries = await readEntriesFromFile(
					this.app,
					this.settings,
					file,
					config.key,
				);
				const isEdit =
					((_a = ctx.state) == null ? void 0 : _a.mode) === 'source' ||
					ctx.isEditing !== false;
				await renderEntryRows(
					listContainer,
					this,
					file,
					entries,
					config,
					renderList,
					isEdit,
				);
			};
			await renderList();
			registerEntriesUpdated(
				ctx,
				config.source || 'current',
				file,
				this.settings,
				renderList,
				ctx.sourcePath,
			);
		});
		registerProcessor('timeline-day', async (source, el, ctx) => {
			const { config, lines: dataLines } = parseBlock(source);
			const container = el.createDiv({ cls: 'tracker-container' });
			const currentFile = this.app.vault.getAbstractFileByPath(ctx.sourcePath);
			const sourceSpec = config.source;
			const isCurrentFile =
				!sourceSpec ||
				['current', 'this', '.'].includes(sourceSpec.trim().toLowerCase());
			const sourceFile = isCurrentFile
				? currentFile
				: await resolveSourceFile(
						this.app,
						this.settings,
						sourceSpec,
						currentFile,
					);
			let renderTimeout = null;
			const render = async () => {
				let segments = [];
				if (dataLines.length > 0 && !config.source && !config.key) {
					segments = dataLines.map(parseDayLine).filter(Boolean);
				} else {
					const targetFile = isCurrentFile ? currentFile : sourceFile;
					const fm = targetFile
						? await readFrontmatterFromFile(this.app, targetFile)
						: {};
					const fallbackDate = dateKeyForFile(targetFile || currentFile);
					const key = config.key || entryKey(this.settings);
					const entries = frontmatterEntries(
						fm,
						this.settings,
						fallbackDate,
						key,
					);
					if (entries.length > 0) {
						segments = entriesToTimeSegments(entries, config.date);
					} else {
						const raw = fm[key] || fm['tracker-day'];
						segments = Array.isArray(raw)
							? raw.filter(
									(s) =>
										typeof s.from === 'number' &&
										typeof s.to === 'number' &&
										s.from < s.to,
								)
							: [];
					}
				}
				renderDayTimeline(container, segments, this.settings, config);
			};
			const debouncedRender = () => {
				if (renderTimeout) clearTimeout(renderTimeout);
				renderTimeout = setTimeout(() => void render(), 80);
			};
			await render();
			registerEntriesUpdated(
				ctx,
				sourceSpec || 'current',
				sourceFile,
				this.settings,
				debouncedRender,
				ctx.sourcePath,
			);
		});
		registerProcessor('progress-bar', async (source, el, ctx) => {
			const { config, lines: dataLines } = parseBlock(source);
			const container = el.createDiv({ cls: 'tracker-container' });
			const currentFile = this.app.vault.getAbstractFileByPath(ctx.sourcePath);
			const sourceSpec = config.source;
			const isCurrentFile =
				!sourceSpec ||
				['current', 'this', '.'].includes(sourceSpec.trim().toLowerCase());
			const sourceFile = isCurrentFile
				? currentFile
				: await resolveSourceFile(
						this.app,
						this.settings,
						sourceSpec,
						currentFile,
					);
			let renderTimeout = null;
			const render = async () => {
				var _a, _b;
				let segments = [];
				if (dataLines.length > 0 && !config.source && !config.key) {
					segments = dataLines.map(parseProgressLine).filter(Boolean);
				} else {
					const targetFile = isCurrentFile ? currentFile : sourceFile;
					const fm = targetFile
						? await readFrontmatterFromFile(this.app, targetFile)
						: {};
					const fallbackDate = dateKeyForFile(targetFile || currentFile);
					const key = config.key || entryKey(this.settings);
					const entries = frontmatterEntries(
						fm,
						this.settings,
						fallbackDate,
						key,
					);
					if (entries.length > 0) {
						segments = entriesToProgressSegments(
							entries,
							config.value || 'hours',
							config.date,
						);
					} else {
						const raw = fm[key] || fm['tracker-progress'];
						segments = Array.isArray(raw)
							? raw.filter((s) => typeof s.val === 'number' && s.val > 0)
							: [];
					}
				}
				const totalOverride = config.total ? parseFloat(config.total) : null;
				renderProgressBar(
					container,
					segments,
					totalOverride !== null && !isNaN(totalOverride)
						? totalOverride
						: null,
					(_a = config.unit) != null ? _a : '',
					(_b = config.title) != null ? _b : '',
					this.settings,
					config,
				);
			};
			const debouncedRender = () => {
				if (renderTimeout) clearTimeout(renderTimeout);
				renderTimeout = setTimeout(() => void render(), 80);
			};
			await render();
			registerEntriesUpdated(
				ctx,
				sourceSpec || 'current',
				sourceFile,
				this.settings,
				debouncedRender,
				ctx.sourcePath,
			);
		});
		registerProcessor('heatmap', async (source, el, ctx) => {
			const { config } = parseBlock(source);
			const container = el.createDiv({ cls: 'tracker-container' });
			const currentFile = this.app.vault.getAbstractFileByPath(ctx.sourcePath);
			const sourceSpec = config.source;
			const isGlob =
				sourceSpec &&
				(sourceSpec.includes('*') ||
					sourceSpec === 'daily' ||
					sourceSpec.endsWith('/'));
			const isCurrentFile =
				!sourceSpec ||
				['current', 'this', '.'].includes(sourceSpec.trim().toLowerCase());
			const sourceFile =
				!isGlob && !isCurrentFile
					? await resolveSourceFile(
							this.app,
							this.settings,
							sourceSpec,
							currentFile,
						)
					: isCurrentFile
						? currentFile
						: null;
			const rawMetricStr = config.metric || 'events';
			const colorStr = config.color || '#3b7dd8';
			const colors = colorStr.split(',').map((c) => c.trim());
			const maxVal = parseFloat(config.max || '10');
			const valueMode =
				config.value ||
				(rawMetricStr.trim().toLowerCase() === 'events' ? 'count' : 'hours');
			const title = config.title || '';
			// Resolve metrics: "all" expands to every activity id in settings
			const resolveMetrics = () => {
				const trimmed = rawMetricStr.trim().toLowerCase();
				if (trimmed === 'all') {
					return this.settings.activityTypes.map((a) => a.id);
				}
				return rawMetricStr
					.split(',')
					.map((m) => m.trim())
					.filter(Boolean);
			};
			let renderTimeout = null;
			const render = async () => {
				const metrics = resolveMetrics();
				const datasets = [];
				for (let mi = 0; mi < metrics.length; mi++) {
					const metric = metrics[mi];
					const color = colors[mi] || colors[0];
					let data = {};
					if (isGlob) {
						data = await aggregateHeatmapFromFiles(
							this.app,
							this.settings,
							sourceSpec,
							metric,
							valueMode,
							config.key,
						);
					} else {
						const targetFile = isCurrentFile ? currentFile : sourceFile;
						const fm = targetFile
							? await readFrontmatterFromFile(this.app, targetFile)
							: {};
						const fallbackDate = dateKeyForFile(targetFile || currentFile);
						const explicitKey = config.key;
						const entries =
							explicitKey && Array.isArray(fm[explicitKey])
								? frontmatterEntries(
										fm,
										this.settings,
										fallbackDate,
										explicitKey,
									)
								: frontmatterEntries(fm, this.settings, fallbackDate);
						data = entries.length
							? heatmapFromEntries(
									entries,
									metric,
									valueMode,
									fallbackDate,
									this.settings.activityTypes,
								)
							: heatmapFromFrontmatter(
									fm,
									explicitKey || `tracker-heatmap-${metric}`,
								);
					}
					datasets.push({ data, color, metric, maxVal });
				}
				renderHeatmap(container, datasets, title, this.settings, config);
			};
			const debouncedRender = () => {
				if (renderTimeout) clearTimeout(renderTimeout);
				renderTimeout = setTimeout(() => void render(), 80);
			};
			await render();
			registerEntriesUpdated(
				ctx,
				sourceSpec || 'current',
				sourceFile,
				this.settings,
				debouncedRender,
				ctx.sourcePath,
			);
		});
		this.addSettingTab(new EngramTraceSettingTab(this.app, this));
	}
	async loadSettings() {
		const saved = await this.loadData();
		this.settings = Object.assign({}, DEFAULT_SETTINGS, saved);
		if (
			!(saved == null ? void 0 : saved.activityTypes) ||
			saved.activityTypes.length === 0
		)
			this.settings.activityTypes = DEFAULT_ACTIVITIES;
		if (!this.settings.activityEntryKey)
			this.settings.activityEntryKey = 'ehht-entries';
	}
	async saveSettings() {
		await this.saveData(this.settings);
	}
};
var EngramTraceSettingTab = class extends import_obsidian.PluginSettingTab {
	constructor(app, plugin) {
		super(app, plugin);
		this.plugin = plugin;
	}
	display() {
		const { containerEl } = this;
		containerEl.empty();
		containerEl.createEl('h2', { text: 'EH Engram Trace' });
		new import_obsidian.Setting(containerEl)
			.setName(
				'\u0420\u0443\u043A\u043E\u0432\u043E\u0434\u0441\u0442\u0432\u043E \u043F\u043E \u043F\u043B\u0430\u0433\u0438\u043D\u0443',
			)
			.setDesc(
				'\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0437\u0430\u043C\u0435\u0442\u043A\u0443 \u0441 \u043F\u0440\u0438\u043C\u0435\u0440\u0430\u043C\u0438 \u0432\u0441\u0435\u0445 \u0431\u043B\u043E\u043A\u043E\u0432 \u0438 \u043F\u0430\u0440\u0430\u043C\u0435\u0442\u0440\u043E\u0432',
			)
			.addButton((b) =>
				b
					.setButtonText(
						'\u{1F4D6} \u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0440\u0443\u043A\u043E\u0432\u043E\u0434\u0441\u0442\u0432\u043E',
					)
					.onClick(() => openGuideNote(this.app, this.plugin)),
			);
		containerEl.createEl('h3', {
			text: '\u0428\u0442\u0440\u0438\u0445\u043E\u0432\u043A\u0430',
		});
		new import_obsidian.Setting(containerEl)
			.setName(
				'\u0420\u0430\u0441\u0441\u0442\u043E\u044F\u043D\u0438\u0435 \u043C\u0435\u0436\u0434\u0443 \u0448\u0442\u0440\u0438\u0445\u0430\u043C\u0438',
			)
			.setDesc(
				'\u041C\u0435\u043D\u044C\u0448\u0435 = \u0433\u0443\u0449\u0435 (3\u201316)',
			)
			.addSlider((s) =>
				s
					.setLimits(3, 16, 1)
					.setValue(this.plugin.settings.defaultHatchSpacing)
					.setDynamicTooltip()
					.onChange(async (v) => {
						this.plugin.settings.defaultHatchSpacing = v;
						await this.plugin.saveSettings();
					}),
			);
		new import_obsidian.Setting(containerEl)
			.setName(
				'\u0423\u0433\u043E\u043B \u0448\u0442\u0440\u0438\u0445\u043E\u0432\u043A\u0438 (\xB0)',
			)
			.setDesc('45\xB0 \u2014 \u043A\u0430\u043A \u0432 Peak')
			.addSlider((s) =>
				s
					.setLimits(0, 90, 5)
					.setValue(this.plugin.settings.defaultHatchAngle)
					.setDynamicTooltip()
					.onChange(async (v) => {
						this.plugin.settings.defaultHatchAngle = v;
						await this.plugin.saveSettings();
					}),
			);
		new import_obsidian.Setting(containerEl)
			.setName(
				'\u0422\u043E\u043B\u0449\u0438\u043D\u0430 \u043B\u0438\u043D\u0438\u0439',
			)
			.setDesc(
				'\u0412 \u043F\u0438\u043A\u0441\u0435\u043B\u044F\u0445 (0.5\u20133)',
			)
			.addSlider((s) =>
				s
					.setLimits(0.5, 3, 0.5)
					.setValue(this.plugin.settings.defaultHatchWidth)
					.setDynamicTooltip()
					.onChange(async (v) => {
						this.plugin.settings.defaultHatchWidth = v;
						await this.plugin.saveSettings();
					}),
			);
		containerEl.createEl('h3', {
			text: '\u041E\u0442\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u0435 \u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E',
		});
		new import_obsidian.Setting(containerEl)
			.setName(
				'\u041F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0442\u044C \u0441\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0443',
			)
			.setDesc(
				'\u0421\u0442\u0440\u043E\u043A\u0430 \u0441 \u0447\u0438\u0441\u043B\u0430\u043C\u0438',
			)
			.addToggle((t) =>
				t
					.setValue(this.plugin.settings.defaultShowStats)
					.onChange(async (v) => {
						this.plugin.settings.defaultShowStats = v;
						await this.plugin.saveSettings();
					}),
			);
		new import_obsidian.Setting(containerEl)
			.setName(
				'\u041F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0442\u044C \u043B\u0435\u0433\u0435\u043D\u0434\u0443',
			)
			.setDesc(
				'\u0421\u043F\u0438\u0441\u043E\u043A \u0441\u0435\u0433\u043C\u0435\u043D\u0442\u043E\u0432 \u043F\u043E\u0434 \u0433\u0440\u0430\u0444\u0438\u043A\u043E\u043C',
			)
			.addToggle((t) =>
				t
					.setValue(this.plugin.settings.defaultShowLegend)
					.onChange(async (v) => {
						this.plugin.settings.defaultShowLegend = v;
						await this.plugin.saveSettings();
					}),
			);
		new import_obsidian.Setting(containerEl)
			.setName(
				'\u041F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0442\u044C \u043C\u0435\u0442\u043A\u0438 \u0432\u0440\u0435\u043C\u0435\u043D\u0438 (timeline)',
			)
			.setDesc('0:00, 3:00 \u2026 24:00')
			.addToggle((t) =>
				t
					.setValue(this.plugin.settings.defaultShowTicks)
					.onChange(async (v) => {
						this.plugin.settings.defaultShowTicks = v;
						await this.plugin.saveSettings();
					}),
			);
		new import_obsidian.Setting(containerEl)
			.setName(
				'\u0412\u044B\u0441\u043E\u0442\u0430 \u0434\u0438\u0430\u0433\u0440\u0430\u043C\u043C\u044B (px)',
			)
			.setDesc(
				'\u041F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E 40px',
			)
			.addSlider((s) =>
				s
					.setLimits(20, 100, 4)
					.setValue(this.plugin.settings.defaultBarHeight)
					.setDynamicTooltip()
					.onChange(async (v) => {
						this.plugin.settings.defaultBarHeight = v;
						await this.plugin.saveSettings();
					}),
			);
		containerEl.createEl('h3', {
			text: 'Heatmap \u2014 \u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E',
		});
		new import_obsidian.Setting(containerEl)
			.setName('\u0420\u0435\u0436\u0438\u043C heatmap')
			.setDesc(
				'year \u2014 \u0442\u0435\u043A\u0443\u0449\u0438\u0439 \u0433\u043E\u0434; rolling \u2014 \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0435 N \u043D\u0435\u0434\u0435\u043B\u044C',
			)
			.addDropdown((d) =>
				d
					.addOption('year', '\u0413\u043E\u0434 (year)')
					.addOption(
						'rolling',
						'\u0421\u043A\u043E\u043B\u044C\u0437\u044F\u0449\u0438\u0439 (rolling)',
					)
					.setValue(this.plugin.settings.defaultHeatmapMode)
					.onChange(async (v) => {
						this.plugin.settings.defaultHeatmapMode = v;
						await this.plugin.saveSettings();
					}),
			);
		new import_obsidian.Setting(containerEl)
			.setName(
				'\u041F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0442\u044C \u043F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0430\u0442\u0435\u043B\u044C \u043C\u0435\u0442\u0440\u0438\u043A',
			)
			.setDesc(
				'\u041A\u043D\u043E\u043F\u043A\u0438 \u043F\u043E\u0434 heatmap \u0434\u043B\u044F \u043F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u044F \u043C\u0435\u0436\u0434\u0443 \u043C\u0435\u0442\u0440\u0438\u043A\u0430\u043C\u0438',
			)
			.addToggle((t) =>
				t
					.setValue(this.plugin.settings.defaultHeatmapShowSwitcher)
					.onChange(async (v) => {
						this.plugin.settings.defaultHeatmapShowSwitcher = v;
						await this.plugin.saveSettings();
					}),
			);
		containerEl.createEl('h3', {
			text: '\u0414\u043D\u0435\u0432\u043D\u044B\u0435 \u0437\u0430\u043C\u0435\u0442\u043A\u0438',
		});
		new import_obsidian.Setting(containerEl)
			.setName(
				'\u041F\u0430\u043F\u043A\u0430 \u0434\u043D\u0435\u0432\u043D\u044B\u0445 \u0437\u0430\u043C\u0435\u0442\u043E\u043A',
			)
			.setDesc(
				'\u041D\u0430\u043F\u0440\u0438\u043C\u0435\u0440: 01 Daily \u0438\u043B\u0438 journal',
			)
			.addText((t) =>
				t
					.setPlaceholder('01 Daily')
					.setValue(this.plugin.settings.dailyNoteFolder)
					.onChange(async (v) => {
						this.plugin.settings.dailyNoteFolder = v.trim();
						await this.plugin.saveSettings();
					}),
			);
		new import_obsidian.Setting(containerEl)
			.setName(
				'\u0424\u043E\u0440\u043C\u0430\u0442 \u0434\u0430\u0442\u044B \u0432 \u0438\u043C\u0435\u043D\u0438 \u0444\u0430\u0439\u043B\u0430',
			)
			.setDesc(
				'Moment.js \u0444\u043E\u0440\u043C\u0430\u0442, \u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440 YYYY-MM-DD',
			)
			.addText((t) =>
				t
					.setPlaceholder('YYYY-MM-DD')
					.setValue(this.plugin.settings.dailyNoteDateFormat)
					.onChange(async (v) => {
						this.plugin.settings.dailyNoteDateFormat = v.trim();
						await this.plugin.saveSettings();
					}),
			);
		new import_obsidian.Setting(containerEl)
			.setName(
				'\u041A\u043B\u044E\u0447 frontmatter \u0434\u043B\u044F \u0430\u043A\u0442\u0438\u0432\u043D\u043E\u0441\u0442\u0435\u0439',
			)
			.setDesc(
				'\u041F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E: ehht-entries',
			)
			.addText((t) =>
				t
					.setPlaceholder('ehht-entries')
					.setValue(entryKey(this.plugin.settings))
					.onChange(async (v) => {
						this.plugin.settings.activityEntryKey = v.trim() || 'ehht-entries';
						await this.plugin.saveSettings();
					}),
			);
		containerEl.createEl('h3', {
			text: '\u0422\u0438\u043F\u044B \u0430\u043A\u0442\u0438\u0432\u043D\u043E\u0441\u0442\u0435\u0439',
		});
		containerEl.createEl('p', {
			cls: 'setting-item-description',
			text: '\u041F\u0435\u0440\u0435\u0442\u0430\u0449\u0438\u0442\u0435 \u0441\u0442\u0440\u043E\u043A\u0438 (\u283F) \u0447\u0442\u043E\u0431\u044B \u0438\u0437\u043C\u0435\u043D\u0438\u0442\u044C \u043F\u043E\u0440\u044F\u0434\u043E\u043A. \u0412 \u0444\u043E\u0440\u043C\u0435 \u043C\u043E\u0436\u043D\u043E \u0434\u043E\u0431\u0430\u0432\u043B\u044F\u0442\u044C \u0441\u0432\u043E\u0438 \u0430\u043A\u0442\u0438\u0432\u043D\u043E\u0441\u0442\u0438 \u043D\u0430 \u043B\u0435\u0442\u0443. \u041F\u043E\u043B\u044F: \u0418\u043A\u043E\u043D\u043A\u0430 \u2014 ID (metric: ...) \u2014 \u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u2014 \u0426\u0432\u0435\u0442.',
		});
		const actList = containerEl.createDiv({ cls: 'ehht-settings-act-list' });
		this.renderActivityList(actList);
		new import_obsidian.Setting(containerEl)
			.setName(
				'\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u0442\u0438\u043F \u0430\u043A\u0442\u0438\u0432\u043D\u043E\u0441\u0442\u0438',
			)
			.addButton((b) =>
				b
					.setButtonText('+ \u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C')
					.onClick(() => {
						this.plugin.settings.activityTypes.push({
							id: randomId(),
							label:
								'\u041D\u043E\u0432\u0430\u044F \u0430\u043A\u0442\u0438\u0432\u043D\u043E\u0441\u0442\u044C',
							color: '#3b7dd8',
							icon: '\u2B50',
						});
						this.plugin.saveSettings();
						this.renderActivityList(actList);
					}),
			);
	}
	renderActivityList(container) {
		container.empty();
		const plugin = this.plugin;
		const types = plugin.settings.activityTypes;

		// Migration: convert legacy parentId → groupIds[] on first render
		types.forEach((at) => {
			if (at.parentId && !Array.isArray(at.groupIds)) {
				at.groupIds = [at.parentId];
				delete at.parentId;
			} else if (!Array.isArray(at.groupIds)) {
				// no legacy, ensure field exists as empty array (omit from JSON unless non-empty)
			}
		});

		// Helper: get groupIds safely
		const getGroupIds = (at) => (Array.isArray(at.groupIds) ? at.groupIds : []);

		// Groups = activities marked isGroup:true. A group cannot itself be a member of another group.
		const groups = types.filter((a) => a.isGroup);
		// Members = activities that are NOT groups (they can belong to 0..N groups)
		const members = types.filter((a) => !a.isGroup);

		// Build render row helper
		const renderRow = (at, i, memberOfGroupId) => {
			const isChildRow = !!memberOfGroupId;
			const row = container.createDiv({
				cls: 'ehht-act-row' + (isChildRow ? ' ehht-act-child' : ''),
			});
			row.setAttribute('draggable', 'true');
			row.dataset.idx = String(i);

			row.createSpan({ cls: 'ehht-drag-handle', text: '\u283F' });

			row.addEventListener('dragstart', (evt) => {
				evt.dataTransfer.effectAllowed = 'move';
				evt.dataTransfer.setData('text/plain', String(i));
				row.addClass('ehht-dragging');
			});
			row.addEventListener('dragend', () => row.removeClass('ehht-dragging'));
			row.addEventListener('dragover', (evt) => {
				evt.preventDefault();
				row.addClass('ehht-drag-over');
			});
			row.addEventListener('dragleave', () =>
				row.removeClass('ehht-drag-over'),
			);
			row.addEventListener('drop', async (evt) => {
				evt.preventDefault();
				row.removeClass('ehht-drag-over');
				const fromIdx = parseInt(evt.dataTransfer.getData('text/plain'));
				const toIdx = i;
				if (fromIdx === toIdx) return;
				const [moved] = types.splice(fromIdx, 1);
				types.splice(toIdx > fromIdx ? toIdx - 1 : toIdx, 0, moved);
				await plugin.saveSettings();
				this.renderActivityList(container);
			});

			const iconInp = row.createEl('input', {
				type: 'text',
				value: at.icon || '',
			});
			iconInp.style.width = '36px';
			iconInp.title = '\u0418\u043a\u043e\u043d\u043a\u0430';
			iconInp.addEventListener('change', async () => {
				plugin.settings.activityTypes[i].icon = iconInp.value;
				await plugin.saveSettings();
			});

			const idInp = row.createEl('input', { type: 'text', value: at.id });
			idInp.style.width = '110px';
			idInp.style.fontFamily = 'var(--font-monospace)';
			idInp.style.fontSize = '11px';
			idInp.style.color = 'var(--text-faint)';
			idInp.title =
				'ID (\u0438\u0441\u043f\u043e\u043b\u044c\u0437\u0443\u0435\u0442\u0441\u044f \u0432 metric: ...)';
			idInp.placeholder = 'activity-id';
			idInp.addEventListener('change', async () => {
				const oldId = at.id;
				const newId =
					idInp.value.trim().replace(/\s+/g, '-').toLowerCase() ||
					slugifyActivityId(at.label);
				idInp.value = newId;
				plugin.settings.activityTypes[i].id = newId;
				// Update groupIds references in members
				types.forEach((a) => {
					if (Array.isArray(a.groupIds)) {
						a.groupIds = a.groupIds.map((gid) => (gid === oldId ? newId : gid));
					}
				});
				await plugin.saveSettings();
			});

			const labelInp = row.createEl('input', { type: 'text', value: at.label });
			labelInp.style.flex = '1';
			labelInp.title = '\u041d\u0430\u0437\u0432\u0430\u043d\u0438\u0435';
			labelInp.addEventListener('change', async () => {
				plugin.settings.activityTypes[i].label = labelInp.value;
				await plugin.saveSettings();
			});

			const colorInp = row.createEl('input', {
				type: 'color',
				value: at.color,
			});
			colorInp.addEventListener('change', async () => {
				plugin.settings.activityTypes[i].color = colorInp.value;
				await plugin.saveSettings();
			});

			if (at.isGroup) {
				// Group row: show "GROUP" badge
				const badge = row.createSpan({
					cls: 'ehht-group-badge ehht-group-badge--is-group',
					text: '\u0413\u0420\u0423\u041f\u041f\u0410',
				});
				badge.title =
					'\u042d\u0442\u0430 \u0430\u043a\u0442\u0438\u0432\u043d\u043e\u0441\u0442\u044c \u044f\u0432\u043b\u044f\u0435\u0442\u0441\u044f \u0433\u0440\u0443\u043f\u043f\u043e\u0439. \u0427\u043b\u0435\u043d\u044b \u0432\u044b\u0431\u0438\u0440\u0430\u044e\u0442\u0441\u044f \u0447\u0435\u0440\u0435\u0437 groupIds \u0432 \u043d\u0430\u0441\u0442\u0440\u043e\u0439\u043a\u0430\u0445 \u0430\u043a\u0442\u0438\u0432\u043d\u043e\u0441\u0442\u0435\u0439.';
				// Toggle isGroup off button
				const ungroupBtn = row.createEl('button', {
					text: '\u2715\u0433\u0440',
					cls: 'ehht-btn-sm',
				});
				ungroupBtn.title =
					'\u0421\u043d\u044f\u0442\u044c \u0441\u0442\u0430\u0442\u0443\u0441 \u0433\u0440\u0443\u043f\u043f\u044b';
				ungroupBtn.style.fontSize = '10px';
				ungroupBtn.addEventListener('click', async () => {
					// Remove this group from all members' groupIds
					const gid = at.id;
					types.forEach((a) => {
						if (Array.isArray(a.groupIds))
							a.groupIds = a.groupIds.filter((id) => id !== gid);
					});
					delete plugin.settings.activityTypes[i].isGroup;
					await plugin.saveSettings();
					this.renderActivityList(container);
				});
			} else {
				// Member row: show group chips + "make group" toggle
				// isGroup toggle button
				const makeGroupBtn = row.createEl('button', {
					text: '\u25B6\u0433\u0440',
					cls: 'ehht-btn-sm ehht-btn-make-group',
				});
				makeGroupBtn.title =
					'\u0421\u0434\u0435\u043b\u0430\u0442\u044c \u044d\u0442\u0443 \u0430\u043a\u0442\u0438\u0432\u043d\u043e\u0441\u0442\u044c \u0433\u0440\u0443\u043f\u043f\u043e\u0439 (\u043e\u043d\u0430 \u043d\u0435 \u043c\u043e\u0436\u0435\u0442 \u0441\u0430\u043c\u0430 \u0441\u043e\u0441\u0442\u043e\u044f\u0442\u044c \u0432 \u0434\u0440\u0443\u0433\u043e\u0439 \u0433\u0440\u0443\u043f\u043f\u0435)';
				makeGroupBtn.style.fontSize = '10px';
				makeGroupBtn.addEventListener('click', async () => {
					plugin.settings.activityTypes[i].isGroup = true;
					// Groups cannot themselves be members — remove their own groupIds
					delete plugin.settings.activityTypes[i].groupIds;
					await plugin.saveSettings();
					this.renderActivityList(container);
				});

				// Group membership: chips for each group this activity belongs to
				const currentGroupIds = getGroupIds(at);
				const chipsWrap = row.createDiv({ cls: 'ehht-groups-wrap' });

				// Existing group chips
				currentGroupIds.forEach((gid) => {
					const grp = types.find((g) => g.id === gid && g.isGroup);
					if (!grp) return; // stale reference — skip
					const chip = chipsWrap.createSpan({ cls: 'ehht-group-chip' });
					chip.style.borderColor =
						grp.color || 'var(--background-modifier-border)';
					chip.createSpan({ text: (grp.icon || '') + ' ' + grp.label });
					const rm = chip.createSpan({
						cls: 'ehht-group-chip-rm',
						text: '\u00D7',
					});
					rm.title =
						'\u0423\u0431\u0440\u0430\u0442\u044c \u0438\u0437 \u0433\u0440\u0443\u043f\u043f\u044b';
					rm.addEventListener('click', async (e) => {
						e.stopPropagation();
						plugin.settings.activityTypes[i].groupIds = currentGroupIds.filter(
							(id) => id !== gid,
						);
						await plugin.saveSettings();
						this.renderActivityList(container);
					});
				});

				// "Add to group" dropdown — only show available groups not already assigned
				const availableGroups = groups.filter(
					(g) => g.id !== at.id && !currentGroupIds.includes(g.id),
				);
				if (availableGroups.length > 0) {
					const addSel = chipsWrap.createEl('select', {
						cls: 'ehht-act-parent-sel',
					});
					addSel.createEl('option', {
						value: '',
						text: '+ \u0433\u0440\u0443\u043f\u043f\u0430',
					});
					availableGroups.forEach((g) => {
						addSel.createEl('option', {
							value: g.id,
							text: (g.icon || '') + ' ' + g.label,
						});
					});
					addSel.addEventListener('change', async () => {
						const val = addSel.value;
						if (!val) return;
						const updated = [...currentGroupIds, val];
						plugin.settings.activityTypes[i].groupIds = updated;
						await plugin.saveSettings();
						this.renderActivityList(container);
					});
				}
			}

			const delBtn = row.createEl('button', {
				text: '\u2715',
				cls: 'ehht-btn-sm ehht-btn-del',
			});
			delBtn.addEventListener('click', async () => {
				const deletedId = types[i].id;
				plugin.settings.activityTypes.splice(i, 1);
				// Remove this id from all groupIds arrays
				plugin.settings.activityTypes.forEach((a) => {
					if (Array.isArray(a.groupIds))
						a.groupIds = a.groupIds.filter((id) => id !== deletedId);
				});
				await plugin.saveSettings();
				this.renderActivityList(container);
			});
		};

		// Render order: groups first (with their members indented), then ungrouped members
		const renderedMemberIds = new Set();

		groups.forEach((grp) => {
			const gi = types.indexOf(grp);
			renderRow(grp, gi, null);
			// Render members of this group (those that have grp.id in their groupIds)
			members.forEach((at) => {
				if (!getGroupIds(at).includes(grp.id)) return;
				const mi = types.indexOf(at);
				renderRow(at, mi, grp.id);
				renderedMemberIds.add(at.id);
			});
		});

		// Render members not belonging to any group (or belonging to groups that no longer exist)
		members.forEach((at) => {
			if (renderedMemberIds.has(at.id)) return;
			// Check if all their groupIds point to real groups; if none are real, render ungrouped
			const validGroupIds = getGroupIds(at).filter((gid) =>
				groups.find((g) => g.id === gid),
			);
			if (validGroupIds.length === 0) {
				const mi = types.indexOf(at);
				renderRow(at, mi, null);
			}
		});
	}
};
