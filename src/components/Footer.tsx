const WA_NUMBER = process.env.NEXT_PUBLIC_WA_NUMBER || "6283896816700";

export default function Footer() {
  return (
    <>
      <footer className="footer">
        <div className="left">
          <h2>ONISTORE</h2>
          <p>
            Menyediakan berbagai produk digital seperti Top Up Game, Cloud,
            Suntik Sosmed, Premium App, dan lainnya.
          </p>
        </div>

        <div className="right">
          <h3>Kontak</h3>
          <p>📧 Email: syaroniyt@gmail.com</p>
          <p>📍 ONISTORE</p>
          <a href={`https://wa.me/${WA_NUMBER}`} target="_blank" rel="noreferrer">
            <i className="fa-brands fa-whatsapp icon"></i>
          </a>
          <a href="https://instagram.com/onistoreid" target="_blank" rel="noreferrer">
            <i className="fa-brands fa-instagram icon"></i>
          </a>
        </div>
      </footer>

      <div className="bottom">&copy; 2026 ONISTORE.</div>
    </>
  );
}
