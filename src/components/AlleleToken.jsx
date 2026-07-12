import React from 'react';

export function AlleleToken({ allele, size = 'medium', label, className = '', ...props }) {
  return (
    <span
      className={`allele-token allele-${allele === 'A' ? 'dominant' : 'recessive'} allele-${size} ${className}`.trim()}
      aria-label={label || `遗传因子 ${allele}`}
      {...props}
    >
      {allele}
    </span>
  );
}

export function GenotypeCapsule({ genotype, id, compact = false }) {
  const alleles = [...genotype];
  return (
    <div id={id} className={`genotype-capsule ${compact ? 'is-compact' : ''}`} aria-label={`基因型 ${genotype}`}>
      <AlleleToken allele={alleles[0]} size={compact ? 'small' : 'medium'} />
      <span className="genotype-link" aria-hidden="true" />
      <AlleleToken allele={alleles[1]} size={compact ? 'small' : 'medium'} />
    </div>
  );
}

export function GenotypeInline({ genotype }) {
  return (
    <span className="genotype-inline" aria-label={`基因型 ${genotype}`}>
      {[...genotype].map((allele, index) => (
        <AlleleToken key={`${allele}-${index}`} allele={allele} size="tiny" />
      ))}
      <strong>{genotype}</strong>
    </span>
  );
}
