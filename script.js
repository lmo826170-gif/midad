function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }
function _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _regeneratorRuntime() { "use strict"; /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */ _regeneratorRuntime = function _regeneratorRuntime() { return e; }; var t, e = {}, r = Object.prototype, n = r.hasOwnProperty, o = Object.defineProperty || function (t, e, r) { t[e] = r.value; }, i = "function" == typeof Symbol ? Symbol : {}, a = i.iterator || "@@iterator", c = i.asyncIterator || "@@asyncIterator", u = i.toStringTag || "@@toStringTag"; function define(t, e, r) { return Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }), t[e]; } try { define({}, ""); } catch (t) { define = function define(t, e, r) { return t[e] = r; }; } function wrap(t, e, r, n) { var i = e && e.prototype instanceof Generator ? e : Generator, a = Object.create(i.prototype), c = new Context(n || []); return o(a, "_invoke", { value: makeInvokeMethod(t, r, c) }), a; } function tryCatch(t, e, r) { try { return { type: "normal", arg: t.call(e, r) }; } catch (t) { return { type: "throw", arg: t }; } } e.wrap = wrap; var h = "suspendedStart", l = "suspendedYield", f = "executing", s = "completed", y = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} var p = {}; define(p, a, function () { return this; }); var d = Object.getPrototypeOf, v = d && d(d(values([]))); v && v !== r && n.call(v, a) && (p = v); var g = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(p); function defineIteratorMethods(t) { ["next", "throw", "return"].forEach(function (e) { define(t, e, function (t) { return this._invoke(e, t); }); }); } function AsyncIterator(t, e) { function invoke(r, o, i, a) { var c = tryCatch(t[r], t, o); if ("throw" !== c.type) { var u = c.arg, h = u.value; return h && "object" == _typeof(h) && n.call(h, "__await") ? e.resolve(h.__await).then(function (t) { invoke("next", t, i, a); }, function (t) { invoke("throw", t, i, a); }) : e.resolve(h).then(function (t) { u.value = t, i(u); }, function (t) { return invoke("throw", t, i, a); }); } a(c.arg); } var r; o(this, "_invoke", { value: function value(t, n) { function callInvokeWithMethodAndArg() { return new e(function (e, r) { invoke(t, n, e, r); }); } return r = r ? r.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg) : callInvokeWithMethodAndArg(); } }); } function makeInvokeMethod(e, r, n) { var o = h; return function (i, a) { if (o === f) throw Error("Generator is already running"); if (o === s) { if ("throw" === i) throw a; return { value: t, done: !0 }; } for (n.method = i, n.arg = a;;) { var c = n.delegate; if (c) { var u = maybeInvokeDelegate(c, n); if (u) { if (u === y) continue; return u; } } if ("next" === n.method) n.sent = n._sent = n.arg;else if ("throw" === n.method) { if (o === h) throw o = s, n.arg; n.dispatchException(n.arg); } else "return" === n.method && n.abrupt("return", n.arg); o = f; var p = tryCatch(e, r, n); if ("normal" === p.type) { if (o = n.done ? s : l, p.arg === y) continue; return { value: p.arg, done: n.done }; } "throw" === p.type && (o = s, n.method = "throw", n.arg = p.arg); } }; } function maybeInvokeDelegate(e, r) { var n = r.method, o = e.iterator[n]; if (o === t) return r.delegate = null, "throw" === n && e.iterator["return"] && (r.method = "return", r.arg = t, maybeInvokeDelegate(e, r), "throw" === r.method) || "return" !== n && (r.method = "throw", r.arg = new TypeError("The iterator does not provide a '" + n + "' method")), y; var i = tryCatch(o, e.iterator, r.arg); if ("throw" === i.type) return r.method = "throw", r.arg = i.arg, r.delegate = null, y; var a = i.arg; return a ? a.done ? (r[e.resultName] = a.value, r.next = e.nextLoc, "return" !== r.method && (r.method = "next", r.arg = t), r.delegate = null, y) : a : (r.method = "throw", r.arg = new TypeError("iterator result is not an object"), r.delegate = null, y); } function pushTryEntry(t) { var e = { tryLoc: t[0] }; 1 in t && (e.catchLoc = t[1]), 2 in t && (e.finallyLoc = t[2], e.afterLoc = t[3]), this.tryEntries.push(e); } function resetTryEntry(t) { var e = t.completion || {}; e.type = "normal", delete e.arg, t.completion = e; } function Context(t) { this.tryEntries = [{ tryLoc: "root" }], t.forEach(pushTryEntry, this), this.reset(!0); } function values(e) { if (e || "" === e) { var r = e[a]; if (r) return r.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) { var o = -1, i = function next() { for (; ++o < e.length;) if (n.call(e, o)) return next.value = e[o], next.done = !1, next; return next.value = t, next.done = !0, next; }; return i.next = i; } } throw new TypeError(_typeof(e) + " is not iterable"); } return GeneratorFunction.prototype = GeneratorFunctionPrototype, o(g, "constructor", { value: GeneratorFunctionPrototype, configurable: !0 }), o(GeneratorFunctionPrototype, "constructor", { value: GeneratorFunction, configurable: !0 }), GeneratorFunction.displayName = define(GeneratorFunctionPrototype, u, "GeneratorFunction"), e.isGeneratorFunction = function (t) { var e = "function" == typeof t && t.constructor; return !!e && (e === GeneratorFunction || "GeneratorFunction" === (e.displayName || e.name)); }, e.mark = function (t) { return Object.setPrototypeOf ? Object.setPrototypeOf(t, GeneratorFunctionPrototype) : (t.__proto__ = GeneratorFunctionPrototype, define(t, u, "GeneratorFunction")), t.prototype = Object.create(g), t; }, e.awrap = function (t) { return { __await: t }; }, defineIteratorMethods(AsyncIterator.prototype), define(AsyncIterator.prototype, c, function () { return this; }), e.AsyncIterator = AsyncIterator, e.async = function (t, r, n, o, i) { void 0 === i && (i = Promise); var a = new AsyncIterator(wrap(t, r, n, o), i); return e.isGeneratorFunction(r) ? a : a.next().then(function (t) { return t.done ? t.value : a.next(); }); }, defineIteratorMethods(g), define(g, u, "Generator"), define(g, a, function () { return this; }), define(g, "toString", function () { return "[object Generator]"; }), e.keys = function (t) { var e = Object(t), r = []; for (var n in e) r.push(n); return r.reverse(), function next() { for (; r.length;) { var t = r.pop(); if (t in e) return next.value = t, next.done = !1, next; } return next.done = !0, next; }; }, e.values = values, Context.prototype = { constructor: Context, reset: function reset(e) { if (this.prev = 0, this.next = 0, this.sent = this._sent = t, this.done = !1, this.delegate = null, this.method = "next", this.arg = t, this.tryEntries.forEach(resetTryEntry), !e) for (var r in this) "t" === r.charAt(0) && n.call(this, r) && !isNaN(+r.slice(1)) && (this[r] = t); }, stop: function stop() { this.done = !0; var t = this.tryEntries[0].completion; if ("throw" === t.type) throw t.arg; return this.rval; }, dispatchException: function dispatchException(e) { if (this.done) throw e; var r = this; function handle(n, o) { return a.type = "throw", a.arg = e, r.next = n, o && (r.method = "next", r.arg = t), !!o; } for (var o = this.tryEntries.length - 1; o >= 0; --o) { var i = this.tryEntries[o], a = i.completion; if ("root" === i.tryLoc) return handle("end"); if (i.tryLoc <= this.prev) { var c = n.call(i, "catchLoc"), u = n.call(i, "finallyLoc"); if (c && u) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } else if (c) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); } else { if (!u) throw Error("try statement without catch or finally"); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } } } }, abrupt: function abrupt(t, e) { for (var r = this.tryEntries.length - 1; r >= 0; --r) { var o = this.tryEntries[r]; if (o.tryLoc <= this.prev && n.call(o, "finallyLoc") && this.prev < o.finallyLoc) { var i = o; break; } } i && ("break" === t || "continue" === t) && i.tryLoc <= e && e <= i.finallyLoc && (i = null); var a = i ? i.completion : {}; return a.type = t, a.arg = e, i ? (this.method = "next", this.next = i.finallyLoc, y) : this.complete(a); }, complete: function complete(t, e) { if ("throw" === t.type) throw t.arg; return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && e && (this.next = e), y; }, finish: function finish(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.finallyLoc === t) return this.complete(r.completion, r.afterLoc), resetTryEntry(r), y; } }, "catch": function _catch(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.tryLoc === t) { var n = r.completion; if ("throw" === n.type) { var o = n.arg; resetTryEntry(r); } return o; } } throw Error("illegal catch attempt"); }, delegateYield: function delegateYield(e, r, n) { return this.delegate = { iterator: values(e), resultName: r, nextLoc: n }, "next" === this.method && (this.arg = t), y; } }, e; }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
import { c as _c } from "react/compiler-runtime";
import React, { useState, useEffect, useCallback, useMemo } from "react";
import { createClient } from "@supabase/supabase-js";

/* =====================================
   مِداد — إعدادات التطبيق
===================================== */
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
var SUPABASE_URL = "https://slcgenbcbxykdwoetrze.supabase.co";
var SUPABASE_KEY = "sb_publishable_S2cxuWvmUtlxBoO2QA6N6g_rYcQ19JS";
var supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

/* =====================================
   الهوية البصرية
===================================== */

var COLORS = {
  ivory: "#F8F0E9",
  cream: "#F4E6DC",
  burgundy: "#76283D",
  burgundyDark: "#602033",
  purple: "#30203F",
  text: "#35272B",
  muted: "#8D7778",
  border: "#EADBD2",
  white: "#FFFCF9"
};
var NAV_ITEMS = [{
  id: "home",
  label: "الرئيسية",
  icon: "⌂"
}, {
  id: "myspace",
  label: "مساحتي",
  icon: "▤"
}, {
  id: "community",
  label: "المجتمع",
  icon: "◎"
}, {
  id: "athar",
  label: "أثر",
  icon: "✧"
}, {
  id: "account",
  label: "حسابي",
  icon: "♙"
}];
var WRITING_TYPES = [{
  value: "poetry",
  label: "شعر"
}, {
  value: "prose",
  label: "نثر"
}, {
  value: "reflection",
  label: "تأملات"
}, {
  value: "article",
  label: "مقالات"
}, {
  value: "novel",
  label: "روايات"
}];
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
var DEFAULT_PREFERENCES = {
  content_types: [],
  interests: [],
  language_style: "all",
  notifications_enabled: true,
  dark_mode: false,
  show_reposts: true
};

/* =====================================
   دوال مساعدة
===================================== */

function cleanText(value) {
  return String(value !== null && value !== void 0 ? value : "").trim();
}
function getProfileName(profile) {
  var name = cleanText(profile === null || profile === void 0 ? void 0 : profile.full_name);
  var username = cleanText(profile === null || profile === void 0 ? void 0 : profile.username);
  if (name && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(name)) {
    return name;
  }
  if (username) {
    return username.startsWith("@") ? username : "@".concat(username);
  }
  return "عضو مِداد";
}
function getInitial(profile) {
  return getProfileName(profile).charAt(0) || "م";
}
function getErrorMessage(error) {
  return (error === null || error === void 0 ? void 0 : error.message) || "حدث خطأ غير متوقع.";
}
function formatDate(value) {
  if (!value) return "";
  return new Date(value).toLocaleDateString("ar-SA", {
    year: "numeric",
    month: "long",
    day: "numeric"
  });
}
function formatTime(value) {
  if (!value) return "";
  return new Date(value).toLocaleTimeString("ar-SA", {
    hour: "2-digit",
    minute: "2-digit"
  });
}
function getWritingTypeLabel(value) {
  var _WRITING_TYPES$find;
  return ((_WRITING_TYPES$find = WRITING_TYPES.find(function (item) {
    return item.value === value;
  })) === null || _WRITING_TYPES$find === void 0 ? void 0 : _WRITING_TYPES$find.label) || "كتابة";
}
function getVisibilityLabel(value) {
  var _VISIBILITY_OPTIONS$f;
  return ((_VISIBILITY_OPTIONS$f = VISIBILITY_OPTIONS.find(function (item) {
    return item.value === value;
  })) === null || _VISIBILITY_OPTIONS$f === void 0 ? void 0 : _VISIBILITY_OPTIONS$f.label) || "عام";
}

/* =====================================
   مكونات واجهة مشتركة
===================================== */

