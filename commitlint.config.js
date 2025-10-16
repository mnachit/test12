module.exports = {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'type-enum': [2, 'always', ['fix', 'feat']],
    'scope-empty': [2, 'always'], // Require an empty scope
    'subject-case': [2, 'always', 'sentence-case'], // Enforce sentence case for subject
    'header-max-length': [2, 'always', 100], // Limit header length to 100 characters
    'subject-empty': [2, 'never'], // Disallow empty subject
    'subject-full-stop': [2, 'never'], // Disallow ending subject with a period
    'subject-exclamation-mark': [2, 'never'], // Disallow ending subject with an exclamation mark
  },
}
