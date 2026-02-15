// import { Dom } from '@helper/dom.helper';

export default function (articleContent: string): number {
  // let articleText;

  // if (!isElement) {
  //   const articleTextEl = Dom.createElement('div', {
  //     html: articleContent,
  //   });

  //   articleText = articleTextEl.innerText;
  // } else {
  //   articleText = articleContent;
  // }
  const articleText = articleContent;

  const wordsArray = articleText.split(' ');
  const wordCount = wordsArray.length;

  const wordsPerMinute = 200;
  const readTime = Math.ceil(wordCount / wordsPerMinute);

  return readTime;
}
