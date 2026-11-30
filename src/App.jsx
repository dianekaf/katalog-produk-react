import { useState } from "react";
import { produkAwal } from "./data/produkAwal";
import Navbar from "./components/Navbar";
import ProductForm from "./components/ProductForm";
import FilterBar from "./components/FilterBar";
import ProductDetail from "./components/ProductDetail";
import ProductCard from "./components/ProductCard";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  const [daftarProduk, setDaftarProduk] = useState(produkAwal);
  const [kategoriAktif, setKategoriAktif] = useState("Semua");
  const [kataKunci, setKataKunci] = useState("");
  const [filterStatus, setFilterStatus] = useState("Semua");
  const [produkTerpilih, setProdukTerpilih] = useState(null);
  const [tampilForm, setTampilForm] = useState(false);

  const jumlahTersedia = daftarProduk.filter((item) => item.tersedia).length;

  const produkTersaring = daftarProduk.filter((item) => {
    const cocokKategori =
      kategoriAktif === "Semua" ? true : item.kategori === kategoriAktif;

    const cocokStatus =
      filterStatus === "Semua"
        ? true
        : filterStatus === "Tersedia"
        ? item.tersedia
        : !item.tersedia;

    const cocokNama = item.nama
      .toLowerCase()
      .includes(kataKunci.toLowerCase());

    return cocokKategori && cocokStatus && cocokNama;
  });

  const handleTambahProduk = (produkBaru) => {
    setDaftarProduk((prev) => [produkBaru, ...prev]);
  };

  const handleUbahStatus = (idProduk) => {
    setDaftarProduk((prev) =>
      prev.map((item) =>
        item.id === idProduk ? { ...item, tersedia: !item.tersedia } : item
      )
    );

    if (produkTerpilih && produkTerpilih.id === idProduk) {
      setProdukTerpilih((prev) => ({ ...prev, tersedia: !prev.tersedia }));
    }
  };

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
        jumlahTersedia={jumlahTersedia}
        kategoriAktif={kategoriAktif}
        onPilihKategori={setKategoriAktif}
        tampilForm={tampilForm}
        onToggleForm={() => setTampilForm((prev) => !prev)}
      />

      <main className="main-content">
        <ProductForm
          tampilForm={tampilForm}
          onTambahProduk={handleTambahProduk}
          onTutupForm={() => setTampilForm(false)}
        />

        <FilterBar
          kataKunci={kataKunci}
          onUbahKataKunci={setKataKunci}
          filterStatus={filterStatus}
          onUbahFilterStatus={setFilterStatus}
          jumlahHasil={produkTersaring.length}
        />

        <ProductDetail
          key={produkTerpilih ? produkTerpilih.id : "kosong"}
          produk={produkTerpilih}
          onTutupDetail={() => setProdukTerpilih(null)}
        />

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
            <p className="pesan-kosong">
              Produk yang dicari tidak ditemukan.
            </p>
          )}
        </section>
      </main>

      <Footer nama="Dian Eka Fajriani" />
    </div>
  );
}

export default App;