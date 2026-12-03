
/* KAALAANDARII ITOOPHIYAA */

// Maqaa ji'oota Itoophiyaa
const ETHIOPIAN_MONTHS = [
    "Fulbaana",
    "Onkololeessa",
    "Sadaasa",
    "Muddee",
    "Amajjii",
    "Guraandhala",
    "Bitooteessa",
    "Ebla",
    "Caamsaa",
    "Waxabajjii",
    "Adooleessa",
    "Hagayya",
    "Pagume"
];

// Bara Itoophiyaa darbanii
function isEthiopianLeapYear(year) {
    return year % 4 === 3;
}

// Guyyaa bara Itoophiyaa keessatti mirkaneessuu
function validateEthiopianDate(year, month, day) {

    if (!Number.isInteger(year) || year < 1) return false;

    if (!Number.isInteger(month) || month < 1 || month > 13) {
        return false;
    }

    const maxDay = month === 13
        ? (isEthiopianLeapYear(year) ? 6 : 5)
        : 30;

    return Number.isInteger(day) && day >= 1 && day <= maxDay;
}

// JDN jalqaba bara Itoophiyaa
function ethiopianYearStart(year) {
    return 1724221 +
        365 * (year - 1) +
        Math.floor(year / 4);
}

// Itoophiyaa gara Gregorian jijjiiruu
function ethiopianToGregorian(year, month, day) {

    if (!validateEthiopianDate(year, month, day)) {
        throw new Error("Guyyaan Itoophiyaa sirrii miti.");
    }

    const jdn = ethiopianYearStart(year) +
        30 * (month - 1) +
        day - 1;

    const unixDays = jdn - 2440588;

    const date = new Date(unixDays * 86400000);

    return date.toISOString().slice(0, 10);
}

// Gregorian gara Itoophiyaa jijjiiruu
function gregorianToEthiopian(dateString) {

    if (!/^\d{4}-\d{2}-\d{2}$/.test(dateString)) {
        throw new Error("Guyyaa sirrii galchi.");
    }

    const date = new Date(dateString + "T00:00:00Z");

    if (isNaN(date.getTime()) ||
        date.toISOString().slice(0, 10) !== dateString) {
        throw new Error("Guyyaan Gregorian sirrii miti.");
    }

    const jdn = Math.floor(date.getTime() / 86400000) + 2440588;

    let year = date.getUTCFullYear() - 7;

    while (jdn < ethiopianYearStart(year)) {
        year--;
    }

    while (jdn >= ethiopianYearStart(year + 1)) {
        year++;
    }

    const dayOfYear = jdn - ethiopianYearStart(year);

    const month = Math.floor(dayOfYear / 30) + 1;
    const day = (dayOfYear % 30) + 1;

    return {
        year: year,
        month: month,
        day: day,
        monthName: ETHIOPIAN_MONTHS[month - 1]
    };
}

// Guyyaa Itoophiyaa bifa dubbifamuun agarsiisuu
function formatEthiopianDate(dateString) {

    const result = gregorianToEthiopian(dateString);

    return result.day + " " +
        result.monthName + " " +
        result.year;
}

console.log("Kaalaandariin Itoophiyaa qophaa'eera!");
