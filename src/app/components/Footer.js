
import Link from "next/link";

export default function Footer() {
  return (
    <footer style={styles.footer}>

      {/* Footer Content */}
      <div style={styles.container}>

        {/* About */}
        <div style={styles.section}>
          <h2 style={styles.logo}>DemoPro</h2>
          <p style={styles.description}>
            We create modern websites and provide
            innovative digital solutions for everyone.
          </p>
        </div>

        {/* Quick Links */}
        <div style={styles.section}>
          <h3 style={styles.heading}>Quick Links</h3>
          <Link href="/" style={styles.link}>Home</Link>
          <Link href="/about" style={styles.link}>About Us</Link>
          <Link href="/services" style={styles.link}>Services</Link>
          <Link href="/contact" style={styles.link}>Contact</Link>
        </div>

        {/* Contact */}
        <div style={styles.section}>
          <h3 style={styles.heading}>Contact Us</h3>
          <p style={styles.description}>Email: info@example.com</p>
          <p style={styles.description}>Phone: +91 9876543210</p>
          <p style={styles.description}>Location: India</p>
        </div>

      </div>

      {/* Copyright */}
      <div style={styles.bottom}>
        <p>
          © 2026 DemoPro. All Rights Reserved.
        </p>
      </div>

    </footer>
  );
}

const styles = {
  footer: {
    backgroundColor: "#111827",
    color: "#ffffff",
    padding: "50px 30px 20px",
  },

  container: {
    maxWidth: "1200px",
    margin: "auto",
    display: "flex",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: "40px",
  },

  section: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    minWidth: "200px",
    flex: 1,
  },

  logo: {
    color: "#60a5fa",
    fontSize: "28px",
    fontWeight: "bold",
  },

  heading: {
    fontSize: "20px",
    marginBottom: "10px",
    color: "#60a5fa",
  },

  description: {
    color: "#9ca3af",
    lineHeight: "1.7",
  },

  link: {
    color: "#d1d5db",
    textDecoration: "none",
  },

  bottom: {
    borderTop: "1px solid #374151",
    marginTop: "40px",
    paddingTop: "20px",
    textAlign: "center",
    color: "#9ca3af",
  },
};
