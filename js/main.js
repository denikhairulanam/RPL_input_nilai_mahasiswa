document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("formNilai");
  
    if (form) {
      form.addEventListener("submit", async (e) => {
        e.preventDefault();
  
        //  Jalankan validasi langsung
        const hasilValidasi = validasiInput();
  
        // Kalau tidak valid → tampilkan pesan dan hentikan proses
        if (!hasilValidasi.ok) {
          alert(hasilValidasi.message);
          return;
        }
  
        // ✅ Jika valid → simpan data ke Firestore
        try {
          await simpanData(
            hasilValidasi.data.nama,
            hasilValidasi.data.nim,
            hasilValidasi.data.mata_kuliah,
            hasilValidasi.data.nilai
          );
  
          alert("✅ Data berhasil disimpan!");
          form.reset(); // kosongkan form setelah sukses
        } catch (error) {
          alert("❌ Gagal menyimpan data: " + error.message);
        }
      });
    }
  
    // Muat data di halaman data.html
    loadData();
  });
  