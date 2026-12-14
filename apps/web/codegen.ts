import type { CodegenConfig } from "@graphql-codegen/cli";

const config: CodegenConfig = {
  // Gerado pela API (code first) sempre que ela inicia.
  schema: "../api/schema.gql",
  documents: ["src/graphql/**/*.ts"],
  generates: {
    "src/gql/": {
      preset: "client",
      presetConfig: { fragmentMasking: false },
      config: { useTypeImports: true, scalars: { DateTime: "string" } },
    },
  },
};

export default config;
