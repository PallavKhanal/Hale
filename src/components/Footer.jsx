import "../CSS/Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>About</h3>
          <p>
            We are building a fitness platform to help users achieve their goals. 
            Your support helps us keep the project running.
          </p>
        </div>

        
        <div className="footer-section">
          <h3>Contact</h3>
          <p>Email: pallav.formal@gmail.com</p>
          <p>Phone: (945) 371-4696</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2025 Fitness App. All rights reserved.</p>
      </div>
    </footer>
  );
}
