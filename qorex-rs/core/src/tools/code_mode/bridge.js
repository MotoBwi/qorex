const __qorexContentItems = Array.isArray(globalThis.__qorexContentItems)
  ? globalThis.__qorexContentItems
  : [];
const __qorexRuntime = globalThis.__qorexRuntime;

delete globalThis.__qorexRuntime;

Object.defineProperty(globalThis, '__qorexContentItems', {
  value: __qorexContentItems,
  configurable: true,
  enumerable: false,
  writable: false,
});

(() => {
  if (!__qorexRuntime || typeof __qorexRuntime !== 'object') {
    throw new Error('code mode runtime is unavailable');
  }

  function defineGlobal(name, value) {
    Object.defineProperty(globalThis, name, {
      value,
      configurable: true,
      enumerable: true,
      writable: false,
    });
  }

  defineGlobal('ALL_TOOLS', __qorexRuntime.ALL_TOOLS);
  defineGlobal('exit', __qorexRuntime.exit);
  defineGlobal('image', __qorexRuntime.image);
  defineGlobal('load', __qorexRuntime.load);
  defineGlobal('store', __qorexRuntime.store);
  defineGlobal('text', __qorexRuntime.text);
  defineGlobal('tools', __qorexRuntime.tools);
  defineGlobal('yield_control', __qorexRuntime.yield_control);

  defineGlobal(
    'console',
    Object.freeze({
      log() {},
      info() {},
      warn() {},
      error() {},
      debug() {},
    })
  );
})();

__CODE_MODE_USER_CODE_PLACEHOLDER__
