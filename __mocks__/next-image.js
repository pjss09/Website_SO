module.exports = function NextImage(props) {
  const { src, alt, width, height } = props;
  // Render a simple img for tests
  return require('react').createElement('img', { src: typeof src === 'string' ? src : src?.src, alt, width, height });
};
