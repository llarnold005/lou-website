type RepositoryAccessProps = { project?: string };

export function RepositoryAccess({project}: RepositoryAccessProps) {
  const subject = "GitHub repository access request";
  const body = [
    "Hi Louis,",
    "",
    "I would like to request access to your private WavFront GitHub project.",
    "",
    "Name:",
    "GitHub username:",
    "Organization or affiliation (optional):",
    "Project or repository: " + (project ?? ""),
    "Purpose of access / what I would like to review:",
    "",
    "Thank you."
  ].join("\n");
  const href = "mailto:louislarnold93@gmail.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);

  return <section id="repository-access" className="repo-access" aria-labelledby="repo-access-title">
    <div>
      <span className="section-code">PRIVATE REPOSITORIES / TECHNICAL REVIEW</span>
      <h2 id="repo-access-title">Request GitHub access.</h2>
      <p>My project repositories are private while development continues. I welcome requests for technical review, research and collaboration.</p>
      <a className="solid-link" href={href}>Request repository access ↗</a>
      <p className="repo-access-email">Opens an email draft for you to complete and send. If your email app does not open, email <a href="mailto:louislarnold93@gmail.com">louislarnold93@gmail.com</a> using the instructions here.</p>
    </div>
    <ol className="repo-access-steps">
      <li><strong>Use your GitHub account.</strong><span>Include your name and exact GitHub username (not your password).</span></li>
      <li><strong>Tell me what you want to review.</strong><span>Name the project or repository, your affiliation if applicable, and your reason for access.</span></li>
      <li><strong>Send the request and wait for review.</strong><span>If approved, you will receive a GitHub invitation. Sign in to the requested account and accept it to view the repository. Access is not automatic.</span></li>
    </ol>
  </section>;
}
