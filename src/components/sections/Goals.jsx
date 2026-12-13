/* Goals სექცია — სასწავლო მიზნები */
import React from 'react';
import SectionCard from '../ui/SectionCard';
import { goals, learningTable } from '../../data/portfolioData';

export default function Goals() {
  return (
    <SectionCard id="goals" title="სასწავლო მიზნები">
      {goals.map((group, gi) => (
        <div key={gi} style={{ marginBottom: '20px' }}>
          <h3>{group.category}</h3>
          <ul>
            {group.items.map((item, ii) => (
              <li key={ii} style={{ marginBottom: '6px' }}>
                {item.done ? '✅' : '📋'} {item.text}
              </li>
            ))}
          </ul>
        </div>
      ))}

      <div className="table-container">
        <table>
          <caption>სასწავლო გეგმა და რესურსები</caption>
          <thead>
            <tr>
              <th>თემა</th>
              <th>რესურსი</th>
              <th>სტატუსი</th>
            </tr>
          </thead>
          <tbody>
            {learningTable.map((row, i) => (
              <tr key={i}>
                <td>{row.topic}</td>
                <td>{row.resource}</td>
                <td>{row.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </SectionCard>
  );
}

