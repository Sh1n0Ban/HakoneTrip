import { BUDGET_DEFAULTS } from '../data/trip-data.js';

const WINTER_ROPEWAY_LAST_BOARDING_MIN = 16 * 60 + 15; // 16:15 (Dec-Jan)
const RECOMMENDED_LATEST_OWAKUDANI_ARRIVAL_MIN = 14 * 60 + 30; // 14:30 for safe sightseeing

export function parseTimeToMinutes(timeStr) {
  if (typeof timeStr !== 'string' || !/^\d{2}:\d{2}$/.test(timeStr)) {
    throw new Error(`Invalid time format: ${timeStr}`);
  }
  const [hours, minutes] = timeStr.split(':').map(Number);
  if (hours < 0 || hours > 23 || minutes < 0 || minutes > 59) {
    throw new Error(`Invalid time value: ${timeStr}`);
  }
  return hours * 60 + minutes;
}

export function formatMinutesToTime(totalMinutes) {
  const normalized = ((totalMinutes % 1440) + 1440) % 1440;
  const hours = Math.floor(normalized / 60);
  const minutes = normalized % 60;
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
}

/**
 * Given a Shinjuku -> Hakone-Yumoto Romancecar option,
 * estimates meeting time, Tenseien baggage drop, and Owakudani arrival.
 */
export function simulateMorningSchedule({ departure, arrival }) {
  const depMin = parseTimeToMinutes(departure);
  const arrMin = parseTimeToMinutes(arrival);

  const shinjukuMeetingMin = depMin - 15;
  const tenseienDropoffMin = arrMin + 15; // ~12 min walk + 3 min buffer
  const departYumotoForOwakudaniMin = tenseienDropoffMin + 30; // drop bag + walk back
  const owakudaniArrivalMin = departYumotoForOwakudaniMin + 80; // Tozan 40 + Cable 10 + Ropeway 8 + transfers 22

  return {
    shinjukuMeeting: formatMinutesToTime(shinjukuMeetingMin),
    romancecarDeparture: departure,
    hakoneYumotoArrival: arrival,
    tenseienDropoff: formatMinutesToTime(tenseienDropoffMin),
    owakudaniArrival: formatMinutesToTime(owakudaniArrivalMin),
    isBeforeRopewayClose:
      owakudaniArrivalMin <= RECOMMENDED_LATEST_OWAKUDANI_ARRIVAL_MIN &&
      owakudaniArrivalMin < WINTER_ROPEWAY_LAST_BOARDING_MIN,
  };
}

export function calculateBudget({
  people = BUDGET_DEFAULTS.people,
  useFreepass = true,
  useTicketless = true,
  hotelPerPerson = BUDGET_DEFAULTS.hotelPerPerson,
  foodAndSouvenirPerPerson = BUDGET_DEFAULTS.foodAndSouvenirPerPerson,
  extraActivityPerPerson = BUDGET_DEFAULTS.extraActivityPerPerson,
}) {
  const safePeople = Math.max(1, Math.min(10, Number(people) || 1));
  const romancecarOneWay = useTicketless
    ? BUDGET_DEFAULTS.romancecarOneWayTicketless
    : BUDGET_DEFAULTS.romancecarOneWayWindow;
  const romancecarRoundTrip = romancecarOneWay * 2;

  const baseFarePerPerson = useFreepass
    ? BUDGET_DEFAULTS.freepassPerPerson
    : BUDGET_DEFAULTS.regularFareRoundTripPerPerson;

  const transportPerPerson = baseFarePerPerson + romancecarRoundTrip;
  const hotel = Math.max(0, Number(hotelPerPerson) || 0);
  const food = Math.max(0, Number(foodAndSouvenirPerPerson) || 0);
  const extra = Math.max(0, Number(extraActivityPerPerson) || 0);

  const perPersonTotal = transportPerPerson + hotel + food + extra;
  const groupTotal = perPersonTotal * safePeople;
  const freepassSavingsPerPerson =
    BUDGET_DEFAULTS.regularFareRoundTripPerPerson -
    BUDGET_DEFAULTS.freepassPerPerson;

  return {
    people: safePeople,
    transportPerPerson,
    hotelPerPerson: hotel,
    foodAndSouvenirPerPerson: food,
    extraActivityPerPerson: extra,
    perPersonTotal,
    groupTotal,
    freepassSavingsPerPerson,
  };
}

export function filterTimelineItems(items, category) {
  if (!Array.isArray(items)) {
    return [];
  }
  if (!category || category === 'all') {
    return [...items];
  }
  return items.filter((item) => item.category === category);
}

export function toggleChecklistItem(items, id) {
  return items.map((item) =>
    item.id === id ? { ...item, checked: !item.checked } : item
  );
}

export function addChecklistItem(items, rawLabel, category = '持ち物') {
  const label = String(rawLabel || '').trim();
  if (!label) {
    return [...items];
  }
  const newItem = {
    id: `chk-custom-${Date.now()}-${items.length}`,
    label,
    category,
    checked: false,
  };
  return [...items, newItem];
}

export function removeChecklistItem(items, id) {
  return items.filter((item) => item.id !== id);
}

export function getChecklistProgress(items) {
  const total = items.length;
  if (total === 0) {
    return { completed: 0, total: 0, percent: 0 };
  }
  const completed = items.filter((item) => item.checked).length;
  const percent = Math.round((completed / total) * 100);
  return { completed, total, percent };
}