function LoadingMessage(t0) {
  var $ = _c(3);
  var t1 = t0.text;
  var text = t1 === undefined ? "\u062C\u0627\u0631\u064D \u0627\u0644\u062A\u062D\u0645\u064A\u0644..." : t1;
  var t2;
  if ($[0] === Symbol["for"]("react.memo_cache_sentinel")) {
    t2 = /*#__PURE__*/_jsx("span", {
      className: "midad-loading-dot",
      children: "\u2727"
    });
    $[0] = t2;
  } else {
    t2 = $[0];
  }
  var t3;
  if ($[1] !== text) {
    t3 = /*#__PURE__*/_jsxs("div", {
      className: "midad-loading",
      dir: "rtl",
      children: [t2, /*#__PURE__*/_jsx("p", {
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
function ErrorMessage(t0) {
  var $ = _c(7);
  var message = t0.message,
    onRetry = t0.onRetry;
  var t1 = message || "\u062A\u0639\u0630\u0631 \u0625\u062A\u0645\u0627\u0645 \u0627\u0644\u0639\u0645\u0644\u064A\u0629.";
  var t2;
  if ($[0] !== t1) {
    t2 = /*#__PURE__*/_jsx("p", {
      children: t1
    });
    $[0] = t1;
    $[1] = t2;
  } else {
    t2 = $[1];
  }
  var t3;
  if ($[2] !== onRetry) {
    t3 = onRetry && /*#__PURE__*/_jsx("button", {
      type: "button",
      onClick: onRetry,
      children: "\u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0629"
    });
    $[2] = onRetry;
    $[3] = t3;
  } else {
    t3 = $[3];
  }
  var t4;
  if ($[4] !== t2 || $[5] !== t3) {
    t4 = /*#__PURE__*/_jsxs("div", {
      className: "midad-error",
      dir: "rtl",
      children: [t2, t3]
    });
    $[4] = t2;
    $[5] = t3;
    $[6] = t4;
  } else {
    t4 = $[6];
  }
  return t4;
}
function EmptyState(t0) {
  var $ = _c(12);
  var t1 = t0.title,
    t2 = t0.description,
    action = t0.action,
    onAction = t0.onAction;
  var title = t1 === undefined ? "\u0644\u0627 \u064A\u0648\u062C\u062F \u0634\u064A\u0621 \u0647\u0646\u0627 \u0628\u0639\u062F" : t1;
  var description = t2 === undefined ? "\u0633\u062A\u062C\u062F \u0643\u062A\u0627\u0628\u0627\u062A\u0643 \u0647\u0646\u0627 \u0639\u0646\u062F\u0645\u0627 \u062A\u0628\u062F\u0623 \u0631\u062D\u0644\u062A\u0643 \u0641\u064A \u0645\u0650\u062F\u0627\u062F." : t2;
  var t3;
  if ($[0] === Symbol["for"]("react.memo_cache_sentinel")) {
    t3 = /*#__PURE__*/_jsx("span", {
      className: "midad-empty-icon",
      children: "\u2727"
    });
    $[0] = t3;
  } else {
    t3 = $[0];
  }
  var t4;
  if ($[1] !== title) {
    t4 = /*#__PURE__*/_jsx("h3", {
      children: title
    });
    $[1] = title;
    $[2] = t4;
  } else {
    t4 = $[2];
  }
  var t5;
  if ($[3] !== description) {
    t5 = /*#__PURE__*/_jsx("p", {
      children: description
    });
    $[3] = description;
    $[4] = t5;
  } else {
    t5 = $[4];
  }
  var t6;
  if ($[5] !== action || $[6] !== onAction) {
    t6 = action && onAction && /*#__PURE__*/_jsx("button", {
      type: "button",
      onClick: onAction,
      children: action
    });
    $[5] = action;
    $[6] = onAction;
    $[7] = t6;
  } else {
    t6 = $[7];
  }
  var t7;
  if ($[8] !== t4 || $[9] !== t5 || $[10] !== t6) {
    t7 = /*#__PURE__*/_jsxs("div", {
      className: "midad-empty",
      dir: "rtl",
      children: [t3, t4, t5, t6]
    });
    $[8] = t4;
    $[9] = t5;
    $[10] = t6;
    $[11] = t7;
  } else {
    t7 = $[11];
  }
  return t7;
}
function Avatar(t0) {
  var $ = _c(8);
  var profile = t0.profile,
    t1 = t0.size,
    onClick = t0.onClick;
  var size = t1 === undefined ? "medium" : t1;
  var t2;
  if ($[0] !== profile) {
    t2 = profile !== null && profile !== void 0 && profile.avatar_url ? /*#__PURE__*/_jsx("img", {
      src: profile.avatar_url,
      alt: getProfileName(profile),
      className: "midad-avatar-image"
    }) : /*#__PURE__*/_jsx("span", {
      children: getInitial(profile)
    });
    $[0] = profile;
    $[1] = t2;
  } else {
    t2 = $[1];
  }
  var content = t2;
  var t3 = "midad-avatar midad-avatar-".concat(size);
  var t4 = onClick ? "button" : undefined;
  var t5 = onClick ? 0 : undefined;
  var t6;
  if ($[2] !== content || $[3] !== onClick || $[4] !== t3 || $[5] !== t4 || $[6] !== t5) {
    t6 = /*#__PURE__*/_jsx("div", {
      className: t3,
      onClick: onClick,
      role: t4,
      tabIndex: t5,
      children: content
    });
    $[2] = content;
    $[3] = onClick;
    $[4] = t3;
    $[5] = t4;
    $[6] = t5;
    $[7] = t6;
  } else {
    t6 = $[7];
  }
  return t6;
}
function PageHeader(t0) {
  var $ = _c(10);
  var title = t0.title,
    subtitle = t0.subtitle,
    action = t0.action;
  var t1;
  if ($[0] !== title) {
    t1 = /*#__PURE__*/_jsx("h2", {
      children: title
    });
    $[0] = title;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  var t2;
  if ($[2] !== subtitle) {
    t2 = subtitle && /*#__PURE__*/_jsx("p", {
      children: subtitle
    });
    $[2] = subtitle;
    $[3] = t2;
  } else {
    t2 = $[3];
  }
  var t3;
  if ($[4] !== t1 || $[5] !== t2) {
    t3 = /*#__PURE__*/_jsxs("div", {
      children: [t1, t2]
    });
    $[4] = t1;
    $[5] = t2;
    $[6] = t3;
  } else {
    t3 = $[6];
  }
  var t4;
  if ($[7] !== action || $[8] !== t3) {
    t4 = /*#__PURE__*/_jsxs("div", {
      className: "midad-page-header",
      dir: "rtl",
      children: [t3, action]
    });
    $[7] = action;
    $[8] = t3;
    $[9] = t4;
  } else {
    t4 = $[9];
  }
  return t4;
}
function MidadButton(t0) {
  var $ = _c(6);
  var children = t0.children,
    onClick = t0.onClick,
    t1 = t0.variant,
    t2 = t0.disabled,
    t3 = t0.type;
  var variant = t1 === undefined ? "primary" : t1;
  var disabled = t2 === undefined ? false : t2;
  var type = t3 === undefined ? "button" : t3;
  var t4 = "midad-button midad-button-".concat(variant);
  var t5;
  if ($[0] !== children || $[1] !== disabled || $[2] !== onClick || $[3] !== t4 || $[4] !== type) {
    t5 = /*#__PURE__*/_jsx("button", {
      type: type,
      className: t4,
      onClick: onClick,
      disabled: disabled,
      children: children
    });
    $[0] = children;
    $[1] = disabled;
    $[2] = onClick;
    $[3] = t4;
    $[4] = type;
    $[5] = t5;
  } else {
    t5 = $[5];
  }
  return t5;
}
function BottomNavigation(t0) {
  var $ = _c(5);
  var activePage = t0.activePage,
    onNavigate = t0.onNavigate;
  var t1;
  if ($[0] !== activePage || $[1] !== onNavigate) {
    t1 = NAV_ITEMS.map(function (item) {
      return /*#__PURE__*/_jsxs("button", {
        type: "button",
        className: activePage === item.id ? "active" : "",
        onClick: function onClick() {
          return onNavigate(item.id);
        },
        children: [/*#__PURE__*/_jsx("span", {
          className: "midad-nav-icon",
          children: item.icon
        }), /*#__PURE__*/_jsx("span", {
          children: item.label
        })]
      }, item.id);
    });
    $[0] = activePage;
    $[1] = onNavigate;
    $[2] = t1;
  } else {
    t1 = $[2];
  }
  var t2;
  if ($[3] !== t1) {
    t2 = /*#__PURE__*/_jsx("nav", {
      className: "midad-bottom-nav",
      dir: "rtl",
      children: t1
    });
    $[3] = t1;
    $[4] = t2;
  } else {
    t2 = $[4];
  }
  return t2;
}
function MidadHeader(t0) {
  var $ = _c(7);
  var user = t0.user,
    profile = t0.profile,
    onSettings = t0.onSettings;
  var t1;
  if ($[0] === Symbol["for"]("react.memo_cache_sentinel")) {
    t1 = /*#__PURE__*/_jsxs("div", {
      className: "midad-brand",
      children: [/*#__PURE__*/_jsx("span", {
        className: "midad-brand-mark",
        children: "\u0645"
      }), /*#__PURE__*/_jsxs("div", {
        children: [/*#__PURE__*/_jsx("h1", {
          children: "\u0645\u0650\u062F\u0627\u062F"
        }), /*#__PURE__*/_jsx("p", {
          children: "\u0645\u0633\u0627\u062D\u0629 \u0644\u0644\u0643\u0644\u0645\u0629\u060C \u0648\u0644\u0645\u0646 \u064A\u062D\u0645\u0644\u0647\u0627."
        })]
      })]
    });
    $[0] = t1;
  } else {
    t1 = $[0];
  }
  var t2;
  if ($[1] !== onSettings || $[2] !== profile || $[3] !== user) {
    t2 = user && /*#__PURE__*/_jsxs("div", {
      className: "midad-header-actions",
      children: [/*#__PURE__*/_jsx("span", {
        className: "midad-header-name",
        children: getProfileName(profile)
      }), /*#__PURE__*/_jsx("button", {
        type: "button",
        className: "midad-settings-icon",
        onClick: onSettings,
        "aria-label": "\u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A",
        children: "\u2699"
      })]
    });
    $[1] = onSettings;
    $[2] = profile;
    $[3] = user;
    $[4] = t2;
  } else {
    t2 = $[4];
  }
  var t3;
  if ($[5] !== t2) {
    t3 = /*#__PURE__*/_jsxs("header", {
      className: "midad-header",
      dir: "rtl",
      children: [t1, t2]
    });
    $[5] = t2;
    $[6] = t3;
  } else {
    t3 = $[6];
  }
  return t3;
}

/* =====================================
   مِداد — الجزء الثاني
   تسجيل الحساب وتسجيل الدخول
===================================== */

function AuthScreen(_ref) {
  var onAuth = _ref.onAuth;
  var _useState = useState("login"),
    _useState2 = _slicedToArray(_useState, 2),
    mode = _useState2[0],
    setMode = _useState2[1];
  var _useState3 = useState(""),
    _useState4 = _slicedToArray(_useState3, 2),
    fullName = _useState4[0],
    setFullName = _useState4[1];
  var _useState5 = useState(""),
    _useState6 = _slicedToArray(_useState5, 2),
    email = _useState6[0],
    setEmail = _useState6[1];
  var _useState7 = useState(""),
    _useState8 = _slicedToArray(_useState7, 2),
    password = _useState8[0],
    setPassword = _useState8[1];
  var _useState9 = useState(false),
    _useState10 = _slicedToArray(_useState9, 2),
    showPassword = _useState10[0],
    setShowPassword = _useState10[1];
  var _useState11 = useState(false),
    _useState12 = _slicedToArray(_useState11, 2),
    loading = _useState12[0],
    setLoading = _useState12[1];
  var _useState13 = useState(""),
    _useState14 = _slicedToArray(_useState13, 2),
    error = _useState14[0],
    setError = _useState14[1];
  var _useState15 = useState(""),
    _useState16 = _slicedToArray(_useState15, 2),
    success = _useState16[0],
    setSuccess = _useState16[1];
  var isSignup = mode === "signup";
  function switchMode(nextMode) {
    setMode(nextMode);
    setError("");
    setSuccess("");
  }
  function handleSubmit(_x) {
    return _handleSubmit.apply(this, arguments);
  }
  function _handleSubmit() {
    _handleSubmit = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee(event) {
      var cleanEmail, cleanName, _yield$supabase$auth$, data, signupError, _yield$supabase$from$, profileError, _yield$supabase$auth$2, data_0, loginError;
      return _regeneratorRuntime().wrap(function _callee$(_context) {
        while (1) switch (_context.prev = _context.next) {
          case 0:
            event.preventDefault();
            setError("");
            setSuccess("");
            cleanEmail = cleanText(email).toLowerCase();
            cleanName = cleanText(fullName);
            if (!(isSignup && !cleanName)) {
              _context.next = 8;
              break;
            }
            setError("اكتبي اسمك أولًا.");
            return _context.abrupt("return");
          case 8:
            if (cleanEmail) {
              _context.next = 11;
              break;
            }
            setError("أدخلي البريد الإلكتروني.");
            return _context.abrupt("return");
          case 11:
            if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
              _context.next = 14;
              break;
            }
            setError("تأكدي من صحة البريد الإلكتروني.");
            return _context.abrupt("return");
          case 14:
            if (!(password.length < 6)) {
              _context.next = 17;
              break;
            }
            setError("كلمة المرور يجب ألا تقل عن 6 أحرف.");
            return _context.abrupt("return");
          case 17:
            setLoading(true);
            _context.prev = 18;
            if (!isSignup) {
              _context.next = 40;
              break;
            }
            _context.next = 22;
            return supabase.auth.signUp({
              email: cleanEmail,
              password: password,
              options: {
                data: {
                  full_name: cleanName
                }
              }
            });
          case 22:
            _yield$supabase$auth$ = _context.sent;
            data = _yield$supabase$auth$.data;
            signupError = _yield$supabase$auth$.error;
            if (!signupError) {
              _context.next = 27;
              break;
            }
            throw signupError;
          case 27:
            if (!(data.user && data.session)) {
              _context.next = 35;
              break;
            }
            _context.next = 30;
            return supabase.from("profiles").upsert({
              id: data.user.id,
              full_name: cleanName
            }, {
              onConflict: "id"
            });
          case 30:
            _yield$supabase$from$ = _context.sent;
            profileError = _yield$supabase$from$.error;
            if (profileError) {
              console.error("Profile creation error:", profileError);
            }
            onAuth(data.user);
            return _context.abrupt("return");
          case 35:
            setSuccess("تم إنشاء الحساب. إذا طُلب منك تأكيد البريد، أكملي التأكيد ثم سجّلي الدخول.");
            setMode("login");
            setPassword("");
            _context.next = 51;
            break;
          case 40:
            _context.next = 42;
            return supabase.auth.signInWithPassword({
              email: cleanEmail,
              password: password
            });
          case 42:
            _yield$supabase$auth$2 = _context.sent;
            data_0 = _yield$supabase$auth$2.data;
            loginError = _yield$supabase$auth$2.error;
            if (!loginError) {
              _context.next = 47;
              break;
            }
            throw loginError;
          case 47:
            if (!data_0.user) {
              _context.next = 50;
              break;
            }
            onAuth(data_0.user);
            return _context.abrupt("return");
          case 50:
            setError("تعذر إتمام تسجيل الدخول.");
          case 51:
            _context.next = 57;
            break;
          case 53:
            _context.prev = 53;
            _context.t0 = _context["catch"](18);
            console.error("Authentication error:", _context.t0);
            setError(getErrorMessage(_context.t0));
          case 57:
            _context.prev = 57;
            setLoading(false);
            return _context.finish(57);
          case 60:
          case "end":
            return _context.stop();
        }
      }, _callee, null, [[18, 53, 57, 60]]);
    }));
    return _handleSubmit.apply(this, arguments);
  }
  return /*#__PURE__*/_jsx("main", {
    className: "midad-auth-page",
    dir: "rtl",
    children: /*#__PURE__*/_jsxs("section", {
      className: "midad-auth-card",
      children: [/*#__PURE__*/_jsxs("div", {
        className: "midad-auth-brand",
        children: [/*#__PURE__*/_jsx("span", {
          className: "midad-auth-logo",
          children: "\u0645"
        }), /*#__PURE__*/_jsx("h1", {
          children: "\u0645\u0650\u062F\u0627\u062F"
        }), /*#__PURE__*/_jsx("p", {
          children: "\u0645\u0633\u0627\u062D\u0629 \u0644\u0644\u0643\u0644\u0645\u0629\u060C \u0648\u0644\u0645\u0646 \u064A\u062D\u0645\u0644\u0647\u0627."
        })]
      }), /*#__PURE__*/_jsxs("div", {
        className: "midad-auth-tabs",
        children: [/*#__PURE__*/_jsx("button", {
          type: "button",
          className: !isSignup ? "active" : "",
          onClick: function onClick() {
            return switchMode("login");
          },
          children: "\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644"
        }), /*#__PURE__*/_jsx("button", {
          type: "button",
          className: isSignup ? "active" : "",
          onClick: function onClick() {
            return switchMode("signup");
          },
          children: "\u0625\u0646\u0634\u0627\u0621 \u062D\u0633\u0627\u0628"
        })]
      }), /*#__PURE__*/_jsxs("div", {
        className: "midad-auth-heading",
        children: [/*#__PURE__*/_jsx("h2", {
          children: isSignup ? "أهلًا بك في مِداد" : "مرحبًا بعودتك"
        }), /*#__PURE__*/_jsx("p", {
          children: isSignup ? "أنشئي مساحتك وابدئي رحلتك مع الكلمة." : "سجّلي الدخول للعودة إلى مساحتك."
        })]
      }), /*#__PURE__*/_jsxs("form", {
        className: "midad-auth-form",
        onSubmit: handleSubmit,
        children: [isSignup && /*#__PURE__*/_jsxs("label", {
          className: "midad-field",
          children: [/*#__PURE__*/_jsx("span", {
            children: "\u0627\u0644\u0627\u0633\u0645"
          }), /*#__PURE__*/_jsx("input", {
            type: "text",
            value: fullName,
            onChange: function onChange(event_0) {
              return setFullName(event_0.target.value);
            },
            placeholder: "\u0627\u0633\u0645\u0643 \u0627\u0644\u0630\u064A \u0633\u064A\u0638\u0647\u0631 \u0641\u064A \u0645\u0650\u062F\u0627\u062F",
            autoComplete: "name"
          })]
        }), /*#__PURE__*/_jsxs("label", {
          className: "midad-field",
          children: [/*#__PURE__*/_jsx("span", {
            children: "\u0627\u0644\u0628\u0631\u064A\u062F \u0627\u0644\u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A"
          }), /*#__PURE__*/_jsx("input", {
            type: "email",
            value: email,
            onChange: function onChange(event_1) {
              return setEmail(event_1.target.value);
            },
            placeholder: "example@email.com",
            autoComplete: "email",
            dir: "ltr"
          })]
        }), /*#__PURE__*/_jsxs("label", {
          className: "midad-field",
          children: [/*#__PURE__*/_jsx("span", {
            children: "\u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631"
          }), /*#__PURE__*/_jsxs("div", {
            className: "midad-password-field",
            children: [/*#__PURE__*/_jsx("input", {
              type: showPassword ? "text" : "password",
              value: password,
              onChange: function onChange(event_2) {
                return setPassword(event_2.target.value);
              },
              placeholder: "\u0633\u062A\u0629 \u0623\u062D\u0631\u0641 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644",
              autoComplete: isSignup ? "new-password" : "current-password",
              dir: "ltr"
            }), /*#__PURE__*/_jsx("button", {
              type: "button",
              onClick: function onClick() {
                return setShowPassword(function (value) {
                  return !value;
                });
              },
              "aria-label": showPassword ? "إخفاء كلمة المرور" : "إظهار كلمة المرور",
              children: showPassword ? "إخفاء" : "إظهار"
            })]
          })]
        }), error && /*#__PURE__*/_jsx("div", {
          className: "midad-auth-error",
          role: "alert",
          children: error
        }), success && /*#__PURE__*/_jsx("div", {
          className: "midad-auth-success",
          role: "status",
          children: success
        }), /*#__PURE__*/_jsx("button", {
          type: "submit",
          className: "midad-auth-submit",
          disabled: loading,
          children: loading ? "يرجى الانتظار..." : isSignup ? "إنشاء حساب" : "تسجيل الدخول"
        })]
      }), /*#__PURE__*/_jsx("p", {
        className: "midad-auth-footer",
        children: isSignup ? "مساحتك تبدأ بكلمة." : "يسعدنا أن نراك مجددًا في مِداد."
      })]
    })
  });
}
/* =====================================
   مِداد — الجزء الثالث
   محرر الكتابة وبطاقات المنشورات
===================================== */

function PostComposer(_ref2) {
  var user = _ref2.user,
    onPublished = _ref2.onPublished,
    _ref2$initialPost = _ref2.initialPost,
    initialPost = _ref2$initialPost === void 0 ? null : _ref2$initialPost,
    onCancel = _ref2.onCancel;
  var _useState17 = useState((initialPost === null || initialPost === void 0 ? void 0 : initialPost.title) || ""),
    _useState18 = _slicedToArray(_useState17, 2),
    title = _useState18[0],
    setTitle = _useState18[1];
  var _useState19 = useState((initialPost === null || initialPost === void 0 ? void 0 : initialPost.content) || ""),
    _useState20 = _slicedToArray(_useState19, 2),
    content = _useState20[0],
    setContent = _useState20[1];
  var _useState21 = useState((initialPost === null || initialPost === void 0 ? void 0 : initialPost.type) || "prose"),
    _useState22 = _slicedToArray(_useState21, 2),
    type = _useState22[0],
    setType = _useState22[1];
  var _useState23 = useState((initialPost === null || initialPost === void 0 ? void 0 : initialPost.visibility) || "public"),
    _useState24 = _slicedToArray(_useState23, 2),
    visibility = _useState24[0],
    setVisibility = _useState24[1];
  var _useState25 = useState(false),
    _useState26 = _slicedToArray(_useState25, 2),
    loading = _useState26[0],
    setLoading = _useState26[1];
  var _useState27 = useState(false),
    _useState28 = _slicedToArray(_useState27, 2),
    savingDraft = _useState28[0],
    setSavingDraft = _useState28[1];
  var _useState29 = useState(""),
    _useState30 = _slicedToArray(_useState29, 2),
    error = _useState30[0],
    setError = _useState30[1];
  var wordCount = useMemo(function () {
    return content.trim() ? content.trim().split(/\s+/).length : 0;
  }, [content]);
  function savePost(_x2) {
    return _savePost.apply(this, arguments);
  }
  function _savePost() {
    _savePost = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee2(status) {
      var postData, result;
      return _regeneratorRuntime().wrap(function _callee2$(_context2) {
        while (1) switch (_context2.prev = _context2.next) {
          case 0:
            setError("");
            if (user !== null && user !== void 0 && user.id) {
              _context2.next = 4;
              break;
            }
            setError("يجب تسجيل الدخول أولًا.");
            return _context2.abrupt("return");
          case 4:
            if (content.trim()) {
              _context2.next = 7;
              break;
            }
            setError(status === "draft" ? "اكتبي شيئًا قبل حفظ المسودة." : "اكتبي نصّك قبل النشر.");
            return _context2.abrupt("return");
          case 7:
            if (status === "published") setLoading(true);else setSavingDraft(true);
            _context2.prev = 8;
            postData = {
              user_id: user.id,
              title: cleanText(title),
              content: content.trim(),
              type: type,
              visibility: visibility,
              status: status,
              updated_at: new Date().toISOString()
            };
            if (!(initialPost !== null && initialPost !== void 0 && initialPost.id)) {
              _context2.next = 16;
              break;
            }
            _context2.next = 13;
            return supabase.from("posts").update(postData).eq("id", initialPost.id).eq("user_id", user.id).select().single();
          case 13:
            result = _context2.sent;
            _context2.next = 19;
            break;
          case 16:
            _context2.next = 18;
            return supabase.from("posts").insert(_objectSpread(_objectSpread({}, postData), {}, {
              created_at: new Date().toISOString()
            })).select().single();
          case 18:
            result = _context2.sent;
          case 19:
            if (!result.error) {
              _context2.next = 21;
              break;
            }
            throw result.error;
          case 21:
            if (!onPublished) {
              _context2.next = 24;
              break;
            }
            _context2.next = 24;
            return onPublished(result.data);
          case 24:
            _context2.next = 30;
            break;
          case 26:
            _context2.prev = 26;
            _context2.t0 = _context2["catch"](8);
            console.error("Post saving error:", _context2.t0);
            setError(getErrorMessage(_context2.t0));
          case 30:
            _context2.prev = 30;
            setLoading(false);
            setSavingDraft(false);
            return _context2.finish(30);
          case 34:
          case "end":
            return _context2.stop();
        }
      }, _callee2, null, [[8, 26, 30, 34]]);
    }));
    return _savePost.apply(this, arguments);
  }
  return /*#__PURE__*/_jsxs("section", {
    className: "midad-composer",
    dir: "rtl",
    children: [/*#__PURE__*/_jsxs("div", {
      className: "midad-composer-header",
      children: [/*#__PURE__*/_jsxs("div", {
        children: [/*#__PURE__*/_jsx("span", {
          className: "midad-composer-mark",
          children: "\u0645"
        }), /*#__PURE__*/_jsxs("div", {
          children: [/*#__PURE__*/_jsx("h2", {
            children: (initialPost === null || initialPost === void 0 ? void 0 : initialPost.status) === "draft" ? "تعديل المسودة" : initialPost ? "تعديل الكتابة" : "مساحة الكتابة"
          }), /*#__PURE__*/_jsx("p", {
            children: "\u0627\u062A\u0631\u0643\u064A \u0644\u0644\u0643\u0644\u0645\u0627\u062A \u0645\u0633\u0627\u062D\u0629 \u0644\u062A\u0642\u0648\u0644 \u0645\u0627 \u062A\u0631\u064A\u062F."
          })]
        })]
      }), onCancel && /*#__PURE__*/_jsx("button", {
        type: "button",
        className: "midad-close-button",
        onClick: onCancel,
        children: "\xD7"
      })]
    }), /*#__PURE__*/_jsxs("form", {
      onSubmit: function onSubmit(event) {
        event.preventDefault();
        savePost("published");
      },
      children: [/*#__PURE__*/_jsx("input", {
        className: "midad-composer-title",
        value: title,
        onChange: function onChange(event_0) {
          return setTitle(event_0.target.value);
        },
        placeholder: "\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u0643\u062A\u0627\u0628\u0629 (\u0627\u062E\u062A\u064A\u0627\u0631\u064A)",
        maxLength: 250
      }), /*#__PURE__*/_jsx("textarea", {
        className: "midad-composer-content",
        value: content,
        onChange: function onChange(event_1) {
          return setContent(event_1.target.value);
        },
        placeholder: "\u0627\u0643\u062A\u0628\u064A \u0645\u0627 \u064A\u062C\u0648\u0644 \u0641\u064A \u062E\u0627\u0637\u0631\u0643...",
        rows: 12
      }), /*#__PURE__*/_jsxs("div", {
        className: "midad-composer-count",
        children: [/*#__PURE__*/_jsxs("span", {
          children: [wordCount.toLocaleString("ar-SA"), " \u0643\u0644\u0645\u0629"]
        }), /*#__PURE__*/_jsx("span", {
          children: "\u0645\u0633\u0627\u062D\u062A\u0643 \u062A\u062A\u0633\u0639 \u0644\u0643\u0644\u0645\u0627\u062A\u0643."
        })]
      }), /*#__PURE__*/_jsxs("div", {
        className: "midad-composer-options",
        children: [/*#__PURE__*/_jsxs("label", {
          className: "midad-field",
          children: [/*#__PURE__*/_jsx("span", {
            children: "\u0646\u0648\u0639 \u0627\u0644\u0643\u062A\u0627\u0628\u0629"
          }), /*#__PURE__*/_jsx("select", {
            value: type,
            onChange: function onChange(event_2) {
              return setType(event_2.target.value);
            },
            children: WRITING_TYPES.map(function (item) {
              return /*#__PURE__*/_jsx("option", {
                value: item.value,
                children: item.label
              }, item.value);
            })
          })]
        }), /*#__PURE__*/_jsxs("label", {
          className: "midad-field",
          children: [/*#__PURE__*/_jsx("span", {
            children: "\u0645\u0646 \u064A\u0633\u062A\u0637\u064A\u0639 \u0631\u0624\u064A\u0629 \u0627\u0644\u0643\u062A\u0627\u0628\u0629\u061F"
          }), /*#__PURE__*/_jsx("select", {
            value: visibility,
            onChange: function onChange(event_3) {
              return setVisibility(event_3.target.value);
            },
            children: VISIBILITY_OPTIONS.map(function (item_0) {
              return /*#__PURE__*/_jsx("option", {
                value: item_0.value,
                children: item_0.label
              }, item_0.value);
            })
          })]
        })]
      }), error && /*#__PURE__*/_jsx("div", {
        className: "midad-auth-error",
        children: error
      }), /*#__PURE__*/_jsxs("div", {
        className: "midad-composer-actions",
        children: [onCancel && /*#__PURE__*/_jsx(MidadButton, {
          variant: "secondary",
          onClick: onCancel,
          children: "\u0625\u0644\u063A\u0627\u0621"
        }), /*#__PURE__*/_jsx(MidadButton, {
          variant: "secondary",
          disabled: loading || savingDraft,
          onClick: function onClick() {
            return savePost("draft");
          },
          children: savingDraft ? "جارٍ حفظ المسودة..." : "حفظ كمسودة"
        }), /*#__PURE__*/_jsx(MidadButton, {
          type: "submit",
          disabled: loading || savingDraft,
          children: loading ? "جارٍ النشر..." : (initialPost === null || initialPost === void 0 ? void 0 : initialPost.status) === "draft" ? "نشر المسودة" : initialPost ? "حفظ التعديلات" : "نشر الكتابة"
        })]
      })]
    })]
  });
}

/* =====================================
   بطاقة المنشور
===================================== */

function MidadPostCard(t0) {
  var _stats$isLiked, _stats$isSaved, _ref3, _stats$likes, _ref4, _stats$comments, _ref5, _stats$reposts;
  var $ = _c(116);
  var post = t0.post,
    user = t0.user,
    profile = t0.profile,
    getPostStats = t0.getPostStats,
    onLike = t0.onLike,
    onSave = t0.onSave,
    onRepost = t0.onRepost,
    onComment = t0.onComment,
    onEdit = t0.onEdit,
    onDelete = t0.onDelete,
    onOpenProfile = t0.onOpenProfile,
    onOpenPost = t0.onOpenPost;
  var _useState31 = useState(false),
    _useState32 = _slicedToArray(_useState31, 2),
    menuOpen = _useState32[0],
    setMenuOpen = _useState32[1];
  var isOwner = (user === null || user === void 0 ? void 0 : user.id) === (post === null || post === void 0 ? void 0 : post.user_id);
  var t1;
  if ($[0] !== getPostStats || $[1] !== post.id) {
    t1 = getPostStats ? getPostStats(post.id) || {} : {};
    $[0] = getPostStats;
    $[1] = post.id;
    $[2] = t1;
  } else {
    t1 = $[2];
  }
  var stats = t1;
  var liked = Boolean((_stats$isLiked = stats.isLiked) !== null && _stats$isLiked !== void 0 ? _stats$isLiked : stats.liked);
  var saved = Boolean((_stats$isSaved = stats.isSaved) !== null && _stats$isSaved !== void 0 ? _stats$isSaved : stats.saved);
  var likeCount = (_ref3 = (_stats$likes = stats.likes) !== null && _stats$likes !== void 0 ? _stats$likes : stats.likeCount) !== null && _ref3 !== void 0 ? _ref3 : 0;
  var commentCount = (_ref4 = (_stats$comments = stats.comments) !== null && _stats$comments !== void 0 ? _stats$comments : stats.commentCount) !== null && _ref4 !== void 0 ? _ref4 : 0;
  var repostCount = (_ref5 = (_stats$reposts = stats.reposts) !== null && _stats$reposts !== void 0 ? _stats$reposts : stats.repostCount) !== null && _ref5 !== void 0 ? _ref5 : 0;
  var t2;
  if ($[3] !== profile) {
    t2 = getProfileName(profile);
    $[3] = profile;
    $[4] = t2;
  } else {
    t2 = $[4];
  }
  var authorName = t2;
  var t3;
  if ($[5] !== post) {
    t3 = function handleAction(callback) {
      setMenuOpen(false);
      if (callback) {
        callback(post);
      }
    };
    $[5] = post;
    $[6] = t3;
  } else {
    t3 = $[6];
  }
  var handleAction = t3;
  var t4;
  if ($[7] !== onOpenProfile || $[8] !== post.user_id) {
    t4 = function t4() {
      return onOpenProfile && onOpenProfile(post.user_id);
    };
    $[7] = onOpenProfile;
    $[8] = post.user_id;
    $[9] = t4;
  } else {
    t4 = $[9];
  }
  var t5;
  if ($[10] !== profile || $[11] !== t4) {
    t5 = /*#__PURE__*/_jsx(Avatar, {
      profile: profile,
      size: "medium",
      onClick: t4
    });
    $[10] = profile;
    $[11] = t4;
    $[12] = t5;
  } else {
    t5 = $[12];
  }
  var t6;
  if ($[13] !== onOpenProfile || $[14] !== post.user_id) {
    t6 = function t6() {
      return onOpenProfile && onOpenProfile(post.user_id);
    };
    $[13] = onOpenProfile;
    $[14] = post.user_id;
    $[15] = t6;
  } else {
    t6 = $[15];
  }
  var t7;
  if ($[16] !== authorName || $[17] !== t6) {
    t7 = /*#__PURE__*/_jsx("button", {
      type: "button",
      className: "midad-author-name",
      onClick: t6,
      children: authorName
    });
    $[16] = authorName;
    $[17] = t6;
    $[18] = t7;
  } else {
    t7 = $[18];
  }
  var t8;
  if ($[19] !== post.type) {
    t8 = getWritingTypeLabel(post.type);
    $[19] = post.type;
    $[20] = t8;
  } else {
    t8 = $[20];
  }
  var t9;
  if ($[21] !== t8) {
    t9 = /*#__PURE__*/_jsx("span", {
      children: t8
    });
    $[21] = t8;
    $[22] = t9;
  } else {
    t9 = $[22];
  }
  var t10;
  if ($[23] === Symbol["for"]("react.memo_cache_sentinel")) {
    t10 = /*#__PURE__*/_jsx("span", {
      children: "\xB7"
    });
    $[23] = t10;
  } else {
    t10 = $[23];
  }
  var t11;
  if ($[24] !== post.created_at) {
    t11 = formatDate(post.created_at);
    $[24] = post.created_at;
    $[25] = t11;
  } else {
    t11 = $[25];
  }
  var t12;
  if ($[26] !== t11) {
    t12 = /*#__PURE__*/_jsx("span", {
      children: t11
    });
    $[26] = t11;
    $[27] = t12;
  } else {
    t12 = $[27];
  }
  var t13;
  if ($[28] !== t12 || $[29] !== t9) {
    t13 = /*#__PURE__*/_jsxs("div", {
      className: "midad-post-meta",
      children: [t9, t10, t12]
    });
    $[28] = t12;
    $[29] = t9;
    $[30] = t13;
  } else {
    t13 = $[30];
  }
  var t14;
  if ($[31] !== t13 || $[32] !== t7) {
    t14 = /*#__PURE__*/_jsxs("div", {
      className: "midad-post-author-info",
      children: [t7, t13]
    });
    $[31] = t13;
    $[32] = t7;
    $[33] = t14;
  } else {
    t14 = $[33];
  }
  var t15;
  if ($[34] !== t14 || $[35] !== t5) {
    t15 = /*#__PURE__*/_jsxs("div", {
      className: "midad-post-author",
      children: [t5, t14]
    });
    $[34] = t14;
    $[35] = t5;
    $[36] = t15;
  } else {
    t15 = $[36];
  }
  var t16;
  if ($[37] === Symbol["for"]("react.memo_cache_sentinel")) {
    t16 = /*#__PURE__*/_jsx("button", {
      type: "button",
      className: "midad-post-menu-trigger",
      onClick: function onClick() {
        return setMenuOpen(_temp);
      },
      children: "\u22EF"
    });
    $[37] = t16;
  } else {
    t16 = $[37];
  }
  var t17;
  if ($[38] !== handleAction || $[39] !== isOwner || $[40] !== menuOpen || $[41] !== onDelete || $[42] !== onEdit) {
    t17 = menuOpen && /*#__PURE__*/_jsx("div", {
      className: "midad-post-menu",
      children: isOwner ? /*#__PURE__*/_jsxs(_Fragment, {
        children: [/*#__PURE__*/_jsx("button", {
          type: "button",
          onClick: function onClick() {
            return handleAction(onEdit);
          },
          children: "\u062A\u0639\u062F\u064A\u0644 \u0627\u0644\u0643\u062A\u0627\u0628\u0629"
        }), /*#__PURE__*/_jsx("button", {
          type: "button",
          className: "danger",
          onClick: function onClick() {
            return handleAction(onDelete);
          },
          children: "\u062D\u0630\u0641 \u0627\u0644\u0643\u062A\u0627\u0628\u0629"
        })]
      }) : /*#__PURE__*/_jsx("button", {
        type: "button",
        onClick: function onClick() {
          return setMenuOpen(false);
        },
        children: "\u0625\u063A\u0644\u0627\u0642"
      })
    });
    $[38] = handleAction;
    $[39] = isOwner;
    $[40] = menuOpen;
    $[41] = onDelete;
    $[42] = onEdit;
    $[43] = t17;
  } else {
    t17 = $[43];
  }
  var t18;
  if ($[44] !== t17) {
    t18 = /*#__PURE__*/_jsxs("div", {
      className: "midad-post-menu-wrapper",
      children: [t16, t17]
    });
    $[44] = t17;
    $[45] = t18;
  } else {
    t18 = $[45];
  }
  var t19;
  if ($[46] !== t15 || $[47] !== t18) {
    t19 = /*#__PURE__*/_jsxs("div", {
      className: "midad-post-top",
      children: [t15, t18]
    });
    $[46] = t15;
    $[47] = t18;
    $[48] = t19;
  } else {
    t19 = $[48];
  }
  var t20;
  if ($[49] !== onOpenPost || $[50] !== post) {
    t20 = function t20() {
      return onOpenPost && onOpenPost(post);
    };
    $[49] = onOpenPost;
    $[50] = post;
    $[51] = t20;
  } else {
    t20 = $[51];
  }
  var t21;
  if ($[52] !== post.title) {
    t21 = post.title && /*#__PURE__*/_jsx("h3", {
      className: "midad-post-title",
      children: post.title
    });
    $[52] = post.title;
    $[53] = t21;
  } else {
    t21 = $[53];
  }
  var t22;
  if ($[54] !== post.content) {
    t22 = /*#__PURE__*/_jsx("p", {
      className: "midad-post-content",
      children: post.content
    });
    $[54] = post.content;
    $[55] = t22;
  } else {
    t22 = $[55];
  }
  var t23;
  if ($[56] !== t20 || $[57] !== t21 || $[58] !== t22) {
    t23 = /*#__PURE__*/_jsxs("button", {
      type: "button",
      className: "midad-post-main",
      onClick: t20,
      children: [t21, t22]
    });
    $[56] = t20;
    $[57] = t21;
    $[58] = t22;
    $[59] = t23;
  } else {
    t23 = $[59];
  }
  var t24 = Number(likeCount);
  var t25;
  if ($[60] !== t24) {
    t25 = t24.toLocaleString("ar-SA");
    $[60] = t24;
    $[61] = t25;
  } else {
    t25 = $[61];
  }
  var t26;
  if ($[62] !== t25) {
    t26 = /*#__PURE__*/_jsxs("span", {
      children: [t25, " \u0625\u0639\u062C\u0627\u0628"]
    });
    $[62] = t25;
    $[63] = t26;
  } else {
    t26 = $[63];
  }
  var t27 = Number(commentCount);
  var t28;
  if ($[64] !== t27) {
    t28 = t27.toLocaleString("ar-SA");
    $[64] = t27;
    $[65] = t28;
  } else {
    t28 = $[65];
  }
  var t29;
  if ($[66] !== t28) {
    t29 = /*#__PURE__*/_jsxs("span", {
      children: [t28, " \u062A\u0639\u0644\u064A\u0642"]
    });
    $[66] = t28;
    $[67] = t29;
  } else {
    t29 = $[67];
  }
  var t30 = Number(repostCount);
  var t31;
  if ($[68] !== t30) {
    t31 = t30.toLocaleString("ar-SA");
    $[68] = t30;
    $[69] = t31;
  } else {
    t31 = $[69];
  }
  var t32;
  if ($[70] !== t31) {
    t32 = /*#__PURE__*/_jsxs("span", {
      children: [t31, " \u0625\u0639\u0627\u062F\u0629 \u0646\u0634\u0631"]
    });
    $[70] = t31;
    $[71] = t32;
  } else {
    t32 = $[71];
  }
  var t33;
  if ($[72] !== t26 || $[73] !== t29 || $[74] !== t32) {
    t33 = /*#__PURE__*/_jsxs("div", {
      className: "midad-post-stats",
      children: [t26, t29, t32]
    });
    $[72] = t26;
    $[73] = t29;
    $[74] = t32;
    $[75] = t33;
  } else {
    t33 = $[75];
  }
  var t34 = liked ? "active" : "";
  var t35;
  if ($[76] !== onLike || $[77] !== post) {
    t35 = function t35() {
      return onLike && onLike(post);
    };
    $[76] = onLike;
    $[77] = post;
    $[78] = t35;
  } else {
    t35 = $[78];
  }
  var t36 = liked ? "\u2665" : "\u2661";
  var t37;
  if ($[79] !== t36) {
    t37 = /*#__PURE__*/_jsx("span", {
      children: t36
    });
    $[79] = t36;
    $[80] = t37;
  } else {
    t37 = $[80];
  }
  var t38;
  if ($[81] !== t34 || $[82] !== t35 || $[83] !== t37) {
    t38 = /*#__PURE__*/_jsxs("button", {
      type: "button",
      className: t34,
      onClick: t35,
      children: [t37, " \u0625\u0639\u062C\u0627\u0628"]
    });
    $[81] = t34;
    $[82] = t35;
    $[83] = t37;
    $[84] = t38;
  } else {
    t38 = $[84];
  }
  var t39;
  if ($[85] !== onComment || $[86] !== post) {
    t39 = function t39() {
      return onComment && onComment(post);
    };
    $[85] = onComment;
    $[86] = post;
    $[87] = t39;
  } else {
    t39 = $[87];
  }
  var t40;
  if ($[88] === Symbol["for"]("react.memo_cache_sentinel")) {
    t40 = /*#__PURE__*/_jsx("span", {
      children: "\u25C7"
    });
    $[88] = t40;
  } else {
    t40 = $[88];
  }
  var t41;
  if ($[89] !== t39) {
    t41 = /*#__PURE__*/_jsxs("button", {
      type: "button",
      onClick: t39,
      children: [t40, " \u062A\u0639\u0644\u064A\u0642"]
    });
    $[89] = t39;
    $[90] = t41;
  } else {
    t41 = $[90];
  }
  var t42;
  if ($[91] !== onRepost || $[92] !== post) {
    t42 = function t42() {
      return onRepost && onRepost(post);
    };
    $[91] = onRepost;
    $[92] = post;
    $[93] = t42;
  } else {
    t42 = $[93];
  }
  var t43;
  if ($[94] === Symbol["for"]("react.memo_cache_sentinel")) {
    t43 = /*#__PURE__*/_jsx("span", {
      children: "\u27F3"
    });
    $[94] = t43;
  } else {
    t43 = $[94];
  }
  var t44;
  if ($[95] !== t42) {
    t44 = /*#__PURE__*/_jsxs("button", {
      type: "button",
      onClick: t42,
      children: [t43, " \u0625\u0639\u0627\u062F\u0629 \u0646\u0634\u0631"]
    });
    $[95] = t42;
    $[96] = t44;
  } else {
    t44 = $[96];
  }
  var t45 = saved ? "active" : "";
  var t46;
  if ($[97] !== onSave || $[98] !== post) {
    t46 = function t46() {
      return onSave && onSave(post);
    };
    $[97] = onSave;
    $[98] = post;
    $[99] = t46;
  } else {
    t46 = $[99];
  }
  var t47 = saved ? "\u25C6" : "\u25C7";
  var t48;
  if ($[100] !== t47) {
    t48 = /*#__PURE__*/_jsx("span", {
      children: t47
    });
    $[100] = t47;
    $[101] = t48;
  } else {
    t48 = $[101];
  }
  var t49;
  if ($[102] !== t45 || $[103] !== t46 || $[104] !== t48) {
    t49 = /*#__PURE__*/_jsxs("button", {
      type: "button",
      className: t45,
      onClick: t46,
      children: [t48, " \u062D\u0641\u0638"]
    });
    $[102] = t45;
    $[103] = t46;
    $[104] = t48;
    $[105] = t49;
  } else {
    t49 = $[105];
  }
  var t50;
  if ($[106] !== t38 || $[107] !== t41 || $[108] !== t44 || $[109] !== t49) {
    t50 = /*#__PURE__*/_jsxs("div", {
      className: "midad-post-actions",
      children: [t38, t41, t44, t49]
    });
    $[106] = t38;
    $[107] = t41;
    $[108] = t44;
    $[109] = t49;
    $[110] = t50;
  } else {
    t50 = $[110];
  }
  var t51;
  if ($[111] !== t19 || $[112] !== t23 || $[113] !== t33 || $[114] !== t50) {
    t51 = /*#__PURE__*/_jsxs("article", {
      className: "midad-post-card",
      dir: "rtl",
      children: [t19, t23, t33, t50]
    });
    $[111] = t19;
    $[112] = t23;
    $[113] = t33;
    $[114] = t50;
    $[115] = t51;
  } else {
    t51 = $[115];
  }
  return t51;
}
/* =====================================
   مِداد — الجزء الرابع
   جلب البيانات والتفاعلات والتعليقات
===================================== */
function _temp(value) {
  return !value;
}
function useMidadPosts(user) {
  var _useState33 = useState([]),
    _useState34 = _slicedToArray(_useState33, 2),
    posts = _useState34[0],
    setPosts = _useState34[1];
  var _useState35 = useState({}),
    _useState36 = _slicedToArray(_useState35, 2),
    profiles = _useState36[0],
    setProfiles = _useState36[1];
  var _useState37 = useState([]),
    _useState38 = _slicedToArray(_useState37, 2),
    likes = _useState38[0],
    setLikes = _useState38[1];
  var _useState39 = useState([]),
    _useState40 = _slicedToArray(_useState39, 2),
    favorites = _useState40[0],
    setFavorites = _useState40[1];
  var _useState41 = useState([]),
    _useState42 = _slicedToArray(_useState41, 2),
    reposts = _useState42[0],
    setReposts = _useState42[1];
  var _useState43 = useState([]),
    _useState44 = _slicedToArray(_useState43, 2),
    comments = _useState44[0],
    setComments = _useState44[1];
  var _useState45 = useState(true),
    _useState46 = _slicedToArray(_useState45, 2),
    loading = _useState46[0],
    setLoading = _useState46[1];
  var _useState47 = useState(""),
    _useState48 = _slicedToArray(_useState47, 2),
    error = _useState48[0],
    setError = _useState48[1];
  var loadPosts = useCallback(/*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee3() {
    var _yield$Promise$all, _yield$Promise$all2, postsResult, profilesResult, likesResult, favoritesResult, repostsResult, commentsResult, results, failed, profileMap;
    return _regeneratorRuntime().wrap(function _callee3$(_context3) {
      while (1) switch (_context3.prev = _context3.next) {
        case 0:
          setLoading(true);
          setError("");
          _context3.prev = 2;
          _context3.next = 5;
          return Promise.all([supabase.from("posts").select("*").eq("status", "published").eq("visibility", "public").order("created_at", {
            ascending: false
          }), supabase.from("profiles").select("*"), supabase.from("likes").select("*"), user !== null && user !== void 0 && user.id ? supabase.from("favorites").select("*").eq("user_id", user.id) : Promise.resolve({
            data: [],
            error: null
          }), supabase.from("reposts").select("*"), supabase.from("comments").select("*").order("created_at", {
            ascending: true
          })]);
        case 5:
          _yield$Promise$all = _context3.sent;
          _yield$Promise$all2 = _slicedToArray(_yield$Promise$all, 6);
          postsResult = _yield$Promise$all2[0];
          profilesResult = _yield$Promise$all2[1];
          likesResult = _yield$Promise$all2[2];
          favoritesResult = _yield$Promise$all2[3];
          repostsResult = _yield$Promise$all2[4];
          commentsResult = _yield$Promise$all2[5];
          results = [postsResult, profilesResult, likesResult, favoritesResult, repostsResult, commentsResult];
          failed = results.find(function (result) {
            return result.error;
          });
          if (!failed) {
            _context3.next = 17;
            break;
          }
          throw failed.error;
        case 17:
          profileMap = {};
          (profilesResult.data || []).forEach(function (profile) {
            profileMap[profile.id] = profile;
          });
          setPosts(postsResult.data || []);
          setProfiles(profileMap);
          setLikes(likesResult.data || []);
          setFavorites(favoritesResult.data || []);
          setReposts(repostsResult.data || []);
          setComments(commentsResult.data || []);
          _context3.next = 31;
          break;
        case 27:
          _context3.prev = 27;
          _context3.t0 = _context3["catch"](2);
          console.error("Loading posts error:", _context3.t0);
          setError(getErrorMessage(_context3.t0));
        case 31:
          _context3.prev = 31;
          setLoading(false);
          return _context3.finish(31);
        case 34:
        case "end":
          return _context3.stop();
      }
    }, _callee3, null, [[2, 27, 31, 34]]);
  })), [user === null || user === void 0 ? void 0 : user.id]);
  useEffect(function () {
    loadPosts();
  }, [loadPosts]);
  var getPostStats = useCallback(function (postId) {
    var postLikes = likes.filter(function (item) {
      return item.post_id === postId;
    });
    var postComments = comments.filter(function (item_0) {
      return item_0.post_id === postId;
    });
    var postReposts = reposts.filter(function (item_1) {
      return item_1.post_id === postId && item_1.is_visible !== false;
    });
    return {
      likes: postLikes.length,
      comments: postComments.length,
      reposts: postReposts.length,
      isLiked: postLikes.some(function (item_2) {
        return item_2.user_id === (user === null || user === void 0 ? void 0 : user.id);
      }),
      isSaved: favorites.some(function (item_3) {
        return item_3.post_id === postId && item_3.user_id === (user === null || user === void 0 ? void 0 : user.id);
      })
    };
  }, [likes, comments, reposts, favorites, user === null || user === void 0 ? void 0 : user.id]);
  var toggleLike = useCallback(/*#__PURE__*/function () {
    var _ref7 = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee4(post) {
      var existing, _yield$supabase$from$2, error_0, _yield$supabase$from$3, error_1;
      return _regeneratorRuntime().wrap(function _callee4$(_context4) {
        while (1) switch (_context4.prev = _context4.next) {
          case 0:
            if (user !== null && user !== void 0 && user.id) {
              _context4.next = 2;
              break;
            }
            return _context4.abrupt("return");
          case 2:
            existing = likes.find(function (item_4) {
              return item_4.post_id === post.id && item_4.user_id === user.id;
            });
            if (!existing) {
              _context4.next = 13;
              break;
            }
            _context4.next = 6;
            return supabase.from("likes")["delete"]().eq("id", existing.id).eq("user_id", user.id);
          case 6:
            _yield$supabase$from$2 = _context4.sent;
            error_0 = _yield$supabase$from$2.error;
            if (!error_0) {
              _context4.next = 11;
              break;
            }
            console.error("Unlike error:", error_0);
            return _context4.abrupt("return");
          case 11:
            _context4.next = 20;
            break;
          case 13:
            _context4.next = 15;
            return supabase.from("likes").insert({
              post_id: post.id,
              user_id: user.id
            });
          case 15:
            _yield$supabase$from$3 = _context4.sent;
            error_1 = _yield$supabase$from$3.error;
            if (!error_1) {
              _context4.next = 20;
              break;
            }
            console.error("Like error:", error_1);
            return _context4.abrupt("return");
          case 20:
            _context4.next = 22;
            return loadPosts();
          case 22:
          case "end":
            return _context4.stop();
        }
      }, _callee4);
    }));
    return function (_x3) {
      return _ref7.apply(this, arguments);
    };
  }(), [user === null || user === void 0 ? void 0 : user.id, likes, loadPosts]);
  var toggleFavorite = useCallback(/*#__PURE__*/function () {
    var _ref8 = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee5(post_0) {
      var existing_0, _yield$supabase$from$4, error_2, _yield$supabase$from$5, error_3;
      return _regeneratorRuntime().wrap(function _callee5$(_context5) {
        while (1) switch (_context5.prev = _context5.next) {
          case 0:
            if (user !== null && user !== void 0 && user.id) {
              _context5.next = 2;
              break;
            }
            return _context5.abrupt("return");
          case 2:
            existing_0 = favorites.find(function (item_5) {
              return item_5.post_id === post_0.id && item_5.user_id === user.id;
            });
            if (!existing_0) {
              _context5.next = 13;
              break;
            }
            _context5.next = 6;
            return supabase.from("favorites")["delete"]().eq("id", existing_0.id).eq("user_id", user.id);
          case 6:
            _yield$supabase$from$4 = _context5.sent;
            error_2 = _yield$supabase$from$4.error;
            if (!error_2) {
              _context5.next = 11;
              break;
            }
            console.error("Remove favorite error:", error_2);
            return _context5.abrupt("return");
          case 11:
            _context5.next = 20;
            break;
          case 13:
            _context5.next = 15;
            return supabase.from("favorites").insert({
              post_id: post_0.id,
              user_id: user.id
            });
          case 15:
            _yield$supabase$from$5 = _context5.sent;
            error_3 = _yield$supabase$from$5.error;
            if (!error_3) {
              _context5.next = 20;
              break;
            }
            console.error("Add favorite error:", error_3);
            return _context5.abrupt("return");
          case 20:
            _context5.next = 22;
            return loadPosts();
          case 22:
          case "end":
            return _context5.stop();
        }
      }, _callee5);
    }));
    return function (_x4) {
      return _ref8.apply(this, arguments);
    };
  }(), [user === null || user === void 0 ? void 0 : user.id, favorites, loadPosts]);
  var toggleRepost = useCallback(/*#__PURE__*/function () {
    var _ref9 = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee6(post_1) {
      var existing_1, _yield$supabase$from$6, error_4, _yield$supabase$from$7, error_5;
      return _regeneratorRuntime().wrap(function _callee6$(_context6) {
        while (1) switch (_context6.prev = _context6.next) {
          case 0:
            if (user !== null && user !== void 0 && user.id) {
              _context6.next = 2;
              break;
            }
            return _context6.abrupt("return");
          case 2:
            existing_1 = reposts.find(function (item_6) {
              return item_6.post_id === post_1.id && item_6.user_id === user.id;
            });
            if (!existing_1) {
              _context6.next = 13;
              break;
            }
            _context6.next = 6;
            return supabase.from("reposts")["delete"]().eq("id", existing_1.id).eq("user_id", user.id);
          case 6:
            _yield$supabase$from$6 = _context6.sent;
            error_4 = _yield$supabase$from$6.error;
            if (!error_4) {
              _context6.next = 11;
              break;
            }
            console.error("Remove repost error:", error_4);
            return _context6.abrupt("return");
          case 11:
            _context6.next = 20;
            break;
          case 13:
            _context6.next = 15;
            return supabase.from("reposts").insert({
              post_id: post_1.id,
              user_id: user.id,
              is_visible: true
            });
          case 15:
            _yield$supabase$from$7 = _context6.sent;
            error_5 = _yield$supabase$from$7.error;
            if (!error_5) {
              _context6.next = 20;
              break;
            }
            console.error("Repost error:", error_5);
            return _context6.abrupt("return");
          case 20:
            _context6.next = 22;
            return loadPosts();
          case 22:
          case "end":
            return _context6.stop();
        }
      }, _callee6);
    }));
    return function (_x5) {
      return _ref9.apply(this, arguments);
    };
  }(), [user === null || user === void 0 ? void 0 : user.id, reposts, loadPosts]);
  return {
    posts: posts,
    profiles: profiles,
    likes: likes,
    favorites: favorites,
    reposts: reposts,
    comments: comments,
    loading: loading,
    error: error,
    loadPosts: loadPosts,
    getPostStats: getPostStats,
    toggleLike: toggleLike,
    toggleFavorite: toggleFavorite,
    toggleRepost: toggleRepost
  };
}

/* =====================================
   نافذة التعليقات
===================================== */

function CommentsModal(_ref10) {
  var post = _ref10.post,
    user = _ref10.user,
    profiles = _ref10.profiles,
    comments = _ref10.comments,
    onClose = _ref10.onClose,
    onRefresh = _ref10.onRefresh;
  var _useState49 = useState(""),
    _useState50 = _slicedToArray(_useState49, 2),
    content = _useState50[0],
    setContent = _useState50[1];
  var _useState51 = useState(false),
    _useState52 = _slicedToArray(_useState51, 2),
    loading = _useState52[0],
    setLoading = _useState52[1];
  var _useState53 = useState(""),
    _useState54 = _slicedToArray(_useState53, 2),
    error = _useState54[0],
    setError = _useState54[1];
  var postComments = comments.filter(function (item) {
    return item.post_id === post.id && !item.parent_id;
  });
  function addComment(_x6) {
    return _addComment.apply(this, arguments);
  }
  function _addComment() {
    _addComment = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee7(event) {
      var _yield$supabase$from$8, insertError;
      return _regeneratorRuntime().wrap(function _callee7$(_context7) {
        while (1) switch (_context7.prev = _context7.next) {
          case 0:
            event.preventDefault();
            setError("");
            if (user !== null && user !== void 0 && user.id) {
              _context7.next = 5;
              break;
            }
            setError("سجّلي الدخول أولًا.");
            return _context7.abrupt("return");
          case 5:
            if (content.trim()) {
              _context7.next = 8;
              break;
            }
            setError("اكتبي تعليقك أولًا.");
            return _context7.abrupt("return");
          case 8:
            setLoading(true);
            _context7.prev = 9;
            _context7.next = 12;
            return supabase.from("comments").insert({
              post_id: post.id,
              user_id: user.id,
              content: content.trim(),
              parent_id: null
            });
          case 12:
            _yield$supabase$from$8 = _context7.sent;
            insertError = _yield$supabase$from$8.error;
            if (!insertError) {
              _context7.next = 16;
              break;
            }
            throw insertError;
          case 16:
            setContent("");
            if (!onRefresh) {
              _context7.next = 20;
              break;
            }
            _context7.next = 20;
            return onRefresh();
          case 20:
            _context7.next = 26;
            break;
          case 22:
            _context7.prev = 22;
            _context7.t0 = _context7["catch"](9);
            console.error("Comment error:", _context7.t0);
            setError(getErrorMessage(_context7.t0));
          case 26:
            _context7.prev = 26;
            setLoading(false);
            return _context7.finish(26);
          case 29:
          case "end":
            return _context7.stop();
        }
      }, _callee7, null, [[9, 22, 26, 29]]);
    }));
    return _addComment.apply(this, arguments);
  }
  return /*#__PURE__*/_jsx("div", {
    className: "midad-modal-backdrop",
    dir: "rtl",
    onClick: onClose,
    children: /*#__PURE__*/_jsxs("section", {
      className: "midad-comments-modal",
      onClick: function onClick(event_0) {
        return event_0.stopPropagation();
      },
      children: [/*#__PURE__*/_jsxs("header", {
        className: "midad-modal-header",
        children: [/*#__PURE__*/_jsx("h2", {
          children: "\u0627\u0644\u062A\u0639\u0644\u064A\u0642\u0627\u062A"
        }), /*#__PURE__*/_jsx("button", {
          type: "button",
          onClick: onClose,
          "aria-label": "\u0625\u063A\u0644\u0627\u0642",
          children: "\xD7"
        })]
      }), /*#__PURE__*/_jsx("div", {
        className: "midad-comments-list",
        children: postComments.length === 0 ? /*#__PURE__*/_jsx(EmptyState, {
          title: "\u0644\u0627 \u062A\u0648\u062C\u062F \u062A\u0639\u0644\u064A\u0642\u0627\u062A \u0628\u0639\u062F",
          description: "\u0643\u0648\u0646\u064A \u0623\u0648\u0644 \u0645\u0646 \u064A\u062A\u0631\u0643 \u0623\u062B\u0631\u064B\u0627 \u0647\u0646\u0627."
        }) : postComments.map(function (comment) {
          var profile = profiles[comment.user_id];
          return /*#__PURE__*/_jsxs("article", {
            className: "midad-comment",
            children: [/*#__PURE__*/_jsx(Avatar, {
              profile: profile,
              size: "small"
            }), /*#__PURE__*/_jsxs("div", {
              className: "midad-comment-body",
              children: [/*#__PURE__*/_jsx("strong", {
                children: getProfileName(profile)
              }), /*#__PURE__*/_jsx("p", {
                children: comment.content
              }), /*#__PURE__*/_jsx("span", {
                children: formatDate(comment.created_at)
              })]
            })]
          }, comment.id);
        })
      }), /*#__PURE__*/_jsxs("form", {
        className: "midad-comment-form",
        onSubmit: addComment,
        children: [/*#__PURE__*/_jsx("textarea", {
          value: content,
          onChange: function onChange(event_1) {
            return setContent(event_1.target.value);
          },
          placeholder: "\u0627\u062A\u0631\u0643\u064A \u062A\u0639\u0644\u064A\u0642\u064B\u0627...",
          rows: 3
        }), error && /*#__PURE__*/_jsx("div", {
          className: "midad-auth-error",
          children: error
        }), /*#__PURE__*/_jsx(MidadButton, {
          type: "submit",
          disabled: loading,
          children: loading ? "جارٍ الإرسال..." : "إرسال التعليق"
        })]
      })]
    })
  });
}

