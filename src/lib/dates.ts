const month = new Intl.DateTimeFormat("en", { month: "short", year: "numeric", timeZone: "UTC" });

/** "2025-11" becomes "Nov 2025". */
export const formatMonth = (isoMonth: string) => month.format(new Date(`${isoMonth}-01`));
