import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function App() {
  const testimonials = [
    {
      name: "Rahul Sharma",
      text: "Excellent visa guidance. My Canada application was handled professionally.",
    },
    {
      name: "Simran Kaur",
      text: "IELTS coaching was very effective. I achieved my required band score.",
    },
    {
      name: "Amandeep Singh",
      text: "Fast appointment support saved me months of waiting time.",
    },
  ];

  const [tIndex, setTIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTIndex((prev) => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    const name = e.target.name.value;
    const email = e.target.email.value;
    const message = e.target.message.value;

    const mailto =
      `mailto:your-email@gmail.com` +
      `?subject=New Inquiry from ${name}` +
      `&body=Name: ${name}%0AEmail: ${email}%0A%0AMessage:%0A${message}`;

    window.location.href = mailto;
  };

  return (
    <div style={styles.page}>

      {/* HEADER */}
      <header style={styles.header}>
        WorldWay Immigration Services
      </header>

      {/* HERO */}
      <section style={styles.hero}>
        <div style={styles.overlay}></div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={styles.heroContent}
        >
          <h1 style={styles.title}>Move Global. Build Your Future.</h1>

          <p style={styles.subtitle}>
            Trusted immigration guidance, visa support & professional training.
          </p>

          <div style={styles.heroBtns}>
            <a href="#book" style={styles.btnPrimary}>Book Appointment</a>
            <a href="#contact" style={styles.btnSecondary}>Contact Us</a>
          </div>
        </motion.div>
      </section>

      {/* STATS */}
      <section style={styles.stats}>
        <div>500+ Clients</div>
        <div>24/7 Support</div>
        <div>High Success Rate</div>
      </section>

      {/* DESTINATIONS */}
      <section style={styles.section}>
        <h2>Popular Destinations</h2>

        <div style={styles.grid}>
          {[
            { n: "Australia", img: "https://flagcdn.com/w80/au.png" },
            { n: "Canada", img: "https://flagcdn.com/w80/ca.png" },
            { n: "USA", img: "https://flagcdn.com/w80/us.png" },
            { n: "UK", img: "https://flagcdn.com/w80/gb.png" },
            { n: "New Zealand", img: "https://flagcdn.com/w80/nz.png" },
          ].map((c, i) => (
            <div key={i} style={styles.card}>
              <img src={c.img} alt={c.n} style={styles.flag} />
              <div style={{ fontWeight: "600" }}>{c.n}</div>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section style={styles.lightSection}>
        <h2>Our Services</h2>

        <div style={styles.grid}>
          <div style={styles.softCard}>
            <h3>Visa Guidance</h3>
            <p>Complete immigration support from start to finish.</p>
          </div>

          <div style={styles.softCard}>
            <h3>IELTS / PTE Training</h3>
            <p>1-on-1 expert coaching for higher scores.</p>
          </div>

          <div style={styles.softCard}>
            <h3>Fast Appointments</h3>
            <p>Urgent visa appointment assistance.</p>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section style={styles.testimonials}>
        <h2>What Clients Say</h2>

        <motion.div
          key={tIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          style={styles.testBox}
        >
          <p>“{testimonials[tIndex].text}”</p>
          <h4>- {testimonials[tIndex].name}</h4>
        </motion.div>
      </section>

      {/* CALL NOW */}
      <section style={styles.callSection}>
        <h2>Speak to Our Experts</h2>
        <p>Instant consultation available via phone</p>

        <a href="tel:+61426004784" style={styles.callBtn}>
          📞 Call +61 426 004 784
        </a>
      </section>

      {/* APPOINTMENT BOOKING (READY FOR CALENDLY LATER) */}
      <section id="book" style={styles.section}>
        <h2>Book Appointment</h2>

        <div style={styles.bookingBox}>
          <p>Choose preferred date & time (upgrade to Calendly later)</p>

          <input type="date" style={styles.input} />
          <input type="time" style={styles.input} />

          <button style={styles.submitBtn}>
            Request Booking
          </button>
        </div>
      </section>

      {/* CONTACT FORM */}
      <section id="contact" style={styles.lightSection}>
        <h2>Contact Us</h2>

        <form onSubmit={handleSubmit} style={styles.form}>
          <input name="name" placeholder="Full Name" style={styles.input} />
          <input name="email" placeholder="Email Address" style={styles.input} />
          <textarea name="message" placeholder="Your Message" style={styles.textarea} />

          <button style={styles.submitBtn}>Send Message</button>
        </form>
      </section>

      {/* WHATSAPP BUTTON */}
      <a
        href="https://wa.me/61426004784"
        target="_blank"
        style={styles.whatsapp}
      >
        WhatsApp
      </a>

    </div>
  );
}

/* ================= STYLES ================= */

const styles = {
  page: {
    fontFamily: "Arial",
    background: "#f7f3ea",
    color: "#0b1b33",
  },

  header: {
    background: "#0b1b33",
    color: "#fff",
    padding: "18px",
    textAlign: "center",
    fontSize: "24px",
    fontWeight: "700",
  },

  hero: {
    position: "relative",
    height: "80vh",
    backgroundImage:
      "url('https://images.unsplash.com/photo-1529070538774-1843cb3265df?auto=format&fit=crop&w=1600&q=80')",
    backgroundSize: "cover",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    color: "#fff",
  },

  overlay: {
    position: "absolute",
    inset: 0,
    background: "rgba(0,0,0,0.65)",
  },

  heroContent: {
    position: "relative",
    zIndex: 2,
  },

  title: {
    fontSize: "54px",
    fontWeight: "700",
    color: "#fff",
  },

  subtitle: {
    marginTop: "10px",
    color: "#fff",
    opacity: 0.95,
  },

  heroBtns: {
    marginTop: "20px",
  },

  btnPrimary: {
    background: "#fff",
    color: "#0b1b33",
    padding: "10px 16px",
    marginRight: "10px",
    borderRadius: "6px",
    textDecoration: "none",
    fontWeight: "600",
  },

  btnSecondary: {
    border: "1px solid #fff",
    color: "#fff",
    padding: "10px 16px",
    borderRadius: "6px",
    textDecoration: "none",
  },

  stats: {
    display: "flex",
    justifyContent: "center",
    gap: "30px",
    padding: "20px",
    background: "#fff",
    fontWeight: "600",
  },

  section: {
    padding: "60px 20px",
    textAlign: "center",
  },

  lightSection: {
    padding: "60px 20px",
    background: "#fff",
    textAlign: "center",
  },

  grid: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    flexWrap: "wrap",
    marginTop: "20px",
  },

  card: {
    background: "#fff",
    padding: "18px",
    borderRadius: "10px",
    width: "150px",
    boxShadow: "0 8px 18px rgba(0,0,0,0.08)",
  },

  flag: {
    width: "50px",
    marginBottom: "10px",
    borderRadius: "4px",
  },

  softCard: {
    background: "#f4efe4",
    padding: "20px",
    borderRadius: "10px",
    width: "220px",
  },

  testimonials: {
    background: "#0b1b33",
    color: "#fff",
    padding: "60px 20px",
    textAlign: "center",
  },

  testBox: {
    marginTop: "20px",
  },

  callSection: {
    background: "#102a4c",
    color: "#fff",
    textAlign: "center",
    padding: "60px 20px",
  },

  callBtn: {
    display: "inline-block",
    marginTop: "10px",
    background: "#fff",
    color: "#0b1b33",
    padding: "12px 18px",
    borderRadius: "8px",
    textDecoration: "none",
    fontWeight: "700",
  },

  bookingBox: {
    maxWidth: "400px",
    margin: "auto",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },

  form: {
    maxWidth: "400px",
    margin: "auto",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },

  input: {
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
  },

  textarea: {
    padding: "10px",
    height: "100px",
  },

  submitBtn: {
    background: "#0b1b33",
    color: "#fff",
    padding: "12px",
    borderRadius: "6px",
    border: "none",
    cursor: "pointer",
  },

  whatsapp: {
    position: "fixed",
    bottom: "20px",
    right: "20px",
    background: "#25D366",
    color: "#fff",
    padding: "12px 16px",
    borderRadius: "50px",
    textDecoration: "none",
    fontWeight: "700",
  },
};