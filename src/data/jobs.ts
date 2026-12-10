export interface JobOpening {
   id: string;
   title: string;
   type: string;
   location: string;
   department: string;
}

export const openPositions: JobOpening[] = [
   {
      id: "frontend-developer",
      title: "Frontend Developer",
      type: "Full-time",
      location: "Remote",
      department: "Engineering",
   },
   {
      id: "ux-designer",
      title: "UX Designer",
      type: "Contract",
      location: "San Francisco, CA",
      department: "Product",
   },
   {
      id: "data-analyst",
      title: "Data Analyst",
      type: "Full-time",
      location: "New York, NY",
      department: "Data Science",
   },
   {
      id: "devops-engineer",
      title: "DevOps Engineer",
      type: "Full-time",
      location: "Remote",
      department: "Infrastructure",
   },
];
