function ProductCard({ produk, onUbahStatus, onPilihDetail, onHapus }) {
  return (
    <article className={produk.tersedia ? "kartu-produk" : "kartu-produk habis"}>
      <div className="kartu-atas">
        <span className="tag-kategori">{produk.kategori}</span>
        <span className={produk.tersedia ? "status-ada" : "status-habis"}>
          {produk.tersedia ? "Tersedia" : "Stok Habis"}
        </span>
      </div>

      <h3>{produk.nama}</h3>
      <p className="harga">Rp {produk.harga.toLocaleString("id-ID")}</p>

      <div className="kartu-aksi">
        <button
          type="button"
          className="btn-status"
          onClick={() => onUbahStatus(produk.id)}
        >
          Ubah Status
        </button>

        <button
          type="button"
          className="btn-detail"
          onClick={() => onPilihDetail(produk)}
        >
          Detail
        </button>

        <button
          type="button"
          className="btn-hapus"
          onClick={() => onHapus(produk.id)}
        >
          Hapus
        </button>
      </div>
    </article>
  );
}

export default ProductCard;