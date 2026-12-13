# Client Kickoff & Asset Request Checklist — De Ajeng Sewing Craft

> **Purpose:** Close the remaining 25% of `T-01` (due `2026-12-14`) and unblock `T-03` (HUSNUL — Art Direction & Asset Checklist) and `T-05` (Member 5 — Google Sheets Schema & API).

---

## 1. Ready-to-Send WhatsApp Message (Copy-Paste untuk Ibu Ajeng)

```text
Halo Ibu Ajeng / Tim De Ajeng Sewing Craft 👋✨

Kami sudah menyelesaikan dokumen perencanaan (PRD & MVP Scope) untuk Web App Custom Bag & Mesin Kasir Interaktif De Ajeng Sewing Craft.

Konsep versi pertama (MVP) yang akan kita bangun:
1. Pelanggan memilih koleksi tas preset khas De Ajeng (Jumputan Prada, Songket, Blongket, Beludru, dll.).
2. Pelanggan bisa menambahkan add-on (charm payet bunga, tassel, handle mutiara/kulit) dan melihat pratinjau langsung Sulam Nama di tas.
3. Mesin kasir interaktif menghitung estimasi harga (Rp) secara otomatis, pelanggan bisa mengunduh kartu gambar "My Custom Bag", lalu klik pesan untuk langsung masuk ke WhatsApp De Ajeng (sekaligus tercatat otomatis di Google Sheets).

Agar tim desain & developer bisa langsung mulai pengerjaan minggu ini, mohon bantuannya untuk melengkapi 5 data awal berikut ya Bu:

1. *Daftar 3–5 Tas Preset Awal*: Nama tas, jenis kain, harga dasar (Rp), dan info apakah model tersebut bisa Sulam Nama.
2. *Daftar Add-on & Sulam Nama*: Jenis charm/tassel/strap + harga tambahannya (Rp), biaya Sulam Nama (Rp), dan pilihan warna benang (misal: Emas, Putih Gading, Maroon).
3. *Foto Produk & Logo*: Foto tampak depan yang jelas (tidak terpotong, latar polos/rapi) untuk tas & add-on terpilih + file logo De Ajeng Sewing Craft (PNG/vector jika ada).
4. *Nomor WhatsApp Resmi*: Nomor WA tujuan penerima pesanan dari website.
5. *Email Gmail Admin*: Untuk akses Google Sheets agar Ibu/admin bisa ubah harga, tandai stok "Habis", dan cek daftar pesanan masuk.

Jika berkenan, bisa dikirim bertahap mulai hari ini/besok ya Bu. Terima kasih banyak! 🙏
```

---

## 2. PM Tracking Checklist (Sign-Off `T-01`)

| # | Item | Owner | Status | Unblocks |
|---|---|---|---|---|
| 1 | Persetujuan MVP Scope (Preset Bags + Add-ons + Sulam Nama + PNG Card + Google Sheets → WA) | Ibu Ajeng / SABIL | [ ] | `T-03`, `T-05`, `T-07` |
| 2 | Daftar 3–5 Tas Preset awal + harga dasar (`Rp`) + status `bisa_sulam` | Ibu Ajeng | [ ] | `T-05`, `T-09`, `T-11` |
| 3 | Daftar Add-on (charm, tassel, strap) + harga (`+Rp`) + biaya & warna benang *Sulam Nama* | Ibu Ajeng | [ ] | `T-05`, `T-15`, `T-11` |
| 4 | Foto tampak depan tas preset & add-on + file logo resmi De Ajeng | Ibu Ajeng → HUSNUL | [ ] | `T-03`, `T-09`, `T-15` |
| 5 | Nomor WhatsApp bisnis (`628...`) & konfirmasi template pesan WA | Ibu Ajeng | [ ] | `T-05`, `T-17`, `T-19` |
| 6 | Email Gmail Ibu Ajeng / admin toko untuk akses Google Sheets CMS | Ibu Ajeng → Member 5 | [ ] | `T-05`, `T-23`, `T-35` |

---

## 3. Fillable Catalog Data Sheet (Untuk Diisi Bersama Klien)

### A. Katalog Tas Preset (`Katalog_Tas`)
| ID | Nama Tas | Jenis Kain | Harga Dasar (Rp) | Bisa Sulam Nama? | Status Awal | Foto Diterima? |
|---|---|---|---|---|---|---|
| `TAS-01` | *(Contoh: Totebag Jumputan Prada Maroon)* | *Jumputan Prada* | `Rp ...` | Ya / Tidak | Tersedia | [ ] |
| `TAS-02` | *(Contoh: Serenity Clutch Songket Gold)* | *Songket Palembang* | `Rp ...` | Ya / Tidak | Tersedia | [ ] |
| `TAS-03` | *(Contoh: Lotusbag Blongket)* | *Blongket* | `Rp ...` | Ya / Tidak | Tersedia | [ ] |
| `TAS-04` | *(Contoh: Knot Bag Beludru Sulam Angkinan)* | *Beludru Sutra* | `Rp ...` | Ya / Tidak | Tersedia | [ ] |
| `TAS-05` | *(Opsional)* | | `Rp ...` | Ya / Tidak | Tersedia | [ ] |

### B. Katalog Add-On (`Katalog_Addon`)
| ID | Kategori | Nama Add-On | Harga Tambahan (Rp) | Status Awal | Foto Diterima? |
|---|---|---|---|---|---|
| `ADD-01` | Charm & Tassel | *(Contoh: Charm Bunga Payet Sakura)* | `+Rp ...` | Tersedia | [ ] |
| `ADD-02` | Charm & Tassel | *(Contoh: Tassel Kulit / Benang)* | `+Rp ...` | Tersedia | [ ] |
| `ADD-03` | Handle / Strap | *(Contoh: Handle Mutiara)* | `+Rp ...` | Tersedia | [ ] |
| `ADD-04` | Handle / Strap | *(Contoh: Tali Selempang Kulit)* | `+Rp ...` | Tersedia | [ ] |

### C. Pengaturan Toko (`Pengaturan`)
- **Nomor WhatsApp Penerima Pesanan:** `628____________________`
- **Biaya Sulam Nama (Personal):** `+Rp ____________________`
- **Batas Maksimal Karakter Sulam Nama:** `15 karakter` *(konfirmasi ke klien)*
- **Pilihan Warna Benang:** `Emas (Gold)`, `Putih Gading (Ivory)`, `Maroon` *(konfirmasi ke klien)*
- **Email Gmail Admin Google Sheets:** `_______________________@gmail.com`

---

## 4. Panduan Foto Singkat (Untuk HUSNUL / Klien)

Agar proses cutout transparan (`1000x1000` PNG/WebP) oleh HUSNUL cepat dan rapi:
- Foto diambil **tegak lurus dari depan** (tidak miring/dari atas).
- Pencahayaan terang merata (tidak ada bayangan keras menutupi motif kain).
- Seluruh bagian tas (termasuk handle/tali) masuk penuh dalam frame, tidak terpotong.
- Latar belakang polos/kontras (misalnya alas putih yang biasa dipakai De Ajeng).
