export const GENOTYPES = Object.freeze(['AA', 'Aa', 'aa']);
export const PHENOTYPES = Object.freeze(['dominant', 'recessive']);
export const DEFAULT_SEED = 20260713;

export function gameteDistribution(genotype) {
  if (!GENOTYPES.includes(genotype)) {
    throw new TypeError(`不支持的亲本基因型：${genotype}`);
  }

  const counts = [...genotype].reduce((result, allele) => {
    result[allele] = (result[allele] || 0) + 1;
    return result;
  }, {});

  return ['A', 'a']
    .filter((allele) => counts[allele])
    .map((allele) => Object.freeze({ allele, probability: counts[allele] / 2 }));
}

export function normalizeGenotype(alleleFromA, alleleFromB) {
  if (!['A', 'a'].includes(alleleFromA) || !['A', 'a'].includes(alleleFromB)) {
    throw new TypeError('后代基因型必须由 A/a 两个合法配子组成。');
  }
  if (alleleFromA === 'A' && alleleFromB === 'A') return 'AA';
  if (alleleFromA === 'a' && alleleFromB === 'a') return 'aa';
  return 'Aa';
}

export function phenotypeOf(genotype) {
  if (!GENOTYPES.includes(genotype)) {
    throw new TypeError(`不支持的后代基因型：${genotype}`);
  }
  return genotype.includes('A') ? 'dominant' : 'recessive';
}

export function theoreticalCross(parentA, parentB) {
  const gametesA = gameteDistribution(parentA);
  const gametesB = gameteDistribution(parentB);
  const genotype = { AA: 0, Aa: 0, aa: 0 };
  const phenotype = { dominant: 0, recessive: 0 };
  const cells = [];

  for (const fromA of gametesA) {
    for (const fromB of gametesB) {
      const offspringGenotype = normalizeGenotype(fromA.allele, fromB.allele);
      const offspringPhenotype = phenotypeOf(offspringGenotype);
      const probability = fromA.probability * fromB.probability;
      genotype[offspringGenotype] += probability;
      phenotype[offspringPhenotype] += probability;
      cells.push(
        Object.freeze({
          alleleFromA: fromA.allele,
          alleleFromB: fromB.allele,
          genotype: offspringGenotype,
          phenotype: offspringPhenotype,
          probability,
        }),
      );
    }
  }

  return Object.freeze({
    parentA,
    parentB,
    gametesA,
    gametesB,
    cells: Object.freeze(cells),
    genotype: Object.freeze(genotype),
    phenotype: Object.freeze(phenotype),
  });
}

export function nextRandom(state) {
  const nextState = (Number(state) + 0x6d2b79f5) >>> 0;
  let value = nextState;
  value = Math.imul(value ^ (value >>> 15), value | 1);
  value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
  value = ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  return Object.freeze({ state: nextState, value });
}

export function sampleGamete(distribution, randomValue) {
  if (!Array.isArray(distribution) || distribution.length === 0) {
    throw new TypeError('配子分布不能为空。');
  }
  if (!(randomValue >= 0 && randomValue < 1)) {
    throw new RangeError('随机数必须位于 [0, 1)。');
  }

  let cumulative = 0;
  for (const item of distribution) {
    cumulative += item.probability;
    if (randomValue < cumulative) return item.allele;
  }
  return distribution.at(-1).allele;
}

export function runTrials(parentA, parentB, count, rngState = DEFAULT_SEED, firstTrialId = 1) {
  if (!Number.isInteger(count) || count < 1 || count > 10000) {
    throw new RangeError('trial 数必须是 1–10000 的整数。');
  }

  const theory = theoreticalCross(parentA, parentB);
  const trials = [];
  let state = Number(rngState) >>> 0;

  for (let index = 0; index < count; index += 1) {
    const rngBefore = state;
    const randomA = nextRandom(state);
    const randomB = nextRandom(randomA.state);
    state = randomB.state;
    const alleleFromA = sampleGamete(theory.gametesA, randomA.value);
    const alleleFromB = sampleGamete(theory.gametesB, randomB.value);
    const genotype = normalizeGenotype(alleleFromA, alleleFromB);
    trials.push(
      Object.freeze({
        trialId: firstTrialId + index,
        alleleFromA,
        alleleFromB,
        genotype,
        phenotype: phenotypeOf(genotype),
        rngBefore,
        rngAfter: state,
      }),
    );
  }

  return Object.freeze({ trials: Object.freeze(trials), rngState: state });
}

export function addTrialCounts(counts, trials) {
  const next = { AA: counts.AA || 0, Aa: counts.Aa || 0, aa: counts.aa || 0 };
  for (const trial of trials) next[trial.genotype] += 1;
  return next;
}

export function phenotypeCounts(genotypeCounts) {
  return {
    dominant: (genotypeCounts.AA || 0) + (genotypeCounts.Aa || 0),
    recessive: genotypeCounts.aa || 0,
  };
}

export function normalizeRatio(values) {
  if (!Array.isArray(values) || values.length === 0) return null;
  const numeric = values.map(Number);
  if (numeric.some((value) => !Number.isFinite(value) || value < 0)) return null;
  const total = numeric.reduce((sum, value) => sum + value, 0);
  if (total <= 0) return null;
  return numeric.map((value) => value / total);
}

export function ratiosEquivalent(values, probabilities, tolerance = 1e-9) {
  const normalized = normalizeRatio(values);
  if (!normalized || normalized.length !== probabilities.length) return false;
  return normalized.every((value, index) => Math.abs(value - probabilities[index]) <= tolerance);
}

function greatestCommonDivisor(a, b) {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y) [x, y] = [y, x % y];
  return x || 1;
}

export function probabilityRatio(probabilities) {
  const scaled = probabilities.map((value) => Math.round(value * 4));
  const nonZero = scaled.filter(Boolean);
  const divisor = nonZero.reduce((current, value) => greatestCommonDivisor(current, value), nonZero[0] || 1);
  return scaled.map((value) => value / divisor).join('∶');
}

export function generationForPreset(preset) {
  if (preset === 'p-to-f1') return 'F₁';
  if (preset === 'f1-self-f2') return 'F₂';
  return '后代';
}
