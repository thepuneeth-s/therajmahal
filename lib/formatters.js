import { format, formatDistance, differenceInDays, parseISO, isAfter, isBefore, addDays } from "date-fns";

export function formatBookingDate(date) {
  return format(new Date(date), "dd MMM yyyy");
}

export function formatBookingDateFull(date) {
  return format(new Date(date), "EEEE, dd MMMM yyyy");
}

export function formatTimeAgo(date) {
  return formatDistance(new Date(date), new Date(), { addSuffix: true });
}

export function getNights(checkIn, checkOut) {
  return differenceInDays(new Date(checkOut), new Date(checkIn));
}

export function isDateInRange(date, start, end) {
  const d = new Date(date);
  return isAfter(d, new Date(start)) && isBefore(d, new Date(end));
}

export function getNextDays(count) {
  const days = [];
  for (let i = 0; i < count; i++) {
    days.push(addDays(new Date(), i));
  }
  return days;
}

export function formatPrice(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatNumber(num) {
  return new Intl.NumberFormat("en-IN").format(num);
}

export function truncateText(text, maxLength = 100) {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + "...";
}
