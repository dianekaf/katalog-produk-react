import { useState } from "react";
import { produkAwal } from "./data/produkAwal";
import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  const [daftarProduk, setDaftarProduk] = useState(produkAwal);
  const [kategoriAktif, setKategoriAktif] = useState("Semua");
  const [produkTerpilih, setProdukTerpilih] = useState(null);

  // Menyaring produk berdasarkan kategori yang dipilih di Navbar
  const produkTersaring = daftarProduk.filter((item) =>
    kategoriAktif === "Semua" ? true : item.kategori === kategoriAktif
  );

  // Event handler: ubah status tersedia / habis
  const handleUbahStatus = (idProduk) => {
    setDaftarProduk((prev) =>
      prev.map((item) =>
        item.id === idProduk ? { ...item, tersedia: !item.tersedia } : item
      )
    );
  };

  // Event handler: hapus produk dari daftar
  const handleHapusProduk = (idProduk) => {
    setDaftarProduk((prev) => prev.filter((item) => item.id !== idProduk));
    if (produkTerpilih && produkTerpilih.id === idProduk) {
      setProdukTerpilih(null);
    }
  };

  return (
    <div className="app-container">
      <Navbar
        nama="Dian Eka Fajriani"
        nim="1247050120"
        totalProduk={daftarProduk.length}
        kategoriAktif={kategoriAktif}
        onPilihKategori={setKategoriAktif}
      />

      <main className="main-content">
        <section className="grid-produk">
          {produkTersaring.length > 0 ? (
            produkTersaring.map((item) => (
              <ProductCard
                key={item.id}
                produk={item}
                onUbahStatus={handleUbahStatus}
                onPilihDetail={setProdukTerpilih}
                onHapus={handleHapusProduk}
              />
            ))
          ) : (
            <p className="pesan-kosong">Belum ada produk pada kategori ini.</p>
          )}
        </section>
      </main>

      <Footer nama="Dian Eka Fajriani" />
    </div>
  );
}

export default App;