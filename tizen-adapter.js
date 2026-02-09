// src/tizen-adapter.js
(function () {
  "use strict";

  window.tizen = window.tizen || {};
  window.tizen.application = {
    getCurrentApplication: () => ({
      exit: () => console.log("[Shim] Exit chamado – não fecha no TizenBrew")
    })
  };

  window.tizen.tvinputdevice = {
    registerKey: (key) => console.log(`[Shim] Registered key: ${key}`),
    registerKeyBatch: (keys) => console.log(`[Shim] Batch registered:`, keys),
    unregisterKey: () => {},
    getSupportedKeys: () => [
      { name: "VolumeUp", code: 447 },
      { name: "VolumeDown", code: 448 },
      { name: "ChannelUp", code: 427 },
      { name: "ChannelDown", code: 428 },
      { name: "ColorF0Red", code: 403 },
      { name: "ColorF1Green", code: 404 },
      { name: "ColorF2Yellow", code: 405 },
      { name: "ColorF3Blue", code: 406 },
      { name: "Exit", code: 10009 },
      { name: "Back", code: 10009 },
      { name: "Return", code: 10009 }
    ],
    getKey: (name) => {
      const keys = window.tizen.tvinputdevice.getSupportedKeys();
      return keys.find(k => k.name === name) || { code: 0 };
    }
  };

  window.webapis = window.webapis || {};
  window.webapis.productinfo = {
    isUdPanelSupported: () => true,
    is8KPanelSupported: () => false
  };

  console.log("[TizenBrew Shim] Tizen APIs emuladas carregadas");
})();