export default {
  base: process.env.GITHUB_PAGES === 'true' ? '/portfolio/' : '/',
  server: {
    allowedHosts: true
  }
}
