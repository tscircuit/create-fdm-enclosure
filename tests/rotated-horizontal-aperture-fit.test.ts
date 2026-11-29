import { expect, test } from "bun:test"
import { resolveFdmEnclosureProblem } from "../lib"

test("validates rotated horizontal aperture fit using rotated X/Y extents", () => {
  const validRotatedSlot = resolveFdmEnclosureProblem({
    board: { width: 16, height: 44, thickness: 1.6 },
    apertures: [
      {
        shape: "rect",
        face: "z_pos",
        width: 34,
        height: 6,
        rotation: 90,
        center: { x: 0, y: 0 },
      },
    ],
  })
  expect(validRotatedSlot.apertures).toHaveLength(1)
  expect(validRotatedSlot.apertures[0]?.rotation).toBe(90)

  expect(() =>
    resolveFdmEnclosureProblem({
      board: { width: 44, height: 16, thickness: 1.6 },
      apertures: [
        {
          shape: "rect",
          face: "z_pos",
          width: 34,
          height: 6,
          rotation: 90,
          center: { x: 0, y: 0 },
        },
      ],
    }),
  ).toThrow("engulfs the z_pos face along Y")
})
