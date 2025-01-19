export default function (htmlString: string, isServerFetch = false): string {
  return isServerFetch
    ? removeHtmlTags(htmlString)
    : decodeEntities(htmlString);
}
