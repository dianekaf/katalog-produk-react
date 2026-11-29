function FilterBar({
  kataKunci,
  onUbahKataKunci,
  filterStatus,
  onUbahFilterStatus,
  jumlahHasil
}) {
  return (
    <section className="filter-bar">
      <input
        type="text"
        className="input-cari"
        placeholder="Cari nama produk..."
        value={kataKunci}
        onChange={(e) => onUbahKataKunci(e.target.value)}
      />

      <select
        className="select-status"
        value={filterStatus}
        onChange={(e) => onUbahFilterStatus(e.target.value)}
        aria-label="Filter Status Stok"
      >
        <option value="Semua">Semua Status</option>
        <option value="Tersedia">Tersedia</option>
        <option value="Habis">Stok Habis</option>
      </select>

      <span className="info-hasil">Menampilkan {jumlahHasil} produk</span>
    </section>
  );
}

export default FilterBar;