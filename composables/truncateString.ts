export default function (
  string: string,
  numberOfCharacters: number,
  useWordBoundary = true
): string {
  if (string.length <= numberOfCharacters) return string

  const subString = string.slice(0, numberOfCharacters - 1)

  return (
    (useWordBoundary
      ? subString.slice(0, subString.lastIndexOf(' '))
      : subString) + '&hellip;'
  )
}
