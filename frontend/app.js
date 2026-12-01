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

async function requestPeople(method = 'GET', id = null, details) {
  const url = id ? endpoint + '/' + id : endpoint;
  const options = { method };
  if (details) {
    options.headers = { 'Content-Type': 'application/json' };
    options.body = JSON.stringify(details);
  }

  const response = await fetch(url, options);
  if (response.status === 204) return;

  const body = await response.json();
  if (!response.ok) {
    const error = new Error(body.message);
    error.fields = body.errors;
    throw error;
  }
  return body;
}

function App() {
  const [people, setPeople] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [listError, setListError] = useState('');
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const formRef = useRef(null);

  async function loadPeople() {
    setLoading(true);
    setListError('');
    try {
      setPeople(await requestPeople());
    } catch (error) {
      setListError(error.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { loadPeople(); }, []);

  function changeField(event) {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
    setErrors((previous) => {
      const next = { ...previous };
      delete next[name];
      if (name === 'role') delete next.group;
      return next;
    });
    setFormError('');
  }

  function showForm(values, id) {
    setForm(values);
    setEditingId(id);
    setErrors({});
    setFormError('');
  }

  function resetForm() {
    showForm(emptyForm, null);
  }

  async function savePerson(event) {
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
      const method = editingId ? 'PUT' : 'POST';
      const person = await requestPeople(method, editingId, data);
      if (editingId) {
        setPeople((previous) => previous.map((item) => item._id === editingId ? person : item));
        setStatus('Changes saved.');
      } else {
        setPeople((previous) => [person, ...previous]);
        setStatus('Person added.');
      }
      resetForm();
    } catch (error) {
      if (error.fields) setErrors(error.fields);
      setFormError(error.message);
    } finally {
      setBusy(false);
    }
  }

  function editPerson(person) {
    const { role, fullName, email, phone, group } = person;
    showForm({ role, fullName, email, phone, group }, person._id);
    setStatus('');
    formRef.current.elements.fullName.focus();
  }

  async function deletePerson(person) {
    if (!window.confirm('Delete ' + person.fullName + ' from the directory?')) return;
    setBusy(true);
    setStatus('');
    setListError('');
    try {
      await requestPeople('DELETE', person._id);
      setPeople((previous) => previous.filter((item) => item._id !== person._id));
      if (editingId === person._id) resetForm();
      setStatus('Person deleted.');
    } catch (error) {
      setListError(error.message);
    } finally {
      setBusy(false);
    }
  }

  return createElement(Fragment, null,
    createElement('div', { role: 'status', className: 'status' }, status),
    createElement('div', { className: 'layout' },
      createElement(PersonForm, {
        form, errors, formError, formRef,
        editing: Boolean(editingId),
        disabled: busy || loading,
        onChange: changeField, onSave: savePerson, onCancel: resetForm,
      }),
      createElement(PeopleList, {
        people, loading, busy, error: listError,
        onReload: loadPeople, onEdit: editPerson, onDelete: deletePerson,
      })
    )
  );
}

window.ReactDOM.createRoot(document.getElementById('root')).render(createElement(App));
