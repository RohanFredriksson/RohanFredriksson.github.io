type Operator = '+' | '-' | '*' | '/';

type Node = number | { op: Operator; left: Node; right: Node };

const PRECEDENCE: Record<Operator, number> = { '+': 1, '-': 1, '*': 2, '/': 2 };
const DISPLAY: Record<Operator, string> = { '+': '+', '-': '−', '*': '×', '/': '÷' };

/**
 * Rewrites a solver expression such as "(1 + 2) + (3 + 4)" for display: only the brackets that change its meaning
 * are kept ("1 + 2 + 3 + 4"), and *, / and - become ×, ÷ and −.
 */
export function formatExpression(expression: string): string {
  const tokens = expression.match(/\d+|[-+*/()]/g) ?? [];
  let position = 0;

  // Standard precedence-climbing parse of + - * / with brackets.
  function parseExpression(): Node {
    let node = parseTerm();
    while (tokens[position] === '+' || tokens[position] === '-') {
      const op = tokens[position++] as Operator;
      node = { op, left: node, right: parseTerm() };
    }
    return node;
  }

  function parseTerm(): Node {
    let node = parseFactor();
    while (tokens[position] === '*' || tokens[position] === '/') {
      const op = tokens[position++] as Operator;
      node = { op, left: node, right: parseFactor() };
    }
    return node;
  }

  function parseFactor(): Node {
    const token = tokens[position++];
    if (token === '(') {
      const node = parseExpression();
      position++; // ")"
      return node;
    }
    return Number(token);
  }

  function print(node: Node, parent?: Operator, isRight = false): string {
    if (typeof node === 'number') return String(node);

    const text = `${print(node.left, node.op)} ${DISPLAY[node.op]} ${print(node.right, node.op, true)}`;
    if (!parent) return text;

    const tighter = PRECEDENCE[node.op] < PRECEDENCE[parent];
    // a − (b + c) and a ÷ (b × c) need their brackets; a + (b − c) and a × (b ÷ c) don't.
    const rightOfInverse = isRight && PRECEDENCE[node.op] === PRECEDENCE[parent] && (parent === '-' || parent === '/');
    return tighter || rightOfInverse ? `(${text})` : text;
  }

  return print(parseExpression());
}
