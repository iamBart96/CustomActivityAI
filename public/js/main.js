(function () {
  var config = {
    baseUrl: '/js',
    paths: {
      'jquery': 'https://code.jquery.com/jquery-3.6.0.min',
      'postmonger': 'https://cdnjs.cloudflare.com/ajax/libs/postmonger/1.10.0/postmonger.min'
    },
    shim: {
      'postmonger': { exports: 'Postmonger' }
    }
  };

  require.config(config);
  require(['customActivity']);
})();
