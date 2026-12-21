export interface CertChip { label: string; a: number; tuwaiq?: boolean }

export interface Cert {
  title: string;
  titleEn: string;
  issuer: string;
  issuerEn: string;
  date: string;
  dateEn: string;
  thumb: string;
  image: string;
  imageEn?: string;
  url?: string;
  group?: string;
  groupEn?: string;
  chips: CertChip[];
  frame: string;
}

export const CERTS: Cert[] = [
  {"title": "جافاسكريبت المستوى 1", "titleEn": "JavaScript Level 1", "issuer": "TOFAS · SPRiX Inc. / جامعة هيروشيما", "issuerEn": "TOFAS · SPRiX Inc. / Hiroshima University", "date": "6 أبريل 2026", "dateEn": "April 6, 2026", "thumb": "/certs/tofas-js1-t.webp", "image": "/certs/tofas-js1.webp", "chips": [{"label": "TOFAS", "a": 212}, {"label": "SPRiX", "a": 328}, {"label": "Hiroshima", "a": 118}], "frame": "#FF4D5E", "url": "https://result.egy.programming-testing.com/certificate-check/0019d61be2ab7cd0541819e448b0e114f", "group": "مسار TOFAS في جافاسكريبت: المستوى 1 ثم 2 ثم 3", "groupEn": "TOFAS JavaScript progression: Level 1, 2, 3"},  {"title": "جافاسكريبت المستوى 2", "titleEn": "JavaScript Level 2", "issuer": "TOFAS · SPRiX Inc. / جامعة هيروشيما", "issuerEn": "TOFAS · SPRiX Inc. / Hiroshima University", "date": "29 يونيو 2026", "dateEn": "June 29, 2026", "thumb": "/certs/tofas-js2-t.webp", "image": "/certs/tofas-js2.webp", "chips": [{"label": "TOFAS", "a": 212}, {"label": "SPRiX", "a": 328}, {"label": "Hiroshima", "a": 118}], "frame": "#FF4D5E", "url": "https://result.egy.programming-testing.com/certificate-check/0019f14a7b6bcdc1f49093bdb2ce6164e", "group": "مسار TOFAS في جافاسكريبت: المستوى 1 ثم 2 ثم 3", "groupEn": "TOFAS JavaScript progression: Level 1, 2, 3"},  {"title": "جافاسكريبت المستوى 3", "titleEn": "JavaScript Level 3", "issuer": "TOFAS · SPRiX Inc. / جامعة هيروشيما", "issuerEn": "TOFAS · SPRiX Inc. / Hiroshima University", "date": "30 يوليو 2026", "dateEn": "July 30, 2026", "thumb": "/certs/tofas-js3-t.webp", "image": "/certs/tofas-js3.webp", "chips": [{"label": "TOFAS", "a": 212}, {"label": "SPRiX", "a": 328}, {"label": "Hiroshima", "a": 118}], "frame": "#FF4D5E", "url": "https://result.egy.programming-testing.com/certificate-check/0019fb31a1c47eeb62552d1a5d4f02cc4", "group": "مسار TOFAS في جافاسكريبت: المستوى 1 ثم 2 ثم 3", "groupEn": "TOFAS JavaScript progression: Level 1, 2, 3"},  {"title": "المهارات الضرورية في سوق العمل", "titleEn": "Essential skills for the job market", "issuer": "منصة فرصة التعليمية", "issuerEn": "For9a Learning Platform", "date": "5 ديسمبر 2026", "dateEn": "5 December 2026", "thumb": "/certs/for9a-ar-t.webp", "image": "/certs/for9a-ar.webp", "chips": [{"label": "For9a", "a": 90}], "frame": "#8B6BFF", "imageEn": "/certs/for9a-en.webp"},  {"title": "مقدمة في HTML", "titleEn": "Introduction to HTML", "issuer": "سطر، أكاديمية طويق", "issuerEn": "Satr, Tuwaiq Academy", "date": "19 يوليو 2026", "dateEn": "July 19, 2026", "thumb": "/certs/satr-html-t.webp", "image": "/certs/satr-html.webp", "chips": [{"label": "Satr", "a": 212}, {"label": "Tuwaiq", "a": 328, "tuwaiq": true}], "frame": "#2FD4E8"},  {"title": "مقدمة في CSS", "titleEn": "Introduction to CSS", "issuer": "سطر، أكاديمية طويق", "issuerEn": "Satr, Tuwaiq Academy", "date": "19 يوليو 2026", "dateEn": "July 19, 2026", "thumb": "/certs/satr-css-t.webp", "image": "/certs/satr-css.webp", "chips": [{"label": "Satr", "a": 212}, {"label": "Tuwaiq", "a": 328, "tuwaiq": true}], "frame": "#2FD4E8"},  {"title": "Soft Skills - Teaching skills", "titleEn": "Soft Skills - Teaching skills", "issuer": "منصة معارف", "issuerEn": "M3aarf Platform", "date": "21 يوليو 2026", "dateEn": "July 21, 2026", "thumb": "/certs/m3aarf-soft-t.webp", "image": "/certs/m3aarf-soft.webp", "chips": [{"label": "M3aarf", "a": 90}], "frame": "#F5B942"},];
