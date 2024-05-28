module.exports = {
  root: true,
  extends: '@react-native',
  overrides: [
    {
      files: '**',
      rules: {
        semi: 'off',
        'react/react-in-jsx-scope': 'off',
      },
    },
  ],
}
