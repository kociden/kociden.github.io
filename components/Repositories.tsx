import { GITHUB_PROJECTS, PROFILE } from '../constants';

export function Repositories() {
  return (
    <section>
      <h2 id="github" tabIndex={-1} className="group-title"><img src="/assets/github.svg" width="26" height="26" alt="" />GitHubで公開中</h2>
      <ul className="repositories">
        {GITHUB_PROJECTS.map(project => (
          <li key={project.repo}>
            <a href={PROFILE.github + project.repo} target="_blank" rel="noopener noreferrer">
              <h3 translate="no">{project.title} <span aria-hidden="true">↗</span></h3>
              <p>{project.description}</p>
              <small>{project.language}{'license' in project && ` · ${project.license}`}</small>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
