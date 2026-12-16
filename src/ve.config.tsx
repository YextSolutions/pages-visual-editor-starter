import type { Config } from "@measured/puck";
import { mainConfig } from "@yext/visual-editor";

export const reproConfig: Config = {
  ...mainConfig,
  components: {
    ...mainConfig.components,
    TestHeading: {
      label: "Test Heading",
      fields: { text: { type: "text", label: "Heading" } },
      defaultProps: { text: "Test heading" },
      render: ({ text }) => <h2>{text}</h2>,
    },
    TestText: {
      label: "Test Text",
      fields: { text: { type: "textarea", label: "Text" } },
      defaultProps: { text: "Test content" },
      render: ({ text }) => <p>{text}</p>,
    },
  },
  categories: {
    ...mainConfig.categories,
    testComponents: { title: "Test Components", components: ["TestHeading", "TestText"] },
  },
};
