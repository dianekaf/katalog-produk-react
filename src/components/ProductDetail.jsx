import { useState } from "react";

function ProductDetail({ produk, onTutupDetail }) {
  const [gagalMuat, setGagalMuat] = useState(false);

  if (!produk) {
    return null;
  }

  return (
    <section className="panel-detail" aria-live="polite">
      <div className="detail-konten">
        <div
          className="detail-ikon-box"
          style={{ backgroundColor: produk.warnaLatar || "#e0e7ff" }}
        >
          {produk.gambar && !gagalMuat ? (
            <img
              src={produk.gambar}
              alt={produk.nama}
              onError={() => setGagalMuat(true)}
            />
          ) : (
            <span>{produk.ikon || "🛍️"}</span>
          )}
        </div>

        <div className="detail-teks">
          <div className="detail-header">
            <div>
              <span className="tag-kategori">{produk.kategori}</span>
              <h2>{produk.nama}</h2>
            </div>
            <button
              type="button"
              className="btn-tutup"
              onClick={onTutupDetail}
            >
              Tutup &times;
            </button>
          </div>

          <p className="detail-deskripsi">{produk.deskripsi}</p>

          <div className="detail-info">
            <span>
              Harga: <strong>Rp {produk.harga.toLocaleString("id-ID")}</strong>
            </span>
            <span>
              Status:{" "}
              <strong className={produk.tersedia ? "teks-ada" : "teks-habis"}>
                {produk.tersedia ? "Tersedia" : "Stok Habis"}
              </strong>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProductDetail;