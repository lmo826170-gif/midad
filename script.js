function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }
function _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }
function _regeneratorRuntime() { "use strict"; /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */ _regeneratorRuntime = function _regeneratorRuntime() { return e; }; var t, e = {}, r = Object.prototype, n = r.hasOwnProperty, o = Object.defineProperty || function (t, e, r) { t[e] = r.value; }, i = "function" == typeof Symbol ? Symbol : {}, a = i.iterator || "@@iterator", c = i.asyncIterator || "@@asyncIterator", u = i.toStringTag || "@@toStringTag"; function define(t, e, r) { return Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }), t[e]; } try { define({}, ""); } catch (t) { define = function define(t, e, r) { return t[e] = r; }; } function wrap(t, e, r, n) { var i = e && e.prototype instanceof Generator ? e : Generator, a = Object.create(i.prototype), c = new Context(n || []); return o(a, "_invoke", { value: makeInvokeMethod(t, r, c) }), a; } function tryCatch(t, e, r) { try { return { type: "normal", arg: t.call(e, r) }; } catch (t) { return { type: "throw", arg: t }; } } e.wrap = wrap; var h = "suspendedStart", l = "suspendedYield", f = "executing", s = "completed", y = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} var p = {}; define(p, a, function () { return this; }); var d = Object.getPrototypeOf, v = d && d(d(values([]))); v && v !== r && n.call(v, a) && (p = v); var g = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(p); function defineIteratorMethods(t) { ["next", "throw", "return"].forEach(function (e) { define(t, e, function (t) { return this._invoke(e, t); }); }); } function AsyncIterator(t, e) { function invoke(r, o, i, a) { var c = tryCatch(t[r], t, o); if ("throw" !== c.type) { var u = c.arg, h = u.value; return h && "object" == _typeof(h) && n.call(h, "__await") ? e.resolve(h.__await).then(function (t) { invoke("next", t, i, a); }, function (t) { invoke("throw", t, i, a); }) : e.resolve(h).then(function (t) { u.value = t, i(u); }, function (t) { return invoke("throw", t, i, a); }); } a(c.arg); } var r; o(this, "_invoke", { value: function value(t, n) { function callInvokeWithMethodAndArg() { return new e(function (e, r) { invoke(t, n, e, r); }); } return r = r ? r.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg) : callInvokeWithMethodAndArg(); } }); } function makeInvokeMethod(e, r, n) { var o = h; return function (i, a) { if (o === f) throw Error("Generator is already running"); if (o === s) { if ("throw" === i) throw a; return { value: t, done: !0 }; } for (n.method = i, n.arg = a;;) { var c = n.delegate; if (c) { var u = maybeInvokeDelegate(c, n); if (u) { if (u === y) continue; return u; } } if ("next" === n.method) n.sent = n._sent = n.arg;else if ("throw" === n.method) { if (o === h) throw o = s, n.arg; n.dispatchException(n.arg); } else "return" === n.method && n.abrupt("return", n.arg); o = f; var p = tryCatch(e, r, n); if ("normal" === p.type) { if (o = n.done ? s : l, p.arg === y) continue; return { value: p.arg, done: n.done }; } "throw" === p.type && (o = s, n.method = "throw", n.arg = p.arg); } }; } function maybeInvokeDelegate(e, r) { var n = r.method, o = e.iterator[n]; if (o === t) return r.delegate = null, "throw" === n && e.iterator["return"] && (r.method = "return", r.arg = t, maybeInvokeDelegate(e, r), "throw" === r.method) || "return" !== n && (r.method = "throw", r.arg = new TypeError("The iterator does not provide a '" + n + "' method")), y; var i = tryCatch(o, e.iterator, r.arg); if ("throw" === i.type) return r.method = "throw", r.arg = i.arg, r.delegate = null, y; var a = i.arg; return a ? a.done ? (r[e.resultName] = a.value, r.next = e.nextLoc, "return" !== r.method && (r.method = "next", r.arg = t), r.delegate = null, y) : a : (r.method = "throw", r.arg = new TypeError("iterator result is not an object"), r.delegate = null, y); } function pushTryEntry(t) { var e = { tryLoc: t[0] }; 1 in t && (e.catchLoc = t[1]), 2 in t && (e.finallyLoc = t[2], e.afterLoc = t[3]), this.tryEntries.push(e); } function resetTryEntry(t) { var e = t.completion || {}; e.type = "normal", delete e.arg, t.completion = e; } function Context(t) { this.tryEntries = [{ tryLoc: "root" }], t.forEach(pushTryEntry, this), this.reset(!0); } function values(e) { if (e || "" === e) { var r = e[a]; if (r) return r.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) { var o = -1, i = function next() { for (; ++o < e.length;) if (n.call(e, o)) return next.value = e[o], next.done = !1, next; return next.value = t, next.done = !0, next; }; return i.next = i; } } throw new TypeError(_typeof(e) + " is not iterable"); } return GeneratorFunction.prototype = GeneratorFunctionPrototype, o(g, "constructor", { value: GeneratorFunctionPrototype, configurable: !0 }), o(GeneratorFunctionPrototype, "constructor", { value: GeneratorFunction, configurable: !0 }), GeneratorFunction.displayName = define(GeneratorFunctionPrototype, u, "GeneratorFunction"), e.isGeneratorFunction = function (t) { var e = "function" == typeof t && t.constructor; return !!e && (e === GeneratorFunction || "GeneratorFunction" === (e.displayName || e.name)); }, e.mark = function (t) { return Object.setPrototypeOf ? Object.setPrototypeOf(t, GeneratorFunctionPrototype) : (t.__proto__ = GeneratorFunctionPrototype, define(t, u, "GeneratorFunction")), t.prototype = Object.create(g), t; }, e.awrap = function (t) { return { __await: t }; }, defineIteratorMethods(AsyncIterator.prototype), define(AsyncIterator.prototype, c, function () { return this; }), e.AsyncIterator = AsyncIterator, e.async = function (t, r, n, o, i) { void 0 === i && (i = Promise); var a = new AsyncIterator(wrap(t, r, n, o), i); return e.isGeneratorFunction(r) ? a : a.next().then(function (t) { return t.done ? t.value : a.next(); }); }, defineIteratorMethods(g), define(g, u, "Generator"), define(g, a, function () { return this; }), define(g, "toString", function () { return "[object Generator]"; }), e.keys = function (t) { var e = Object(t), r = []; for (var n in e) r.push(n); return r.reverse(), function next() { for (; r.length;) { var t = r.pop(); if (t in e) return next.value = t, next.done = !1, next; } return next.done = !0, next; }; }, e.values = values, Context.prototype = { constructor: Context, reset: function reset(e) { if (this.prev = 0, this.next = 0, this.sent = this._sent = t, this.done = !1, this.delegate = null, this.method = "next", this.arg = t, this.tryEntries.forEach(resetTryEntry), !e) for (var r in this) "t" === r.charAt(0) && n.call(this, r) && !isNaN(+r.slice(1)) && (this[r] = t); }, stop: function stop() { this.done = !0; var t = this.tryEntries[0].completion; if ("throw" === t.type) throw t.arg; return this.rval; }, dispatchException: function dispatchException(e) { if (this.done) throw e; var r = this; function handle(n, o) { return a.type = "throw", a.arg = e, r.next = n, o && (r.method = "next", r.arg = t), !!o; } for (var o = this.tryEntries.length - 1; o >= 0; --o) { var i = this.tryEntries[o], a = i.completion; if ("root" === i.tryLoc) return handle("end"); if (i.tryLoc <= this.prev) { var c = n.call(i, "catchLoc"), u = n.call(i, "finallyLoc"); if (c && u) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } else if (c) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); } else { if (!u) throw Error("try statement without catch or finally"); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } } } }, abrupt: function abrupt(t, e) { for (var r = this.tryEntries.length - 1; r >= 0; --r) { var o = this.tryEntries[r]; if (o.tryLoc <= this.prev && n.call(o, "finallyLoc") && this.prev < o.finallyLoc) { var i = o; break; } } i && ("break" === t || "continue" === t) && i.tryLoc <= e && e <= i.finallyLoc && (i = null); var a = i ? i.completion : {}; return a.type = t, a.arg = e, i ? (this.method = "next", this.next = i.finallyLoc, y) : this.complete(a); }, complete: function complete(t, e) { if ("throw" === t.type) throw t.arg; return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && e && (this.next = e), y; }, finish: function finish(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.finallyLoc === t) return this.complete(r.completion, r.afterLoc), resetTryEntry(r), y; } }, "catch": function _catch(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.tryLoc === t) { var n = r.completion; if ("throw" === n.type) { var o = n.arg; resetTryEntry(r); } return o; } } throw Error("illegal catch attempt"); }, delegateYield: function delegateYield(e, r, n) { return this.delegate = { iterator: values(e), resultName: r, nextLoc: n }, "next" === this.method && (this.arg = t), y; } }, e; }
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
import { c as _c } from "react/compiler-runtime";
import React, { useState, useEffect, useCallback, useMemo, useRef } from "react";
import { createClient } from "@supabase/supabase-js";

/* =========================
هوية مِداد
========================= */
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
var APP_NAME = "مِداد";
var APP_DESCRIPTION = "مساحة للكلمة، ولمن يحملها.";
var COLORS = {
  ivory: "#F4EFE5",
  burgundy: "#76283D",
  purple: "#30203F",
  white: "#FFFFFF",
  text: "#29232A",
  muted: "#8A8182",
  border: "#E4DAD0",
  background: "#FBF8F2"
};
var MIDAD_ICON_URL = "https://slcgenbcbxykdwoetrze.supabase.co/storage/v1/object/public/midad-assets/file_000000004d849211a9a5ebd898c9f799.png";

/* =========================
اتصال Supabase
========================= */

var SUPABASE_URL = "https://slcgenbcbxykdwoetrze.supabase.co";
var SUPABASE_ANON_KEY = "sb_publishable_S2cxuWvmUtlxBoO2QA6N6g_rYcQ19JS";
var supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true
  }
});

/* =========================
ثوابت التطبيق
========================= */

var POST_TYPES = ["شعر", "نص نثري", "خاطرة", "مقال", "رواية"];
var VISIBILITY_OPTIONS = [{
  value: "public",
  label: "عام"
}, {
  value: "followers",
  label: "المتابعون فقط"
}, {
  value: "private",
  label: "خاص"
}];
var NAV_ITEMS = [{
  id: "home",
  label: "الرئيسية",
  icon: "⌂"
}, {
  id: "space",
  label: "مساحتي",
  icon: "▤"
}, {
  id: "community",
  label: "المجتمع",
  icon: "◎"
}, {
  id: "discover",
  label: "اكتشف",
  icon: "⌕"
}, {
  id: "account",
  label: "حسابي",
  icon: "♙"
}];

/* =========================
أدوات مساعدة
========================= */

function formatDate(value) {
  if (!value) return "";
  var date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("ar-SA", {
    dateStyle: "medium"
  }).format(date);
}
function formatCount(value) {
  return new Intl.NumberFormat("ar-SA").format(Number(value) || 0);
}
function getInitials(name) {
  if (!name || typeof name !== "string") return "م";
  return name.trim().split(/\s+/).slice(0, 2).map(function (word) {
    return word[0];
  }).join("");
}
function getErrorMessage(error) {
  return (error === null || error === void 0 ? void 0 : error.message) || "حدث خطأ غير متوقع. حاولي مرة أخرى.";
}
function isValidUser(user) {
  return Boolean(user && _typeof(user) === "object" && typeof user.id === "string" && user.id.length > 0);
}
function isValidPost(post) {
  return Boolean(post && _typeof(post) === "object" && typeof post.id === "string");
}
function normalizeProfile(profile) {
  if (!profile || _typeof(profile) !== "object") {
    return null;
  }
  return _objectSpread(_objectSpread({}, profile), {}, {
    username: profile.username || "",
    full_name: profile.full_name || "عضو مِداد",
    bio: profile.bio || "",
    avatar_url: profile.avatar_url || null
  });
}
function getProfileName(profile) {
  return (profile === null || profile === void 0 ? void 0 : profile.full_name) || (profile === null || profile === void 0 ? void 0 : profile.username) || "عضو مِداد";
}
function fieldLabel(text) {
  return /*#__PURE__*/_jsx("label", {
    className: "midad-field-label",
    children: text
  });
}
function EmptyMessage(t0) {
  var $ = _c(7);
  var title = t0.title,
    description = t0.description;
  var t1;
  if ($[0] !== title) {
    t1 = /*#__PURE__*/_jsx("h3", {
      children: title
    });
    $[0] = title;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  var t2;
  if ($[2] !== description) {
    t2 = description ? /*#__PURE__*/_jsx("p", {
      children: description
    }) : null;
    $[2] = description;
    $[3] = t2;
  } else {
    t2 = $[3];
  }
  var t3;
  if ($[4] !== t1 || $[5] !== t2) {
    t3 = /*#__PURE__*/_jsxs("div", {
      className: "midad-empty",
      children: [t1, t2]
    });
    $[4] = t1;
    $[5] = t2;
    $[6] = t3;
  } else {
    t3 = $[6];
  }
  return t3;
}
function ErrorMessage(t0) {
  var $ = _c(2);
  var message = t0.message;
  if (!message) {
    return null;
  }
  var t1;
  if ($[0] !== message) {
    t1 = /*#__PURE__*/_jsx("div", {
      className: "midad-error",
      role: "alert",
      children: message
    });
    $[0] = message;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  return t1;
}
function LoadingMessage(t0) {
  var $ = _c(3);
  var t1 = t0.text;
  var text = t1 === undefined ? "\u062C\u0627\u0631\u064D \u0627\u0644\u062A\u062D\u0645\u064A\u0644..." : t1;
  var t2;
  if ($[0] === Symbol["for"]("react.memo_cache_sentinel")) {
    t2 = /*#__PURE__*/_jsx("span", {
      className: "midad-spinner"
    });
    $[0] = t2;
  } else {
    t2 = $[0];
  }
  var t3;
  if ($[1] !== text) {
    t3 = /*#__PURE__*/_jsxs("div", {
      className: "midad-loading",
      role: "status",
      children: [t2, /*#__PURE__*/_jsx("span", {
        children: text
      })]
    });
    $[1] = text;
    $[2] = t3;
  } else {
    t3 = $[2];
  }
  return t3;
}

/* =========================
حماية الجلسة
========================= */
function getCurrentSession() {
  return _getCurrentSession.apply(this, arguments);
}
function _getCurrentSession() {
  _getCurrentSession = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee36() {
    var _yield$supabase$auth$4, data, error;
    return _regeneratorRuntime().wrap(function _callee36$(_context36) {
      while (1) switch (_context36.prev = _context36.next) {
        case 0:
          _context36.next = 2;
          return supabase.auth.getSession();
        case 2:
          _yield$supabase$auth$4 = _context36.sent;
          data = _yield$supabase$auth$4.data;
          error = _yield$supabase$auth$4.error;
          if (!error) {
            _context36.next = 7;
            break;
          }
          throw error;
        case 7:
          return _context36.abrupt("return", (data === null || data === void 0 ? void 0 : data.session) || null);
        case 8:
        case "end":
          return _context36.stop();
      }
    }, _callee36);
  }));
  return _getCurrentSession.apply(this, arguments);
}
function getCurrentUser() {
  return _getCurrentUser.apply(this, arguments);
}
/* =========================
التصميم العام لمِداد
========================= */
function _getCurrentUser() {
  _getCurrentUser = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee37() {
    var session, user;
    return _regeneratorRuntime().wrap(function _callee37$(_context37) {
      while (1) switch (_context37.prev = _context37.next) {
        case 0:
          _context37.next = 2;
          return getCurrentSession();
        case 2:
          session = _context37.sent;
          user = (session === null || session === void 0 ? void 0 : session.user) || null;
          return _context37.abrupt("return", isValidUser(user) ? user : null);
        case 5:
        case "end":
          return _context37.stop();
      }
    }, _callee37);
  }));
  return _getCurrentUser.apply(this, arguments);
}
var GLOBAL_STYLES = "\n@import url('https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap');\n\n:root {\nfont-family: 'IBM Plex Sans Arabic', sans-serif;\ncolor: #29232A;\nbackground: #FBF8F2;\nfont-synthesis: none;\ntext-rendering: optimizeLegibility;\n}\n\n- {\n  box-sizing: border-box;\n  }\n\nbody {\nmargin: 0;\nmin-width: 320px;\nbackground: #FBF8F2;\n}\n\nbutton, input, textarea, select {\nfont: inherit;\n}\n\nbutton {\ncursor: pointer;\n}\n\nbutton:disabled {\ncursor: not-allowed;\nopacity: .55;\n}\n\n.midad-app {\nmin-height: 100vh;\nbackground: #FBF8F2;\ncolor: #29232A;\ndirection: rtl;\npadding-bottom: 82px;\n}\n\n.midad-app.dark {\nbackground: #211B26;\ncolor: #F4EFE5;\n}\n\n.midad-container {\nwidth: min(100%, 760px);\nmargin: auto;\npadding: 0 18px;\n}\n\n.midad-header {\nposition: sticky;\ntop: 0;\nz-index: 20;\nbackground: rgba(251,248,242,.94);\nbackdrop-filter: blur(14px);\nborder-bottom: 1px solid #E4DAD0;\n}\n\n.dark .midad-header {\nbackground: rgba(33,27,38,.94);\nborder-color: #493B4B;\n}\n\n.midad-header-inner {\nmax-width: 760px;\nmargin: auto;\nmin-height: 68px;\npadding: 10px 18px;\ndisplay: flex;\nalign-items: center;\njustify-content: space-between;\ngap: 12px;\n}\n\n.midad-brand {\ndisplay: flex;\nalign-items: center;\ngap: 10px;\n}\n\n.midad-brand-name {\nfont-family: 'Amiri', serif;\nfont-size: 29px;\nfont-weight: 700;\ncolor: #76283D;\nline-height: 1;\n}\n\n.dark .midad-brand-name {\ncolor: #D69AAA;\n}\n\n.midad-brand-description {\nfont-size: 11px;\ncolor: #8A8182;\nmargin-top: 4px;\n}\n\n.midad-logo {\nwidth: 42px;\nheight: 42px;\nobject-fit: contain;\nborder-radius: 12px;\n}\n\n.midad-main-content {\nwidth: min(100%, 760px);\nmargin: auto;\npadding: 22px 18px;\n}\n\n.midad-section {\nmargin-bottom: 24px;\n}\n\n.midad-section-heading {\nfont-size: 20px;\nfont-weight: 700;\nmargin: 0 0 16px;\n}\n\n.midad-muted {\ncolor: #8A8182;\nfont-size: 13px;\n}\n\n.midad-card {\nbackground: #FFFFFF;\nborder: 1px solid #E4DAD0;\nborder-radius: 16px;\npadding: 18px;\nmargin-bottom: 14px;\n}\n\n.dark .midad-card {\nbackground: #302838;\nborder-color: #493B4B;\n}\n\n.midad-input {\ndisplay: block;\nwidth: 100%;\nborder: 1px solid #E4DAD0;\nbackground: #FFFFFF;\ncolor: #29232A;\npadding: 12px 14px;\nborder-radius: 11px;\noutline: none;\nmargin-top: 7px;\ntransition: border-color .2s;\n}\n\n.midad-input:focus {\nborder-color: #76283D;\n}\n\n.dark .midad-input {\nbackground: #211B26;\nborder-color: #493B4B;\ncolor: #F4EFE5;\n}\n\n.midad-textarea {\nmin-height: 150px;\nresize: vertical;\nline-height: 1.9;\n}\n\n.midad-field-label {\ndisplay: block;\nfont-size: 13px;\nfont-weight: 600;\nmargin: 14px 0 5px;\n}\n\n.midad-primary,\n.midad-secondary {\nborder: 0;\nborder-radius: 11px;\npadding: 11px 18px;\nfont-weight: 600;\ntransition: opacity .2s, transform .2s;\n}\n\n.midad-primary {\ncolor: white;\nbackground: #76283D;\n}\n\n.midad-secondary {\ncolor: #76283D;\nbackground: #F4EFE5;\nborder: 1px solid #E4DAD0;\n}\n\n.dark .midad-secondary {\nbackground: #493B4B;\nborder-color: #655365;\ncolor: #F4EFE5;\n}\n\n.midad-primary:hover,\n.midad-secondary:hover {\nopacity: .88;\n}\n\n.midad-primary:active,\n.midad-secondary:active {\ntransform: scale(.98);\n}\n\n.midad-full-button {\nwidth: 100%;\nmargin-top: 15px;\n}\n\n.midad-divider {\nheight: 1px;\nbackground: #E4DAD0;\nborder: 0;\nmargin: 18px 0;\n}\n\n.dark .midad-divider {\nbackground: #493B4B;\n}\n\n.midad-empty {\ntext-align: center;\npadding: 35px 18px;\ncolor: #8A8182;\n}\n\n.midad-empty h3 {\ncolor: inherit;\nfont-size: 17px;\nmargin: 0 0 8px;\n}\n\n.midad-empty p {\nfont-size: 13px;\nline-height: 1.8;\nmargin: 0;\n}\n\n.midad-post {\nbackground: #FFFFFF;\nborder-bottom: 1px solid #E4DAD0;\npadding: 20px 2px;\n}\n\n.dark .midad-post {\nbackground: #211B26;\nborder-color: #493B4B;\n}\n\n.midad-post-content {\nwhite-space: pre-wrap;\noverflow-wrap: anywhere;\nline-height: 2;\nfont-family: 'Amiri', serif;\nfont-size: 19px;\nmargin: 14px 0;\n}\n\n.midad-post-header {\ndisplay: flex;\nalign-items: center;\ngap: 10px;\n}\n\n.midad-post-author {\nfont-weight: 700;\nfont-size: 14px;\n}\n\n.midad-post-meta {\ncolor: #8A8182;\nfont-size: 11px;\nmargin-top: 3px;\n}\n\n.midad-post-actions {\ndisplay: flex;\nalign-items: center;\njustify-content: space-between;\nflex-wrap: wrap;\ngap: 8px;\npadding-top: 10px;\n}\n\n.midad-action-button {\nborder: 0;\nbackground: transparent;\ncolor: #8A8182;\npadding: 7px 5px;\nfont-size: 12px;\nborder-radius: 8px;\n}\n\n.midad-action-button:hover {\nbackground: #F4EFE5;\ncolor: #76283D;\n}\n\n.dark .midad-action-button:hover {\nbackground: #493B4B;\n}\n\n.midad-avatar {\nwidth: 42px;\nheight: 42px;\nborder-radius: 50%;\nbackground: #76283D;\ncolor: white;\ndisplay: flex;\nalign-items: center;\njustify-content: center;\noverflow: hidden;\nflex-shrink: 0;\nfont-weight: 700;\n}\n\n.midad-avatar img {\nwidth: 100%;\nheight: 100%;\nobject-fit: cover;\n}\n\n.midad-bottom-nav {\nposition: fixed;\nbottom: 0;\nright: 0;\nleft: 0;\nz-index: 30;\nbackground: rgba(255,255,255,.96);\nbackdrop-filter: blur(15px);\nborder-top: 1px solid #E4DAD0;\ndisplay: flex;\njustify-content: center;\npadding: 8px 4px max(8px, env(safe-area-inset-bottom));\n}\n\n.dark .midad-bottom-nav {\nbackground: rgba(48,40,56,.97);\nborder-color: #493B4B;\n}\n\n.midad-nav-inner {\nwidth: min(100%, 760px);\ndisplay: flex;\njustify-content: space-around;\n}\n\n.midad-nav-button {\nborder: 0;\nbackground: transparent;\ncolor: #8A8182;\ndisplay: flex;\nflex-direction: column;\nalign-items: center;\ngap: 3px;\nmin-width: 58px;\npadding: 5px 4px;\nborder-radius: 10px;\nfont-size: 10px;\n}\n\n.midad-nav-icon {\nfont-size: 23px;\nline-height: 1.2;\n}\n\n.midad-nav-button.active {\ncolor: #76283D;\nfont-weight: 700;\n}\n\n.dark .midad-nav-button.active {\ncolor: #D69AAA;\n}\n\n.midad-modal-backdrop {\nposition: fixed;\ninset: 0;\nz-index: 60;\nbackground: rgba(20,15,22,.58);\ndisplay: flex;\nalign-items: center;\njustify-content: center;\npadding: 16px;\n}\n\n.midad-modal {\nwidth: min(100%, 560px);\nmax-height: 85vh;\noverflow-y: auto;\nbackground: #FFFFFF;\ncolor: #29232A;\nborder-radius: 18px;\npadding: 20px;\n}\n\n.dark .midad-modal {\nbackground: #302838;\ncolor: #F4EFE5;\n}\n\n.midad-modal-header {\ndisplay: flex;\nalign-items: center;\njustify-content: space-between;\ngap: 12px;\nmargin-bottom: 15px;\n}\n\n.midad-icon-button {\nborder: 0;\nbackground: transparent;\ncolor: inherit;\nfont-size: 22px;\npadding: 5px 9px;\nborder-radius: 8px;\n}\n\n.midad-error {\ncolor: #A52D36;\nbackground: #FCEBEC;\nborder: 1px solid #F1C7CB;\npadding: 11px 13px;\nborder-radius: 10px;\nfont-size: 13px;\nline-height: 1.7;\nmargin: 12px 0;\n}\n\n.midad-loading {\ndisplay: flex;\njustify-content: center;\nalign-items: center;\ngap: 10px;\npadding: 35px 10px;\ncolor: #8A8182;\nfont-size: 13px;\n}\n\n.midad-spinner {\nwidth: 20px;\nheight: 20px;\nborder: 2px solid #E4DAD0;\nborder-top-color: #76283D;\nborder-radius: 50%;\nanimation: midad-spin .8s linear infinite;\n}\n\n@keyframes midad-spin {\nto { transform: rotate(360deg); }\n}\n\n.midad-setting-row {\ndisplay: flex;\nalign-items: center;\njustify-content: space-between;\ngap: 12px;\npadding: 15px 0;\nborder-bottom: 1px solid #E4DAD0;\n}\n\n.dark .midad-setting-row {\nborder-color: #493B4B;\n}\n\n.midad-setting-row:last-child {\nborder-bottom: 0;\n}\n\n.midad-auth-page {\nmin-height: 100vh;\ndisplay: flex;\njustify-content: center;\nalign-items: center;\npadding: 25px 18px;\n}\n\n.midad-auth-card {\nwidth: min(100%, 430px);\nbackground: #FFFFFF;\nborder: 1px solid #E4DAD0;\nborder-radius: 20px;\npadding: 25px;\nbox-shadow: 0 12px 40px rgba(48,32,63,.06);\n}\n\n.dark .midad-auth-card {\nbackground: #302838;\nborder-color: #493B4B;\n}\n\n.midad-auth-title {\nfont-family: 'Amiri', serif;\ncolor: #76283D;\nfont-size: 34px;\ntext-align: center;\nmargin: 0;\n}\n\n.dark .midad-auth-title {\ncolor: #D69AAA;\n}\n\n.midad-auth-description {\ncolor: #8A8182;\ntext-align: center;\nfont-size: 13px;\nmargin: 5px 0 22px;\n}\n\n.midad-password-wrap {\nposition: relative;\n}\n\n.midad-password-wrap .midad-input {\npadding-left: 48px;\n}\n\n.midad-password-toggle {\nposition: absolute;\nleft: 8px;\ntop: 50%;\ntransform: translateY(-35%);\nborder: 0;\nbackground: transparent;\ncolor: #8A8182;\npadding: 7px;\n}\n\n.midad-tag {\ndisplay: inline-block;\nborder-radius: 30px;\npadding: 5px 10px;\ncolor: #76283D;\nbackground: #F4EFE5;\nfont-size: 11px;\n}\n\n.dark .midad-tag {\nbackground: #493B4B;\ncolor: #E8C5CF;\n}\n\n@media (max-width: 480px) {\n.midad-main-content {\npadding: 17px 14px;\n}\n\n.midad-card {\npadding: 15px;\n}\n\n.midad-post-content {\nfont-size: 18px;\n}\n\n.midad-nav-button {\nmin-width: 51px;\nfont-size: 9px;\n}\n}\n";
function MidadStyles() {
  var $ = _c(1);
  var t0;
  if ($[0] === Symbol["for"]("react.memo_cache_sentinel")) {
    t0 = /*#__PURE__*/_jsx("style", {
      children: GLOBAL_STYLES
    });
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  return t0;
}

/* =========================
الشعار
========================= */

function MidadLogo(t0) {
  var $ = _c(2);
  var t1 = t0.size;
  var size = t1 === undefined ? 42 : t1;
  var t2;
  if ($[0] !== size) {
    t2 = /*#__PURE__*/_jsx("img", {
      className: "midad-logo",
      src: MIDAD_ICON_URL,
      alt: "\u0634\u0639\u0627\u0631 \u0645\u0650\u062F\u0627\u062F",
      style: {
        width: size,
        height: size
      }
    });
    $[0] = size;
    $[1] = t2;
  } else {
    t2 = $[1];
  }
  return t2;
}

/* =========================
صورة المستخدم
========================= */

function UserAvatar(t0) {
  var $ = _c(6);
  var profile = t0.profile,
    t1 = t0.size;
  var size = t1 === undefined ? 42 : t1;
  var t2;
  if ($[0] !== profile || $[1] !== size) {
    var name = getProfileName(profile);
    var t3 = Math.max(13, size * 0.34);
    var t4;
    if ($[3] !== size || $[4] !== t3) {
      t4 = {
        width: size,
        height: size,
        fontSize: t3
      };
      $[3] = size;
      $[4] = t3;
      $[5] = t4;
    } else {
      t4 = $[5];
    }
    t2 = /*#__PURE__*/_jsx("div", {
      className: "midad-avatar",
      style: t4,
      "aria-label": name,
      children: profile !== null && profile !== void 0 && profile.avatar_url ? /*#__PURE__*/_jsx("img", {
        src: profile.avatar_url,
        alt: name
      }) : getInitials(name)
    });
    $[0] = profile;
    $[1] = size;
    $[2] = t2;
  } else {
    t2 = $[2];
  }
  return t2;
}

/* =========================
حالة عدم وجود محتوى
========================= */

function EmptyState(t0) {
  var $ = _c(3);
  var title = t0.title,
    description = t0.description;
  var t1;
  if ($[0] !== description || $[1] !== title) {
    t1 = /*#__PURE__*/_jsx("div", {
      className: "midad-card",
      children: /*#__PURE__*/_jsx(EmptyMessage, {
        title: title,
        description: description
      })
    });
    $[0] = description;
    $[1] = title;
    $[2] = t1;
  } else {
    t1 = $[2];
  }
  return t1;
}

/* =========================
شريط التنقل
========================= */

function Navigation(t0) {
  var $ = _c(5);
  var page = t0.page,
    onNavigate = t0.onNavigate;
  var t1;
  if ($[0] !== onNavigate || $[1] !== page) {
    t1 = NAV_ITEMS.map(function (item) {
      return /*#__PURE__*/_jsxs("button", {
        type: "button",
        className: "midad-nav-button" + (page === item.id ? " active" : ""),
        onClick: function onClick() {
          return onNavigate(item.id);
        },
        "aria-current": page === item.id ? "page" : undefined,
        children: [/*#__PURE__*/_jsx("span", {
          className: "midad-nav-icon",
          children: item.icon
        }), /*#__PURE__*/_jsx("span", {
          children: item.label
        })]
      }, item.id);
    });
    $[0] = onNavigate;
    $[1] = page;
    $[2] = t1;
  } else {
    t1 = $[2];
  }
  var t2;
  if ($[3] !== t1) {
    t2 = /*#__PURE__*/_jsx("nav", {
      className: "midad-bottom-nav",
      children: /*#__PURE__*/_jsx("div", {
        className: "midad-nav-inner",
        children: t1
      })
    });
    $[3] = t1;
    $[4] = t2;
  } else {
    t2 = $[4];
  }
  return t2;
}

/* =========================
ترويسة التطبيق
========================= */

function MidadHeader(t0) {
  var $ = _c(8);
  var t1 = t0.title,
    subtitle = t0.subtitle;
  var title = t1 === undefined ? APP_NAME : t1;
  var t2;
  if ($[0] === Symbol["for"]("react.memo_cache_sentinel")) {
    t2 = /*#__PURE__*/_jsx(MidadLogo, {});
    $[0] = t2;
  } else {
    t2 = $[0];
  }
  var t3;
  if ($[1] !== title) {
    t3 = /*#__PURE__*/_jsx("div", {
      className: "midad-brand-name",
      children: title
    });
    $[1] = title;
    $[2] = t3;
  } else {
    t3 = $[2];
  }
  var t4 = subtitle || APP_DESCRIPTION;
  var t5;
  if ($[3] !== t4) {
    t5 = /*#__PURE__*/_jsx("div", {
      className: "midad-brand-description",
      children: t4
    });
    $[3] = t4;
    $[4] = t5;
  } else {
    t5 = $[4];
  }
  var t6;
  if ($[5] !== t3 || $[6] !== t5) {
    t6 = /*#__PURE__*/_jsx("header", {
      className: "midad-header",
      children: /*#__PURE__*/_jsx("div", {
        className: "midad-header-inner",
        children: /*#__PURE__*/_jsxs("div", {
          className: "midad-brand",
          children: [t2, /*#__PURE__*/_jsxs("div", {
            children: [t3, t5]
          })]
        })
      })
    });
    $[5] = t3;
    $[6] = t5;
    $[7] = t6;
  } else {
    t6 = $[7];
  }
  return t6;
}
/* =========================
شاشة البداية
========================= */

function SplashScreen() {
  var $ = _c(6);
  var t0;
  if ($[0] === Symbol["for"]("react.memo_cache_sentinel")) {
    t0 = /*#__PURE__*/_jsx(MidadStyles, {});
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  var t1;
  var t2;
  var t3;
  var t4;
  if ($[1] === Symbol["for"]("react.memo_cache_sentinel")) {
    t1 = {
      textAlign: "center"
    };
    t2 = /*#__PURE__*/_jsx(MidadLogo, {
      size: 100
    });
    t3 = /*#__PURE__*/_jsx("h1", {
      className: "midad-auth-title",
      children: "\u0645\u0650\u062F\u0627\u062F"
    });
    t4 = /*#__PURE__*/_jsx("p", {
      className: "midad-auth-description",
      children: "\u0645\u0633\u0627\u062D\u0629 \u0644\u0644\u0643\u0644\u0645\u0629\u060C \u0648\u0644\u0645\u0646 \u064A\u062D\u0645\u0644\u0647\u0627."
    });
    $[1] = t1;
    $[2] = t2;
    $[3] = t3;
    $[4] = t4;
  } else {
    t1 = $[1];
    t2 = $[2];
    t3 = $[3];
    t4 = $[4];
  }
  var t5;
  if ($[5] === Symbol["for"]("react.memo_cache_sentinel")) {
    t5 = /*#__PURE__*/_jsxs(_Fragment, {
      children: [t0, /*#__PURE__*/_jsx("div", {
        className: "midad-auth-page",
        children: /*#__PURE__*/_jsxs("div", {
          style: t1,
          children: [t2, t3, t4, /*#__PURE__*/_jsxs("div", {
            className: "midad-loading",
            children: [/*#__PURE__*/_jsx("span", {
              className: "midad-spinner"
            }), /*#__PURE__*/_jsx("span", {
              children: "\u0646\u0647\u064A\u0651\u0626 \u0644\u0643 \u0645\u0633\u0627\u062D\u0629 \u0627\u0644\u0643\u062A\u0627\u0628\u0629..."
            })]
          })]
        })
      })]
    });
    $[5] = t5;
  } else {
    t5 = $[5];
  }
  return t5;
}

/* =========================
تسجيل الدخول وإنشاء الحساب
========================= */

function AuthScreen(_ref) {
  var onAuth = _ref.onAuth;
  var _useState = useState("login"),
    _useState2 = _slicedToArray(_useState, 2),
    mode = _useState2[0],
    setMode = _useState2[1];
  var _useState3 = useState(""),
    _useState4 = _slicedToArray(_useState3, 2),
    email = _useState4[0],
    setEmail = _useState4[1];
  var _useState5 = useState(""),
    _useState6 = _slicedToArray(_useState5, 2),
    password = _useState6[0],
    setPassword = _useState6[1];
  var _useState7 = useState(""),
    _useState8 = _slicedToArray(_useState7, 2),
    fullName = _useState8[0],
    setFullName = _useState8[1];
  var _useState9 = useState(""),
    _useState10 = _slicedToArray(_useState9, 2),
    username = _useState10[0],
    setUsername = _useState10[1];
  var _useState11 = useState(false),
    _useState12 = _slicedToArray(_useState11, 2),
    showPassword = _useState12[0],
    setShowPassword = _useState12[1];
  var _useState13 = useState(false),
    _useState14 = _slicedToArray(_useState13, 2),
    loading = _useState14[0],
    setLoading = _useState14[1];
  var _useState15 = useState(""),
    _useState16 = _slicedToArray(_useState15, 2),
    error = _useState16[0],
    setError = _useState16[1];
  function handleSubmit(_x) {
    return _handleSubmit.apply(this, arguments);
  }
  function _handleSubmit() {
    _handleSubmit = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee(event) {
      var _data$session, _yield$supabase$auth$, data, authError, user, _data_0$session, _yield$supabase$auth$2, data_0, authError_0, user_0, _yield$supabase$from$, profileError;
      return _regeneratorRuntime().wrap(function _callee$(_context) {
        while (1) switch (_context.prev = _context.next) {
          case 0:
            event.preventDefault();
            setError("");
            if (!(!email.trim() || !password)) {
              _context.next = 5;
              break;
            }
            setError("أدخلي البريد الإلكتروني وكلمة المرور.");
            return _context.abrupt("return");
          case 5:
            if (!(mode === "signup")) {
              _context.next = 12;
              break;
            }
            if (!(!fullName.trim() || !username.trim())) {
              _context.next = 9;
              break;
            }
            setError("أكملي الاسم والاسم التعريفي.");
            return _context.abrupt("return");
          case 9:
            if (!(password.length < 6)) {
              _context.next = 12;
              break;
            }
            setError("يجب ألا تقل كلمة المرور عن 6 أحرف.");
            return _context.abrupt("return");
          case 12:
            setLoading(true);
            _context.prev = 13;
            if (!(mode === "login")) {
              _context.next = 28;
              break;
            }
            _context.next = 17;
            return supabase.auth.signInWithPassword({
              email: email.trim(),
              password: password
            });
          case 17:
            _yield$supabase$auth$ = _context.sent;
            data = _yield$supabase$auth$.data;
            authError = _yield$supabase$auth$.error;
            if (!authError) {
              _context.next = 22;
              break;
            }
            throw authError;
          case 22:
            user = (data === null || data === void 0 ? void 0 : data.user) || (data === null || data === void 0 || (_data$session = data.session) === null || _data$session === void 0 ? void 0 : _data$session.user);
            if (isValidUser(user)) {
              _context.next = 25;
              break;
            }
            throw new Error("تعذّر التحقق من الحساب.");
          case 25:
            onAuth === null || onAuth === void 0 || onAuth(user);
            _context.next = 45;
            break;
          case 28:
            _context.next = 30;
            return supabase.auth.signUp({
              email: email.trim(),
              password: password,
              options: {
                data: {
                  full_name: fullName.trim(),
                  username: username.trim()
                }
              }
            });
          case 30:
            _yield$supabase$auth$2 = _context.sent;
            data_0 = _yield$supabase$auth$2.data;
            authError_0 = _yield$supabase$auth$2.error;
            if (!authError_0) {
              _context.next = 35;
              break;
            }
            throw authError_0;
          case 35:
            user_0 = (data_0 === null || data_0 === void 0 ? void 0 : data_0.user) || (data_0 === null || data_0 === void 0 || (_data_0$session = data_0.session) === null || _data_0$session === void 0 ? void 0 : _data_0$session.user);
            if (isValidUser(user_0)) {
              _context.next = 38;
              break;
            }
            throw new Error("لم يتم إنشاء الجلسة. تحققي من إعدادات تأكيد البريد الإلكتروني.");
          case 38:
            _context.next = 40;
            return supabase.from("profiles").upsert({
              id: user_0.id,
              full_name: fullName.trim(),
              username: username.trim()
            }, {
              onConflict: "id"
            });
          case 40:
            _yield$supabase$from$ = _context.sent;
            profileError = _yield$supabase$from$.error;
            if (!profileError) {
              _context.next = 44;
              break;
            }
            throw profileError;
          case 44:
            onAuth === null || onAuth === void 0 || onAuth(user_0);
          case 45:
            _context.next = 50;
            break;
          case 47:
            _context.prev = 47;
            _context.t0 = _context["catch"](13);
            setError(getErrorMessage(_context.t0));
          case 50:
            _context.prev = 50;
            setLoading(false);
            return _context.finish(50);
          case 53:
          case "end":
            return _context.stop();
        }
      }, _callee, null, [[13, 47, 50, 53]]);
    }));
    return _handleSubmit.apply(this, arguments);
  }
  return /*#__PURE__*/_jsxs(_Fragment, {
    children: [/*#__PURE__*/_jsx(MidadStyles, {}), /*#__PURE__*/_jsx("main", {
      className: "midad-auth-page",
      children: /*#__PURE__*/_jsxs("section", {
        className: "midad-auth-card",
        children: [/*#__PURE__*/_jsxs("div", {
          style: {
            textAlign: "center"
          },
          children: [/*#__PURE__*/_jsx(MidadLogo, {
            size: 76
          }), /*#__PURE__*/_jsx("h1", {
            className: "midad-auth-title",
            children: "\u0645\u0650\u062F\u0627\u062F"
          }), /*#__PURE__*/_jsx("p", {
            className: "midad-auth-description",
            children: "\u0645\u0633\u0627\u062D\u0629 \u0644\u0644\u0643\u0644\u0645\u0629\u060C \u0648\u0644\u0645\u0646 \u064A\u062D\u0645\u0644\u0647\u0627."
          })]
        }), /*#__PURE__*/_jsxs("div", {
          style: {
            display: "flex",
            gap: 8,
            marginBottom: 20
          },
          children: [/*#__PURE__*/_jsx("button", {
            type: "button",
            className: mode === "login" ? "midad-primary" : "midad-secondary",
            style: {
              flex: 1
            },
            onClick: function onClick() {
              setMode("login");
              setError("");
            },
            children: "\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644"
          }), /*#__PURE__*/_jsx("button", {
            type: "button",
            className: mode === "signup" ? "midad-primary" : "midad-secondary",
            style: {
              flex: 1
            },
            onClick: function onClick() {
              setMode("signup");
              setError("");
            },
            children: "\u062D\u0633\u0627\u0628 \u062C\u062F\u064A\u062F"
          })]
        }), /*#__PURE__*/_jsxs("form", {
          onSubmit: handleSubmit,
          children: [mode === "signup" && /*#__PURE__*/_jsxs(_Fragment, {
            children: [fieldLabel("الاسم الكامل"), /*#__PURE__*/_jsx("input", {
              className: "midad-input",
              value: fullName,
              onChange: function onChange(e) {
                return setFullName(e.target.value);
              },
              placeholder: "\u0627\u0633\u0645\u0643 \u0627\u0644\u0630\u064A \u0633\u064A\u0638\u0647\u0631 \u0644\u0644\u0622\u062E\u0631\u064A\u0646",
              autoComplete: "name"
            }), fieldLabel("الاسم التعريفي"), /*#__PURE__*/_jsx("input", {
              className: "midad-input",
              value: username,
              onChange: function onChange(e_0) {
                return setUsername(e_0.target.value);
              },
              placeholder: "\u0627\u0633\u0645 \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645",
              autoComplete: "username"
            })]
          }), fieldLabel("البريد الإلكتروني"), /*#__PURE__*/_jsx("input", {
            className: "midad-input",
            type: "email",
            value: email,
            onChange: function onChange(e_1) {
              return setEmail(e_1.target.value);
            },
            placeholder: "name@example.com",
            autoComplete: "email",
            required: true
          }), fieldLabel("كلمة المرور"), /*#__PURE__*/_jsxs("div", {
            className: "midad-password-wrap",
            children: [/*#__PURE__*/_jsx("input", {
              className: "midad-input",
              type: showPassword ? "text" : "password",
              value: password,
              onChange: function onChange(e_2) {
                return setPassword(e_2.target.value);
              },
              placeholder: "\u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631",
              autoComplete: mode === "login" ? "current-password" : "new-password",
              required: true
            }), /*#__PURE__*/_jsx("button", {
              type: "button",
              className: "midad-password-toggle",
              onClick: function onClick() {
                return setShowPassword(function (value) {
                  return !value;
                });
              },
              "aria-label": showPassword ? "إخفاء كلمة المرور" : "إظهار كلمة المرور",
              children: showPassword ? "إخفاء" : "إظهار"
            })]
          }), /*#__PURE__*/_jsx(ErrorMessage, {
            message: error
          }), /*#__PURE__*/_jsx("button", {
            type: "submit",
            className: "midad-primary midad-full-button",
            disabled: loading,
            children: loading ? "يرجى الانتظار..." : mode === "login" ? "دخول إلى مِداد" : "إنشاء حسابي"
          })]
        }), /*#__PURE__*/_jsx("p", {
          className: "midad-muted",
          style: {
            textAlign: "center",
            marginTop: 20
          },
          children: "\u0645\u0633\u0627\u062D\u0629 \u062A\u062C\u0645\u0639 \u0623\u0635\u062D\u0627\u0628 \u0627\u0644\u0643\u0644\u0645\u0627\u062A \u0648\u0627\u0644\u0623\u0641\u0643\u0627\u0631."
        })]
      })
    })]
  });
}
/* =========================
محرر المنشورات
========================= */

function PostComposer(_ref2) {
  var user = _ref2.user,
    onPublished = _ref2.onPublished,
    initialPost = _ref2.initialPost,
    onCancel = _ref2.onCancel;
  var _useState17 = useState((initialPost === null || initialPost === void 0 ? void 0 : initialPost.content) || ""),
    _useState18 = _slicedToArray(_useState17, 2),
    content = _useState18[0],
    setContent = _useState18[1];
  var _useState19 = useState((initialPost === null || initialPost === void 0 ? void 0 : initialPost.type) || "نص نثري"),
    _useState20 = _slicedToArray(_useState19, 2),
    type = _useState20[0],
    setType = _useState20[1];
  var _useState21 = useState((initialPost === null || initialPost === void 0 ? void 0 : initialPost.visibility) || "public"),
    _useState22 = _slicedToArray(_useState21, 2),
    visibility = _useState22[0],
    setVisibility = _useState22[1];
  var _useState23 = useState(false),
    _useState24 = _slicedToArray(_useState23, 2),
    saving = _useState24[0],
    setSaving = _useState24[1];
  var _useState25 = useState(""),
    _useState26 = _slicedToArray(_useState25, 2),
    error = _useState26[0],
    setError = _useState26[1];
  function handlePublish(_x2) {
    return _handlePublish.apply(this, arguments);
  }
  function _handlePublish() {
    _handlePublish = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee2(event) {
      var payload, result;
      return _regeneratorRuntime().wrap(function _callee2$(_context2) {
        while (1) switch (_context2.prev = _context2.next) {
          case 0:
            event.preventDefault();
            setError("");
            if (isValidUser(user)) {
              _context2.next = 5;
              break;
            }
            setError("انتهت جلسة الدخول. سجّلي الدخول مجددًا.");
            return _context2.abrupt("return");
          case 5:
            if (content.trim()) {
              _context2.next = 8;
              break;
            }
            setError("اكتبي شيئًا قبل النشر.");
            return _context2.abrupt("return");
          case 8:
            setSaving(true);
            _context2.prev = 9;
            payload = {
              user_id: user.id,
              content: content.trim(),
              type: type,
              visibility: visibility,
              updated_at: new Date().toISOString()
            };
            if (!(initialPost !== null && initialPost !== void 0 && initialPost.id)) {
              _context2.next = 17;
              break;
            }
            _context2.next = 14;
            return supabase.from("posts").update(payload).eq("id", initialPost.id).eq("user_id", user.id);
          case 14:
            result = _context2.sent;
            _context2.next = 20;
            break;
          case 17:
            _context2.next = 19;
            return supabase.from("posts").insert(_objectSpread(_objectSpread({}, payload), {}, {
              created_at: new Date().toISOString()
            }));
          case 19:
            result = _context2.sent;
          case 20:
            if (!result.error) {
              _context2.next = 22;
              break;
            }
            throw result.error;
          case 22:
            onPublished === null || onPublished === void 0 || onPublished();
            _context2.next = 28;
            break;
          case 25:
            _context2.prev = 25;
            _context2.t0 = _context2["catch"](9);
            setError(getErrorMessage(_context2.t0));
          case 28:
            _context2.prev = 28;
            setSaving(false);
            return _context2.finish(28);
          case 31:
          case "end":
            return _context2.stop();
        }
      }, _callee2, null, [[9, 25, 28, 31]]);
    }));
    return _handlePublish.apply(this, arguments);
  }
  return /*#__PURE__*/_jsxs("section", {
    className: "midad-card",
    children: [/*#__PURE__*/_jsx("h2", {
      className: "midad-section-heading",
      children: initialPost ? "تعديل المنشور" : "مساحة الكتابة"
    }), /*#__PURE__*/_jsxs("form", {
      onSubmit: handlePublish,
      children: [/*#__PURE__*/_jsx("textarea", {
        className: "midad-input midad-textarea",
        value: content,
        onChange: function onChange(e) {
          return setContent(e.target.value);
        },
        placeholder: "\u0627\u062A\u0631\u0643\u064A \u0644\u0644\u0643\u0644\u0645\u0627\u062A \u0645\u0633\u0627\u062D\u0629...",
        maxLength: 1000000
      }), /*#__PURE__*/_jsxs("div", {
        className: "midad-muted",
        style: {
          textAlign: "left"
        },
        children: [formatCount(content.length), " \u062D\u0631\u0641"]
      }), fieldLabel("نوع الكتابة"), /*#__PURE__*/_jsx("select", {
        className: "midad-input",
        value: type,
        onChange: function onChange(e_0) {
          return setType(e_0.target.value);
        },
        children: POST_TYPES.map(function (item) {
          return /*#__PURE__*/_jsx("option", {
            value: item,
            children: item
          }, item);
        })
      }), fieldLabel("من يمكنه رؤية المنشور؟"), /*#__PURE__*/_jsx("select", {
        className: "midad-input",
        value: visibility,
        onChange: function onChange(e_1) {
          return setVisibility(e_1.target.value);
        },
        children: VISIBILITY_OPTIONS.map(function (item_0) {
          return /*#__PURE__*/_jsx("option", {
            value: item_0.value,
            children: item_0.label
          }, item_0.value);
        })
      }), /*#__PURE__*/_jsx(ErrorMessage, {
        message: error
      }), /*#__PURE__*/_jsxs("div", {
        style: {
          display: "flex",
          gap: 9,
          marginTop: 16
        },
        children: [/*#__PURE__*/_jsx("button", {
          className: "midad-primary",
          type: "submit",
          disabled: saving,
          children: saving ? "جارٍ الحفظ..." : initialPost ? "حفظ التعديلات" : "نشر"
        }), onCancel && /*#__PURE__*/_jsx("button", {
          className: "midad-secondary",
          type: "button",
          onClick: onCancel,
          children: "\u0625\u0644\u063A\u0627\u0621"
        })]
      })]
    })]
  });
}

/* =========================
عرض المنشورات
========================= */

function PostItem(_ref3) {
  var post = _ref3.post,
    user = _ref3.user,
    onChange = _ref3.onChange,
    onEdit = _ref3.onEdit,
    onOpenComments = _ref3.onOpenComments,
    onAddToAthar = _ref3.onAddToAthar;
  var _useState27 = useState(null),
    _useState28 = _slicedToArray(_useState27, 2),
    author = _useState28[0],
    setAuthor = _useState28[1];
  var _useState29 = useState(false),
    _useState30 = _slicedToArray(_useState29, 2),
    liked = _useState30[0],
    setLiked = _useState30[1];
  var _useState31 = useState(false),
    _useState32 = _slicedToArray(_useState31, 2),
    saved = _useState32[0],
    setSaved = _useState32[1];
  var _useState33 = useState(false),
    _useState34 = _slicedToArray(_useState33, 2),
    reposted = _useState34[0],
    setReposted = _useState34[1];
  var _useState35 = useState(false),
    _useState36 = _slicedToArray(_useState35, 2),
    menuOpen = _useState36[0],
    setMenuOpen = _useState36[1];
  var _useState37 = useState(false),
    _useState38 = _slicedToArray(_useState37, 2),
    busy = _useState38[0],
    setBusy = _useState38[1];
  var _useState39 = useState(""),
    _useState40 = _slicedToArray(_useState39, 2),
    error = _useState40[0],
    setError = _useState40[1];
  var validPost = isValidPost(post);
  var validUser = isValidUser(user);
  useEffect(function () {
    var active = true;
    function loadPostData() {
      return _loadPostData.apply(this, arguments);
    }
    function _loadPostData() {
      _loadPostData = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee3() {
        var _yield$supabase$from$2, profile, _yield$Promise$all, _yield$Promise$all2, likeResult, favoriteResult, repostResult;
        return _regeneratorRuntime().wrap(function _callee3$(_context3) {
          while (1) switch (_context3.prev = _context3.next) {
            case 0:
              if (validPost) {
                _context3.next = 2;
                break;
              }
              return _context3.abrupt("return");
            case 2:
              _context3.next = 4;
              return supabase.from("profiles").select("*").eq("id", post.user_id).maybeSingle();
            case 4:
              _yield$supabase$from$2 = _context3.sent;
              profile = _yield$supabase$from$2.data;
              if (active) setAuthor(normalizeProfile(profile));
              if (validUser) {
                _context3.next = 9;
                break;
              }
              return _context3.abrupt("return");
            case 9:
              _context3.next = 11;
              return Promise.all([supabase.from("likes").select("id").eq("post_id", post.id).eq("user_id", user.id).maybeSingle(), supabase.from("favorites").select("id").eq("post_id", post.id).eq("user_id", user.id).maybeSingle(), supabase.from("reposts").select("id").eq("post_id", post.id).eq("user_id", user.id).maybeSingle()]);
            case 11:
              _yield$Promise$all = _context3.sent;
              _yield$Promise$all2 = _slicedToArray(_yield$Promise$all, 3);
              likeResult = _yield$Promise$all2[0];
              favoriteResult = _yield$Promise$all2[1];
              repostResult = _yield$Promise$all2[2];
              if (active) {
                _context3.next = 18;
                break;
              }
              return _context3.abrupt("return");
            case 18:
              setLiked(Boolean(likeResult.data));
              setSaved(Boolean(favoriteResult.data));
              setReposted(Boolean(repostResult.data));
            case 21:
            case "end":
              return _context3.stop();
          }
        }, _callee3);
      }));
      return _loadPostData.apply(this, arguments);
    }
    loadPostData();
    return function () {
      active = false;
    };
  }, [post === null || post === void 0 ? void 0 : post.id, post === null || post === void 0 ? void 0 : post.user_id, user === null || user === void 0 ? void 0 : user.id]);
  function toggleTable(_x3, _x4, _x5) {
    return _toggleTable.apply(this, arguments);
  }
  function _toggleTable() {
    _toggleTable = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee4(table, current, setCurrent) {
      var _yield$supabase$from$3, deleteError, _yield$supabase$from$4, insertError;
      return _regeneratorRuntime().wrap(function _callee4$(_context4) {
        while (1) switch (_context4.prev = _context4.next) {
          case 0:
            if (!(!validUser || !validPost || busy)) {
              _context4.next = 2;
              break;
            }
            return _context4.abrupt("return");
          case 2:
            setBusy(true);
            setError("");
            _context4.prev = 4;
            if (!current) {
              _context4.next = 14;
              break;
            }
            _context4.next = 8;
            return supabase.from(table)["delete"]().eq("post_id", post.id).eq("user_id", user.id);
          case 8:
            _yield$supabase$from$3 = _context4.sent;
            deleteError = _yield$supabase$from$3.error;
            if (!deleteError) {
              _context4.next = 12;
              break;
            }
            throw deleteError;
          case 12:
            _context4.next = 20;
            break;
          case 14:
            _context4.next = 16;
            return supabase.from(table).insert({
              post_id: post.id,
              user_id: user.id
            });
          case 16:
            _yield$supabase$from$4 = _context4.sent;
            insertError = _yield$supabase$from$4.error;
            if (!insertError) {
              _context4.next = 20;
              break;
            }
            throw insertError;
          case 20:
            setCurrent(!current);
            _context4.next = 26;
            break;
          case 23:
            _context4.prev = 23;
            _context4.t0 = _context4["catch"](4);
            setError(getErrorMessage(_context4.t0));
          case 26:
            _context4.prev = 26;
            setBusy(false);
            return _context4.finish(26);
          case 29:
          case "end":
            return _context4.stop();
        }
      }, _callee4, null, [[4, 23, 26, 29]]);
    }));
    return _toggleTable.apply(this, arguments);
  }
  function toggleRepost() {
    return _toggleRepost.apply(this, arguments);
  }
  function _toggleRepost() {
    _toggleRepost = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee5() {
      var _yield$supabase$from$5, deleteError_0, _yield$supabase$from$6, insertError_0;
      return _regeneratorRuntime().wrap(function _callee5$(_context5) {
        while (1) switch (_context5.prev = _context5.next) {
          case 0:
            if (!(!validUser || !validPost || busy)) {
              _context5.next = 2;
              break;
            }
            return _context5.abrupt("return");
          case 2:
            setBusy(true);
            setError("");
            _context5.prev = 4;
            if (!reposted) {
              _context5.next = 14;
              break;
            }
            _context5.next = 8;
            return supabase.from("reposts")["delete"]().eq("post_id", post.id).eq("user_id", user.id);
          case 8:
            _yield$supabase$from$5 = _context5.sent;
            deleteError_0 = _yield$supabase$from$5.error;
            if (!deleteError_0) {
              _context5.next = 12;
              break;
            }
            throw deleteError_0;
          case 12:
            _context5.next = 20;
            break;
          case 14:
            _context5.next = 16;
            return supabase.from("reposts").insert({
              post_id: post.id,
              user_id: user.id,
              is_visible: true
            });
          case 16:
            _yield$supabase$from$6 = _context5.sent;
            insertError_0 = _yield$supabase$from$6.error;
            if (!insertError_0) {
              _context5.next = 20;
              break;
            }
            throw insertError_0;
          case 20:
            setReposted(!reposted);
            onChange === null || onChange === void 0 || onChange();
            _context5.next = 27;
            break;
          case 24:
            _context5.prev = 24;
            _context5.t0 = _context5["catch"](4);
            setError(getErrorMessage(_context5.t0));
          case 27:
            _context5.prev = 27;
            setBusy(false);
            return _context5.finish(27);
          case 30:
          case "end":
            return _context5.stop();
        }
      }, _callee5, null, [[4, 24, 27, 30]]);
    }));
    return _toggleRepost.apply(this, arguments);
  }
  function deletePost() {
    return _deletePost.apply(this, arguments);
  }
  function _deletePost() {
    _deletePost = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee6() {
      var confirmed, _yield$supabase$from$7, deleteError_1;
      return _regeneratorRuntime().wrap(function _callee6$(_context6) {
        while (1) switch (_context6.prev = _context6.next) {
          case 0:
            if (!(!validUser || !validPost)) {
              _context6.next = 2;
              break;
            }
            return _context6.abrupt("return");
          case 2:
            confirmed = window.confirm("هل تريدين حذف هذا المنشور نهائيًا؟");
            if (confirmed) {
              _context6.next = 5;
              break;
            }
            return _context6.abrupt("return");
          case 5:
            setBusy(true);
            setError("");
            _context6.prev = 7;
            _context6.next = 10;
            return supabase.from("posts")["delete"]().eq("id", post.id).eq("user_id", user.id);
          case 10:
            _yield$supabase$from$7 = _context6.sent;
            deleteError_1 = _yield$supabase$from$7.error;
            if (!deleteError_1) {
              _context6.next = 14;
              break;
            }
            throw deleteError_1;
          case 14:
            onChange === null || onChange === void 0 || onChange();
            _context6.next = 20;
            break;
          case 17:
            _context6.prev = 17;
            _context6.t0 = _context6["catch"](7);
            setError(getErrorMessage(_context6.t0));
          case 20:
            _context6.prev = 20;
            setBusy(false);
            return _context6.finish(20);
          case 23:
          case "end":
            return _context6.stop();
        }
      }, _callee6, null, [[7, 17, 20, 23]]);
    }));
    return _deletePost.apply(this, arguments);
  }
  if (!validPost) return null;
  var isOwner = validUser && post.user_id === user.id;
  return /*#__PURE__*/_jsxs("article", {
    className: "midad-post",
    children: [/*#__PURE__*/_jsxs("div", {
      className: "midad-post-header",
      children: [/*#__PURE__*/_jsx(UserAvatar, {
        profile: author
      }), /*#__PURE__*/_jsxs("div", {
        style: {
          flex: 1,
          minWidth: 0
        },
        children: [/*#__PURE__*/_jsx("div", {
          className: "midad-post-author",
          children: getProfileName(author)
        }), /*#__PURE__*/_jsxs("div", {
          className: "midad-post-meta",
          children: [formatDate(post.created_at), " · ", post.type || "نص نثري"]
        })]
      }), isOwner && /*#__PURE__*/_jsxs("div", {
        style: {
          position: "relative"
        },
        children: [/*#__PURE__*/_jsx("button", {
          type: "button",
          className: "midad-icon-button",
          onClick: function onClick() {
            return setMenuOpen(function (value) {
              return !value;
            });
          },
          "aria-label": "\u062E\u064A\u0627\u0631\u0627\u062A \u0627\u0644\u0645\u0646\u0634\u0648\u0631",
          children: "\u22EF"
        }), menuOpen && /*#__PURE__*/_jsxs("div", {
          className: "midad-card",
          style: {
            position: "absolute",
            left: 0,
            top: 38,
            zIndex: 10,
            width: 150,
            padding: 8
          },
          children: [/*#__PURE__*/_jsx("button", {
            type: "button",
            className: "midad-action-button",
            style: {
              display: "block",
              width: "100%"
            },
            onClick: function onClick() {
              setMenuOpen(false);
              onEdit === null || onEdit === void 0 || onEdit(post);
            },
            children: "\u062A\u0639\u062F\u064A\u0644"
          }), /*#__PURE__*/_jsx("button", {
            type: "button",
            className: "midad-action-button",
            style: {
              display: "block",
              width: "100%",
              color: "#A52D36"
            },
            onClick: deletePost,
            children: "\u062D\u0630\u0641"
          })]
        })]
      })]
    }), /*#__PURE__*/_jsx("div", {
      className: "midad-post-content",
      children: post.content
    }), post.visibility !== "public" && /*#__PURE__*/_jsx("span", {
      className: "midad-tag",
      children: post.visibility === "private" ? "خاص" : "للمتابعين"
    }), /*#__PURE__*/_jsx(ErrorMessage, {
      message: error
    }), /*#__PURE__*/_jsxs("div", {
      className: "midad-post-actions",
      children: [/*#__PURE__*/_jsxs("button", {
        type: "button",
        className: "midad-action-button",
        onClick: function onClick() {
          return toggleTable("likes", liked, setLiked);
        },
        disabled: !validUser || busy,
        children: [liked ? "♥" : "♡", " \u0625\u0639\u062C\u0627\u0628"]
      }), /*#__PURE__*/_jsx("button", {
        type: "button",
        className: "midad-action-button",
        onClick: function onClick() {
          return onOpenComments === null || onOpenComments === void 0 ? void 0 : onOpenComments(post);
        },
        children: "\u25EF \u062A\u0639\u0644\u064A\u0642"
      }), /*#__PURE__*/_jsxs("button", {
        type: "button",
        className: "midad-action-button",
        onClick: function onClick() {
          return toggleTable("favorites", saved, setSaved);
        },
        disabled: !validUser || busy,
        children: [saved ? "★" : "☆", " \u062D\u0641\u0638"]
      }), /*#__PURE__*/_jsx("button", {
        type: "button",
        className: "midad-action-button",
        onClick: toggleRepost,
        disabled: !validUser || busy,
        children: reposted ? "↶ أُعيد نشره" : "↶ إعادة نشر"
      }), /*#__PURE__*/_jsx("button", {
        type: "button",
        className: "midad-action-button",
        onClick: function onClick() {
          return onAddToAthar === null || onAddToAthar === void 0 ? void 0 : onAddToAthar(post.id);
        },
        disabled: !validUser,
        children: "\u2726 \u0623\u062B\u0631"
      })]
    })]
  });
}
/* =========================
   التعليقات والردود
========================= */

function CommentsModal(_ref4) {
  var post = _ref4.post,
    user = _ref4.user,
    onClose = _ref4.onClose;
  var _useState41 = useState([]),
    _useState42 = _slicedToArray(_useState41, 2),
    comments = _useState42[0],
    setComments = _useState42[1];
  var _useState43 = useState(""),
    _useState44 = _slicedToArray(_useState43, 2),
    content = _useState44[0],
    setContent = _useState44[1];
  var _useState45 = useState(null),
    _useState46 = _slicedToArray(_useState45, 2),
    replyTo = _useState46[0],
    setReplyTo = _useState46[1];
  var _useState47 = useState(true),
    _useState48 = _slicedToArray(_useState47, 2),
    loading = _useState48[0],
    setLoading = _useState48[1];
  var _useState49 = useState(false),
    _useState50 = _slicedToArray(_useState49, 2),
    saving = _useState50[0],
    setSaving = _useState50[1];
  var _useState51 = useState(""),
    _useState52 = _slicedToArray(_useState51, 2),
    error = _useState52[0],
    setError = _useState52[1];
  var validPost = isValidPost(post);
  var validUser = isValidUser(user);
  var loadComments = useCallback(/*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee7() {
    var _yield$supabase$from$8, data, loadError;
    return _regeneratorRuntime().wrap(function _callee7$(_context7) {
      while (1) switch (_context7.prev = _context7.next) {
        case 0:
          if (validPost) {
            _context7.next = 4;
            break;
          }
          setComments([]);
          setLoading(false);
          return _context7.abrupt("return");
        case 4:
          setLoading(true);
          _context7.next = 7;
          return supabase.from("comments").select("*").eq("post_id", post.id).order("created_at", {
            ascending: true
          });
        case 7:
          _yield$supabase$from$8 = _context7.sent;
          data = _yield$supabase$from$8.data;
          loadError = _yield$supabase$from$8.error;
          if (loadError) {
            setError(getErrorMessage(loadError));
          } else {
            setComments(data || []);
          }
          setLoading(false);
        case 12:
        case "end":
          return _context7.stop();
      }
    }, _callee7);
  })), [post === null || post === void 0 ? void 0 : post.id]);
  useEffect(function () {
    loadComments();
  }, [loadComments]);
  function submitComment(_x6) {
    return _submitComment.apply(this, arguments);
  }
  function _submitComment() {
    _submitComment = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee8(event) {
      var _yield$supabase$from$9, insertError;
      return _regeneratorRuntime().wrap(function _callee8$(_context8) {
        while (1) switch (_context8.prev = _context8.next) {
          case 0:
            event.preventDefault();
            setError("");
            if (!(!validUser || !validPost)) {
              _context8.next = 5;
              break;
            }
            setError("سجّلي الدخول أولًا.");
            return _context8.abrupt("return");
          case 5:
            if (content.trim()) {
              _context8.next = 8;
              break;
            }
            setError("اكتبي تعليقك أولًا.");
            return _context8.abrupt("return");
          case 8:
            setSaving(true);
            _context8.prev = 9;
            _context8.next = 12;
            return supabase.from("comments").insert({
              post_id: post.id,
              user_id: user.id,
              content: content.trim(),
              parent_id: (replyTo === null || replyTo === void 0 ? void 0 : replyTo.id) || null
            });
          case 12:
            _yield$supabase$from$9 = _context8.sent;
            insertError = _yield$supabase$from$9.error;
            if (!insertError) {
              _context8.next = 16;
              break;
            }
            throw insertError;
          case 16:
            setContent("");
            setReplyTo(null);
            _context8.next = 20;
            return loadComments();
          case 20:
            _context8.next = 25;
            break;
          case 22:
            _context8.prev = 22;
            _context8.t0 = _context8["catch"](9);
            setError(getErrorMessage(_context8.t0));
          case 25:
            _context8.prev = 25;
            setSaving(false);
            return _context8.finish(25);
          case 28:
          case "end":
            return _context8.stop();
        }
      }, _callee8, null, [[9, 22, 25, 28]]);
    }));
    return _submitComment.apply(this, arguments);
  }
  var roots = comments.filter(function (item) {
    return !item.parent_id;
  });
  function getReplies(parentId) {
    return comments.filter(function (item_0) {
      return item_0.parent_id === parentId;
    });
  }
  return /*#__PURE__*/_jsx("div", {
    className: "midad-modal-backdrop",
    onClick: onClose,
    children: /*#__PURE__*/_jsxs("section", {
      className: "midad-modal",
      onClick: function onClick(event_0) {
        return event_0.stopPropagation();
      },
      children: [/*#__PURE__*/_jsxs("div", {
        className: "midad-modal-header",
        children: [/*#__PURE__*/_jsx("h2", {
          className: "midad-section-heading",
          children: "\u0645\u0633\u0627\u062D\u0629 \u0627\u0644\u062D\u0648\u0627\u0631"
        }), /*#__PURE__*/_jsx("button", {
          type: "button",
          className: "midad-icon-button",
          onClick: onClose,
          children: "\xD7"
        })]
      }), loading ? /*#__PURE__*/_jsx(LoadingMessage, {
        text: "\u062C\u0627\u0631\u064D \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u062A\u0639\u0644\u064A\u0642\u0627\u062A..."
      }) : /*#__PURE__*/_jsx("div", {
        style: {
          maxHeight: 350,
          overflowY: "auto"
        },
        children: roots.length === 0 ? /*#__PURE__*/_jsx(EmptyMessage, {
          title: "\u0644\u0627 \u062A\u0648\u062C\u062F \u062A\u0639\u0644\u064A\u0642\u0627\u062A \u0628\u0639\u062F",
          description: "\u0643\u0648\u0646\u064A \u0623\u0648\u0644 \u0645\u0646 \u064A\u0641\u062A\u062D \u0628\u0627\u0628 \u0627\u0644\u062D\u0648\u0627\u0631."
        }) : roots.map(function (comment) {
          return /*#__PURE__*/_jsx(CommentItem, {
            comment: comment,
            replies: getReplies(comment.id),
            user: user,
            onReply: setReplyTo,
            onRefresh: loadComments
          }, comment.id);
        })
      }), /*#__PURE__*/_jsxs("form", {
        onSubmit: submitComment,
        children: [replyTo && /*#__PURE__*/_jsxs("div", {
          className: "midad-muted",
          children: ["\u0631\u062F\u0651 \u0639\u0644\u0649 \u062A\u0639\u0644\u064A\u0642", /*#__PURE__*/_jsx("button", {
            type: "button",
            className: "midad-action-button",
            onClick: function onClick() {
              return setReplyTo(null);
            },
            children: "\u0625\u0644\u063A\u0627\u0621 \u0627\u0644\u0631\u062F"
          })]
        }), /*#__PURE__*/_jsx("textarea", {
          className: "midad-input",
          rows: 3,
          value: content,
          onChange: function onChange(event_1) {
            return setContent(event_1.target.value);
          },
          placeholder: "\u0627\u0643\u062A\u0628\u064A \u062A\u0639\u0644\u064A\u0642\u064B\u0627..."
        }), /*#__PURE__*/_jsx(ErrorMessage, {
          message: error
        }), /*#__PURE__*/_jsx("button", {
          className: "midad-primary midad-full-button",
          disabled: saving || !validUser,
          children: saving ? "جارٍ الإرسال..." : "إرسال"
        })]
      })]
    })
  });
}
function CommentItem(t0) {
  var $ = _c(38);
  var comment = t0.comment,
    t1 = t0.replies,
    user = t0.user,
    onReply = t0.onReply;
  var t2;
  if ($[0] !== t1) {
    t2 = t1 === undefined ? [] : t1;
    $[0] = t1;
    $[1] = t2;
  } else {
    t2 = $[1];
  }
  var replies = t2;
  var _useState53 = useState(null),
    _useState54 = _slicedToArray(_useState53, 2),
    author = _useState54[0],
    setAuthor = _useState54[1];
  var t3;
  if ($[2] !== comment.user_id) {
    t3 = function t3() {
      var active = true;
      var loadAuthor = /*#__PURE__*/function () {
        var _loadAuthor = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee9() {
          var _yield$supabase$from$10, data;
          return _regeneratorRuntime().wrap(function _callee9$(_context9) {
            while (1) switch (_context9.prev = _context9.next) {
              case 0:
                if (comment !== null && comment !== void 0 && comment.user_id) {
                  _context9.next = 2;
                  break;
                }
                return _context9.abrupt("return");
              case 2:
                _context9.next = 4;
                return supabase.from("profiles").select("*").eq("id", comment.user_id).maybeSingle();
              case 4:
                _yield$supabase$from$10 = _context9.sent;
                data = _yield$supabase$from$10.data;
                if (active) {
                  setAuthor(normalizeProfile(data));
                }
              case 7:
              case "end":
                return _context9.stop();
            }
          }, _callee9);
        }));
        function loadAuthor() {
          return _loadAuthor.apply(this, arguments);
        }
        return loadAuthor;
      }();
      loadAuthor();
      return function () {
        active = false;
      };
    };
    $[2] = comment.user_id;
    $[3] = t3;
  } else {
    t3 = $[3];
  }
  var t4 = comment === null || comment === void 0 ? void 0 : comment.user_id;
  var t5;
  if ($[4] !== t4) {
    t5 = [t4];
    $[4] = t4;
    $[5] = t5;
  } else {
    t5 = $[5];
  }
  useEffect(t3, t5);
  var t6;
  if ($[6] === Symbol["for"]("react.memo_cache_sentinel")) {
    t6 = {
      padding: "12px 0",
      borderBottom: "1px solid #E4DAD0"
    };
    $[6] = t6;
  } else {
    t6 = $[6];
  }
  var t7;
  if ($[7] !== author) {
    t7 = /*#__PURE__*/_jsx(UserAvatar, {
      profile: author,
      size: 32
    });
    $[7] = author;
    $[8] = t7;
  } else {
    t7 = $[8];
  }
  var t8;
  if ($[9] === Symbol["for"]("react.memo_cache_sentinel")) {
    t8 = {
      fontSize: 13
    };
    $[9] = t8;
  } else {
    t8 = $[9];
  }
  var t9;
  if ($[10] !== author) {
    t9 = getProfileName(author);
    $[10] = author;
    $[11] = t9;
  } else {
    t9 = $[11];
  }
  var t10;
  if ($[12] !== t9) {
    t10 = /*#__PURE__*/_jsx("strong", {
      style: t8,
      children: t9
    });
    $[12] = t9;
    $[13] = t10;
  } else {
    t10 = $[13];
  }
  var t11;
  if ($[14] !== comment.created_at) {
    t11 = formatDate(comment.created_at);
    $[14] = comment.created_at;
    $[15] = t11;
  } else {
    t11 = $[15];
  }
  var t12;
  if ($[16] !== t11) {
    t12 = /*#__PURE__*/_jsx("div", {
      className: "midad-post-meta",
      children: t11
    });
    $[16] = t11;
    $[17] = t12;
  } else {
    t12 = $[17];
  }
  var t13;
  if ($[18] !== t10 || $[19] !== t12) {
    t13 = /*#__PURE__*/_jsxs("div", {
      children: [t10, t12]
    });
    $[18] = t10;
    $[19] = t12;
    $[20] = t13;
  } else {
    t13 = $[20];
  }
  var t14;
  if ($[21] !== t13 || $[22] !== t7) {
    t14 = /*#__PURE__*/_jsxs("div", {
      className: "midad-post-header",
      children: [t7, t13]
    });
    $[21] = t13;
    $[22] = t7;
    $[23] = t14;
  } else {
    t14 = $[23];
  }
  var t15;
  if ($[24] === Symbol["for"]("react.memo_cache_sentinel")) {
    t15 = {
      lineHeight: 1.8,
      overflowWrap: "anywhere"
    };
    $[24] = t15;
  } else {
    t15 = $[24];
  }
  var t16;
  if ($[25] !== comment.content) {
    t16 = /*#__PURE__*/_jsx("p", {
      style: t15,
      children: comment.content
    });
    $[25] = comment.content;
    $[26] = t16;
  } else {
    t16 = $[26];
  }
  var t17;
  if ($[27] !== comment || $[28] !== onReply || $[29] !== user) {
    t17 = isValidUser(user) && /*#__PURE__*/_jsx("button", {
      type: "button",
      className: "midad-action-button",
      onClick: function onClick() {
        return onReply === null || onReply === void 0 ? void 0 : onReply(comment);
      },
      children: "\u0631\u062F"
    });
    $[27] = comment;
    $[28] = onReply;
    $[29] = user;
    $[30] = t17;
  } else {
    t17 = $[30];
  }
  var t18;
  if ($[31] !== replies) {
    t18 = replies.map(_temp);
    $[31] = replies;
    $[32] = t18;
  } else {
    t18 = $[32];
  }
  var t19;
  if ($[33] !== t14 || $[34] !== t16 || $[35] !== t17 || $[36] !== t18) {
    t19 = /*#__PURE__*/_jsxs("div", {
      style: t6,
      children: [t14, t16, t17, t18]
    });
    $[33] = t14;
    $[34] = t16;
    $[35] = t17;
    $[36] = t18;
    $[37] = t19;
  } else {
    t19 = $[37];
  }
  return t19;
}

