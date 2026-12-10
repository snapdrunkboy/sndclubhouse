/* =====================================================
   JADWAL UPCOMING EVENTS  -  cukup edit file ini saja
   =====================================================

   Yang boleh diubah: HANYA tulisan di dalam tanda kutip "..."

     hari  = hari atau tanggal      contoh: "Friday" atau "12 Desember"
     acara = nama event             contoh: "Open Hangout"
     jam   = jam mulai (WIB)        contoh: "20:00"
     foto  = gambar background      boleh dikosongkan: ""
             (kalau mau pakai foto sendiri: taruh file fotonya satu folder
              dengan index.html, lalu tulis namanya, contoh: "jumat.jpg")

   TAMBAH event : copy satu baris { ... }, lalu paste di bawahnya.
   HAPUS event  : hapus satu baris { ... }, dari kurung { sampai koma.

   Jangan hapus tanda  { }  " "  dan koma di ujung baris.
   Kalau web menampilkan "Schedule coming soon", berarti ada
   tanda kutip atau koma yang hilang.
===================================================== */

window.EVENTS = [

  { hari: "Friday",        acara: "Open Hangout",        jam: "20:00", foto: "" },
  { hari: "Saturday",      acara: "Fit Check Night",     jam: "21:00", foto: "" },
  { hari: "Sunday",        acara: "Chill Session",       jam: "19:00", foto: "" },
  { hari: "Last Saturday", acara: "Collective Takeover", jam: "22:00", foto: "" },

];
