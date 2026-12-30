import { apiInitializer } from "discourse/lib/api";

// hide_disabled_tag_rows for the new select controls. select-kit rows are hidden in
// common.scss.
export default apiInitializer((api) => {
  if (!settings.hide_disabled_tag_rows) {
    return;
  }

  api.registerValueTransformer("d-select-extensions", ({ value: selects }) => {
    selects.forKind("select-tag", (spec) => {
      spec.content((options) => options.filter((option) => !option.disabled));
    });
  });
});
