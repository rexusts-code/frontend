/**
 * ASET VISUAL DINAMIS (PENGGANTI IMAGES)
 * -------------------------------------
 * Semua aset gambar latar belakang sekarang dikelola melalui Dashboard Admin.
 * Silakan unggah gambar di Pengaturan > Landing Page.
 * 
 * Untuk penggunaan di frontend, gunakan hook `useSettings()`:
 * const { settings } = useSettings();
 * const bg = settings.services_bg || '/default-bg.jpg';
 */

export const IMAGES = {} as const;
