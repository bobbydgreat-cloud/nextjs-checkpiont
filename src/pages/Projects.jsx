export default function Projects() {
  return (
    <section style={{ padding: '2rem' }}>
      <h1>My Projects</h1>
      <div style={{ display: 'flex', gap: '1rem' }}>
        <div>
          <img src="/project1.png" alt="Project 1" width="200" />
          <p>Project 1 Description</p>
        </div>
        <div>
          <img src="/project2.png" alt="Project 2" width="200" />
          <p>Project 2 Description</p>
        </div>
      </div>
    </section>
  );
}
