import { useState } from "react";

const petaIkonKategori = {
  Outfit: { ikon: "👕", warnaLatar: "#fef3c7" },
  "Tas & Sepatu": { ikon: "👜", warnaLatar: "#e0e7ff" },
  Aksesoris: { ikon: "⌚", warnaLatar: "#fce7f3" },
  Perlengkapan: { ikon: "🎒", warnaLatar: "#e0f2fe" }
};

function ProductForm({ tampilForm, onTambahProduk, onTutupForm }) {
  const [nama, setNama] = useState("");
  const [kategori, setKategori] = useState("Outfit");
  const [harga, setHarga] = useState("");
  const [gambar, setGambar] = useState("");
  const [deskripsi, setDeskripsi] = useState("");

  if (!tampilForm) {
    return null;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!nama.trim() || !harga) return;

    const visual = petaIkonKategori[kategori] || {
      ikon: "🛍️",
      warnaLatar: "#f1f5f9"
    };

    const produkBaru = {
      id: Date.now(),
      nama: nama.trim(),
      kategori,
      harga: Number(harga),
      tersedia: true,
      ikon: visual.ikon,
      warnaLatar: visual.warnaLatar,
      gambar: gambar.trim(),
      deskripsi:
        deskripsi.trim() || "Belum ada keterangan detail untuk produk ini."
    };

    onTambahProduk(produkBaru);

    setNama("");
    setKategori("Outfit");
    setHarga("");
    setGambar("");
    setDeskripsi("");
    onTutupForm();
  };

  return (
    <section className="panel-form">
      <div className="panel-form-header">
        <h2>Tambah Produk ke Katalog</h2>
        <button type="button" className="btn-tutup-polos" onClick={onTutupForm}>
          &times;
        </button>
      </div>

      <form onSubmit={handleSubmit} className="form-produk">
        <div className="form-baris">
          <div className="form-grup">
            <label htmlFor="nama-produk">Nama Produk</label>
            <input
              id="nama-produk"
              type="text"
              placeholder="Contoh: Pashmina Kaos Rayon"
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
              <option value="Outfit">Outfit</option>
              <option value="Tas & Sepatu">Tas &amp; Sepatu</option>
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
              placeholder="Contoh: 65000"
              value={harga}
              onChange={(e) => setHarga(e.target.value)}
              required
            />
          </div>
        </div>

        <div className="form-baris-dua">
          <div className="form-grup">
            <label htmlFor="deskripsi-produk">Deskripsi Singkat</label>
            <input
              id="deskripsi-produk"
              type="text"
              placeholder="Bahan, ukuran, atau detail singkat..."
              value={deskripsi}
              onChange={(e) => setDeskripsi(e.target.value)}
            />
          </div>

          <div className="form-grup">
            <label htmlFor="gambar-produk">URL Foto Produk (Opsional)</label>
            <input
              id="gambar-produk"
              type="url"
              placeholder="https://... (kosongkan untuk ikon otomatis)"
              value={gambar}
              onChange={(e) => setGambar(e.target.value)}
            />
          </div>
        </div>

        <div className="form-tombol-grup">
          <button type="submit" className="btn-tambah">
            Simpan Produk
          </button>
          <button type="button" className="btn-batal" onClick={onTutupForm}>
            Batal
          </button>
        </div>
      </form>
    </section>
  );
}

export default ProductForm;