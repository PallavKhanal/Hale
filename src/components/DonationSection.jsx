import zelleQR from "../assets/Zelle_Wells.png"; 
import "../CSS/DonationBox.css";

export default function DonationBox() {
  return (
    <div className="donation-box">
      <h2>Support Our Project</h2>
      <p>
        We’re building this platform independently, and your support helps us
        cover development and hosting costs. Every contribution makes a big
        difference.
      </p>

      <div className="donation-methods">
        <h3>Donate via Zelle</h3>
        <p>
          <strong>Email:</strong> pallav.formal@gmail.com <br />
          <strong>Phone:</strong> (945) 371-4696
        </p>

        <div className="qr-section">
          <h4>Scan this QR Code</h4>
          <img
            src={zelleQR}
            alt="Zelle QR Code"
            className="qr-code"
          />
        </div>
      </div>
    </div>
  );
}
