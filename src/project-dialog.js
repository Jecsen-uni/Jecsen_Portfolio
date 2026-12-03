export function createProjectDialog(projects) {
  const dialog = document.createElement('dialog');
  dialog.className = 'project-dialog';
  dialog.setAttribute('aria-labelledby', 'project-dialog-title');
  dialog.innerHTML = `
    <div class="project-dialog-toolbar">
      <div class="project-dialog-nav">
        <button type="button" data-previous aria-label="Previous project">←</button>
        <span data-position aria-live="polite"></span>
        <button type="button" data-next aria-label="Next project">→</button>
      </div>
      <button type="button" data-close aria-label="Close project details" autofocus>×</button>
    </div>
    <div class="project-dialog-content">
      <div>
        <div class="project-art" aria-hidden="true"></div>
        <ul class="project-dialog-tools" aria-label="Technologies" hidden></ul>
      </div>
      <div>
        <h2 id="project-dialog-title"></h2>
        <p class="project-dialog-role" hidden></p>
        <h3>Overview</h3>
        <p class="project-dialog-description"></p>
        <p class="project-dialog-contribution" hidden></p>
        <div class="project-repositories">
          <a class="button button-primary" data-repository target="_blank" rel="noopener"><span data-repository-label>View Repository</span> <span aria-hidden="true">↗</span></a>
          <a class="button" data-backend-repository target="_blank" rel="noopener" hidden>View Backend Repository <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </div>`;
  document.body.append(dialog);

  const art = dialog.querySelector('.project-art');
  const tools = dialog.querySelector('.project-dialog-tools');
  const role = dialog.querySelector('.project-dialog-role');
  const contribution = dialog.querySelector('.project-dialog-contribution');
  const title = dialog.querySelector('h2');
  const overview = dialog.querySelector('.project-dialog-description');
  const repository = dialog.querySelector('[data-repository]');
  const repositoryLabel = dialog.querySelector('[data-repository-label]');
  const backendRepository = dialog.querySelector('[data-backend-repository]');
  const position = dialog.querySelector('[data-position]');
  const close = dialog.querySelector('[data-close]');
  let active = 0;
  let opener;

  function showProject(index) {
    active = (index + projects.length) % projects.length;
    const project = projects[active];
    position.textContent = `${active + 1} / ${projects.length}`;
    art.dataset.theme = project.theme;
    title.textContent = project.label;
    role.textContent = project.role ?? '';
    role.hidden = !project.role;
    contribution.textContent = project.contribution ?? '';
    contribution.hidden = !project.contribution;
    overview.textContent = project.description;
    repository.href = project.repository;
    backendRepository.hidden = !project.backendRepository;
    repositoryLabel.textContent = project.backendRepository ? 'View Frontend Repository' : 'View Repository';
    if (project.backendRepository) {
      backendRepository.href = project.backendRepository;
    } else {
      backendRepository.removeAttribute('href');
    }
    tools.replaceChildren(...(project.tools ?? []).map(name => {
      const item = document.createElement('li');
      item.textContent = name;
      return item;
    }));
    tools.hidden = !project.tools?.length;
  }

  dialog.querySelector('[data-previous]').addEventListener('click', () => showProject(active - 1));
  dialog.querySelector('[data-next]').addEventListener('click', () => showProject(active + 1));
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('keydown', event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    showProject(active + (event.key === 'ArrowLeft' ? -1 : 1));
  });
  dialog.addEventListener('close', () => opener?.focus({ preventScroll: true }));

  return (index, trigger) => {
    opener = trigger;
    showProject(index);
    dialog.showModal();
  };
}
