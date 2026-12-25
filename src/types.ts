interface Project {
  id: string;
  title: string;
  description: string;
  status: "planned" | "in-progress" | "completed";
  dueDate: string;
}

interface Task {
  id: string;
  projectId: string;
  title: string;
  status: "todo" | "in-progress" | "done";
}
export type { Project, Task };
