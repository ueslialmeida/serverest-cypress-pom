import cypressPlugin from "eslint-plugin-cypress";
import prettierPlugin from "eslint-plugin-prettier";
import prettierConfig from "eslint-config-prettier";

export default [
  // 1. Aplica a configuração recomendada do Cypress (que já traz todos os globais como cy e describe)
  cypressPlugin.configs.recommended,

  // 2. Aplica as regras customizadas e o Prettier
  {
    files: ["**/*.js", "**/*.cy.js"],
    plugins: {
      prettier: prettierPlugin,
    },
    rules: {
      "prettier/prettier": "error",
      "cypress/no-unnecessary-waiting": "warn", // Avisa se usar cy.wait() fixo
    },
  },

  // 3. Desativa regras do ESLint que conflitam com o Prettier (deve ser o último)
  prettierConfig,
];
