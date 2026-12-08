/* EmployeeCard — ერთი თანამშრომლის ბარათი */
import React from 'react';

function getInitials(name) {
  if (!name) return 'U';
  return name.split(' ').map(n => n[0]).slice(0, 2).join('');
}

export default function EmployeeCard({ user, onDelete }) {
  const fullName   = `${user.firstName || ''} ${user.lastName || ''}`.trim() || 'უცნობი';
  const initials   = getInitials(fullName);
  const position   = user.position || 'დამოუკიდებელი';

  return (
    <div className="employee-card" data-id={user._id}>
      <div className="employee-header">
        <div className="employee-avatar">{initials}</div>
        <div className="employee-title">
          <h3>{fullName}</h3>
          <span className="employee-username">{position}</span>
        </div>
      </div>

      <ul className="employee-details">
        <li><strong>პოზიცია:</strong> <span className="employee-badge">{position}</span></li>
        {user.age !== undefined && <li><strong>ასაკი:</strong> {user.age}</li>}
        {user.email && (
          <li>
            <strong>ელ-ფოსტა:</strong>{' '}
            <a href={`mailto:${user.email}`}>{user.email}</a>
          </li>
        )}
      </ul>

      <div className="employee-actions">
        <button
          type="button"
          className="btn-delete-emp"
          title="თანამშრომლის წაშლა (HTTP DELETE)"
          onClick={() => onDelete(user._id)}
        >
          წაშლა (DELETE)
        </button>
      </div>
    </div>
  );
}

