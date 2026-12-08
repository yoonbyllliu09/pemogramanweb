// indikator bahwa file js brhasil dimuat
console.log("javaScript poliban digicraft studio siap diggunakan.");


/* A. LGIKA UNTUK HALAMAN PRODUK (produk.html) */

// 1. fungsi konfirmasi pemesanan paket layanan
function pesanPaket(namaPaket, harga) {
    let konfirmasi = confirm(
        "anda memilih pakeet: " + namaPaket + " (" + harga + ") \n" +
        "Apakah anda ingin melanjutkan ke halaman formulir kontak?"
    );

    if (konfirmasi) {
        //Redirect ke halaman kontak jika pengguna menyetujui
        window.location.href = "kontak.html";
    }
}

// 2. fungsi simulasi hitung eestimasi biaya
function hitungEstimasi() {
    let paketSelect = document.getElementById("pilihan-paket");
    let addonSelect = document.getElementById("layanan-tambahan");
    let hasiltext = document.getElementById("Hasil-estimasi");

    // validasi pemilihan paket dasar
    if (!paketSelect.value) {
        alert("peringatan: silahkan pilih salah satu paket layanan terlebih dahulu!");
        return;
    }

    let hargaDasar = parseInt(paketSelect.value) || 0;
    let biayaTambahan = parseInt(addonSelect.value) || 0;
    let total = hargaDasar + biayaTambahan;

    // tampilan hasil ke DOM dengan format rupiah 
    hasiltext.innerText = "Rp " + total.toLocaleString("id-ID");
    hasiltext.style.color = "#008080"; //AAKSEN WARNA TEAL POLIBAN
}


/* B. LOGIKA UNTUK HALAAN KONTAK (kontak.html)  DYNAMIC FORM INPUT */

// hitungan indeks untuk penomoran field dinamis
let jumlahLink = 1;

// fungsi menambah inputan link referensi baru
function tambahInputLink() {
    jumlahLink++;

    // 1. Ambil elemen wadah penampung
    let container = document.getElementById("wadah-referensi");

    // 2. buat elemen baris wrapper baru (<div>)
    let divBaru = document.createElement("div");
    divBaru.className = "dynamic-input-row";
    divBaru.id = "referensi-row" + jumlahLink;

    // 3. masukkan template HTML untuk inputan baru beserta tombol hapus
    divBaru.innerHTML = `
       <input type="url" name="referensi_link[]" placeholder="https://contooh-website-acuan-${jumlahLink}.com" class="input-dynamic">
       <button type="button" class="btn-hapus" onclick="hapusInputLink('${divBaru.id}')">hapus</button>
    `;

    // 4. sisipkan elemen baru ke dalam container DOM
    container.appendChild (divBaru);

    console.log ("input link referensi ke-" + jumlahLink + " berhasil ditambahkan. ");

}

// fungsi menghapus baris inputan tertentu
function hapusInputLink (rowID) {
    let barisTarget = document.getElementById (rowID);
    if (barisTarget) {
        barisTarget.remove () ;
        console.log ("elemen" + rowID + "berhasil dihapus. ");
    }
}