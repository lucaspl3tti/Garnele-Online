const countRoutes = require('../modules/countRoutesModule')
const { argv } = process
const directory1 = argv[2]
const directory2 = argv[3]

countRoutes(directory1, directory2, (error, routesCount) => {
  if (error) return console.error(error)
  console.log(`${routesCount} routes were copied into dist directory.`)
})
