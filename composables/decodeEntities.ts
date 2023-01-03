export default function (string: string): string {
  const textarea = document.createElement("textarea")

  textarea.innerHTML = string
  const decodedString = textarea.value
  textarea.remove()

  return decodedString
}
