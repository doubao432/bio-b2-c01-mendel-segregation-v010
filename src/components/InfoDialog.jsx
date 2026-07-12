import React, { useEffect, useRef } from 'react';
import { CloseIcon } from './Icons.jsx';

const scienceSources = [
  ['OpenStax Biology 2e：Laws of Inheritance', 'https://openstax.org/books/biology-2e/pages/12-3-laws-of-inheritance'],
  ['NHGRI：Allele', 'https://www.genome.gov/genetics-glossary/Allele'],
  ['NHGRI：Genotype', 'https://www.genome.gov/genetics-glossary/genotype'],
  ['NHGRI：Phenotype', 'https://www.genome.gov/genetics-glossary/Phenotype'],
];

export function InfoDialog({ mode, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;
    if (mode && !dialog.open) dialog.showModal();
    if (!mode && dialog.open) dialog.close();
    return undefined;
  }, [mode]);

  return (
    <dialog ref={dialogRef} className="info-dialog" onClose={onClose} onCancel={onClose}>
      <div className="dialog-header">
        <div>
          <p>{mode === 'science' ? '模型边界与证据' : '课堂操作说明'}</p>
          <h2>{mode === 'science' ? '科学依据' : '使用帮助'}</h2>
        </div>
        <button type="button" className="dialog-close" onClick={onClose} aria-label="关闭">
          <CloseIcon />
        </button>
      </div>

      {mode === 'science' ? (
        <div className="dialog-content">
          <section>
            <h3>本模拟器成立的条件</h3>
            <ul>
              <li>理想化单基因、二倍体模型；亲本基因型限定为 AA、Aa、aa。</li>
              <li>等位基因正常分离；Aa 形成 A、a 配子的理论概率各为 1/2。</li>
              <li>两个亲本的配子随机结合；联合概率由两个配子概率相乘。</li>
              <li>表型视图采用“完全显性，A 显性”课堂预设，不代表所有性状。</li>
            </ul>
          </section>
          <section>
            <h3>不能从本模型推出什么</h3>
            <p>不能据此解释独立分配、连锁、复等位基因、外显率、环境效应，也不能预测某个家庭或真实育种实验的确定结果。</p>
          </section>
          <section>
            <h3>核验来源</h3>
            <ul className="source-links">
              {scienceSources.map(([label, href]) => (
                <li key={href}><a href={href} target="_blank" rel="noreferrer">{label}</a></li>
              ))}
            </ul>
          </section>
        </div>
      ) : (
        <div className="dialog-content">
          <ol className="help-steps">
            <li><strong>设置亲本：</strong>使用课堂预设，或分别选择亲本 A/B 的基因型。</li>
            <li><strong>先做预测：</strong>填写基因型比和表型比；记录后才会解锁理论答案与实验按钮。</li>
            <li><strong>观察分离：</strong>进入“形成配子”，检查每个配子只得到 A 或 a 中的一个。</li>
            <li><strong>随机受精：</strong>运行 1 次观察配子 identity，或运行 N 次形成有限样本。</li>
            <li><strong>比较证据：</strong>柱形是观察比例，竖线是理论概率；二者不要求每批完全重合。</li>
          </ol>
          <section>
            <h3>播放与复现</h3>
            <p>播放会在四个科学检查点之间连续推进；暂停不改变当前结果。实验种子控制随机序列，使用相同亲本与种子可以复现实验。</p>
          </section>
        </div>
      )}

      <div className="dialog-footer">
        <button type="button" className="primary-button" onClick={onClose}>知道了</button>
      </div>
    </dialog>
  );
}