/* =========================
   أيقونة أثر
========================= */
function _temp(reply) {
  return /*#__PURE__*/_jsxs("div", {
    style: {
      marginRight: 25,
      padding: 10,
      background: "rgba(118,40,61,.05)",
      borderRadius: 10
    },
    children: [/*#__PURE__*/_jsx("p", {
      style: {
        margin: 0,
        lineHeight: 1.8
      },
      children: reply.content
    }), /*#__PURE__*/_jsx("div", {
      className: "midad-post-meta",
      children: formatDate(reply.created_at)
    })]
  }, reply.id);
}
function AtharStar() {
  var $ = _c(1);
  var t0;
  if ($[0] === Symbol["for"]("react.memo_cache_sentinel")) {
    t0 = /*#__PURE__*/_jsxs("svg", {
      width: "58",
      height: "58",
      viewBox: "0 0 100 100",
      fill: "none",
      "aria-label": "\u0623\u062B\u0631",
      children: [/*#__PURE__*/_jsx("path", {
        d: "M50 4 L61 39 L96 50 L61 61 L50 96 L39 61 L4 50 L39 39 Z",
        fill: "#76283D"
      }), /*#__PURE__*/_jsx("path", {
        d: "M80 8 L84 19 L95 23 L84 27 L80 38 L76 27 L65 23 L76 19 Z",
        fill: "#76283D"
      }), /*#__PURE__*/_jsx("path", {
        d: "M17 70 L20 78 L28 81 L20 84 L17 92 L14 84 L6 81 L14 78 Z",
        fill: "#76283D"
      })]
    });
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  return t0;
}

/* =========================
   مساحة أثر
========================= */

function AtharSection(_ref6) {
  var user = _ref6.user;
  var _useState55 = useState([]),
    _useState56 = _slicedToArray(_useState55, 2),
    items = _useState56[0],
    setItems = _useState56[1];
  var _useState57 = useState(false),
    _useState58 = _slicedToArray(_useState57, 2),
    isPublic = _useState58[0],
    setIsPublic = _useState58[1];
  var _useState59 = useState(true),
    _useState60 = _slicedToArray(_useState59, 2),
    loading = _useState60[0],
    setLoading = _useState60[1];
  var _useState61 = useState(false),
    _useState62 = _slicedToArray(_useState61, 2),
    saving = _useState62[0],
    setSaving = _useState62[1];
  var _useState63 = useState(""),
    _useState64 = _slicedToArray(_useState63, 2),
    error = _useState64[0],
    setError = _useState64[1];
  var validUser = isValidUser(user);
  var loadAthar = useCallback(/*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee10() {
    var _settingsResult$data, _yield$Promise$all3, _yield$Promise$all4, atharResult, settingsResult, rows, ids, _yield$supabase$from$11, posts, postsError;
    return _regeneratorRuntime().wrap(function _callee10$(_context10) {
      while (1) switch (_context10.prev = _context10.next) {
        case 0:
          if (validUser) {
            _context10.next = 4;
            break;
          }
          setItems([]);
          setLoading(false);
          return _context10.abrupt("return");
        case 4:
          setLoading(true);
          setError("");
          _context10.prev = 6;
          _context10.next = 9;
          return Promise.all([supabase.from("athar").select("*").eq("user_id", user.id).order("created_at", {
            ascending: false
          }), supabase.from("athar_settings").select("is_public").eq("user_id", user.id).maybeSingle()]);
        case 9:
          _yield$Promise$all3 = _context10.sent;
          _yield$Promise$all4 = _slicedToArray(_yield$Promise$all3, 2);
          atharResult = _yield$Promise$all4[0];
          settingsResult = _yield$Promise$all4[1];
          if (!atharResult.error) {
            _context10.next = 15;
            break;
          }
          throw atharResult.error;
        case 15:
          if (!settingsResult.error) {
            _context10.next = 17;
            break;
          }
          throw settingsResult.error;
        case 17:
          setIsPublic(Boolean((_settingsResult$data = settingsResult.data) === null || _settingsResult$data === void 0 ? void 0 : _settingsResult$data.is_public));
          rows = atharResult.data || [];
          if (rows.length) {
            _context10.next = 23;
            break;
          }
          setItems([]);
          _context10.next = 32;
          break;
        case 23:
          ids = rows.map(function (item) {
            return item.post_id;
          }).filter(Boolean);
          _context10.next = 26;
          return supabase.from("posts").select("*")["in"]("id", ids);
        case 26:
          _yield$supabase$from$11 = _context10.sent;
          posts = _yield$supabase$from$11.data;
          postsError = _yield$supabase$from$11.error;
          if (!postsError) {
            _context10.next = 31;
            break;
          }
          throw postsError;
        case 31:
          setItems(rows.map(function (row) {
            return _objectSpread(_objectSpread({}, row), {}, {
              post: (posts || []).find(function (post) {
                return post.id === row.post_id;
              }) || null
            });
          }));
        case 32:
          _context10.next = 37;
          break;
        case 34:
          _context10.prev = 34;
          _context10.t0 = _context10["catch"](6);
          setError(getErrorMessage(_context10.t0));
        case 37:
          _context10.prev = 37;
          setLoading(false);
          return _context10.finish(37);
        case 40:
        case "end":
          return _context10.stop();
      }
    }, _callee10, null, [[6, 34, 37, 40]]);
  })), [user === null || user === void 0 ? void 0 : user.id]);
  useEffect(function () {
    loadAthar();
  }, [loadAthar]);
  function toggleVisibility() {
    return _toggleVisibility.apply(this, arguments);
  }
  function _toggleVisibility() {
    _toggleVisibility = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee11() {
      var nextValue, _yield$supabase$from$12, saveError;
      return _regeneratorRuntime().wrap(function _callee11$(_context11) {
        while (1) switch (_context11.prev = _context11.next) {
          case 0:
            if (!(!validUser || saving)) {
              _context11.next = 2;
              break;
            }
            return _context11.abrupt("return");
          case 2:
            setSaving(true);
            setError("");
            _context11.prev = 4;
            nextValue = !isPublic;
            _context11.next = 8;
            return supabase.from("athar_settings").upsert({
              user_id: user.id,
              is_public: nextValue,
              updated_at: new Date().toISOString()
            }, {
              onConflict: "user_id"
            });
          case 8:
            _yield$supabase$from$12 = _context11.sent;
            saveError = _yield$supabase$from$12.error;
            if (!saveError) {
              _context11.next = 12;
              break;
            }
            throw saveError;
          case 12:
            setIsPublic(nextValue);
            _context11.next = 18;
            break;
          case 15:
            _context11.prev = 15;
            _context11.t0 = _context11["catch"](4);
            setError(getErrorMessage(_context11.t0));
          case 18:
            _context11.prev = 18;
            setSaving(false);
            return _context11.finish(18);
          case 21:
          case "end":
            return _context11.stop();
        }
      }, _callee11, null, [[4, 15, 18, 21]]);
    }));
    return _toggleVisibility.apply(this, arguments);
  }
  function removeItem(_x7) {
    return _removeItem.apply(this, arguments);
  }
  function _removeItem() {
    _removeItem = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee12(id) {
      var _yield$supabase$from$13, deleteError;
      return _regeneratorRuntime().wrap(function _callee12$(_context12) {
        while (1) switch (_context12.prev = _context12.next) {
          case 0:
            if (!(!validUser || !id)) {
              _context12.next = 2;
              break;
            }
            return _context12.abrupt("return");
          case 2:
            _context12.next = 4;
            return supabase.from("athar")["delete"]().eq("id", id).eq("user_id", user.id);
          case 4:
            _yield$supabase$from$13 = _context12.sent;
            deleteError = _yield$supabase$from$13.error;
            if (!deleteError) {
              _context12.next = 9;
              break;
            }
            setError(getErrorMessage(deleteError));
            return _context12.abrupt("return");
          case 9:
            loadAthar();
          case 10:
          case "end":
            return _context12.stop();
        }
      }, _callee12);
    }));
    return _removeItem.apply(this, arguments);
  }
  return /*#__PURE__*/_jsxs("section", {
    children: [/*#__PURE__*/_jsxs("div", {
      style: {
        textAlign: "center",
        marginBottom: 20
      },
      children: [/*#__PURE__*/_jsx(AtharStar, {}), /*#__PURE__*/_jsx("h2", {
        className: "midad-section-heading",
        children: "\u0623\u062B\u0631"
      }), /*#__PURE__*/_jsx("p", {
        className: "midad-muted",
        children: "\u0645\u0627 \u062A\u0631\u0643 \u0641\u064A\u0643 \u0623\u062B\u0631\u064B\u0627 \u064A\u0633\u062A\u062D\u0642 \u0623\u0646 \u064A\u0628\u0642\u0649."
      })]
    }), /*#__PURE__*/_jsx("div", {
      className: "midad-card",
      children: /*#__PURE__*/_jsxs("div", {
        className: "midad-setting-row",
        children: [/*#__PURE__*/_jsxs("div", {
          children: [/*#__PURE__*/_jsx("strong", {
            children: "\u0638\u0647\u0648\u0631 \u0645\u0633\u0627\u062D\u0629 \u0623\u062B\u0631"
          }), /*#__PURE__*/_jsx("div", {
            className: "midad-muted",
            children: isPublic ? "يراها الآخرون" : "خاصة بك"
          })]
        }), /*#__PURE__*/_jsx("button", {
          type: "button",
          className: "midad-secondary",
          onClick: toggleVisibility,
          disabled: saving,
          children: isPublic ? "جعلها خاصة" : "جعلها عامة"
        })]
      })
    }), /*#__PURE__*/_jsx(ErrorMessage, {
      message: error
    }), loading ? /*#__PURE__*/_jsx(LoadingMessage, {}) : items.length === 0 ? /*#__PURE__*/_jsx(EmptyState, {
      title: "\u0645\u0633\u0627\u062D\u0629 \u0623\u062B\u0631 \u062A\u0646\u062A\u0638\u0631\u0643",
      description: "\u0623\u0636\u064A\u0641\u064A \u0625\u0644\u064A\u0647\u0627 \u0627\u0644\u0645\u0646\u0634\u0648\u0631\u0627\u062A \u0627\u0644\u062A\u064A \u062A\u0631\u0643\u062A \u0641\u064A\u0643 \u0634\u064A\u0626\u064B\u0627."
    }) : items.map(function (item_0) {
      return /*#__PURE__*/_jsxs("div", {
        children: [item_0.post ? /*#__PURE__*/_jsx(PostItem, {
          post: item_0.post,
          user: user,
          onChange: loadAthar,
          onAddToAthar: function onAddToAthar() {
            return removeItem(item_0.id);
          }
        }) : /*#__PURE__*/_jsxs("div", {
          className: "midad-card",
          children: ["\u062A\u0639\u0630\u0651\u0631 \u0627\u0644\u0639\u062B\u0648\u0631 \u0639\u0644\u0649 \u0627\u0644\u0645\u0646\u0634\u0648\u0631 \u0627\u0644\u0623\u0635\u0644\u064A.", /*#__PURE__*/_jsx("button", {
            type: "button",
            className: "midad-action-button",
            onClick: function onClick() {
              return removeItem(item_0.id);
            },
            children: "\u0625\u0632\u0627\u0644\u0629 \u0645\u0646 \u0623\u062B\u0631"
          })]
        }), item_0.post && /*#__PURE__*/_jsx("button", {
          type: "button",
          className: "midad-action-button",
          onClick: function onClick() {
            return removeItem(item_0.id);
          },
          children: "\u0625\u0632\u0627\u0644\u0629 \u0645\u0646 \u0623\u062B\u0631"
        })]
      }, item_0.id);
    })]
  });
}

/* =========================
   المسودات
========================= */

function DraftsSection(_ref8) {
  var user = _ref8.user,
    onPublished = _ref8.onPublished;
  var _useState65 = useState([]),
    _useState66 = _slicedToArray(_useState65, 2),
    drafts = _useState66[0],
    setDrafts = _useState66[1];
  var _useState67 = useState(true),
    _useState68 = _slicedToArray(_useState67, 2),
    loading = _useState68[0],
    setLoading = _useState68[1];
  var _useState69 = useState(""),
    _useState70 = _slicedToArray(_useState69, 2),
    error = _useState70[0],
    setError = _useState70[1];
  var _useState71 = useState(null),
    _useState72 = _slicedToArray(_useState71, 2),
    editing = _useState72[0],
    setEditing = _useState72[1];
  var _useState73 = useState(false),
    _useState74 = _slicedToArray(_useState73, 2),
    saving = _useState74[0],
    setSaving = _useState74[1];
  var validUser = isValidUser(user);
  var loadDrafts = useCallback(/*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee13() {
    var _yield$supabase$from$14, data, loadError;
    return _regeneratorRuntime().wrap(function _callee13$(_context13) {
      while (1) switch (_context13.prev = _context13.next) {
        case 0:
          if (validUser) {
            _context13.next = 4;
            break;
          }
          setDrafts([]);
          setLoading(false);
          return _context13.abrupt("return");
        case 4:
          setLoading(true);
          _context13.next = 7;
          return supabase.from("drafts").select("*").eq("user_id", user.id).order("updated_at", {
            ascending: false
          });
        case 7:
          _yield$supabase$from$14 = _context13.sent;
          data = _yield$supabase$from$14.data;
          loadError = _yield$supabase$from$14.error;
          if (loadError) {
            setError(getErrorMessage(loadError));
          } else {
            setDrafts(data || []);
          }
          setLoading(false);
        case 12:
        case "end":
          return _context13.stop();
      }
    }, _callee13);
  })), [user === null || user === void 0 ? void 0 : user.id]);
  useEffect(function () {
    loadDrafts();
  }, [loadDrafts]);
  function saveDraft() {
    return _saveDraft.apply(this, arguments);
  }
  function _saveDraft() {
    _saveDraft = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee14() {
      var _editing$content;
      var payload, result;
      return _regeneratorRuntime().wrap(function _callee14$(_context14) {
        while (1) switch (_context14.prev = _context14.next) {
          case 0:
            if (!(!(editing !== null && editing !== void 0 && (_editing$content = editing.content) !== null && _editing$content !== void 0 && _editing$content.trim()) || !validUser)) {
              _context14.next = 2;
              break;
            }
            return _context14.abrupt("return");
          case 2:
            setSaving(true);
            setError("");
            _context14.prev = 4;
            payload = {
              user_id: user.id,
              content: editing.content.trim(),
              updated_at: new Date().toISOString()
            };
            if (!editing.id) {
              _context14.next = 12;
              break;
            }
            _context14.next = 9;
            return supabase.from("drafts").update(payload).eq("id", editing.id).eq("user_id", user.id);
          case 9:
            _context14.t0 = _context14.sent;
            _context14.next = 15;
            break;
          case 12:
            _context14.next = 14;
            return supabase.from("drafts").insert(payload);
          case 14:
            _context14.t0 = _context14.sent;
          case 15:
            result = _context14.t0;
            if (!result.error) {
              _context14.next = 18;
              break;
            }
            throw result.error;
          case 18:
            setEditing(null);
            _context14.next = 21;
            return loadDrafts();
          case 21:
            _context14.next = 26;
            break;
          case 23:
            _context14.prev = 23;
            _context14.t1 = _context14["catch"](4);
            setError(getErrorMessage(_context14.t1));
          case 26:
            _context14.prev = 26;
            setSaving(false);
            return _context14.finish(26);
          case 29:
          case "end":
            return _context14.stop();
        }
      }, _callee14, null, [[4, 23, 26, 29]]);
    }));
    return _saveDraft.apply(this, arguments);
  }
  function publishDraft(_x8) {
    return _publishDraft.apply(this, arguments);
  }
  function _publishDraft() {
    _publishDraft = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee15(draft) {
      var _yield$supabase$from$15, publishError, _yield$supabase$from$16, deleteError;
      return _regeneratorRuntime().wrap(function _callee15$(_context15) {
        while (1) switch (_context15.prev = _context15.next) {
          case 0:
            if (!(!validUser || !(draft !== null && draft !== void 0 && draft.id))) {
              _context15.next = 2;
              break;
            }
            return _context15.abrupt("return");
          case 2:
            setSaving(true);
            setError("");
            _context15.prev = 4;
            _context15.next = 7;
            return supabase.from("posts").insert({
              user_id: user.id,
              content: draft.content,
              type: "نص نثري",
              visibility: "public",
              created_at: new Date().toISOString(),
              updated_at: new Date().toISOString()
            });
          case 7:
            _yield$supabase$from$15 = _context15.sent;
            publishError = _yield$supabase$from$15.error;
            if (!publishError) {
              _context15.next = 11;
              break;
            }
            throw publishError;
          case 11:
            _context15.next = 13;
            return supabase.from("drafts")["delete"]().eq("id", draft.id).eq("user_id", user.id);
          case 13:
            _yield$supabase$from$16 = _context15.sent;
            deleteError = _yield$supabase$from$16.error;
            if (!deleteError) {
              _context15.next = 17;
              break;
            }
            throw deleteError;
          case 17:
            _context15.next = 19;
            return loadDrafts();
          case 19:
            onPublished === null || onPublished === void 0 || onPublished();
            _context15.next = 25;
            break;
          case 22:
            _context15.prev = 22;
            _context15.t0 = _context15["catch"](4);
            setError(getErrorMessage(_context15.t0));
          case 25:
            _context15.prev = 25;
            setSaving(false);
            return _context15.finish(25);
          case 28:
          case "end":
            return _context15.stop();
        }
      }, _callee15, null, [[4, 22, 25, 28]]);
    }));
    return _publishDraft.apply(this, arguments);
  }
  function deleteDraft(_x9) {
    return _deleteDraft.apply(this, arguments);
  }
  function _deleteDraft() {
    _deleteDraft = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee16(id) {
      var _yield$supabase$from$17, deleteError_0;
      return _regeneratorRuntime().wrap(function _callee16$(_context16) {
        while (1) switch (_context16.prev = _context16.next) {
          case 0:
            if (!(!validUser || !id)) {
              _context16.next = 2;
              break;
            }
            return _context16.abrupt("return");
          case 2:
            _context16.next = 4;
            return supabase.from("drafts")["delete"]().eq("id", id).eq("user_id", user.id);
          case 4:
            _yield$supabase$from$17 = _context16.sent;
            deleteError_0 = _yield$supabase$from$17.error;
            if (deleteError_0) {
              setError(getErrorMessage(deleteError_0));
            } else {
              loadDrafts();
            }
          case 7:
          case "end":
            return _context16.stop();
        }
      }, _callee16);
    }));
    return _deleteDraft.apply(this, arguments);
  }
  return /*#__PURE__*/_jsxs("section", {
    children: [/*#__PURE__*/_jsx("h2", {
      className: "midad-section-heading",
      children: "\u0645\u0633\u0648\u062F\u0627\u062A\u064A"
    }), editing !== null ? /*#__PURE__*/_jsxs("div", {
      className: "midad-card",
      children: [/*#__PURE__*/_jsx("textarea", {
        className: "midad-input midad-textarea",
        value: editing.content,
        onChange: function onChange(e) {
          return setEditing(_objectSpread(_objectSpread({}, editing), {}, {
            content: e.target.value
          }));
        },
        placeholder: "\u0627\u0643\u062A\u0628\u064A \u0645\u0633\u0648\u062F\u062A\u0643..."
      }), /*#__PURE__*/_jsx("button", {
        type: "button",
        className: "midad-primary",
        onClick: saveDraft,
        disabled: saving,
        children: "\u062D\u0641\u0638 \u0627\u0644\u0645\u0633\u0648\u062F\u0629"
      }), /*#__PURE__*/_jsx("button", {
        type: "button",
        className: "midad-secondary",
        onClick: function onClick() {
          return setEditing(null);
        },
        children: "\u0625\u0644\u063A\u0627\u0621"
      })]
    }) : /*#__PURE__*/_jsx("button", {
      type: "button",
      className: "midad-primary",
      onClick: function onClick() {
        return setEditing({
          content: ""
        });
      },
      children: "+ \u0645\u0633\u0648\u062F\u0629 \u062C\u062F\u064A\u062F\u0629"
    }), /*#__PURE__*/_jsx(ErrorMessage, {
      message: error
    }), loading ? /*#__PURE__*/_jsx(LoadingMessage, {}) : drafts.length === 0 ? /*#__PURE__*/_jsx(EmptyState, {
      title: "\u0644\u0627 \u062A\u0648\u062C\u062F \u0645\u0633\u0648\u062F\u0627\u062A",
      description: "\u0627\u062D\u062A\u0641\u0638\u064A \u0628\u0623\u0641\u0643\u0627\u0631\u0643 \u0647\u0646\u0627 \u062D\u062A\u0649 \u064A\u062D\u064A\u0646 \u0648\u0642\u062A \u0646\u0634\u0631\u0647\u0627."
    }) : drafts.map(function (draft_0) {
      return /*#__PURE__*/_jsxs("div", {
        className: "midad-card",
        children: [/*#__PURE__*/_jsx("p", {
          style: {
            whiteSpace: "pre-wrap",
            lineHeight: 1.9
          },
          children: draft_0.content
        }), /*#__PURE__*/_jsx("div", {
          className: "midad-post-meta",
          children: formatDate(draft_0.updated_at)
        }), /*#__PURE__*/_jsxs("div", {
          className: "midad-post-actions",
          children: [/*#__PURE__*/_jsx("button", {
            className: "midad-action-button",
            type: "button",
            onClick: function onClick() {
              return setEditing(draft_0);
            },
            children: "\u062A\u0639\u062F\u064A\u0644"
          }), /*#__PURE__*/_jsx("button", {
            className: "midad-action-button",
            type: "button",
            onClick: function onClick() {
              return publishDraft(draft_0);
            },
            disabled: saving,
            children: "\u0646\u0634\u0631"
          }), /*#__PURE__*/_jsx("button", {
            className: "midad-action-button",
            type: "button",
            onClick: function onClick() {
              return deleteDraft(draft_0.id);
            },
            children: "\u062D\u0630\u0641"
          })]
        })]
      }, draft_0.id);
    })]
  });
}

/* =========================
   تحديات الكتابة وإدارتها
========================= */

function ChallengesSection(_ref10) {
  var user = _ref10.user;
  var _useState75 = useState([]),
    _useState76 = _slicedToArray(_useState75, 2),
    challenges = _useState76[0],
    setChallenges = _useState76[1];
  var _useState77 = useState({}),
    _useState78 = _slicedToArray(_useState77, 2),
    entries = _useState78[0],
    setEntries = _useState78[1];
  var _useState79 = useState(true),
    _useState80 = _slicedToArray(_useState79, 2),
    loading = _useState80[0],
    setLoading = _useState80[1];
  var _useState81 = useState(null),
    _useState82 = _slicedToArray(_useState81, 2),
    savingId = _useState82[0],
    setSavingId = _useState82[1];
  var _useState83 = useState(""),
    _useState84 = _slicedToArray(_useState83, 2),
    error = _useState84[0],
    setError = _useState84[1];
  var _useState85 = useState(false),
    _useState86 = _slicedToArray(_useState85, 2),
    isOwner = _useState86[0],
    setIsOwner = _useState86[1];
  var _useState87 = useState(true),
    _useState88 = _slicedToArray(_useState87, 2),
    checkingOwner = _useState88[0],
    setCheckingOwner = _useState88[1];
  var _useState89 = useState(false),
    _useState90 = _slicedToArray(_useState89, 2),
    showForm = _useState90[0],
    setShowForm = _useState90[1];
  var _useState91 = useState(null),
    _useState92 = _slicedToArray(_useState91, 2),
    editingChallengeId = _useState92[0],
    setEditingChallengeId = _useState92[1];
  var _useState93 = useState(""),
    _useState94 = _slicedToArray(_useState93, 2),
    challengeTitle = _useState94[0],
    setChallengeTitle = _useState94[1];
  var _useState95 = useState(""),
    _useState96 = _slicedToArray(_useState95, 2),
    challengePrompt = _useState96[0],
    setChallengePrompt = _useState96[1];
  var _useState97 = useState(""),
    _useState98 = _slicedToArray(_useState97, 2),
    challengeType = _useState98[0],
    setChallengeType = _useState98[1];
  var _useState99 = useState(""),
    _useState100 = _slicedToArray(_useState99, 2),
    startsAt = _useState100[0],
    setStartsAt = _useState100[1];
  var _useState101 = useState(""),
    _useState102 = _slicedToArray(_useState101, 2),
    endsAt = _useState102[0],
    setEndsAt = _useState102[1];
  var _useState103 = useState(false),
    _useState104 = _slicedToArray(_useState103, 2),
    savingChallenge = _useState104[0],
    setSavingChallenge = _useState104[1];
  var validUser = isValidUser(user);

  /* التحقق من صلاحية المالكة من قاعدة البيانات */

  useEffect(function () {
    var active = true;
    function checkOwner() {
      return _checkOwner.apply(this, arguments);
    }
    function _checkOwner() {
      _checkOwner = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee17() {
        var _yield$supabase$from$18, data, ownerError;
        return _regeneratorRuntime().wrap(function _callee17$(_context17) {
          while (1) switch (_context17.prev = _context17.next) {
            case 0:
              setCheckingOwner(true);
              if (validUser) {
                _context17.next = 4;
                break;
              }
              if (active) {
                setIsOwner(false);
                setCheckingOwner(false);
              }
              return _context17.abrupt("return");
            case 4:
              _context17.prev = 4;
              _context17.next = 7;
              return supabase.from("admins").select("role").eq("user_id", user.id).maybeSingle();
            case 7:
              _yield$supabase$from$18 = _context17.sent;
              data = _yield$supabase$from$18.data;
              ownerError = _yield$supabase$from$18.error;
              if (!ownerError) {
                _context17.next = 12;
                break;
              }
              throw ownerError;
            case 12:
              if (active) {
                setIsOwner((data === null || data === void 0 ? void 0 : data.role) === "owner");
              }
              _context17.next = 18;
              break;
            case 15:
              _context17.prev = 15;
              _context17.t0 = _context17["catch"](4);
              if (active) {
                setIsOwner(false);
                setError(getErrorMessage(_context17.t0));
              }
            case 18:
              _context17.prev = 18;
              if (active) setCheckingOwner(false);
              return _context17.finish(18);
            case 21:
            case "end":
              return _context17.stop();
          }
        }, _callee17, null, [[4, 15, 18, 21]]);
      }));
      return _checkOwner.apply(this, arguments);
    }
    checkOwner();
    return function () {
      active = false;
    };
  }, [user === null || user === void 0 ? void 0 : user.id]);

  /* تحميل التحديات ومشاركات المستخدم */

  var loadChallenges = useCallback(/*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee18() {
    var challengeQuery, _yield$challengeQuery, data_0, challengeError, _yield$supabase$from$19, userEntries, entryError, mapped;
    return _regeneratorRuntime().wrap(function _callee18$(_context18) {
      while (1) switch (_context18.prev = _context18.next) {
        case 0:
          setLoading(true);
          setError("");
          _context18.prev = 2;
          challengeQuery = supabase.from("writing_challenges").select("*").order("created_at", {
            ascending: false
          });
          if (!isOwner) {
            challengeQuery = challengeQuery.eq("is_active", true);
          }
          _context18.next = 7;
          return challengeQuery;
        case 7:
          _yield$challengeQuery = _context18.sent;
          data_0 = _yield$challengeQuery.data;
          challengeError = _yield$challengeQuery.error;
          if (!challengeError) {
            _context18.next = 12;
            break;
          }
          throw challengeError;
        case 12:
          setChallenges(data_0 || []);
          if (!validUser) {
            _context18.next = 26;
            break;
          }
          _context18.next = 16;
          return supabase.from("challenge_entries").select("*").eq("user_id", user.id);
        case 16:
          _yield$supabase$from$19 = _context18.sent;
          userEntries = _yield$supabase$from$19.data;
          entryError = _yield$supabase$from$19.error;
          if (!entryError) {
            _context18.next = 21;
            break;
          }
          throw entryError;
        case 21:
          mapped = {};
          (userEntries || []).forEach(function (entry) {
            mapped[entry.challenge_id] = entry;
          });
          setEntries(mapped);
          _context18.next = 27;
          break;
        case 26:
          setEntries({});
        case 27:
          _context18.next = 32;
          break;
        case 29:
          _context18.prev = 29;
          _context18.t0 = _context18["catch"](2);
          setError(getErrorMessage(_context18.t0));
        case 32:
          _context18.prev = 32;
          setLoading(false);
          return _context18.finish(32);
        case 35:
        case "end":
          return _context18.stop();
      }
    }, _callee18, null, [[2, 29, 32, 35]]);
  })), [user === null || user === void 0 ? void 0 : user.id, isOwner]);
  useEffect(function () {
    if (!checkingOwner) {
      loadChallenges();
    }
  }, [loadChallenges, checkingOwner]);

  /* تفريغ نموذج التحدي */

  function resetChallengeForm() {
    setChallengeTitle("");
    setChallengePrompt("");
    setChallengeType("");
    setStartsAt("");
    setEndsAt("");
    setEditingChallengeId(null);
    setShowForm(false);
  }

  /* تحويل التاريخ إلى قيمة مناسبة لحقل التاريخ */

  function toDateTimeLocal(value) {
    if (!value) return "";
    var date = new Date(value);
    if (Number.isNaN(date.getTime())) return "";
    var offset = date.getTimezoneOffset() * 60000;
    return new Date(date.getTime() - offset).toISOString().slice(0, 16);
  }

  /* فتح نموذج تعديل تحدٍّ */

  function editChallenge(challenge) {
    setEditingChallengeId(challenge.id);
    setChallengeTitle(challenge.title || "");
    setChallengePrompt(challenge.prompt || "");
    setChallengeType(challenge.challenge_type || "");
    setStartsAt(toDateTimeLocal(challenge.starts_at));
    setEndsAt(toDateTimeLocal(challenge.ends_at));
    setShowForm(true);
    setError("");
  }

  /* إضافة تحدٍّ أو حفظ تعديلاته */
  function saveChallenge(_x10) {
    return _saveChallenge.apply(this, arguments);
  }
  /* تفعيل التحدي أو إيقافه */
  function _saveChallenge() {
    _saveChallenge = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee19(event) {
      var payload, result;
      return _regeneratorRuntime().wrap(function _callee19$(_context19) {
        while (1) switch (_context19.prev = _context19.next) {
          case 0:
            event.preventDefault();
            if (!(!isOwner || !validUser)) {
              _context19.next = 4;
              break;
            }
            setError("لا تملكين صلاحية إدارة التحديات.");
            return _context19.abrupt("return");
          case 4:
            if (challengeTitle.trim()) {
              _context19.next = 7;
              break;
            }
            setError("اكتبي عنوان التحدي.");
            return _context19.abrupt("return");
          case 7:
            if (challengePrompt.trim()) {
              _context19.next = 10;
              break;
            }
            setError("اكتبي نص التحدي.");
            return _context19.abrupt("return");
          case 10:
            if (!(startsAt && endsAt && new Date(endsAt).getTime() < new Date(startsAt).getTime())) {
              _context19.next = 13;
              break;
            }
            setError("تاريخ نهاية التحدي يجب أن يكون بعد تاريخ بدايته.");
            return _context19.abrupt("return");
          case 13:
            setSavingChallenge(true);
            setError("");
            _context19.prev = 15;
            payload = {
              title: challengeTitle.trim(),
              prompt: challengePrompt.trim(),
              challenge_type: challengeType.trim() || null,
              starts_at: startsAt ? new Date(startsAt).toISOString() : null,
              ends_at: endsAt ? new Date(endsAt).toISOString() : null
            };
            if (!editingChallengeId) {
              _context19.next = 23;
              break;
            }
            _context19.next = 20;
            return supabase.from("writing_challenges").update(payload).eq("id", editingChallengeId);
          case 20:
            result = _context19.sent;
            _context19.next = 26;
            break;
          case 23:
            _context19.next = 25;
            return supabase.from("writing_challenges").insert(_objectSpread(_objectSpread({}, payload), {}, {
              is_active: true
            }));
          case 25:
            result = _context19.sent;
          case 26:
            if (!result.error) {
              _context19.next = 28;
              break;
            }
            throw result.error;
          case 28:
            resetChallengeForm();
            _context19.next = 31;
            return loadChallenges();
          case 31:
            _context19.next = 36;
            break;
          case 33:
            _context19.prev = 33;
            _context19.t0 = _context19["catch"](15);
            setError(getErrorMessage(_context19.t0));
          case 36:
            _context19.prev = 36;
            setSavingChallenge(false);
            return _context19.finish(36);
          case 39:
          case "end":
            return _context19.stop();
        }
      }, _callee19, null, [[15, 33, 36, 39]]);
    }));
    return _saveChallenge.apply(this, arguments);
  }
  function toggleChallenge(_x11) {
    return _toggleChallenge.apply(this, arguments);
  }
  /* حذف التحدي */
  function _toggleChallenge() {
    _toggleChallenge = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee20(challenge_0) {
      var _yield$supabase$from$20, updateError;
      return _regeneratorRuntime().wrap(function _callee20$(_context20) {
        while (1) switch (_context20.prev = _context20.next) {
          case 0:
            if (!(!isOwner || !(challenge_0 !== null && challenge_0 !== void 0 && challenge_0.id))) {
              _context20.next = 2;
              break;
            }
            return _context20.abrupt("return");
          case 2:
            setError("");
            _context20.next = 5;
            return supabase.from("writing_challenges").update({
              is_active: !challenge_0.is_active
            }).eq("id", challenge_0.id);
          case 5:
            _yield$supabase$from$20 = _context20.sent;
            updateError = _yield$supabase$from$20.error;
            if (!updateError) {
              _context20.next = 10;
              break;
            }
            setError(getErrorMessage(updateError));
            return _context20.abrupt("return");
          case 10:
            _context20.next = 12;
            return loadChallenges();
          case 12:
          case "end":
            return _context20.stop();
        }
      }, _callee20);
    }));
    return _toggleChallenge.apply(this, arguments);
  }
  function deleteChallenge(_x12) {
    return _deleteChallenge.apply(this, arguments);
  }
  /* حفظ مشاركة العضو */
  function _deleteChallenge() {
    _deleteChallenge = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee21(challenge_1) {
      var confirmed, _yield$supabase$from$21, deleteError;
      return _regeneratorRuntime().wrap(function _callee21$(_context21) {
        while (1) switch (_context21.prev = _context21.next) {
          case 0:
            if (!(!isOwner || !(challenge_1 !== null && challenge_1 !== void 0 && challenge_1.id))) {
              _context21.next = 2;
              break;
            }
            return _context21.abrupt("return");
          case 2:
            confirmed = window.confirm("هل أنت متأكدة من حذف هذا التحدي؟");
            if (confirmed) {
              _context21.next = 5;
              break;
            }
            return _context21.abrupt("return");
          case 5:
            setError("");
            _context21.next = 8;
            return supabase.from("writing_challenges")["delete"]().eq("id", challenge_1.id);
          case 8:
            _yield$supabase$from$21 = _context21.sent;
            deleteError = _yield$supabase$from$21.error;
            if (!deleteError) {
              _context21.next = 13;
              break;
            }
            setError(getErrorMessage(deleteError));
            return _context21.abrupt("return");
          case 13:
            _context21.next = 15;
            return loadChallenges();
          case 15:
          case "end":
            return _context21.stop();
        }
      }, _callee21);
    }));
    return _deleteChallenge.apply(this, arguments);
  }
  function saveEntry(_x13) {
    return _saveEntry.apply(this, arguments);
  }
  function _saveEntry() {
    _saveEntry = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee22(challengeId) {
      var existing, content, payload_0, result_0;
      return _regeneratorRuntime().wrap(function _callee22$(_context22) {
        while (1) switch (_context22.prev = _context22.next) {
          case 0:
            if (validUser) {
              _context22.next = 3;
              break;
            }
            setError("سجّلي الدخول للمشاركة.");
            return _context22.abrupt("return");
          case 3:
            existing = entries[challengeId];
            content = existing === null || existing === void 0 ? void 0 : existing.editingContent;
            if (content !== null && content !== void 0 && content.trim()) {
              _context22.next = 8;
              break;
            }
            setError("اكتبي مشاركتك أولًا.");
            return _context22.abrupt("return");
          case 8:
            setSavingId(challengeId);
            setError("");
            _context22.prev = 10;
            payload_0 = {
              challenge_id: challengeId,
              user_id: user.id,
              content: content.trim(),
              visibility: (existing === null || existing === void 0 ? void 0 : existing.visibility) || "public",
              updated_at: new Date().toISOString()
            };
            if (!(existing !== null && existing !== void 0 && existing.id)) {
              _context22.next = 18;
              break;
            }
            _context22.next = 15;
            return supabase.from("challenge_entries").update(payload_0).eq("id", existing.id).eq("user_id", user.id);
          case 15:
            _context22.t0 = _context22.sent;
            _context22.next = 21;
            break;
          case 18:
            _context22.next = 20;
            return supabase.from("challenge_entries").insert(_objectSpread(_objectSpread({}, payload_0), {}, {
              created_at: new Date().toISOString()
            }));
          case 20:
            _context22.t0 = _context22.sent;
          case 21:
            result_0 = _context22.t0;
            if (!result_0.error) {
              _context22.next = 24;
              break;
            }
            throw result_0.error;
          case 24:
            _context22.next = 26;
            return loadChallenges();
          case 26:
            _context22.next = 31;
            break;
          case 28:
            _context22.prev = 28;
            _context22.t1 = _context22["catch"](10);
            setError(getErrorMessage(_context22.t1));
          case 31:
            _context22.prev = 31;
            setSavingId(null);
            return _context22.finish(31);
          case 34:
          case "end":
            return _context22.stop();
        }
      }, _callee22, null, [[10, 28, 31, 34]]);
    }));
    return _saveEntry.apply(this, arguments);
  }
  return /*#__PURE__*/_jsxs("section", {
    children: [/*#__PURE__*/_jsx("h2", {
      className: "midad-section-heading",
      children: "\u062A\u062D\u062F\u064A\u0627\u062A \u0627\u0644\u0643\u062A\u0627\u0628\u0629"
    }), /*#__PURE__*/_jsx("p", {
      className: "midad-muted",
      children: "\u0645\u0633\u0627\u062D\u0629 \u0644\u0644\u062A\u062C\u0631\u0628\u0629\u060C \u0648\u0627\u0643\u062A\u0634\u0627\u0641 \u0637\u0631\u0642 \u062C\u062F\u064A\u062F\u0629 \u0644\u0644\u062A\u0639\u0628\u064A\u0631."
    }), /*#__PURE__*/_jsx(ErrorMessage, {
      message: error
    }), checkingOwner ? /*#__PURE__*/_jsx(LoadingMessage, {
      text: "\u062C\u0627\u0631\u064D \u0627\u0644\u062A\u062D\u0642\u0642 \u0645\u0646 \u0627\u0644\u0635\u0644\u0627\u062D\u064A\u0627\u062A..."
    }) : /*#__PURE__*/_jsxs(_Fragment, {
      children: [isOwner && /*#__PURE__*/_jsxs("div", {
        className: "midad-card",
        children: [/*#__PURE__*/_jsxs("div", {
          className: "midad-setting-row",
          children: [/*#__PURE__*/_jsxs("div", {
            children: [/*#__PURE__*/_jsx("strong", {
              children: "\u0625\u062F\u0627\u0631\u0629 \u0627\u0644\u062A\u062D\u062F\u064A\u0627\u062A"
            }), /*#__PURE__*/_jsx("p", {
              className: "midad-muted",
              children: "\u0623\u0636\u064A\u0641\u064A \u062A\u062D\u062F\u064A\u0627\u062A \u0627\u0644\u0643\u062A\u0627\u0628\u0629 \u0648\u0623\u062F\u064A\u0631\u064A \u0638\u0647\u0648\u0631\u0647\u0627 \u0644\u0644\u0623\u0639\u0636\u0627\u0621."
            })]
          }), /*#__PURE__*/_jsx("button", {
            type: "button",
            className: "midad-primary",
            onClick: function onClick() {
              if (showForm) {
                resetChallengeForm();
              } else {
                setShowForm(true);
                setEditingChallengeId(null);
                setChallengeTitle("");
                setChallengePrompt("");
                setChallengeType("");
                setStartsAt("");
                setEndsAt("");
              }
            },
            children: showForm ? "إغلاق النموذج" : "+ تحدٍّ جديد"
          })]
        }), showForm && /*#__PURE__*/_jsxs("form", {
          onSubmit: saveChallenge,
          children: [/*#__PURE__*/_jsx("h3", {
            children: editingChallengeId ? "تعديل التحدي" : "إضافة تحدٍّ جديد"
          }), /*#__PURE__*/_jsx("label", {
            className: "midad-muted",
            children: "\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u062A\u062D\u062F\u064A"
          }), /*#__PURE__*/_jsx("input", {
            className: "midad-input",
            type: "text",
            value: challengeTitle,
            onChange: function onChange(e) {
              return setChallengeTitle(e.target.value);
            },
            placeholder: "\u0645\u062B\u0627\u0644: \u0627\u0643\u062A\u0628 \u0639\u0646 \u0623\u0648\u0644 \u0644\u0642\u0627\u0621",
            required: true
          }), /*#__PURE__*/_jsx("label", {
            className: "midad-muted",
            children: "\u0646\u0635 \u0627\u0644\u062A\u062D\u062F\u064A"
          }), /*#__PURE__*/_jsx("textarea", {
            className: "midad-input midad-textarea",
            value: challengePrompt,
            onChange: function onChange(e_0) {
              return setChallengePrompt(e_0.target.value);
            },
            placeholder: "\u0627\u0643\u062A\u0628\u064A \u0648\u0635\u0641 \u0627\u0644\u062A\u062D\u062F\u064A \u0648\u062A\u0639\u0644\u064A\u0645\u0627\u062A\u0647...",
            required: true
          }), /*#__PURE__*/_jsx("label", {
            className: "midad-muted",
            children: "\u0646\u0648\u0639 \u0627\u0644\u062A\u062D\u062F\u064A"
          }), /*#__PURE__*/_jsx("input", {
            className: "midad-input",
            type: "text",
            value: challengeType,
            onChange: function onChange(e_1) {
              return setChallengeType(e_1.target.value);
            },
            placeholder: "\u0645\u062B\u0627\u0644: \u062E\u0627\u0637\u0631\u0629\u060C \u0634\u0639\u0631\u060C \u0646\u0635 \u0646\u062B\u0631\u064A..."
          }), /*#__PURE__*/_jsx("label", {
            className: "midad-muted",
            children: "\u062A\u0627\u0631\u064A\u062E \u0627\u0644\u0628\u062F\u0627\u064A\u0629 (\u0627\u062E\u062A\u064A\u0627\u0631\u064A)"
          }), /*#__PURE__*/_jsx("input", {
            className: "midad-input",
            type: "datetime-local",
            value: startsAt,
            onChange: function onChange(e_2) {
              return setStartsAt(e_2.target.value);
            }
          }), /*#__PURE__*/_jsx("label", {
            className: "midad-muted",
            children: "\u062A\u0627\u0631\u064A\u062E \u0627\u0644\u0646\u0647\u0627\u064A\u0629 (\u0627\u062E\u062A\u064A\u0627\u0631\u064A)"
          }), /*#__PURE__*/_jsx("input", {
            className: "midad-input",
            type: "datetime-local",
            value: endsAt,
            onChange: function onChange(e_3) {
              return setEndsAt(e_3.target.value);
            }
          }), /*#__PURE__*/_jsxs("div", {
            className: "midad-post-actions",
            children: [/*#__PURE__*/_jsx("button", {
              type: "submit",
              className: "midad-primary",
              disabled: savingChallenge,
              children: savingChallenge ? "جارٍ الحفظ..." : editingChallengeId ? "حفظ التعديلات" : "نشر التحدي"
            }), /*#__PURE__*/_jsx("button", {
              type: "button",
              className: "midad-secondary",
              onClick: resetChallengeForm,
              disabled: savingChallenge,
              children: "\u0625\u0644\u063A\u0627\u0621"
            })]
          })]
        })]
      }), loading ? /*#__PURE__*/_jsx(LoadingMessage, {}) : challenges.length === 0 ? /*#__PURE__*/_jsx(EmptyState, {
        title: "\u0644\u0627 \u062A\u0648\u062C\u062F \u062A\u062D\u062F\u064A\u0627\u062A \u062D\u0627\u0644\u064A\u064B\u0627",
        description: isOwner ? "أضيفي أول تحدٍّ ليظهر هنا." : "ستظهر التحديات هنا عندما تُضاف إلى مِداد."
      }) : challenges.map(function (challenge_2) {
        var _ref12, _entry_0$editingConte;
        var entry_0 = entries[challenge_2.id] || {};
        return /*#__PURE__*/_jsxs("div", {
          className: "midad-card",
          children: [/*#__PURE__*/_jsxs("div", {
            className: "midad-setting-row",
            children: [/*#__PURE__*/_jsx("h3", {
              children: challenge_2.title
            }), isOwner && /*#__PURE__*/_jsx("span", {
              className: "midad-muted",
              children: challenge_2.is_active ? "نشط" : "متوقف"
            })]
          }), /*#__PURE__*/_jsx("p", {
            style: {
              lineHeight: 1.9,
              whiteSpace: "pre-wrap"
            },
            children: challenge_2.prompt
          }), challenge_2.challenge_type && /*#__PURE__*/_jsxs("div", {
            className: "midad-post-meta",
            children: ["\u0646\u0648\u0639 \u0627\u0644\u062A\u062D\u062F\u064A: ", challenge_2.challenge_type]
          }), challenge_2.starts_at && /*#__PURE__*/_jsxs("div", {
            className: "midad-post-meta",
            children: ["\u064A\u0628\u062F\u0623: ", formatDate(challenge_2.starts_at)]
          }), challenge_2.ends_at && /*#__PURE__*/_jsxs("div", {
            className: "midad-post-meta",
            children: ["\u064A\u0646\u062A\u0647\u064A: ", formatDate(challenge_2.ends_at)]
          }), isOwner && /*#__PURE__*/_jsxs("div", {
            className: "midad-post-actions",
            children: [/*#__PURE__*/_jsx("button", {
              type: "button",
              className: "midad-action-button",
              onClick: function onClick() {
                return editChallenge(challenge_2);
              },
              children: "\u062A\u0639\u062F\u064A\u0644"
            }), /*#__PURE__*/_jsx("button", {
              type: "button",
              className: "midad-action-button",
              onClick: function onClick() {
                return toggleChallenge(challenge_2);
              },
              children: challenge_2.is_active ? "إيقاف التحدي" : "إعادة تفعيل"
            }), /*#__PURE__*/_jsx("button", {
              type: "button",
              className: "midad-action-button",
              onClick: function onClick() {
                return deleteChallenge(challenge_2);
              },
              children: "\u062D\u0630\u0641"
            })]
          }), challenge_2.is_active && /*#__PURE__*/_jsxs(_Fragment, {
            children: [/*#__PURE__*/_jsx("textarea", {
              className: "midad-input midad-textarea",
              value: (_ref12 = (_entry_0$editingConte = entry_0.editingContent) !== null && _entry_0$editingConte !== void 0 ? _entry_0$editingConte : entry_0.content) !== null && _ref12 !== void 0 ? _ref12 : "",
              onChange: function onChange(e_4) {
                return setEntries(function (previous) {
                  return _objectSpread(_objectSpread({}, previous), {}, _defineProperty({}, challenge_2.id, _objectSpread(_objectSpread({}, previous[challenge_2.id]), {}, {
                    editingContent: e_4.target.value
                  })));
                });
              },
              placeholder: "\u0627\u0643\u062A\u0628\u064A \u0645\u0634\u0627\u0631\u0643\u062A\u0643...",
              disabled: !validUser
            }), /*#__PURE__*/_jsx("button", {
              type: "button",
              className: "midad-primary",
              onClick: function onClick() {
                return saveEntry(challenge_2.id);
              },
              disabled: !validUser || savingId === challenge_2.id,
              children: savingId === challenge_2.id ? "جارٍ الحفظ..." : "حفظ المشاركة"
            })]
          })]
        }, challenge_2.id);
      })]
    })]
  });
}

