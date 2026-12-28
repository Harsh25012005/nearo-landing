export interface Mark {
  x: number;
  tall: boolean;
}

/** Evenly spaced ruler marks from 0 to 100 percent. Every fifth or tenth one is taller. */
export function rulerMarks(count: number, tallEvery: number): Mark[] {
  return Array.from({ length: count }, (_, i) => ({ x: (i / (count - 1)) * 100, tall: i % tallEvery === 0 }));
}

/** The dial is part of a circle: 110 degrees of it, with the middle at the top. */
export const dial = { x: 640, y: 1010, radius: 640, from: -55, sweep: 110, marks: 81 };

/** A place on the dial. `share` runs from 0 (left end) to 1 (right end). */
export function dialPoint(share: number, radius = dial.radius): [number, number] {
  const angle = ((dial.from + dial.sweep * share) * Math.PI) / 180;
  const round = (n: number) => Math.round(n * 10) / 10;
  return [round(dial.x + radius * Math.sin(angle)), round(dial.y - radius * Math.cos(angle))];
}

export function dialMarks() {
  return Array.from({ length: dial.marks }, (_, i) => {
    const share = i / (dial.marks - 1);
    const tall = i % 10 === 0;
    const [x1, y1] = dialPoint(share, 660);
    const [x2, y2] = dialPoint(share, tall ? 684 : 672);
    return { x1, y1, x2, y2, tall, share };
  });
}
