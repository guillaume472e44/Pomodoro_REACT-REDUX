import { configureStore } from "@reduxjs/toolkit";

import settings from "../features/settings/SettingsButtonsSlice";
import manager from "../features/logic/managerSlice";

export const store = configureStore({
  reducer: {
    manager,
    settings,
  },

  // middleware: (getDefaultMiddleware) => getDefaultMiddleware(),
});
