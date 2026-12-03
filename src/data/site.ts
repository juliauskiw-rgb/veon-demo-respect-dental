// Facts only from veon/client.json (ids in comments). Nothing here is invented.

export interface Phone { display: string; tel: string; label: string; }

const mapUrl = (q: string): string =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

export const phones = {
  // company.contacts.phones[0] — дорослий напрям, основний; C-004 єдиний контакт-центр
  adults: { display: "+38 (050) 602 07 51", tel: "tel:+380506020751", label: "Дорослі" },
  // phones[4], phones[5] — дитяча стоматологія (C-010)
  kids: { display: "+38 (050) 737 77 38", tel: "tel:+380507377738", label: "Діти (Kids)" },
  kids2: { display: "+38 (096) 737 77 38", tel: "tel:+380967377738", label: "Діти (Kids), другий номер" },
  // phones[6] — звернення щодо якості послуг
  quality: { display: "+38 (050) 170 73 93", tel: "tel:+380501707393", label: "Звернення щодо якості послуг" },
} satisfies Record<string, Phone>;

// C-005
export const schedule = { weekdays: "Пн–Пт 8:30–20:30", saturday: "Сб 9:00–15:00", short: "Пн–Пт 8:30–20:30, Сб 9:00–15:00" };

// C-003, C-035, C-011 (посилання на Google Maps для обох адрес)
export const clinics = [
  {
    key: "pivdennyi",
    address: "Південний бульвар, 24а",
    fact: "Перша клініка мережі — працює 10 років.",
    map: mapUrl("Івано-Франківськ, Південний бульвар, 24а"),
  },
  {
    key: "heroiv",
    address: "вул. Героїв Миколаєва, 80",
    fact: "Нова клініка: чотири кабінети, операційний блок і повна адаптація для людей з обмеженими можливостями.",
    map: mapUrl("Івано-Франківськ, вулиця Героїв Миколаєва, 80"),
  },
] as const;

// socials (status: confirmed)
export const socials = [
  { name: "Facebook", url: "https://www.facebook.com/respectdentalclinic/" },
  { name: "Instagram", url: "https://www.instagram.com/respectdental/" },
  { name: "YouTube", url: "https://www.youtube.com/channel/UCspavY9YTOXiLb72WPxoOKA" },
] as const;

// company.products_services — Гігієна
export const hygienePrices = [
  { name: "Професійна гігієна I ступеня", price: "2928" },
  { name: "Професійна гігієна II ступеня", price: "3407" },
  { name: "Професійна гігієна III ступеня / стійка пігментація", price: "3674" },
  { name: "Гігієна кожні 6 місяців", price: "2449" },
  { name: "Фторування всіх зубів", price: "1118" },
] as const;

// company.products_services — Медикаментозний сон
export const sleepPrices = [
  { name: "Консультація анестезіолога", price: "532" },
  { name: "Супровід анестезіолога, 1 година", price: "1544" },
  { name: "Діти до 12 років, до 1 години лікування", price: "5005" },
  { name: "Кожна наступна година", price: "3727" },
] as const;

/** 2928 → «2 928» with a no-break space */
export const fmt = (n: string): string => n.replace(/\B(?=(\d{3})+(?!\d))/g, " ");

export const legal = {
  name: "ТОВ «РЕСПЕКТ ДЕНТАЛ ІФ»", // C-002
  edrpou: "40591239",
  license: "Ліцензія МОЗ на медичну практику — наказ від 09.08.2018 № 1464", // C-002
};
