function Navbar({
  nama,
  nim,
  totalProduk,
  jumlahTersedia,
  kategoriAktif,
  onPilihKategori,
  tampilForm,
  onToggleForm
}) {
  const daftarMenu = ["Semua", "Outfit", "Tas & Sepatu", "Aksesoris", "Perlengkapan"];

  return (
    <header className="navbar">
      <div className="navbar-atas">
        <div>
          <span className="brand-pill">PAW &bull; Pertemuan 7</span>
          <h1>Katalog Produk &amp; Outfit Kampus</h1>
          <p className="identitas">
            {nama} &bull; NIM: <strong>{nim}</strong>
          </p>
        </div>

        <div className="navbar-kanan">
          <div className="statistik-ringkas">
            <span className="badge-total">{totalProduk} Produk</span>
            <span className="badge-ready">{jumlahTersedia} Ready</span>
          </div>

          <button
            type="button"
            className={tampilForm ? "btn-toggle-form batal" : "btn-toggle-form"}
            onClick={onToggleForm}
          >
            {tampilForm ? "Tutup Form" : "+ Tambah Produk"}
          </button>
        </div>
      </div>

      <nav className="nav-menu" aria-label="Navigasi Kategori">
        {daftarMenu.map((kategori) => (
          <button
            key={kategori}
            type="button"
            className={kategoriAktif === kategori ? "nav-btn aktif" : "nav-btn"}
            onClick={() => onPilihKategori(kategori)}
          >
            {kategori}
          </button>
        ))}
      </nav>
    </header>
  );
}

export default Navbar;