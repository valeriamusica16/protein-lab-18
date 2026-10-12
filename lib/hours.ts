import { SITE } from "@/lib/site";

export type DayKind = "weekday" | "saturday" | "holiday";

export type Schedule = {
  kind: DayKind;
  label: string;
  open: number;
  close: number;
};

export const OPENING_HOURS: readonly Schedule[] = [
  { kind: "weekday", label: "Lunes a viernes", open: 7 * 60, close: 20 * 60 },
  { kind: "saturday", label: "Sábados", open: 8 * 60, close: 18 * 60 },
  { kind: "holiday", label: "Domingos y festivos", open: 8 * 60, close: 14 * 60 },
];

const DAY_MS = 86_400_000;

export function formatClock(minutes: number) {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  const suffix = hours < 12 ? "a.\u00a0m." : "p.\u00a0m.";
  const hour12 = hours % 12 || 12;
  return `${hour12}:${mins.toString().padStart(2, "0")}\u00a0${suffix}`;
}

type LocalDate = {
  year: number;
  month: number;
  day: number;
  weekday: number;
  minutes: number;
};

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function localNow(date: Date = new Date()): LocalDate {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: SITE.timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const read = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value ?? "";
  return {
    year: Number(read("year")),
    month: Number(read("month")),
    day: Number(read("day")),
    weekday: WEEKDAYS.indexOf(read("weekday")),
    minutes: Number(read("hour")) * 60 + Number(read("minute")),
  };
}

function easterSunday(year: number) {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return Date.UTC(year, month - 1, day);
}

function toNextMonday(time: number) {
  const weekday = new Date(time).getUTCDay();
  return time + ((8 - weekday) % 7) * DAY_MS;
}

function dateKey(time: number) {
  return new Date(time).toISOString().slice(0, 10);
}

const holidayCache = new Map<number, Set<string>>();

function colombianHolidays(year: number) {
  const cached = holidayCache.get(year);
  if (cached) return cached;

  const fixed = [
    [1, 1],
    [5, 1],
    [7, 20],
    [8, 7],
    [12, 8],
    [12, 25],
  ].map(([month, day]) => Date.UTC(year, month - 1, day));

  const movedToMonday = [
    [1, 6],
    [3, 19],
    [6, 29],
    [8, 15],
    [10, 12],
    [11, 1],
    [11, 11],
  ].map(([month, day]) => toNextMonday(Date.UTC(year, month - 1, day)));

  const easter = easterSunday(year);
  const easterBased = [-3, -2, 43, 64, 71].map((offset) => easter + offset * DAY_MS);

  const holidays = new Set([...fixed, ...movedToMonday, ...easterBased].map(dateKey));
  holidayCache.set(year, holidays);
  return holidays;
}

export function isColombianHoliday(year: number, month: number, day: number) {
  return colombianHolidays(year).has(dateKey(Date.UTC(year, month - 1, day)));
}

function kindFor(year: number, month: number, day: number, weekday: number): DayKind {
  if (weekday === 0 || isColombianHoliday(year, month, day)) return "holiday";
  if (weekday === 6) return "saturday";
  return "weekday";
}

function scheduleFor(kind: DayKind) {
  return OPENING_HOURS.find((schedule) => schedule.kind === kind) ?? OPENING_HOURS[0];
}

export type OpeningStatus = {
  isOpen: boolean;
  todayKind: DayKind;
  isHoliday: boolean;
  message: string;
};

export function getOpeningStatus(date: Date = new Date()): OpeningStatus {
  const now = localNow(date);
  const todayKind = kindFor(now.year, now.month, now.day, now.weekday);
  const today = scheduleFor(todayKind);
  const isHoliday = now.weekday !== 0 && todayKind === "holiday";

  if (now.minutes >= today.open && now.minutes < today.close) {
    return {
      isOpen: true,
      todayKind,
      isHoliday,
      message: `Abierto ahora · cierra a las ${formatClock(today.close)}`,
    };
  }

  if (now.minutes < today.open) {
    return {
      isOpen: false,
      todayKind,
      isHoliday,
      message: `Cerrado · abre hoy a las ${formatClock(today.open)}`,
    };
  }

  const tomorrow = new Date(Date.UTC(now.year, now.month - 1, now.day) + DAY_MS);
  const tomorrowKind = kindFor(
    tomorrow.getUTCFullYear(),
    tomorrow.getUTCMonth() + 1,
    tomorrow.getUTCDate(),
    tomorrow.getUTCDay(),
  );

  return {
    isOpen: false,
    todayKind,
    isHoliday,
    message: `Cerrado · abre mañana a las ${formatClock(scheduleFor(tomorrowKind).open)}`,
  };
}

export function isSaturdayHappyHour(date: Date = new Date()) {
  return localNow(date).weekday === 6;
}

export function weekdayIndex(date: Date = new Date()) {
  const weekday = localNow(date).weekday;
  return weekday === 0 ? 7 : weekday;
}
