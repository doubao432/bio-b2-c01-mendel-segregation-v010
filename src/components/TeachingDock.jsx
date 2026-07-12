import React from 'react';
import { CheckIcon, PauseIcon, PlayIcon, StepBackIcon, StepForwardIcon } from './Icons.jsx';

function stageConclusion(state) {
  if (state.stage === 0) return '先设定亲本基因型，并写下你对后代比例的预测。';
  if (state.stage === 1) return '成对遗传因子随配子形成而分离，每个配子只得到其中一个。';
  if (state.stage === 2) return '受精时，来自两个亲本的配子随机结合成后代基因型。';
  if (state.trialSerial === 0) return '运行随机受精实验，再比较观察比例与理论概率。';
  return '理论概率描述长期期望；有限样本的观察比例可以出现随机偏差。';
}

export function TeachingDock({ state, stages, onPrevious, onNext, onPlayPause, onGoStage }) {
  const isPlaying = state.playState === 'playing';
  return (
    <footer className="teaching-dock">
      <div className="playback-controls" aria-label="过程播放控制">
        <button type="button" className="secondary-button" onClick={onPrevious} disabled={state.stage === 0 || Boolean(state.activeTrial)}>
          <StepBackIcon />
          上一步
        </button>
        <button type="button" className="play-button" onClick={onPlayPause}>
          {isPlaying ? <PauseIcon /> : <PlayIcon />}
          {isPlaying ? '暂停' : state.playState === 'paused' ? '继续' : '播放'}
        </button>
        <button type="button" className="secondary-button" onClick={onNext} disabled={state.stage === 3 || Boolean(state.activeTrial)}>
          下一步
          <StepForwardIcon />
        </button>
      </div>

      <nav id="stage-timeline" className="stage-timeline" aria-label="四阶段时间轴">
        {stages.map((stage, index) => (
          <button
            key={stage.id}
            type="button"
            className={`${index === state.stage ? 'is-current' : ''} ${index < state.stage ? 'is-complete' : ''}`}
            aria-current={index === state.stage ? 'step' : undefined}
            onClick={() => onGoStage(index)}
            disabled={Boolean(state.activeTrial)}
          >
            <span>{index < state.stage ? <CheckIcon size={18} /> : index + 1}</span>
            <strong>{stage.name}</strong>
            <small>{stage.action}</small>
          </button>
        ))}
      </nav>

      <div className="teaching-conclusion" aria-live="polite">
        <span className="conclusion-check" aria-hidden="true"><CheckIcon size={26} /></span>
        <div>
          <strong>当前结论</strong>
          <p>{stageConclusion(state)}</p>
        </div>
      </div>
    </footer>
  );
}
