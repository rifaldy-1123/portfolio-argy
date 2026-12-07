import { Mic2, FileMusic, GraduationCap } from "lucide-react";

export const REPERTOIRES = [
  {
    id: "karya-1",
    title: "Bersama Berbagi Kebahagiaan - Reprise",
    subtitle: "D'Mus Enchantia",
    duration: "01:03",
    tag: "Spotify Track",
    spotifyTrackId: "5k7fLPIlb7GkxA40PX5DAU",
    spotifyUrl: "https://open.spotify.com/track/5k7fLPIlb7GkxA40PX5DAU",
    notes: "Interpretasi karya yang terhubung dengan Spotify.",
  },
];

export const SERVICES = [
  {
    icon: Mic2,
    title: "Pertunjukan & Resital",
    desc: "Penampilan musik klasik dan fusi etnik untuk konser intimate, acara budaya, gala dinner, maupun seremoni khusus.",
    badge: "Live Performance",
  },
  {
    icon: FileMusic,
    title: "Komposisi & Aransemen - Workshop",
    desc: "Pembuatan komposisi orisinal dan aransemen musik lintas genre dengan notasi rapi untuk ansambel atau solois.",
    badge: "Composition & Score",
  },
  {
    icon: GraduationCap,
    title: "Kelas & Les Musik Privat",
    desc: "Pendampingan musikal terstruktur oleh pendidik musik bergelar S.Pd. untuk pemula hingga persiapan tampil.",
    badge: "Music Education",
  },
];

export const HERO_HIGHLIGHTS = [
  { label: "Klasik & Etnik", sub: "Karakter Karya" },
  { label: "Panggung & Skor", sub: "Performa & Aransemen" },
  { label: "S.Pd. Musik", sub: "Pendekatan Edukatif" },
];

export const GALLERY_ITEMS = [
  {
    id: "galeri-1",
    src: "/gallery/Workshop-27-Nov.jpg",
    title: "Workshop Musicianship",
    category: "Workshop",
    caption: "Workshop Musicianship 27 November 2026 PSM UPI.",
  },
  {
    id: "galeri-2",
    src: "/gallery/Workshop-1.jpg",
    title: "Workshop",
    category: "Workshop",
    caption: "Workshop Musik",
  },
  {
    id: "galeri-3",
    src: "/gallery/Workshop-2.jpg",
    title: "Workshop",
    category: "Workshop",
    caption: "Workshop Musik",
  },
];

export const VIDEO_REEL_ITEMS = [
  {
    id: "vid-1",
    type: "mp4",
    src: "/videos/Workshop-1.mp4",
    poster: "/gallery/Workshop-27-Nov.jpg",
    tag: "Workshop",
    title: "Workshop Musicianship",
    subtitle: "Sesi Praktik & Musikalitas",
    description: "Cuplikan kegiatan workshop musik dan latihan bersama.",
  },
];

export const SOCIAL_LINKS = [
  {
    id: "instagram",
    label: "Instagram",
    href: "https://instagram.com/username_argy", // ganti dengan username asli
  },
  {
    id: "gmail",
    label: "Gmail",
    href: "mailto:email.argy@gmail.com", // ganti dengan alamat Gmail asli
  },
];
