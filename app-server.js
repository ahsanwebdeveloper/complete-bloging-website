// app-server.js
import express from 'express'
import hogan from 'hogan-express'
import http_module from 'http'
import bodyParser from 'body-parser'
import compression from 'compression'
import _ from 'lodash'
import config from './config/config.js'
import { createBucketClient } from '@cosmicjs/sdk'
// ✅ Create Cosmic client from configs
const cosmic = createBucketClient({
  bucketSlug: config.bucket_slug,
  readKey: config.read_key,
  writeKey: config.write_key
});

const app = express()

app.use(bodyParser.json())
app.use(compression())
app.engine('html', hogan)
app.set('views', __dirname + '/views')
app.set('port', process.env.PORT || 3000)
app.use(express.static(__dirname + '/public'))

app.use((req, res, next) => {
  if (req.url === '/favicon.ico')
    return res.end()
  res.locals.year = new Date().getFullYear()
  if (process.env.NODE_ENV === 'development')
    res.locals.is_dev = true
  next()
})

const partials = {
  header: 'partials/header',
  footer: 'partials/footer'
}

// ✅ Pass cosmic client to routes
import routes from './routes/index.js'
routes(app, config, cosmic, partials, _)

const http = http_module.Server(app)
http.listen(app.get('port'), () => {
  console.info('==> 🌎  Go to http://localhost:%s', app.get('port'))
})
export default app