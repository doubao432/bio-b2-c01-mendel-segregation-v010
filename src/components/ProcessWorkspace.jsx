import React from 'react';
import { probabilityRatio, theoreticalCross } from '../core/genetics.js';
import { AlleleToken, GenotypeCapsule, GenotypeInline } from './AlleleToken.jsx';

function GametePool({ id, label, genotype, gametes, active, side }) {
  return (
    <section id={id} className={`gamete-pool gamete-pool-${side} ${active ? 'is-active' : ''}`} aria-label={`${label}配子池`}>
      <div className="gamete-source">
        <span>{label}</span>
        <GenotypeCapsule genotype={genotype} compact />
      </div>
      <div className="separation-arrow" aria-hidden="true">
        <span />
      </div>
      <h3>形成配子</h3>
      <div className="gamete-types">
        {gametes.map((item) => (
          <div key={item.allele} className="gamete-type">
            <AlleleToken allele={item.allele} />
            <strong>{Math.round(item.probability * 100)}%</strong>
          </div>
        ))}
      </div>
    </section>
  );
}

function PunnettGrid({ theory, activeTrial }) {
  const columns = theory.gametesB.length;
  const gridStyle = { '--punnett-columns': columns };
  return (
    <section id="punnett-grid" className="punnett-section" aria-labelledby="punnett-title">
      <div className="punnett-title-row">
        <div>
          <p className="eyeline">每一格 = 两个配子概率的乘积</p>
          <h3 id="punnett-title">动态 Punnett 方格</h3>
        </div>
        <span className="ratio-summary">
          基因型理论比：{probabilityRatio(['AA', 'Aa', 'aa'].map((key) => theory.genotype[key]))}
        </span>
      </div>

      <div className="punnett-grid" style={gridStyle} role="grid" aria-label="亲本配子组合与后代概率">
        <div className="punnett-corner" aria-hidden="true">
          <span>B 配子 →</span>
          <span>A 配子 ↓</span>
        </div>
        {theory.gametesB.map((gamete) => (
          <div key={`column-${gamete.allele}`} className="punnett-header" role="columnheader">
            <AlleleToken allele={gamete.allele} size="small" />
            <span>{Math.round(gamete.probability * 100)}%</span>
          </div>
        ))}

        {theory.gametesA.flatMap((gameteA) => {
          const row = [
            <div key={`row-${gameteA.allele}`} className="punnett-header punnett-row-header" role="rowheader">
              <AlleleToken allele={gameteA.allele} size="small" />
              <span>{Math.round(gameteA.probability * 100)}%</span>
            </div>,
          ];
          for (const gameteB of theory.gametesB) {
            const cell = theory.cells.find(
              (item) => item.alleleFromA === gameteA.allele && item.alleleFromB === gameteB.allele,
            );
            const isActive =
              activeTrial &&
              activeTrial.alleleFromA === gameteA.allele &&
              activeTrial.alleleFromB === gameteB.allele;
            row.push(
              <div
                key={`${gameteA.allele}-${gameteB.allele}`}
                className={`punnett-cell ${isActive ? 'is-active' : ''}`}
                role="gridcell"
                tabIndex="0"
                aria-label={`亲本 A 配子 ${gameteA.allele} 与亲本 B 配子 ${gameteB.allele}，后代 ${cell.genotype}，概率 ${Math.round(cell.probability * 100)}%`}
              >
                <GenotypeInline genotype={cell.genotype} />
                <span className="cell-origin">{gameteA.allele} × {gameteB.allele}</span>
                <strong>{Math.round(cell.probability * 100)}%</strong>
              </div>,
            );
          }
          return row;
        })}
      </div>
      <p className="punnett-note">
        方格只列“不同的配子类型”；纯合亲本只有一种配子，因此不会重复画成两种。
      </p>
    </section>
  );
}

