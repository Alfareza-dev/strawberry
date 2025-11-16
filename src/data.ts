import { User, Customer, Bill, BillDetail } from "./types";

export const INITIAL_USERS: User[] = [
  { username: "mustakim", password: "password123", id_pelanggan: "PL10012" },
  { username: "lestari", password: "password123", id_pelanggan: "PL10013" },
  { username: "susiani", password: "password123", id_pelanggan: "PL10014" },
  { username: "dewi", password: "password123", id_pelanggan: "PL10015" },
  { username: "samsul", password: "password123", id_pelanggan: "PL10016" },
];

export const INITIAL_CUSTOMERS: Customer[] = [
  {
    id_pelanggan: "PL10012",
    nama_pelanggan: "Mustakim",
    alamat: "Jln. LA Sucipto no.43, Blimbing",
    nomor_kwh: "111 11101111",
  },
  {
    id_pelanggan: "PL10013",
    nama_pelanggan: "Lestari",
    alamat: "Jln. Simpang Teluk Grajakan blok 2",
    nomor_kwh: "111 11101112",
  },
  {
    id_pelanggan: "PL10014",
    nama_pelanggan: "Susiani",
    alamat: "Jln. Gg Taruna 3, Blimbing",
    nomor_kwh: "111 11101113",
  },
  {
    id_pelanggan: "PL10015",
    nama_pelanggan: "Dewi Indriati",
    alamat: "Perumahan Pondok Indah Malang",
    nomor_kwh: "111 11101114",
  },
  {
    id_pelanggan: "PL10016",
    nama_pelanggan: "Samsul Arifin",
    alamat: "Jln. Gilimanuk Gang 2, Malang",
    nomor_kwh: "111 11101115",
  },
];

export const INITIAL_BILLS: Bill[] = [
  {
    id_tagihan: "TGH4001",
    bulan: "Januari",
    tahun: "2025",
    jumlah_meter: 100,
    tarif_perkwh: 1500,
  },
  {
    id_tagihan: "TGH4002",
    bulan: "Januari",
    tahun: "2025",
    jumlah_meter: 80,
    tarif_perkwh: 1500,
  },
  {
    id_tagihan: "TGH4003",
    bulan: "Januari",
    tahun: "2025",
    jumlah_meter: 120,
    tarif_perkwh: 1500,
  },
  {
    id_tagihan: "TGH4004",
    bulan: "Januari",
    tahun: "2025",
    jumlah_meter: 240,
    tarif_perkwh: 1500,
  },
  {
    id_tagihan: "TGH4005",
    bulan: "Januari",
    tahun: "2025",
    jumlah_meter: 200,
    tarif_perkwh: 1500,
  },
];

export const INITIAL_BILL_DETAILS: BillDetail[] = [
  {
    id_detail: "BYR5111",
    id_pelanggan: "PL10012",
    id_tagihan: "TGH4001",
    tgl_pembayaran: "2025-01-09",
    biaya_admin: 2500,
    total_bayar: 152500,
  },
  {
    id_detail: "BYR5112",
    id_pelanggan: "PL10014",
    id_tagihan: "TGH4002",
    tgl_pembayaran: "2025-01-05",
    biaya_admin: 2500,
    total_bayar: 122500,
  },
  {
    id_detail: "BYR5113",
    id_pelanggan: "PL10013",
    id_tagihan: "TGH4005",
    tgl_pembayaran: "2025-01-02",
    biaya_admin: 2500,
    total_bayar: 302500,
  },
  {
    id_detail: "BYR5114",
    id_pelanggan: "PL10015",
    id_tagihan: "TGH4003",
    tgl_pembayaran: "2025-01-07",
    biaya_admin: 2500,
    total_bayar: 182500,
  },
  {
    id_detail: "BYR5115",
    id_pelanggan: "PL10016",
    id_tagihan: "TGH4004",
    tgl_pembayaran: "2025-01-10",
    biaya_admin: 2500,
    total_bayar: 362500,
  },
];
