import { useState } from "react";

function ProductForm({ onTambahProduk }) {
  const [nama, setNama] = useState("");
  const [kategori, setKategori] = useState("Elektronik");
  const [harga, setHarga] = useState("");
  const [deskripsi, setDeskripsi] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!nama.trim() || !harga) return;

    const produkBaru = {
      id: Date.now(),
      nama: nama.trim(),
      kategori,
      harga: Number(harga),
      tersedia: true,
      deskripsi:
        deskripsi.trim() || "Belum ada deskripsi untuk produk ini."
    };

    onTambahProduk(produkBaru);

    setNama("");
    setKategori("Elektronik");
    setHarga("");
    setDeskripsi("");
  };

  return (
    <section className="panel-form">
      <h2>Tambah Produk Baru</h2>
      <form onSubmit={handleSubmit} className="form-produk">
        <div className="form-baris">
          <div className="form-grup">
            <label htmlFor="nama-produk">Nama Produk</label>
            <input
              id="nama-produk"
              type="text"
              placeholder="Contoh: Stand Laptop Aluminium"
              value={nama}
              onChange={(e) => setNama(e.target.value)}
              required
            />
          </div>

          <div className="form-grup">
            <label htmlFor="kategori-produk">Kategori</label>
            <select
              id="kategori-produk"
              value={kategori}
              onChange={(e) => setKategori(e.target.value)}
            >
              <option value="Elektronik">Elektronik</option>
              <option value="Aksesoris">Aksesoris</option>
              <option value="Perlengkapan">Perlengkapan</option>
            </select>
          </div>

          <div className="form-grup">
            <label htmlFor="harga-produk">Harga (Rp)</label>
            <input
              id="harga-produk"
              type="number"
              min="1000"
              step="500"
              placeholder="Contoh: 75000"
              value={harga}
              onChange={(e) => setHarga(e.target.value)}
              required
            />
          </div>
        </div>

        <div className="form-grup">
          <label htmlFor="deskripsi-produk">Deskripsi Singkat</label>
          <input
            id="deskripsi-produk"
            type="text"
            placeholder="Keterangan singkat spesifikasi atau kondisi produk..."
            value={deskripsi}
            onChange={(e) => setDeskripsi(e.target.value)}
          />
        </div>

        <button type="submit" className="btn-tambah">
          + Tambah ke Katalog
        </button>
      </form>
    </section>
  );
}

export default ProductForm;