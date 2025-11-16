
export type View = "login" | "signup" | "home" | "admin-home";
export type SubView = "dashboard" | "profile" | "billing_detail";
export type AdminSubView = "customers" | "bills" | "billing_detail";

export interface Customer {
  id_pelanggan: string;
  nama_pelanggan: string;
  alamat: string;
  nomor_kwh: string;
}

export interface Bill {
  id_tagihan: string;
  bulan: string;
  tahun: string;
  jumlah_meter: number;
  tarif_perkwh: number;
}

export interface BillDetail {
  id_detail: string;
  id_pelanggan: string;
  id_tagihan: string;
  tgl_pembayaran: string;
  biaya_admin: number;
  total_bayar: number;
}

export interface User {
  username: string;
  password: string;
  id_pelanggan: string;
}
