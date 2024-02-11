export default function (string: string, debug = false): unknown {
  const split = string.split('{:de}')
  if (split.length === 1) {
    // @DEBUG: debuggin english translations
    if (debug) {
      console.log('Only english translation found: ', split)
    }

    return {
      de: string,
      en: string,
    }
  }

  // @DEBUG: debuggin english and german translations
  if (debug) {
    console.log('English and German Translations found: ', split)
  }

  let object = {}

  split.forEach((substring: string, index: number): void => {
    substring = substring.replaceAll('{:en}', '')
    substring = substring.replaceAll('{:de}', '')
    substring = substring.replaceAll('{:}', '')
    substring = substring.replaceAll('\r\n', '<br />')

    if (index === 0)
      object = {
        ...object,
        en: substring,
      }

    if (index === 1)
      object = {
        ...object,
        de: substring,
      }
  })

  return object
}
