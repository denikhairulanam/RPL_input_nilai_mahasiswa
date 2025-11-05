// Modul CRUD ke Firestore
function simpanKeDatabase(data) {
    return db.collection("mahasiswa").add(data);
  }
  
  function ambilDataRealtime(callback) {
    db.collection("mahasiswa").onSnapshot(callback);
  }
  