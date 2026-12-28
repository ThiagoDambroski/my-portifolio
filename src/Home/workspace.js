import { Atom, Braces, CodeXml, FileText, Mail, PanelsTopLeft, Coffee } from "lucide-react";
import { projectData } from "../ProjectData";

const projectNames = {
  1: "food-delivery", 2: "kasco", 3: "web-store", 4: "reeyogar",
  5: "papafigo", 6: "client-manager", 7: "lips-lab", 8: "local-lab", 9: "base-lab"
};

export const files = [
  { id: "home", name: "welcome.tsx", icon: Atom, colour: "#67d5fd" },
  { id: "about", name: "about.md", icon: FileText, colour: "#79b6ff" },
  { id: "experience", name: "experience.json", icon: Braces, colour: "#f8cd76" },
  { id: "contact", name: "contact.html", icon: Mail, colour: "#f19778" },
  { id: "projects", name: "projects.tsx", icon: PanelsTopLeft, colour: "#b69bff" },
  ...projectData.map(project => ({
    id: projectNames[project.id],
    name: projectNames[project.id] + (project.type === 1 ? ".java" : ".tsx"),
    icon: project.type === 1 ? Coffee : project.type === 3 ? CodeXml : Atom,
    colour: project.type === 1 ? "#efa276" : "#6fceef",
    project
  }))
];

export const findFile = id => files.find(file => file.id === id || file.name === id);