/* =====================================
   قائمة المنشورات
===================================== */

function PostsList(t0) {
  var $ = _c(32);
  var posts = t0.posts,
    user = t0.user,
    profiles = t0.profiles,
    getPostStats = t0.getPostStats,
    onLike = t0.onLike,
    onSave = t0.onSave,
    onRepost = t0.onRepost,
    onComment = t0.onComment,
    onEdit = t0.onEdit,
    onDelete = t0.onDelete,
    onOpenProfile = t0.onOpenProfile,
    onOpenPost = t0.onOpenPost,
    loading = t0.loading,
    error = t0.error,
    onRefresh = t0.onRefresh;
  if (loading) {
    var _t;
    if ($[0] === Symbol["for"]("react.memo_cache_sentinel")) {
      _t = /*#__PURE__*/_jsx(LoadingMessage, {
        text: "\u062C\u0627\u0631\u064D \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0643\u062A\u0627\u0628\u0627\u062A..."
      });
      $[0] = _t;
    } else {
      _t = $[0];
    }
    return _t;
  }
  if (error) {
    var _t2;
    if ($[1] !== error || $[2] !== onRefresh) {
      _t2 = /*#__PURE__*/_jsx(ErrorMessage, {
        message: error,
        onRetry: onRefresh
      });
      $[1] = error;
      $[2] = onRefresh;
      $[3] = _t2;
    } else {
      _t2 = $[3];
    }
    return _t2;
  }
  if (!(posts !== null && posts !== void 0 && posts.length)) {
    var _t3;
    if ($[4] === Symbol["for"]("react.memo_cache_sentinel")) {
      _t3 = /*#__PURE__*/_jsx(EmptyState, {
        title: "\u0627\u0644\u0645\u0633\u0627\u062D\u0629 \u0647\u0627\u062F\u0626\u0629 \u0627\u0644\u0622\u0646",
        description: "\u0644\u0645 \u062A\u064F\u0646\u0634\u0631 \u0643\u062A\u0627\u0628\u0627\u062A \u0647\u0646\u0627 \u0628\u0639\u062F."
      });
      $[4] = _t3;
    } else {
      _t3 = $[4];
    }
    return _t3;
  }
  var t1;
  if ($[5] !== getPostStats || $[6] !== onComment || $[7] !== onDelete || $[8] !== onEdit || $[9] !== onLike || $[10] !== onOpenPost || $[11] !== onOpenProfile || $[12] !== onRepost || $[13] !== onSave || $[14] !== posts || $[15] !== profiles || $[16] !== user) {
    var _t4;
    if ($[18] !== getPostStats || $[19] !== onComment || $[20] !== onDelete || $[21] !== onEdit || $[22] !== onLike || $[23] !== onOpenPost || $[24] !== onOpenProfile || $[25] !== onRepost || $[26] !== onSave || $[27] !== profiles || $[28] !== user) {
      _t4 = function _t4(post) {
        return /*#__PURE__*/_jsx(MidadPostCard, {
          post: post,
          user: user,
          profile: profiles[post.user_id],
          getPostStats: getPostStats,
          onLike: onLike,
          onSave: onSave,
          onRepost: onRepost,
          onComment: onComment,
          onEdit: onEdit,
          onDelete: onDelete,
          onOpenProfile: onOpenProfile,
          onOpenPost: onOpenPost
        }, post.id);
      };
      $[18] = getPostStats;
      $[19] = onComment;
      $[20] = onDelete;
      $[21] = onEdit;
      $[22] = onLike;
      $[23] = onOpenPost;
      $[24] = onOpenProfile;
      $[25] = onRepost;
      $[26] = onSave;
      $[27] = profiles;
      $[28] = user;
      $[29] = _t4;
    } else {
      _t4 = $[29];
    }
    t1 = posts.map(_t4);
    $[5] = getPostStats;
    $[6] = onComment;
    $[7] = onDelete;
    $[8] = onEdit;
    $[9] = onLike;
    $[10] = onOpenPost;
    $[11] = onOpenProfile;
    $[12] = onRepost;
    $[13] = onSave;
    $[14] = posts;
    $[15] = profiles;
    $[16] = user;
    $[17] = t1;
  } else {
    t1 = $[17];
  }
  var t2;
  if ($[30] !== t1) {
    t2 = /*#__PURE__*/_jsx("div", {
      className: "midad-posts-list",
      children: t1
    });
    $[30] = t1;
    $[31] = t2;
  } else {
    t2 = $[31];
  }
  return t2;
}
/* =====================================
 مِداد — الجزء الخامس
 الرئيسية ومساحتي والمجتمع وأثر وحسابي
===================================== */

/* =====================================
   1. الرئيسية
===================================== */

function HomeSection(t0) {
  var $ = _c(36);
  var user = t0.user,
    posts = t0.posts,
    profiles = t0.profiles,
    getPostStats = t0.getPostStats,
    onLike = t0.onLike,
    onSave = t0.onSave,
    onRepost = t0.onRepost,
    onComment = t0.onComment,
    onEdit = t0.onEdit,
    onDelete = t0.onDelete,
    onOpenProfile = t0.onOpenProfile,
    onOpenPost = t0.onOpenPost,
    onCreatePost = t0.onCreatePost,
    onRefresh = t0.onRefresh,
    loading = t0.loading,
    error = t0.error,
    t1 = t0.follows;
  var t2;
  if ($[0] !== t1) {
    t2 = t1 === undefined ? [] : t1;
    $[0] = t1;
    $[1] = t2;
  } else {
    t2 = $[1];
  }
  var follows = t2;
  var _useState55 = useState("latest"),
    _useState56 = _slicedToArray(_useState55, 2),
    tab = _useState56[0],
    setTab = _useState56[1];
  var t3;
  bb0: {
    if (tab === "following") {
      var _t5;
      if ($[2] !== follows || $[3] !== posts) {
        var followingIds = follows.map(_temp2);
        _t5 = posts.filter(function (post) {
          return followingIds.includes(post.user_id);
        });
        $[2] = follows;
        $[3] = posts;
        $[4] = _t5;
      } else {
        _t5 = $[4];
      }
      t3 = _t5;
      break bb0;
    }
    t3 = posts;
  }
  var visiblePosts = t3;
  var t4;
  if ($[5] !== onCreatePost) {
    t4 = /*#__PURE__*/_jsx(PageHeader, {
      title: "\u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629",
      subtitle: "\u0647\u0646\u0627 \u062A\u0644\u062A\u0642\u064A \u0627\u0644\u0643\u0644\u0645\u0627\u062A \u0628\u0623\u0635\u062D\u0627\u0628\u0647\u0627.",
      action: /*#__PURE__*/_jsx(MidadButton, {
        onClick: onCreatePost,
        children: "\u0627\u0643\u062A\u0628\u064A"
      })
    });
    $[5] = onCreatePost;
    $[6] = t4;
  } else {
    t4 = $[6];
  }
  var t5 = tab === "latest" ? "active" : "";
  var t6;
  if ($[7] === Symbol["for"]("react.memo_cache_sentinel")) {
    t6 = function t6() {
      return setTab("latest");
    };
    $[7] = t6;
  } else {
    t6 = $[7];
  }
  var t7;
  if ($[8] !== t5) {
    t7 = /*#__PURE__*/_jsx("button", {
      type: "button",
      className: t5,
      onClick: t6,
      children: "\u0627\u0644\u0623\u062D\u062F\u062B"
    });
    $[8] = t5;
    $[9] = t7;
  } else {
    t7 = $[9];
  }
  var t8 = tab === "following" ? "active" : "";
  var t9;
  if ($[10] === Symbol["for"]("react.memo_cache_sentinel")) {
    t9 = function t9() {
      return setTab("following");
    };
    $[10] = t9;
  } else {
    t9 = $[10];
  }
  var t10;
  if ($[11] !== t8) {
    t10 = /*#__PURE__*/_jsx("button", {
      type: "button",
      className: t8,
      onClick: t9,
      children: "\u0623\u062A\u0627\u0628\u0639\u0647\u0645"
    });
    $[11] = t8;
    $[12] = t10;
  } else {
    t10 = $[12];
  }
  var t11;
  if ($[13] !== t10 || $[14] !== t7) {
    t11 = /*#__PURE__*/_jsxs("div", {
      className: "midad-feed-tabs",
      children: [t7, t10]
    });
    $[13] = t10;
    $[14] = t7;
    $[15] = t11;
  } else {
    t11 = $[15];
  }
  var t12;
  if ($[16] !== error || $[17] !== getPostStats || $[18] !== loading || $[19] !== onComment || $[20] !== onDelete || $[21] !== onEdit || $[22] !== onLike || $[23] !== onOpenPost || $[24] !== onOpenProfile || $[25] !== onRefresh || $[26] !== onRepost || $[27] !== onSave || $[28] !== profiles || $[29] !== user || $[30] !== visiblePosts) {
    t12 = /*#__PURE__*/_jsx(PostsList, {
      posts: visiblePosts,
      user: user,
      profiles: profiles,
      getPostStats: getPostStats,
      onLike: onLike,
      onSave: onSave,
      onRepost: onRepost,
      onComment: onComment,
      onEdit: onEdit,
      onDelete: onDelete,
      onOpenProfile: onOpenProfile,
      onOpenPost: onOpenPost,
      loading: loading,
      error: error,
      onRefresh: onRefresh
    });
    $[16] = error;
    $[17] = getPostStats;
    $[18] = loading;
    $[19] = onComment;
    $[20] = onDelete;
    $[21] = onEdit;
    $[22] = onLike;
    $[23] = onOpenPost;
    $[24] = onOpenProfile;
    $[25] = onRefresh;
    $[26] = onRepost;
    $[27] = onSave;
    $[28] = profiles;
    $[29] = user;
    $[30] = visiblePosts;
    $[31] = t12;
  } else {
    t12 = $[31];
  }
  var t13;
  if ($[32] !== t11 || $[33] !== t12 || $[34] !== t4) {
    t13 = /*#__PURE__*/_jsxs("section", {
      className: "midad-section",
      dir: "rtl",
      children: [t4, t11, t12]
    });
    $[32] = t11;
    $[33] = t12;
    $[34] = t4;
    $[35] = t13;
  } else {
    t13 = $[35];
  }
  return t13;
}

