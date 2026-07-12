import {
  DEFAULT_SEED,
  addTrialCounts,
  generationForPreset,
  ratiosEquivalent,
  runTrials,
  theoreticalCross,
} from './genetics.js';

export const STAGES = Object.freeze([
  Object.freeze({ id: 'setup', name: '设置亲本', action: '选择基因型' }),
  Object.freeze({ id: 'gametes', name: '形成配子', action: '观察分离' }),
  Object.freeze({ id: 'fertilization', name: '随机受精', action: '生成后代' }),
  Object.freeze({ id: 'evidence', name: '统计验证', action: '比较结果' }),
]);

export const PRESETS = Object.freeze({
  'p-to-f1': Object.freeze({ parentA: 'AA', parentB: 'aa', label: 'P→F₁' }),
  'f1-self-f2': Object.freeze({ parentA: 'Aa', parentB: 'Aa', label: 'F₁自交→F₂' }),
});

function emptyExperiment(parentA, parentB, preset = 'custom') {
  return {
    preset,
    generationLabel: generationForPreset(preset),
    parentA,
    parentB,
    stage: 0,
    playState: 'idle',
    predictionDraft: {
      genotype: ['', '', ''],
      phenotype: ['', ''],
    },
    prediction: null,
    predictionAssessment: null,
    predictionError: '',
    seed: DEFAULT_SEED,
    seedDraft: String(DEFAULT_SEED),
    rngState: DEFAULT_SEED,
    counts: { AA: 0, Aa: 0, aa: 0 },
    recentTrials: [],
    activeTrial: null,
    pendingTrials: null,
    pendingRngState: null,
    trialSerial: 0,
    sampleSize: 100,
    view: 'genotype',
    announcement: '已载入 F₁ 自交到 F₂ 课堂预设。',
  };
}

export function createInitialState() {
  return emptyExperiment('Aa', 'Aa', 'f1-self-f2');
}

function resetCurrentCross(state, overrides = {}) {
  return {
    ...emptyExperiment(
      overrides.parentA ?? state.parentA,
      overrides.parentB ?? state.parentB,
      overrides.preset ?? state.preset,
    ),
    view: overrides.view ?? state.view,
    sampleSize: overrides.sampleSize ?? state.sampleSize,
  };
}

