import { useState } from "react";
import { produkAwal } from "./data/produkAwal";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  const [daftarProduk] = useState(produkAwal);
  const [kategoriAktif, setKategoriAktif] = useState("Semua");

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
        <p>
          Kategori dipilih: <strong>{kategoriAktif}</strong> (Daftar produk akan dipasang di Tahap 3)
        </p>
      </main>

      <Footer nama="Dian Eka Fajriani" />
    </div>
  );
}

export default App;