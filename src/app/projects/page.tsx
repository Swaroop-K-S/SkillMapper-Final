// Redirect /projects to /student/projects
import { redirect } from 'next/navigation';

export default function ProjectsPage() {
    redirect('/student/projects');
}
