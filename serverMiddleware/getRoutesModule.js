exports.getNuxtRoutes = async () => {
  const axios = require('axios')
  const fs = require('fs')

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

    console.log(`found ${wpPosts.length} number of article routes`)

    if (wpPosts.length >= 200) {
      console.log('searching for more articles')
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
      console.log(`found ${wpPosts.length} number of article routes`)
    }

    let wpPages = await axios.get(
      'https://backend.garnele-online.de/wp-json/wp/v2/pages?per_page=100'
    ).then(response => {
      const pageUrls = []

      response.data.forEach(page => {
        if (page.slug === 'sample-page') return
        pageUrls.push(`/${page.slug}`)
      })

      return pageUrls
    })

    if (wpPages.length >= 100) {
      const wpPages2 = await axios.get(
        'https://backend.garnele-online.de/wp-json/wp/v2/pages?per_page=100=page=2'
      ).then(response => {
        const pageUrls = []

        response.data.forEach(page => {
          if (page.slug === 'sample-page') return
          pageUrls.push(`/${page.slug}`)
        })

        return pageUrls
      })

      wpPages = [...wpPages, ...wpPages2]
    }

    console.log(`found ${wpPages.length} number of page routes`)

    const wpRoutes = [...wpPages, ...wpPosts]
    return wpRoutes
  }

  const nuxtRoutes = [...await getRoutes()]

  let fileTxtContent = ''
  nuxtRoutes.forEach(route => fileTxtContent = fileTxtContent + `'${route}',\n`)

  fs.unlink('serverMiddleware/nuxtRoutes.txt', (error) => {
    if (error) throw error
    console.log('File deleted!')
  })

  const filename = `serverMiddleware/nuxtRoutes.txt`

  fs.appendFile(filename, fileTxtContent, (error) => {
    if (error) throw error
    console.log('Saved!')
  })
}