export function experimentReducer(state, action) {
  switch (action.type) {
    case 'SET_PRESET': {
      const preset = PRESETS[action.preset];
      if (!preset) return state;
      return resetCurrentCross(state, {
        parentA: preset.parentA,
        parentB: preset.parentB,
        preset: action.preset,
      });
    }
    case 'SET_PARENT': {
      const key = action.parent === 'A' ? 'parentA' : 'parentB';
      return resetCurrentCross(state, {
        [key]: action.genotype,
        preset: 'custom',
      });
    }
    case 'SET_PREDICTION_DRAFT': {
      const values = [...state.predictionDraft[action.kind]];
      values[action.index] = action.value;
      return {
        ...state,
        predictionDraft: { ...state.predictionDraft, [action.kind]: values },
        predictionError: '',
      };
    }
    case 'RECORD_PREDICTION': {
      const genotype = state.predictionDraft.genotype.map(Number);
      const phenotype = state.predictionDraft.phenotype.map(Number);
      const genotypeValid = genotype.every((value) => Number.isFinite(value) && value >= 0) && genotype.some((value) => value > 0);
      const phenotypeValid = phenotype.every((value) => Number.isFinite(value) && value >= 0) && phenotype.some((value) => value > 0);
      if (!genotypeValid || !phenotypeValid) {
        return {
          ...state,
          predictionError: '请为两组比例填写非负数，并确保每组至少有一个数大于 0。',
          announcement: '预测尚未记录，请检查输入。',
        };
      }
      const theory = theoreticalCross(state.parentA, state.parentB);
      const assessment = {
        genotype: ratiosEquivalent(genotype, ['AA', 'Aa', 'aa'].map((key) => theory.genotype[key])),
        phenotype: ratiosEquivalent(phenotype, ['dominant', 'recessive'].map((key) => theory.phenotype[key])),
      };
      return {
        ...state,
        prediction: { genotype, phenotype },
        predictionAssessment: assessment,
        predictionError: '',
        announcement:
          assessment.genotype && assessment.phenotype
            ? '预测与理论推导吻合，现在可以运行随机受精实验。'
            : '预测已记录。请通过配子组合和随机实验继续检验。',
      };
    }
    case 'SET_STAGE': {
      const next = Math.max(0, Math.min(3, Number(action.stage)));
      if (next >= 2 && !state.prediction) {
        return {
          ...state,
          playState: 'paused',
          predictionError: '进入随机受精前，请先记录你的预测。',
          announcement: '流程暂停：请先记录预测。',
        };
      }
      return {
        ...state,
        stage: next,
        playState: action.keepPlaying ? state.playState : 'idle',
        announcement: `当前阶段：${STAGES[next].name}。`,
      };
    }
    case 'PLAY':
      return { ...state, playState: 'playing', announcement: '开始自动播放。' };
    case 'PAUSE':
      return { ...state, playState: 'paused', announcement: '已暂停，当前科学状态保持不变。' };
    case 'STOP':
      return { ...state, playState: 'idle' };
    case 'SET_SAMPLE_SIZE':
      return { ...state, sampleSize: Number(action.value) };
    case 'SET_VIEW':
      return { ...state, view: action.view };
    case 'SET_SEED_DRAFT':
      return { ...state, seedDraft: action.value };
    case 'APPLY_SEED': {
      const seed = Number(state.seedDraft);
      if (!Number.isInteger(seed) || seed < 0 || seed > 4294967295) {
        return { ...state, announcement: '实验种子必须是 0–4294967295 的整数。' };
      }
      return {
        ...state,
        seed,
        rngState: seed >>> 0,
        counts: { AA: 0, Aa: 0, aa: 0 },
        recentTrials: [],
        activeTrial: null,
        trialSerial: 0,
        announcement: `已应用实验种子 ${seed}；理论概率不变，观察样本已清空。`,
      };
    }
    case 'RUN_TRIALS': {
      if (!state.prediction) {
        return {
          ...state,
          predictionError: '请先记录预测，再运行实验。',
          announcement: '实验未运行：请先记录预测。',
        };
      }
      const count = Number(action.count);
      const result = runTrials(state.parentA, state.parentB, count, state.rngState, state.trialSerial + 1);
      return {
        ...state,
        stage: 2,
        playState: 'playing',
        activeTrial: result.trials[0],
        pendingTrials: result.trials,
        pendingRngState: result.rngState,
        announcement:
          count === 1
            ? `第 ${state.trialSerial + 1} 次受精：${result.trials[0].alleleFromA} 与 ${result.trials[0].alleleFromB} 结合，后代为 ${result.trials[0].genotype}。`
            : `已加入 ${count} 次随机受精。动线显示其中第 1 次代表性组合。`,
      };
    }
    case 'FINISH_ACTIVE_TRIAL': {
      const pendingTrials = state.pendingTrials || [];
      const nextSerial = state.trialSerial + pendingTrials.length;
      return {
        ...state,
        rngState: state.pendingRngState ?? state.rngState,
        counts: addTrialCounts(state.counts, pendingTrials),
        recentTrials: [...pendingTrials, ...state.recentTrials].slice(0, 12),
        activeTrial: null,
        pendingTrials: null,
        pendingRngState: null,
        trialSerial: nextSerial,
        stage: 3,
        playState: 'idle',
        announcement: `统计已更新，当前累计 ${nextSerial} 个后代。`,
      };
    }
    case 'RESET':
      return resetCurrentCross(state, { view: state.view, sampleSize: state.sampleSize });
    default:
      return state;
  }
}
