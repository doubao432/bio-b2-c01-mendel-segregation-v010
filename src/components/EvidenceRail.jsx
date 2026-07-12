import React from 'react';
import {
  phenotypeCounts,
  probabilityRatio,
  theoreticalCross,
} from '../core/genetics.js';
import { ChartIcon, CheckIcon, LockIcon, PlayIcon } from './Icons.jsx';

const GENOTYPE_KEYS = ['AA', 'Aa', 'aa'];
const PHENOTYPE_KEYS = ['dominant', 'recessive'];

function PredictionInputs({ kind, labels, values, onChange }) {
  return (
    <fieldset className="ratio-input-group">
      <legend>{kind === 'genotype' ? '预测基因型比' : '预测表型比'}</legend>
      <div className="ratio-inputs">
        {labels.map((label, index) => (
          <React.Fragment key={label}>
            <label>
              <span>{label}</span>
              <input
                type="number"
                min="0"
                step="1"
                inputMode="numeric"
                value={values[index]}
                onChange={(event) => onChange(kind, index, event.target.value)}
                aria-label={`${label}预测比例`}
                placeholder="0"
              />
            </label>
            {index < labels.length - 1 ? <span className="ratio-colon" aria-hidden="true">∶</span> : null}
          </React.Fragment>
        ))}
      </div>
    </fieldset>
  );
}

function PredictionPanel({ state, theory, dispatch }) {
  const genotypeRatio = probabilityRatio(GENOTYPE_KEYS.map((key) => theory.genotype[key]));
  const phenotypeRatio = probabilityRatio(PHENOTYPE_KEYS.map((key) => theory.phenotype[key]));
  return (
    <section id="prediction-panel" className="evidence-section prediction-panel" aria-labelledby="prediction-title">
      <div className="evidence-title">
        <span>2</span>
        <div>
          <h2 id="prediction-title">先记录预测</h2>
          <p>理论答案在记录前保持锁定</p>
        </div>
      </div>

      <PredictionInputs
        kind="genotype"
        labels={GENOTYPE_KEYS}
        values={state.predictionDraft.genotype}
        onChange={(kind, index, value) => dispatch({ type: 'SET_PREDICTION_DRAFT', kind, index, value })}
      />
      <PredictionInputs
        kind="phenotype"
        labels={['显性', '隐性']}
        values={state.predictionDraft.phenotype}
        onChange={(kind, index, value) => dispatch({ type: 'SET_PREDICTION_DRAFT', kind, index, value })}
      />

      {state.predictionError ? <p className="field-error" role="alert">{state.predictionError}</p> : null}
      <button type="button" className="primary-button prediction-button" onClick={() => dispatch({ type: 'RECORD_PREDICTION' })}>
        {state.prediction ? <CheckIcon /> : <ChartIcon />}
        {state.prediction ? '更新预测' : '记录预测'}
      </button>

      <div id="theoretical-distribution" className={`theory-reveal ${state.prediction ? 'is-unlocked' : 'is-locked'}`}>
        {state.prediction ? (
          <>
            <div className="theory-result-row">
              <span>理论基因型比</span>
              <strong>{genotypeRatio}</strong>
              <em className={state.predictionAssessment?.genotype ? 'is-correct' : 'needs-review'}>
                {state.predictionAssessment?.genotype ? '预测吻合' : '再核对'}
              </em>
            </div>
            <div className="theory-result-row">
              <span>理论表型比</span>
              <strong>{phenotypeRatio}</strong>
              <em className={state.predictionAssessment?.phenotype ? 'is-correct' : 'needs-review'}>
                {state.predictionAssessment?.phenotype ? '预测吻合' : '再核对'}
              </em>
            </div>
          </>
        ) : (
          <div className="locked-answer">
            <LockIcon />
            <span>填写两组比例并记录后，显示理论结果。</span>
          </div>
        )}
      </div>
    </section>
  );
}

function ExperimentControls({ state, dispatch }) {
  const disabled = !state.prediction || Boolean(state.activeTrial);
  return (
    <section className="evidence-section run-panel" aria-labelledby="run-title">
      <div className="evidence-title compact">
        <span>3</span>
        <div>
          <h2 id="run-title">运行随机受精</h2>
          <p>随机只从合法配子分布中抽样</p>
        </div>
      </div>
      <div className="run-buttons">
        <button type="button" className="secondary-button" disabled={disabled} onClick={() => dispatch({ type: 'RUN_TRIALS', count: 1 })}>
          <PlayIcon /> 运行 1 次
        </button>
        <button
          type="button"
          className="primary-button"
          disabled={disabled}
          onClick={() => dispatch({ type: 'RUN_TRIALS', count: state.sampleSize })}
        >
          <PlayIcon /> 运行 {state.sampleSize} 次
        </button>
      </div>

      <div className="experiment-settings">
        <label>
          <span>批量样本量</span>
          <select value={state.sampleSize} onChange={(event) => dispatch({ type: 'SET_SAMPLE_SIZE', value: event.target.value })}>
            {[10, 50, 100, 500, 1000].map((value) => <option key={value} value={value}>{value}</option>)}
          </select>
        </label>
        <label className="seed-setting">
          <span>实验种子</span>
          <span className="seed-input-row">
            <input
              type="number"
              min="0"
              max="4294967295"
              step="1"
              value={state.seedDraft}
              onChange={(event) => dispatch({ type: 'SET_SEED_DRAFT', value: event.target.value })}
            />
            <button type="button" onClick={() => dispatch({ type: 'APPLY_SEED' })} disabled={Boolean(state.activeTrial)}>应用</button>
          </span>
        </label>
      </div>
      <p className="run-note">批量运行一次性计算真实频数；动线只显示其中 1 条代表性受精组合。</p>
    </section>
  );
}

