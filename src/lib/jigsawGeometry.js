export const JIGSAW_UNIT = 100;
export const JIGSAW_TAB_RATIO = 0.18;

function point(along, offset, originX, originY, axis, sign) {
  if (axis === 'horizontal') {
    return [originX + along, originY + sign * offset];
  }
  return [originX + sign * offset, originY + along];
}

function edgeSegments(originX, originY, unit, sign, axis) {
  const depth = unit * JIGSAW_TAB_RATIO;
  const at = (along, offset = 0) => point(along * unit, offset * depth, originX, originY, axis, sign);
  return [
    { type: 'line', from: at(0), to: at(0.32) },
    { type: 'curve', from: at(0.32), control1: at(0.35), control2: at(0.38, 0.22), to: at(0.42, 0.22) },
    { type: 'curve', from: at(0.42, 0.22), control1: at(0.47, 0.22), control2: at(0.42, 1), to: at(0.5, 1) },
    { type: 'curve', from: at(0.5, 1), control1: at(0.58, 1), control2: at(0.53, 0.22), to: at(0.58, 0.22) },
    { type: 'curve', from: at(0.58, 0.22), control1: at(0.62, 0.22), control2: at(0.65), to: at(0.68) },
    { type: 'line', from: at(0.68), to: at(1) },
  ];
}

function reverseSegment(segment) {
  if (segment.type === 'line') {
    return { type: 'line', from: segment.to, to: segment.from };
  }
  return {
    type: 'curve',
    from: segment.to,
    control1: segment.control2,
    control2: segment.control1,
    to: segment.from,
  };
}

function formatPoint([x, y]) {
  return `${Number(x.toFixed(3))} ${Number(y.toFixed(3))}`;
}

export function createJigsawEdges(rows, random = Math.random) {
  if (!Number.isInteger(rows) || rows < 1) {
    throw new RangeError('Puzzle rows must be a positive integer.');
  }

  const randomSign = () => (random() < 0.5 ? -1 : 1);
  return {
    horizontal: Array.from({ length: rows - 1 }, () => Array.from({ length: rows }, randomSign)),
    vertical: Array.from({ length: rows }, () => Array.from({ length: rows - 1 }, randomSign)),
  };
}

export function createJigsawEdgeSegments(originX, originY, unit, sign, axis, reverse = false) {
  const segments = edgeSegments(originX, originY, unit, sign, axis);
  return reverse
    ? segments.slice().reverse().map(reverseSegment)
    : segments;
}

export function createJigsawEdgePath(originX, originY, unit, sign, axis, reverse = false) {
  return createJigsawEdgeSegments(originX, originY, unit, sign, axis, reverse).map((segment) => {
    if (segment.type === 'line') return `L ${formatPoint(segment.to)}`;
    return `C ${formatPoint(segment.control1)} ${formatPoint(segment.control2)} ${formatPoint(segment.to)}`;
  }).join(' ');
}

export function createJigsawPiecePath(row, column, rows, edges, unit = JIGSAW_UNIT) {
  if (!Number.isInteger(row) || !Number.isInteger(column) || row < 0 || column < 0 || row >= rows || column >= rows) {
    throw new RangeError('Puzzle piece coordinates are outside the grid.');
  }

  const path = ['M 0 0'];
  path.push(row === 0
    ? `L ${unit} 0`
    : createJigsawEdgePath(0, 0, unit, edges.horizontal[row - 1][column], 'horizontal'));
  path.push(column === rows - 1
    ? `L ${unit} ${unit}`
    : createJigsawEdgePath(unit, 0, unit, edges.vertical[row][column], 'vertical'));
  path.push(row === rows - 1
    ? `L 0 ${unit}`
    : createJigsawEdgePath(0, unit, unit, edges.horizontal[row][column], 'horizontal', true));
  path.push(column === 0
    ? 'L 0 0'
    : createJigsawEdgePath(0, 0, unit, edges.vertical[row][column - 1], 'vertical', true));
  path.push('Z');
  return path.join(' ');
}
