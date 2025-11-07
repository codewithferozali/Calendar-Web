import React, { useState } from 'react';

export default function EventModal({ initial, onClose, onSave }){
  const [form, setForm] = useState({
    id: initial?.id || null,
    title: initial?.title || '',
    date: initial?.date || (new Date()).toISOString().split('T')[0],
    start: initial?.start || '09:00',
    end: initial?.end || '10:00',
    color: initial?.color || '#1a73e8',
    description: initial?.description || ''
  });

  function change(e){ setForm({...form, [e.target.name]: e.target.value }); }
  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h3>{form.id?'Edit Event':'Create Event'}</h3>
        <label>Title<input name="title" value={form.title} onChange={change} /></label>
        <label>Date<input type="date" name="date" value={form.date} onChange={change} /></label>
        <label>Start<input type="time" name="start" value={form.start} onChange={change} /></label>
        <label>End<input type="time" name="end" value={form.end} onChange={change} /></label>
        <label>Color<input type="color" name="color" value={form.color} onChange={change} /></label>
        <label>Description<textarea name="description" value={form.description} onChange={change} /></label>
        <div className="modal-actions">
          <button onClick={()=>onSave(form)}>Save</button>
          <button onClick={onClose} className="cancel">Cancel</button>
        </div>
      </div>
    </div>
  );
}