function EvidenceBar({ label, count, total, theory, color }) {
  const observed = total ? count / total : 0;
  return (
    <div className="evidence-bar-row">
      <div className="evidence-bar-label">
        <strong>{label}</strong>
        <span>{total ? `${(observed * 100).toFixed(1)}%（${count}）` : '0.0%（0）'}</span>
      </div>
      <div
        className="evidence-track"
        role="img"
        aria-label={`${label}，观察比例 ${(observed * 100).toFixed(1)}%，数量 ${count}，理论比例 ${(theory * 100).toFixed(1)}%`}
      >
        <span className="observed-fill" style={{ width: `${observed * 100}%`, backgroundColor: color }} />
        <span className="theory-marker" style={{ left: `${theory * 100}%` }} aria-hidden="true" />
      </div>
      <small>理论 {(theory * 100).toFixed(1)}%</small>
    </div>
  );
}

function StatisticsPanel({ state, theory, dispatch }) {
  const total = Object.values(state.counts).reduce((sum, count) => sum + count, 0);
  const observedPhenotypes = phenotypeCounts(state.counts);
  const genotypeItems = [
    { key: 'AA', label: 'AA', color: '#207a35' },
    { key: 'Aa', label: 'Aa', color: '#4d9a5d' },
    { key: 'aa', label: 'aa', color: '#d98b00' },
  ];
  const phenotypeItems = [
    { key: 'dominant', label: '显性', color: '#207a35' },
    { key: 'recessive', label: '隐性', color: '#d98b00' },
  ];
  const items = state.view === 'genotype' ? genotypeItems : phenotypeItems;
  const observed = state.view === 'genotype' ? state.counts : observedPhenotypes;
  const expected = state.view === 'genotype' ? theory.genotype : theory.phenotype;

  return (
    <section id="observed-distribution" className="evidence-section stats-panel" aria-labelledby="stats-title">
      <div className="evidence-title compact">
        <span>4</span>
        <div>
          <h2 id="stats-title">统计验证</h2>
          <p>观察值与理论概率并列</p>
        </div>
      </div>

      <div className="segmented stats-tabs" role="group" aria-label="统计视图">
        <button type="button" className={state.view === 'genotype' ? 'is-selected' : ''} aria-pressed={state.view === 'genotype'} onClick={() => dispatch({ type: 'SET_VIEW', view: 'genotype' })}>基因型比例</button>
        <button type="button" className={state.view === 'phenotype' ? 'is-selected' : ''} aria-pressed={state.view === 'phenotype'} onClick={() => dispatch({ type: 'SET_VIEW', view: 'phenotype' })}>表型比例</button>
      </div>

      <div className="chart-legend" aria-hidden="true">
        <span><i className="legend-observed" />观察比例（柱）</span>
        <span><i className="legend-theory" />理论比例（线）</span>
      </div>

      <div className={`evidence-bars ${!state.prediction ? 'is-locked' : ''}`}>
        {state.prediction ? (
          items.map((item) => (
            <EvidenceBar
              key={item.key}
              label={item.label}
              count={observed[item.key] || 0}
              total={total}
              theory={expected[item.key] || 0}
              color={item.color}
            />
          ))
        ) : (
          <div className="locked-answer stats-lock"><LockIcon /><span>记录预测后解锁统计对照。</span></div>
        )}
      </div>

      <div className="sample-total">
        <span>累计样本</span>
        <strong>{total}</strong>
        <span>个后代</span>
      </div>
      <p className="statistics-conclusion">
        {total === 0
          ? '尚无观察样本。理论概率来自配子组合，不来自动画。'
          : total < 50
            ? '样本仍较小，观察比例出现明显波动是正常的。'
            : '增加样本量通常使观察比例更接近理论值，但不保证恰好相等。'}
      </p>
    </section>
  );
}

export function EvidenceRail({ state, dispatch }) {
  const theory = theoreticalCross(state.parentA, state.parentB);
  return (
    <aside id="evidence-panel" className="evidence-rail" aria-label="预测与统计证据">
      <PredictionPanel state={state} theory={theory} dispatch={dispatch} />
      <ExperimentControls state={state} dispatch={dispatch} />
      <StatisticsPanel state={state} theory={theory} dispatch={dispatch} />
    </aside>
  );
}
