# Muse Skills Pack — Suwito

Kumpulan custom skill Muse milik Suwito, digabungkan dalam satu repo supaya mudah dipasang di device Muse lain. Skill bawaan Muse tidak termasuk (device Muse lain sudah memilikinya).

## Cara install di Muse lain

Cara termudah — bilang ke Muse di device itu:

> Install semua skill dari repo https://github.com/Suwito09/muse-skills-pack ke folder custom-skills saya.

Atau manual lewat terminal Muse:

```bash
git clone https://github.com/Suwito09/muse-skills-pack.git
cd muse-skills-pack
bash install.sh
```

`install.sh` menyalin semua folder di `skills/` ke `~/workspace/custom-skills/` (skill yang sudah ada ditimpa versi repo ini). Setelah itu skill langsung terbaca Muse.

## Setup tim (hasil 13 langkah)

Folder `setup/` berisi hasil menjalankan 13 langkah muse-self-guide mode berat versi bersih: aturan tim lengkap, templat identitas/persona, dan templat ledger. Muse device lain yang mau langsung jadi seperti setup aslinya tanpa proses ulang, ikuti `setup/README.md`.

## Isi

| Skill | Kegunaan |
|---|---|
| antislop + antislop-code/copywriting/human/layoutmobile/ui/core | Aturan anti-slop untuk kode, copywriting, dan UI (mode ask-first) |
| documents_dummy_examples | Contoh dummy yang benar-benar dummy untuk dokumen |
| documents_manuscript_fidelity | Kesetiaan format naskah saat mengedit dokumen |
| documents_notebook_cleanup | Membersihkan notebook tanpa mengubah kode |
| documents_pipeline_consistency | Konsistensi alur diagram–naskah–kode |
| laravel_app_delivery | Standar pengiriman aplikasi Laravel (audit peran/CRUD, verifikasi push) |
| local-turnstile-route | Rute lokal untuk halaman Turnstile |
| muse-self-guide | Panduan menata Muse jadi tim (13 langkah) |
| relay_model_identity_probe | Probe identitas model di relay API |
| ui_lirik | Video UI lirik 1:1 |

Catatan: gambar topologi di `muse-self-guide/assets/` tidak ikut ter-push lewat API teks; ambil dari repo aslinya (github.com/erick-hj010/muse-self-guide) bila perlu. Skill pihak ketiga tetap milik penulis aslinya dan tunduk pada lisensi di folder masing-masing.
