const rules = require("../data/rules");

function forwardChaining(facts) {
  const results = {};

  rules.forEach(rule => {
    const match = rule.if.every(f => facts.includes(f));

    if (match) {
      if (!results[rule.then]) {
        results[rule.then] = rule.cf;
      } else {
        // kombinasi CF
        results[rule.then] =
          results[rule.then] + rule.cf * (1 - results[rule.then]);
      }
    }
  });

  return results;
}

module.exports = forwardChaining;
