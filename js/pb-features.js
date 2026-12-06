/*
 * PBFeatures: utilidades puras do PBuilder (compartilhamento, variaveis, historico, tokens).
 * UMD: expoe window.PBFeatures no navegador e module.exports no Node.
 * Sem DOM e sem rede.
 */
(function (root, factory) {
  "use strict";
  var api = factory();
  if (typeof module === "object" && module !== null && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.PBFeatures = api;
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  function deepClone(v) {
    return v == null ? v : JSON.parse(JSON.stringify(v));
  }

  function toB64Url(bytes) {
    var binary = "";
    var CHUNK = 0x8000;
    for (var i = 0; i < bytes.length; i += CHUNK) {
      binary += String.fromCharCode.apply(null, bytes.subarray(i, i + CHUNK));
    }
    var b64;
    if (typeof btoa === "function") {
      b64 = btoa(binary);
    } else {
      b64 = Buffer.from(bytes).toString("base64");
    }
    return b64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }

  function fromB64Url(str) {
    var b64 = str.replace(/-/g, "+").replace(/_/g, "/");
    while (b64.length % 4) b64 += "=";
    var binary;
    if (typeof atob === "function") {
      binary = atob(b64);
    } else {
      return new Uint8Array(Buffer.from(b64, "base64"));
    }
    var bytes = new Uint8Array(binary.length);
    for (var i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    return bytes;
  }

  function utf8Encode(text) {
    if (typeof TextEncoder !== "undefined") return new TextEncoder().encode(text);
    var encoded = unescape(encodeURIComponent(text));
    var bytes = new Uint8Array(encoded.length);
    for (var i = 0; i < encoded.length; i++) bytes[i] = encoded.charCodeAt(i);
    return bytes;
  }

  function utf8Decode(bytes) {
    if (typeof TextDecoder !== "undefined") return new TextDecoder().decode(bytes);
    var binary = "";
    for (var i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
    return decodeURIComponent(escape(binary));
  }

  async function streamToBytes(stream) {
    var buf = await new Response(stream).arrayBuffer();
    return new Uint8Array(buf);
  }

  async function encodeState(state) {
    var bytes = utf8Encode(JSON.stringify(state));
    if (typeof CompressionStream !== "undefined") {
      try {
        var cs = new CompressionStream("gzip");
        var compStream = new Blob([bytes]).stream().pipeThrough(cs);
        var comp = await streamToBytes(compStream);
        return "v1g." + toB64Url(comp);
      } catch (e) {
        /* cai para o modo cru */
      }
    }
    return "v1r." + toB64Url(bytes);
  }

  async function decodeState(str) {
    if (typeof str !== "string" || !str) throw new Error("Codigo vazio");
    var mode = "r";
    var payload = str;
    if (str.indexOf("v1g.") === 0) { mode = "g"; payload = str.slice(4); }
    else if (str.indexOf("v1r.") === 0) { mode = "r"; payload = str.slice(4); }
    else if (str.indexOf("v1.") === 0) { mode = "r"; payload = str.slice(3); }
    var bytes = fromB64Url(payload);
    if (mode === "g") {
      if (typeof DecompressionStream === "undefined") throw new Error("Descompressao nao suportada neste navegador");
      var ds = new DecompressionStream("gzip");
      bytes = await streamToBytes(new Blob([bytes]).stream().pipeThrough(ds));
    }
    return JSON.parse(utf8Decode(bytes));
  }

  function extractVars(text) {
    var out = [];
    var seen = {};
    if (typeof text !== "string") return out;
    var re = /\{\{\s*([^\s{}][^{}]*?)\s*\}\}/g;
    var m;
    while ((m = re.exec(text)) !== null) {
      var name = m[1].trim();
      if (!name || /\s/.test(name) || seen[name]) continue;
      seen[name] = 1;
      out.push(name);
    }
    return out;
  }

  function applyVars(text, values) {
    if (typeof text !== "string") return text;
    var vals = values || {};
    return text.replace(/\{\{\s*([^\s{}][^{}]*?)\s*\}\}/g, function (match, name) {
      var key = name.trim();
      var v = vals[key];
      return v != null && v !== "" ? String(v) : match;
    });
  }

  function createHistory(initial, limit) {
    var max = typeof limit === "number" && limit > 0 ? limit : 60;
    var stack = [deepClone(initial)];
    var idx = 0;
    return {
      push: function (state) {
        stack.length = idx + 1;
        stack.push(deepClone(state));
        while (stack.length > max) stack.shift();
        idx = stack.length - 1;
      },
      undo: function () {
        if (idx <= 0) return null;
        idx -= 1;
        return deepClone(stack[idx]);
      },
      redo: function () {
        if (idx >= stack.length - 1) return null;
        idx += 1;
        return deepClone(stack[idx]);
      },
      canUndo: function () { return idx > 0; },
      canRedo: function () { return idx < stack.length - 1; },
      current: function () { return deepClone(stack[idx]); }
    };
  }

  function estimateTokens(text) {
    if (!text) return 0;
    return Math.ceil(String(text).length / 4);
  }

  var MODEL_LIMITS = {
    "gpt-4o": 128000,
    "gpt-4o-mini": 128000,
    "claude-sonnet-4": 200000,
    "claude-3-5-sonnet": 200000,
    "gemini-1.5-pro": 1000000,
    "gemini-2.0-flash": 1000000,
    "llama-3.1-405b-instruct": 128000,
    "deepseek-chat": 64000
  };

  return {
    encodeState: encodeState,
    decodeState: decodeState,
    extractVars: extractVars,
    applyVars: applyVars,
    createHistory: createHistory,
    estimateTokens: estimateTokens,
    MODEL_LIMITS: MODEL_LIMITS
  };
});