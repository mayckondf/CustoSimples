module.exports = {
  root: true,
  extends: '@react-native',
  overrides: [
    {
      files: '**',
      rules: {
        curly: 'off',
        semi: 'off',
        'react/react-in-jsx-scope': 'off',
      },
    },
  ],
}
