// Wraps async controller functions — eliminates try/catch boilerplate
module.exports = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);
