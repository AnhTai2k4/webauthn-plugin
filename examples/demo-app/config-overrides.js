const path = require('path');

module.exports = function override(config, env) {
  // Loại bỏ ModuleScopePlugin để cho phép import file từ bên ngoài thư mục src (cần thiết khi link local package)
  config.resolve.plugins = config.resolve.plugins.filter(plugin => !(plugin.constructor && plugin.constructor.name === "ModuleScopePlugin"));

  // Alias React và React-DOM để đảm bảo chỉ có 1 instance duy nhất được load
  config.resolve.alias = {
    ...config.resolve.alias,
    react: path.resolve(__dirname, 'node_modules/react'),
    'react-dom': path.resolve(__dirname, 'node_modules/react-dom'),
  };

  return config;
};
