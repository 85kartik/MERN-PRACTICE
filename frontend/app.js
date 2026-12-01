import { PersonForm } from './person-form.js';
import { PeopleList } from './people-list.js';
import { validate } from './validation.js';

const { createElement, Fragment, useEffect, useRef, useState } = window.React;
const endpoint = '/api/people';
const emptyForm = {
  role: 'student',
  fullName: '',
  email: '',
  phone: '',
  group: '',
};

async function request(url, options) {
  const response = await fetch(url, options);
  if (response.status === 204) return;
  const body = await response.json();
  if (!response.ok) throw Object.assign(new Error(body.message), { fields: body.errors });
  return body;
}

function App() {
  const [people, setPeople] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editing, setEditing] = useState(null);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [listError, setListError] = useState('');
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const formRef = useRef(null);

  async function load() {
    setLoading(true);
    setListError('');
    try {
      setPeople(await request(endpoint));
    } catch (error) {
      setListError(error.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  function change(event) {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
    setErrors((previous) => ({
      ...previous, [name]: undefined, ...(name === 'role' ? { group: undefined } : {}),
    }));
    setFormError('');
  }

  function reset() {
    setForm(emptyForm);
    setEditing(null);
    setErrors({});
    setFormError('');
  }

  async function save(event) {
    event.preventDefault();
    setStatus('');
    setFormError('');
    const { data, errors: problems } = validate(form);
    setErrors(problems);
    const firstInvalidField = Object.keys(problems)[0];
    if (firstInvalidField) {
      formRef.current.elements.namedItem(firstInvalidField).focus();
      return;
    }
    setBusy(true);
    try {
      const person = await request(editing ? endpoint + '/' + editing : endpoint, {
        method: editing ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      setPeople((previous) => editing
        ? previous.map((item) => item._id === person._id ? person : item)
        : [person, ...previous]);
      setStatus(editing ? 'Changes saved.' : 'Person added.');
      reset();
    } catch (error) {
      if (error.fields) setErrors(error.fields);
      setFormError(error.message);
    } finally {
      setBusy(false);
    }
  }

  function edit(person) {
    const { role, fullName, email, phone, group } = person;
    setForm({ role, fullName, email, phone, group });
    setEditing(person._id);
    setErrors({});
    setFormError('');
    setStatus('');
    formRef.current.elements.fullName.focus();
  }

  async function remove(person) {
    if (!window.confirm('Delete ' + person.fullName + ' from the directory?')) return;
    setBusy(true);
    setStatus('');
    setListError('');
    try {
      await request(endpoint + '/' + person._id, { method: 'DELETE' });
      setPeople((previous) => previous.filter((item) => item._id !== person._id));
      if (editing === person._id) reset();
      setStatus('Person deleted.');
    } catch (error) {
      setListError(error.message);
    } finally {
      setBusy(false);
    }
  }

  return createElement(Fragment, null,
    createElement('header', null, createElement('div', { className: 'wrap masthead' },
      createElement('h1', null, 'School Directory'),
      createElement('p', null, 'Manage student and teacher records.')
    )),
    createElement('main', { className: 'wrap' },
      createElement('div', { role: 'status', className: 'status' }, status),
      createElement('div', { className: 'layout' },
        createElement(PersonForm, {
          form, editing, errors, formError, formRef,
          disabled: busy || loading,
          onChange: change, onSave: save, onCancel: reset,
        }),
        createElement(PeopleList, {
          people, loading, busy, error: listError,
          onReload: load, onEdit: edit, onDelete: remove,
        })
      )
    )
  );
}

window.ReactDOM.createRoot(document.getElementById('root')).render(createElement(App));
