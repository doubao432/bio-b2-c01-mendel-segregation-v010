import React from 'react';
import { BookIcon, HelpIcon, LeafIcon, ResetIcon } from './Icons.jsx';

export function AppHeader({ stages, currentStage, onReset, onOpenScience, onOpenHelp }) {
  return (
    <header className="app-header">
      <div className="brand-lockup">
        <span className="brand-mark" aria-hidden="true">
          <LeafIcon size={32} />
        </span>
        <h1>分离定律实验室</h1>
      </div>

      <nav className="header-steps" aria-label="实验流程">
        {stages.map((stage, index) => (
          <div
            key={stage.id}
            className={`header-step ${index === currentStage ? 'is-current' : ''} ${index < currentStage ? 'is-complete' : ''}`}
            aria-current={index === currentStage ? 'step' : undefined}
          >
            <span>{index + 1}</span>
            <strong>{stage.name}</strong>
          </div>
        ))}
      </nav>

      <div className="header-actions">
        <button type="button" className="icon-text-button" aria-label="复位模拟器" onClick={onReset}>
          <ResetIcon />
          <span>复位</span>
        </button>
        <button type="button" className="icon-text-button" aria-label="查看科学依据" onClick={onOpenScience}>
          <BookIcon />
          <span>科学依据</span>
        </button>
        <button type="button" className="icon-text-button" aria-label="打开使用帮助" onClick={onOpenHelp}>
          <HelpIcon />
          <span>帮助</span>
        </button>
      </div>
    </header>
  );
}
