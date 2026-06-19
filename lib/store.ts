type Project = {
  id: string;
  name: string;
  status: "active" | "paused" | "done";
  owner: string;
  dueDate: string;
};

const projects: Project[] = [
  {
    id: "p_101",
    name: "Acme onboarding",
    status: "active",
    owner: "Nora",
    dueDate: "2026-07-15"
  },
  {
    id: "p_102",
    name: "Renewal workflow",
    status: "paused",
    owner: "Luis",
    dueDate: "2026-08-01"
  }
];

export function listProjects() {
  return projects;
}

