// blog.js
export default (app, config, bucket, partials, _) => {
  app.get('/blog', async (req, res) => {
    try {
      const response = await bucket.objects.find()
      const objects = response.objects
      res.locals.globals = require('../helpers/globals')(objects, _)
      const page = _.find(objects, { slug: 'blog' })
      res.locals.page = page
      const blogs = _.filter(objects, { type: 'blogs' })
      blogs.forEach((blog, i) => {
        blogs[i].timestamp = new Date(blog.created_at).getTime()
      })
      res.locals.blogs = blogs
      return res.render('blog.html', { partials })
    } catch (error) {
      console.log(error)
      return res.status(500).send({ status: 'error', message: 'Yikes, something went wrong!' })
    }
  })

  app.get('/blog/:slug', async (req, res) => {
    const slug = req.params.slug
    try {
      const response = await bucket.objects.find()
      const objects = response.objects
      res.locals.globals = require('../helpers/globals')(objects, _)
      const page = _.find(objects, { slug })
      if (!page) {
        res.locals.page = _.find(objects, { slug: '404-page-not-found' })
        return res.status(404).render('404.html', { partials })
      }
      res.locals.page = page
      res.locals.page.timestamp = new Date(res.locals.page.created_at).getTime()
      return res.render('blog-single.html', { partials })
    } catch (error) {
      console.log(error)
      return res.status(500).send({ status: 'error', message: 'Yikes, something went wrong!' })
    }
  })
}
