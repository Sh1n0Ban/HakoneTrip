import test from 'node:test';
import assert from 'node:assert/strict';
import {
  TRIP_META,
  ROMANCECAR_OPTIONS,
  TIMELINE_DAY1,
  DAY2_PLANS,
  DEFAULT_CHECKLIST,
  BUDGET_DEFAULTS,
  OFFICIAL_LINKS,
} from '../site/data/trip-data.js';
import { parseTimeToMinutes } from '../site/js/trip-logic.js';

const FORBIDDEN_PRIVATE_TERMS = ['中山', '三鷹', 'nakayama', 'mitaka'];

test('trip metadata uses Shinjuku start and correct dates', () => {
  assert.equal(TRIP_META.startDate, '2027-01-10');
  assert.equal(TRIP_META.endDate, '2027-01-11');
  assert.equal(TRIP_META.hotel.name, '箱根湯本温泉 天成園');
  assert.match(TRIP_META.meetingPoint, /新宿/);
});

test('no private departure station names appear anywhere in trip data', () => {
  const serialized = JSON.stringify({
    TRIP_META,
    ROMANCECAR_OPTIONS,
    TIMELINE_DAY1,
    DAY2_PLANS,
    DEFAULT_CHECKLIST,
    OFFICIAL_LINKS,
  }).toLowerCase();

  for (const term of FORBIDDEN_PRIVATE_TERMS) {
    assert.equal(
      serialized.includes(term.toLowerCase()),
      false,
      `Private term "${term}" must not appear in public trip data`
    );
  }
});

test('Day 1 timeline is strictly chronological and includes baggage drop and Owakudani', () => {
  assert.ok(TIMELINE_DAY1.length >= 6, 'Day 1 should have detailed steps');
  let prevStart = -1;
  for (const item of TIMELINE_DAY1) {
    assert.ok(item.id && item.title && item.time && item.category);
    const startMin = parseTimeToMinutes(item.time);
    assert.ok(
      startMin >= prevStart,
      `Chronological order violated at ${item.id} (${item.time})`
    );
    prevStart = startMin;
  }

  const allText = TIMELINE_DAY1.map((i) => `${i.title} ${i.summary}`).join(' ');
  assert.match(allText, /ロマンスカー/);
  assert.match(allText, /天成園/);
  assert.match(allText, /荷物/);
  assert.match(allText, /大涌谷/);
});

test('Day 2 plans exist and each plan is chronological', () => {
  assert.ok(DAY2_PLANS.ashinoko, 'Ashinoko plan should exist');
  assert.ok(DAY2_PLANS.yumoto, 'Yumoto relaxing plan should exist');

  for (const [key, plan] of Object.entries(DAY2_PLANS)) {
    assert.ok(plan.label && Array.isArray(plan.items) && plan.items.length >= 4);
    let prevStart = -1;
    for (const item of plan.items) {
      const startMin = parseTimeToMinutes(item.time);
      assert.ok(
        startMin >= prevStart,
        `Day 2 (${key}) chronological order violated at ${item.id}`
      );
      prevStart = startMin;
    }
  }
});

test('all official links use valid https URLs', () => {
  assert.ok(OFFICIAL_LINKS.length >= 4);
  for (const link of OFFICIAL_LINKS) {
    assert.ok(link.title && link.description);
    assert.match(link.url, /^https:\/\//);
  }
});

test('romancecar options have realistic travel duration (70-95 min)', () => {
  assert.ok(ROMANCECAR_OPTIONS.length >= 3);
  for (const opt of ROMANCECAR_OPTIONS) {
    const dep = parseTimeToMinutes(opt.departure);
    const arr = parseTimeToMinutes(opt.arrival);
    const diff = arr - dep;
    assert.ok(
      diff >= 70 && diff <= 95,
      `Unexpected Romancecar duration ${diff}min for ${opt.id}`
    );
  }
});

test('budget defaults have valid positive numbers', () => {
  assert.equal(BUDGET_DEFAULTS.people, 2);
  assert.ok(BUDGET_DEFAULTS.freepassPerPerson > 0);
  assert.ok(BUDGET_DEFAULTS.romancecarOneWayTicketless > 0);
  assert.ok(BUDGET_DEFAULTS.hotelPerPerson > 0);
});
