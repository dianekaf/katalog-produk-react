function Footer({ nama }) {
  return (
    <footer className="footer">
      <p>
        &copy; 2026 {nama} &bull;{" "}
        <a href="https://diandef.my.id" target="_blank" rel="noopener noreferrer">
          Kembali ke Portal Utama
        </a>
      </p>
    </footer>
  );
}

export default Footer;