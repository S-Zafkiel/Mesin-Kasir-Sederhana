const form = document.getElementById('form-barang');
const namaInput = document.getElementById('input-nama');
const hargaInput = document.getElementById('input-harga');
const jumlahInput = document.getElementById('input-qty');
const tambahBarang = document.querySelector('.btn-tambah');
const daftarBarang = document.getElementById('daftar-barang');
const wadah = document.querySelector('.kasir-container');
const kosong = document.querySelector('.kosong');
const totalBarang = document.getElementById('total-semua-barang');
const jumlahDibayar = document.getElementById('jumlah-dibayar');
const hargaTotal = document.getElementById('total-harga');
let jumlahCentang = 0;
let totalHarga = 0;



// ======== Cek localStorage ======

function UpdateStorage() {
    const dataBarang = JSON.parse(localStorage.getItem("data")) || [];
    if (dataBarang) {
        dataBarang.forEach((isi) => {
            const tampilkan = document.createElement('li');
            tampilkan.classList.add('item-barang');
            tampilkan.dataset.harga = isi.datanya;

            
            tampilkan.innerHTML = `
            <div class="item-kiri">
                <input type="checkbox" class="item-checkbox">
                <div class="info-barang">
                    <span class="nama-barang"></span>
                    <span class="jumlah-barang"></span>
                </div>
                </div>
                <div class="item-kanan">
                <span class="harga-barang"></span>
                <button type="button" class="btn-hapus" title="Hapus barang">&times;</button>
            </div>
            `;

            const strukNama = tampilkan.querySelector('.nama-barang');
            const strukJumlah = tampilkan.querySelector('.jumlah-barang');
            const strukHarga = tampilkan.querySelector('.harga-barang');
            const cek = tampilkan.querySelector('.item-checkbox');

            if (isi.progresnya) {
                cek.checked = true;
                const coret = tampilkan.querySelector('.info-barang');
                coret.classList.add('dicentang')
                // totalHarga = 0;
                totalHarga += Number(isi.datanya);
            } 
            else {
                cek.checked = false;
                const coret = tampilkan.querySelector('.info-barang');
                coret.classList.remove('dicentang')
                // totalHarga -= Number(isi.datanya);
            }
            strukNama.textContent = isi.namanya;
            strukJumlah.textContent = `Qty: ${isi.jumlahnya} x Rp ${isi.harganya}`; 
            strukHarga.textContent = `Rp ${isi.datanya.toLocaleString('id-ID')}`;
            // totalHarga += isi.datanya;
            // console.log(totalHarga)
            daftarBarang.appendChild(tampilkan);
            UpdateTampilan();
        })
    }
}


// ====== Update Tampilan =====


function UpdateTampilan() {
    const jumlahItem = daftarBarang.querySelectorAll('.item-barang')

    const centang = daftarBarang.querySelectorAll('.dicentang')


    if (jumlahItem.length === 0) {
        kosong.style.display = 'block'; 
        totalBarang.textContent = `${jumlahItem.length} item`;
        jumlahDibayar.textContent = `${centang.length} item`
        hargaTotal.textContent = `Rp ${totalHarga.toLocaleString('id-ID')}`
    }
    else {
        kosong.style.display = 'none';
        totalBarang.textContent = `${jumlahItem.length} item`;
        jumlahDibayar.textContent = `${centang.length} item`
        hargaTotal.textContent = `Rp ${totalHarga.toLocaleString('id-ID')}`
    }

    
}


// ======== tambah Barang ==========

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const namaBarang = namaInput.value;
    const hargaBarang = hargaInput.value;
    const jumlahBarang = jumlahInput.value;

    if (namaBarang.trim() === "") {
        window.alert("Isi Nama Barang dengan Benar");
        return;
    }

    if (hargaBarang.trim() === "") {
        window.alert("Harga Barang Tidak Valid")
        return
    }


    const itemBaru = document.createElement('li');
    itemBaru.classList.add('item-barang');
    const dataNama = itemBaru.dataset.nama = namaBarang;
    const dataHarga = itemBaru.dataset.harga = hargaBarang * jumlahBarang;

    itemBaru.innerHTML = `
        <div class="item-kiri">
            <input type="checkbox" class="item-checkbox">
            <div class="info-barang">
                <span class="nama-barang"></span>
                <span class="jumlah-barang"></span>
            </div>
            </div>
            <div class="item-kanan">
            <span class="harga-barang"></span>
            <button type="button" class="btn-hapus" title="Hapus barang">&times;</button>
        </div>
    `;

    const strukNama = itemBaru.querySelector('.nama-barang');
    const strukJumlah = itemBaru.querySelector('.jumlah-barang');
    const strukHarga = itemBaru.querySelector('.harga-barang');

    strukNama.textContent = namaBarang;
    strukJumlah.textContent = `Qty: ${jumlahBarang} x Rp ${hargaBarang}`; 
    strukHarga.textContent = `Rp ${dataHarga.toLocaleString('id-ID')}`;

    daftarBarang.appendChild(itemBaru);

    const dataBarang = JSON.parse(localStorage.getItem("data")) || [];
    dataBarang.push({
        namanya: namaBarang,
        harganya: hargaBarang,
        jumlahnya: jumlahBarang,
        datanya: dataHarga,
        progresnya: false
    })
    localStorage.setItem("data", JSON.stringify(dataBarang))


    UpdateTampilan()
    form.reset();
})


// ======= Ketika DI Check =========

daftarBarang.addEventListener('change', (e) => {
    if (e.target.classList.contains('item-checkbox')) {
        const item = e.target.closest('.item-barang');
        const itemCoret = item.querySelector('.info-barang');
        const targetCentang = itemCoret.classList.toggle('dicentang');
        
        const dataBarang = JSON.parse(localStorage.getItem("data")) || [];
        const daftar = Array.from(daftarBarang.querySelectorAll('.item-barang'));
        const index = daftar.indexOf(item);

        if (targetCentang) {
            const harga = item;
            totalHarga += Number(harga.dataset.harga);
            dataBarang[index].progresnya = e.target.checked;
            localStorage.setItem("data", JSON.stringify(dataBarang))
        }
        else {
            const harga = item;
            totalHarga -= Number(harga.dataset.harga);
            // const dataBarang = JSON.parse(localStorage.getItem("data")) || [];
            dataBarang[index].progresnya = e.target.checked;
            localStorage.setItem("data", JSON.stringify(dataBarang))
        }
    }
    UpdateTampilan()
})


// ======= Hapus Barang ======


daftarBarang.addEventListener('click', (e) => {
    if (e.target.classList.contains('btn-hapus')) {
        const item = e.target.closest('.item-barang');

        const syarat = item.querySelector('.item-checkbox');
        const cek = syarat.checked;
        if(cek) {
            totalHarga -= Number(item.dataset.harga);
        }
        
        const hapus = Array.from(daftarBarang.querySelectorAll('.item-barang'));
        const index = hapus.indexOf(item);

        const dataBarang = JSON.parse(localStorage.getItem("data")) || [];
        dataBarang.splice(index, 1)
        localStorage.setItem("data",JSON.stringify(dataBarang))


        item.remove()
    }
    UpdateTampilan()
})

UpdateTampilan()
UpdateStorage()