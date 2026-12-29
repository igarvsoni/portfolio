// Restrict activity to the projects featured on the site.
export async function getActivity(projects, signal) {
  const response = await fetch("https://api.github.com/users/igarvsoni/repos?per_page=100", {signal});
  if (!response.ok) throw new Error("GitHub unavailable");
  const repos = await response.json();
  return projects.map(project => {
    const match = repos.find(repo => repo.name === project.repo);
    return {...project, updated: match?.pushed_at || project.updated};
  });
}
