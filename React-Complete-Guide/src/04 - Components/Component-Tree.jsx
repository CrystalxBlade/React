
function Navbar() {
  return <h2>Navbar</h2>;
}

function Sidebar() {
  return <p>Sidebar</p>;
}

function MainContent() {
  return <p>Main Content</p>;
}

function Footer() {
  return <p>Footer</p>;
}

function ComponentTree() {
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

export default ComponentTree;
