# Scanner V23 - Vercel

Upload index.html, vercel.json, dan folder api ke root repository GitHub. Import repository di Vercel, Framework Preset Other, tanpa build command atau output directory khusus. Deploy. Buka URL deployment dan pilih Magnum Cambodia. Uji endpoint /api/market?market=magnum-cambodia. Tidak perlu API key.

Parser V22 dipertahankan; urutan sumber belum diverifikasi. Jangan scan sebelum memastikan urutan lama ke baru. Backend hanya menerima slug market terdaftar. Jika upstream menolak request server Vercel, endpoint akan mengembalikan pesan error. History localStorage dari file lokal tidak otomatis berpindah ke domain Vercel.
