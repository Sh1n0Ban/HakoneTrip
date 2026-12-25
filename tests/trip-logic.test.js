import test from 'node:test';
import assert from 'node:assert/strict';
import {
  parseTimeToMinutes,
  formatMinutesToTime,
  simulateMorningSchedule,
  calculateBudget,
  filterTimelineItems,
  toggleChecklistItem,
  addChecklistItem,
  removeChecklistItem,
  getChecklistProgress,
} from '../site/js/trip-logic.js';

test('parseTimeToMinutes and formatMinutesToTime convert accurately', () => {
  assert.equal(parseTimeToMinutes('08:30'), 510);
  assert.equal(parseTimeToMinutes('00:05'), 5);
  assert.equal(formatMinutesToTime(510), '08:30');
  assert.equal(formatMinutesToTime(5), '00:05');
  assert.throws(() => parseTimeToMinutes('invalid'), /Invalid time/);
});

test('simulateMorningSchedule calculates Shinjuku meeting, baggage drop, and Owakudani ETA', () => {
  const result = simulateMorningSchedule({
    departure: '08:30',
    arrival: '09:50',
  });

  assert.equal(result.shinjukuMeeting, '08:15');
  assert.equal(result.hakoneYumotoArrival, '09:50');
  assert.equal(result.tenseienDropoff, '10:05');
  assert.equal(result.owakudaniArrival, '11:55');
  assert.equal(result.isBeforeRopewayClose, true);
});

test('simulateMorningSchedule flags late departures near winter ropeway closing', () => {
  const result = simulateMorningSchedule({
    departure: '13:30',
    arrival: '14:55',
  });

  assert.equal(result.isBeforeRopewayClose, false);
});

test('calculateBudget computes per-person and total costs accurately with Hakone Freepass', () => {
  const res = calculateBudget({
    people: 2,
    useFreepass: true,
    useTicketless: true,
    hotelPerPerson: 22000,
    foodAndSouvenirPerPerson: 8000,
    extraActivityPerPerson: 0,
  });

  // Freepass 6100 + Ticketless round-trip (1150 * 2 = 2300) = 8400 transport
  assert.equal(res.transportPerPerson, 8400);
  assert.equal(res.perPersonTotal, 38400);
  assert.equal(res.groupTotal, 76800);
  assert.ok(res.freepassSavingsPerPerson > 0);
});

test('calculateBudget computes regular fare without Hakone Freepass', () => {
  const res = calculateBudget({
    people: 2,
    useFreepass: false,
    useTicketless: false,
    hotelPerPerson: 20000,
    foodAndSouvenirPerPerson: 6000,
    extraActivityPerPerson: 2000,
  });

  // Regular fare (Odakyu RT + Tozan + Cable + Ropeway) + Romancecar window RT (1200 * 2 = 2400)
  assert.ok(res.transportPerPerson > 8400);
  assert.equal(res.groupTotal, res.perPersonTotal * 2);
});

test('filterTimelineItems filters by category and supports all', () => {
  const sample = [
    { id: '1', category: 'transport' },
    { id: '2', category: 'sightseeing' },
    { id: '3', category: 'hotel' },
  ];

  assert.equal(filterTimelineItems(sample, 'all').length, 3);
  assert.deepEqual(
    filterTimelineItems(sample, 'sightseeing').map((i) => i.id),
    ['2']
  );
});

test('checklist helpers toggle, add, remove, and compute progress safely', () => {
  const initial = [
    { id: 'a', label: 'チケット確認', category: '予約', checked: false },
    { id: 'b', label: '防寒着', category: '持ち物', checked: true },
  ];

  const toggled = toggleChecklistItem(initial, 'a');
  assert.equal(toggled[0].checked, true);
  assert.equal(initial[0].checked, false, 'must be immutable');

  const added = addChecklistItem(toggled, '  モバイルバッテリー  ', '持ち物');
  assert.equal(added.length, 3);
  assert.equal(added[2].label, 'モバイルバッテリー');
  assert.equal(added[2].checked, false);

  const ignoredEmpty = addChecklistItem(added, '   ', '持ち物');
  assert.equal(ignoredEmpty.length, 3);

  const progress = getChecklistProgress(added);
  assert.equal(progress.completed, 2);
  assert.equal(progress.total, 3);
  assert.equal(progress.percent, 67);

  const removed = removeChecklistItem(added, 'b');
  assert.equal(removed.length, 2);
});