/* =========================
   تفضيلات المستخدم
========================= */

function PreferencesSection(_ref13) {
  var user = _ref13.user,
    onDarkModeChange = _ref13.onDarkModeChange;
  var _useState105 = useState({
      content_types: [],
      interests: [],
      notifications_enabled: true,
      dark_mode: false
    }),
    _useState106 = _slicedToArray(_useState105, 2),
    preferences = _useState106[0],
    setPreferences = _useState106[1];
  var _useState107 = useState(true),
    _useState108 = _slicedToArray(_useState107, 2),
    loading = _useState108[0],
    setLoading = _useState108[1];
  var _useState109 = useState(false),
    _useState110 = _slicedToArray(_useState109, 2),
    saving = _useState110[0],
    setSaving = _useState110[1];
  var _useState111 = useState(""),
    _useState112 = _slicedToArray(_useState111, 2),
    error = _useState112[0],
    setError = _useState112[1];
  var _useState113 = useState(""),
    _useState114 = _slicedToArray(_useState113, 2),
    success = _useState114[0],
    setSuccess = _useState114[1];
  var validUser = isValidUser(user);
  useEffect(function () {
    var active = true;
    function loadPreferences() {
      return _loadPreferences.apply(this, arguments);
    }
    function _loadPreferences() {
      _loadPreferences = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee23() {
        var _yield$supabase$from$22, data, loadError, _data$notifications_e, _data$dark_mode, _data$dark_mode2;
        return _regeneratorRuntime().wrap(function _callee23$(_context23) {
          while (1) switch (_context23.prev = _context23.next) {
            case 0:
              if (validUser) {
                _context23.next = 3;
                break;
              }
              setLoading(false);
              return _context23.abrupt("return");
            case 3:
              _context23.next = 5;
              return supabase.from("user_preferences").select("*").eq("user_id", user.id).maybeSingle();
            case 5:
              _yield$supabase$from$22 = _context23.sent;
              data = _yield$supabase$from$22.data;
              loadError = _yield$supabase$from$22.error;
              if (active) {
                _context23.next = 10;
                break;
              }
              return _context23.abrupt("return");
            case 10:
              if (loadError) {
                setError(getErrorMessage(loadError));
              } else if (data) {
                setPreferences({
                  content_types: data.content_types || [],
                  interests: data.interests || [],
                  notifications_enabled: (_data$notifications_e = data.notifications_enabled) !== null && _data$notifications_e !== void 0 ? _data$notifications_e : true,
                  dark_mode: (_data$dark_mode = data.dark_mode) !== null && _data$dark_mode !== void 0 ? _data$dark_mode : false
                });
                onDarkModeChange === null || onDarkModeChange === void 0 || onDarkModeChange((_data$dark_mode2 = data.dark_mode) !== null && _data$dark_mode2 !== void 0 ? _data$dark_mode2 : false);
              }
              setLoading(false);
            case 12:
            case "end":
              return _context23.stop();
          }
        }, _callee23);
      }));
      return _loadPreferences.apply(this, arguments);
    }
    loadPreferences();
    return function () {
      active = false;
    };
  }, [user === null || user === void 0 ? void 0 : user.id]);
  function updatePreference(key, value) {
    setPreferences(function (previous) {
      return _objectSpread(_objectSpread({}, previous), {}, _defineProperty({}, key, value));
    });
    if (key === "dark_mode") {
      onDarkModeChange === null || onDarkModeChange === void 0 || onDarkModeChange(value);
    }
  }
  function toggleArrayValue(key_0, value_0) {
    var current = preferences[key_0] || [];
    updatePreference(key_0, current.includes(value_0) ? current.filter(function (item) {
      return item !== value_0;
    }) : [].concat(_toConsumableArray(current), [value_0]));
  }
  function savePreferences() {
    return _savePreferences.apply(this, arguments);
  }
  function _savePreferences() {
    _savePreferences = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee24() {
      var _yield$supabase$from$23, saveError;
      return _regeneratorRuntime().wrap(function _callee24$(_context24) {
        while (1) switch (_context24.prev = _context24.next) {
          case 0:
            if (validUser) {
              _context24.next = 2;
              break;
            }
            return _context24.abrupt("return");
          case 2:
            setSaving(true);
            setError("");
            setSuccess("");
            _context24.prev = 5;
            _context24.next = 8;
            return supabase.from("user_preferences").upsert({
              user_id: user.id,
              content_types: preferences.content_types,
              interests: preferences.interests,
              notifications_enabled: preferences.notifications_enabled,
              dark_mode: preferences.dark_mode,
              updated_at: new Date().toISOString()
            }, {
              onConflict: "user_id"
            });
          case 8:
            _yield$supabase$from$23 = _context24.sent;
            saveError = _yield$supabase$from$23.error;
            if (!saveError) {
              _context24.next = 12;
              break;
            }
            throw saveError;
          case 12:
            setSuccess("حُفظت تفضيلاتك بنجاح.");
            _context24.next = 18;
            break;
          case 15:
            _context24.prev = 15;
            _context24.t0 = _context24["catch"](5);
            setError(getErrorMessage(_context24.t0));
          case 18:
            _context24.prev = 18;
            setSaving(false);
            return _context24.finish(18);
          case 21:
          case "end":
            return _context24.stop();
        }
      }, _callee24, null, [[5, 15, 18, 21]]);
    }));
    return _savePreferences.apply(this, arguments);
  }
  if (loading) return /*#__PURE__*/_jsx(LoadingMessage, {});
  return /*#__PURE__*/_jsxs("section", {
    children: [/*#__PURE__*/_jsx("h2", {
      className: "midad-section-heading",
      children: "\u062A\u0641\u0636\u064A\u0644\u0627\u062A\u064A"
    }), /*#__PURE__*/_jsxs("div", {
      className: "midad-card",
      children: [/*#__PURE__*/_jsx("h3", {
        children: "\u0623\u0646\u0648\u0627\u0639 \u0627\u0644\u0643\u062A\u0627\u0628\u0629 \u0627\u0644\u062A\u064A \u062A\u0641\u0636\u0644\u064A\u0646\u0647\u0627"
      }), POST_TYPES.map(function (type) {
        return /*#__PURE__*/_jsxs("label", {
          className: "midad-setting-row",
          children: [/*#__PURE__*/_jsx("span", {
            children: type
          }), /*#__PURE__*/_jsx("input", {
            type: "checkbox",
            checked: preferences.content_types.includes(type),
            onChange: function onChange() {
              return toggleArrayValue("content_types", type);
            }
          })]
        }, type);
      }), /*#__PURE__*/_jsx("hr", {
        className: "midad-divider"
      }), /*#__PURE__*/_jsxs("label", {
        className: "midad-setting-row",
        children: [/*#__PURE__*/_jsx("span", {
          children: "\u0627\u0644\u0648\u0636\u0639 \u0627\u0644\u062F\u0627\u0643\u0646"
        }), /*#__PURE__*/_jsx("input", {
          type: "checkbox",
          checked: preferences.dark_mode,
          onChange: function onChange(e) {
            return updatePreference("dark_mode", e.target.checked);
          }
        })]
      }), /*#__PURE__*/_jsxs("label", {
        className: "midad-setting-row",
        children: [/*#__PURE__*/_jsx("span", {
          children: "\u0627\u0644\u0625\u0634\u0639\u0627\u0631\u0627\u062A"
        }), /*#__PURE__*/_jsx("input", {
          type: "checkbox",
          checked: preferences.notifications_enabled,
          onChange: function onChange(e_0) {
            return updatePreference("notifications_enabled", e_0.target.checked);
          }
        })]
      }), /*#__PURE__*/_jsx(ErrorMessage, {
        message: error
      }), success && /*#__PURE__*/_jsx("p", {
        style: {
          color: "green",
          fontSize: 13
        },
        children: success
      }), /*#__PURE__*/_jsx("button", {
        type: "button",
        className: "midad-primary midad-full-button",
        onClick: savePreferences,
        disabled: saving,
        children: saving ? "جارٍ الحفظ..." : "حفظ التفضيلات"
      })]
    })]
  });
}
/* =========================
   الملف الشخصي
========================= */