/* =====================================
   2. مساحتي
===================================== */
function _temp2(item) {
  return item.following_id;
}
function MySpaceSectionCurrent(_ref11) {
  var user = _ref11.user,
    posts = _ref11.posts,
    profiles = _ref11.profiles,
    getPostStats = _ref11.getPostStats,
    onLike = _ref11.onLike,
    onSave = _ref11.onSave,
    onRepost = _ref11.onRepost,
    onComment = _ref11.onComment,
    onEdit = _ref11.onEdit,
    onDelete = _ref11.onDelete,
    onOpenProfile = _ref11.onOpenProfile,
    onOpenPost = _ref11.onOpenPost,
    onCreatePost = _ref11.onCreatePost;
  var _useState57 = useState("published"),
    _useState58 = _slicedToArray(_useState57, 2),
    tab = _useState58[0],
    setTab = _useState58[1];
  var _useState59 = useState([]),
    _useState60 = _slicedToArray(_useState59, 2),
    drafts = _useState60[0],
    setDrafts = _useState60[1];
  var _useState61 = useState(false),
    _useState62 = _slicedToArray(_useState61, 2),
    draftsLoading = _useState62[0],
    setDraftsLoading = _useState62[1];
  var _useState63 = useState(""),
    _useState64 = _slicedToArray(_useState63, 2),
    draftsError = _useState64[0],
    setDraftsError = _useState64[1];
  var _useState65 = useState([]),
    _useState66 = _slicedToArray(_useState65, 2),
    challenges = _useState66[0],
    setChallenges = _useState66[1];
  var _useState67 = useState({}),
    _useState68 = _slicedToArray(_useState67, 2),
    entries = _useState68[0],
    setEntries = _useState68[1];
  var _useState69 = useState({}),
    _useState70 = _slicedToArray(_useState69, 2),
    challengeTexts = _useState70[0],
    setChallengeTexts = _useState70[1];
  var _useState71 = useState({}),
    _useState72 = _slicedToArray(_useState71, 2),
    challengeVisibility = _useState72[0],
    setChallengeVisibility = _useState72[1];
  var _useState73 = useState(false),
    _useState74 = _slicedToArray(_useState73, 2),
    challengesLoading = _useState74[0],
    setChallengesLoading = _useState74[1];
  var _useState75 = useState(""),
    _useState76 = _slicedToArray(_useState75, 2),
    challengesError = _useState76[0],
    setChallengesError = _useState76[1];
  var _useState77 = useState(""),
    _useState78 = _slicedToArray(_useState77, 2),
    savingChallenge = _useState78[0],
    setSavingChallenge = _useState78[1];
  var myPosts = posts.filter(function (post) {
    return post.user_id === (user === null || user === void 0 ? void 0 : user.id);
  });
  var loadDrafts = useCallback(/*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee8() {
    var _yield$supabase$from$9, data, error;
    return _regeneratorRuntime().wrap(function _callee8$(_context8) {
      while (1) switch (_context8.prev = _context8.next) {
        case 0:
          if (user !== null && user !== void 0 && user.id) {
            _context8.next = 2;
            break;
          }
          return _context8.abrupt("return");
        case 2:
          setDraftsLoading(true);
          setDraftsError("");
          _context8.prev = 4;
          _context8.next = 7;
          return supabase.from("posts").select("*").eq("user_id", user.id).eq("status", "draft").order("updated_at", {
            ascending: false
          });
        case 7:
          _yield$supabase$from$9 = _context8.sent;
          data = _yield$supabase$from$9.data;
          error = _yield$supabase$from$9.error;
          if (!error) {
            _context8.next = 12;
            break;
          }
          throw error;
        case 12:
          setDrafts(data || []);
          _context8.next = 19;
          break;
        case 15:
          _context8.prev = 15;
          _context8.t0 = _context8["catch"](4);
          console.error("Drafts loading error:", _context8.t0);
          setDraftsError(getErrorMessage(_context8.t0));
        case 19:
          _context8.prev = 19;
          setDraftsLoading(false);
          return _context8.finish(19);
        case 22:
        case "end":
          return _context8.stop();
      }
    }, _callee8, null, [[4, 15, 19, 22]]);
  })), [user === null || user === void 0 ? void 0 : user.id]);
  var loadChallenges = useCallback(/*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee9() {
    var _yield$supabase$from$10, challengeData, challengeError, loadedChallenges, _yield$supabase$from$11, entryData, entryError, entryMap, textMap, visibilityMap;
    return _regeneratorRuntime().wrap(function _callee9$(_context9) {
      while (1) switch (_context9.prev = _context9.next) {
        case 0:
          if (user !== null && user !== void 0 && user.id) {
            _context9.next = 2;
            break;
          }
          return _context9.abrupt("return");
        case 2:
          setChallengesLoading(true);
          setChallengesError("");
          _context9.prev = 4;
          _context9.next = 7;
          return supabase.from("writing_challenges").select("*").order("starts_at", {
            ascending: false
          });
        case 7:
          _yield$supabase$from$10 = _context9.sent;
          challengeData = _yield$supabase$from$10.data;
          challengeError = _yield$supabase$from$10.error;
          if (!challengeError) {
            _context9.next = 12;
            break;
          }
          throw challengeError;
        case 12:
          loadedChallenges = challengeData || [];
          setChallenges(loadedChallenges);
          if (loadedChallenges.length) {
            _context9.next = 19;
            break;
          }
          setEntries({});
          setChallengeTexts({});
          setChallengeVisibility({});
          return _context9.abrupt("return");
        case 19:
          _context9.next = 21;
          return supabase.from("challenge_entries").select("*").eq("user_id", user.id);
        case 21:
          _yield$supabase$from$11 = _context9.sent;
          entryData = _yield$supabase$from$11.data;
          entryError = _yield$supabase$from$11.error;
          if (!entryError) {
            _context9.next = 26;
            break;
          }
          throw entryError;
        case 26:
          entryMap = {};
          textMap = {};
          visibilityMap = {};
          (entryData || []).forEach(function (entry) {
            entryMap[entry.challenge_id] = entry;
            textMap[entry.challenge_id] = entry.content;
            visibilityMap[entry.challenge_id] = entry.visibility;
          });
          setEntries(entryMap);
          setChallengeTexts(textMap);
          setChallengeVisibility(visibilityMap);
          _context9.next = 39;
          break;
        case 35:
          _context9.prev = 35;
          _context9.t0 = _context9["catch"](4);
          console.error("Challenges loading error:", _context9.t0);
          setChallengesError(getErrorMessage(_context9.t0));
        case 39:
          _context9.prev = 39;
          setChallengesLoading(false);
          return _context9.finish(39);
        case 42:
        case "end":
          return _context9.stop();
      }
    }, _callee9, null, [[4, 35, 39, 42]]);
  })), [user === null || user === void 0 ? void 0 : user.id]);
  useEffect(function () {
    loadDrafts();
    loadChallenges();
  }, [loadDrafts, loadChallenges]);
  function deleteDraft(_x7) {
    return _deleteDraft.apply(this, arguments);
  }
  function _deleteDraft() {
    _deleteDraft = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee10(draft) {
      var confirmed, _yield$supabase$from$12, error_0;
      return _regeneratorRuntime().wrap(function _callee10$(_context10) {
        while (1) switch (_context10.prev = _context10.next) {
          case 0:
            confirmed = window.confirm("هل تريدين حذف هذه المسودة نهائيًا؟");
            if (confirmed) {
              _context10.next = 3;
              break;
            }
            return _context10.abrupt("return");
          case 3:
            setDraftsError("");
            _context10.next = 6;
            return supabase.from("posts")["delete"]().eq("id", draft.id).eq("user_id", user.id).eq("status", "draft");
          case 6:
            _yield$supabase$from$12 = _context10.sent;
            error_0 = _yield$supabase$from$12.error;
            if (!error_0) {
              _context10.next = 11;
              break;
            }
            setDraftsError(getErrorMessage(error_0));
            return _context10.abrupt("return");
          case 11:
            _context10.next = 13;
            return loadDrafts();
          case 13:
          case "end":
            return _context10.stop();
        }
      }, _callee10);
    }));
    return _deleteDraft.apply(this, arguments);
  }
  function saveChallenge(_x8) {
    return _saveChallenge.apply(this, arguments);
  }
  function _saveChallenge() {
    _saveChallenge = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee11(challenge) {
      var content, existingEntry, entryData_0, result;
      return _regeneratorRuntime().wrap(function _callee11$(_context11) {
        while (1) switch (_context11.prev = _context11.next) {
          case 0:
            content = String(challengeTexts[challenge.id] || "").trim();
            if (content) {
              _context11.next = 4;
              break;
            }
            setChallengesError("اكتبي مشاركتك قبل حفظها.");
            return _context11.abrupt("return");
          case 4:
            setSavingChallenge(challenge.id);
            setChallengesError("");
            _context11.prev = 6;
            existingEntry = entries[challenge.id];
            entryData_0 = {
              challenge_id: challenge.id,
              user_id: user.id,
              content: content,
              visibility: challengeVisibility[challenge.id] || "private",
              updated_at: new Date().toISOString()
            };
            if (!(existingEntry !== null && existingEntry !== void 0 && existingEntry.id)) {
              _context11.next = 15;
              break;
            }
            _context11.next = 12;
            return supabase.from("challenge_entries").update(entryData_0).eq("id", existingEntry.id).eq("user_id", user.id).select().single();
          case 12:
            result = _context11.sent;
            _context11.next = 18;
            break;
          case 15:
            _context11.next = 17;
            return supabase.from("challenge_entries").insert(entryData_0).select().single();
          case 17:
            result = _context11.sent;
          case 18:
            if (!result.error) {
              _context11.next = 20;
              break;
            }
            throw result.error;
          case 20:
            setEntries(function (current) {
              return _objectSpread(_objectSpread({}, current), {}, _defineProperty({}, challenge.id, result.data));
            });
            setChallengeTexts(function (current_0) {
              return _objectSpread(_objectSpread({}, current_0), {}, _defineProperty({}, challenge.id, result.data.content));
            });
            setChallengesError("");
            window.alert("تم حفظ مشاركتك في التحدي.");
            _context11.next = 30;
            break;
          case 26:
            _context11.prev = 26;
            _context11.t0 = _context11["catch"](6);
            console.error("Challenge saving error:", _context11.t0);
            setChallengesError(getErrorMessage(_context11.t0));
          case 30:
            _context11.prev = 30;
            setSavingChallenge("");
            return _context11.finish(30);
          case 33:
          case "end":
            return _context11.stop();
        }
      }, _callee11, null, [[6, 26, 30, 33]]);
    }));
    return _saveChallenge.apply(this, arguments);
  }
  function getChallengeStatus(challenge_0) {
    var now = Date.now();
    var start = new Date(challenge_0.starts_at).getTime();
    var end = new Date(challenge_0.ends_at).getTime();
    if (!challenge_0.is_active) {
      return "غير مفعّل";
    }
    if (now < start) {
      return "قريبًا";
    }
    if (now > end) {
      return "انتهى";
    }
    return "متاح للمشاركة";
  }
  var activeChallenges = challenges.filter(function (challenge_1) {
    return getChallengeStatus(challenge_1) === "متاح للمشاركة";
  });
  return /*#__PURE__*/_jsxs("section", {
    className: "midad-section",
    dir: "rtl",
    children: [/*#__PURE__*/_jsx(PageHeader, {
      title: "\u0645\u0633\u0627\u062D\u062A\u064A",
      subtitle: "\u0643\u0644 \u0645\u0627 \u0643\u062A\u0628\u062A\u0647 \u064A\u0628\u062F\u0623 \u0645\u0646 \u0647\u0646\u0627.",
      action: /*#__PURE__*/_jsx(MidadButton, {
        onClick: onCreatePost,
        children: "\u0643\u062A\u0627\u0628\u0629 \u062C\u062F\u064A\u062F\u0629"
      })
    }), /*#__PURE__*/_jsxs("div", {
      className: "midad-feed-tabs",
      children: [/*#__PURE__*/_jsx("button", {
        type: "button",
        className: tab === "published" ? "active" : "",
        onClick: function onClick() {
          return setTab("published");
        },
        children: "\u0645\u0646\u0634\u0648\u0631\u0627\u062A\u064A"
      }), /*#__PURE__*/_jsx("button", {
        type: "button",
        className: tab === "drafts" ? "active" : "",
        onClick: function onClick() {
          setTab("drafts");
          loadDrafts();
        },
        children: "\u0645\u0633\u0648\u062F\u0627\u062A\u064A"
      }), /*#__PURE__*/_jsx("button", {
        type: "button",
        className: tab === "challenges" ? "active" : "",
        onClick: function onClick() {
          setTab("challenges");
          loadChallenges();
        },
        children: "\u062A\u062D\u062F\u0651\u064A \u0627\u0644\u0643\u062A\u0627\u0628\u0629"
      })]
    }), tab === "published" && /*#__PURE__*/_jsx(PostsList, {
      posts: myPosts,
      user: user,
      profiles: profiles,
      getPostStats: getPostStats,
      onLike: onLike,
      onSave: onSave,
      onRepost: onRepost,
      onComment: onComment,
      onEdit: onEdit,
      onDelete: onDelete,
      onOpenProfile: onOpenProfile,
      onOpenPost: onOpenPost
    }), tab === "drafts" && /*#__PURE__*/_jsxs("div", {
      className: "midad-posts-list",
      children: [draftsError && /*#__PURE__*/_jsx(ErrorMessage, {
        message: draftsError,
        onRetry: loadDrafts
      }), draftsLoading ? /*#__PURE__*/_jsx(LoadingMessage, {
        text: "\u062C\u0627\u0631\u064D \u062A\u062D\u0645\u064A\u0644 \u0645\u0633\u0648\u062F\u0627\u062A\u0643..."
      }) : drafts.length === 0 ? /*#__PURE__*/_jsx(EmptyState, {
        title: "\u0645\u0633\u0627\u062D\u062A\u0643 \u062A\u0646\u062A\u0638\u0631 \u0643\u0644\u0645\u0627\u062A\u0643",
        description: "\u0627\u062D\u0641\u0638\u064A \u0645\u0627 \u062A\u0643\u062A\u0628\u064A\u0646\u0647 \u0643\u0645\u0633\u0648\u062F\u0629\u060C \u0648\u0639\u0648\u062F\u064A \u0625\u0644\u064A\u0647 \u0645\u062A\u0649 \u0623\u0631\u062F\u062A\u0650.",
        action: "\u0643\u062A\u0627\u0628\u0629 \u062C\u062F\u064A\u062F\u0629",
        onAction: onCreatePost
      }) : drafts.map(function (draft_0) {
        return /*#__PURE__*/_jsxs("article", {
          className: "midad-post-card",
          children: [/*#__PURE__*/_jsxs("div", {
            className: "midad-post-top",
            children: [/*#__PURE__*/_jsxs("div", {
              children: [/*#__PURE__*/_jsx("strong", {
                children: draft_0.title || "مسودة بلا عنوان"
              }), /*#__PURE__*/_jsxs("p", {
                className: "midad-post-meta",
                children: ["\u0645\u0633\u0648\u062F\u0629 \xB7 \u0622\u062E\u0631 \u062A\u0639\u062F\u064A\u0644 ", formatDate(draft_0.updated_at)]
              })]
            }), /*#__PURE__*/_jsx("span", {
              className: "midad-athar-star",
              children: "\u2727"
            })]
          }), /*#__PURE__*/_jsx("p", {
            className: "midad-post-content",
            children: draft_0.content.length > 260 ? "".concat(draft_0.content.slice(0, 260), "\u2026") : draft_0.content
          }), /*#__PURE__*/_jsxs("div", {
            className: "midad-athar-actions",
            children: [/*#__PURE__*/_jsx("button", {
              type: "button",
              onClick: function onClick() {
                return onEdit(draft_0);
              },
              children: "\u0645\u062A\u0627\u0628\u0639\u0629 \u0627\u0644\u0643\u062A\u0627\u0628\u0629"
            }), /*#__PURE__*/_jsx("button", {
              type: "button",
              onClick: function onClick() {
                return deleteDraft(draft_0);
              },
              children: "\u062D\u0630\u0641 \u0627\u0644\u0645\u0633\u0648\u062F\u0629"
            })]
          })]
        }, draft_0.id);
      })]
    }), tab === "challenges" && /*#__PURE__*/_jsxs("div", {
      className: "midad-posts-list",
      children: [/*#__PURE__*/_jsxs("div", {
        className: "midad-post-card",
        children: [/*#__PURE__*/_jsxs("div", {
          className: "midad-post-top",
          children: [/*#__PURE__*/_jsxs("div", {
            children: [/*#__PURE__*/_jsx("h3", {
              className: "midad-post-title",
              children: "\u062A\u062D\u062F\u0651\u064A \u0627\u0644\u0643\u062A\u0627\u0628\u0629"
            }), /*#__PURE__*/_jsx("p", {
              className: "midad-post-meta",
              children: "\u0645\u0633\u0627\u062D\u0629 \u0644\u062A\u062C\u0631\u0628\u0629 \u0623\u0641\u0643\u0627\u0631 \u062C\u062F\u064A\u062F\u0629 \u0648\u062A\u0648\u0633\u064A\u0639 \u0623\u0641\u0642 \u0627\u0644\u0643\u062A\u0627\u0628\u0629."
            })]
          }), /*#__PURE__*/_jsx("span", {
            className: "midad-athar-star",
            children: "\u2727"
          })]
        }), /*#__PURE__*/_jsx("p", {
          className: "midad-post-content",
          children: activeChallenges.length ? "\u0644\u062F\u064A\u0643 ".concat(activeChallenges.length.toLocaleString("ar-SA"), " \u062A\u062D\u062F\u0651\u064D \u0645\u062A\u0627\u062D \u0644\u0644\u0645\u0634\u0627\u0631\u0643\u0629.") : "ستجدين هنا التحديات المتاحة عندما تُضاف إلى مِداد."
        })]
      }), challengesError && /*#__PURE__*/_jsx(ErrorMessage, {
        message: challengesError,
        onRetry: loadChallenges
      }), challengesLoading ? /*#__PURE__*/_jsx(LoadingMessage, {
        text: "\u062C\u0627\u0631\u064D \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u062A\u062D\u062F\u064A\u0627\u062A..."
      }) : challenges.length === 0 ? /*#__PURE__*/_jsx(EmptyState, {
        title: "\u0644\u0627 \u062A\u0648\u062C\u062F \u062A\u062D\u062F\u064A\u0627\u062A \u062D\u0627\u0644\u064A\u064B\u0627",
        description: "\u0633\u062A\u0638\u0647\u0631 \u0627\u0644\u062A\u062D\u062F\u064A\u0627\u062A \u0647\u0646\u0627 \u0639\u0646\u062F\u0645\u0627 \u062A\u0636\u064A\u0641\u0647\u0627 \u0625\u062F\u0627\u0631\u0629 \u0645\u0650\u062F\u0627\u062F."
      }) : challenges.map(function (challenge_2) {
        var status = getChallengeStatus(challenge_2);
        var entry_0 = entries[challenge_2.id];
        var isAvailable = status === "متاح للمشاركة";
        return /*#__PURE__*/_jsxs("article", {
          className: "midad-post-card",
          children: [/*#__PURE__*/_jsxs("div", {
            className: "midad-post-top",
            children: [/*#__PURE__*/_jsxs("div", {
              children: [/*#__PURE__*/_jsx("h3", {
                className: "midad-post-title",
                children: challenge_2.title
              }), /*#__PURE__*/_jsxs("p", {
                className: "midad-post-meta",
                children: [challenge_2.challenge_type || "تحدّي كتابة", " · ", status]
              })]
            }), /*#__PURE__*/_jsx("span", {
              className: "midad-athar-star",
              children: "\u2727"
            })]
          }), /*#__PURE__*/_jsx("p", {
            className: "midad-post-content",
            children: challenge_2.prompt
          }), /*#__PURE__*/_jsxs("p", {
            className: "midad-post-meta",
            children: ["\u064A\u0628\u062F\u0623: ", formatDate(challenge_2.starts_at), " · ", "\u064A\u0646\u062A\u0647\u064A: ", formatDate(challenge_2.ends_at)]
          }), entry_0 && /*#__PURE__*/_jsx("p", {
            className: "midad-post-meta",
            children: "\u0644\u062F\u064A\u0643 \u0645\u0634\u0627\u0631\u0643\u0629 \u0645\u062D\u0641\u0648\u0638\u0629 \u0641\u064A \u0647\u0630\u0627 \u0627\u0644\u062A\u062D\u062F\u064A."
          }), isAvailable && /*#__PURE__*/_jsxs(_Fragment, {
            children: [/*#__PURE__*/_jsxs("label", {
              className: "midad-field",
              children: [/*#__PURE__*/_jsx("span", {
                children: "\u0645\u0634\u0627\u0631\u0643\u062A\u0643 \u0641\u064A \u0627\u0644\u062A\u062D\u062F\u064A"
              }), /*#__PURE__*/_jsx("textarea", {
                className: "midad-composer-content",
                rows: 8,
                value: challengeTexts[challenge_2.id] || "",
                onChange: function onChange(event) {
                  return setChallengeTexts(function (current_1) {
                    return _objectSpread(_objectSpread({}, current_1), {}, _defineProperty({}, challenge_2.id, event.target.value));
                  });
                },
                placeholder: "\u0627\u0643\u062A\u0628\u064A \u0645\u0634\u0627\u0631\u0643\u062A\u0643 \u0647\u0646\u0627..."
              })]
            }), /*#__PURE__*/_jsxs("label", {
              className: "midad-field",
              children: [/*#__PURE__*/_jsx("span", {
                children: "\u062E\u0635\u0648\u0635\u064A\u0629 \u0627\u0644\u0645\u0634\u0627\u0631\u0643\u0629"
              }), /*#__PURE__*/_jsxs("select", {
                value: challengeVisibility[challenge_2.id] || "private",
                onChange: function onChange(event_0) {
                  return setChallengeVisibility(function (current_2) {
                    return _objectSpread(_objectSpread({}, current_2), {}, _defineProperty({}, challenge_2.id, event_0.target.value));
                  });
                },
                children: [/*#__PURE__*/_jsx("option", {
                  value: "private",
                  children: "\u062E\u0627\u0635\u0629 \u0628\u064A"
                }), /*#__PURE__*/_jsx("option", {
                  value: "public",
                  children: "\u0639\u0627\u0645\u0629"
                })]
              })]
            }), /*#__PURE__*/_jsx("div", {
              className: "midad-athar-actions",
              children: /*#__PURE__*/_jsx("button", {
                type: "button",
                disabled: savingChallenge === challenge_2.id,
                onClick: function onClick() {
                  return saveChallenge(challenge_2);
                },
                children: savingChallenge === challenge_2.id ? "جارٍ الحفظ..." : entry_0 ? "تحديث المشاركة" : "حفظ المشاركة"
              })
            })]
          }), !isAvailable && entry_0 && /*#__PURE__*/_jsx("p", {
            className: "midad-post-meta",
            children: "\u0645\u0634\u0627\u0631\u0643\u062A\u0643 \u0645\u062D\u0641\u0648\u0638\u0629\u060C \u0648\u064A\u0645\u0643\u0646\u0643 \u0627\u0644\u0627\u0637\u0644\u0627\u0639 \u0639\u0644\u064A\u0647\u0627 \u0647\u0646\u0627."
          })]
        }, challenge_2.id);
      })]
    })]
  });
}

/* =====================================
   3. المجتمع
===================================== */

function CommunitySection(t0) {
  var $ = _c(35);
  var user = t0.user,
    posts = t0.posts,
    profiles = t0.profiles,
    getPostStats = t0.getPostStats,
    onLike = t0.onLike,
    onSave = t0.onSave,
    onRepost = t0.onRepost,
    onComment = t0.onComment,
    onEdit = t0.onEdit,
    onDelete = t0.onDelete,
    onOpenProfile = t0.onOpenProfile,
    onOpenPost = t0.onOpenPost;
  var _useState79 = useState(""),
    _useState80 = _slicedToArray(_useState79, 2),
    search = _useState80[0],
    setSearch = _useState80[1];
  var _useState81 = useState("all"),
    _useState82 = _slicedToArray(_useState81, 2),
    type = _useState82[0],
    setType = _useState82[1];
  var t1;
  if ($[0] !== posts || $[1] !== profiles || $[2] !== search || $[3] !== type) {
    var query = search.trim().toLowerCase();
    t1 = posts.filter(function (post) {
      var matchesType = type === "all" || post.type === type;
      var author = getProfileName(profiles[post.user_id]).toLowerCase();
      var matchesSearch = !query || String(post.title || "").toLowerCase().includes(query) || String(post.content || "").toLowerCase().includes(query) || author.includes(query);
      return matchesType && matchesSearch;
    });
    $[0] = posts;
    $[1] = profiles;
    $[2] = search;
    $[3] = type;
    $[4] = t1;
  } else {
    t1 = $[4];
  }
  var filteredPosts = t1;
  var t2;
  if ($[5] === Symbol["for"]("react.memo_cache_sentinel")) {
    t2 = /*#__PURE__*/_jsx(PageHeader, {
      title: "\u0627\u0644\u0645\u062C\u062A\u0645\u0639",
      subtitle: "\u0627\u0643\u062A\u0634\u0641\u064A \u0643\u062A\u0627\u0628\u0627\u062A \u0627\u0644\u0623\u0639\u0636\u0627\u0621."
    });
    $[5] = t2;
  } else {
    t2 = $[5];
  }
  var t3;
  if ($[6] === Symbol["for"]("react.memo_cache_sentinel")) {
    t3 = /*#__PURE__*/_jsx("span", {
      children: "\u2315"
    });
    $[6] = t3;
  } else {
    t3 = $[6];
  }
  var t4;
  if ($[7] === Symbol["for"]("react.memo_cache_sentinel")) {
    t4 = function t4(event) {
      return setSearch(event.target.value);
    };
    $[7] = t4;
  } else {
    t4 = $[7];
  }
  var t5;
  if ($[8] !== search) {
    t5 = /*#__PURE__*/_jsxs("div", {
      className: "midad-community-search",
      children: [t3, /*#__PURE__*/_jsx("input", {
        type: "search",
        value: search,
        onChange: t4,
        placeholder: "\u0627\u0628\u062D\u062B\u064A \u0639\u0646 \u0643\u062A\u0627\u0628\u0629 \u0623\u0648 \u0643\u0627\u062A\u0628..."
      })]
    });
    $[8] = search;
    $[9] = t5;
  } else {
    t5 = $[9];
  }
  var t6 = type === "all" ? "active" : "";
  var t7;
  if ($[10] === Symbol["for"]("react.memo_cache_sentinel")) {
    t7 = function t7() {
      return setType("all");
    };
    $[10] = t7;
  } else {
    t7 = $[10];
  }
  var t8;
  if ($[11] !== t6) {
    t8 = /*#__PURE__*/_jsx("button", {
      type: "button",
      className: t6,
      onClick: t7,
      children: "\u0627\u0644\u0643\u0644"
    });
    $[11] = t6;
    $[12] = t8;
  } else {
    t8 = $[12];
  }
  var t9;
  if ($[13] !== type) {
    t9 = WRITING_TYPES.map(function (item) {
      return /*#__PURE__*/_jsx("button", {
        type: "button",
        className: type === item.value ? "active" : "",
        onClick: function onClick() {
          return setType(item.value);
        },
        children: item.label
      }, item.value);
    });
    $[13] = type;
    $[14] = t9;
  } else {
    t9 = $[14];
  }
  var t10;
  if ($[15] !== t8 || $[16] !== t9) {
    t10 = /*#__PURE__*/_jsxs("div", {
      className: "midad-type-filters",
      children: [t8, t9]
    });
    $[15] = t8;
    $[16] = t9;
    $[17] = t10;
  } else {
    t10 = $[17];
  }
  var t11;
  if ($[18] !== filteredPosts || $[19] !== getPostStats || $[20] !== onComment || $[21] !== onDelete || $[22] !== onEdit || $[23] !== onLike || $[24] !== onOpenPost || $[25] !== onOpenProfile || $[26] !== onRepost || $[27] !== onSave || $[28] !== profiles || $[29] !== user) {
    t11 = /*#__PURE__*/_jsx(PostsList, {
      posts: filteredPosts,
      user: user,
      profiles: profiles,
      getPostStats: getPostStats,
      onLike: onLike,
      onSave: onSave,
      onRepost: onRepost,
      onComment: onComment,
      onEdit: onEdit,
      onDelete: onDelete,
      onOpenProfile: onOpenProfile,
      onOpenPost: onOpenPost
    });
    $[18] = filteredPosts;
    $[19] = getPostStats;
    $[20] = onComment;
    $[21] = onDelete;
    $[22] = onEdit;
    $[23] = onLike;
    $[24] = onOpenPost;
    $[25] = onOpenProfile;
    $[26] = onRepost;
    $[27] = onSave;
    $[28] = profiles;
    $[29] = user;
    $[30] = t11;
  } else {
    t11 = $[30];
  }
  var t12;
  if ($[31] !== t10 || $[32] !== t11 || $[33] !== t5) {
    t12 = /*#__PURE__*/_jsxs("section", {
      className: "midad-section",
      dir: "rtl",
      children: [t2, t5, t10, t11]
    });
    $[31] = t10;
    $[32] = t11;
    $[33] = t5;
    $[34] = t12;
  } else {
    t12 = $[34];
  }
  return t12;
}

/* =====================================
   4. أثر
===================================== */

function AtharSection(_ref14) {
  var user = _ref14.user,
    onOpenProfile = _ref14.onOpenProfile,
    onEdit = _ref14.onEdit;
  var _useState83 = useState([]),
    _useState84 = _slicedToArray(_useState83, 2),
    entries = _useState84[0],
    setEntries = _useState84[1];
  var _useState85 = useState({}),
    _useState86 = _slicedToArray(_useState85, 2),
    profiles = _useState86[0],
    setProfiles = _useState86[1];
  var _useState87 = useState(true),
    _useState88 = _slicedToArray(_useState87, 2),
    loading = _useState88[0],
    setLoading = _useState88[1];
  var _useState89 = useState(""),
    _useState90 = _slicedToArray(_useState89, 2),
    error = _useState90[0],
    setError = _useState90[1];
  var loadAthar = useCallback(/*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee12() {
    var _yield$supabase$from$13, data, entriesError, postIds, loadedPosts, _yield$supabase$from$14, postsData, postsError, userIds, profileMap, _yield$supabase$from$15, profileData, profileError, postMap;
    return _regeneratorRuntime().wrap(function _callee12$(_context12) {
      while (1) switch (_context12.prev = _context12.next) {
        case 0:
          if (user !== null && user !== void 0 && user.id) {
            _context12.next = 2;
            break;
          }
          return _context12.abrupt("return");
        case 2:
          setLoading(true);
          setError("");
          _context12.prev = 4;
          _context12.next = 7;
          return supabase.from("athar_entries").select("*").eq("user_id", user.id).order("created_at", {
            ascending: false
          });
        case 7:
          _yield$supabase$from$13 = _context12.sent;
          data = _yield$supabase$from$13.data;
          entriesError = _yield$supabase$from$13.error;
          if (!entriesError) {
            _context12.next = 12;
            break;
          }
          throw entriesError;
        case 12:
          postIds = (data || []).map(function (entry) {
            return entry.post_id;
          });
          loadedPosts = [];
          if (!postIds.length) {
            _context12.next = 23;
            break;
          }
          _context12.next = 17;
          return supabase.from("posts").select("*")["in"]("id", postIds);
        case 17:
          _yield$supabase$from$14 = _context12.sent;
          postsData = _yield$supabase$from$14.data;
          postsError = _yield$supabase$from$14.error;
          if (!postsError) {
            _context12.next = 22;
            break;
          }
          throw postsError;
        case 22:
          loadedPosts = postsData || [];
        case 23:
          userIds = _toConsumableArray(new Set(loadedPosts.map(function (post) {
            return post.user_id;
          })));
          profileMap = {};
          if (!userIds.length) {
            _context12.next = 34;
            break;
          }
          _context12.next = 28;
          return supabase.from("profiles").select("*")["in"]("id", userIds);
        case 28:
          _yield$supabase$from$15 = _context12.sent;
          profileData = _yield$supabase$from$15.data;
          profileError = _yield$supabase$from$15.error;
          if (!profileError) {
            _context12.next = 33;
            break;
          }
          throw profileError;
        case 33:
          (profileData || []).forEach(function (profile) {
            profileMap[profile.id] = profile;
          });
        case 34:
          postMap = {};
          loadedPosts.forEach(function (post_0) {
            postMap[post_0.id] = post_0;
          });
          setProfiles(profileMap);
          setEntries((data || []).map(function (entry_0) {
            return _objectSpread(_objectSpread({}, entry_0), {}, {
              post: postMap[entry_0.post_id]
            });
          }).filter(function (entry_1) {
            return entry_1.post;
          }));
          _context12.next = 44;
          break;
        case 40:
          _context12.prev = 40;
          _context12.t0 = _context12["catch"](4);
          console.error("Athar loading error:", _context12.t0);
          setError(getErrorMessage(_context12.t0));
        case 44:
          _context12.prev = 44;
          setLoading(false);
          return _context12.finish(44);
        case 47:
        case "end":
          return _context12.stop();
      }
    }, _callee12, null, [[4, 40, 44, 47]]);
  })), [user === null || user === void 0 ? void 0 : user.id]);
  useEffect(function () {
    loadAthar();
  }, [loadAthar]);
  function toggleVisibility(_x9) {
    return _toggleVisibility.apply(this, arguments);
  }
  function _toggleVisibility() {
    _toggleVisibility = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee13(entry_2) {
      var _yield$supabase$from$16, error_0;
      return _regeneratorRuntime().wrap(function _callee13$(_context13) {
        while (1) switch (_context13.prev = _context13.next) {
          case 0:
            _context13.next = 2;
            return supabase.from("athar_entries").update({
              is_public: !entry_2.is_public
            }).eq("id", entry_2.id).eq("user_id", user.id);
          case 2:
            _yield$supabase$from$16 = _context13.sent;
            error_0 = _yield$supabase$from$16.error;
            if (!error_0) {
              _context13.next = 7;
              break;
            }
            setError(getErrorMessage(error_0));
            return _context13.abrupt("return");
          case 7:
            _context13.next = 9;
            return loadAthar();
          case 9:
          case "end":
            return _context13.stop();
        }
      }, _callee13);
    }));
    return _toggleVisibility.apply(this, arguments);
  }
  function removeEntry(_x10) {
    return _removeEntry.apply(this, arguments);
  }
  function _removeEntry() {
    _removeEntry = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee14(entry_3) {
      var confirmed, _yield$supabase$from$17, error_1;
      return _regeneratorRuntime().wrap(function _callee14$(_context14) {
        while (1) switch (_context14.prev = _context14.next) {
          case 0:
            confirmed = window.confirm("هل تريدين إزالة هذه الكتابة من أثر؟");
            if (confirmed) {
              _context14.next = 3;
              break;
            }
            return _context14.abrupt("return");
          case 3:
            _context14.next = 5;
            return supabase.from("athar_entries")["delete"]().eq("id", entry_3.id).eq("user_id", user.id);
          case 5:
            _yield$supabase$from$17 = _context14.sent;
            error_1 = _yield$supabase$from$17.error;
            if (!error_1) {
              _context14.next = 10;
              break;
            }
            setError(getErrorMessage(error_1));
            return _context14.abrupt("return");
          case 10:
            _context14.next = 12;
            return loadAthar();
          case 12:
          case "end":
            return _context14.stop();
        }
      }, _callee14);
    }));
    return _removeEntry.apply(this, arguments);
  }
  if (loading) {
    return /*#__PURE__*/_jsx(LoadingMessage, {
      text: "\u062C\u0627\u0631\u064D \u062A\u062D\u0645\u064A\u0644 \u0623\u062B\u0631\u0643..."
    });
  }
  return /*#__PURE__*/_jsxs("section", {
    className: "midad-section",
    dir: "rtl",
    children: [/*#__PURE__*/_jsx(PageHeader, {
      title: "\u0623\u062B\u0631",
      subtitle: "\u0643\u062A\u0627\u0628\u0627\u062A \u0627\u062E\u062A\u0631\u062A\u0650 \u0623\u0646 \u062A\u0628\u0642\u0649 \u0642\u0631\u064A\u0628\u0629 \u0645\u0646\u0643."
    }), error && /*#__PURE__*/_jsx(ErrorMessage, {
      message: error,
      onRetry: loadAthar
    }), entries.length === 0 ? /*#__PURE__*/_jsx(EmptyState, {
      title: "\u0644\u0645 \u062A\u062A\u0631\u0643\u064A \u0623\u062B\u0631\u064B\u0627 \u0628\u0639\u062F",
      description: "\u0623\u0636\u064A\u0641\u064A \u0627\u0644\u0643\u062A\u0627\u0628\u0627\u062A \u0627\u0644\u062A\u064A \u062A\u0648\u062F\u064A\u0646 \u0627\u0644\u0627\u062D\u062A\u0641\u0627\u0638 \u0628\u0647\u0627 \u0641\u064A \u0645\u0633\u0627\u062D\u062A\u0643."
    }) : /*#__PURE__*/_jsx("div", {
      className: "midad-posts-list",
      children: entries.map(function (entry_4) {
        return /*#__PURE__*/_jsxs("article", {
          className: "midad-post-card midad-athar-card",
          children: [/*#__PURE__*/_jsxs("div", {
            className: "midad-post-top",
            children: [/*#__PURE__*/_jsxs("div", {
              className: "midad-post-author",
              children: [/*#__PURE__*/_jsx(Avatar, {
                profile: profiles[entry_4.post.user_id],
                size: "medium",
                onClick: function onClick() {
                  return onOpenProfile && onOpenProfile(entry_4.post.user_id);
                }
              }), /*#__PURE__*/_jsxs("div", {
                children: [/*#__PURE__*/_jsx("strong", {
                  children: getProfileName(profiles[entry_4.post.user_id])
                }), /*#__PURE__*/_jsxs("p", {
                  className: "midad-post-meta",
                  children: ["\u0645\u062D\u0641\u0648\u0638 \u0641\u064A \u0623\u062B\u0631 \xB7 ", formatDate(entry_4.created_at)]
                })]
              })]
            }), /*#__PURE__*/_jsx("span", {
              className: "midad-athar-star",
              children: "\u2727"
            })]
          }), entry_4.post.title && /*#__PURE__*/_jsx("h3", {
            className: "midad-post-title",
            children: entry_4.post.title
          }), /*#__PURE__*/_jsx("p", {
            className: "midad-post-content",
            children: entry_4.post.content
          }), /*#__PURE__*/_jsxs("div", {
            className: "midad-athar-actions",
            children: [/*#__PURE__*/_jsx("button", {
              type: "button",
              onClick: function onClick() {
                return toggleVisibility(entry_4);
              },
              children: entry_4.is_public ? "إخفاء الأثر" : "إظهار الأثر"
            }), /*#__PURE__*/_jsx("button", {
              type: "button",
              onClick: function onClick() {
                return removeEntry(entry_4);
              },
              children: "\u0625\u0632\u0627\u0644\u0629 \u0645\u0646 \u0623\u062B\u0631"
            })]
          })]
        }, entry_4.id);
      })
    })]
  });
}

/* =====================================
   5. حسابي
===================================== */

function AccountSection(_ref16) {
  var user = _ref16.user,
    profile = _ref16.profile,
    posts = _ref16.posts,
    profiles = _ref16.profiles,
    favorites = _ref16.favorites,
    reposts = _ref16.reposts,
    onEditProfile = _ref16.onEditProfile,
    onOpenProfile = _ref16.onOpenProfile,
    onEdit = _ref16.onEdit,
    onOpenPost = _ref16.onOpenPost,
    preferences = _ref16.preferences,
    onRefresh = _ref16.onRefresh;
  var _useState91 = useState("posts"),
    _useState92 = _slicedToArray(_useState91, 2),
    tab = _useState92[0],
    setTab = _useState92[1];
  var _useState93 = useState(0),
    _useState94 = _slicedToArray(_useState93, 2),
    followersCount = _useState94[0],
    setFollowersCount = _useState94[1];
  var _useState95 = useState(0),
    _useState96 = _slicedToArray(_useState95, 2),
    followingCount = _useState96[0],
    setFollowingCount = _useState96[1];
  var _useState97 = useState([]),
    _useState98 = _slicedToArray(_useState97, 2),
    myAthar = _useState98[0],
    setMyAthar = _useState98[1];
  var _useState99 = useState(false),
    _useState100 = _slicedToArray(_useState99, 2),
    loadingAthar = _useState100[0],
    setLoadingAthar = _useState100[1];
  var myPosts = posts.filter(function (post) {
    return post.user_id === (user === null || user === void 0 ? void 0 : user.id);
  });
  var myFavorites = favorites.map(function (item) {
    return posts.find(function (post_0) {
      return post_0.id === item.post_id;
    });
  }).filter(Boolean);
  var myReposts = reposts.filter(function (item_0) {
    return item_0.user_id === (user === null || user === void 0 ? void 0 : user.id) && item_0.is_visible !== false;
  }).map(function (item_1) {
    return posts.find(function (post_1) {
      return post_1.id === item_1.post_id;
    });
  }).filter(Boolean);
  var showReposts = (preferences === null || preferences === void 0 ? void 0 : preferences.show_reposts) !== false;
  useEffect(function () {
    if (!(user !== null && user !== void 0 && user.id)) return;
    var active = true;
    function loadCounts() {
      return _loadCounts.apply(this, arguments);
    }
    function _loadCounts() {
      _loadCounts = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee15() {
        var _yield$Promise$all3, _yield$Promise$all4, followers, following;
        return _regeneratorRuntime().wrap(function _callee15$(_context15) {
          while (1) switch (_context15.prev = _context15.next) {
            case 0:
              _context15.next = 2;
              return Promise.all([supabase.from("follows").select("*", {
                count: "exact",
                head: true
              }).eq("following_id", user.id), supabase.from("follows").select("*", {
                count: "exact",
                head: true
              }).eq("follower_id", user.id)]);
            case 2:
              _yield$Promise$all3 = _context15.sent;
              _yield$Promise$all4 = _slicedToArray(_yield$Promise$all3, 2);
              followers = _yield$Promise$all4[0];
              following = _yield$Promise$all4[1];
              if (active) {
                _context15.next = 8;
                break;
              }
              return _context15.abrupt("return");
            case 8:
              setFollowersCount(followers.count || 0);
              setFollowingCount(following.count || 0);
            case 10:
            case "end":
              return _context15.stop();
          }
        }, _callee15);
      }));
      return _loadCounts.apply(this, arguments);
    }
    loadCounts();
    return function () {
      active = false;
    };
  }, [user === null || user === void 0 ? void 0 : user.id]);
  var loadMyAthar = useCallback(/*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee16() {
    var _yield$supabase$from$18, data, error, ids, _yield$supabase$from$19, savedPosts, postsError, postMap;
    return _regeneratorRuntime().wrap(function _callee16$(_context16) {
      while (1) switch (_context16.prev = _context16.next) {
        case 0:
          if (user !== null && user !== void 0 && user.id) {
            _context16.next = 2;
            break;
          }
          return _context16.abrupt("return");
        case 2:
          setLoadingAthar(true);
          _context16.prev = 3;
          _context16.next = 6;
          return supabase.from("athar_entries").select("*").eq("user_id", user.id).order("created_at", {
            ascending: false
          });
        case 6:
          _yield$supabase$from$18 = _context16.sent;
          data = _yield$supabase$from$18.data;
          error = _yield$supabase$from$18.error;
          if (!error) {
            _context16.next = 11;
            break;
          }
          throw error;
        case 11:
          ids = (data || []).map(function (item_2) {
            return item_2.post_id;
          });
          if (ids.length) {
            _context16.next = 15;
            break;
          }
          setMyAthar([]);
          return _context16.abrupt("return");
        case 15:
          _context16.next = 17;
          return supabase.from("posts").select("*")["in"]("id", ids);
        case 17:
          _yield$supabase$from$19 = _context16.sent;
          savedPosts = _yield$supabase$from$19.data;
          postsError = _yield$supabase$from$19.error;
          if (!postsError) {
            _context16.next = 22;
            break;
          }
          throw postsError;
        case 22:
          postMap = {};
          (savedPosts || []).forEach(function (post_2) {
            postMap[post_2.id] = post_2;
          });
          setMyAthar((data || []).map(function (item_3) {
            return _objectSpread(_objectSpread({}, item_3), {}, {
              post: postMap[item_3.post_id]
            });
          }).filter(function (item_4) {
            return item_4.post;
          }));
          _context16.next = 30;
          break;
        case 27:
          _context16.prev = 27;
          _context16.t0 = _context16["catch"](3);
          console.error("Account athar error:", _context16.t0);
        case 30:
          _context16.prev = 30;
          setLoadingAthar(false);
          return _context16.finish(30);
        case 33:
        case "end":
          return _context16.stop();
      }
    }, _callee16, null, [[3, 27, 30, 33]]);
  })), [user === null || user === void 0 ? void 0 : user.id]);
  useEffect(function () {
    loadMyAthar();
  }, [loadMyAthar]);
  var tabs = [{
    id: "posts",
    label: "كتاباتي"
  }, {
    id: "favorites",
    label: "محفوظاتي"
  }, {
    id: "athar",
    label: "أثري"
  }].concat(_toConsumableArray(showReposts ? [{
    id: "reposts",
    label: "إعادات النشر"
  }] : []));
  var activePosts = {
    posts: myPosts,
    favorites: myFavorites,
    reposts: myReposts,
    athar: myAthar.map(function (item_5) {
      return item_5.post;
    }).filter(Boolean)
  }[tab] || [];
  return /*#__PURE__*/_jsxs("section", {
    className: "midad-section",
    dir: "rtl",
    children: [/*#__PURE__*/_jsxs("div", {
      className: "midad-account-card",
      children: [/*#__PURE__*/_jsx(Avatar, {
        profile: profile,
        size: "large"
      }), /*#__PURE__*/_jsxs("div", {
        className: "midad-account-info",
        children: [/*#__PURE__*/_jsx("h2", {
          children: getProfileName(profile)
        }), (profile === null || profile === void 0 ? void 0 : profile.username) && /*#__PURE__*/_jsxs("span", {
          children: ["@", profile.username.replace(/^@/, "")]
        }), /*#__PURE__*/_jsx("p", {
          children: (profile === null || profile === void 0 ? void 0 : profile.bio) || "لم يكتب نبذته بعد."
        })]
      }), /*#__PURE__*/_jsx(MidadButton, {
        variant: "secondary",
        onClick: onEditProfile,
        children: "\u062A\u0639\u062F\u064A\u0644 \u0627\u0644\u0645\u0644\u0641"
      }), /*#__PURE__*/_jsxs("div", {
        className: "midad-account-counts",
        children: [/*#__PURE__*/_jsxs("div", {
          children: [/*#__PURE__*/_jsx("strong", {
            children: myPosts.length
          }), /*#__PURE__*/_jsx("span", {
            children: "\u0643\u062A\u0627\u0628\u0629"
          })]
        }), /*#__PURE__*/_jsxs("div", {
          children: [/*#__PURE__*/_jsx("strong", {
            children: followersCount
          }), /*#__PURE__*/_jsx("span", {
            children: "\u0645\u062A\u0627\u0628\u0639\u0648\u0646"
          })]
        }), /*#__PURE__*/_jsxs("div", {
          children: [/*#__PURE__*/_jsx("strong", {
            children: followingCount
          }), /*#__PURE__*/_jsx("span", {
            children: "\u064A\u062A\u0627\u0628\u0639\u0647\u0645"
          })]
        })]
      })]
    }), /*#__PURE__*/_jsx("div", {
      className: "midad-account-tabs",
      children: tabs.map(function (item_6) {
        return /*#__PURE__*/_jsx("button", {
          type: "button",
          className: tab === item_6.id ? "active" : "",
          onClick: function onClick() {
            return setTab(item_6.id);
          },
          children: item_6.label
        }, item_6.id);
      })
    }), tab === "athar" && loadingAthar ? /*#__PURE__*/_jsx(LoadingMessage, {
      text: "\u062C\u0627\u0631\u064D \u062A\u062D\u0645\u064A\u0644 \u0623\u062B\u0631\u0643..."
    }) : /*#__PURE__*/_jsx("div", {
      className: "midad-posts-list",
      children: activePosts.length === 0 ? /*#__PURE__*/_jsx(EmptyState, {
        title: "\u0644\u0627 \u062A\u0648\u062C\u062F \u0643\u062A\u0627\u0628\u0627\u062A \u0647\u0646\u0627 \u0628\u0639\u062F",
        description: "\u0633\u062A\u0638\u0647\u0631 \u0643\u062A\u0627\u0628\u0627\u062A\u0643 \u0647\u0646\u0627 \u0639\u0646\u062F\u0645\u0627 \u062A\u062A\u0648\u0641\u0631."
      }) : activePosts.map(function (post_3) {
        return /*#__PURE__*/_jsx(MidadPostCard, {
          post: post_3,
          user: user,
          profile: profiles[post_3.user_id],
          getPostStats: function getPostStats() {
            return {};
          },
          onEdit: onEdit,
          onOpenProfile: onOpenProfile,
          onOpenPost: onOpenPost
        }, post_3.id);
      })
    })]
  });
}

