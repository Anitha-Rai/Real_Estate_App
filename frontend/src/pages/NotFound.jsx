const NotFound = () => {
    return (
      <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ textAlign: "center" }}>
          <h1 style={{ fontSize: "3rem", fontWeight: 700, marginBottom: "1rem" }}>404</h1>
          <p style={{ fontSize: "1.25rem", color: "var(--muted-foreground)", marginBottom: "2rem" }}>Page not found</p>
          <a href="/" style={{ color: "var(--primary)", fontWeight: 500 }}>Return to Home</a>
        </div>
      </div>
    );
  };
  
  export default NotFound;
  