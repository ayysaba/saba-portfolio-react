/* SkillBar — ანიმირებული progress bar */
import React, { useEffect, useRef, useState } from 'react';

export default function SkillBar({ title, subtitle, value, description }) {
  const [animated, setAnimated] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setAnimated(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <li className="skill-item" ref={ref}>
      <div className="skill-header">
        <span className="skill-title">
          <strong>{title}</strong> — {subtitle}
        </span>
        <span className="skill-percent">{value}%</span>
      </div>
      <div className="skill-bar-track">
        <div
          className="skill-bar-fill"
          style={{ width: animated ? `${value}%` : '0%' }}
        />
      </div>
      <span className="skill-desc">{description}</span>
    </li>
  );
}
