# get routes from wordpress backend
node serverMiddleware/getRoutes

# run nuxi build and generate process
# npm run build
npm run generate

echo 'generated all nuxt files'
echo ''
echo ''

# remove old dist directory
cd ..
rm -rf dist
echo 'old dist folder deleted'
echo ''
echo ''

cd nuxt

# copy all files from output directory into dist directory
rsync -av .output/public/* ../dist
echo "copied all files succesfully from output directory into dist directory"
echo ''
echo ''

npm run count-generated-routes
