
function Navbar() {
  return (
    <nav>
      <h2>My Website</h2>
    </nav>
  );
}

function ProfileCard() {
  return (
    <div>
      <h3>Crystal Blade</h3>
      <p>Learning React Development</p>
    </div>
  );
}

function WhyReact() {
  return (
    <div>
      <Navbar />
      <ProfileCard />
      <ProfileCard />
    </div>
  );
}

export default WhyReact;
