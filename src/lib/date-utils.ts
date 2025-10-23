// Array untuk format 'MMM'
const MONTHS_SHORT = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "Mei",
  "Jun",
  "Jul",
  "Ags",
  "Sep",
  "Okt",
  "Nov",
  "Des",
];

/**
 * Pengganti date-fns format()
 * Hanya mendukung 'MMM dd' dan 'yyyy-MM-dd'
 */
export const manualFormat = (date: Date, formatString: string): string => {
  if (formatString === "MMM dd") {
    const month = MONTHS_SHORT[date.getMonth()];
    const day = date.getDate();
    return `${month} ${day}`;
  }

  if (formatString === "yyyy-MM-dd") {
    const year = date.getFullYear();
    // getMonth() 0-indexed, tambahkan 1. PadStart untuk '0' di depan.
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }

  // Fallback jika format tidak dikenali
  return date.toDateString();
};

/**
 * Pengganti date-fns subDays()
 */
export const manualSubDays = (date: Date, days: number): Date => {
  const newDate = new Date(date);
  newDate.setDate(newDate.getDate() - days);
  return newDate;
};

/**
 * Pengganti date-fns eachDayOfInterval()
 */
export const manualEachDayOfInterval = (interval: {
  start: Date;
  end: Date;
}): Date[] => {
  const days: Date[] = [];
  // Buat salinan tanggal mulai untuk iterasi
  const currentDate = new Date(interval.start);

  // Setel ke awal hari untuk perbandingan yang konsisten
  currentDate.setHours(0, 0, 0, 0);
  const endDate = new Date(interval.end);
  endDate.setHours(0, 0, 0, 0);

  while (currentDate <= endDate) {
    days.push(new Date(currentDate));
    // Maju satu hari
    currentDate.setDate(currentDate.getDate() + 1);
  }

  return days;
};

/**
 * Pengganti date-fns parseISO() untuk string 'yyyy-MM-dd'
 * Ini penting untuk menghindari masalah timezone UTC vs Lokal
 */
export const manualParseISO = (dateString: string): Date => {
  // Memecah string 'yyyy-MM-dd'
  const parts = dateString.split("-").map(Number);
  // Buat tanggal baru menggunakan komponen (Tahun, Bulan (0-index), Hari)
  // Ini akan membuat tanggal di zona waktu lokal, jam 00:00:00
  return new Date(parts[0], parts[1] - 1, parts[2]);
};