/* =====================================
   مِداد — الجزء السادس
   ربط التطبيق وتشغيل الأقسام
===================================== */

/* =====================================
   1. الإعدادات
===================================== */

function SettingsSection(_ref18) {
  var user = _ref18.user,
    preferences = _ref18.preferences,
    onPreferencesChange = _ref18.onPreferencesChange,
    onBack = _ref18.onBack,
    onLogout = _ref18.onLogout,
    onAdmin = _ref18.onAdmin;
  var _useState101 = useState(false),
    _useState102 = _slicedToArray(_useState101, 2),
    saving = _useState102[0],
    setSaving = _useState102[1];
  var _useState103 = useState(""),
    _useState104 = _slicedToArray(_useState103, 2),
    message = _useState104[0],
    setMessage = _useState104[1];
  var _useState105 = useState(""),
    _useState106 = _slicedToArray(_useState105, 2),
    error = _useState106[0],
    setError = _useState106[1];
  function updatePreference(_x11, _x12) {
    return _updatePreference.apply(this, arguments);
  }
  function _updatePreference() {
    _updatePreference = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee17(key, value) {
      var updated, _yield$supabase$from$20, saveError;
      return _regeneratorRuntime().wrap(function _callee17$(_context17) {
        while (1) switch (_context17.prev = _context17.next) {
          case 0:
            updated = _objectSpread(_objectSpread(_objectSpread({}, DEFAULT_PREFERENCES), preferences), {}, _defineProperty({}, key, value));
            onPreferencesChange(updated);
            setMessage("");
            setError("");
            setSaving(true);
            _context17.prev = 5;
            _context17.next = 8;
            return supabase.from("user_preferences").upsert(_objectSpread(_objectSpread({
              user_id: user.id
            }, updated), {}, {
              updated_at: new Date().toISOString()
            }), {
              onConflict: "user_id"
            });
          case 8:
            _yield$supabase$from$20 = _context17.sent;
            saveError = _yield$supabase$from$20.error;
            if (!saveError) {
              _context17.next = 12;
              break;
            }
            throw saveError;
          case 12:
            setMessage("تم حفظ الإعدادات.");
            _context17.next = 19;
            break;
          case 15:
            _context17.prev = 15;
            _context17.t0 = _context17["catch"](5);
            console.error("Preferences error:", _context17.t0);
            setError(getErrorMessage(_context17.t0));
          case 19:
            _context17.prev = 19;
            setSaving(false);
            return _context17.finish(19);
          case 22:
          case "end":
            return _context17.stop();
        }
      }, _callee17, null, [[5, 15, 19, 22]]);
    }));
    return _updatePreference.apply(this, arguments);
  }
  return /*#__PURE__*/_jsxs("section", {
    className: "midad-section",
    dir: "rtl",
    children: [/*#__PURE__*/_jsx(PageHeader, {
      title: "\u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A",
      subtitle: "\u0627\u062E\u062A\u0627\u0631\u064A \u0645\u0627 \u064A\u062C\u0639\u0644 \u0645\u0650\u062F\u0627\u062F \u0623\u0642\u0631\u0628 \u0625\u0644\u0649 \u0637\u0631\u064A\u0642\u062A\u0643.",
      action: /*#__PURE__*/_jsx(MidadButton, {
        variant: "secondary",
        onClick: onBack,
        children: "\u0631\u062C\u0648\u0639"
      })
    }), /*#__PURE__*/_jsxs("div", {
      className: "midad-settings-list",
      children: [/*#__PURE__*/_jsxs("div", {
        className: "midad-setting-item",
        children: [/*#__PURE__*/_jsxs("div", {
          children: [/*#__PURE__*/_jsx("strong", {
            children: "\u0627\u0644\u0648\u0636\u0639 \u0627\u0644\u062F\u0627\u0643\u0646"
          }), /*#__PURE__*/_jsx("p", {
            children: "\u062A\u063A\u064A\u064A\u0631 \u0645\u0638\u0647\u0631 \u0627\u0644\u062A\u0637\u0628\u064A\u0642."
          })]
        }), /*#__PURE__*/_jsx("input", {
          type: "checkbox",
          checked: Boolean(preferences.dark_mode),
          onChange: function onChange(event) {
            return updatePreference("dark_mode", event.target.checked);
          }
        })]
      }), /*#__PURE__*/_jsxs("div", {
        className: "midad-setting-item",
        children: [/*#__PURE__*/_jsxs("div", {
          children: [/*#__PURE__*/_jsx("strong", {
            children: "\u0627\u0644\u0625\u0634\u0639\u0627\u0631\u0627\u062A"
          }), /*#__PURE__*/_jsx("p", {
            children: "\u0627\u0644\u0633\u0645\u0627\u062D \u0628\u062A\u0641\u0639\u064A\u0644 \u0627\u0644\u0625\u0634\u0639\u0627\u0631\u0627\u062A \u062F\u0627\u062E\u0644 \u0627\u0644\u062A\u0637\u0628\u064A\u0642."
          })]
        }), /*#__PURE__*/_jsx("input", {
          type: "checkbox",
          checked: preferences.notifications_enabled !== false,
          onChange: function onChange(event_0) {
            return updatePreference("notifications_enabled", event_0.target.checked);
          }
        })]
      }), /*#__PURE__*/_jsxs("div", {
        className: "midad-setting-item",
        children: [/*#__PURE__*/_jsxs("div", {
          children: [/*#__PURE__*/_jsx("strong", {
            children: "\u0625\u0638\u0647\u0627\u0631 \u0625\u0639\u0627\u062F\u0627\u062A \u0627\u0644\u0646\u0634\u0631"
          }), /*#__PURE__*/_jsx("p", {
            children: "\u0627\u0644\u062A\u062D\u0643\u0645 \u0641\u064A \u0638\u0647\u0648\u0631 \u0625\u0639\u0627\u062F\u0627\u062A \u0627\u0644\u0646\u0634\u0631 \u0641\u064A \u062D\u0633\u0627\u0628\u0643."
          })]
        }), /*#__PURE__*/_jsx("input", {
          type: "checkbox",
          checked: preferences.show_reposts !== false,
          onChange: function onChange(event_1) {
            return updatePreference("show_reposts", event_1.target.checked);
          }
        })]
      })]
    }), saving && /*#__PURE__*/_jsx("p", {
      className: "midad-setting-message",
      children: "\u062C\u0627\u0631\u064D \u062D\u0641\u0638 \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A..."
    }), message && /*#__PURE__*/_jsx("p", {
      className: "midad-setting-message",
      children: message
    }), error && /*#__PURE__*/_jsx(ErrorMessage, {
      message: error
    }), /*#__PURE__*/_jsxs("div", {
      className: "midad-settings-actions",
      children: [/*#__PURE__*/_jsx(MidadButton, {
        variant: "secondary",
        onClick: onAdmin,
        children: "\u0644\u0648\u062D\u0629 \u0627\u0644\u0625\u062F\u0627\u0631\u0629"
      }), /*#__PURE__*/_jsx(MidadButton, {
        variant: "danger",
        onClick: onLogout,
        children: "\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062E\u0631\u0648\u062C"
      })]
    })]
  });
}

