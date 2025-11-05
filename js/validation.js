// ===============================
// validation.js
// Validasi & Logika CRUD Firestore
// ===============================

// 🔹 1. Validasi Input
window.validasiInput = function() {
  const nim = document.getElementById('nim').value.trim();
  const nama = document.getElementById('nama').value.trim();
  const mataKuliahVal = document.getElementById('matkul').value.trim();
  const nilaiStr = document.getElementById('nilai').value.trim();

  // Cek field wajib
  if (!nim || !nama || !mataKuliahVal || nilaiStr === '') {
    return { ok: false, message: '❌ Semua field harus diisi.' };
  }

  // Validasi NIM (hanya angka, panjang 6–15)
  const nimNumeric = /^[0-9]+$/.test(nim);
  if (!nimNumeric || nim.length < 6 || nim.length > 15) {
    return { ok: false, message: '❌ Format NIM tidak valid (harus angka 6–15 digit).' };
  }

  // Validasi nilai (0–100)
  const nilai = parseFloat(nilaiStr);
  if (isNaN(nilai) || nilai < 0 || nilai > 100) {
    return { ok: false, message: '❌ Nilai harus angka antara 0–100.' };
  }

  // Data siap dikirim
  const data = {
    nim: nim,
    nama: nama,
    mata_kuliah: mataKuliahVal,
    nilai: nilai,
    createdAt: firebase.firestore.FieldValue.serverTimestamp()
  };

  return { ok: true, message: 'Valid', data: data };
};

// 🔹 2. Simpan Data ke Firestore
window.simpanData = function(nama, nim, mata_kuliah, nilai) {
  const data = { nama, nim, mata_kuliah, nilai };
  return simpanKeDatabase(data)
    .then(() => {
      document.getElementById("formNilai").reset();
      loadData(); // Refresh tabel
    })
    .catch((error) => {
      console.error("❌ Gagal menyimpan data:", error);
      alert("❌ Gagal menyimpan data!");
    });
};

// 🔹 3. Ambil dan Tampilkan Data
window.loadData = function() {
  ambilDataRealtime((snapshot) => {
    const table = document.getElementById("dataTable");
    if (!table) return;

    table.innerHTML = "";
    if (snapshot.empty) {
      table.innerHTML = `<tr><td colspan="4" class="text-muted">Belum ada data</td></tr>`;
      return;
    }

    snapshot.forEach((doc) => {
      const data = doc.data();
      table.innerHTML += `
        <tr>
          <td>${data.nama}</td>
          <td>${data.nim}</td>
          <td>${data.mata_kuliah}</td>
          <td>${data.nilai}</td>
        </tr>
      `;
    });
  });
};
