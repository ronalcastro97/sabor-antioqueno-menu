import { QRCodeSVG } from 'qrcode.react';
import './Footer.css';

export default function Footer() {
  const menuUrl = window.location.href;

  return (
    <footer className="footer">
      <div className="footer-ornament">
        <span />
        <div className="fo-diamond" />
        <span />
        <div className="fo-diamond" />
        <span />
      </div>

      <div className="footer-qr">
        <div className="footer-qr__wrapper">
          <QRCodeSVG
            value={menuUrl}
            size={160}
            bgColor="#FFFFFF"
            fgColor="#2C1810"
            level="H"
          />
        </div>
        <p className="footer-qr__text">Escanea el QR y descubre nuestros sabores</p>
        <p className="footer-qr__subtext">Comparte nuestra carta con tus amigos</p>
      </div>

      <p className="footer-brand">Sabor Antioqueño</p>
    </footer>
  );
}