function FertilizationMotion({ trial, playState, onFinish }) {
  if (!trial) {
    return (
      <div id="fertilization-trial" className="fertilization-empty">
        <span>记录预测后，运行一次随机受精</span>
      </div>
    );
  }
  const animationState = playState === 'paused' ? 'paused' : 'running';
  return (
    <div
      id="fertilization-trial"
      className="fertilization-motion"
      aria-label={`第 ${trial.trialId} 次受精，${trial.alleleFromA} 与 ${trial.alleleFromB} 结合为 ${trial.genotype}`}
    >
      <svg className="motion-paths" viewBox="0 0 600 150" preserveAspectRatio="none" aria-hidden="true">
        <path d="M70 24 C170 24, 190 124, 300 124" />
        <path d="M530 24 C430 24, 410 124, 300 124" />
      </svg>
      <AlleleToken
        key={`A-${trial.trialId}`}
        allele={trial.alleleFromA}
        size="medium"
        className="motion-allele motion-from-a"
        style={{ animationPlayState: animationState }}
      />
      <AlleleToken
        key={`B-${trial.trialId}`}
        allele={trial.alleleFromB}
        size="medium"
        className="motion-allele motion-from-b"
        style={{ animationPlayState: animationState }}
        onAnimationEnd={onFinish}
      />
      <div className="motion-result">
        <span>第 {trial.trialId} 次</span>
        <strong>{trial.genotype}</strong>
      </div>
    </div>
  );
}

function RecentOffspring({ trials }) {
  return (
    <section id="recent-offspring" className="recent-offspring" aria-labelledby="recent-title">
      <div className="section-heading-row">
        <div>
          <p className="eyeline">按产生顺序 · 最多显示 12 个</p>
          <h3 id="recent-title">最近后代</h3>
        </div>
        <span>{trials.length ? `最近 ${trials.length} 个` : '等待实验'}</span>
      </div>
      <div className="offspring-strip">
        {trials.length ? (
          trials.map((trial) => (
            <article key={trial.trialId} className="offspring-item" aria-label={`第 ${trial.trialId} 次后代 ${trial.genotype}`}>
              <span className="trial-number">#{trial.trialId}</span>
              <GenotypeInline genotype={trial.genotype} />
              <small>{trial.alleleFromA} + {trial.alleleFromB}</small>
            </article>
          ))
        ) : (
          <div className="offspring-empty">运行实验后，每个后代都会保留双亲配子来源。</div>
        )}
      </div>
    </section>
  );
}

export function ProcessWorkspace({ state, onFinishTrial }) {
  const theory = theoreticalCross(state.parentA, state.parentB);
  const stageDescriptions = [
    '双亲各有一对遗传因子。先判断它们可能形成哪些配子。',
    '成对遗传因子随配子形成而分离，每个配子只得到一个。',
    '来自两个亲本的配子随机结合，动画只呈现已经确定的抽样结果。',
    '把有限样本的观察比例与 Punnett 方格给出的理论概率并列比较。',
  ];

  return (
    <main className={`process-workspace stage-${state.stage}`} aria-labelledby="process-stage-title">
      <div className="process-heading">
        <div>
          <span className="generation-label">{state.generationLabel}</span>
          <h2 id="process-stage-title" tabIndex="-1">
            {['设置亲本', '形成配子', '随机受精', '统计验证'][state.stage]}
          </h2>
        </div>
        <p>{stageDescriptions[state.stage]}</p>
      </div>

      <div className="gamete-layout">
        <GametePool
          id="gamete-pool-a"
          label="亲本 A"
          genotype={state.parentA}
          gametes={theory.gametesA}
          active={state.stage >= 1}
          side="a"
        />
        <div className="cross-symbol" aria-label="杂交">
          ×
        </div>
        <GametePool
          id="gamete-pool-b"
          label="亲本 B"
          genotype={state.parentB}
          gametes={theory.gametesB}
          active={state.stage >= 1}
          side="b"
        />
      </div>

      <FertilizationMotion trial={state.activeTrial} playState={state.playState} onFinish={onFinishTrial} />
      <PunnettGrid theory={theory} activeTrial={state.activeTrial} />
      <RecentOffspring trials={state.recentTrials} />
    </main>
  );
}
