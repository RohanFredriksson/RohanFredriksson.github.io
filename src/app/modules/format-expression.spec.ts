import { compute } from './compute';
import { formatExpression } from './format-expression';

describe('formatExpression', () => {
  it('drops brackets that do not change the result', () => {
    expect(formatExpression('(1 + 2) + (3 + 4)')).toBe('1 + 2 + 3 + 4');
    expect(formatExpression('(2 + 5) + (8 - 5)')).toBe('2 + 5 + 8 − 5');
    expect(formatExpression('(2 * 5) * (1 * 1)')).toBe('2 × 5 × 1 × 1');
  });

  it('keeps brackets that change the result', () => {
    expect(formatExpression('(9 + (9 * 9)) / 9')).toBe('(9 + 9 × 9) ÷ 9');
    expect(formatExpression('8 - (1 + 2)')).toBe('8 − (1 + 2)');
    expect(formatExpression('8 / (2 * 2)')).toBe('8 ÷ (2 × 2)');
    expect(formatExpression('(1 + 4) * 2')).toBe('(1 + 4) × 2');
  });

  it('gives the same value as the solver for every four-digit code', () => {
    // Re-evaluate the displayed answer and check it still makes 10.
    const evaluate = (text: string) =>
      Function(`return (${text.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-')});`)() as number;
    for (let code = 0; code <= 9999; code++) {
      const digits = String(code).padStart(4, '0');
      const solution = compute(digits);
      if (solution === null) continue;
      expect(Math.abs(evaluate(formatExpression(solution)) - 10)).toBeLessThan(1e-9, `${digits}: ${solution}`);
    }
  });
});
