import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const SHOWS_PATH = path.join(ROOT, 'shows.txt');
const INDEX_PATH = path.join(ROOT, 'index.html');
const PAST_SHOWS_PATH = path.join(ROOT, 'past.html');

const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];

function escapeHtml(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function parseShows(text) {
  const trimmed = text.trim();
  if (!trimmed) {
    return [];
  }

  const blocks = trimmed.split(/\n\s*\n/);
  return blocks.map((block, index) => {
    const lines = block
      .split(/\n/)
      .map((line) => line.trim())
      .filter(Boolean);

    if (lines.length < 3 || lines.length > 5) {
      throw new Error(`Invalid show block at #${index + 1}: expected 3-5 lines, got ${lines.length}`);
    }

    const [date, venue, location, ...optionalLines] = lines;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      throw new Error(`Invalid date "${date}" in block #${index + 1}`);
    }

    const [year, month, day] = date.split('-').map((part) => Number(part));
    if (!month || month < 1 || month > 12 || !day || day < 1 || day > 31) {
      throw new Error(`Invalid date "${date}" in block #${index + 1}`);
    }

    let link = '';
    let cta = 'tickets';

    optionalLines.forEach((line) => {
      if (line.startsWith('cta=')) {
        cta = line.slice(4).trim().toLowerCase();
        return;
      }

      if (!link) {
        link = line;
        return;
      }

      throw new Error(`Invalid show block at #${index + 1}: unexpected line "${line}"`);
    });

    if (!['tickets', 'details'].includes(cta)) {
      throw new Error(`Invalid cta "${cta}" in block #${index + 1}: expected tickets or details`);
    }

    return {
      date,
      year,
      month,
      day,
      venue,
      location,
      link,
      cta,
    };
  });
}

function renderShow(show, indent, includeLink) {
  const monthLabel = MONTHS[show.month - 1];
  const dayLabel = String(show.day);
  const ctaLabel = show.cta === 'details' ? 'Details' : 'Get Tickets';
  const ctaClass = show.cta === 'details' ? 'btn-details' : 'btn-tickets';
  const showAction = includeLink && show.link
    ? `${indent}    <div class="show-action"><a class="btn ${ctaClass}" href="${escapeHtml(show.link)}" aria-label="${escapeHtml(`${ctaLabel} for ${show.venue} on ${monthLabel} ${dayLabel}, ${show.year}`)}">${ctaLabel}</a></div>`
    : '';

  return [
    `${indent}<div class="show-item" data-date="${show.date}">`,
    `${indent}    <div class="show-date">`,
    `${indent}        <span class="month">${monthLabel}</span>`,
    `${indent}        <span class="day">${dayLabel}</span>`,
    `${indent}    </div>`,
    `${indent}    <div class="show-details">`,
    `${indent}        <h3 class="venue">${escapeHtml(show.venue)}</h3>`,
    `${indent}        <p class="location">${escapeHtml(show.location)}</p>`,
    `${indent}    </div>`,
    showAction || null,
    `${indent}</div>`,
  ]
    .filter(Boolean)
    .join('\n');
}

function renderPastShows(shows, indent) {
  const rendered = [];
  let activeYear = null;

  shows.forEach((show) => {
    if (activeYear !== null && show.year !== activeYear) {
      rendered.push(`${indent}<h3 class="past-year-header">${show.year}</h3>`);
    }

    rendered.push(renderShow(show, indent, false));
    activeYear = show.year;
  });

  return rendered.join('\n\n');
}

function injectShows(filePath, showsHtml) {
  const start = '<!-- SHOWS_START -->';
  const end = '<!-- SHOWS_END -->';
  const file = fs.readFileSync(filePath, 'utf8');

  if (!file.includes(start) || !file.includes(end)) {
    throw new Error(`Missing shows markers in ${path.basename(filePath)}`);
  }

  const pattern = new RegExp(`${start}[\\s\\S]*?${end}`, 'm');
  const replacement = `${start}\n${showsHtml}\n${end}`;
  const updated = file.replace(pattern, replacement);

  fs.writeFileSync(filePath, updated, 'utf8');
}

const showsText = fs.readFileSync(SHOWS_PATH, 'utf8');
const shows = parseShows(showsText);
// Use the band's calendar day even when the build server runs in UTC.
// Keep today's shows visible, matching the browser's date-only fallback.
const today = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'America/Los_Angeles',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
}).format(new Date());
const showsAsc = shows
  .filter((show) => show.date >= today)
  .sort((a, b) => a.date.localeCompare(b.date));
const showsDesc = [...shows].sort((a, b) => b.date.localeCompare(a.date));
const indent = '            ';
const indexHtml = showsAsc.map((show) => renderShow(show, indent, true)).join('\n\n');
const showsHtml = renderPastShows(showsDesc, indent);

injectShows(INDEX_PATH, indexHtml);
injectShows(PAST_SHOWS_PATH, showsHtml);

console.log(`Built ${showsAsc.length} upcoming shows into index.html and ${shows.length} shows into past.html`);
