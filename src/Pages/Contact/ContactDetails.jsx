
function ContactDetails() {
  const contactItems = [
    {
      icon: "✉",
      label: "EMAIL US",
      title: "Send Us an Email",
      description: "Share your questions or requirements with us.",
      linkText: "info@aurevia.com",
      link: "mailto:info@aurevia.com",
    },
    {
      icon: "☎",
      label: "CALL US",
      title: "Speak With Our Team",
      description: "Connect with our team for personal assistance.",
      linkText: "Contact Our Team",
      link: "mailto:info@aurevia.com",
    },
    {
      icon: "⌖",
      label: "OUR LOCATION",
      title: "Based in India",
      description: "Supporting international patients seeking care in India.",
      linkText: "Connect With Us",
      link: "#contact-form",
    },
  ];

  return (
    <section style={{
      padding: "100px 7%",
      background: "#ffffff",
      width: "100%",
      boxSizing: "border-box"
    }}>
      <div style={{ maxWidth: "650px", marginBottom: "55px" }}>
        <span style={{
          color: "#ee6c5b",
          fontSize: "11px",
          fontWeight: "700",
          letterSpacing: "2.5px"
        }}>
          GET IN TOUCH
        </span>

        <h2 style={{
          color: "#174a43",
          fontFamily: "Georgia, serif",
          fontSize: "42px",
          fontWeight: "500",
          margin: "18px 0"
        }}>
          We're just a conversation away.
        </h2>

        <p style={{ color: "#747f79", lineHeight: "1.8" }}>
          Have questions about treatment in India? Connect with
          our team and let us guide you.
        </p>
      </div>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
        gap: "24px"
      }}>
        {contactItems.map((item, index) => (
          <div key={index} style={{
            padding: "38px 30px",
            background: "#f5f8f4",
            border: "1px solid #e5e9e3",
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            minHeight: "260px",
            boxSizing: "border-box"
          }}>
            <div style={{
              width: "52px",
              height: "52px",
              borderRadius: "50%",
              background: "#dceee6",
              color: "#174a43",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "23px",
              marginBottom: "25px"
            }}>
              {item.icon}
            </div>

            <span style={{
              color: "#ee6c5b",
              fontSize: "10px",
              fontWeight: "700",
              letterSpacing: "2px"
            }}>
              {item.label}
            </span>

            <h3 style={{
              color: "#174a43",
              fontFamily: "Georgia, serif",
              fontSize: "23px",
              fontWeight: "500",
              margin: "13px 0"
            }}>
              {item.title}
            </h3>

            <p style={{
              color: "#747f79",
              fontSize: "13px",
              lineHeight: "1.8"
            }}>
              {item.description}
            </p>

            <a href={item.link} style={{
              color: "#174a43",
              fontSize: "13px",
              fontWeight: "700",
              textDecoration: "none",
              marginTop: "auto",
              paddingTop: "15px"
            }}>
              {item.linkText} ↗
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ContactDetails;
