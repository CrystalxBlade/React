
function Navbar() {
  return <h2>My Website</h2>;
}

function Sidebar() {
  return <p>Sidebar Content</p>;
}

function MainContent() {
  return <p>Main Website Content</p>;
}

function Footer() {
  return <p>Website Footer</p>;
}

function ComponentComposition() {
  return (
    <div>
      <Navbar />

      <div>
        <Sidebar />

        <MainContent />
      </div>

      <Footer />
    </div>
  );
}

export default ComponentComposition;
