export const MATA_KULIAH = [
  { id: '1', kode: 'IF-401', nama: 'Pemrograman Mobile', sks: 3, dosen: 'Dr. Ahmad Fauzi' },
  { id: '2', kode: 'IF-312', nama: 'Basis Data Lanjut', sks: 3, dosen: 'Dr. Sari Dewi' },
  { id: '3', kode: 'IF-405', nama: 'Kecerdasan Buatan', sks: 3, dosen: 'Dr. Rizal Hakim' },
  { id: '4', kode: 'IF-308', nama: 'Jaringan Komputer', sks: 2, dosen: 'Dr. Putri Indah' },
  { id: '5', kode: 'IF-402', nama: 'Rekayasa Perangkat Lunak', sks: 3, dosen: 'Dr. Hendra Putra' },
];

export const PERTEMUAN = [
  { id: 'p1', matkul: 'Pemrograman Mobile', pertemuanKe: 1, topik: 'Pengenalan React Native', tanggal: '4 Sep 2025' },
  { id: 'p2', matkul: 'Basis Data Lanjut', pertemuanKe: 1, topik: 'Review SQL Dasar', tanggal: '5 Sep 2025' },
  { id: 'p3', matkul: 'Kecerdasan Buatan', pertemuanKe: 1, topik: 'Intro AI & Machine Learning', tanggal: '6 Sep 2025' },
  { id: 'p4', matkul: 'Pemrograman Mobile', pertemuanKe: 2, topik: 'Komponen & Props', tanggal: '11 Sep 2025' },
  { id: 'p5', matkul: 'Basis Data Lanjut', pertemuanKe: 2, topik: 'Indexing & Optimasi Query', tanggal: '12 Sep 2025' },
  { id: 'p6', matkul: 'Kecerdasan Buatan', pertemuanKe: 2, topik: 'Supervised Learning', tanggal: '13 Sep 2025' },
  { id: 'p7', matkul: 'Jaringan Komputer', pertemuanKe: 1, topik: 'OSI Layer', tanggal: '14 Sep 2025' },
  { id: 'p8', matkul: 'Rekayasa Perangkat Lunak', pertemuanKe: 1, topik: 'SDLC', tanggal: '15 Sep 2025' },
  { id: 'p9', matkul: 'Pemrograman Mobile', pertemuanKe: 3, topik: 'State & Lifecycle', tanggal: '18 Sep 2025' },
  { id: 'p10', matkul: 'Jaringan Komputer', pertemuanKe: 2, topik: 'TCP/IP', tanggal: '21 Sep 2025' },
];

export const JADWAL_HARIAN = [
  {
    title: 'Senin',
    data: [
      { id: 'j1', matkul: 'Pemrograman Mobile', ruangan: 'Ruang A201', jam: '08.00 - 10.30' },
      { id: 'j2', matkul: 'Kecerdasan Buatan', ruangan: 'Ruang B102', jam: '13.00 - 15.30' },
    ],
  },
  {
    title: 'Selasa',
    data: [
      { id: 'j3', matkul: 'Basis Data Lanjut', ruangan: 'Ruang C301', jam: '09.00 - 11.30' },
      { id: 'j4', matkul: 'Jaringan Komputer', ruangan: 'Lab Jaringan', jam: '13.00 - 14.40' },
    ],
  },
  {
    title: 'Rabu',
    data: [
      { id: 'j5', matkul: 'Rekayasa Perangkat Lunak', ruangan: 'Ruang A301', jam: '10.00 - 12.30' },
    ],
  },
];