/* =====================================
   2. تعديل الملف الشخصي مع الصورة
===================================== */

function EditProfileModal(_ref19) {
  var user = _ref19.user,
    profile = _ref19.profile,
    onClose = _ref19.onClose,
    onSaved = _ref19.onSaved;
  var _useState107 = useState((profile === null || profile === void 0 ? void 0 : profile.full_name) || ""),
    _useState108 = _slicedToArray(_useState107, 2),
    fullName = _useState108[0],
    setFullName = _useState108[1];
  var _useState109 = useState((profile === null || profile === void 0 ? void 0 : profile.username) || ""),
    _useState110 = _slicedToArray(_useState109, 2),
    username = _useState110[0],
    setUsername = _useState110[1];
  var _useState111 = useState((profile === null || profile === void 0 ? void 0 : profile.bio) || ""),
    _useState112 = _slicedToArray(_useState111, 2),
    bio = _useState112[0],
    setBio = _useState112[1];
  var _useState113 = useState(null),
    _useState114 = _slicedToArray(_useState113, 2),
    avatarFile = _useState114[0],
    setAvatarFile = _useState114[1];
  var _useState115 = useState((profile === null || profile === void 0 ? void 0 : profile.avatar_url) || ""),
    _useState116 = _slicedToArray(_useState115, 2),
    avatarPreview = _useState116[0],
    setAvatarPreview = _useState116[1];
  var _useState117 = useState(false),
    _useState118 = _slicedToArray(_useState117, 2),
    loading = _useState118[0],
    setLoading = _useState118[1];
  var _useState119 = useState(""),
    _useState120 = _slicedToArray(_useState119, 2),
    error = _useState120[0],
    setError = _useState120[1];
  function handleImageChange(event) {
    var _event$target$files;
    var file = (_event$target$files = event.target.files) === null || _event$target$files === void 0 ? void 0 : _event$target$files[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("اختاري ملف صورة صالحًا.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError("حجم الصورة يجب ألا يتجاوز 5 ميجابايت.");
      return;
    }
    setAvatarFile(file);
    setAvatarPreview(URL.createObjectURL(file));
    setError("");
  }
  function handleSave(_x13) {
    return _handleSave.apply(this, arguments);
  }
  function _handleSave() {
    _handleSave = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee18(event_0) {
      var avatarUrl, _avatarFile$name$spli, extension, filePath, _yield$supabase$stora, uploadError, _supabase$storage$fro, data, cleanUsername, _yield$supabase$from$21, saveError;
      return _regeneratorRuntime().wrap(function _callee18$(_context18) {
        while (1) switch (_context18.prev = _context18.next) {
          case 0:
            event_0.preventDefault();
            setError("");
            if (cleanText(fullName)) {
              _context18.next = 5;
              break;
            }
            setError("الاسم مطلوب.");
            return _context18.abrupt("return");
          case 5:
            if (user !== null && user !== void 0 && user.id) {
              _context18.next = 8;
              break;
            }
            setError("تعذر تحديد الحساب.");
            return _context18.abrupt("return");
          case 8:
            setLoading(true);
            _context18.prev = 9;
            avatarUrl = (profile === null || profile === void 0 ? void 0 : profile.avatar_url) || null;
            if (!avatarFile) {
              _context18.next = 22;
              break;
            }
            extension = ((_avatarFile$name$spli = avatarFile.name.split(".").pop()) === null || _avatarFile$name$spli === void 0 ? void 0 : _avatarFile$name$spli.toLowerCase()) || "jpg";
            filePath = "".concat(user.id, "/").concat(Date.now(), ".").concat(extension);
            _context18.next = 16;
            return supabase.storage.from("avatars").upload(filePath, avatarFile, {
              cacheControl: "3600",
              upsert: true,
              contentType: avatarFile.type
            });
          case 16:
            _yield$supabase$stora = _context18.sent;
            uploadError = _yield$supabase$stora.error;
            if (!uploadError) {
              _context18.next = 20;
              break;
            }
            throw uploadError;
          case 20:
            _supabase$storage$fro = supabase.storage.from("avatars").getPublicUrl(filePath), data = _supabase$storage$fro.data;
            avatarUrl = data.publicUrl;
          case 22:
            cleanUsername = cleanText(username).replace(/^@/, "");
            _context18.next = 25;
            return supabase.from("profiles").upsert({
              id: user.id,
              full_name: cleanText(fullName),
              username: cleanUsername || null,
              bio: cleanText(bio),
              avatar_url: avatarUrl
            }, {
              onConflict: "id"
            });
          case 25:
            _yield$supabase$from$21 = _context18.sent;
            saveError = _yield$supabase$from$21.error;
            if (!saveError) {
              _context18.next = 29;
              break;
            }
            throw saveError;
          case 29:
            if (!onSaved) {
              _context18.next = 32;
              break;
            }
            _context18.next = 32;
            return onSaved();
          case 32:
            onClose();
            _context18.next = 39;
            break;
          case 35:
            _context18.prev = 35;
            _context18.t0 = _context18["catch"](9);
            console.error("Profile update error:", _context18.t0);
            setError(getErrorMessage(_context18.t0));
          case 39:
            _context18.prev = 39;
            setLoading(false);
            return _context18.finish(39);
          case 42:
          case "end":
            return _context18.stop();
        }
      }, _callee18, null, [[9, 35, 39, 42]]);
    }));
    return _handleSave.apply(this, arguments);
  }
  return /*#__PURE__*/_jsx("div", {
    className: "midad-modal-backdrop",
    dir: "rtl",
    onClick: onClose,
    children: /*#__PURE__*/_jsxs("section", {
      className: "midad-edit-profile-modal",
      onClick: function onClick(event_1) {
        return event_1.stopPropagation();
      },
      children: [/*#__PURE__*/_jsxs("header", {
        className: "midad-modal-header",
        children: [/*#__PURE__*/_jsx("h2", {
          children: "\u062A\u0639\u062F\u064A\u0644 \u0627\u0644\u0645\u0644\u0641 \u0627\u0644\u0634\u062E\u0635\u064A"
        }), /*#__PURE__*/_jsx("button", {
          type: "button",
          onClick: onClose,
          "aria-label": "\u0625\u063A\u0644\u0627\u0642",
          children: "\xD7"
        })]
      }), /*#__PURE__*/_jsxs("form", {
        className: "midad-edit-profile-form",
        onSubmit: handleSave,
        children: [/*#__PURE__*/_jsxs("div", {
          className: "midad-avatar-editor",
          children: [avatarPreview ? /*#__PURE__*/_jsx("img", {
            src: avatarPreview,
            alt: "\u0635\u0648\u0631\u0629 \u0627\u0644\u062D\u0633\u0627\u0628",
            className: "midad-avatar-preview"
          }) : /*#__PURE__*/_jsx("div", {
            className: "midad-avatar-placeholder",
            children: "\u0645"
          }), /*#__PURE__*/_jsxs("label", {
            className: "midad-button secondary",
            children: ["\u0627\u062E\u062A\u064A\u0627\u0631 \u0635\u0648\u0631\u0629", /*#__PURE__*/_jsx("input", {
              type: "file",
              accept: "image/png,image/jpeg,image/webp,image/gif",
              onChange: handleImageChange,
              hidden: true
            })]
          })]
        }), /*#__PURE__*/_jsxs("label", {
          className: "midad-field",
          children: [/*#__PURE__*/_jsx("span", {
            children: "\u0627\u0644\u0627\u0633\u0645 \u0627\u0644\u0638\u0627\u0647\u0631"
          }), /*#__PURE__*/_jsx("input", {
            value: fullName,
            onChange: function onChange(event_2) {
              return setFullName(event_2.target.value);
            },
            maxLength: 100,
            required: true
          })]
        }), /*#__PURE__*/_jsxs("label", {
          className: "midad-field",
          children: [/*#__PURE__*/_jsx("span", {
            children: "\u0627\u0633\u0645 \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645"
          }), /*#__PURE__*/_jsx("input", {
            value: username,
            onChange: function onChange(event_3) {
              return setUsername(event_3.target.value);
            },
            placeholder: "username",
            maxLength: 30,
            dir: "ltr"
          })]
        }), /*#__PURE__*/_jsxs("label", {
          className: "midad-field",
          children: [/*#__PURE__*/_jsx("span", {
            children: "\u0646\u0628\u0630\u0629 \u0639\u0646\u0643"
          }), /*#__PURE__*/_jsx("textarea", {
            value: bio,
            onChange: function onChange(event_4) {
              return setBio(event_4.target.value);
            },
            placeholder: "\u0627\u0643\u062A\u0628\u064A \u0646\u0628\u0630\u0629 \u0642\u0635\u064A\u0631\u0629...",
            rows: 4,
            maxLength: 500
          })]
        }), error && /*#__PURE__*/_jsx(ErrorMessage, {
          message: error
        }), /*#__PURE__*/_jsx(MidadButton, {
          type: "submit",
          disabled: loading,
          children: loading ? "جارٍ الحفظ..." : "حفظ التعديلات"
        })]
      })]
    })
  });
}

/* =====================================
   3. لوحة الإدارة
===================================== */

function AdminSection(_ref20) {
  var user = _ref20.user,
    onBack = _ref20.onBack;
  var _useState121 = useState(false),
    _useState122 = _slicedToArray(_useState121, 2),
    allowed = _useState122[0],
    setAllowed = _useState122[1];
  var _useState123 = useState(true),
    _useState124 = _slicedToArray(_useState123, 2),
    checking = _useState124[0],
    setChecking = _useState124[1];
  var _useState125 = useState("members"),
    _useState126 = _slicedToArray(_useState125, 2),
    tab = _useState126[0],
    setTab = _useState126[1];
  var _useState127 = useState([]),
    _useState128 = _slicedToArray(_useState127, 2),
    members = _useState128[0],
    setMembers = _useState128[1];
  var _useState129 = useState([]),
    _useState130 = _slicedToArray(_useState129, 2),
    posts = _useState130[0],
    setPosts = _useState130[1];
  var _useState131 = useState([]),
    _useState132 = _slicedToArray(_useState131, 2),
    feedback = _useState132[0],
    setFeedback = _useState132[1];
  var _useState133 = useState([]),
    _useState134 = _slicedToArray(_useState133, 2),
    banned = _useState134[0],
    setBanned = _useState134[1];
  var _useState135 = useState(false),
    _useState136 = _slicedToArray(_useState135, 2),
    loading = _useState136[0],
    setLoading = _useState136[1];
  var _useState137 = useState(""),
    _useState138 = _slicedToArray(_useState137, 2),
    error = _useState138[0],
    setError = _useState138[1];
  var checkOwner = useCallback(/*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee19() {
    var _yield$supabase$from$22, data, error_0;
    return _regeneratorRuntime().wrap(function _callee19$(_context19) {
      while (1) switch (_context19.prev = _context19.next) {
        case 0:
          if (user !== null && user !== void 0 && user.id) {
            _context19.next = 4;
            break;
          }
          setAllowed(false);
          setChecking(false);
          return _context19.abrupt("return");
        case 4:
          setChecking(true);
          _context19.prev = 5;
          _context19.next = 8;
          return supabase.from("admins").select("role").eq("user_id", user.id).eq("role", "owner").maybeSingle();
        case 8:
          _yield$supabase$from$22 = _context19.sent;
          data = _yield$supabase$from$22.data;
          error_0 = _yield$supabase$from$22.error;
          if (!error_0) {
            _context19.next = 13;
            break;
          }
          throw error_0;
        case 13:
          setAllowed(Boolean(data));
          _context19.next = 21;
          break;
        case 16:
          _context19.prev = 16;
          _context19.t0 = _context19["catch"](5);
          console.error("Admin permission error:", _context19.t0);
          setAllowed(false);
          setError(getErrorMessage(_context19.t0));
        case 21:
          _context19.prev = 21;
          setChecking(false);
          return _context19.finish(21);
        case 24:
        case "end":
          return _context19.stop();
      }
    }, _callee19, null, [[5, 16, 21, 24]]);
  })), [user === null || user === void 0 ? void 0 : user.id]);
  var loadAdminData = useCallback(/*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee20() {
    var _yield$Promise$all5, _yield$Promise$all6, membersResult, postsResult, feedbackResult, bannedResult, results, failed;
    return _regeneratorRuntime().wrap(function _callee20$(_context20) {
      while (1) switch (_context20.prev = _context20.next) {
        case 0:
          if (allowed) {
            _context20.next = 2;
            break;
          }
          return _context20.abrupt("return");
        case 2:
          setLoading(true);
          setError("");
          _context20.prev = 4;
          _context20.next = 7;
          return Promise.all([supabase.from("profiles").select("*"), supabase.from("posts").select("*").order("created_at", {
            ascending: false
          }), supabase.from("feedback").select("*").order("created_at", {
            ascending: false
          }), supabase.from("banned_users").select("*")]);
        case 7:
          _yield$Promise$all5 = _context20.sent;
          _yield$Promise$all6 = _slicedToArray(_yield$Promise$all5, 4);
          membersResult = _yield$Promise$all6[0];
          postsResult = _yield$Promise$all6[1];
          feedbackResult = _yield$Promise$all6[2];
          bannedResult = _yield$Promise$all6[3];
          results = [membersResult, postsResult, feedbackResult, bannedResult];
          failed = results.find(function (result) {
            return result.error;
          });
          if (!failed) {
            _context20.next = 17;
            break;
          }
          throw failed.error;
        case 17:
          setMembers(membersResult.data || []);
          setPosts(postsResult.data || []);
          setFeedback(feedbackResult.data || []);
          setBanned(bannedResult.data || []);
          _context20.next = 27;
          break;
        case 23:
          _context20.prev = 23;
          _context20.t0 = _context20["catch"](4);
          console.error("Admin data error:", _context20.t0);
          setError(getErrorMessage(_context20.t0));
        case 27:
          _context20.prev = 27;
          setLoading(false);
          return _context20.finish(27);
        case 30:
        case "end":
          return _context20.stop();
      }
    }, _callee20, null, [[4, 23, 27, 30]]);
  })), [allowed]);
  useEffect(function () {
    checkOwner();
  }, [checkOwner]);
  useEffect(function () {
    if (allowed) loadAdminData();
  }, [allowed, loadAdminData]);
  function deletePost(_x14) {
    return _deletePost.apply(this, arguments);
  }
  function _deletePost() {
    _deletePost = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee21(post) {
      var _yield$supabase$from$23, error_1;
      return _regeneratorRuntime().wrap(function _callee21$(_context21) {
        while (1) switch (_context21.prev = _context21.next) {
          case 0:
            if (window.confirm("هل تريد حذف هذه الكتابة؟")) {
              _context21.next = 2;
              break;
            }
            return _context21.abrupt("return");
          case 2:
            _context21.next = 4;
            return supabase.from("posts")["delete"]().eq("id", post.id);
          case 4:
            _yield$supabase$from$23 = _context21.sent;
            error_1 = _yield$supabase$from$23.error;
            if (!error_1) {
              _context21.next = 9;
              break;
            }
            setError(getErrorMessage(error_1));
            return _context21.abrupt("return");
          case 9:
            _context21.next = 11;
            return loadAdminData();
          case 11:
          case "end":
            return _context21.stop();
        }
      }, _callee21);
    }));
    return _deletePost.apply(this, arguments);
  }
  function toggleBan(_x15) {
    return _toggleBan.apply(this, arguments);
  }
  function _toggleBan() {
    _toggleBan = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee22(member) {
      var existing, _yield$supabase$from$24, error_2, _yield$supabase$from$25, error_3;
      return _regeneratorRuntime().wrap(function _callee22$(_context22) {
        while (1) switch (_context22.prev = _context22.next) {
          case 0:
            existing = banned.find(function (item) {
              return item.user_id === member.id;
            });
            _context22.prev = 1;
            if (!existing) {
              _context22.next = 11;
              break;
            }
            _context22.next = 5;
            return supabase.from("banned_users")["delete"]().eq("user_id", member.id);
          case 5:
            _yield$supabase$from$24 = _context22.sent;
            error_2 = _yield$supabase$from$24.error;
            if (!error_2) {
              _context22.next = 9;
              break;
            }
            throw error_2;
          case 9:
            _context22.next = 17;
            break;
          case 11:
            _context22.next = 13;
            return supabase.from("banned_users").insert({
              user_id: member.id
            });
          case 13:
            _yield$supabase$from$25 = _context22.sent;
            error_3 = _yield$supabase$from$25.error;
            if (!error_3) {
              _context22.next = 17;
              break;
            }
            throw error_3;
          case 17:
            _context22.next = 19;
            return loadAdminData();
          case 19:
            _context22.next = 24;
            break;
          case 21:
            _context22.prev = 21;
            _context22.t0 = _context22["catch"](1);
            setError(getErrorMessage(_context22.t0));
          case 24:
          case "end":
            return _context22.stop();
        }
      }, _callee22, null, [[1, 21]]);
    }));
    return _toggleBan.apply(this, arguments);
  }
  if (checking) {
    return /*#__PURE__*/_jsx(LoadingMessage, {
      text: "\u062C\u0627\u0631\u064D \u0627\u0644\u062A\u062D\u0642\u0642 \u0645\u0646 \u0627\u0644\u0635\u0644\u0627\u062D\u064A\u0627\u062A..."
    });
  }
  if (!allowed) {
    return /*#__PURE__*/_jsx("section", {
      className: "midad-section",
      dir: "rtl",
      children: /*#__PURE__*/_jsx(EmptyState, {
        title: "\u0644\u0627 \u062A\u0645\u0644\u0643\u064A\u0646 \u0635\u0644\u0627\u062D\u064A\u0629 \u0627\u0644\u062F\u062E\u0648\u0644",
        description: "\u0647\u0630\u0647 \u0627\u0644\u0635\u0641\u062D\u0629 \u0645\u062E\u0635\u0635\u0629 \u0644\u0635\u0627\u062D\u0628\u0629 \u0627\u0644\u062A\u0637\u0628\u064A\u0642.",
        action: "\u0631\u062C\u0648\u0639",
        onAction: onBack
      })
    });
  }
  return /*#__PURE__*/_jsxs("section", {
    className: "midad-section",
    dir: "rtl",
    children: [/*#__PURE__*/_jsx(PageHeader, {
      title: "\u0644\u0648\u062D\u0629 \u0627\u0644\u0625\u062F\u0627\u0631\u0629",
      subtitle: "\u0625\u062F\u0627\u0631\u0629 \u0645\u0650\u062F\u0627\u062F \u0648\u0645\u062A\u0627\u0628\u0639\u0629 \u0645\u062D\u062A\u0648\u0627\u0647.",
      action: /*#__PURE__*/_jsx(MidadButton, {
        variant: "secondary",
        onClick: onBack,
        children: "\u0631\u062C\u0648\u0639"
      })
    }), /*#__PURE__*/_jsx("div", {
      className: "midad-admin-tabs",
      children: [["members", "الأعضاء"], ["posts", "الكتابات"], ["feedback", "الآراء"], ["banned", "المحظورون"]].map(function (_ref23) {
        var _ref24 = _slicedToArray(_ref23, 2),
          id = _ref24[0],
          label = _ref24[1];
        return /*#__PURE__*/_jsx("button", {
          type: "button",
          className: tab === id ? "active" : "",
          onClick: function onClick() {
            return setTab(id);
          },
          children: label
        }, id);
      })
    }), error && /*#__PURE__*/_jsx(ErrorMessage, {
      message: error,
      onRetry: loadAdminData
    }), loading ? /*#__PURE__*/_jsx(LoadingMessage, {}) : /*#__PURE__*/_jsxs("div", {
      className: "midad-admin-list",
      children: [tab === "members" && members.map(function (member_0) {
        var isBanned = banned.some(function (item_0) {
          return item_0.user_id === member_0.id;
        });
        return /*#__PURE__*/_jsxs("article", {
          className: "midad-admin-item",
          children: [/*#__PURE__*/_jsxs("div", {
            children: [/*#__PURE__*/_jsx("strong", {
              children: getProfileName(member_0)
            }), /*#__PURE__*/_jsx("p", {
              children: member_0.username || "دون اسم مستخدم"
            })]
          }), /*#__PURE__*/_jsx("button", {
            type: "button",
            onClick: function onClick() {
              return toggleBan(member_0);
            },
            children: isBanned ? "إلغاء الحظر" : "حظر"
          })]
        }, member_0.id);
      }), tab === "posts" && posts.map(function (post_0) {
        return /*#__PURE__*/_jsxs("article", {
          className: "midad-admin-item",
          children: [/*#__PURE__*/_jsxs("div", {
            children: [/*#__PURE__*/_jsx("strong", {
              children: post_0.title || "كتابة بلا عنوان"
            }), /*#__PURE__*/_jsx("p", {
              children: getWritingTypeLabel(post_0.type)
            })]
          }), /*#__PURE__*/_jsx("button", {
            type: "button",
            className: "danger",
            onClick: function onClick() {
              return deletePost(post_0);
            },
            children: "\u062D\u0630\u0641"
          })]
        }, post_0.id);
      }), tab === "feedback" && feedback.map(function (item_1) {
        return /*#__PURE__*/_jsxs("article", {
          className: "midad-admin-feedback",
          children: [/*#__PURE__*/_jsx("strong", {
            children: item_1.type || "رأي"
          }), /*#__PURE__*/_jsx("p", {
            children: item_1.message
          }), /*#__PURE__*/_jsx("span", {
            children: formatDate(item_1.created_at)
          })]
        }, item_1.id);
      }), tab === "banned" && banned.map(function (item_2) {
        var member_1 = members.find(function (profile) {
          return profile.id === item_2.user_id;
        });
        return /*#__PURE__*/_jsxs("article", {
          className: "midad-admin-item",
          children: [/*#__PURE__*/_jsx("strong", {
            children: member_1 ? getProfileName(member_1) : "عضو محظور"
          }), /*#__PURE__*/_jsx("button", {
            type: "button",
            onClick: function onClick() {
              return member_1 && toggleBan(member_1);
            },
            disabled: !member_1,
            children: "\u0625\u0644\u063A\u0627\u0621 \u0627\u0644\u062D\u0638\u0631"
          })]
        }, item_2.user_id);
      }), (tab === "members" ? members : tab === "posts" ? posts : tab === "feedback" ? feedback : banned).length === 0 && /*#__PURE__*/_jsx(EmptyState, {
        title: "\u0644\u0627 \u062A\u0648\u062C\u062F \u0628\u064A\u0627\u0646\u0627\u062A",
        description: "\u0644\u0627 \u062A\u0648\u062C\u062F \u0639\u0646\u0627\u0635\u0631 \u0644\u0639\u0631\u0636\u0647\u0627 \u0641\u064A \u0647\u0630\u0627 \u0627\u0644\u0642\u0633\u0645."
      })]
    })]
  });
}

