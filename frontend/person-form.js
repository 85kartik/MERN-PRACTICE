const { createElement } = window.React;

export function PersonForm({
  form, editing, errors, formError, disabled, formRef,
  onChange, onSave, onCancel,
}) {
  function field(name, label, options = {}) {
    const props = {
      id: name, name, value: form[name], onChange,
      'aria-invalid': Boolean(errors[name]),
      'aria-describedby': errors[name] ? name + '-error' : undefined,
      required: name !== 'phone',
      ...options,
    };
    const control = name === 'role'
      ? createElement('select', props, createElement('option', { value: 'student' }, 'Student'), createElement('option', { value: 'teacher' }, 'Teacher'))
      : createElement('input', props);
    return createElement('div', { className: 'field' },
      createElement('label', { htmlFor: name }, label),
      control,
      errors[name] && createElement('div', { id: name + '-error', className: 'error' }, errors[name])
    );
  }

  return createElement('section', { className: 'panel', 'aria-labelledby': 'form-title' },
    createElement('h2', { id: 'form-title' }, editing ? 'Edit person' : 'Add a person'),
    createElement('form', { ref: formRef, onSubmit: onSave, noValidate: true },
      createElement('fieldset', { disabled },
        field('role', 'Role'),
        field('fullName', 'Full name', { autoComplete: 'name', maxLength: 80 }),
        field('email', 'Email', { type: 'email', autoComplete: 'email', maxLength: 254 }),
        field('phone', 'Phone (optional)', { type: 'tel', autoComplete: 'tel', maxLength: 25 }),
        field('group', form.role === 'teacher' ? 'Department' : 'Class', { maxLength: 80 }),
        formError && createElement('p', { role: 'alert', className: 'error' }, formError),
        createElement('div', { className: 'actions' },
          createElement('button', { type: 'submit', className: 'primary' }, editing ? 'Save changes' : 'Add person'),
          editing && createElement('button', { type: 'button', onClick: onCancel }, 'Cancel')
        )
      )
    )
  );
}
