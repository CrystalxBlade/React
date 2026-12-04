
function SPA() {
  return (
    <div>
      <h2>Single Page Application (SPA)</h2>
      <p>Content changes without a full page reload.</p>
    </div>
  );
}

function MPA() {
  return (
    <div>
      <h2>Multi Page Application (MPA)</h2>
      <p>Navigation typically loads another HTML document.</p>
    </div>
  );
}

function SPAvsMPA() {
  return (
    <div>
      <h1>SPA vs MPA</h1>

      <SPA />

      <hr />

      <MPA />
    </div>
  );
}

export default SPAvsMPA;
