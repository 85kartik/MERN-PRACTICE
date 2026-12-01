const { createElement } = window.React;

export function PersonForm({
  form, editing, errors, formError, disabled, formRef,
  onChange, onSave, onCancel,
}) {
  const title = editing ? 'Edit person' : 'Add a person';
  const submitLabel = editing ? 'Save changes' : 'Add person';
  const groupLabel = form.role === 'teacher' ? 'Department' : 'Class';

  function field(name, label, options = {}, choices) {
    const error = errors[name];
    const errorId = name + '-error';
    const props = {
      id: name,
      name,
      value: form[name],
      onChange,
      'aria-invalid': Boolean(error),
      'aria-describedby': error ? errorId : undefined,
      required: name !== 'phone',
      ...options,
    };
    const control = choices
      ? createElement('select', props, choices)
      : createElement('input', props);
    return createElement('div', { className: 'field' },
      createElement('label', { htmlFor: name }, label),
      control,
      error && createElement('div', { id: errorId, className: 'error' }, error)
    );
  }

  return createElement('section', { className: 'panel', 'aria-labelledby': 'form-title' },
    createElement('h2', { id: 'form-title' }, title),
    createElement('form', { ref: formRef, onSubmit: onSave, noValidate: true },
      createElement('fieldset', { disabled },
        field('role', 'Role', {}, [
          createElement('option', { key: 'student', value: 'student' }, 'Student'),
          createElement('option', { key: 'teacher', value: 'teacher' }, 'Teacher'),
        ]),
        field('fullName', 'Full name', { autoComplete: 'name', maxLength: 80 }),
        field('email', 'Email', { type: 'email', autoComplete: 'email', maxLength: 254 }),
        field('phone', 'Phone (optional)', { type: 'tel', autoComplete: 'tel', maxLength: 25 }),
        field('group', groupLabel, { maxLength: 80 }),
        formError && createElement('p', { role: 'alert', className: 'error' }, formError),
        createElement('div', { className: 'actions' },
          createElement('button', { type: 'submit', className: 'primary' }, submitLabel),
          editing && createElement('button', { type: 'button', onClick: onCancel }, 'Cancel')
        )
      )
    )
  );
}
