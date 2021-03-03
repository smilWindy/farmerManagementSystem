module.exports = {
  devServer: {
    proxy: {
      '/realNameAuthentication': {
        target: 'https://aip.baidubce.com',
        pathRewrite: {
          '^/realNameAuthentication': ''
        }
      },
	  // '/businessApi': {
	  //   target: 'https://api.apiopen.top/getWangYiNews',
	  //   pathRewrite: {
	  //     '^/businessApi': ''
	  //   }
	  // },
	  '/businessApi': {
	    target: 'http://192.168.43.24:8080',
		// target: 'http://localhost:8080',
		changeOrigin: false,
	    pathRewrite: {
	      '^/businessApi':''
	    }
	  }
    }
  }
}