function ProfileSection(_ref14) {
  var profile = _ref14.profile,
    user = _ref14.user,
    onUpdated = _ref14.onUpdated;
  var _useState115 = useState((profile === null || profile === void 0 ? void 0 : profile.full_name) || ""),
    _useState116 = _slicedToArray(_useState115, 2),
    fullName = _useState116[0],
    setFullName = _useState116[1];
  var _useState117 = useState((profile === null || profile === void 0 ? void 0 : profile.username) || ""),
    _useState118 = _slicedToArray(_useState117, 2),
    username = _useState118[0],
    setUsername = _useState118[1];
  var _useState119 = useState((profile === null || profile === void 0 ? void 0 : profile.bio) || ""),
    _useState120 = _slicedToArray(_useState119, 2),
    bio = _useState120[0],
    setBio = _useState120[1];
  var _useState121 = useState(null),
    _useState122 = _slicedToArray(_useState121, 2),
    selectedImage = _useState122[0],
    setSelectedImage = _useState122[1];
  var _useState123 = useState(""),
    _useState124 = _slicedToArray(_useState123, 2),
    previewUrl = _useState124[0],
    setPreviewUrl = _useState124[1];
  var _useState125 = useState(false),
    _useState126 = _slicedToArray(_useState125, 2),
    saving = _useState126[0],
    setSaving = _useState126[1];
  var _useState127 = useState(""),
    _useState128 = _slicedToArray(_useState127, 2),
    error = _useState128[0],
    setError = _useState128[1];
  var _useState129 = useState(""),
    _useState130 = _slicedToArray(_useState129, 2),
    success = _useState130[0],
    setSuccess = _useState130[1];
  var fileInputRef = useRef(null);
  useEffect(function () {
    setFullName((profile === null || profile === void 0 ? void 0 : profile.full_name) || "");
    setUsername((profile === null || profile === void 0 ? void 0 : profile.username) || "");
    setBio((profile === null || profile === void 0 ? void 0 : profile.bio) || "");
    setSelectedImage(null);
    setPreviewUrl("");
  }, [profile === null || profile === void 0 ? void 0 : profile.id, profile === null || profile === void 0 ? void 0 : profile.full_name, profile === null || profile === void 0 ? void 0 : profile.username, profile === null || profile === void 0 ? void 0 : profile.bio, profile === null || profile === void 0 ? void 0 : profile.avatar_url]);
  useEffect(function () {
    return function () {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);
  function handleImageChange(event) {
    var _event$target$files;
    var file = (_event$target$files = event.target.files) === null || _event$target$files === void 0 ? void 0 : _event$target$files[0];
    if (!file) return;
    setError("");
    setSuccess("");
    var allowedTypes = ["image/jpeg", "image/png", "image/webp"];
    if (!allowedTypes.includes(file.type)) {
      setError("اختاري صورة بصيغة JPG أو PNG أو WEBP.");
      event.target.value = "";
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError("حجم الصورة يجب ألا يتجاوز 5 ميجابايت.");
      event.target.value = "";
      return;
    }
    var nextPreview = URL.createObjectURL(file);
    setSelectedImage(file);
    setPreviewUrl(nextPreview);
  }
  function saveProfile(_x14) {
    return _saveProfile.apply(this, arguments);
  }
  function _saveProfile() {
    _saveProfile = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee25(event_0) {
      var avatarUrl, extension, filePath, _yield$supabase$stora, uploadError, _supabase$storage$fro, publicUrlData, _yield$supabase$from$24, saveError;
      return _regeneratorRuntime().wrap(function _callee25$(_context25) {
        while (1) switch (_context25.prev = _context25.next) {
          case 0:
            event_0.preventDefault();
            if (isValidUser(user)) {
              _context25.next = 4;
              break;
            }
            setError("سجّلي الدخول أولًا.");
            return _context25.abrupt("return");
          case 4:
            setSaving(true);
            setError("");
            setSuccess("");
            _context25.prev = 7;
            avatarUrl = (profile === null || profile === void 0 ? void 0 : profile.avatar_url) || null;
            if (!selectedImage) {
              _context25.next = 22;
              break;
            }
            extension = selectedImage.type === "image/png" ? "png" : selectedImage.type === "image/webp" ? "webp" : "jpg";
            filePath = "".concat(user.id, "/").concat(Date.now(), ".").concat(extension);
            _context25.next = 14;
            return supabase.storage.from("avatars").upload(filePath, selectedImage, {
              contentType: selectedImage.type,
              upsert: false
            });
          case 14:
            _yield$supabase$stora = _context25.sent;
            uploadError = _yield$supabase$stora.error;
            if (!uploadError) {
              _context25.next = 18;
              break;
            }
            throw uploadError;
          case 18:
            _supabase$storage$fro = supabase.storage.from("avatars").getPublicUrl(filePath), publicUrlData = _supabase$storage$fro.data;
            avatarUrl = (publicUrlData === null || publicUrlData === void 0 ? void 0 : publicUrlData.publicUrl) || null;
            if (avatarUrl) {
              _context25.next = 22;
              break;
            }
            throw new Error("تعذّر الحصول على رابط الصورة.");
          case 22:
            _context25.next = 24;
            return supabase.from("profiles").upsert({
              id: user.id,
              full_name: fullName.trim(),
              username: username.trim(),
              bio: bio.trim(),
              avatar_url: avatarUrl
            }, {
              onConflict: "id"
            });
          case 24:
            _yield$supabase$from$24 = _context25.sent;
            saveError = _yield$supabase$from$24.error;
            if (!saveError) {
              _context25.next = 28;
              break;
            }
            throw saveError;
          case 28:
            setSelectedImage(null);
            setPreviewUrl("");
            if (fileInputRef.current) {
              fileInputRef.current.value = "";
            }
            setSuccess("تم حفظ الملف الشخصي.");
            _context25.next = 34;
            return onUpdated === null || onUpdated === void 0 ? void 0 : onUpdated();
          case 34:
            _context25.next = 39;
            break;
          case 36:
            _context25.prev = 36;
            _context25.t0 = _context25["catch"](7);
            setError(getErrorMessage(_context25.t0));
          case 39:
            _context25.prev = 39;
            setSaving(false);
            return _context25.finish(39);
          case 42:
          case "end":
            return _context25.stop();
        }
      }, _callee25, null, [[7, 36, 39, 42]]);
    }));
    return _saveProfile.apply(this, arguments);
  }
  var displayedProfile = _objectSpread(_objectSpread({}, profile), {}, {
    avatar_url: previewUrl || (profile === null || profile === void 0 ? void 0 : profile.avatar_url)
  });
  return /*#__PURE__*/_jsxs("section", {
    children: [/*#__PURE__*/_jsx("h2", {
      className: "midad-section-heading",
      children: "\u0645\u0644\u0641\u064A \u0627\u0644\u0634\u062E\u0635\u064A"
    }), /*#__PURE__*/_jsxs("div", {
      className: "midad-card",
      children: [/*#__PURE__*/_jsxs("div", {
        style: {
          textAlign: "center",
          marginBottom: 20
        },
        children: [/*#__PURE__*/_jsx(UserAvatar, {
          profile: displayedProfile,
          size: 100
        }), /*#__PURE__*/_jsxs("div", {
          style: {
            marginTop: 14
          },
          children: [/*#__PURE__*/_jsx("input", {
            ref: fileInputRef,
            type: "file",
            accept: "image/jpeg,image/png,image/webp",
            onChange: handleImageChange,
            style: {
              display: "none"
            }
          }), /*#__PURE__*/_jsx("button", {
            type: "button",
            className: "midad-secondary",
            onClick: function onClick() {
              var _fileInputRef$current;
              return (_fileInputRef$current = fileInputRef.current) === null || _fileInputRef$current === void 0 ? void 0 : _fileInputRef$current.click();
            },
            disabled: saving,
            children: "\u0627\u062E\u062A\u064A\u0627\u0631 \u0635\u0648\u0631\u0629 \u0634\u062E\u0635\u064A\u0629"
          }), /*#__PURE__*/_jsx("p", {
            className: "midad-muted",
            style: {
              fontSize: 12
            },
            children: "JPG \u0623\u0648 PNG \u0623\u0648 WEBP\u060C \u0628\u062D\u062F \u0623\u0642\u0635\u0649 5 \u0645\u064A\u062C\u0627\u0628\u0627\u064A\u062A."
          }), selectedImage && /*#__PURE__*/_jsx("p", {
            className: "midad-muted",
            style: {
              fontSize: 12
            },
            children: "\u0627\u0644\u0635\u0648\u0631\u0629 \u0627\u0644\u062C\u062F\u064A\u062F\u0629 \u062C\u0627\u0647\u0632\u0629 \u0644\u0644\u0645\u0639\u0627\u064A\u0646\u0629 \u0648\u0627\u0644\u062D\u0641\u0638."
          })]
        })]
      }), /*#__PURE__*/_jsxs("form", {
        onSubmit: saveProfile,
        children: [fieldLabel("الاسم الكامل"), /*#__PURE__*/_jsx("input", {
          className: "midad-input",
          value: fullName,
          onChange: function onChange(e) {
            return setFullName(e.target.value);
          }
        }), fieldLabel("الاسم التعريفي"), /*#__PURE__*/_jsx("input", {
          className: "midad-input",
          value: username,
          onChange: function onChange(e_0) {
            return setUsername(e_0.target.value);
          }
        }), fieldLabel("نبذة عني"), /*#__PURE__*/_jsx("textarea", {
          className: "midad-input",
          rows: 4,
          value: bio,
          onChange: function onChange(e_1) {
            return setBio(e_1.target.value);
          },
          placeholder: "\u0639\u0631\u0651\u0641\u064A \u0627\u0644\u0622\u062E\u0631\u064A\u0646 \u0628\u0643\u0644\u0645\u0627\u062A\u0643..."
        }), /*#__PURE__*/_jsx(ErrorMessage, {
          message: error
        }), success && /*#__PURE__*/_jsx("p", {
          style: {
            color: "green",
            fontSize: 13
          },
          children: success
        }), /*#__PURE__*/_jsx("button", {
          type: "submit",
          className: "midad-primary midad-full-button",
          disabled: saving,
          children: saving ? "جارٍ الحفظ..." : "حفظ التغييرات"
        })]
      })]
    })]
  });
}

/* =========================
   الملف الشخصي للأعضاء
========================= */

function MemberProfile(_ref15) {
  var member = _ref15.member,
    user = _ref15.user,
    onBack = _ref15.onBack,
    onOpenComments = _ref15.onOpenComments;
  var _useState131 = useState(null),
    _useState132 = _slicedToArray(_useState131, 2),
    profile = _useState132[0],
    setProfile = _useState132[1];
  var _useState133 = useState([]),
    _useState134 = _slicedToArray(_useState133, 2),
    posts = _useState134[0],
    setPosts = _useState134[1];
  var _useState135 = useState(false),
    _useState136 = _slicedToArray(_useState135, 2),
    following = _useState136[0],
    setFollowing = _useState136[1];
  var _useState137 = useState(true),
    _useState138 = _slicedToArray(_useState137, 2),
    loading = _useState138[0],
    setLoading = _useState138[1];
  var _useState139 = useState(""),
    _useState140 = _slicedToArray(_useState139, 2),
    error = _useState140[0],
    setError = _useState140[1];
  var validMember = isValidUser(member);
  var validUser = isValidUser(user);
  var loadMember = useCallback(/*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee26() {
    var _yield$Promise$all5, _yield$Promise$all6, profileResult, postsResult, _yield$supabase$from$25, data, followError;
    return _regeneratorRuntime().wrap(function _callee26$(_context26) {
      while (1) switch (_context26.prev = _context26.next) {
        case 0:
          if (validMember) {
            _context26.next = 3;
            break;
          }
          setLoading(false);
          return _context26.abrupt("return");
        case 3:
          setLoading(true);
          setError("");
          _context26.prev = 5;
          _context26.next = 8;
          return Promise.all([supabase.from("profiles").select("*").eq("id", member.id).maybeSingle(), supabase.from("posts").select("*").eq("user_id", member.id).eq("visibility", "public").order("created_at", {
            ascending: false
          })]);
        case 8:
          _yield$Promise$all5 = _context26.sent;
          _yield$Promise$all6 = _slicedToArray(_yield$Promise$all5, 2);
          profileResult = _yield$Promise$all6[0];
          postsResult = _yield$Promise$all6[1];
          if (!profileResult.error) {
            _context26.next = 14;
            break;
          }
          throw profileResult.error;
        case 14:
          if (!postsResult.error) {
            _context26.next = 16;
            break;
          }
          throw postsResult.error;
        case 16:
          setProfile(normalizeProfile(profileResult.data));
          setPosts(postsResult.data || []);
          if (!(validUser && user.id !== member.id)) {
            _context26.next = 27;
            break;
          }
          _context26.next = 21;
          return supabase.from("follows").select("id").eq("follower_id", user.id).eq("following_id", member.id).maybeSingle();
        case 21:
          _yield$supabase$from$25 = _context26.sent;
          data = _yield$supabase$from$25.data;
          followError = _yield$supabase$from$25.error;
          if (!followError) {
            _context26.next = 26;
            break;
          }
          throw followError;
        case 26:
          setFollowing(Boolean(data));
        case 27:
          _context26.next = 32;
          break;
        case 29:
          _context26.prev = 29;
          _context26.t0 = _context26["catch"](5);
          setError(getErrorMessage(_context26.t0));
        case 32:
          _context26.prev = 32;
          setLoading(false);
          return _context26.finish(32);
        case 35:
        case "end":
          return _context26.stop();
      }
    }, _callee26, null, [[5, 29, 32, 35]]);
  })), [member === null || member === void 0 ? void 0 : member.id, user === null || user === void 0 ? void 0 : user.id]);
  useEffect(function () {
    loadMember();
  }, [loadMember]);
  function toggleFollow() {
    return _toggleFollow.apply(this, arguments);
  }
  function _toggleFollow() {
    _toggleFollow = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee27() {
      var _yield$supabase$from$26, deleteError, _yield$supabase$from$27, insertError;
      return _regeneratorRuntime().wrap(function _callee27$(_context27) {
        while (1) switch (_context27.prev = _context27.next) {
          case 0:
            if (!(!validUser || !validMember || user.id === member.id)) {
              _context27.next = 2;
              break;
            }
            return _context27.abrupt("return");
          case 2:
            _context27.prev = 2;
            if (!following) {
              _context27.next = 12;
              break;
            }
            _context27.next = 6;
            return supabase.from("follows")["delete"]().eq("follower_id", user.id).eq("following_id", member.id);
          case 6:
            _yield$supabase$from$26 = _context27.sent;
            deleteError = _yield$supabase$from$26.error;
            if (!deleteError) {
              _context27.next = 10;
              break;
            }
            throw deleteError;
          case 10:
            _context27.next = 18;
            break;
          case 12:
            _context27.next = 14;
            return supabase.from("follows").insert({
              follower_id: user.id,
              following_id: member.id
            });
          case 14:
            _yield$supabase$from$27 = _context27.sent;
            insertError = _yield$supabase$from$27.error;
            if (!insertError) {
              _context27.next = 18;
              break;
            }
            throw insertError;
          case 18:
            setFollowing(function (value) {
              return !value;
            });
            _context27.next = 24;
            break;
          case 21:
            _context27.prev = 21;
            _context27.t0 = _context27["catch"](2);
            setError(getErrorMessage(_context27.t0));
          case 24:
          case "end":
            return _context27.stop();
        }
      }, _callee27, null, [[2, 21]]);
    }));
    return _toggleFollow.apply(this, arguments);
  }
  if (!validMember) {
    return /*#__PURE__*/_jsx(EmptyState, {
      title: "\u062A\u0639\u0630\u0651\u0631 \u0641\u062A\u062D \u0627\u0644\u0645\u0644\u0641",
      description: "\u0627\u0644\u0639\u0636\u0648 \u063A\u064A\u0631 \u0645\u062A\u0627\u062D."
    });
  }
  return /*#__PURE__*/_jsxs("section", {
    children: [/*#__PURE__*/_jsx("button", {
      type: "button",
      className: "midad-secondary",
      onClick: onBack,
      children: "\u0627\u0644\u0639\u0648\u062F\u0629"
    }), loading ? /*#__PURE__*/_jsx(LoadingMessage, {}) : /*#__PURE__*/_jsxs(_Fragment, {
      children: [/*#__PURE__*/_jsx("div", {
        className: "midad-card",
        style: {
          marginTop: 15
        },
        children: /*#__PURE__*/_jsxs("div", {
          style: {
            textAlign: "center"
          },
          children: [/*#__PURE__*/_jsx(UserAvatar, {
            profile: profile,
            size: 82
          }), /*#__PURE__*/_jsx("h2", {
            children: getProfileName(profile)
          }), /*#__PURE__*/_jsxs("p", {
            className: "midad-muted",
            children: ["@", (profile === null || profile === void 0 ? void 0 : profile.username) || ""]
          }), /*#__PURE__*/_jsx("p", {
            children: (profile === null || profile === void 0 ? void 0 : profile.bio) || "لم يضف نبذة بعد."
          }), validUser && user.id !== member.id && /*#__PURE__*/_jsx("button", {
            type: "button",
            className: following ? "midad-secondary" : "midad-primary",
            onClick: toggleFollow,
            children: following ? "إلغاء المتابعة" : "متابعة"
          })]
        })
      }), /*#__PURE__*/_jsx(ErrorMessage, {
        message: error
      }), /*#__PURE__*/_jsx("h3", {
        className: "midad-section-heading",
        children: "\u0645\u0646\u0634\u0648\u0631\u0627\u062A \u0627\u0644\u0639\u0636\u0648"
      }), posts.length === 0 ? /*#__PURE__*/_jsx(EmptyState, {
        title: "\u0644\u0627 \u062A\u0648\u062C\u062F \u0645\u0646\u0634\u0648\u0631\u0627\u062A \u0639\u0627\u0645\u0629",
        description: "\u0644\u0645 \u064A\u0646\u0634\u0631 \u0647\u0630\u0627 \u0627\u0644\u0639\u0636\u0648 \u0634\u064A\u0626\u064B\u0627 \u0628\u0639\u062F."
      }) : posts.map(function (post) {
        return /*#__PURE__*/_jsx(PostItem, {
          post: post,
          user: user,
          onChange: loadMember,
          onOpenComments: onOpenComments
        }, post.id);
      })]
    })]
  });
}

/* =========================
   التطبيق الرئيسي
========================= */

