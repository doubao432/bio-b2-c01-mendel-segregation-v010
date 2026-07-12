import React from 'react';
import { GENOTYPES, gameteDistribution } from '../core/genetics.js';
import { AlleleToken, GenotypeCapsule } from './AlleleToken.jsx';

function ParentControl({ label, parentKey, genotype, onChange, disabled }) {
  const gametes = gameteDistribution(genotype);
  return (
    <section className="parent-control" aria-labelledby={`${parentKey}-title`}>
      <div className="section-heading-row">
        <h3 id={`${parentKey}-title`}>{label}</h3>
        <span className="state-note">{genotype === 'Aa' ? '杂合' : '纯合'}</span>
      </div>
      <div className="segmented genotype-segments" role="group" aria-label={`${label}基因型`}>
        {GENOTYPES.map((option) => (
          <button
            key={option}
            type="button"
            className={option === genotype ? 'is-selected' : ''}
            aria-pressed={option === genotype}
            onClick={() => onChange(parentKey, option)}
            disabled={disabled}
          >
            {option}
          </button>
        ))}
      </div>
      <GenotypeCapsule genotype={genotype} id={`parent-${parentKey.toLowerCase()}-genotype`} />
      <p className="parent-gamete-summary">
        配子：{gametes.map((item) => `${item.allele} ${Math.round(item.probability * 100)}%`).join('，')}
      </p>
    </section>
  );
}

export function ParentRail({ state, onPreset, onParentChange }) {
  const disabled = Boolean(state.activeTrial);
  return (
    <aside className="parent-rail" aria-labelledby="parent-rail-title">
      <div className="rail-title-row">
        <span className="rail-index">1</span>
        <div>
          <h2 id="parent-rail-title">设置亲本</h2>
          <p>先确定本次杂交条件</p>
        </div>
      </div>

      <div className="preset-control" role="group" aria-label="课堂预设">
        <button
          type="button"
          className={state.preset === 'p-to-f1' ? 'is-selected' : ''}
          aria-pressed={state.preset === 'p-to-f1'}
          onClick={() => onPreset('p-to-f1')}
          disabled={disabled}
        >
          P→F₁
          <small>AA × aa</small>
        </button>
        <button
          type="button"
          className={state.preset === 'f1-self-f2' ? 'is-selected' : ''}
          aria-pressed={state.preset === 'f1-self-f2'}
          onClick={() => onPreset('f1-self-f2')}
          disabled={disabled}
        >
          F₁自交→F₂
          <small>Aa × Aa</small>
        </button>
      </div>
      {state.preset === 'custom' ? <p className="custom-state-label">当前：自定义杂交（后代）</p> : null}

      <ParentControl
        label="亲本 A"
        parentKey="A"
        genotype={state.parentA}
        onChange={onParentChange}
        disabled={disabled}
      />
      <ParentControl
        label="亲本 B"
        parentKey="B"
        genotype={state.parentB}
        onChange={onParentChange}
        disabled={disabled}
      />

      <section className="model-assumption" aria-labelledby="assumption-title">
        <h3 id="assumption-title">本模型条件</h3>
        <p><strong>完全显性：</strong>A 为显性遗传因子，a 为隐性遗传因子。</p>
        <p>这是本节课堂预设，不代表所有性状。</p>
      </section>

      <section className="allele-legend" aria-labelledby="legend-title">
        <h3 id="legend-title">符号与颜色</h3>
        <div><AlleleToken allele="A" size="small" /> <span><strong>A</strong> 显性遗传因子（绿色编码）</span></div>
        <div><AlleleToken allele="a" size="small" /> <span><strong>a</strong> 隐性遗传因子（金色编码）</span></div>
        <p>颜色只用于区分，不是真实颜色。</p>
      </section>
    </aside>
  );
}