/* =====================================
   4. التطبيق الرئيسي
===================================== */

function MidadApp() {
  var _useState139 = useState(null),
    _useState140 = _slicedToArray(_useState139, 2),
    user = _useState140[0],
    setUser = _useState140[1];
  var _useState141 = useState(true),
    _useState142 = _slicedToArray(_useState141, 2),
    checkingSession = _useState142[0],
    setCheckingSession = _useState142[1];
  var _useState143 = useState("home"),
    _useState144 = _slicedToArray(_useState143, 2),
    activePage = _useState144[0],
    setActivePage = _useState144[1];
  var _useState145 = useState(false),
    _useState146 = _slicedToArray(_useState145, 2),
    showSettings = _useState146[0],
    setShowSettings = _useState146[1];
  var _useState147 = useState(false),
    _useState148 = _slicedToArray(_useState147, 2),
    showAdmin = _useState148[0],
    setShowAdmin = _useState148[1];
  var _useState149 = useState(false),
    _useState150 = _slicedToArray(_useState149, 2),
    showComposer = _useState150[0],
    setShowComposer = _useState150[1];
  var _useState151 = useState(null),
    _useState152 = _slicedToArray(_useState151, 2),
    editingPost = _useState152[0],
    setEditingPost = _useState152[1];
  var _useState153 = useState(null),
    _useState154 = _slicedToArray(_useState153, 2),
    selectedPost = _useState154[0],
    setSelectedPost = _useState154[1];
  var _useState155 = useState(false),
    _useState156 = _slicedToArray(_useState155, 2),
    showEditProfile = _useState156[0],
    setShowEditProfile = _useState156[1];
  var _useState157 = useState(DEFAULT_PREFERENCES),
    _useState158 = _slicedToArray(_useState157, 2),
    preferences = _useState158[0],
    setPreferences = _useState158[1];
  var _useState159 = useState([]),
    _useState160 = _slicedToArray(_useState159, 2),
    follows = _useState160[0],
    setFollows = _useState160[1];
  var _useMidadPosts = useMidadPosts(user),
    posts = _useMidadPosts.posts,
    profiles = _useMidadPosts.profiles,
    favorites = _useMidadPosts.favorites,
    reposts = _useMidadPosts.reposts,
    comments = _useMidadPosts.comments,
    loading = _useMidadPosts.loading,
    error = _useMidadPosts.error,
    loadPosts = _useMidadPosts.loadPosts,
    getPostStats = _useMidadPosts.getPostStats,
    toggleLike = _useMidadPosts.toggleLike,
    toggleFavorite = _useMidadPosts.toggleFavorite,
    toggleRepost = _useMidadPosts.toggleRepost;
  var profile = profiles[user === null || user === void 0 ? void 0 : user.id] || {};

  /* التحقق من جلسة الدخول */

  useEffect(function () {
    var active = true;
    function checkSession() {
      return _checkSession.apply(this, arguments);
    }
    function _checkSession() {
      _checkSession = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee23() {
        var _data$session;
        var _yield$supabase$auth$3, data, error_0;
        return _regeneratorRuntime().wrap(function _callee23$(_context23) {
          while (1) switch (_context23.prev = _context23.next) {
            case 0:
              _context23.next = 2;
              return supabase.auth.getSession();
            case 2:
              _yield$supabase$auth$3 = _context23.sent;
              data = _yield$supabase$auth$3.data;
              error_0 = _yield$supabase$auth$3.error;
              if (active) {
                _context23.next = 7;
                break;
              }
              return _context23.abrupt("return");
            case 7:
              if (error_0) {
                console.error("Session error:", error_0);
              }
              setUser((data === null || data === void 0 || (_data$session = data.session) === null || _data$session === void 0 ? void 0 : _data$session.user) || null);
              setCheckingSession(false);
            case 10:
            case "end":
              return _context23.stop();
          }
        }, _callee23);
      }));
      return _checkSession.apply(this, arguments);
    }
    checkSession();
    var _supabase$auth$onAuth = supabase.auth.onAuthStateChange(function (_event, session) {
        if (!active) return;
        setUser((session === null || session === void 0 ? void 0 : session.user) || null);
        setCheckingSession(false);
      }),
      subscription = _supabase$auth$onAuth.data.subscription;
    return function () {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  /* تحميل التفضيلات */

  useEffect(function () {
    if (!(user !== null && user !== void 0 && user.id)) {
      setPreferences(DEFAULT_PREFERENCES);
      return;
    }
    var active_0 = true;
    function loadPreferences() {
      return _loadPreferences.apply(this, arguments);
    }
    function _loadPreferences() {
      _loadPreferences = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee24() {
        var _yield$supabase$from$26, data_0, error_1;
        return _regeneratorRuntime().wrap(function _callee24$(_context24) {
          while (1) switch (_context24.prev = _context24.next) {
            case 0:
              _context24.next = 2;
              return supabase.from("user_preferences").select("*").eq("user_id", user.id).maybeSingle();
            case 2:
              _yield$supabase$from$26 = _context24.sent;
              data_0 = _yield$supabase$from$26.data;
              error_1 = _yield$supabase$from$26.error;
              if (active_0) {
                _context24.next = 7;
                break;
              }
              return _context24.abrupt("return");
            case 7:
              if (!error_1) {
                _context24.next = 10;
                break;
              }
              console.error("Preferences loading error:", error_1);
              return _context24.abrupt("return");
            case 10:
              setPreferences(_objectSpread(_objectSpread({}, DEFAULT_PREFERENCES), data_0 || {}));
            case 11:
            case "end":
              return _context24.stop();
          }
        }, _callee24);
      }));
      return _loadPreferences.apply(this, arguments);
    }
    loadPreferences();
    return function () {
      active_0 = false;
    };
  }, [user === null || user === void 0 ? void 0 : user.id]);

  /* تحميل المتابعات */

  var loadFollows = useCallback(/*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee25() {
    var _yield$supabase$from$27, data_1, error_2;
    return _regeneratorRuntime().wrap(function _callee25$(_context25) {
      while (1) switch (_context25.prev = _context25.next) {
        case 0:
          if (user !== null && user !== void 0 && user.id) {
            _context25.next = 3;
            break;
          }
          setFollows([]);
          return _context25.abrupt("return");
        case 3:
          _context25.next = 5;
          return supabase.from("follows").select("*").eq("follower_id", user.id);
        case 5:
          _yield$supabase$from$27 = _context25.sent;
          data_1 = _yield$supabase$from$27.data;
          error_2 = _yield$supabase$from$27.error;
          if (!error_2) {
            _context25.next = 11;
            break;
          }
          console.error("Follows loading error:", error_2);
          return _context25.abrupt("return");
        case 11:
          setFollows(data_1 || []);
        case 12:
        case "end":
          return _context25.stop();
      }
    }, _callee25);
  })), [user === null || user === void 0 ? void 0 : user.id]);
  useEffect(function () {
    loadFollows();
  }, [loadFollows]);

  /* تحديث الملف الشخصي */

  var refreshProfile = useCallback(/*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee26() {
    return _regeneratorRuntime().wrap(function _callee26$(_context26) {
      while (1) switch (_context26.prev = _context26.next) {
        case 0:
          _context26.next = 2;
          return loadPosts();
        case 2:
        case "end":
          return _context26.stop();
      }
    }, _callee26);
  })), [loadPosts]);

  /* تسجيل الخروج */
  function handleLogout() {
    return _handleLogout.apply(this, arguments);
  }
  /* حذف منشور */
  function _handleLogout() {
    _handleLogout = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee27() {
      var _yield$supabase$auth$4, error_3;
      return _regeneratorRuntime().wrap(function _callee27$(_context27) {
        while (1) switch (_context27.prev = _context27.next) {
          case 0:
            _context27.next = 2;
            return supabase.auth.signOut();
          case 2:
            _yield$supabase$auth$4 = _context27.sent;
            error_3 = _yield$supabase$auth$4.error;
            if (!error_3) {
              _context27.next = 7;
              break;
            }
            console.error("Logout error:", error_3);
            return _context27.abrupt("return");
          case 7:
            setUser(null);
            setActivePage("home");
            setShowSettings(false);
            setShowAdmin(false);
            setShowComposer(false);
            setEditingPost(null);
            setSelectedPost(null);
            setShowEditProfile(false);
          case 15:
          case "end":
            return _context27.stop();
        }
      }, _callee27);
    }));
    return _handleLogout.apply(this, arguments);
  }
  function handleDeletePost(_x16) {
    return _handleDeletePost.apply(this, arguments);
  }
  /* حفظ المنشور أو تعديله */
  function _handleDeletePost() {
    _handleDeletePost = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee28(post) {
      var _yield$supabase$from$28, error_4;
      return _regeneratorRuntime().wrap(function _callee28$(_context28) {
        while (1) switch (_context28.prev = _context28.next) {
          case 0:
            if (window.confirm("هل أنت متأكدة من حذف هذه الكتابة؟")) {
              _context28.next = 2;
              break;
            }
            return _context28.abrupt("return");
          case 2:
            _context28.next = 4;
            return supabase.from("posts")["delete"]().eq("id", post.id).eq("user_id", user.id);
          case 4:
            _yield$supabase$from$28 = _context28.sent;
            error_4 = _yield$supabase$from$28.error;
            if (!error_4) {
              _context28.next = 9;
              break;
            }
            window.alert(getErrorMessage(error_4));
            return _context28.abrupt("return");
          case 9:
            _context28.next = 11;
            return loadPosts();
          case 11:
          case "end":
            return _context28.stop();
        }
      }, _callee28);
    }));
    return _handleDeletePost.apply(this, arguments);
  }
  function handlePublished() {
    return _handlePublished.apply(this, arguments);
  }
  /* اختيار صفحة */
  function _handlePublished() {
    _handlePublished = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee29() {
      return _regeneratorRuntime().wrap(function _callee29$(_context29) {
        while (1) switch (_context29.prev = _context29.next) {
          case 0:
            setShowComposer(false);
            setEditingPost(null);
            _context29.next = 4;
            return loadPosts();
          case 4:
          case "end":
            return _context29.stop();
        }
      }, _callee29);
    }));
    return _handlePublished.apply(this, arguments);
  }
  function navigate(page) {
    setActivePage(page);
    setShowSettings(false);
    setShowAdmin(false);
  }
  if (checkingSession) {
    return /*#__PURE__*/_jsx(LoadingMessage, {
      text: "\u062C\u0627\u0631\u064D \u0641\u062A\u062D \u0645\u0650\u062F\u0627\u062F..."
    });
  }
  if (!user) {
    return /*#__PURE__*/_jsx("div", {
      className: "midad-app",
      children: /*#__PURE__*/_jsx(AuthScreen, {
        onAuth: setUser
      })
    });
  }
  var appClass = preferences.dark_mode ? "midad-app midad-dark" : "midad-app";
  if (showComposer) {
    return /*#__PURE__*/_jsx("div", {
      className: appClass,
      children: /*#__PURE__*/_jsx("main", {
        className: "midad-main",
        children: /*#__PURE__*/_jsx(PostComposer, {
          user: user,
          initialPost: editingPost,
          onPublished: handlePublished,
          onCancel: function onCancel() {
            setShowComposer(false);
            setEditingPost(null);
          }
        })
      })
    });
  }
  if (showEditProfile) {
    return /*#__PURE__*/_jsx("div", {
      className: appClass,
      children: /*#__PURE__*/_jsx(EditProfileModal, {
        user: user,
        profile: profile,
        onClose: function onClose() {
          return setShowEditProfile(false);
        },
        onSaved: refreshProfile
      })
    });
  }
  if (showSettings) {
    return /*#__PURE__*/_jsxs("div", {
      className: appClass,
      children: [/*#__PURE__*/_jsx(MidadHeader, {
        user: user,
        profile: profile,
        onSettings: function onSettings() {
          return setShowSettings(false);
        }
      }), /*#__PURE__*/_jsx("main", {
        className: "midad-main",
        children: /*#__PURE__*/_jsx(SettingsSection, {
          user: user,
          preferences: preferences,
          onPreferencesChange: setPreferences,
          onBack: function onBack() {
            return setShowSettings(false);
          },
          onLogout: handleLogout,
          onAdmin: function onAdmin() {
            setShowSettings(false);
            setShowAdmin(true);
          }
        })
      })]
    });
  }
  if (showAdmin) {
    return /*#__PURE__*/_jsxs("div", {
      className: appClass,
      children: [/*#__PURE__*/_jsx(MidadHeader, {
        user: user,
        profile: profile,
        onSettings: function onSettings() {
          return setShowAdmin(false);
        }
      }), /*#__PURE__*/_jsx("main", {
        className: "midad-main",
        children: /*#__PURE__*/_jsx(AdminSection, {
          user: user,
          onBack: function onBack() {
            return setShowAdmin(false);
          }
        })
      })]
    });
  }
  var currentSection;
  if (activePage === "home") {
    currentSection = /*#__PURE__*/_jsx(HomeSection, {
      user: user,
      posts: posts,
      profiles: profiles,
      follows: follows,
      getPostStats: getPostStats,
      onLike: toggleLike,
      onSave: toggleFavorite,
      onRepost: toggleRepost,
      onComment: setSelectedPost,
      onEdit: function onEdit(post_0) {
        setEditingPost(post_0);
        setShowComposer(true);
      },
      onDelete: handleDeletePost,
      onOpenProfile: function onOpenProfile() {
        return setActivePage("account");
      },
      onOpenPost: setSelectedPost,
      onCreatePost: function onCreatePost() {
        return setShowComposer(true);
      },
      onRefresh: loadPosts,
      loading: loading,
      error: error
    });
  } else if (activePage === "myspace") {
    currentSection = /*#__PURE__*/_jsx(MySpaceSectionCurrent, {
      user: user,
      posts: posts,
      profiles: profiles,
      getPostStats: getPostStats,
      onLike: toggleLike,
      onSave: toggleFavorite,
      onRepost: toggleRepost,
      onComment: setSelectedPost,
      onEdit: function onEdit(post_1) {
        setEditingPost(post_1);
        setShowComposer(true);
      },
      onDelete: handleDeletePost,
      onOpenProfile: function onOpenProfile() {
        return setActivePage("account");
      },
      onOpenPost: setSelectedPost,
      onCreatePost: function onCreatePost() {
        return setShowComposer(true);
      }
    });
  } else if (activePage === "community") {
    currentSection = /*#__PURE__*/_jsx(CommunitySection, {
      user: user,
      posts: posts,
      profiles: profiles,
      getPostStats: getPostStats,
      onLike: toggleLike,
      onSave: toggleFavorite,
      onRepost: toggleRepost,
      onComment: setSelectedPost,
      onEdit: function onEdit(post_2) {
        setEditingPost(post_2);
        setShowComposer(true);
      },
      onDelete: handleDeletePost,
      onOpenProfile: function onOpenProfile() {
        return setActivePage("account");
      },
      onOpenPost: setSelectedPost
    });
  } else if (activePage === "athar") {
    currentSection = /*#__PURE__*/_jsx(AtharSection, {
      user: user,
      onOpenProfile: function onOpenProfile() {
        return setActivePage("account");
      }
    });
  } else {
    currentSection = /*#__PURE__*/_jsx(AccountSection, {
      user: user,
      profile: profile,
      posts: posts,
      profiles: profiles,
      favorites: favorites,
      reposts: reposts,
      preferences: preferences,
      onEditProfile: function onEditProfile() {
        return setShowEditProfile(true);
      },
      onOpenProfile: function onOpenProfile() {
        return setActivePage("account");
      },
      onEdit: function onEdit(post_3) {
        setEditingPost(post_3);
        setShowComposer(true);
      },
      onOpenPost: setSelectedPost,
      onRefresh: loadPosts
    });
  }
  return /*#__PURE__*/_jsxs("div", {
    className: appClass,
    children: [/*#__PURE__*/_jsx(MidadHeader, {
      user: user,
      profile: profile,
      onSettings: function onSettings() {
        return setShowSettings(true);
      }
    }), /*#__PURE__*/_jsx("main", {
      className: "midad-main",
      children: currentSection
    }), /*#__PURE__*/_jsx(BottomNavigation, {
      activePage: activePage,
      onNavigate: navigate
    }), selectedPost && /*#__PURE__*/_jsx(CommentsModal, {
      post: selectedPost,
      user: user,
      profiles: profiles,
      comments: comments,
      onClose: function onClose() {
        return setSelectedPost(null);
      },
      onRefresh: loadPosts
    })]
  });
}

/* =====================================
   تشغيل التطبيق
===================================== */

export default MidadApp;