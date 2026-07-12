import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_SEED,
  GENOTYPES,
  addTrialCounts,
  gameteDistribution,
  generationForPreset,
  normalizeGenotype,
  phenotypeCounts,
  probabilityRatio,
  ratiosEquivalent,
  runTrials,
  theoreticalCross,
} from '../src/core/genetics.js';
import { createInitialState, experimentReducer } from '../src/core/experiment.js';

const EPSILON = 1e-12;

test('AA/Aa/aa 形成合法配子分布且概率和为 1', () => {
  assert.deepEqual(gameteDistribution('AA'), [{ allele: 'A', probability: 1 }]);
  assert.deepEqual(gameteDistribution('Aa'), [
    { allele: 'A', probability: 0.5 },
    { allele: 'a', probability: 0.5 },
  ]);
  assert.deepEqual(gameteDistribution('aa'), [{ allele: 'a', probability: 1 }]);
  for (const genotype of GENOTYPES) {
    const total = gameteDistribution(genotype).reduce((sum, item) => sum + item.probability, 0);
    assert.ok(Math.abs(total - 1) < EPSILON);
  }
});

test('九种单基因杂交的方格与理论分布守恒', () => {
  for (const parentA of GENOTYPES) {
    for (const parentB of GENOTYPES) {
      const theory = theoreticalCross(parentA, parentB);
      assert.ok(Math.abs(Object.values(theory.genotype).reduce((a, b) => a + b, 0) - 1) < EPSILON);
      assert.ok(Math.abs(Object.values(theory.phenotype).reduce((a, b) => a + b, 0) - 1) < EPSILON);
      assert.ok(Math.abs(theory.cells.reduce((sum, cell) => sum + cell.probability, 0) - 1) < EPSILON);
      assert.equal(theory.cells.length, theory.gametesA.length * theory.gametesB.length);
    }
  }
});

test('AA × aa 的后代全部为 Aa', () => {
  assert.deepEqual(theoreticalCross('AA', 'aa').genotype, { AA: 0, Aa: 1, aa: 0 });
});

test('Aa × Aa 的理论基因型比为 1:2:1，完全显性表型比为 3:1', () => {
  const theory = theoreticalCross('Aa', 'Aa');
  assert.deepEqual(theory.genotype, { AA: 0.25, Aa: 0.5, aa: 0.25 });
  assert.deepEqual(theory.phenotype, { dominant: 0.75, recessive: 0.25 });
  assert.equal(probabilityRatio(['AA', 'Aa', 'aa'].map((key) => theory.genotype[key])), '1∶2∶1');
  assert.equal(probabilityRatio(['dominant', 'recessive'].map((key) => theory.phenotype[key])), '3∶1');
});

test('基因型规范化与 trial identity 一致', () => {
  assert.equal(normalizeGenotype('A', 'a'), 'Aa');
  assert.equal(normalizeGenotype('a', 'A'), 'Aa');
  const { trials } = runTrials('Aa', 'Aa', 100, DEFAULT_SEED, 1);
  for (const trial of trials) {
    assert.equal(trial.genotype, normalizeGenotype(trial.alleleFromA, trial.alleleFromB));
    assert.equal(trial.phenotype, trial.genotype === 'aa' ? 'recessive' : 'dominant');
  }
});

test('固定亲本和种子生成相同随机 trial 序列', () => {
  const first = runTrials('Aa', 'Aa', 50, DEFAULT_SEED, 1);
  const second = runTrials('Aa', 'Aa', 50, DEFAULT_SEED, 1);
  assert.deepEqual(first, second);
});

test('批量计数增量精确等于样本量，表型汇总同源', () => {
  const { trials } = runTrials('Aa', 'Aa', 500, DEFAULT_SEED, 1);
  const counts = addTrialCounts({ AA: 0, Aa: 0, aa: 0 }, trials);
  assert.equal(Object.values(counts).reduce((sum, value) => sum + value, 0), 500);
  const phenotypes = phenotypeCounts(counts);
  assert.equal(phenotypes.dominant + phenotypes.recessive, 500);
  assert.equal(phenotypes.dominant, counts.AA + counts.Aa);
});

test('比例等价按归一化判断而非死记整数', () => {
  assert.equal(ratiosEquivalent([2, 4, 2], [0.25, 0.5, 0.25]), true);
  assert.equal(ratiosEquivalent([3, 1], [0.75, 0.25]), true);
  assert.equal(ratiosEquivalent([1, 1, 1], [0.25, 0.5, 0.25]), false);
  assert.equal(ratiosEquivalent([0, 0], [0.75, 0.25]), false);
});

test('F₁/F₂ 只属于明确预设，自定义只称后代', () => {
  assert.equal(generationForPreset('p-to-f1'), 'F₁');
  assert.equal(generationForPreset('f1-self-f2'), 'F₂');
  assert.equal(generationForPreset('custom'), '后代');
});

test('实验 reducer 在运行后复位到同一科学基线', () => {
  const baseline = createInitialState();
  let state = baseline;
  for (const [kind, values] of Object.entries({ genotype: ['1', '2', '1'], phenotype: ['3', '1'] })) {
    values.forEach((value, index) => {
      state = experimentReducer(state, { type: 'SET_PREDICTION_DRAFT', kind, index, value });
    });
  }
  state = experimentReducer(state, { type: 'RECORD_PREDICTION' });
  state = experimentReducer(state, { type: 'RUN_TRIALS', count: 100 });
  assert.equal(Object.values(state.counts).reduce((sum, value) => sum + value, 0), 0);
  assert.equal(state.pendingTrials.length, 100);
  state = experimentReducer(state, { type: 'FINISH_ACTIVE_TRIAL' });
  assert.equal(Object.values(state.counts).reduce((sum, value) => sum + value, 0), 100);
  state = experimentReducer(state, { type: 'RESET' });
  assert.deepEqual(state, baseline);
});

test('切换统计视图不改变 trial、计数或随机状态', () => {
  let state = createInitialState();
  for (const [kind, values] of Object.entries({ genotype: ['1', '2', '1'], phenotype: ['3', '1'] })) {
    values.forEach((value, index) => {
      state = experimentReducer(state, { type: 'SET_PREDICTION_DRAFT', kind, index, value });
    });
  }
  state = experimentReducer(state, { type: 'RECORD_PREDICTION' });
  state = experimentReducer(state, { type: 'RUN_TRIALS', count: 10 });
  state = experimentReducer(state, { type: 'FINISH_ACTIVE_TRIAL' });
  const before = { counts: state.counts, recentTrials: state.recentTrials, rngState: state.rngState };
  state = experimentReducer(state, { type: 'SET_VIEW', view: 'phenotype' });
  assert.deepEqual({ counts: state.counts, recentTrials: state.recentTrials, rngState: state.rngState }, before);
});
