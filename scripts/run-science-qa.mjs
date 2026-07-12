import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  DEFAULT_SEED,
  GENOTYPES,
  addTrialCounts,
  gameteDistribution,
  generationForPreset,
  normalizeGenotype,
  phenotypeCounts,
  ratiosEquivalent,
  runTrials,
  theoreticalCross,
} from '../src/core/genetics.js';
import { createInitialState, experimentReducer } from '../src/core/experiment.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const results = [];

function check(id, name, assertion, evidence = {}) {
  try {
    const value = assertion();
    if (value === false) throw new Error('assertion returned false');
    results.push({ id, name, status: 'passed', evidence });
  } catch (error) {
    results.push({ id, name, status: 'failed', error: error.message, evidence });
  }
}

const epsilon = 1e-12;

check('SCI-001', 'AA/Aa/aa 配子分布合法且概率守恒', () =>
  GENOTYPES.every((genotype) => {
    const distribution = gameteDistribution(genotype);
    return distribution.every((item) => ['A', 'a'].includes(item.allele)) &&
      Math.abs(distribution.reduce((sum, item) => sum + item.probability, 0) - 1) < epsilon;
  }), { genotypes: GENOTYPES });

const crossAudit = [];
for (const parentA of GENOTYPES) {
  for (const parentB of GENOTYPES) {
    const theory = theoreticalCross(parentA, parentB);
    crossAudit.push({
      cross: `${parentA}×${parentB}`,
      gameteTypes: [theory.gametesA.length, theory.gametesB.length],
      genotype: theory.genotype,
      phenotype: theory.phenotype,
      genotypeSum: Object.values(theory.genotype).reduce((sum, value) => sum + value, 0),
      phenotypeSum: Object.values(theory.phenotype).reduce((sum, value) => sum + value, 0),
    });
  }
}

check('SCI-002', '九种亲本组合理论概率守恒', () =>
  crossAudit.every((item) => Math.abs(item.genotypeSum - 1) < epsilon && Math.abs(item.phenotypeSum - 1) < epsilon),
{ crosses: crossAudit });

check('SCI-003', 'AA×aa 后代全部为 Aa', () => {
  const result = theoreticalCross('AA', 'aa').genotype;
  return result.AA === 0 && result.Aa === 1 && result.aa === 0;
});

check('SCI-004', 'Aa×Aa 基因型 1:2:1、完全显性表型 3:1', () => {
  const result = theoreticalCross('Aa', 'Aa');
  return result.genotype.AA === 0.25 && result.genotype.Aa === 0.5 && result.genotype.aa === 0.25 &&
    result.phenotype.dominant === 0.75 && result.phenotype.recessive === 0.25;
});

check('SCI-005', 'Punnett 单元格聚合与理论汇总一致', () => crossAudit.every(({ cross }) => {
  const [parentA, parentB] = cross.split('×');
  const theory = theoreticalCross(parentA, parentB);
  const aggregated = { AA: 0, Aa: 0, aa: 0 };
  theory.cells.forEach((cell) => { aggregated[cell.genotype] += cell.probability; });
  return GENOTYPES.every((key) => Math.abs(aggregated[key] - theory.genotype[key]) < epsilon);
}));

check('SCI-006', '世代标签只绑定明确预设', () =>
  generationForPreset('p-to-f1') === 'F₁' &&
  generationForPreset('f1-self-f2') === 'F₂' &&
  generationForPreset('custom') === '后代');

const firstSequence = runTrials('Aa', 'Aa', 100, DEFAULT_SEED, 1);
const secondSequence = runTrials('Aa', 'Aa', 100, DEFAULT_SEED, 1);
check('STAT-001', '固定种子可复现', () => JSON.stringify(firstSequence) === JSON.stringify(secondSequence), {
  seed: DEFAULT_SEED,
  firstTen: firstSequence.trials.slice(0, 10).map((trial) => trial.genotype),
});

check('STAT-002', '每个 trial 配子来源、基因型和表型 identity 一致', () =>
  firstSequence.trials.every((trial) =>
    trial.genotype === normalizeGenotype(trial.alleleFromA, trial.alleleFromB) &&
    trial.phenotype === (trial.genotype === 'aa' ? 'recessive' : 'dominant')));

check('STAT-003', '批量 trial 计数与表型同源', () => {
  const counts = addTrialCounts({ AA: 0, Aa: 0, aa: 0 }, firstSequence.trials);
  const phenotypes = phenotypeCounts(counts);
  return Object.values(counts).reduce((sum, value) => sum + value, 0) === 100 &&
    phenotypes.dominant + phenotypes.recessive === 100;
}, { sampleSize: 100 });

check('PRED-001', '比例归一化门禁接受等价比并拒绝错误比', () =>
  ratiosEquivalent([2, 4, 2], [0.25, 0.5, 0.25]) &&
  ratiosEquivalent([3, 1], [0.75, 0.25]) &&
  !ratiosEquivalent([1, 1, 1], [0.25, 0.5, 0.25]));

check('STATE-001', '运行后复位回到同一基线', () => {
  const baseline = createInitialState();
  let state = baseline;
  const prediction = { genotype: ['1', '2', '1'], phenotype: ['3', '1'] };
  for (const [kind, values] of Object.entries(prediction)) {
    values.forEach((value, index) => { state = experimentReducer(state, { type: 'SET_PREDICTION_DRAFT', kind, index, value }); });
  }
  state = experimentReducer(state, { type: 'RECORD_PREDICTION' });
  state = experimentReducer(state, { type: 'RUN_TRIALS', count: 100 });
  if (Object.values(state.counts).reduce((sum, value) => sum + value, 0) !== 0) return false;
  state = experimentReducer(state, { type: 'FINISH_ACTIVE_TRIAL' });
  state = experimentReducer(state, { type: 'RESET' });
  return JSON.stringify(state) === JSON.stringify(baseline);
});

const failed = results.filter((item) => item.status === 'failed');
const report = {
  project_id: 'bio-b2-c01-mendel-segregation',
  version: '0.1.0',
  generated_at: new Date().toISOString(),
  suite: 'science-and-state-machine',
  total: results.length,
  passed: results.length - failed.length,
  failed: failed.length,
  valid: failed.length === 0,
  results,
};

const output = path.join(root, 'qa', 'reports', 'unit-tests.json');
fs.mkdirSync(path.dirname(output), { recursive: true });
fs.writeFileSync(output, `${JSON.stringify(report, null, 2)}\n`, 'utf8');
console.log(JSON.stringify(report, null, 2));
if (failed.length) process.exitCode = 1;
