const { createElement } = window.React;

export function PeopleList({ people, error, loading, busy, onReload, onEdit, onDelete }) {
  let content;
  if (loading) {
    content = createElement('p', null, 'Loading records…');
  } else if (people.length) {
    content = createElement('ul', { className: 'people' }, people.map(person =>
      createElement(PersonRow, { key: person._id, person, busy, onEdit, onDelete })
    ));
  } else if (!error) {
    content = createElement('p', { className: 'empty' },
      'The directory is empty. Add a student or teacher to get started.');
  }

  return createElement('section', { className: 'panel', 'aria-labelledby': 'people-title' },
    createElement('h2', { id: 'people-title' }, 'People'),
    error && createElement('div', { className: 'list-error' },
      createElement('p', { role: 'alert', className: 'error' }, error),
      createElement('button', { type: 'button', onClick: onReload, disabled: busy || loading },
        'Reload records')
    ),
    content
  );
}

function PersonRow({ person, busy, onEdit, onDelete }) {
  const role = person.role === 'teacher' ? 'Teacher' : 'Student';
  return createElement('li', { className: 'person' },
    createElement('div', null,
      createElement('h3', null, person.fullName),
      createElement('p', { className: 'role' }, role + ' · ' + person.group),
      createElement('p', { className: 'contact' }, person.email),
      person.phone && createElement('p', { className: 'contact' }, person.phone)
    ),
    createElement('div', { className: 'actions row-actions' },
      createElement('button', {
        type: 'button',
        disabled: busy,
        onClick: () => onEdit(person),
        'aria-label': 'Edit ' + person.fullName,
      }, 'Edit'),
      createElement('button', {
        type: 'button',
        disabled: busy,
        onClick: () => onDelete(person),
        'aria-label': 'Delete ' + person.fullName,
      }, 'Delete')
    )
  );
}
