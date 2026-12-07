
function Navbar() {
  return (
    <nav>
      <h2>My Website</h2>
    </nav>
  );
}

function Header() {
  return <h1>Welcome to My Website</h1>;
}

function MainContent() {
  return <p>This is the main content of my website.</p>;
}

function Footer() {
  return <p>Copyright 2026</p>;
}

function ComponentStructure() {
  return (
    <div>
      <Navbar />

      <Header />

      <MainContent />

      <Footer />
    </div>
  );
}

export default ComponentStructure;
