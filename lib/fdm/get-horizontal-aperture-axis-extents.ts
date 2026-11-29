import type { EnclosureApertureInput } from "../enclosure"

export const getHorizontalApertureAxisExtents = ({
  shape,
  width,
  height,
  rotationDegrees,
}: {
  shape: EnclosureApertureInput["shape"]
  width: number
  height: number
  rotationDegrees: number
}): { width: number; height: number } => {
  if (shape === "circle" || rotationDegrees === 0) {
    return { width, height }
  }
  const radians = (rotationDegrees * Math.PI) / 180
  const cos = Math.abs(Math.cos(radians))
  const sin = Math.abs(Math.sin(radians))
  if (shape === "pill") {
    const diameter = Math.min(width, height)
    const straightLength = Math.abs(width - height)
    return width >= height
      ? {
          width: straightLength * cos + diameter,
          height: straightLength * sin + diameter,
        }
      : {
          width: straightLength * sin + diameter,
          height: straightLength * cos + diameter,
        }
  }
  return {
    width: width * cos + height * sin,
    height: width * sin + height * cos,
  }
}
