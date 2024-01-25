/**
 * Module to get all routes from wordpress backend
 */
const axios = require('axios')
const filesystem = require('fs')

const apiBase = 'https://backend.garnele-online.de/wp-json'

module.exports = async () => {
  const getRoutes = async () => {
    // get all wordpress posts
    let wpPosts = await axios
      .get(`${apiBase}/wp/v2/posts?per_page=100`)
      .then((response) => {
        const postUrls = []

        response.data.forEach((post) => {
          const urls = [`/${post.slug}`, `/articles/${post.slug}`]
          urls.forEach((url) => postUrls.push(url))
        })

        return postUrls
      })

    const isOver200Posts = wpPosts.length >= 200
    let postsLogMessage = `found ${wpPosts.length} number of article routes`
    postsLogMessage = `${postsLogMessage} ${isOver200Posts ? '' : 'in total'}`
    console.log(postsLogMessage)
    console.log('')

    if (wpPosts.length >= 200) {
      console.log('searching for more articles...')

      // get posts from api page 2
      const wpPosts2 = await axios
        .get(`${apiBase}/wp/v2/posts?per_page=100&page=2`)
        .then((response) => {
          const postUrls = []

          response.data.forEach((post) => {
            const urls = [`/${post.slug}`, `/articles/${post.slug}`]
            urls.forEach((url) => postUrls.push(url))
          })

          return postUrls
        })

      wpPosts = [...wpPosts, ...wpPosts2]

      const isOver400Posts = wpPosts.length >= 400
      let postsLogMessage2 = `found ${wpPosts.length} number of article routes`
      postsLogMessage2 = `${postsLogMessage2} ${
        isOver400Posts ? '' : 'in total'
      }`
      console.log(postsLogMessage2)
      console.log('')

      if (wpPosts.length >= 400) {
        console.log('searching for more articles...')

        // get posts from api page 3
        const wpPosts3 = await axios
          .get(`${apiBase}/wp/v2/posts?per_page=100&page=3`)
          .then((response) => {
            const postUrls = []

            response.data.forEach((post) => {
              const urls = [`/${post.slug}`, `/articles/${post.slug}`]
              urls.forEach((url) => postUrls.push(url))
            })

            return postUrls
          })

        wpPosts = [...wpPosts, ...wpPosts3]

        const isOver600Posts = wpPosts.length >= 600
        let postsLogMessage3 = `found ${wpPosts.length} number of article routes`
        postsLogMessage3 = `${postsLogMessage3} ${
          isOver600Posts ? '' : 'in total'
        }`
        console.log(postsLogMessage3)
        console.log('')
      }
    }

    // get all wordpress pages
    let wpPages = await axios
      .get(`${apiBase}/wp/v2/pages?per_page=100`)
      .then((response) => {
        const pageUrls = []

        response.data.forEach((page) => {
          if (
            page.slug === 'sample-page' ||
            page.slug === 'magazin-download-2'
          ) {
            return
          }

          pageUrls.push(`/${page.slug}`)
        })

        return pageUrls
      })

    const isOver100Pages = wpPages.length >= 100
    let pagesLogMessage = `found ${wpPages.length} number of page routes`
    pagesLogMessage = `${pagesLogMessage} ${isOver100Pages ? '' : 'in total'}`
    console.log(pagesLogMessage)
    console.log('')

    if (wpPages.length >= 100) {
      console.log('searching for more pages...')

      // get pages from api page 2
      const wpPages2 = await axios
        .get(`${apiBase}/wp/v2/pages?per_page=100=page=2`)
        .then((response) => {
          const pageUrls = []

          response.data.forEach((page) => {
            if (
              page.slug === 'sample-page' ||
              page.slug === 'magazin-download-2'
            ) {
              return
            }

            pageUrls.push(`/${page.slug}`)
          })

          return pageUrls
        })

      wpPages = [...wpPages, ...wpPages2]

      console.log(`found ${wpPages.length} number of page routes in total`)
      console.log('')
    }

    const wpRoutes = [...wpPages, ...wpPosts]
    return wpRoutes
  }

  const nuxtRoutes = [...(await getRoutes())]
  console.log(`found ${nuxtRoutes.length} number of routes alltogether`)
  console.log('')

  let fileTxtContent = ''
  nuxtRoutes.forEach(
    (route) => (fileTxtContent = fileTxtContent + `${route}\n`)
  )

  const routesFilename = 'nuxtRoutes.txt'
  const routesFilepath = `serverMiddleware/${routesFilename}`

  if (filesystem.existsSync(routesFilepath)) {
    filesystem.unlink(routesFilepath, (error) => {
      if (error) throw error
      console.log('Old Routes File deleted!')
    })
  }

  filesystem.appendFile(routesFilepath, fileTxtContent, (error) => {
    if (error) throw error
    console.log('New Routes File Saved!')
  })
}
