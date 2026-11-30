function ProductCard({ produk, onUbahStatus, onPilihDetail, onHapus }) {
  return (
    <article className={produk.tersedia ? "kartu-produk" : "kartu-produk habis"}>
      <div
        className="kartu-visual"
        style={{ backgroundColor: produk.warnaLatar || "#f1f5f9" }}
      >
        {produk.gambar ? (
          <img
            src={produk.gambar}
            alt={produk.nama}
            className="kartu-gambar"
          />
        ) : (
          <span className="kartu-ikon" role="img" aria-label={produk.kategori}>
            {produk.ikon || "🛍️"}
          </span>
        )}

        <span className={produk.tersedia ? "status-ada" : "status-habis"}>
          {produk.tersedia ? "Tersedia" : "Stok Habis"}
        </span>
      </div>

      <div className="kartu-isi">
        <span className="tag-kategori">{produk.kategori}</span>
        <h3>{produk.nama}</h3>
        <p className="kartu-cuplikan">{produk.deskripsi}</p>
        <p className="harga">Rp {produk.harga.toLocaleString("id-ID")}</p>

        <div className="kartu-aksi">
          <button
            type="button"
            className="btn-detail"
            onClick={() => onPilihDetail(produk)}
          >
            Detail
          </button>

          <button
            type="button"
            className="btn-status"
            onClick={() => onUbahStatus(produk.id)}
          >
            {produk.tersedia ? "Set Habis" : "Set Ready"}
          </button>

          <button
            type="button"
            className="btn-hapus"
            onClick={() => onHapus(produk.id)}
          >
            Hapus
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;