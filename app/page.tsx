import { listProjects } from "../lib/store";

export default function Page() {
  const projects = listProjects();

  return (
    <main>
      <h1>Project Board</h1>
      <ul>
        {projects.map((project) => (
          <li key={project.id}>
            <strong>{project.name}</strong> - {project.status}
          </li>
        ))}
      </ul>
    </main>
  );
}

