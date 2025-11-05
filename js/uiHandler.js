// Modul manipulasi tampilan tabel/input
function ambilInputForm() {
    return {
      nama: document.getElementById("nama").value.trim(),
      nim: document.getElementById("nim").value.trim(),
      mata_kuliah: document.getElementById("matkul").value.trim(),
      nilai: document.getElementById("nilai").value.trim(),
    };
  }
  