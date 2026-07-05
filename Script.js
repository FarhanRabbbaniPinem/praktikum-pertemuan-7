// Mengambil nilai dari input
function ambilData() {

    let angka1 = parseFloat(document.getElementById("angka1").value);
    let angka2 = parseFloat(document.getElementById("angka2").value);

    if (isNaN(angka1) || isNaN(angka2)) {
        alert("Silakan masukkan kedua angka!");
        return null;
    }

    return {
        angka1: angka1,
        angka2: angka2
    };
}

// Penjumlahan
function tambah() {

    let data = ambilData();
    if (data == null) return;

    let hasil = data.angka1 + data.angka2;

    document.getElementById("hasil").innerHTML =
        "Hasil : " + hasil;
}

// Pengurangan
function kurang() {

    let data = ambilData();
    if (data == null) return;

    let hasil = data.angka1 - data.angka2;

    document.getElementById("hasil").innerHTML =
        "Hasil : " + hasil;
}

// Perkalian
function kali() {

    let data = ambilData();
    if (data == null) return;

    let hasil = data.angka1 * data.angka2;

    document.getElementById("hasil").innerHTML =
        "Hasil : " + hasil;
}

// Pembagian
function bagi() {

    let data = ambilData();
    if (data == null) return;

    if (data.angka2 == 0) {
        alert("Tidak dapat membagi dengan nol!");
        return;
    }

    let hasil = data.angka1 / data.angka2;

    document.getElementById("hasil").innerHTML =
        "Hasil : " + hasil;
}

// Modulus
function modulus() {

    let data = ambilData();
    if (data == null) return;

    let hasil = data.angka1 % data.angka2;

    document.getElementById("hasil").innerHTML =
        "Hasil : " + hasil;
}