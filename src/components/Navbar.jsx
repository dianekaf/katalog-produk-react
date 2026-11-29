function Navbar({ nama, nim, totalProduk, kategoriAktif, onPilihKategori }) {
  const daftarMenu = ["Semua", "Elektronik", "Aksesoris", "Perlengkapan"];

  return (
    <header className="navbar">
      <div className="navbar-atas">
        <div>
          <h1>Katalog Produk Kampus</h1>
          <p className="identitas">
            {nama} &bull; NIM: <strong>{nim}</strong>
          </p>
        </div>
        <span className="badge-total">{totalProduk} Produk</span>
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