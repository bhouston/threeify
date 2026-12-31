import { float32ArrayToVec2Array, vec2ArrayToFloat32Array } from './Linearizers.js';
it('decodes one vector per complete component group', () => {
  const data = Float32Array.of(1, 2, 3, 4);
  const vectors = float32ArrayToVec2Array(data);
  expect(vectors).toHaveLength(2);
  expect(vec2ArrayToFloat32Array(vectors)).toEqual(data);
  expect(() => float32ArrayToVec2Array(Float32Array.of(1))).toThrow(RangeError);
});
