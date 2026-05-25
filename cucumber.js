// module.exports = {
//   default: {
//     require: [
//       "src/steps/*.ts",
//       "src/hooks/*.ts"
//     ],

//     paths: [
//       "tests/features/**/*.feature"
//     ],

//     requireModule: ["ts-node/register"],

//     format: [
//       "progress",
//       "allure-cucumberjs/reporter"
//     ],

//     formatOptions: {
//       resultsDir: "allure-results"
//     },

//     parallel: 2
//   }
// };

const common = {
    require: ['src/hooks/**/*.ts', 'src/steps/**/*.ts'],
    requireModule: ['ts-node/register'],
    paths: [
      'src/features/**/*.feature'
    ],
    publishQuiet: true
};

module.exports = {
  default: {
    ...common,
    format: [
      'progress'
    ],
  },
  allure: {
    ...common,
    format: [
      "allure-cucumberjs/reporter"
    ],
    formatOptions: {
      resultsDir: 'allure-results'
    }
  }
};
