const axios = require('axios')
const filesystem = require('fs')

module.exports = async () => {
  const getRoutes = async () => {
    let wpPosts = await axios.get(
      'https://backend.garnele-online.de/wp-json/wp/v2/posts?per_page=100'
    ).then(response => {
      const postUrls = []

      response.data.forEach(post => {
        const urls = [`/${post.slug}`, `/articles/${post.slug}`]
        urls.forEach(url => postUrls.push(url))
      })

      return postUrls
    })

    console.log(`found ${wpPosts.length} number of article routes${wpPosts.length >= 200 ? '' : ' in total'}`)
    console.log('')

    if (wpPosts.length >= 200) {
      console.log('searching for more articles...')

      const wpPosts2 = await axios.get(
        'https://backend.garnele-online.de/wp-json/wp/v2/posts?per_page=100&page=2'
      ).then(response => {
        const postUrls = []

        response.data.forEach(post => {
          const urls = [`/${post.slug}`, `/articles/${post.slug}`]
          urls.forEach(url => postUrls.push(url))
        })

        return postUrls
      })

      wpPosts = [...wpPosts, ...wpPosts2]
      console.log(`found ${wpPosts.length} number of article routes${wpPosts.length >= 400 ? '' : ' in total'}`)
      console.log('')

      if (wpPosts.length >= 400) {
        console.log('searching for more articles...')

        const wpPosts3 = await axios.get(
          'https://backend.garnele-online.de/wp-json/wp/v2/posts?per_page=100&page=3'
        ).then(response => {
          const postUrls = []

          response.data.forEach(post => {
            const urls = [`/${post.slug}`, `/articles/${post.slug}`]
            urls.forEach(url => postUrls.push(url))
          })

          return postUrls
        })

        wpPosts = [...wpPosts, ...wpPosts3]

        console.log(`found ${wpPosts.length} number of article routes${wpPosts.length >= 600 ? '' : ' in total'}`)
        console.log('')
      }
    }

    let wpPages = await axios.get(
      'https://backend.garnele-online.de/wp-json/wp/v2/pages?per_page=100'
    ).then(response => {
      const pageUrls = []

      response.data.forEach(page => {
        if (page.slug === 'sample-page' || page.slug === 'magazin-download-2') return
        pageUrls.push(`/${page.slug}`)
      })

      return pageUrls
    })

    console.log(`found ${wpPages.length} number of page routes${wpPages.length >= 100 ? '' : ' in total'}`)
    console.log('')

    if (wpPages.length >= 100) {
      console.log('searching for more pages...')

      const wpPages2 = await axios.get(
        'https://backend.garnele-online.de/wp-json/wp/v2/pages?per_page=100=page=2'
      ).then(response => {
        const pageUrls = []

        response.data.forEach(page => {
          if (page.slug === 'sample-page' || page.slug === 'magazin-download-2') return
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

  const nuxtRoutes = [...await getRoutes()]
  console.log(`found ${nuxtRoutes.length} number of routes alltogether`)
  console.log('')

  let fileTxtContent = ''
  nuxtRoutes.forEach(route => fileTxtContent = fileTxtContent + `${route}\n`)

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
