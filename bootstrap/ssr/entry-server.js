import { createSSRApp, h as h$1 } from "vue";
import { renderToString } from "@vue/server-renderer";
import { createInertiaApp } from "@inertiajs/vue3";
import createServer from "@inertiajs/vue3/server";
async function resolvePageComponent(path, pages) {
  for (const p2 of Array.isArray(path) ? path : [path]) {
    const page = pages[p2];
    if (typeof page === "undefined") {
      continue;
    }
    return typeof page === "function" ? page() : page;
  }
  throw new Error(`Page not found: ${path}`);
}
const e = String.prototype.replace, t = /%20/g, n = { RFC1738: `RFC1738`, RFC3986: `RFC3986` }, r = { RFC1738: function(n2) {
  return e.call(n2, t, `+`);
}, RFC3986: function(e3) {
  return String(e3);
} }, i = n.RFC1738;
var a = n.RFC3986;
const o = Object.prototype.hasOwnProperty, s = Array.isArray, c = /* @__PURE__ */ new WeakMap(), l = function(e3, t2) {
  return c.set(e3, t2), e3;
};
function u(e3) {
  return c.has(e3);
}
var d = function(e3) {
  return c.get(e3);
}, f = function(e3, t2) {
  c.set(e3, t2);
};
const p = function() {
  let e3 = [];
  for (let t2 = 0; t2 < 256; ++t2) e3.push(`%` + ((t2 < 16 ? `0` : ``) + t2.toString(16)).toUpperCase());
  return e3;
}(), m = function(e3) {
  for (; e3.length > 1; ) {
    let t2 = e3.pop(), n2 = t2.obj[t2.prop];
    if (s(n2)) {
      let e4 = [];
      for (let t3 = 0; t3 < n2.length; ++t3) n2[t3] !== void 0 && e4.push(n2[t3]);
      t2.obj[t2.prop] = e4;
    }
  }
}, h = function(e3, t2) {
  let n2 = t2 && t2.plainObjects ? /* @__PURE__ */ Object.create(null) : {};
  for (let t3 = 0; t3 < e3.length; ++t3) e3[t3] !== void 0 && (n2[t3] = e3[t3]);
  return n2;
}, g = function e2(t2, n2, r2) {
  if (!n2) return t2;
  if (typeof n2 != `object`) {
    if (s(t2)) t2.push(n2);
    else if (t2 && typeof t2 == `object`) {
      if (u(t2)) {
        var i2 = d(t2) + 1;
        t2[i2] = n2, f(t2, i2);
      } else (r2 && (r2.plainObjects || r2.allowPrototypes) || !o.call(Object.prototype, n2)) && (t2[n2] = true);
    } else return [t2, n2];
    return t2;
  }
  if (!t2 || typeof t2 != `object`) {
    if (u(n2)) {
      for (var a2 = Object.keys(n2), c2 = r2 && r2.plainObjects ? { __proto__: null, 0: t2 } : { 0: t2 }, p2 = 0; p2 < a2.length; p2++) {
        var m2 = parseInt(a2[p2], 10);
        c2[m2 + 1] = n2[a2[p2]];
      }
      return l(c2, d(n2) + 1);
    }
    return [t2].concat(n2);
  }
  let g2 = t2;
  return s(t2) && !s(n2) && (g2 = h(t2, r2)), s(t2) && s(n2) ? (n2.forEach(function(n3, i3) {
    if (o.call(t2, i3)) {
      let a3 = t2[i3];
      a3 && typeof a3 == `object` && n3 && typeof n3 == `object` ? t2[i3] = e2(a3, n3, r2) : t2.push(n3);
    } else t2[i3] = n3;
  }), t2) : Object.keys(n2).reduce(function(t3, i3) {
    let a3 = n2[i3];
    if (o.call(t3, i3) && (a3 = e2(t3[i3], a3, r2)), i3 === `__proto__` ? Object.defineProperty(t3, i3, { configurable: true, enumerable: true, value: a3, writable: true }) : t3[i3] = a3, u(n2) && !u(t3) && l(t3, d(n2)), u(t3)) {
      let e3 = parseInt(i3, 10);
      String(e3) === i3 && e3 >= 0 && e3 > d(t3) && f(t3, e3);
    }
    return t3;
  }, g2);
}, _ = function(e3) {
  let t2 = e3.replace(/\+/g, ` `);
  try {
    return decodeURIComponent(t2);
  } catch (e4) {
    return t2;
  }
}, v = 1024, y = function(e3, t2, n2, r2) {
  if (e3.length === 0) return e3;
  let a2 = e3;
  typeof e3 == `symbol` ? a2 = Symbol.prototype.toString.call(e3) : typeof e3 != `string` && (a2 = String(e3));
  let o2 = ``;
  for (let e4 = 0; e4 < a2.length; e4 += v) {
    let t3 = a2.length >= v ? a2.slice(e4, e4 + v) : a2;
    if (e4 + v < a2.length) {
      let n4 = t3.charCodeAt(t3.length - 1);
      n4 >= 55296 && n4 <= 56319 && (t3 = t3.slice(0, -1), --e4);
    }
    let n3 = [];
    for (let e5 = 0; e5 < t3.length; ++e5) {
      let a3 = t3.charCodeAt(e5);
      a3 === 45 || a3 === 46 || a3 === 95 || a3 === 126 || a3 >= 48 && a3 <= 57 || a3 >= 65 && a3 <= 90 || a3 >= 97 && a3 <= 122 || r2 === i && (a3 === 40 || a3 === 41) ? n3[n3.length] = t3.charAt(e5) : a3 < 128 ? n3[n3.length] = p[a3] : a3 < 2048 ? n3[n3.length] = p[192 | a3 >> 6] + p[128 | a3 & 63] : a3 < 55296 || a3 >= 57344 ? n3[n3.length] = p[224 | a3 >> 12] + p[128 | a3 >> 6 & 63] + p[128 | a3 & 63] : (e5 += 1, a3 = 65536 + ((a3 & 1023) << 10 | t3.charCodeAt(e5) & 1023), n3[n3.length] = p[240 | a3 >> 18] + p[128 | a3 >> 12 & 63] + p[128 | a3 >> 6 & 63] + p[128 | a3 & 63]);
    }
    o2 += n3.join(``);
  }
  return o2;
}, b = function(e3) {
  let t2 = [{ obj: { o: e3 }, prop: `o` }], n2 = /* @__PURE__ */ new WeakMap();
  for (let e4 = 0; e4 < t2.length; ++e4) {
    let r2 = t2[e4], i2 = r2.obj[r2.prop], a2 = Object.keys(i2);
    for (let e5 = 0; e5 < a2.length; ++e5) {
      let r3 = a2[e5], o2 = i2[r3];
      typeof o2 == `object` && o2 && !n2.has(o2) && (t2.push({ obj: i2, prop: r3 }), n2.set(o2, true));
    }
  }
  return m(t2), e3;
}, S = function(e3) {
  return !e3 || typeof e3 != `object` ? false : !!(e3.constructor && typeof e3.constructor.isBuffer == `function` && e3.constructor.isBuffer(e3));
}, C = function(e3, t2, n2, r2) {
  if (u(e3)) {
    var i2 = d(e3) + 1;
    return e3[i2] = t2, f(e3, i2), e3;
  }
  var a2 = [].concat(e3, t2);
  return a2.length > n2 ? l(h(a2, { plainObjects: r2 }), a2.length - 1) : a2;
}, w = function(e3, t2) {
  if (s(e3)) {
    let n2 = [];
    for (let r2 = 0; r2 < e3.length; r2 += 1) n2.push(t2(e3[r2]));
    return n2;
  }
  return t2(e3);
}, T = Object.prototype.hasOwnProperty, E = { brackets: function(e3) {
  return e3 + `[]`;
}, comma: `comma`, indices: function(e3, t2) {
  return e3 + `[` + t2 + `]`;
}, repeat: function(e3) {
  return e3;
} }, D = Array.isArray, O = Array.prototype.push, k = function(e3, t2) {
  O.apply(e3, D(t2) ? t2 : [t2]);
}, A = Date.prototype.toISOString, j = a, M = { addQueryPrefix: false, allowDots: false, allowEmptyArrays: false, arrayFormat: `indices`, delimiter: `&`, encode: true, encodeDotInKeys: false, encoder: y, encodeValuesOnly: false, format: j, formatter: r[j], indices: false, serializeDate: function(e3) {
  return A.call(e3);
}, skipNulls: false, strictNullHandling: false }, N = function(e3) {
  return typeof e3 == `string` || typeof e3 == `number` || typeof e3 == `boolean` || typeof e3 == `symbol` || typeof e3 == `bigint`;
}, P = {}, F = function(e3, t2, n2, r2, i2, a2, o2, s2, c2, l2, u2, d2, f2, p2, m2, h2, g2) {
  let _2 = e3, v2 = g2, y2 = 0, b2 = false;
  for (; (v2 = v2.get(P)) !== void 0 && !b2; ) {
    let t3 = v2.get(e3);
    if (y2 += 1, t3 !== void 0) {
      if (t3 === y2) throw RangeError(`Cyclic object value`);
      b2 = true;
    }
    v2.get(P) === void 0 && (y2 = 0);
  }
  if (typeof l2 == `function` ? _2 = l2(t2, _2) : _2 instanceof Date ? _2 = f2(_2) : n2 === `comma` && D(_2) && (_2 = w(_2, function(e4) {
    return e4 instanceof Date ? f2(e4) : e4;
  })), _2 === null) {
    if (a2) return c2 && !h2 ? c2(t2, M.encoder, `key`, p2) : t2;
    _2 = ``;
  }
  if (N(_2) || S(_2)) return c2 ? [m2(h2 ? t2 : c2(t2, M.encoder, `key`, p2)) + `=` + m2(c2(_2, M.encoder, `value`, p2))] : [m2(t2) + `=` + m2(String(_2))];
  let x = [];
  if (_2 === void 0) return x;
  let C2;
  if (n2 === `comma` && D(_2)) h2 && c2 && (_2 = w(_2, function(e4) {
    return e4 == null ? e4 : c2(e4);
  })), C2 = [{ value: _2.length > 0 ? _2.join(`,`) || null : void 0 }];
  else if (D(l2)) C2 = l2;
  else {
    let e4 = Object.keys(_2);
    C2 = u2 ? e4.sort(u2) : e4;
  }
  let T2 = s2 ? t2.replace(/\./g, `%2E`) : t2, E2 = r2 && D(_2) && _2.length === 1 ? T2 + `[]` : T2;
  if (i2 && D(_2) && _2.length === 0) return E2 + `[]`;
  for (let t3 = 0; t3 < C2.length; ++t3) {
    let v3 = C2[t3], b3 = typeof v3 == `object` && v3.value !== void 0 ? v3.value : _2[v3];
    if (o2 && b3 === null) continue;
    let S2 = d2 && s2 ? v3.replace(/\./g, `%2E`) : v3, w2 = D(_2) ? typeof n2 == `function` ? n2(E2, S2) : E2 : E2 + (d2 ? `.` + S2 : `[` + S2 + `]`);
    g2.set(e3, y2);
    let T3 = /* @__PURE__ */ new WeakMap();
    T3.set(P, g2), k(x, F(b3, w2, n2, r2, i2, a2, o2, s2, n2 === `comma` && h2 && D(_2) ? null : c2, l2, u2, d2, f2, p2, m2, h2, T3));
  }
  return x;
}, I = function(e3) {
  if (!e3) return M;
  if (e3.allowEmptyArrays !== void 0 && typeof e3.allowEmptyArrays != `boolean`) throw TypeError("`allowEmptyArrays` option can only be `true` or `false`, when provided");
  if (e3.encodeDotInKeys !== void 0 && typeof e3.encodeDotInKeys != `boolean`) throw TypeError("`encodeDotInKeys` option can only be `true` or `false`, when provided");
  if (e3.encoder !== null && e3.encoder !== void 0 && typeof e3.encoder != `function`) throw TypeError(`Encoder has to be a function.`);
  let t2 = a;
  if (e3.format !== void 0) {
    if (!T.call(r, e3.format)) throw TypeError(`Unknown format option provided.`);
    t2 = e3.format;
  }
  let n2 = r[t2], i2 = M.filter;
  (typeof e3.filter == `function` || D(e3.filter)) && (i2 = e3.filter);
  let o2;
  if (o2 = e3.arrayFormat in E ? e3.arrayFormat : `indices` in e3 ? e3.indices ? `indices` : `repeat` : M.arrayFormat, `commaRoundTrip` in e3 && typeof e3.commaRoundTrip != `boolean`) throw TypeError("`commaRoundTrip` must be a boolean, or absent");
  let s2 = e3.allowDots === void 0 ? e3.encodeDotInKeys === true || M.allowDots : !!e3.allowDots;
  return { addQueryPrefix: typeof e3.addQueryPrefix == `boolean` ? e3.addQueryPrefix : M.addQueryPrefix, allowDots: s2, allowEmptyArrays: typeof e3.allowEmptyArrays == `boolean` ? !!e3.allowEmptyArrays : M.allowEmptyArrays, arrayFormat: o2, commaRoundTrip: e3.commaRoundTrip, delimiter: e3.delimiter === void 0 ? M.delimiter : e3.delimiter, encode: typeof e3.encode == `boolean` ? e3.encode : M.encode, encodeDotInKeys: typeof e3.encodeDotInKeys == `boolean` ? e3.encodeDotInKeys : M.encodeDotInKeys, encoder: typeof e3.encoder == `function` ? e3.encoder : M.encoder, encodeValuesOnly: typeof e3.encodeValuesOnly == `boolean` ? e3.encodeValuesOnly : M.encodeValuesOnly, filter: i2, format: t2, formatter: n2, serializeDate: typeof e3.serializeDate == `function` ? e3.serializeDate : M.serializeDate, skipNulls: typeof e3.skipNulls == `boolean` ? e3.skipNulls : M.skipNulls, sort: typeof e3.sort == `function` ? e3.sort : null, strictNullHandling: typeof e3.strictNullHandling == `boolean` ? e3.strictNullHandling : M.strictNullHandling };
};
function L(e3, t2) {
  let n2 = e3, r2 = I(t2), i2, a2;
  typeof r2.filter == `function` ? (a2 = r2.filter, n2 = a2(``, n2)) : D(r2.filter) && (a2 = r2.filter, i2 = a2);
  let o2 = [];
  if (typeof n2 != `object` || !n2) return ``;
  let s2 = E[r2.arrayFormat], c2 = s2 === `comma` && r2.commaRoundTrip;
  i2 || (i2 = Object.keys(n2)), r2.sort && i2.sort(r2.sort);
  let l2 = /* @__PURE__ */ new WeakMap();
  for (let e4 = 0; e4 < i2.length; ++e4) {
    let t3 = i2[e4];
    r2.skipNulls && n2[t3] === null || k(o2, F(n2[t3], t3, s2, c2, r2.allowEmptyArrays, r2.strictNullHandling, r2.skipNulls, r2.encodeDotInKeys, r2.encode ? r2.encoder : null, r2.filter, r2.sort, r2.allowDots, r2.serializeDate, r2.format, r2.formatter, r2.encodeValuesOnly, l2));
  }
  let u2 = o2.join(r2.delimiter), d2 = r2.addQueryPrefix === true ? `?` : ``;
  return u2.length > 0 ? d2 + u2 : ``;
}
const R = Object.prototype.hasOwnProperty, z = Array.isArray, B = { allowDots: false, allowEmptyArrays: false, allowPrototypes: false, allowSparse: false, arrayLimit: 20, comma: false, decodeDotInKeys: false, decoder: _, delimiter: `&`, depth: 5, duplicates: `combine`, ignoreQueryPrefix: false, parameterLimit: 1e3, parseArrays: true, plainObjects: false, strictNullHandling: false }, V = function(e3, t2) {
  return e3 && typeof e3 == `string` && t2.comma && e3.indexOf(`,`) > -1 ? e3.split(`,`) : e3;
}, H = function(e3, t2) {
  let n2 = { __proto__: null }, r2 = t2.ignoreQueryPrefix ? e3.replace(/^\?/, ``) : e3, i2 = t2.parameterLimit === 1 / 0 ? void 0 : t2.parameterLimit, a2 = r2.split(t2.delimiter, i2), o2 = 0;
  for (; o2 < a2.length; ++o2) {
    let e4 = a2[o2], r3 = e4.indexOf(`]=`), i3 = r3 === -1 ? e4.indexOf(`=`) : r3 + 1, s2, c2;
    i3 === -1 ? (s2 = t2.decoder(e4, B.decoder, `key`), c2 = t2.strictNullHandling ? null : ``) : (s2 = t2.decoder(e4.slice(0, i3), B.decoder, `key`), c2 = w(V(e4.slice(i3 + 1), t2), function(e5) {
      return t2.decoder(e5, B.decoder, `value`);
    })), e4.indexOf(`[]=`) > -1 && (c2 = z(c2) ? [c2] : c2), t2.comma && z(c2) && c2.length > t2.arrayLimit && (c2 = C([], c2, t2.arrayLimit, t2.plainObjects));
    let l2 = R.call(n2, s2);
    l2 && t2.duplicates === `combine` ? n2[s2] = C(n2[s2], c2, t2.arrayLimit, t2.plainObjects) : l2 && t2.duplicates !== `last` || (n2[s2] = c2);
  }
  return n2;
}, U = function(e3, t2, n2, r2) {
  let i2 = r2 ? t2 : V(t2, n2);
  for (let t3 = e3.length - 1; t3 >= 0; --t3) {
    let r3, a2 = e3[t3];
    if (a2 === `[]` && n2.parseArrays) r3 = u(i2) ? i2 : n2.allowEmptyArrays && (i2 === `` || n2.strictNullHandling && i2 === null) ? [] : C([], i2, n2.arrayLimit, n2.plainObjects);
    else {
      r3 = n2.plainObjects ? /* @__PURE__ */ Object.create(null) : {};
      let e4 = a2.charAt(0) === `[` && a2.charAt(a2.length - 1) === `]` ? a2.slice(1, -1) : a2, t4 = n2.decodeDotInKeys ? e4.replace(/%2E/g, `.`) : e4, o2 = parseInt(t4, 10), s2 = !isNaN(o2) && a2 !== t4 && String(o2) === t4 && o2 >= 0 && n2.parseArrays;
      !n2.parseArrays && t4 === `` ? r3 = { 0: i2 } : s2 && o2 <= n2.arrayLimit ? (r3 = [], r3[o2] = i2) : s2 ? (r3[o2] = i2, l(r3, o2)) : t4 !== `__proto__` && (r3[t4] = i2);
    }
    i2 = r3;
  }
  return i2;
}, W = function(e3, t2, n2, r2) {
  if (!e3) return;
  let i2 = n2.allowDots ? e3.replace(/\.([^.[]+)/g, `[$1]`) : e3, a2 = /(\[[^[\]]*])/, o2 = /(\[[^[\]]*])/g, s2 = n2.depth > 0 && a2.exec(i2), c2 = s2 ? i2.slice(0, s2.index) : i2, l2 = [];
  if (c2) {
    if (!n2.plainObjects && R.call(Object.prototype, c2) && !n2.allowPrototypes) return;
    l2.push(c2);
  }
  let u2 = 0;
  for (; n2.depth > 0 && (s2 = o2.exec(i2)) !== null && u2 < n2.depth; ) {
    if (u2 += 1, !n2.plainObjects && R.call(Object.prototype, s2[1].slice(1, -1)) && !n2.allowPrototypes) return;
    l2.push(s2[1]);
  }
  return s2 && l2.push(`[` + i2.slice(s2.index) + `]`), U(l2, t2, n2, r2);
}, G = function(e3) {
  return B;
};
function K(e3, t2) {
  let n2 = G();
  if (e3 === `` || e3 == null) return n2.plainObjects ? /* @__PURE__ */ Object.create(null) : {};
  let r2 = typeof e3 == `string` ? H(e3, n2) : e3, i2 = n2.plainObjects ? /* @__PURE__ */ Object.create(null) : {}, a2 = Object.keys(r2);
  for (let t3 = 0; t3 < a2.length; ++t3) {
    let o2 = a2[t3], s2 = W(o2, r2[o2], n2, typeof e3 == `string`);
    i2 = g(i2, s2, n2);
  }
  return n2.allowSparse === true ? i2 : b(i2);
}
function q(e3) {
  return e3.replace(/(%[0-9a-f]{2})+/gi, (e4) => {
    try {
      return decodeURIComponent(e4);
    } catch (t2) {
      return e4;
    }
  });
}
var J = class {
  constructor(e3, t2, n2) {
    var r2, i2;
    this.name = e3, this.definition = t2, this.bindings = (r2 = t2.bindings) == null ? {} : r2, this.wheres = (i2 = t2.wheres) == null ? {} : i2, this.config = n2;
  }
  get template() {
    let e3 = `${this.origin}/${this.definition.uri}`.replace(/\/+$/, ``);
    return e3 === `` ? `/` : e3;
  }
  get origin() {
    return this.config.absolute ? this.definition.domain ? `${this.config.url.match(/^\w+:\/\//)[0]}${this.definition.domain}${this.config.port ? `:${this.config.port}` : ``}` : this.config.url : ``;
  }
  get parameterSegments() {
    var e3, t2;
    return (e3 = (t2 = this.template.match(/{[^}?]+\??}/g)) == null ? void 0 : t2.map((e4) => ({ name: e4.replace(/{|\??}/g, ``), required: !/\?}$/.test(e4) }))) == null ? [] : e3;
  }
  matchesUrl(e3) {
    if (!this.definition.methods.includes(`GET`)) return false;
    let t2 = this.template.replace(/[.*+$()[\]]/g, `\\$&`).replace(/(\/?){([^}?]*)(\??)}/g, (e4, t3, n3, r3) => {
      var i3;
      let a2 = `(?<${n3}>${((i3 = this.wheres[n3]) == null ? void 0 : i3.replace(/(^\^)|(\$$)/g, ``)) || `[^/?]+`})`;
      return r3 ? `(${t3}${a2})?` : `${t3}${a2}`;
    }).replace(/^\w+:\/\//, ``), [n2, r2] = e3.replace(/^\w+:\/\//, ``).split(`?`), i2 = RegExp(`^${t2}/?$`).exec(n2);
    if (!i2) try {
      i2 = RegExp(`^${t2}/?$`).exec(decodeURI(n2));
    } catch (e4) {
    }
    if (i2) {
      for (let e4 in i2.groups) typeof i2.groups[e4] == `string` && (i2.groups[e4] = q(i2.groups[e4]));
      return { params: i2.groups, query: K(r2) };
    }
    return false;
  }
  compile(e3) {
    return this.parameterSegments.length ? this.template.replace(/{([^}?]+)(\??)}/g, (t2, n2, r2) => {
      var i2;
      if (!r2 && [null, void 0].includes(e3[n2])) throw Error(`Ziggy error: '${n2}' parameter is required for route '${this.name}'.`);
      if (this.wheres[n2]) {
        var a2;
        if (!RegExp(`^${r2 ? `(${this.wheres[n2]})?` : this.wheres[n2]}$`).test((a2 = e3[n2]) == null ? `` : a2)) throw Error(`Ziggy error: '${n2}' parameter '${e3[n2]}' does not match required format '${this.wheres[n2]}' for route '${this.name}'.`);
      }
      return encodeURI((i2 = e3[n2]) == null ? `` : i2).replace(/%7C/g, `|`).replace(/%25/g, `%`).replace(/\$/g, `%24`);
    }).replace(this.config.absolute ? /(\.[^/]+?)(\/\/)/ : /(^)(\/\/)/, `$1/`).replace(/\/+$/, ``) : this.template;
  }
};
function Y(e3) {
  "@babel/helpers - typeof";
  return Y = typeof Symbol == `function` && typeof Symbol.iterator == `symbol` ? function(e4) {
    return typeof e4;
  } : function(e4) {
    return e4 && typeof Symbol == `function` && e4.constructor === Symbol && e4 !== Symbol.prototype ? `symbol` : typeof e4;
  }, Y(e3);
}
function X(e3, t2) {
  if (Y(e3) != `object` || !e3) return e3;
  var n2;
  if (typeof Symbol < `u` && (n2 = e3[Symbol.toPrimitive]) !== void 0) {
    var r2 = n2.call(e3, t2);
    if (Y(r2) != `object`) return r2;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t2 === `string` ? String : Number)(e3);
}
function ee(e3) {
  var t2 = X(e3, `string`);
  return Y(t2) == `symbol` ? t2 : t2 + ``;
}
function te(e3, t2, n2) {
  return (t2 = ee(t2)) in e3 ? Object.defineProperty(e3, t2, { value: n2, enumerable: true, configurable: true, writable: true }) : e3[t2] = n2, e3;
}
function Z(e3, t2) {
  var n2 = Object.keys(e3);
  if (Object.getOwnPropertySymbols) {
    var r2 = Object.getOwnPropertySymbols(e3);
    t2 && (r2 = r2.filter(function(t3) {
      return Object.getOwnPropertyDescriptor(e3, t3).enumerable;
    })), n2.push.apply(n2, r2);
  }
  return n2;
}
function Q(e3) {
  for (var t2 = 1; t2 < arguments.length; t2++) {
    var n2 = arguments[t2] == null ? {} : arguments[t2];
    t2 % 2 ? Z(Object(n2), true).forEach(function(t3) {
      te(e3, t3, n2[t3]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e3, Object.getOwnPropertyDescriptors(n2)) : Z(Object(n2)).forEach(function(t3) {
      Object.defineProperty(e3, t3, Object.getOwnPropertyDescriptor(n2, t3));
    });
  }
  return e3;
}
var ne = class extends String {
  constructor(e3, t2, n2 = true, r2) {
    var i2;
    if (super(), this._config = r2 == null ? typeof Ziggy < `u` ? Ziggy : (i2 = globalThis) == null ? void 0 : i2.Ziggy : r2, !this._config && typeof document < `u` && document.getElementById(`ziggy-routes-json`) && (globalThis.Ziggy = JSON.parse(document.getElementById(`ziggy-routes-json`).textContent), this._config = globalThis.Ziggy), this._config = Q(Q({}, this._config), {}, { absolute: n2 }), e3) {
      if (!this._config.routes[e3]) throw Error(`Ziggy error: route '${e3}' is not in the route list.`);
      this._route = new J(e3, this._config.routes[e3], this._config), this._params = this._parse(t2);
    }
  }
  toString() {
    let e3 = Object.keys(this._params).filter((e4) => !this._route.parameterSegments.some(({ name: t2 }) => t2 === e4)).filter((e4) => e4 !== `_query`).reduce((e4, t2) => Q(Q({}, e4), {}, { [t2]: this._params[t2] }), {});
    return this._route.compile(this._params) + L(Q(Q({}, e3), this._params._query), { addQueryPrefix: true, arrayFormat: `indices`, encodeValuesOnly: true, skipNulls: true, encoder: (e4, t2) => typeof e4 == `boolean` ? Number(e4) : t2(e4) });
  }
  _unresolve(e3) {
    e3 ? this._config.absolute && e3.startsWith(`/`) && (e3 = this._location().host + e3) : e3 = this._currentUrl();
    let t2 = {}, [n2, r2] = Object.entries(this._config.routes).find(([n3, r3]) => t2 = new J(n3, r3, this._config).matchesUrl(e3)) || [void 0, void 0];
    return Q(Q({ name: n2 }, t2), {}, { route: r2 });
  }
  _currentUrl() {
    let { host: e3, pathname: t2, search: n2 } = this._location();
    return (this._config.absolute ? e3 + t2 : t2.replace(this._config.url.replace(/^\w*:\/\/[^/]+/, ``), ``).replace(/^\/+/, `/`)) + n2;
  }
  current(e3, t2) {
    let { name: n2, params: r2, query: i2, route: a2 } = this._unresolve();
    if (!e3) return n2;
    let o2 = RegExp(`^${e3.replace(/\./g, `\\.`).replace(/\*/g, `.*`)}$`).test(n2);
    if ([null, void 0].includes(t2) || !o2) return o2;
    let s2 = new J(n2, a2, this._config);
    t2 = this._parse(t2, s2);
    let c2 = Q(Q({}, r2), i2);
    if (Object.values(t2).every((e4) => !e4) && !Object.values(c2).some((e4) => e4 !== void 0)) return true;
    let l2 = (e4, t3) => Object.entries(e4).every(([e5, n3]) => Array.isArray(n3) && Array.isArray(t3[e5]) ? n3.every((n4) => t3[e5].includes(n4) || t3[e5].includes(q(String(n4)))) : typeof n3 == `object` && typeof t3[e5] == `object` && n3 !== null && t3[e5] !== null ? l2(n3, t3[e5]) : t3[e5] == n3 || t3[e5] == q(String(n3)));
    return l2(t2, c2);
  }
  _location() {
    var e3, t2, n2;
    let { host: r2 = ``, pathname: i2 = ``, search: a2 = `` } = typeof window < `u` ? window.location : {}, o2 = typeof this._config.location == `string` ? new URL(this._config.location) : this._config.location;
    return { host: (e3 = o2 == null ? void 0 : o2.host) == null ? r2 : e3, pathname: (t2 = o2 == null ? void 0 : o2.pathname) == null ? i2 : t2, search: (n2 = o2 == null ? void 0 : o2.search) == null ? a2 : n2 };
  }
  get params() {
    let { params: e3, query: t2 } = this._unresolve();
    return Q(Q({}, e3), t2);
  }
  get routeParams() {
    return this._unresolve().params;
  }
  get queryParams() {
    return this._unresolve().query;
  }
  has(e3) {
    return this._config.routes.hasOwnProperty(e3);
  }
  _parse(e3 = {}, t2 = this._route) {
    e3 != null || (e3 = {}), e3 = [`string`, `number`].includes(typeof e3) ? [e3] : e3;
    let n2 = t2.parameterSegments.filter(({ name: e4 }) => !this._config.defaults[e4]);
    return Array.isArray(e3) ? e3 = e3.reduce((e4, t3, r2) => n2[r2] ? Q(Q({}, e4), {}, { [n2[r2].name]: t3 }) : typeof t3 == `object` ? Q(Q({}, e4), t3) : Q(Q({}, e4), {}, { [t3]: `` }), {}) : n2.length === 1 && !e3.hasOwnProperty(n2[0].name) && (e3.hasOwnProperty(Object.values(t2.bindings)[0]) || e3.hasOwnProperty(`id`)) && (e3 = { [n2[0].name]: e3 }), Q(Q({}, this._defaults(t2)), this._substituteBindings(e3, t2));
  }
  _defaults(e3) {
    return e3.parameterSegments.filter(({ name: e4 }) => this._config.defaults[e4]).reduce((e4, { name: t2 }, n2) => Q(Q({}, e4), {}, { [t2]: this._config.defaults[t2] }), {});
  }
  _substituteBindings(e3, { bindings: t2, parameterSegments: n2 }) {
    return Object.entries(e3).reduce((e4, [r2, i2]) => {
      if (!i2 || typeof i2 != `object` || Array.isArray(i2) || !n2.some(({ name: e5 }) => e5 === r2)) return Q(Q({}, e4), {}, { [r2]: i2 });
      let a2 = i2.hasOwnProperty(t2[r2]) ? t2[r2] : i2.hasOwnProperty(`id`) ? `id` : void 0;
      if (a2 === void 0) throw Error(`Ziggy error: object passed as '${r2}' parameter is missing route model binding key '${t2[r2]}'.`);
      return Q(Q({}, e4), {}, { [r2]: i2[a2] });
    }, {});
  }
  valueOf() {
    return this.toString();
  }
};
function $(e3, t2, n2, r2) {
  let i2 = new ne(e3, t2, n2, r2);
  return e3 ? i2.toString() : i2;
}
const re = { install(e3, t2) {
  let n2 = (e4, n3, r2, i2 = t2) => $(e4, n3, r2, typeof i2 == `function` ? i2() : i2);
  parseInt(e3.version) > 2 ? (e3.config.globalProperties.route = n2, e3.provide(`route`, n2)) : e3.mixin({ methods: { route: n2 } });
} };
const appName = "Laravel";
createServer(
  (page) => createInertiaApp({
    page,
    title: (title) => `${title} - ${appName}`,
    resolve: async (name) => await resolvePageComponent(
      `./Pages/${name}.vue`,
      /* @__PURE__ */ Object.assign({ "./Pages/About.vue": () => import("./assets/About-DxxdN3E4.js"), "./Pages/Auth/ConfirmPassword.vue": () => import("./assets/ConfirmPassword-BjKLZBHD.js"), "./Pages/Auth/ForgotPassword.vue": () => import("./assets/ForgotPassword-CnY22Z0L.js"), "./Pages/Auth/Login.vue": () => import("./assets/Login-0Stnbs7o.js"), "./Pages/Auth/Register.vue": () => import("./assets/Register-Dxdcp3xP.js"), "./Pages/Auth/ResetPassword.vue": () => import("./assets/ResetPassword-Dgv5AcfN.js"), "./Pages/Auth/VerifyEmail.vue": () => import("./assets/VerifyEmail-DZ0UK_ew.js"), "./Pages/Dashboard.vue": () => import("./assets/Dashboard-Bv_K7diU.js"), "./Pages/FormulirPengantar.vue": () => import("./assets/FormulirPengantar-D2qqwT6E.js"), "./Pages/JenisForms/Create.vue": () => import("./assets/Create-DwFrs1c7.js"), "./Pages/JenisForms/Edit.vue": () => import("./assets/Edit-De4E3zeo.js"), "./Pages/JenisForms/Index.vue": () => import("./assets/Index-CCJuku1x.js"), "./Pages/JenisForms/Show.vue": () => import("./assets/Show-B3cVLxbo.js"), "./Pages/JenisSurat/Create.vue": () => import("./assets/Create-D2pY7iLl.js"), "./Pages/JenisSurat/Edit.vue": () => import("./assets/Edit-DNfMlAxK.js"), "./Pages/JenisSurat/Index.vue": () => import("./assets/Index-DQ3wmGQ2.js"), "./Pages/JenisSurat/Show.vue": () => import("./assets/Show-BufQf9ws.js"), "./Pages/Notifications/Index.vue": () => import("./assets/Index-V58TsCDG.js"), "./Pages/Pengajuan/AdminIndex.vue": () => import("./assets/AdminIndex-BWnkKc-z.js"), "./Pages/Pengajuan/Create.vue": () => import("./assets/Create-CumLkJ1k.js"), "./Pages/Pengajuan/Detail.vue": () => import("./assets/Detail-Bq6UWLgM.js"), "./Pages/Pengajuan/Partials/ApplicantFields.vue": () => import("./assets/ApplicantFields-BjVNJNDi.js"), "./Pages/Pengajuan/Partials/ExtraTemplateFields.vue": () => import("./assets/ExtraTemplateFields-DXqasbRt.js"), "./Pages/Pengajuan/Partials/RequirementUploads.vue": () => import("./assets/RequirementUploads-shywxEoC.js"), "./Pages/Pengajuan/Riwayat.vue": () => import("./assets/Riwayat-Doudlnlp.js"), "./Pages/Persyaratan/Create.vue": () => import("./assets/Create-DKfEFavA.js"), "./Pages/Persyaratan/Edit.vue": () => import("./assets/Edit-DeKbnoyR.js"), "./Pages/Persyaratan/Index.vue": () => import("./assets/Index-CfvqQLOk.js"), "./Pages/Persyaratan/Show.vue": () => import("./assets/Show-B9ezCD45.js"), "./Pages/PortalActivities.vue": () => import("./assets/PortalActivities-useLb8O_.js"), "./Pages/PortalNews.vue": () => import("./assets/PortalNews-BxUS0rD-.js"), "./Pages/PortalProfile.vue": () => import("./assets/PortalProfile-r0AJvoRx.js"), "./Pages/Profile/Edit.vue": () => import("./assets/Edit-BGQcKkNH.js"), "./Pages/Profile/Partials/DeleteUserForm.vue": () => import("./assets/DeleteUserForm-D9MRh8sn.js"), "./Pages/Profile/Partials/UpdatePasswordForm.vue": () => import("./assets/UpdatePasswordForm-CpSsLFZ7.js"), "./Pages/Profile/Partials/UpdateProfileInformationForm.vue": () => import("./assets/UpdateProfileInformationForm-BPsljTZH.js"), "./Pages/Roles/Create.vue": () => import("./assets/Create-DARBGu7B.js"), "./Pages/Roles/Edit.vue": () => import("./assets/Edit-CkxGWXak.js"), "./Pages/Roles/Index.vue": () => import("./assets/Index-BJPYzTuX.js"), "./Pages/Roles/Show.vue": () => import("./assets/Show-C7FM6BLE.js"), "./Pages/Users/Create.vue": () => import("./assets/Create-CU5F1gA2.js"), "./Pages/Users/Edit.vue": () => import("./assets/Edit-B1HgZXQB.js"), "./Pages/Users/Index.vue": () => import("./assets/Index-D8jm1PpF.js"), "./Pages/Users/Show.vue": () => import("./assets/Show-DW7F5bg6.js"), "./Pages/Welcome.vue": () => import("./assets/Welcome-BWLHVjPZ.js") })
    ),
    setup({ App, props, plugin }) {
      var _a;
      const app = createSSRApp({ render: () => h$1(App, props) }).use(plugin);
      const ziggyConfig = (_a = props.initialPage.props) == null ? void 0 : _a.ziggy;
      if (ziggyConfig && typeof ziggyConfig.location === "string") {
        app.use(re, {
          ...ziggyConfig,
          location: new URL(ziggyConfig.location)
        });
      } else {
        app.use(re);
      }
      return app;
    },
    render: renderToString
  })
);
