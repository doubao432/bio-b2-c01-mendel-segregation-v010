import React, { useEffect, useReducer, useState } from 'react';
import { AppHeader } from './components/AppHeader.jsx';
import { EvidenceRail } from './components/EvidenceRail.jsx';
import { InfoDialog } from './components/InfoDialog.jsx';
import { ParentRail } from './components/ParentRail.jsx';
import { ProcessWorkspace } from './components/ProcessWorkspace.jsx';
import { TeachingDock } from './components/TeachingDock.jsx';
import { STAGES, createInitialState, experimentReducer } from './core/experiment.js';

export default function App() {
  const [state, dispatch] = useReducer(experimentReducer, undefined, createInitialState);
  const [dialogMode, setDialogMode] = useState(null);

  useEffect(() => {
    if (state.playState !== 'playing' || state.activeTrial || dialogMode) return undefined;

    if (state.stage === 3) {
      dispatch({ type: 'STOP' });
      return undefined;
    }

    if (state.stage === 1 && !state.prediction) {
      const timer = window.setTimeout(() => dispatch({ type: 'SET_STAGE', stage: 2, keepPlaying: true }), 850);
      return () => window.clearTimeout(timer);
    }

    if (state.stage === 2) {
      if (state.trialSerial === 0) {
        dispatch({ type: 'RUN_TRIALS', count: 1 });
        return undefined;
      }
      const timer = window.setTimeout(() => dispatch({ type: 'SET_STAGE', stage: 3, keepPlaying: true }), 700);
      return () => window.clearTimeout(timer);
    }

    const timer = window.setTimeout(
      () => dispatch({ type: 'SET_STAGE', stage: state.stage + 1, keepPlaying: true }),
      850,
    );
    return () => window.clearTimeout(timer);
  }, [state.playState, state.stage, state.prediction, state.activeTrial, state.trialSerial, dialogMode]);

  useEffect(() => {
    const heading = document.getElementById('process-stage-title');
    if (heading) heading.focus({ preventScroll: true });
  }, [state.stage]);

  function handleNext() {
    if (state.stage === 2) {
      if (!state.prediction) {
        dispatch({ type: 'SET_STAGE', stage: 2 });
      } else if (state.trialSerial === 0) {
        dispatch({ type: 'RUN_TRIALS', count: 1 });
      } else {
        dispatch({ type: 'SET_STAGE', stage: 3 });
      }
      return;
    }
    dispatch({ type: 'SET_STAGE', stage: state.stage + 1 });
  }

  function handlePrevious() {
    dispatch({ type: 'SET_STAGE', stage: state.stage - 1 });
  }

  function handlePlayPause() {
    dispatch({ type: state.playState === 'playing' ? 'PAUSE' : 'PLAY' });
  }

  return (
    <div id="app-cross-experiment" className="app-shell">
      <AppHeader
        stages={STAGES}
        currentStage={state.stage}
        onReset={() => dispatch({ type: 'RESET' })}
        onOpenScience={() => {
          if (state.playState === 'playing') dispatch({ type: 'PAUSE' });
          setDialogMode('science');
        }}
        onOpenHelp={() => {
          if (state.playState === 'playing') dispatch({ type: 'PAUSE' });
          setDialogMode('help');
        }}
      />

      <div className="app-body">
        <ParentRail
          state={state}
          onPreset={(preset) => dispatch({ type: 'SET_PRESET', preset })}
          onParentChange={(parent, genotype) => dispatch({ type: 'SET_PARENT', parent, genotype })}
        />
        <ProcessWorkspace state={state} onFinishTrial={() => dispatch({ type: 'FINISH_ACTIVE_TRIAL' })} />
        <EvidenceRail state={state} dispatch={dispatch} />
      </div>

      <TeachingDock
        state={state}
        stages={STAGES}
        onPrevious={handlePrevious}
        onNext={handleNext}
        onPlayPause={handlePlayPause}
        onGoStage={(stage) => dispatch({ type: 'SET_STAGE', stage })}
      />

      <InfoDialog mode={dialogMode} onClose={() => setDialogMode(null)} />
      <div className="sr-only" aria-live="polite" aria-atomic="true">{state.announcement}</div>
    </div>
  );
}
