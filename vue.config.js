module.exports = {
  publicPath: process.env.NODE_ENV === 'production' ? './' : '/',
  devServer: {
    proxy: {
    '/rtp': {
        target: 'http://101.201.41.210:80',
        changeOrigin: true,
        ws: true,
        pathRewrite: { '^/rtp': '/rtp' }
     } 
    }
  },
};