function MidadApp() {
  var _useState141 = useState(null),
    _useState142 = _slicedToArray(_useState141, 2),
    user = _useState142[0],
    setUser = _useState142[1];
  var _useState143 = useState(true),
    _useState144 = _slicedToArray(_useState143, 2),
    sessionLoading = _useState144[0],
    setSessionLoading = _useState144[1];
  var _useState145 = useState(true),
    _useState146 = _slicedToArray(_useState145, 2),
    splash = _useState146[0],
    setSplash = _useState146[1];
  var _useState147 = useState("home"),
    _useState148 = _slicedToArray(_useState147, 2),
    page = _useState148[0],
    setPage = _useState148[1];
  var _useState149 = useState(""),
    _useState150 = _slicedToArray(_useState149, 2),
    subPage = _useState150[0],
    setSubPage = _useState150[1];
  var _useState151 = useState([]),
    _useState152 = _slicedToArray(_useState151, 2),
    posts = _useState152[0],
    setPosts = _useState152[1];
  var _useState153 = useState(null),
    _useState154 = _slicedToArray(_useState153, 2),
    profile = _useState154[0],
    setProfile = _useState154[1];
  var _useState155 = useState([]),
    _useState156 = _slicedToArray(_useState155, 2),
    members = _useState156[0],
    setMembers = _useState156[1];
  var _useState157 = useState(null),
    _useState158 = _slicedToArray(_useState157, 2),
    selectedMember = _useState158[0],
    setSelectedMember = _useState158[1];
  var _useState159 = useState(null),
    _useState160 = _slicedToArray(_useState159, 2),
    selectedPost = _useState160[0],
    setSelectedPost = _useState160[1];
  var _useState161 = useState(null),
    _useState162 = _slicedToArray(_useState161, 2),
    editingPost = _useState162[0],
    setEditingPost = _useState162[1];
  var _useState163 = useState(false),
    _useState164 = _slicedToArray(_useState163, 2),
    darkMode = _useState164[0],
    setDarkMode = _useState164[1];
  var _useState165 = useState(""),
    _useState166 = _slicedToArray(_useState165, 2),
    searchText = _useState166[0],
    setSearchText = _useState166[1];
  var _useState167 = useState(true),
    _useState168 = _slicedToArray(_useState167, 2),
    showMyReposts = _useState168[0],
    setShowMyReposts = _useState168[1];
  var _useState169 = useState(false),
    _useState170 = _slicedToArray(_useState169, 2),
    loading = _useState170[0],
    setLoading = _useState170[1];
  var _useState171 = useState(""),
    _useState172 = _slicedToArray(_useState171, 2),
    appError = _useState172[0],
    setAppError = _useState172[1];
  var userId = isValidUser(user) ? user.id : null;

  /* تحميل الجلسة */

  useEffect(function () {
    var active = true;
    function initializeSession() {
      return _initializeSession.apply(this, arguments);
    }
    function _initializeSession() {
      _initializeSession = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee28() {
        var currentUser;
        return _regeneratorRuntime().wrap(function _callee28$(_context28) {
          while (1) switch (_context28.prev = _context28.next) {
            case 0:
              _context28.prev = 0;
              _context28.next = 3;
              return getCurrentUser();
            case 3:
              currentUser = _context28.sent;
              if (active) {
                setUser(currentUser);
              }
              _context28.next = 10;
              break;
            case 7:
              _context28.prev = 7;
              _context28.t0 = _context28["catch"](0);
              if (active) {
                setAppError(getErrorMessage(_context28.t0));
                setUser(null);
              }
            case 10:
              _context28.prev = 10;
              if (active) setSessionLoading(false);
              return _context28.finish(10);
            case 13:
            case "end":
              return _context28.stop();
          }
        }, _callee28, null, [[0, 7, 10, 13]]);
      }));
      return _initializeSession.apply(this, arguments);
    }
    initializeSession();
    var _supabase$auth$onAuth = supabase.auth.onAuthStateChange(function (_event, session) {
        if (!active) return;
        var nextUser = (session === null || session === void 0 ? void 0 : session.user) || null;
        setUser(isValidUser(nextUser) ? nextUser : null);
        setSessionLoading(false);
        setProfile(null);
        setPosts([]);
      }),
      subscription = _supabase$auth$onAuth.data.subscription;
    return function () {
      active = false;
      subscription === null || subscription === void 0 || subscription.unsubscribe();
    };
  }, []);

  /* شاشة البداية */

  useEffect(function () {
    var timer = setTimeout(function () {
      setSplash(false);
    }, 1300);
    return function () {
      return clearTimeout(timer);
    };
  }, []);

  /* تحميل الملف الشخصي */

  var loadProfile = useCallback(/*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee29() {
    var _yield$supabase$from$28, data, error;
    return _regeneratorRuntime().wrap(function _callee29$(_context29) {
      while (1) switch (_context29.prev = _context29.next) {
        case 0:
          if (userId) {
            _context29.next = 3;
            break;
          }
          setProfile(null);
          return _context29.abrupt("return");
        case 3:
          _context29.next = 5;
          return supabase.from("profiles").select("*").eq("id", userId).maybeSingle();
        case 5:
          _yield$supabase$from$28 = _context29.sent;
          data = _yield$supabase$from$28.data;
          error = _yield$supabase$from$28.error;
          if (!error) {
            _context29.next = 11;
            break;
          }
          setAppError(getErrorMessage(error));
          return _context29.abrupt("return");
        case 11:
          setProfile(normalizeProfile(data));
        case 12:
        case "end":
          return _context29.stop();
      }
    }, _callee29);
  })), [userId]);
  useEffect(function () {
    loadProfile();
  }, [loadProfile]);

  /* تحميل المنشورات */

  var loadPosts = useCallback(/*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee30() {
    var _yield$supabase$from$29, allPosts, postsError, _yield$supabase$from$30, follows, followsError, followedIds, visiblePosts;
    return _regeneratorRuntime().wrap(function _callee30$(_context30) {
      while (1) switch (_context30.prev = _context30.next) {
        case 0:
          if (userId) {
            _context30.next = 3;
            break;
          }
          setPosts([]);
          return _context30.abrupt("return");
        case 3:
          setLoading(true);
          setAppError("");
          _context30.prev = 5;
          _context30.next = 8;
          return supabase.from("posts").select("*").order("created_at", {
            ascending: false
          });
        case 8:
          _yield$supabase$from$29 = _context30.sent;
          allPosts = _yield$supabase$from$29.data;
          postsError = _yield$supabase$from$29.error;
          if (!postsError) {
            _context30.next = 13;
            break;
          }
          throw postsError;
        case 13:
          _context30.next = 15;
          return supabase.from("follows").select("following_id").eq("follower_id", userId);
        case 15:
          _yield$supabase$from$30 = _context30.sent;
          follows = _yield$supabase$from$30.data;
          followsError = _yield$supabase$from$30.error;
          if (!followsError) {
            _context30.next = 20;
            break;
          }
          throw followsError;
        case 20:
          followedIds = new Set((follows || []).map(function (item) {
            return item.following_id;
          }));
          visiblePosts = (allPosts || []).filter(function (post) {
            if (!isValidPost(post)) return false;
            if (post.visibility === "public") return true;
            if (post.visibility === "private") {
              return post.user_id === userId;
            }
            if (post.visibility === "followers") {
              return post.user_id === userId || followedIds.has(post.user_id);
            }
            return false;
          });
          setPosts(visiblePosts);
          _context30.next = 28;
          break;
        case 25:
          _context30.prev = 25;
          _context30.t0 = _context30["catch"](5);
          setAppError(getErrorMessage(_context30.t0));
        case 28:
          _context30.prev = 28;
          setLoading(false);
          return _context30.finish(28);
        case 31:
        case "end":
          return _context30.stop();
      }
    }, _callee30, null, [[5, 25, 28, 31]]);
  })), [userId]);
  useEffect(function () {
    loadPosts();
  }, [loadPosts]);

  /* تحميل المجتمع */

  var loadMembers = useCallback(/*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee31() {
    var _yield$supabase$from$31, data_0, error_0;
    return _regeneratorRuntime().wrap(function _callee31$(_context31) {
      while (1) switch (_context31.prev = _context31.next) {
        case 0:
          if (userId) {
            _context31.next = 3;
            break;
          }
          setMembers([]);
          return _context31.abrupt("return");
        case 3:
          _context31.next = 5;
          return supabase.from("profiles").select("*").neq("id", userId).order("created_at", {
            ascending: false
          });
        case 5:
          _yield$supabase$from$31 = _context31.sent;
          data_0 = _yield$supabase$from$31.data;
          error_0 = _yield$supabase$from$31.error;
          if (!error_0) {
            _context31.next = 11;
            break;
          }
          setAppError(getErrorMessage(error_0));
          return _context31.abrupt("return");
        case 11:
          setMembers(data_0 || []);
        case 12:
        case "end":
          return _context31.stop();
      }
    }, _callee31);
  })), [userId]);
  useEffect(function () {
    if (page === "community" && userId) {
      loadMembers();
    }
  }, [page, userId, loadMembers]);

  /* تحميل الوضع الداكن */

  useEffect(function () {
    if (!userId) return;
    var active_0 = true;
    function loadTheme() {
      return _loadTheme.apply(this, arguments);
    }
    function _loadTheme() {
      _loadTheme = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee32() {
        var _yield$supabase$from$32, data_1;
        return _regeneratorRuntime().wrap(function _callee32$(_context32) {
          while (1) switch (_context32.prev = _context32.next) {
            case 0:
              _context32.next = 2;
              return supabase.from("user_preferences").select("dark_mode").eq("user_id", userId).maybeSingle();
            case 2:
              _yield$supabase$from$32 = _context32.sent;
              data_1 = _yield$supabase$from$32.data;
              if (active_0) {
                setDarkMode(Boolean(data_1 === null || data_1 === void 0 ? void 0 : data_1.dark_mode));
              }
            case 5:
            case "end":
              return _context32.stop();
          }
        }, _callee32);
      }));
      return _loadTheme.apply(this, arguments);
    }
    loadTheme();
    return function () {
      active_0 = false;
    };
  }, [userId]);

  /* تحديث البيانات */
  function refreshApp() {
    return _refreshApp.apply(this, arguments);
  }
  /* تسجيل الخروج */
  function _refreshApp() {
    _refreshApp = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee33() {
      return _regeneratorRuntime().wrap(function _callee33$(_context33) {
        while (1) switch (_context33.prev = _context33.next) {
          case 0:
            _context33.next = 2;
            return Promise.all([loadPosts(), loadProfile()]);
          case 2:
          case "end":
            return _context33.stop();
        }
      }, _callee33);
    }));
    return _refreshApp.apply(this, arguments);
  }
  function signOut() {
    return _signOut.apply(this, arguments);
  }
  /* إضافة منشور إلى أثر */
  function _signOut() {
    _signOut = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee34() {
      var _yield$supabase$auth$3, error_1;
      return _regeneratorRuntime().wrap(function _callee34$(_context34) {
        while (1) switch (_context34.prev = _context34.next) {
          case 0:
            _context34.next = 2;
            return supabase.auth.signOut();
          case 2:
            _yield$supabase$auth$3 = _context34.sent;
            error_1 = _yield$supabase$auth$3.error;
            if (!error_1) {
              _context34.next = 7;
              break;
            }
            setAppError(getErrorMessage(error_1));
            return _context34.abrupt("return");
          case 7:
            setUser(null);
            setProfile(null);
            setPosts([]);
            setPage("home");
            setSubPage("");
          case 12:
          case "end":
            return _context34.stop();
        }
      }, _callee34);
    }));
    return _signOut.apply(this, arguments);
  }
  function addToAthar(_x15) {
    return _addToAthar.apply(this, arguments);
  }
  /* البحث */
  function _addToAthar() {
    _addToAthar = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee35(postId) {
      var _yield$supabase$from$33, existing, _yield$supabase$from$34, error_2;
      return _regeneratorRuntime().wrap(function _callee35$(_context35) {
        while (1) switch (_context35.prev = _context35.next) {
          case 0:
            if (!(!userId || !postId)) {
              _context35.next = 2;
              break;
            }
            return _context35.abrupt("return");
          case 2:
            _context35.prev = 2;
            _context35.next = 5;
            return supabase.from("athar").select("id").eq("user_id", userId).eq("post_id", postId).maybeSingle();
          case 5:
            _yield$supabase$from$33 = _context35.sent;
            existing = _yield$supabase$from$33.data;
            if (!existing) {
              _context35.next = 9;
              break;
            }
            return _context35.abrupt("return");
          case 9:
            _context35.next = 11;
            return supabase.from("athar").insert({
              user_id: userId,
              post_id: postId
            });
          case 11:
            _yield$supabase$from$34 = _context35.sent;
            error_2 = _yield$supabase$from$34.error;
            if (!error_2) {
              _context35.next = 15;
              break;
            }
            throw error_2;
          case 15:
            _context35.next = 20;
            break;
          case 17:
            _context35.prev = 17;
            _context35.t0 = _context35["catch"](2);
            setAppError(getErrorMessage(_context35.t0));
          case 20:
          case "end":
            return _context35.stop();
        }
      }, _callee35, null, [[2, 17]]);
    }));
    return _addToAthar.apply(this, arguments);
  }
  var searchedPosts = useMemo(function () {
    var query = searchText.trim().toLowerCase();
    if (!query) return posts;
    return posts.filter(function (post_0) {
      return (post_0.content || "").toLowerCase().includes(query);
    });
  }, [posts, searchText]);

  /* حالات التحميل */

  if (splash || sessionLoading) {
    return /*#__PURE__*/_jsx(SplashScreen, {});
  }
  if (!userId) {
    return /*#__PURE__*/_jsxs("div", {
      className: "midad-app",
      children: [/*#__PURE__*/_jsx(AuthScreen, {
        onAuth: setUser
      }), /*#__PURE__*/_jsx(ErrorMessage, {
        message: appError
      })]
    });
  }

  /* الصفحات الداخلية */

  if (selectedMember) {
    return /*#__PURE__*/_jsxs("div", {
      className: "midad-app" + (darkMode ? " dark" : ""),
      children: [/*#__PURE__*/_jsx(MidadStyles, {}), /*#__PURE__*/_jsx(MidadHeader, {
        title: "\u0645\u0644\u0641 \u0627\u0644\u0639\u0636\u0648"
      }), /*#__PURE__*/_jsx("main", {
        className: "midad-main-content",
        children: /*#__PURE__*/_jsx(MemberProfile, {
          member: selectedMember,
          user: user,
          onBack: function onBack() {
            return setSelectedMember(null);
          },
          onOpenComments: setSelectedPost
        })
      }), selectedPost && /*#__PURE__*/_jsx(CommentsModal, {
        post: selectedPost,
        user: user,
        onClose: function onClose() {
          return setSelectedPost(null);
        }
      })]
    });
  }
  var pageContent;
  if (subPage === "athar") {
    pageContent = /*#__PURE__*/_jsx(AtharSection, {
      user: user
    });
  } else if (subPage === "drafts") {
    pageContent = /*#__PURE__*/_jsx(DraftsSection, {
      user: user,
      onPublished: refreshApp
    });
  } else if (subPage === "challenges") {
    pageContent = /*#__PURE__*/_jsx(ChallengesSection, {
      user: user
    });
  } else if (subPage === "preferences") {
    pageContent = /*#__PURE__*/_jsx(PreferencesSection, {
      user: user,
      onDarkModeChange: setDarkMode
    });
  } else if (subPage === "profile") {
    pageContent = /*#__PURE__*/_jsx(ProfileSection, {
      profile: profile,
      user: user,
      onUpdated: loadProfile
    });
  } else if (editingPost) {
    pageContent = /*#__PURE__*/_jsx(PostComposer, {
      user: user,
      initialPost: editingPost,
      onCancel: function onCancel() {
        return setEditingPost(null);
      },
      onPublished: function onPublished() {
        setEditingPost(null);
        refreshApp();
      }
    });
  } else if (page === "home") {
    pageContent = /*#__PURE__*/_jsxs(_Fragment, {
      children: [/*#__PURE__*/_jsx("h2", {
        className: "midad-section-heading",
        children: "\u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629"
      }), /*#__PURE__*/_jsx(PostComposer, {
        user: user,
        onPublished: refreshApp
      }), /*#__PURE__*/_jsx("div", {
        className: "midad-section",
        children: loading ? /*#__PURE__*/_jsx(LoadingMessage, {}) : searchedPosts.length === 0 ? /*#__PURE__*/_jsx(EmptyState, {
          title: "\u0644\u0645 \u062A\u064F\u0646\u0634\u0631 \u0643\u0644\u0645\u0627\u062A \u0628\u0639\u062F",
          description: "\u0643\u0648\u0646\u064A \u0645\u0646 \u0623\u0648\u0627\u0626\u0644 \u0645\u0646 \u064A\u0645\u0644\u0624\u0648\u0646 \u0645\u0650\u062F\u0627\u062F \u0628\u0627\u0644\u0643\u0644\u0645\u0627\u062A."
        }) : searchedPosts.map(function (post_1) {
          return /*#__PURE__*/_jsx(PostItem, {
            post: post_1,
            user: user,
            onChange: loadPosts,
            onEdit: setEditingPost,
            onOpenComments: setSelectedPost,
            onAddToAthar: addToAthar
          }, post_1.id);
        })
      })]
    });
  } else if (page === "space") {
    pageContent = /*#__PURE__*/_jsxs(_Fragment, {
      children: [/*#__PURE__*/_jsx("h2", {
        className: "midad-section-heading",
        children: "\u0645\u0633\u0627\u062D\u062A\u064A"
      }), /*#__PURE__*/_jsxs("div", {
        className: "midad-card",
        children: [/*#__PURE__*/_jsx(UserAvatar, {
          profile: profile,
          size: 65
        }), /*#__PURE__*/_jsx("h3", {
          children: getProfileName(profile)
        }), /*#__PURE__*/_jsx("p", {
          className: "midad-muted",
          children: (profile === null || profile === void 0 ? void 0 : profile.bio) || "مساحتك الخاصة للكلمات."
        })]
      }), [["profile", "ملفي الشخصي"], ["athar", "أثر"], ["drafts", "المسودات"], ["challenges", "تحديات الكتابة"]].map(function (_ref20) {
        var _ref21 = _slicedToArray(_ref20, 2),
          id = _ref21[0],
          label = _ref21[1];
        return /*#__PURE__*/_jsx("button", {
          type: "button",
          className: "midad-secondary midad-full-button",
          onClick: function onClick() {
            return setSubPage(id);
          },
          children: label
        }, id);
      })]
    });
  } else if (page === "community") {
    pageContent = /*#__PURE__*/_jsxs(_Fragment, {
      children: [/*#__PURE__*/_jsx("h2", {
        className: "midad-section-heading",
        children: "\u0627\u0644\u0645\u062C\u062A\u0645\u0639"
      }), members.length === 0 ? /*#__PURE__*/_jsx(EmptyState, {
        title: "\u0645\u062C\u062A\u0645\u0639 \u0645\u0650\u062F\u0627\u062F \u0641\u064A \u0628\u062F\u0627\u064A\u062A\u0647",
        description: "\u0633\u064A\u0638\u0647\u0631 \u0627\u0644\u0623\u0639\u0636\u0627\u0621 \u0647\u0646\u0627 \u0639\u0646\u062F\u0645\u0627 \u064A\u0646\u0636\u0645\u0648\u0646 \u0625\u0644\u0649 \u0627\u0644\u0645\u0633\u0627\u062D\u0629."
      }) : members.map(function (member) {
        return /*#__PURE__*/_jsxs("button", {
          type: "button",
          className: "midad-card",
          style: {
            display: "flex",
            alignItems: "center",
            gap: 12,
            width: "100%",
            textAlign: "right",
            color: "inherit"
          },
          onClick: function onClick() {
            return setSelectedMember(member);
          },
          children: [/*#__PURE__*/_jsx(UserAvatar, {
            profile: member
          }), /*#__PURE__*/_jsxs("div", {
            children: [/*#__PURE__*/_jsx("strong", {
              children: getProfileName(member)
            }), /*#__PURE__*/_jsxs("div", {
              className: "midad-muted",
              children: ["@", member.username || ""]
            })]
          })]
        }, member.id);
      })]
    });
  } else if (page === "discover") {
    pageContent = /*#__PURE__*/_jsxs(_Fragment, {
      children: [/*#__PURE__*/_jsx("h2", {
        className: "midad-section-heading",
        children: "\u0627\u0643\u062A\u0634\u0641"
      }), /*#__PURE__*/_jsx("input", {
        className: "midad-input",
        value: searchText,
        onChange: function onChange(e) {
          return setSearchText(e.target.value);
        },
        placeholder: "\u0627\u0628\u062D\u062B\u064A \u0628\u064A\u0646 \u0627\u0644\u0643\u0644\u0645\u0627\u062A..."
      }), searchedPosts.length === 0 ? /*#__PURE__*/_jsx(EmptyState, {
        title: "\u0644\u0627 \u062A\u0648\u062C\u062F \u0646\u062A\u0627\u0626\u062C",
        description: "\u062C\u0631\u0651\u0628\u064A \u0643\u0644\u0645\u0629 \u0623\u062E\u0631\u0649."
      }) : searchedPosts.map(function (post_2) {
        return /*#__PURE__*/_jsx(PostItem, {
          post: post_2,
          user: user,
          onChange: loadPosts,
          onEdit: setEditingPost,
          onOpenComments: setSelectedPost,
          onAddToAthar: addToAthar
        }, post_2.id);
      })]
    });
  } else if (page === "account") {
    pageContent = /*#__PURE__*/_jsxs(_Fragment, {
      children: [/*#__PURE__*/_jsx("h2", {
        className: "midad-section-heading",
        children: "\u062D\u0633\u0627\u0628\u064A"
      }), /*#__PURE__*/_jsxs("div", {
        className: "midad-card",
        children: [/*#__PURE__*/_jsx(UserAvatar, {
          profile: profile,
          size: 68
        }), /*#__PURE__*/_jsx("h3", {
          children: getProfileName(profile)
        }), /*#__PURE__*/_jsx("p", {
          className: "midad-muted",
          children: user.email
        })]
      }), /*#__PURE__*/_jsx("button", {
        type: "button",
        className: "midad-secondary midad-full-button",
        onClick: function onClick() {
          return setSubPage("profile");
        },
        children: "\u062A\u0639\u062F\u064A\u0644 \u0627\u0644\u0645\u0644\u0641 \u0627\u0644\u0634\u062E\u0635\u064A"
      }), /*#__PURE__*/_jsx("button", {
        type: "button",
        className: "midad-secondary midad-full-button",
        onClick: function onClick() {
          return setSubPage("preferences");
        },
        children: "\u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0648\u0627\u0644\u062A\u0641\u0636\u064A\u0644\u0627\u062A"
      }), /*#__PURE__*/_jsx("button", {
        type: "button",
        className: "midad-secondary midad-full-button",
        onClick: signOut,
        style: {
          marginTop: 25
        },
        children: "\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062E\u0631\u0648\u062C"
      })]
    });
  }
  return /*#__PURE__*/_jsxs("div", {
    className: "midad-app" + (darkMode ? " dark" : ""),
    children: [/*#__PURE__*/_jsx(MidadStyles, {}), /*#__PURE__*/_jsx(MidadHeader, {}), /*#__PURE__*/_jsxs("main", {
      className: "midad-main-content",
      children: [subPage && /*#__PURE__*/_jsx("button", {
        type: "button",
        className: "midad-secondary",
        onClick: function onClick() {
          return setSubPage("");
        },
        style: {
          marginBottom: 16
        },
        children: "\u2190 \u0627\u0644\u0639\u0648\u062F\u0629"
      }), /*#__PURE__*/_jsx(ErrorMessage, {
        message: appError
      }), pageContent]
    }), !subPage && /*#__PURE__*/_jsx(Navigation, {
      page: page,
      onNavigate: function onNavigate(nextPage) {
        setPage(nextPage);
        setSubPage("");
        setEditingPost(null);
      }
    }), selectedPost && /*#__PURE__*/_jsx(CommentsModal, {
      post: selectedPost,
      user: user,
      onClose: function onClose() {
        return setSelectedPost(null);
      }
    })]
  });
}

/* =========================
   تشغيل التطبيق
========================= */

export default function App() {
  var $ = _c(1);
  var t0;
  if ($[0] === Symbol["for"]("react.memo_cache_sentinel")) {
    t0 = /*#__PURE__*/_jsx(MidadApp, {});
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  return t0;
}