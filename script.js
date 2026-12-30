function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }
function _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }
function _regeneratorRuntime() { "use strict"; /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */ _regeneratorRuntime = function _regeneratorRuntime() { return e; }; var t, e = {}, r = Object.prototype, n = r.hasOwnProperty, o = Object.defineProperty || function (t, e, r) { t[e] = r.value; }, i = "function" == typeof Symbol ? Symbol : {}, a = i.iterator || "@@iterator", c = i.asyncIterator || "@@asyncIterator", u = i.toStringTag || "@@toStringTag"; function define(t, e, r) { return Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }), t[e]; } try { define({}, ""); } catch (t) { define = function define(t, e, r) { return t[e] = r; }; } function wrap(t, e, r, n) { var i = e && e.prototype instanceof Generator ? e : Generator, a = Object.create(i.prototype), c = new Context(n || []); return o(a, "_invoke", { value: makeInvokeMethod(t, r, c) }), a; } function tryCatch(t, e, r) { try { return { type: "normal", arg: t.call(e, r) }; } catch (t) { return { type: "throw", arg: t }; } } e.wrap = wrap; var h = "suspendedStart", l = "suspendedYield", f = "executing", s = "completed", y = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} var p = {}; define(p, a, function () { return this; }); var d = Object.getPrototypeOf, v = d && d(d(values([]))); v && v !== r && n.call(v, a) && (p = v); var g = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(p); function defineIteratorMethods(t) { ["next", "throw", "return"].forEach(function (e) { define(t, e, function (t) { return this._invoke(e, t); }); }); } function AsyncIterator(t, e) { function invoke(r, o, i, a) { var c = tryCatch(t[r], t, o); if ("throw" !== c.type) { var u = c.arg, h = u.value; return h && "object" == _typeof(h) && n.call(h, "__await") ? e.resolve(h.__await).then(function (t) { invoke("next", t, i, a); }, function (t) { invoke("throw", t, i, a); }) : e.resolve(h).then(function (t) { u.value = t, i(u); }, function (t) { return invoke("throw", t, i, a); }); } a(c.arg); } var r; o(this, "_invoke", { value: function value(t, n) { function callInvokeWithMethodAndArg() { return new e(function (e, r) { invoke(t, n, e, r); }); } return r = r ? r.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg) : callInvokeWithMethodAndArg(); } }); } function makeInvokeMethod(e, r, n) { var o = h; return function (i, a) { if (o === f) throw Error("Generator is already running"); if (o === s) { if ("throw" === i) throw a; return { value: t, done: !0 }; } for (n.method = i, n.arg = a;;) { var c = n.delegate; if (c) { var u = maybeInvokeDelegate(c, n); if (u) { if (u === y) continue; return u; } } if ("next" === n.method) n.sent = n._sent = n.arg;else if ("throw" === n.method) { if (o === h) throw o = s, n.arg; n.dispatchException(n.arg); } else "return" === n.method && n.abrupt("return", n.arg); o = f; var p = tryCatch(e, r, n); if ("normal" === p.type) { if (o = n.done ? s : l, p.arg === y) continue; return { value: p.arg, done: n.done }; } "throw" === p.type && (o = s, n.method = "throw", n.arg = p.arg); } }; } function maybeInvokeDelegate(e, r) { var n = r.method, o = e.iterator[n]; if (o === t) return r.delegate = null, "throw" === n && e.iterator["return"] && (r.method = "return", r.arg = t, maybeInvokeDelegate(e, r), "throw" === r.method) || "return" !== n && (r.method = "throw", r.arg = new TypeError("The iterator does not provide a '" + n + "' method")), y; var i = tryCatch(o, e.iterator, r.arg); if ("throw" === i.type) return r.method = "throw", r.arg = i.arg, r.delegate = null, y; var a = i.arg; return a ? a.done ? (r[e.resultName] = a.value, r.next = e.nextLoc, "return" !== r.method && (r.method = "next", r.arg = t), r.delegate = null, y) : a : (r.method = "throw", r.arg = new TypeError("iterator result is not an object"), r.delegate = null, y); } function pushTryEntry(t) { var e = { tryLoc: t[0] }; 1 in t && (e.catchLoc = t[1]), 2 in t && (e.finallyLoc = t[2], e.afterLoc = t[3]), this.tryEntries.push(e); } function resetTryEntry(t) { var e = t.completion || {}; e.type = "normal", delete e.arg, t.completion = e; } function Context(t) { this.tryEntries = [{ tryLoc: "root" }], t.forEach(pushTryEntry, this), this.reset(!0); } function values(e) { if (e || "" === e) { var r = e[a]; if (r) return r.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) { var o = -1, i = function next() { for (; ++o < e.length;) if (n.call(e, o)) return next.value = e[o], next.done = !1, next; return next.value = t, next.done = !0, next; }; return i.next = i; } } throw new TypeError(_typeof(e) + " is not iterable"); } return GeneratorFunction.prototype = GeneratorFunctionPrototype, o(g, "constructor", { value: GeneratorFunctionPrototype, configurable: !0 }), o(GeneratorFunctionPrototype, "constructor", { value: GeneratorFunction, configurable: !0 }), GeneratorFunction.displayName = define(GeneratorFunctionPrototype, u, "GeneratorFunction"), e.isGeneratorFunction = function (t) { var e = "function" == typeof t && t.constructor; return !!e && (e === GeneratorFunction || "GeneratorFunction" === (e.displayName || e.name)); }, e.mark = function (t) { return Object.setPrototypeOf ? Object.setPrototypeOf(t, GeneratorFunctionPrototype) : (t.__proto__ = GeneratorFunctionPrototype, define(t, u, "GeneratorFunction")), t.prototype = Object.create(g), t; }, e.awrap = function (t) { return { __await: t }; }, defineIteratorMethods(AsyncIterator.prototype), define(AsyncIterator.prototype, c, function () { return this; }), e.AsyncIterator = AsyncIterator, e.async = function (t, r, n, o, i) { void 0 === i && (i = Promise); var a = new AsyncIterator(wrap(t, r, n, o), i); return e.isGeneratorFunction(r) ? a : a.next().then(function (t) { return t.done ? t.value : a.next(); }); }, defineIteratorMethods(g), define(g, u, "Generator"), define(g, a, function () { return this; }), define(g, "toString", function () { return "[object Generator]"; }), e.keys = function (t) { var e = Object(t), r = []; for (var n in e) r.push(n); return r.reverse(), function next() { for (; r.length;) { var t = r.pop(); if (t in e) return next.value = t, next.done = !1, next; } return next.done = !0, next; }; }, e.values = values, Context.prototype = { constructor: Context, reset: function reset(e) { if (this.prev = 0, this.next = 0, this.sent = this._sent = t, this.done = !1, this.delegate = null, this.method = "next", this.arg = t, this.tryEntries.forEach(resetTryEntry), !e) for (var r in this) "t" === r.charAt(0) && n.call(this, r) && !isNaN(+r.slice(1)) && (this[r] = t); }, stop: function stop() { this.done = !0; var t = this.tryEntries[0].completion; if ("throw" === t.type) throw t.arg; return this.rval; }, dispatchException: function dispatchException(e) { if (this.done) throw e; var r = this; function handle(n, o) { return a.type = "throw", a.arg = e, r.next = n, o && (r.method = "next", r.arg = t), !!o; } for (var o = this.tryEntries.length - 1; o >= 0; --o) { var i = this.tryEntries[o], a = i.completion; if ("root" === i.tryLoc) return handle("end"); if (i.tryLoc <= this.prev) { var c = n.call(i, "catchLoc"), u = n.call(i, "finallyLoc"); if (c && u) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } else if (c) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); } else { if (!u) throw Error("try statement without catch or finally"); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } } } }, abrupt: function abrupt(t, e) { for (var r = this.tryEntries.length - 1; r >= 0; --r) { var o = this.tryEntries[r]; if (o.tryLoc <= this.prev && n.call(o, "finallyLoc") && this.prev < o.finallyLoc) { var i = o; break; } } i && ("break" === t || "continue" === t) && i.tryLoc <= e && e <= i.finallyLoc && (i = null); var a = i ? i.completion : {}; return a.type = t, a.arg = e, i ? (this.method = "next", this.next = i.finallyLoc, y) : this.complete(a); }, complete: function complete(t, e) { if ("throw" === t.type) throw t.arg; return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && e && (this.next = e), y; }, finish: function finish(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.finallyLoc === t) return this.complete(r.completion, r.afterLoc), resetTryEntry(r), y; } }, "catch": function _catch(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.tryLoc === t) { var n = r.completion; if ("throw" === n.type) { var o = n.arg; resetTryEntry(r); } return o; } } throw Error("illegal catch attempt"); }, delegateYield: function delegateYield(e, r, n) { return this.delegate = { iterator: values(e), resultName: r, nextLoc: n }, "next" === this.method && (this.arg = t), y; } }, e; }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
import { c as _c } from "react/compiler-runtime";
import React, { useState, useEffect, useCallback, useMemo, useRef } from "react";
import { createClient } from "@supabase/supabase-js";
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
var APP_NAME = "مِداد";
var SUPABASE_URL = "https://slcgenbcbxykdwoetrze.supabase.co";

// ضعي هنا مفتاح anon / publishable القديم نفسه من مشروعك
var SUPABASE_ANON_KEY = "sb_publishable_S2cxuWvmUtlxBoO2QA6N6g_rYcQ19JS";
var supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
var MIDAD_ICON_URL = "https://slcgenbcbxykdwoetrze.supabase.co/storage/v1/object/public/midad-assets/file_000000004d849211a9a5ebd898c9f799.png";
var POST_TYPES = ["نص نثري", "قصيدة", "خاطرة", "مقال", "رواية"];
var VISIBILITY_OPTIONS = [{
  value: "public",
  label: "الجميع"
}, {
  value: "followers",
  label: "المتابعون فقط"
}, {
  value: "private",
  label: "أنا فقط"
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
function isValidUser(user) {
  return Boolean(user && user.id);
}
function isValidPost(post) {
  return Boolean(post && post.id && post.user_id && typeof post.content === "string");
}
function getErrorMessage(error) {
  return (error === null || error === void 0 ? void 0 : error.message) || (error === null || error === void 0 ? void 0 : error.details) || "حدث خطأ غير متوقع. حاولي مرة أخرى.";
}
function normalizeProfile(profile) {
  if (!profile) return null;
  return _objectSpread(_objectSpread({}, profile), {}, {
    full_name: profile.full_name || "",
    username: profile.username || "",
    bio: profile.bio || "",
    avatar_url: profile.avatar_url || ""
  });
}
function getProfileName(profile) {
  return (profile === null || profile === void 0 ? void 0 : profile.full_name) || (profile === null || profile === void 0 ? void 0 : profile.username) || "عضو مِداد";
}
function formatDate(value) {
  if (!value) return "";
  var date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("ar-SA", {
    year: "numeric",
    month: "short",
    day: "numeric"
  });
}
function formatCount(value) {
  return new Intl.NumberFormat("ar-SA").format(Number(value) || 0);
}
function fieldLabel(text) {
  return /*#__PURE__*/_jsx("label", {
    className: "midad-label",
    children: text
  });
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
  var $ = _c(2);
  var t1 = t0.text;
  var text = t1 === undefined ? "\u062C\u0627\u0631\u064D \u0627\u0644\u062A\u062D\u0645\u064A\u0644..." : t1;
  var t2;
  if ($[0] !== text) {
    t2 = /*#__PURE__*/_jsx("div", {
      className: "midad-loading",
      children: text
    });
    $[0] = text;
    $[1] = t2;
  } else {
    t2 = $[1];
  }
  return t2;
}

/* =========================
   الجزء الثالث: الشاشات الأساسية
========================= */

function MidadStyles() {
  var $ = _c(1);
  var t0;
  if ($[0] === Symbol["for"]("react.memo_cache_sentinel")) {
    t0 = /*#__PURE__*/_jsx("style", {
      children: "\n        .midad-auth {\n          width: min(100% - 28px, 440px);\n          margin: 55px auto;\n        }\n\n        .midad-auth-logo {\n          text-align: center;\n          margin-bottom: 28px;\n        }\n\n        .midad-auth-logo h1 {\n          margin: 10px 0 0;\n          color: #76283D;\n          font-family: 'Amiri', serif;\n          font-size: 42px;\n        }\n\n        .midad-auth-logo p {\n          margin: 5px 0;\n          color: #827687;\n          font-size: 13px;\n        }\n\n        .midad-auth-tabs {\n          display: flex;\n          gap: 8px;\n          margin-bottom: 20px;\n          padding: 5px;\n          border-radius: 12px;\n          background: #F1E9DE;\n        }\n\n        .midad-auth-tabs button {\n          flex: 1;\n          padding: 10px;\n          border: 0;\n          border-radius: 9px;\n          background: transparent;\n          color: #716579;\n        }\n\n        .midad-auth-tabs button.active {\n          background: #FFFCF7;\n          color: #76283D;\n          font-weight: 700;\n        }\n\n        .midad-password-wrap {\n          position: relative;\n        }\n\n        .midad-password-wrap input {\n          padding-left: 48px;\n        }\n\n        .midad-password-toggle {\n          position: absolute;\n          left: 8px;\n          top: 50%;\n          transform: translateY(-50%);\n          border: 0;\n          background: transparent;\n          color: #76283D;\n          font-size: 12px;\n        }\n\n        .midad-auth-submit {\n          width: 100%;\n          margin-top: 20px;\n        }\n      "
    });
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  return t0;
}
function MidadLogo(t0) {
  var $ = _c(6);
  var t1 = t0.subtitle;
  var subtitle = t1 === undefined ? true : t1;
  var t2;
  var t3;
  if ($[0] === Symbol["for"]("react.memo_cache_sentinel")) {
    t2 = /*#__PURE__*/_jsx("img", {
      src: MIDAD_ICON_URL,
      alt: "\u0634\u0639\u0627\u0631 \u0645\u0650\u062F\u0627\u062F",
      onError: _temp
    });
    t3 = /*#__PURE__*/_jsx("div", {
      children: "\u0645\u0650\u062F\u0627\u062F"
    });
    $[0] = t2;
    $[1] = t3;
  } else {
    t2 = $[0];
    t3 = $[1];
  }
  var t4;
  if ($[2] !== subtitle) {
    t4 = subtitle && /*#__PURE__*/_jsx("div", {
      className: "midad-logo-subtitle",
      children: "\u0645\u0633\u0627\u062D\u0629 \u0644\u0644\u0643\u0644\u0645\u0629\u060C \u0648\u0644\u0645\u0646 \u064A\u062D\u0645\u0644\u0647\u0627."
    });
    $[2] = subtitle;
    $[3] = t4;
  } else {
    t4 = $[3];
  }
  var t5;
  if ($[4] !== t4) {
    t5 = /*#__PURE__*/_jsxs("div", {
      className: "midad-logo",
      children: [t2, /*#__PURE__*/_jsxs("div", {
        children: [t3, t4]
      })]
    });
    $[4] = t4;
    $[5] = t5;
  } else {
    t5 = $[5];
  }
  return t5;
}
function _temp(event) {
  event.currentTarget.style.display = "none";
}
function UserAvatar(t0) {
  var $ = _c(5);
  var profile = t0.profile,
    t1 = t0.size;
  var size = t1 === undefined ? 43 : t1;
  var t2;
  if ($[0] !== profile || $[1] !== size) {
    var name = getProfileName(profile);
    var t3;
    if ($[3] !== size) {
      t3 = {
        width: size,
        height: size,
        flexBasis: size
      };
      $[3] = size;
      $[4] = t3;
    } else {
      t3 = $[4];
    }
    t2 = /*#__PURE__*/_jsx("div", {
      className: "midad-avatar",
      style: t3,
      children: profile !== null && profile !== void 0 && profile.avatar_url ? /*#__PURE__*/_jsx("img", {
        src: profile.avatar_url,
        alt: name
      }) : name.slice(0, 1)
    });
    $[0] = profile;
    $[1] = size;
    $[2] = t2;
  } else {
    t2 = $[2];
  }
  return t2;
}
function AuthScreen(_ref) {
  var onAuthenticated = _ref.onAuthenticated;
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
  var _useState17 = useState(""),
    _useState18 = _slicedToArray(_useState17, 2),
    success = _useState18[0],
    setSuccess = _useState18[1];
  function handleSubmit(_x) {
    return _handleSubmit.apply(this, arguments);
  }
  function _handleSubmit() {
    _handleSubmit = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee(event) {
      var _yield$supabase$auth$, data, authError, _yield$supabase$auth$2, data_0, authError_0;
      return _regeneratorRuntime().wrap(function _callee$(_context) {
        while (1) switch (_context.prev = _context.next) {
          case 0:
            event.preventDefault();
            setError("");
            setSuccess("");
            if (!(!email.trim() || !password)) {
              _context.next = 6;
              break;
            }
            setError("أكملي البريد الإلكتروني وكلمة المرور.");
            return _context.abrupt("return");
          case 6:
            if (!(password.length < 6)) {
              _context.next = 9;
              break;
            }
            setError("كلمة المرور يجب ألا تقل عن 6 أحرف.");
            return _context.abrupt("return");
          case 9:
            if (!(mode === "signup" && (!fullName.trim() || !username.trim()))) {
              _context.next = 12;
              break;
            }
            setError("أكملي الاسم واسم المستخدم.");
            return _context.abrupt("return");
          case 12:
            setLoading(true);
            _context.prev = 13;
            if (!(mode === "login")) {
              _context.next = 25;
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
            onAuthenticated === null || onAuthenticated === void 0 || onAuthenticated(data.user);
            _context.next = 33;
            break;
          case 25:
            _context.next = 27;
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
          case 27:
            _yield$supabase$auth$2 = _context.sent;
            data_0 = _yield$supabase$auth$2.data;
            authError_0 = _yield$supabase$auth$2.error;
            if (!authError_0) {
              _context.next = 32;
              break;
            }
            throw authError_0;
          case 32:
            if (data_0.user && data_0.session) {
              onAuthenticated === null || onAuthenticated === void 0 || onAuthenticated(data_0.user);
            } else {
              setSuccess("تم إنشاء الحساب. تحققي من بريدك الإلكتروني إذا طُلب منك ذلك.");
            }
          case 33:
            _context.next = 38;
            break;
          case 35:
            _context.prev = 35;
            _context.t0 = _context["catch"](13);
            setError(getErrorMessage(_context.t0));
          case 38:
            _context.prev = 38;
            setLoading(false);
            return _context.finish(38);
          case 41:
          case "end":
            return _context.stop();
        }
      }, _callee, null, [[13, 35, 38, 41]]);
    }));
    return _handleSubmit.apply(this, arguments);
  }
  return /*#__PURE__*/_jsxs("div", {
    className: "midad-app",
    children: [/*#__PURE__*/_jsx(MidadStyles, {}), /*#__PURE__*/_jsxs("div", {
      className: "midad-auth",
      children: [/*#__PURE__*/_jsxs("div", {
        className: "midad-auth-logo",
        children: [/*#__PURE__*/_jsx(MidadLogo, {}), /*#__PURE__*/_jsx("h1", {
          className: "midad-title",
          children: "\u0623\u0647\u0644\u064B\u0627 \u0628\u0643 \u0641\u064A \u0645\u0650\u062F\u0627\u062F"
        }), /*#__PURE__*/_jsx("p", {
          className: "midad-subtitle",
          children: "\u0645\u0633\u0627\u062D\u0629 \u0644\u0644\u0643\u0644\u0645\u0629\u060C \u0648\u0644\u0645\u0646 \u064A\u062D\u0645\u0644\u0647\u0627."
        })]
      }), /*#__PURE__*/_jsxs("section", {
        className: "midad-card",
        children: [/*#__PURE__*/_jsxs("div", {
          className: "midad-auth-tabs",
          children: [/*#__PURE__*/_jsx("button", {
            type: "button",
            className: mode === "login" ? "active" : "",
            onClick: function onClick() {
              setMode("login");
              setError("");
              setSuccess("");
            },
            children: "\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644"
          }), /*#__PURE__*/_jsx("button", {
            type: "button",
            className: mode === "signup" ? "active" : "",
            onClick: function onClick() {
              setMode("signup");
              setError("");
              setSuccess("");
            },
            children: "\u0625\u0646\u0634\u0627\u0621 \u062D\u0633\u0627\u0628"
          })]
        }), /*#__PURE__*/_jsxs("form", {
          onSubmit: handleSubmit,
          children: [mode === "signup" && /*#__PURE__*/_jsxs(_Fragment, {
            children: [fieldLabel("الاسم"), /*#__PURE__*/_jsx("input", {
              className: "midad-input",
              value: fullName,
              onChange: function onChange(event_0) {
                return setFullName(event_0.target.value);
              },
              placeholder: "\u0627\u0633\u0645\u0643",
              required: true
            }), fieldLabel("اسم المستخدم"), /*#__PURE__*/_jsx("input", {
              className: "midad-input",
              value: username,
              onChange: function onChange(event_1) {
                return setUsername(event_1.target.value);
              },
              placeholder: "\u0627\u0633\u0645 \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645",
              required: true
            })]
          }), fieldLabel("البريد الإلكتروني"), /*#__PURE__*/_jsx("input", {
            className: "midad-input",
            type: "email",
            value: email,
            onChange: function onChange(event_2) {
              return setEmail(event_2.target.value);
            },
            placeholder: "example@email.com",
            autoComplete: "email",
            required: true
          }), fieldLabel("كلمة المرور"), /*#__PURE__*/_jsxs("div", {
            className: "midad-password-wrap",
            children: [/*#__PURE__*/_jsx("input", {
              className: "midad-input",
              type: showPassword ? "text" : "password",
              value: password,
              onChange: function onChange(event_3) {
                return setPassword(event_3.target.value);
              },
              placeholder: "\u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631",
              autoComplete: mode === "login" ? "current-password" : "new-password",
              required: true
            }), /*#__PURE__*/_jsx("button", {
              className: "midad-password-toggle",
              type: "button",
              onClick: function onClick() {
                return setShowPassword(function (value) {
                  return !value;
                });
              },
              children: showPassword ? "إخفاء" : "إظهار"
            })]
          }), /*#__PURE__*/_jsx(ErrorMessage, {
            message: error
          }), success && /*#__PURE__*/_jsx("div", {
            className: "midad-muted",
            children: success
          }), /*#__PURE__*/_jsx("button", {
            className: "midad-primary midad-auth-submit",
            type: "submit",
            disabled: loading,
            children: loading ? "جارٍ التنفيذ..." : mode === "login" ? "دخول" : "إنشاء الحساب"
          })]
        })]
      })]
    })]
  });
}

/* =========================
   محرر المنشورات
========================= */

function PostComposer(_ref2) {
  var user = _ref2.user,
    _ref2$editPost = _ref2.editPost,
    editPost = _ref2$editPost === void 0 ? null : _ref2$editPost,
    onPublished = _ref2.onPublished,
    onCancel = _ref2.onCancel;
  var _useState19 = useState((editPost === null || editPost === void 0 ? void 0 : editPost.content) || ""),
    _useState20 = _slicedToArray(_useState19, 2),
    content = _useState20[0],
    setContent = _useState20[1];
  var _useState21 = useState((editPost === null || editPost === void 0 ? void 0 : editPost.type) || "نص نثري"),
    _useState22 = _slicedToArray(_useState21, 2),
    type = _useState22[0],
    setType = _useState22[1];
  var _useState23 = useState((editPost === null || editPost === void 0 ? void 0 : editPost.visibility) || "public"),
    _useState24 = _slicedToArray(_useState23, 2),
    visibility = _useState24[0],
    setVisibility = _useState24[1];
  var _useState25 = useState(false),
    _useState26 = _slicedToArray(_useState25, 2),
    saving = _useState26[0],
    setSaving = _useState26[1];
  var _useState27 = useState(""),
    _useState28 = _slicedToArray(_useState27, 2),
    error = _useState28[0],
    setError = _useState28[1];
  useEffect(function () {
    setContent((editPost === null || editPost === void 0 ? void 0 : editPost.content) || "");
    setType((editPost === null || editPost === void 0 ? void 0 : editPost.type) || "نص نثري");
    setVisibility((editPost === null || editPost === void 0 ? void 0 : editPost.visibility) || "public");
    setError("");
  }, [editPost === null || editPost === void 0 ? void 0 : editPost.id]);
  function handleSubmit(_x2) {
    return _handleSubmit2.apply(this, arguments);
  }
  function _handleSubmit2() {
    _handleSubmit2 = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee2(event) {
      var result;
      return _regeneratorRuntime().wrap(function _callee2$(_context2) {
        while (1) switch (_context2.prev = _context2.next) {
          case 0:
            event.preventDefault();
            if (user !== null && user !== void 0 && user.id) {
              _context2.next = 4;
              break;
            }
            setError("سجّلي الدخول أولًا.");
            return _context2.abrupt("return");
          case 4:
            if (content.trim()) {
              _context2.next = 7;
              break;
            }
            setError("اكتبي نصك قبل النشر.");
            return _context2.abrupt("return");
          case 7:
            setSaving(true);
            setError("");
            _context2.prev = 9;
            if (!(editPost !== null && editPost !== void 0 && editPost.id)) {
              _context2.next = 16;
              break;
            }
            _context2.next = 13;
            return supabase.from("posts").update({
              content: content.trim(),
              type: type,
              visibility: visibility,
              updated_at: new Date().toISOString()
            }).eq("id", editPost.id).eq("user_id", user.id).select("*").single();
          case 13:
            result = _context2.sent;
            _context2.next = 19;
            break;
          case 16:
            _context2.next = 18;
            return supabase.from("posts").insert({
              user_id: user.id,
              content: content.trim(),
              type: type,
              visibility: visibility
            }).select("*").single();
          case 18:
            result = _context2.sent;
          case 19:
            if (!result.error) {
              _context2.next = 21;
              break;
            }
            throw result.error;
          case 21:
            setContent("");
            setType("نص نثري");
            setVisibility("public");
            if (onPublished) onPublished(result.data);
            _context2.next = 30;
            break;
          case 27:
            _context2.prev = 27;
            _context2.t0 = _context2["catch"](9);
            setError(getErrorMessage(_context2.t0));
          case 30:
            _context2.prev = 30;
            setSaving(false);
            return _context2.finish(30);
          case 33:
          case "end":
            return _context2.stop();
        }
      }, _callee2, null, [[9, 27, 30, 33]]);
    }));
    return _handleSubmit2.apply(this, arguments);
  }
  return /*#__PURE__*/_jsxs("form", {
    className: "midad-card midad-composer",
    onSubmit: handleSubmit,
    children: [/*#__PURE__*/_jsx("h3", {
      children: editPost ? "تعديل النص" : "ماذا تودّين أن تكتبي؟"
    }), /*#__PURE__*/_jsx("textarea", {
      className: "midad-textarea",
      value: content,
      onChange: function onChange(e) {
        return setContent(e.target.value);
      },
      placeholder: "\u0627\u062A\u0631\u0643\u064A \u0644\u0644\u0643\u0644\u0645\u0627\u062A \u0645\u0633\u0627\u062D\u0629...",
      rows: 9,
      maxLength: 1000000,
      disabled: saving
    }), /*#__PURE__*/_jsxs("div", {
      className: "midad-field",
      children: [/*#__PURE__*/_jsx("label", {
        className: "midad-label",
        children: "\u0646\u0648\u0639 \u0627\u0644\u0643\u062A\u0627\u0628\u0629"
      }), /*#__PURE__*/_jsx("select", {
        className: "midad-input",
        value: type,
        onChange: function onChange(e_0) {
          return setType(e_0.target.value);
        },
        disabled: saving,
        children: POST_TYPES.map(function (item) {
          return /*#__PURE__*/_jsx("option", {
            value: item,
            children: item
          }, item);
        })
      })]
    }), /*#__PURE__*/_jsxs("div", {
      className: "midad-field",
      children: [/*#__PURE__*/_jsx("label", {
        className: "midad-label",
        children: "\u0645\u0646 \u064A\u0645\u0643\u0646\u0647 \u0642\u0631\u0627\u0621\u0629 \u0627\u0644\u0646\u0635\u061F"
      }), /*#__PURE__*/_jsx("select", {
        className: "midad-input",
        value: visibility,
        onChange: function onChange(e_1) {
          return setVisibility(e_1.target.value);
        },
        disabled: saving,
        children: VISIBILITY_OPTIONS.map(function (item_0) {
          return /*#__PURE__*/_jsx("option", {
            value: item_0.value,
            children: item_0.label
          }, item_0.value);
        })
      })]
    }), /*#__PURE__*/_jsx(ErrorMessage, {
      message: error
    }), /*#__PURE__*/_jsxs("div", {
      className: "midad-actions",
      children: [/*#__PURE__*/_jsx("button", {
        className: "midad-button",
        type: "submit",
        disabled: saving || !content.trim(),
        children: saving ? "جارٍ الحفظ..." : editPost ? "حفظ التعديلات" : "نشر النص"
      }), editPost && /*#__PURE__*/_jsx("button", {
        className: "midad-button secondary",
        type: "button",
        onClick: onCancel,
        disabled: saving,
        children: "\u0625\u0644\u063A\u0627\u0621"
      })]
    }), /*#__PURE__*/_jsxs("small", {
      className: "midad-muted",
      children: [formatCount(content.length), " \u062D\u0631\u0641"]
    })]
  });
}

/* =========================
   بطاقة المنشور
========================= */

function PostCard(_ref3) {
  var _VISIBILITY_OPTIONS$f;
  var post = _ref3.post,
    user = _ref3.user,
    onEdit = _ref3.onEdit,
    onDelete = _ref3.onDelete,
    onOpenComments = _ref3.onOpenComments,
    onChanged = _ref3.onChanged;
  var _useState29 = useState(null),
    _useState30 = _slicedToArray(_useState29, 2),
    author = _useState30[0],
    setAuthor = _useState30[1];
  var _useState31 = useState(false),
    _useState32 = _slicedToArray(_useState31, 2),
    liked = _useState32[0],
    setLiked = _useState32[1];
  var _useState33 = useState(false),
    _useState34 = _slicedToArray(_useState33, 2),
    saved = _useState34[0],
    setSaved = _useState34[1];
  var _useState35 = useState(false),
    _useState36 = _slicedToArray(_useState35, 2),
    reposted = _useState36[0],
    setReposted = _useState36[1];
  var _useState37 = useState(0),
    _useState38 = _slicedToArray(_useState37, 2),
    likesCount = _useState38[0],
    setLikesCount = _useState38[1];
  var _useState39 = useState(0),
    _useState40 = _slicedToArray(_useState39, 2),
    commentsCount = _useState40[0],
    setCommentsCount = _useState40[1];
  var _useState41 = useState(0),
    _useState42 = _slicedToArray(_useState41, 2),
    repostsCount = _useState42[0],
    setRepostsCount = _useState42[1];
  var _useState43 = useState(true),
    _useState44 = _slicedToArray(_useState43, 2),
    loading = _useState44[0],
    setLoading = _useState44[1];
  var _useState45 = useState(""),
    _useState46 = _slicedToArray(_useState45, 2),
    busy = _useState46[0],
    setBusy = _useState46[1];
  var _useState47 = useState(""),
    _useState48 = _slicedToArray(_useState47, 2),
    error = _useState48[0],
    setError = _useState48[1];
  var _useState49 = useState(false),
    _useState50 = _slicedToArray(_useState49, 2),
    menuOpen = _useState50[0],
    setMenuOpen = _useState50[1];
  var isOwner = Boolean((user === null || user === void 0 ? void 0 : user.id) && user.id === (post === null || post === void 0 ? void 0 : post.user_id));
  var visibilityLabel = ((_VISIBILITY_OPTIONS$f = VISIBILITY_OPTIONS.find(function (item) {
    return item.value === (post === null || post === void 0 ? void 0 : post.visibility);
  })) === null || _VISIBILITY_OPTIONS$f === void 0 ? void 0 : _VISIBILITY_OPTIONS$f.label) || "الجميع";
  var refreshPostData = useCallback(/*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee3() {
    var _yield$Promise$all, _yield$Promise$all2, profileResult, likesResult, commentsResult, repostsResult, _likeResult$data, _favoriteResult$data, _repostResult$data, _yield$Promise$all3, _yield$Promise$all4, likeResult, favoriteResult, repostResult;
    return _regeneratorRuntime().wrap(function _callee3$(_context3) {
      while (1) switch (_context3.prev = _context3.next) {
        case 0:
          if (post !== null && post !== void 0 && post.id) {
            _context3.next = 2;
            break;
          }
          return _context3.abrupt("return");
        case 2:
          setLoading(true);
          setError("");
          _context3.prev = 4;
          _context3.next = 7;
          return Promise.all([supabase.from("profiles").select("*").eq("id", post.user_id).maybeSingle(), supabase.from("likes").select("id", {
            count: "exact",
            head: true
          }).eq("post_id", post.id), supabase.from("comments").select("id", {
            count: "exact",
            head: true
          }).eq("post_id", post.id), supabase.from("reposts").select("id", {
            count: "exact",
            head: true
          }).eq("post_id", post.id)]);
        case 7:
          _yield$Promise$all = _context3.sent;
          _yield$Promise$all2 = _slicedToArray(_yield$Promise$all, 4);
          profileResult = _yield$Promise$all2[0];
          likesResult = _yield$Promise$all2[1];
          commentsResult = _yield$Promise$all2[2];
          repostsResult = _yield$Promise$all2[3];
          if (!profileResult.error) {
            _context3.next = 15;
            break;
          }
          throw profileResult.error;
        case 15:
          if (!likesResult.error) {
            _context3.next = 17;
            break;
          }
          throw likesResult.error;
        case 17:
          if (!commentsResult.error) {
            _context3.next = 19;
            break;
          }
          throw commentsResult.error;
        case 19:
          if (!repostsResult.error) {
            _context3.next = 21;
            break;
          }
          throw repostsResult.error;
        case 21:
          setAuthor(normalizeProfile(profileResult.data));
          setLikesCount(likesResult.count || 0);
          setCommentsCount(commentsResult.count || 0);
          setRepostsCount(repostsResult.count || 0);
          if (!(user !== null && user !== void 0 && user.id)) {
            _context3.next = 44;
            break;
          }
          _context3.next = 28;
          return Promise.all([supabase.from("likes").select("id").eq("post_id", post.id).eq("user_id", user.id).limit(1), supabase.from("favorites").select("id").eq("post_id", post.id).eq("user_id", user.id).limit(1), supabase.from("reposts").select("id").eq("post_id", post.id).eq("user_id", user.id).limit(1)]);
        case 28:
          _yield$Promise$all3 = _context3.sent;
          _yield$Promise$all4 = _slicedToArray(_yield$Promise$all3, 3);
          likeResult = _yield$Promise$all4[0];
          favoriteResult = _yield$Promise$all4[1];
          repostResult = _yield$Promise$all4[2];
          if (!likeResult.error) {
            _context3.next = 35;
            break;
          }
          throw likeResult.error;
        case 35:
          if (!favoriteResult.error) {
            _context3.next = 37;
            break;
          }
          throw favoriteResult.error;
        case 37:
          if (!repostResult.error) {
            _context3.next = 39;
            break;
          }
          throw repostResult.error;
        case 39:
          setLiked(Boolean((_likeResult$data = likeResult.data) === null || _likeResult$data === void 0 ? void 0 : _likeResult$data.length));
          setSaved(Boolean((_favoriteResult$data = favoriteResult.data) === null || _favoriteResult$data === void 0 ? void 0 : _favoriteResult$data.length));
          setReposted(Boolean((_repostResult$data = repostResult.data) === null || _repostResult$data === void 0 ? void 0 : _repostResult$data.length));
          _context3.next = 47;
          break;
        case 44:
          setLiked(false);
          setSaved(false);
          setReposted(false);
        case 47:
          _context3.next = 52;
          break;
        case 49:
          _context3.prev = 49;
          _context3.t0 = _context3["catch"](4);
          setError(getErrorMessage(_context3.t0));
        case 52:
          _context3.prev = 52;
          setLoading(false);
          return _context3.finish(52);
        case 55:
        case "end":
          return _context3.stop();
      }
    }, _callee3, null, [[4, 49, 52, 55]]);
  })), [post === null || post === void 0 ? void 0 : post.id, post === null || post === void 0 ? void 0 : post.user_id, user === null || user === void 0 ? void 0 : user.id]);
  useEffect(function () {
    refreshPostData();
  }, [refreshPostData]);
  function toggleInteraction(_x3, _x4, _x5, _x6) {
    return _toggleInteraction.apply(this, arguments);
  }
  function _toggleInteraction() {
    _toggleInteraction = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee4(table, current, setCurrent, label) {
      var _yield$supabase$from$, deleteError, _yield$supabase$from$2, insertError;
      return _regeneratorRuntime().wrap(function _callee4$(_context4) {
        while (1) switch (_context4.prev = _context4.next) {
          case 0:
            if (user !== null && user !== void 0 && user.id) {
              _context4.next = 3;
              break;
            }
            setError("سجّلي الدخول للتفاعل مع المنشورات.");
            return _context4.abrupt("return");
          case 3:
            if (!busy) {
              _context4.next = 5;
              break;
            }
            return _context4.abrupt("return");
          case 5:
            setBusy(label);
            setError("");
            _context4.prev = 7;
            if (!current) {
              _context4.next = 19;
              break;
            }
            _context4.next = 11;
            return supabase.from(table)["delete"]().eq("post_id", post.id).eq("user_id", user.id);
          case 11:
            _yield$supabase$from$ = _context4.sent;
            deleteError = _yield$supabase$from$.error;
            if (!deleteError) {
              _context4.next = 15;
              break;
            }
            throw deleteError;
          case 15:
            setCurrent(false);
            if (table === "likes") {
              setLikesCount(function (count) {
                return Math.max(0, count - 1);
              });
            }
            _context4.next = 27;
            break;
          case 19:
            _context4.next = 21;
            return supabase.from(table).insert({
              post_id: post.id,
              user_id: user.id
            });
          case 21:
            _yield$supabase$from$2 = _context4.sent;
            insertError = _yield$supabase$from$2.error;
            if (!insertError) {
              _context4.next = 25;
              break;
            }
            throw insertError;
          case 25:
            setCurrent(true);
            if (table === "likes") {
              setLikesCount(function (count_0) {
                return count_0 + 1;
              });
            }
          case 27:
            if (onChanged) onChanged();
            _context4.next = 35;
            break;
          case 30:
            _context4.prev = 30;
            _context4.t0 = _context4["catch"](7);
            setError(getErrorMessage(_context4.t0));
            _context4.next = 35;
            return refreshPostData();
          case 35:
            _context4.prev = 35;
            setBusy("");
            return _context4.finish(35);
          case 38:
          case "end":
            return _context4.stop();
        }
      }, _callee4, null, [[7, 30, 35, 38]]);
    }));
    return _toggleInteraction.apply(this, arguments);
  }
  function toggleRepost() {
    return _toggleRepost.apply(this, arguments);
  }
  function _toggleRepost() {
    _toggleRepost = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee5() {
      var _yield$supabase$from$3, deleteError_0, _yield$supabase$from$4, insertError_0;
      return _regeneratorRuntime().wrap(function _callee5$(_context5) {
        while (1) switch (_context5.prev = _context5.next) {
          case 0:
            if (user !== null && user !== void 0 && user.id) {
              _context5.next = 3;
              break;
            }
            setError("سجّلي الدخول لإعادة النشر.");
            return _context5.abrupt("return");
          case 3:
            if (!busy) {
              _context5.next = 5;
              break;
            }
            return _context5.abrupt("return");
          case 5:
            setBusy("repost");
            setError("");
            _context5.prev = 7;
            if (!reposted) {
              _context5.next = 19;
              break;
            }
            _context5.next = 11;
            return supabase.from("reposts")["delete"]().eq("post_id", post.id).eq("user_id", user.id);
          case 11:
            _yield$supabase$from$3 = _context5.sent;
            deleteError_0 = _yield$supabase$from$3.error;
            if (!deleteError_0) {
              _context5.next = 15;
              break;
            }
            throw deleteError_0;
          case 15:
            setReposted(false);
            setRepostsCount(function (count_1) {
              return Math.max(0, count_1 - 1);
            });
            _context5.next = 27;
            break;
          case 19:
            _context5.next = 21;
            return supabase.from("reposts").insert({
              post_id: post.id,
              user_id: user.id,
              is_visible: true
            });
          case 21:
            _yield$supabase$from$4 = _context5.sent;
            insertError_0 = _yield$supabase$from$4.error;
            if (!insertError_0) {
              _context5.next = 25;
              break;
            }
            throw insertError_0;
          case 25:
            setReposted(true);
            setRepostsCount(function (count_2) {
              return count_2 + 1;
            });
          case 27:
            if (onChanged) onChanged();
            _context5.next = 35;
            break;
          case 30:
            _context5.prev = 30;
            _context5.t0 = _context5["catch"](7);
            setError(getErrorMessage(_context5.t0));
            _context5.next = 35;
            return refreshPostData();
          case 35:
            _context5.prev = 35;
            setBusy("");
            return _context5.finish(35);
          case 38:
          case "end":
            return _context5.stop();
        }
      }, _callee5, null, [[7, 30, 35, 38]]);
    }));
    return _toggleRepost.apply(this, arguments);
  }
  if (!(post !== null && post !== void 0 && post.id)) return null;
  return /*#__PURE__*/_jsxs("article", {
    className: "midad-card midad-post",
    children: [/*#__PURE__*/_jsxs("div", {
      className: "midad-post-header",
      children: [/*#__PURE__*/_jsxs("div", {
        className: "midad-author",
        children: [/*#__PURE__*/_jsx(UserAvatar, {
          profile: author
        }), /*#__PURE__*/_jsxs("div", {
          children: [/*#__PURE__*/_jsx("strong", {
            children: getProfileName(author)
          }), /*#__PURE__*/_jsx("small", {
            className: "midad-muted",
            children: formatDate(post.created_at)
          })]
        })]
      }), isOwner && /*#__PURE__*/_jsxs("div", {
        className: "midad-menu-wrap",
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
          className: "midad-menu",
          children: [/*#__PURE__*/_jsx("button", {
            type: "button",
            onClick: function onClick() {
              setMenuOpen(false);
              onEdit === null || onEdit === void 0 || onEdit(post);
            },
            children: "\u062A\u0639\u062F\u064A\u0644 \u0627\u0644\u0646\u0635"
          }), /*#__PURE__*/_jsx("button", {
            type: "button",
            onClick: function onClick() {
              setMenuOpen(false);
              onDelete === null || onDelete === void 0 || onDelete(post);
            },
            children: "\u062D\u0630\u0641 \u0627\u0644\u0646\u0635"
          })]
        })]
      })]
    }), /*#__PURE__*/_jsxs("div", {
      className: "midad-post-meta",
      children: [/*#__PURE__*/_jsx("span", {
        children: post.type || "نص نثري"
      }), isOwner && /*#__PURE__*/_jsx("span", {
        children: visibilityLabel
      })]
    }), /*#__PURE__*/_jsx("div", {
      className: "midad-post-content",
      children: post.content
    }), /*#__PURE__*/_jsx(ErrorMessage, {
      message: error
    }), /*#__PURE__*/_jsxs("div", {
      className: "midad-post-actions",
      children: [/*#__PURE__*/_jsxs("button", {
        type: "button",
        className: liked ? "midad-action active" : "midad-action",
        onClick: function onClick() {
          return toggleInteraction("likes", liked, setLiked, "like");
        },
        disabled: Boolean(busy),
        children: [liked ? "♥" : "♡", " \u0625\u0639\u062C\u0627\u0628", /*#__PURE__*/_jsx("span", {
          children: formatCount(likesCount)
        })]
      }), /*#__PURE__*/_jsxs("button", {
        type: "button",
        className: "midad-action",
        onClick: onOpenComments,
        children: ["\u25EF \u062A\u0639\u0644\u064A\u0642", /*#__PURE__*/_jsx("span", {
          children: formatCount(commentsCount)
        })]
      }), /*#__PURE__*/_jsxs("button", {
        type: "button",
        className: reposted ? "midad-action active" : "midad-action",
        onClick: toggleRepost,
        disabled: Boolean(busy),
        children: ["\u21BB \u0625\u0639\u0627\u062F\u0629 \u0646\u0634\u0631", /*#__PURE__*/_jsx("span", {
          children: formatCount(repostsCount)
        })]
      }), /*#__PURE__*/_jsxs("button", {
        type: "button",
        className: saved ? "midad-action active" : "midad-action",
        onClick: function onClick() {
          return toggleInteraction("favorites", saved, setSaved, "favorite");
        },
        disabled: Boolean(busy),
        children: [saved ? "★" : "☆", " \u062D\u0641\u0638"]
      })]
    }), loading && /*#__PURE__*/_jsx("small", {
      className: "midad-muted",
      children: "\u062C\u0627\u0631\u064D \u062A\u062D\u062F\u064A\u062B \u0627\u0644\u062A\u0641\u0627\u0639\u0644\u0627\u062A..."
    })]
  });
}

/* =========================
   نافذة التعليقات والردود
========================= */

function CommentsModal(_ref5) {
  var post = _ref5.post,
    user = _ref5.user,
    onClose = _ref5.onClose,
    onChanged = _ref5.onChanged;
  var _useState51 = useState([]),
    _useState52 = _slicedToArray(_useState51, 2),
    comments = _useState52[0],
    setComments = _useState52[1];
  var _useState53 = useState(""),
    _useState54 = _slicedToArray(_useState53, 2),
    content = _useState54[0],
    setContent = _useState54[1];
  var _useState55 = useState(null),
    _useState56 = _slicedToArray(_useState55, 2),
    replyTo = _useState56[0],
    setReplyTo = _useState56[1];
  var _useState57 = useState({}),
    _useState58 = _slicedToArray(_useState57, 2),
    profiles = _useState58[0],
    setProfiles = _useState58[1];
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
  var loadComments = useCallback(/*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee6() {
    var _yield$supabase$from$5, data, commentsError, rows, userIds, _yield$supabase$from$6, profileRows, profileError, profileMap;
    return _regeneratorRuntime().wrap(function _callee6$(_context6) {
      while (1) switch (_context6.prev = _context6.next) {
        case 0:
          if (post !== null && post !== void 0 && post.id) {
            _context6.next = 2;
            break;
          }
          return _context6.abrupt("return");
        case 2:
          setLoading(true);
          setError("");
          _context6.prev = 4;
          _context6.next = 7;
          return supabase.from("comments").select("*").eq("post_id", post.id).order("created_at", {
            ascending: true
          });
        case 7:
          _yield$supabase$from$5 = _context6.sent;
          data = _yield$supabase$from$5.data;
          commentsError = _yield$supabase$from$5.error;
          if (!commentsError) {
            _context6.next = 12;
            break;
          }
          throw commentsError;
        case 12:
          rows = data || [];
          setComments(rows);
          userIds = _toConsumableArray(new Set(rows.map(function (item) {
            return item.user_id;
          })));
          if (!userIds.length) {
            _context6.next = 28;
            break;
          }
          _context6.next = 18;
          return supabase.from("profiles").select("*")["in"]("id", userIds);
        case 18:
          _yield$supabase$from$6 = _context6.sent;
          profileRows = _yield$supabase$from$6.data;
          profileError = _yield$supabase$from$6.error;
          if (!profileError) {
            _context6.next = 23;
            break;
          }
          throw profileError;
        case 23:
          profileMap = {};
          (profileRows || []).forEach(function (profile) {
            profileMap[profile.id] = normalizeProfile(profile);
          });
          setProfiles(profileMap);
          _context6.next = 29;
          break;
        case 28:
          setProfiles({});
        case 29:
          _context6.next = 34;
          break;
        case 31:
          _context6.prev = 31;
          _context6.t0 = _context6["catch"](4);
          setError(getErrorMessage(_context6.t0));
        case 34:
          _context6.prev = 34;
          setLoading(false);
          return _context6.finish(34);
        case 37:
        case "end":
          return _context6.stop();
      }
    }, _callee6, null, [[4, 31, 34, 37]]);
  })), [post === null || post === void 0 ? void 0 : post.id]);
  useEffect(function () {
    loadComments();
  }, [loadComments]);
  function submitComment(_x7) {
    return _submitComment.apply(this, arguments);
  }
  function _submitComment() {
    _submitComment = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee7(event) {
      var _yield$supabase$from$7, insertError;
      return _regeneratorRuntime().wrap(function _callee7$(_context7) {
        while (1) switch (_context7.prev = _context7.next) {
          case 0:
            event.preventDefault();
            if (user !== null && user !== void 0 && user.id) {
              _context7.next = 4;
              break;
            }
            setError("سجّلي الدخول لإضافة تعليق.");
            return _context7.abrupt("return");
          case 4:
            if (content.trim()) {
              _context7.next = 7;
              break;
            }
            setError("اكتبي تعليقك أولًا.");
            return _context7.abrupt("return");
          case 7:
            setSaving(true);
            setError("");
            _context7.prev = 9;
            _context7.next = 12;
            return supabase.from("comments").insert({
              post_id: post.id,
              user_id: user.id,
              content: content.trim(),
              parent_id: (replyTo === null || replyTo === void 0 ? void 0 : replyTo.id) || null
            });
          case 12:
            _yield$supabase$from$7 = _context7.sent;
            insertError = _yield$supabase$from$7.error;
            if (!insertError) {
              _context7.next = 16;
              break;
            }
            throw insertError;
          case 16:
            setContent("");
            setReplyTo(null);
            _context7.next = 20;
            return loadComments();
          case 20:
            if (onChanged) onChanged();
            _context7.next = 26;
            break;
          case 23:
            _context7.prev = 23;
            _context7.t0 = _context7["catch"](9);
            setError(getErrorMessage(_context7.t0));
          case 26:
            _context7.prev = 26;
            setSaving(false);
            return _context7.finish(26);
          case 29:
          case "end":
            return _context7.stop();
        }
      }, _callee7, null, [[9, 23, 26, 29]]);
    }));
    return _submitComment.apply(this, arguments);
  }
  function deleteComment(_x8) {
    return _deleteComment.apply(this, arguments);
  }
  function _deleteComment() {
    _deleteComment = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee8(comment) {
      var confirmed, _yield$supabase$from$8, deleteError;
      return _regeneratorRuntime().wrap(function _callee8$(_context8) {
        while (1) switch (_context8.prev = _context8.next) {
          case 0:
            if (!(comment.user_id !== (user === null || user === void 0 ? void 0 : user.id))) {
              _context8.next = 2;
              break;
            }
            return _context8.abrupt("return");
          case 2:
            confirmed = window.confirm("هل تريدين حذف هذا التعليق؟");
            if (confirmed) {
              _context8.next = 5;
              break;
            }
            return _context8.abrupt("return");
          case 5:
            setError("");
            _context8.prev = 6;
            _context8.next = 9;
            return supabase.from("comments")["delete"]().eq("id", comment.id).eq("user_id", user.id);
          case 9:
            _yield$supabase$from$8 = _context8.sent;
            deleteError = _yield$supabase$from$8.error;
            if (!deleteError) {
              _context8.next = 13;
              break;
            }
            throw deleteError;
          case 13:
            _context8.next = 15;
            return loadComments();
          case 15:
            if (onChanged) onChanged();
            _context8.next = 21;
            break;
          case 18:
            _context8.prev = 18;
            _context8.t0 = _context8["catch"](6);
            setError(getErrorMessage(_context8.t0));
          case 21:
          case "end":
            return _context8.stop();
        }
      }, _callee8, null, [[6, 18]]);
    }));
    return _deleteComment.apply(this, arguments);
  }
  var repliesFor = function repliesFor(commentId) {
    return comments.filter(function (item_0) {
      return item_0.parent_id === commentId;
    });
  };
  var rootComments = comments.filter(function (item_1) {
    return !item_1.parent_id;
  });
  function renderComment(comment_0) {
    var isReply = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
    var profile_0 = profiles[comment_0.user_id];
    var ownComment = comment_0.user_id === (user === null || user === void 0 ? void 0 : user.id);
    return /*#__PURE__*/_jsxs("div", {
      className: isReply ? "midad-comment midad-reply" : "midad-comment",
      children: [/*#__PURE__*/_jsxs("div", {
        className: "midad-comment-header",
        children: [/*#__PURE__*/_jsx(UserAvatar, {
          profile: profile_0
        }), /*#__PURE__*/_jsxs("div", {
          children: [/*#__PURE__*/_jsx("strong", {
            children: getProfileName(profile_0)
          }), /*#__PURE__*/_jsx("small", {
            className: "midad-muted",
            children: formatDate(comment_0.created_at)
          })]
        })]
      }), /*#__PURE__*/_jsx("p", {
        className: "midad-comment-content",
        children: comment_0.content
      }), /*#__PURE__*/_jsxs("div", {
        className: "midad-comment-actions",
        children: [/*#__PURE__*/_jsx("button", {
          type: "button",
          className: "midad-action",
          onClick: function onClick() {
            setReplyTo(comment_0);
            setContent("");
          },
          children: "\u0631\u062F"
        }), ownComment && /*#__PURE__*/_jsx("button", {
          type: "button",
          className: "midad-action",
          onClick: function onClick() {
            return deleteComment(comment_0);
          },
          children: "\u062D\u0630\u0641"
        })]
      }), !isReply && repliesFor(comment_0.id).map(function (reply) {
        return renderComment(reply, true);
      })]
    }, comment_0.id);
  }
  return /*#__PURE__*/_jsx("div", {
    className: "midad-modal-backdrop",
    onClick: onClose,
    children: /*#__PURE__*/_jsxs("section", {
      className: "midad-modal midad-comments-modal",
      onClick: function onClick(event_0) {
        return event_0.stopPropagation();
      },
      children: [/*#__PURE__*/_jsxs("div", {
        className: "midad-modal-header",
        children: [/*#__PURE__*/_jsx("h3", {
          children: "\u0627\u0644\u062A\u0639\u0644\u064A\u0642\u0627\u062A"
        }), /*#__PURE__*/_jsx("button", {
          type: "button",
          className: "midad-icon-button",
          onClick: onClose,
          children: "\xD7"
        })]
      }), /*#__PURE__*/_jsx(ErrorMessage, {
        message: error
      }), /*#__PURE__*/_jsx("div", {
        className: "midad-comments-list",
        children: loading ? /*#__PURE__*/_jsx(LoadingMessage, {
          text: "\u062C\u0627\u0631\u064D \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u062A\u0639\u0644\u064A\u0642\u0627\u062A..."
        }) : rootComments.length === 0 ? /*#__PURE__*/_jsx("p", {
          className: "midad-empty",
          children: "\u0644\u0627 \u062A\u0648\u062C\u062F \u062A\u0639\u0644\u064A\u0642\u0627\u062A \u0628\u0639\u062F. \u0643\u0648\u0646\u064A \u0623\u0648\u0644 \u0645\u0646 \u064A\u0643\u062A\u0628 \u062A\u0639\u0644\u064A\u0642\u064B\u0627."
        }) : rootComments.map(function (comment_1) {
          return renderComment(comment_1);
        })
      }), replyTo && /*#__PURE__*/_jsxs("div", {
        className: "midad-reply-notice",
        children: ["\u0627\u0644\u0631\u062F \u0639\u0644\u0649 \u062A\u0639\u0644\u064A\u0642", /*#__PURE__*/_jsx("button", {
          type: "button",
          onClick: function onClick() {
            return setReplyTo(null);
          },
          children: "\u0625\u0644\u063A\u0627\u0621 \u0627\u0644\u0631\u062F \xD7"
        })]
      }), /*#__PURE__*/_jsxs("form", {
        className: "midad-comment-form",
        onSubmit: submitComment,
        children: [/*#__PURE__*/_jsx("textarea", {
          className: "midad-textarea",
          rows: 3,
          value: content,
          onChange: function onChange(event_1) {
            return setContent(event_1.target.value);
          },
          placeholder: replyTo ? "اكتبي ردك..." : "اكتبي تعليقك...",
          disabled: saving
        }), /*#__PURE__*/_jsx("button", {
          className: "midad-button",
          type: "submit",
          disabled: saving || !content.trim(),
          children: saving ? "جارٍ الإرسال..." : "إرسال"
        })]
      })]
    })
  });
}

/* =========================
   قسم محفوظاتي
========================= */

function SavedPostsSection(_ref7) {
  var user = _ref7.user,
    _onOpenComments = _ref7.onOpenComments,
    _onChanged = _ref7.onChanged;
  var _useState65 = useState([]),
    _useState66 = _slicedToArray(_useState65, 2),
    posts = _useState66[0],
    setPosts = _useState66[1];
  var _useState67 = useState(true),
    _useState68 = _slicedToArray(_useState67, 2),
    loading = _useState68[0],
    setLoading = _useState68[1];
  var _useState69 = useState(""),
    _useState70 = _slicedToArray(_useState69, 2),
    error = _useState70[0],
    setError = _useState70[1];
  var loadSavedPosts = useCallback(/*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee9() {
    var _yield$supabase$from$9, favorites, favoritesError, ids, _yield$supabase$from$10, postRows, postsError, postMap, orderedPosts;
    return _regeneratorRuntime().wrap(function _callee9$(_context9) {
      while (1) switch (_context9.prev = _context9.next) {
        case 0:
          if (user !== null && user !== void 0 && user.id) {
            _context9.next = 4;
            break;
          }
          setPosts([]);
          setLoading(false);
          return _context9.abrupt("return");
        case 4:
          setLoading(true);
          setError("");
          _context9.prev = 6;
          _context9.next = 9;
          return supabase.from("favorites").select("post_id, created_at").eq("user_id", user.id).order("created_at", {
            ascending: false
          });
        case 9:
          _yield$supabase$from$9 = _context9.sent;
          favorites = _yield$supabase$from$9.data;
          favoritesError = _yield$supabase$from$9.error;
          if (!favoritesError) {
            _context9.next = 14;
            break;
          }
          throw favoritesError;
        case 14:
          ids = (favorites || []).map(function (item) {
            return item.post_id;
          });
          if (ids.length) {
            _context9.next = 18;
            break;
          }
          setPosts([]);
          return _context9.abrupt("return");
        case 18:
          _context9.next = 20;
          return supabase.from("posts").select("*")["in"]("id", ids);
        case 20:
          _yield$supabase$from$10 = _context9.sent;
          postRows = _yield$supabase$from$10.data;
          postsError = _yield$supabase$from$10.error;
          if (!postsError) {
            _context9.next = 25;
            break;
          }
          throw postsError;
        case 25:
          postMap = {};
          (postRows || []).forEach(function (post) {
            postMap[post.id] = post;
          });

          // يحافظ على ترتيب الحفظ، ولا يعرض المنشورات
          // التي لا تسمح سياسات قاعدة البيانات بقراءتها.
          orderedPosts = ids.map(function (id) {
            return postMap[id];
          }).filter(Boolean);
          setPosts(orderedPosts);
          _context9.next = 34;
          break;
        case 31:
          _context9.prev = 31;
          _context9.t0 = _context9["catch"](6);
          setError(getErrorMessage(_context9.t0));
        case 34:
          _context9.prev = 34;
          setLoading(false);
          return _context9.finish(34);
        case 37:
        case "end":
          return _context9.stop();
      }
    }, _callee9, null, [[6, 31, 34, 37]]);
  })), [user === null || user === void 0 ? void 0 : user.id]);
  useEffect(function () {
    loadSavedPosts();
  }, [loadSavedPosts]);
  return /*#__PURE__*/_jsxs("section", {
    className: "midad-section",
    children: [/*#__PURE__*/_jsxs("div", {
      className: "midad-section-heading",
      children: [/*#__PURE__*/_jsx("h2", {
        children: "\u0645\u062D\u0641\u0648\u0638\u0627\u062A\u064A"
      }), /*#__PURE__*/_jsx("p", {
        className: "midad-muted",
        children: "\u0627\u0644\u0646\u0635\u0648\u0635 \u0627\u0644\u062A\u064A \u0627\u062D\u062A\u0641\u0638\u062A\u0650 \u0628\u0647\u0627 \u0644\u0644\u0639\u0648\u062F\u0629 \u0625\u0644\u064A\u0647\u0627."
      })]
    }), /*#__PURE__*/_jsx(ErrorMessage, {
      message: error
    }), loading ? /*#__PURE__*/_jsx(LoadingMessage, {}) : posts.length === 0 ? /*#__PURE__*/_jsxs("div", {
      className: "midad-card midad-empty",
      children: [/*#__PURE__*/_jsx("h3", {
        children: "\u0645\u0633\u0627\u062D\u062A\u0643 \u0644\u0644\u0646\u0635\u0648\u0635 \u0627\u0644\u0645\u062D\u0641\u0648\u0638\u0629"
      }), /*#__PURE__*/_jsx("p", {
        children: "\u0639\u0646\u062F\u0645\u0627 \u062A\u062D\u0641\u0638\u064A\u0646 \u0645\u0646\u0634\u0648\u0631\u064B\u0627\u060C \u0633\u062A\u062C\u062F\u064A\u0646\u0647 \u0647\u0646\u0627."
      })]
    }) : /*#__PURE__*/_jsx("div", {
      className: "midad-post-list",
      children: posts.map(function (post_0) {
        return /*#__PURE__*/_jsx(PostCard, {
          post: post_0,
          user: user,
          onOpenComments: function onOpenComments() {
            return _onOpenComments === null || _onOpenComments === void 0 ? void 0 : _onOpenComments(post_0);
          },
          onChanged: function onChanged() {
            loadSavedPosts();
            if (_onChanged) _onChanged();
          },
          onEdit: undefined,
          onDelete: undefined
        }, post_0.id);
      })
    })]
  });
}

/* =========================
   إصلاحات وتنسيق مِداد
========================= */

function MidadLayoutFix() {
  var $ = _c(1);
  var t0;
  if ($[0] === Symbol["for"]("react.memo_cache_sentinel")) {
    t0 = /*#__PURE__*/_jsx("style", {
      children: "\n      html, body, #root {\n        width: 100%;\n        max-width: 100%;\n        overflow-x: clip !important;\n      }\n\n      body, .midad-app {\n        overflow-x: clip !important;\n      }\n\n      .midad-app *,\n      .midad-app *::before,\n      .midad-app *::after {\n        box-sizing: border-box;\n      }\n\n      .midad-main-content,\n      .midad-header-inner,\n      .midad-navigation-inner {\n        max-width: 100%;\n      }\n\n      .midad-main-content {\n        overflow-wrap: anywhere;\n      }\n\n      .midad-post,\n      .midad-card {\n        min-width: 0;\n        max-width: 100%;\n      }\n\n      .midad-post-content {\n        white-space: pre-wrap;\n        overflow-wrap: anywhere;\n        word-break: break-word;\n      }\n\n      .midad-composer,\n      .midad-composer textarea,\n      .midad-input,\n      .midad-textarea {\n        max-width: 100%;\n        min-width: 0;\n      }\n\n      .midad-author {\n        display: flex;\n        align-items: center;\n        gap: 10px;\n        min-width: 0;\n      }\n\n      .midad-post-header {\n        justify-content: space-between;\n      }\n\n      .midad-post-actions {\n        display: flex;\n        flex-wrap: wrap;\n        gap: 5px;\n      }\n\n      .midad-action {\n        padding: 8px;\n        border: 0;\n        border-radius: 9px;\n        background: transparent;\n        color: #716579;\n        font-size: 12px;\n      }\n\n      .midad-action.active {\n        color: #76283D;\n        background: #F1E8EA;\n      }\n\n      .midad-menu-wrap {\n        position: relative;\n      }\n\n      .midad-menu {\n        position: absolute;\n        top: 40px;\n        left: 0;\n        z-index: 25;\n        min-width: 130px;\n        padding: 6px;\n        border: 1px solid #E8DED0;\n        border-radius: 12px;\n        background: #FFFCF7;\n        box-shadow: 0 8px 24px rgba(48,32,63,.12);\n      }\n\n      .midad-menu button {\n        display: block;\n        width: 100%;\n        padding: 10px;\n        border: 0;\n        border-radius: 8px;\n        background: transparent;\n        color: #30203F;\n        text-align: right;\n      }\n\n      .midad-menu button:hover {\n        background: #F1E8EA;\n      }\n\n      .midad-button {\n        min-height: 43px;\n        padding: 10px 20px;\n        border: 0;\n        border-radius: 12px;\n        background: #76283D;\n        color: white;\n        font-weight: 600;\n      }\n\n      .midad-button.secondary {\n        border: 1px solid #DED3C6;\n        background: transparent;\n        color: #51435A;\n      }\n\n      .midad-button:disabled {\n        opacity: .6;\n        cursor: not-allowed;\n      }\n\n      .midad-actions {\n        display: flex;\n        flex-wrap: wrap;\n        gap: 8px;\n        margin-top: 12px;\n      }\n\n      .midad-field {\n        margin-top: 12px;\n      }\n\n      .midad-profile-form {\n        display: grid;\n        gap: 10px;\n      }\n\n      .midad-profile-form input,\n      .midad-profile-form textarea {\n        width: 100%;\n      }\n\n      .midad-page-heading {\n        margin: 0 0 15px;\n        color: #30203F;\n        font-family: 'Amiri', serif;\n        font-size: 26px;\n      }\n\n      .midad-tab-row {\n        display: flex;\n        flex-wrap: wrap;\n        gap: 8px;\n        margin-bottom: 16px;\n      }\n\n      .midad-tab-button {\n        padding: 9px 14px;\n        border: 1px solid #DED3C6;\n        border-radius: 20px;\n        background: transparent;\n        color: #51435A;\n      }\n\n      .midad-tab-button.active {\n        border-color: #76283D;\n        background: #F1E8EA;\n        color: #76283D;\n      }\n\n      .midad-section-card {\n        margin-bottom: 16px;\n      }\n\n      .midad-account-actions {\n        display: flex;\n        flex-wrap: wrap;\n        gap: 8px;\n        margin-top: 16px;\n      }\n\n      .midad-profile-avatar {\n        width: 96px;\n        height: 96px;\n        border-radius: 50%;\n        object-fit: cover;\n        border: 3px solid #E8DED0;\n        background: #F1E8EA;\n      }\n\n      .midad-follow-stats {\n        display: flex;\n        flex-wrap: wrap;\n        gap: 10px;\n        margin: 16px 0;\n      }\n\n      .midad-follow-stat {\n        flex: 1;\n        min-width: 120px;\n        padding: 13px;\n        border: 1px solid #E8DED0;\n        border-radius: 13px;\n        background: #FFFCF7;\n        color: #30203F;\n        text-align: center;\n      }\n\n      .midad-follow-stat strong {\n        display: block;\n        color: #76283D;\n        font-size: 20px;\n      }\n\n      .midad-follow-list {\n        display: grid;\n        gap: 10px;\n        margin-top: 14px;\n      }\n\n      .midad-follow-person {\n        display: flex;\n        align-items: center;\n        gap: 10px;\n        padding: 10px;\n        border: 1px solid #E8DED0;\n        border-radius: 12px;\n        background: #FFFCF7;\n        min-width: 0;\n      }\n\n      .midad-follow-person img {\n        width: 42px;\n        height: 42px;\n        border-radius: 50%;\n        object-fit: cover;\n        background: #F1E8EA;\n      }\n\n      .midad-follow-person-info {\n        min-width: 0;\n        overflow-wrap: anywhere;\n      }\n\n      .midad-follow-person-info strong {\n        display: block;\n        color: #30203F;\n      }\n\n      .midad-follow-person-info span {\n        color: #81758A;\n        font-size: 12px;\n      }\n\n      @media (max-width: 480px) {\n        .midad-main-content {\n          width: calc(100% - 22px);\n        }\n\n        .midad-post-actions {\n          justify-content: space-between;\n        }\n\n        .midad-action {\n          font-size: 11px;\n          padding: 7px 5px;\n        }\n      }\n    "
    });
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  return t0;
}

/* =========================
   محرر الملف الشخصي
========================= */

function MidadProfileEditor(_ref9) {
  var user = _ref9.user,
    onSaved = _ref9.onSaved;
  var _useState71 = useState(null),
    _useState72 = _slicedToArray(_useState71, 2),
    profile = _useState72[0],
    setProfile = _useState72[1];
  var _useState73 = useState(""),
    _useState74 = _slicedToArray(_useState73, 2),
    fullName = _useState74[0],
    setFullName = _useState74[1];
  var _useState75 = useState(""),
    _useState76 = _slicedToArray(_useState75, 2),
    username = _useState76[0],
    setUsername = _useState76[1];
  var _useState77 = useState(""),
    _useState78 = _slicedToArray(_useState77, 2),
    bio = _useState78[0],
    setBio = _useState78[1];
  var _useState79 = useState(true),
    _useState80 = _slicedToArray(_useState79, 2),
    loading = _useState80[0],
    setLoading = _useState80[1];
  var _useState81 = useState(false),
    _useState82 = _slicedToArray(_useState81, 2),
    saving = _useState82[0],
    setSaving = _useState82[1];
  var _useState83 = useState(false),
    _useState84 = _slicedToArray(_useState83, 2),
    uploading = _useState84[0],
    setUploading = _useState84[1];
  var _useState85 = useState(""),
    _useState86 = _slicedToArray(_useState85, 2),
    error = _useState86[0],
    setError = _useState86[1];
  var _useState87 = useState(""),
    _useState88 = _slicedToArray(_useState87, 2),
    success = _useState88[0],
    setSuccess = _useState88[1];
  useEffect(function () {
    var active = true;
    function loadProfile() {
      return _loadProfile.apply(this, arguments);
    }
    function _loadProfile() {
      _loadProfile = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee10() {
        var _yield$supabase$from$11, data, loadError, current;
        return _regeneratorRuntime().wrap(function _callee10$(_context10) {
          while (1) switch (_context10.prev = _context10.next) {
            case 0:
              if (user !== null && user !== void 0 && user.id) {
                _context10.next = 2;
                break;
              }
              return _context10.abrupt("return");
            case 2:
              setLoading(true);
              setError("");
              _context10.next = 6;
              return supabase.from("profiles").select("*").eq("id", user.id).maybeSingle();
            case 6:
              _yield$supabase$from$11 = _context10.sent;
              data = _yield$supabase$from$11.data;
              loadError = _yield$supabase$from$11.error;
              if (active) {
                _context10.next = 11;
                break;
              }
              return _context10.abrupt("return");
            case 11:
              if (loadError) {
                setError(getErrorMessage(loadError));
              } else {
                current = normalizeProfile(data);
                setProfile(current);
                setFullName((current === null || current === void 0 ? void 0 : current.full_name) || "");
                setUsername((current === null || current === void 0 ? void 0 : current.username) || "");
                setBio((current === null || current === void 0 ? void 0 : current.bio) || "");
              }
              setLoading(false);
            case 13:
            case "end":
              return _context10.stop();
          }
        }, _callee10);
      }));
      return _loadProfile.apply(this, arguments);
    }
    loadProfile();
    return function () {
      active = false;
    };
  }, [user === null || user === void 0 ? void 0 : user.id]);
  function uploadAvatar(_x9) {
    return _uploadAvatar.apply(this, arguments);
  }
  function _uploadAvatar() {
    _uploadAvatar = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee11(event) {
      var _event$target$files;
      var file, extension, filePath, _yield$supabase$stora, uploadError, _supabase$storage$fro, publicData, imageUrl, currentProfile, _yield$supabase$from$12, data_0, updateError, updated;
      return _regeneratorRuntime().wrap(function _callee11$(_context11) {
        while (1) switch (_context11.prev = _context11.next) {
          case 0:
            file = (_event$target$files = event.target.files) === null || _event$target$files === void 0 ? void 0 : _event$target$files[0];
            event.target.value = "";
            if (!(!file || !(user !== null && user !== void 0 && user.id))) {
              _context11.next = 4;
              break;
            }
            return _context11.abrupt("return");
          case 4:
            setError("");
            setSuccess("");
            if (file.type.startsWith("image/")) {
              _context11.next = 9;
              break;
            }
            setError("اختاري ملف صورة صالحًا.");
            return _context11.abrupt("return");
          case 9:
            if (!(file.size > 5 * 1024 * 1024)) {
              _context11.next = 12;
              break;
            }
            setError("حجم الصورة يجب ألا يتجاوز 5 ميجابايت.");
            return _context11.abrupt("return");
          case 12:
            setUploading(true);
            _context11.prev = 13;
            extension = file.name.split(".").pop() || "jpg";
            filePath = "".concat(user.id, "/").concat(Date.now(), ".").concat(extension);
            _context11.next = 18;
            return supabase.storage.from("avatars").upload(filePath, file, {
              cacheControl: "3600",
              upsert: false
            });
          case 18:
            _yield$supabase$stora = _context11.sent;
            uploadError = _yield$supabase$stora.error;
            if (!uploadError) {
              _context11.next = 22;
              break;
            }
            throw uploadError;
          case 22:
            _supabase$storage$fro = supabase.storage.from("avatars").getPublicUrl(filePath), publicData = _supabase$storage$fro.data;
            imageUrl = publicData === null || publicData === void 0 ? void 0 : publicData.publicUrl;
            if (imageUrl) {
              _context11.next = 26;
              break;
            }
            throw new Error("تعذر الحصول على رابط الصورة.");
          case 26:
            currentProfile = {
              id: user.id,
              full_name: fullName.trim(),
              username: username.trim().replace(/^@/, ""),
              bio: bio.trim(),
              avatar_url: imageUrl
            };
            _context11.next = 29;
            return supabase.from("profiles").upsert(currentProfile, {
              onConflict: "id"
            }).select("*").single();
          case 29:
            _yield$supabase$from$12 = _context11.sent;
            data_0 = _yield$supabase$from$12.data;
            updateError = _yield$supabase$from$12.error;
            if (!updateError) {
              _context11.next = 34;
              break;
            }
            throw updateError;
          case 34:
            updated = normalizeProfile(data_0);
            setProfile(updated);
            setSuccess("تم تحديث صورتك الشخصية بنجاح.");
            onSaved === null || onSaved === void 0 || onSaved(updated);
            _context11.next = 43;
            break;
          case 40:
            _context11.prev = 40;
            _context11.t0 = _context11["catch"](13);
            setError(getErrorMessage(_context11.t0));
          case 43:
            _context11.prev = 43;
            setUploading(false);
            return _context11.finish(43);
          case 46:
          case "end":
            return _context11.stop();
        }
      }, _callee11, null, [[13, 40, 43, 46]]);
    }));
    return _uploadAvatar.apply(this, arguments);
  }
  function saveProfile(_x10) {
    return _saveProfile.apply(this, arguments);
  }
  function _saveProfile() {
    _saveProfile = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee12(event_0) {
      var values, _yield$supabase$from$13, data_1, saveError, updated_0;
      return _regeneratorRuntime().wrap(function _callee12$(_context12) {
        while (1) switch (_context12.prev = _context12.next) {
          case 0:
            event_0.preventDefault();
            if (!(!(user !== null && user !== void 0 && user.id) || saving)) {
              _context12.next = 3;
              break;
            }
            return _context12.abrupt("return");
          case 3:
            if (fullName.trim()) {
              _context12.next = 6;
              break;
            }
            setError("اكتبي الاسم الذي سيظهر في ملفك.");
            return _context12.abrupt("return");
          case 6:
            if (username.trim()) {
              _context12.next = 9;
              break;
            }
            setError("اختاري اسم مستخدم.");
            return _context12.abrupt("return");
          case 9:
            setSaving(true);
            setError("");
            setSuccess("");
            _context12.prev = 12;
            values = {
              id: user.id,
              full_name: fullName.trim(),
              username: username.trim().replace(/^@/, ""),
              bio: bio.trim(),
              avatar_url: (profile === null || profile === void 0 ? void 0 : profile.avatar_url) || ""
            };
            _context12.next = 16;
            return supabase.from("profiles").upsert(values, {
              onConflict: "id"
            }).select("*").single();
          case 16:
            _yield$supabase$from$13 = _context12.sent;
            data_1 = _yield$supabase$from$13.data;
            saveError = _yield$supabase$from$13.error;
            if (!saveError) {
              _context12.next = 21;
              break;
            }
            throw saveError;
          case 21:
            updated_0 = normalizeProfile(data_1);
            setProfile(updated_0);
            setSuccess("تم حفظ تعديلات الملف الشخصي.");
            onSaved === null || onSaved === void 0 || onSaved(updated_0);
            _context12.next = 30;
            break;
          case 27:
            _context12.prev = 27;
            _context12.t0 = _context12["catch"](12);
            setError(getErrorMessage(_context12.t0));
          case 30:
            _context12.prev = 30;
            setSaving(false);
            return _context12.finish(30);
          case 33:
          case "end":
            return _context12.stop();
        }
      }, _callee12, null, [[12, 27, 30, 33]]);
    }));
    return _saveProfile.apply(this, arguments);
  }
  if (loading) {
    return /*#__PURE__*/_jsx(LoadingMessage, {
      text: "\u062C\u0627\u0631\u064D \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0645\u0644\u0641 \u0627\u0644\u0634\u062E\u0635\u064A..."
    });
  }
  return /*#__PURE__*/_jsxs("section", {
    className: "midad-card midad-section-card",
    children: [/*#__PURE__*/_jsx("h2", {
      className: "midad-title",
      children: "\u0645\u0644\u0641\u064A \u0627\u0644\u0634\u062E\u0635\u064A"
    }), /*#__PURE__*/_jsx("p", {
      className: "midad-subtitle",
      children: "\u0639\u062F\u0651\u0644\u064A \u0645\u0639\u0644\u0648\u0645\u0627\u062A\u0643 \u0648\u0635\u0648\u0631\u062A\u0643 \u0627\u0644\u0634\u062E\u0635\u064A\u0629."
    }), /*#__PURE__*/_jsxs("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 18,
        flexWrap: "wrap",
        margin: "18px 0"
      },
      children: [profile !== null && profile !== void 0 && profile.avatar_url ? /*#__PURE__*/_jsx("img", {
        className: "midad-profile-avatar",
        src: profile.avatar_url,
        alt: "\u0627\u0644\u0635\u0648\u0631\u0629 \u0627\u0644\u0634\u062E\u0635\u064A\u0629"
      }) : /*#__PURE__*/_jsx("div", {
        className: "midad-profile-avatar",
        style: {
          display: "grid",
          placeItems: "center",
          color: "#76283D",
          fontSize: 32
        },
        children: "\u2659"
      }), /*#__PURE__*/_jsxs("div", {
        style: {
          display: "grid",
          gap: 8
        },
        children: [/*#__PURE__*/_jsxs("label", {
          className: "midad-button secondary",
          children: [uploading ? "جارٍ رفع الصورة..." : "اختيار صورة شخصية", /*#__PURE__*/_jsx("input", {
            type: "file",
            accept: "image/*",
            onChange: uploadAvatar,
            disabled: uploading,
            style: {
              display: "none"
            }
          })]
        }), /*#__PURE__*/_jsx("small", {
          className: "midad-muted",
          children: "\u0627\u0644\u0635\u0648\u0631 \u0645\u0633\u0645\u0648\u062D\u0629 \u062D\u062A\u0649 5 \u0645\u064A\u062C\u0627\u0628\u0627\u064A\u062A."
        })]
      })]
    }), /*#__PURE__*/_jsxs("form", {
      className: "midad-profile-form",
      onSubmit: saveProfile,
      children: [/*#__PURE__*/_jsx("label", {
        className: "midad-label",
        children: "\u0627\u0644\u0627\u0633\u0645 \u0627\u0644\u0638\u0627\u0647\u0631"
      }), /*#__PURE__*/_jsx("input", {
        className: "midad-input",
        value: fullName,
        onChange: function onChange(e) {
          return setFullName(e.target.value);
        },
        placeholder: "\u0627\u0633\u0645\u0643",
        maxLength: 80
      }), /*#__PURE__*/_jsx("label", {
        className: "midad-label",
        children: "\u0627\u0633\u0645 \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645"
      }), /*#__PURE__*/_jsx("input", {
        className: "midad-input",
        value: username,
        onChange: function onChange(e_0) {
          return setUsername(e_0.target.value);
        },
        placeholder: "\u0627\u0633\u0645 \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645",
        maxLength: 40,
        dir: "ltr"
      }), /*#__PURE__*/_jsx("label", {
        className: "midad-label",
        children: "\u0627\u0644\u0646\u0628\u0630\u0629 \u0627\u0644\u0634\u062E\u0635\u064A\u0629"
      }), /*#__PURE__*/_jsx("textarea", {
        className: "midad-textarea",
        value: bio,
        onChange: function onChange(e_1) {
          return setBio(e_1.target.value);
        },
        placeholder: "\u0627\u0643\u062A\u0628\u064A \u0646\u0628\u0630\u0629 \u0642\u0635\u064A\u0631\u0629 \u0639\u0646\u0643...",
        rows: 4,
        maxLength: 500
      }), /*#__PURE__*/_jsx(ErrorMessage, {
        message: error
      }), success && /*#__PURE__*/_jsx("p", {
        className: "midad-muted",
        children: success
      }), /*#__PURE__*/_jsx("button", {
        className: "midad-button",
        type: "submit",
        disabled: saving || uploading,
        children: saving ? "جارٍ الحفظ..." : "حفظ التعديلات"
      })]
    })]
  });
}

/* =========================
   المتابعون وأتابعهم
========================= */

function MidadFollowSection(_ref10) {
  var user = _ref10.user;
  var _useState89 = useState([]),
    _useState90 = _slicedToArray(_useState89, 2),
    followers = _useState90[0],
    setFollowers = _useState90[1];
  var _useState91 = useState([]),
    _useState92 = _slicedToArray(_useState91, 2),
    following = _useState92[0],
    setFollowing = _useState92[1];
  var _useState93 = useState(""),
    _useState94 = _slicedToArray(_useState93, 2),
    activeList = _useState94[0],
    setActiveList = _useState94[1];
  var _useState95 = useState(true),
    _useState96 = _slicedToArray(_useState95, 2),
    loading = _useState96[0],
    setLoading = _useState96[1];
  var _useState97 = useState(""),
    _useState98 = _slicedToArray(_useState97, 2),
    error = _useState98[0],
    setError = _useState98[1];
  useEffect(function () {
    var active = true;
    function loadFollows() {
      return _loadFollows.apply(this, arguments);
    }
    function _loadFollows() {
      _loadFollows = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee13() {
        var _yield$Promise$all5, _yield$Promise$all6, followersResult, followingResult, followerIds, followingIds, allIds, profiles, _yield$supabase$from$14, data, profilesError, profileMap;
        return _regeneratorRuntime().wrap(function _callee13$(_context13) {
          while (1) switch (_context13.prev = _context13.next) {
            case 0:
              if (user !== null && user !== void 0 && user.id) {
                _context13.next = 2;
                break;
              }
              return _context13.abrupt("return");
            case 2:
              setLoading(true);
              setError("");
              _context13.prev = 4;
              _context13.next = 7;
              return Promise.all([supabase.from("follows").select("follower_id").eq("following_id", user.id), supabase.from("follows").select("following_id").eq("follower_id", user.id)]);
            case 7:
              _yield$Promise$all5 = _context13.sent;
              _yield$Promise$all6 = _slicedToArray(_yield$Promise$all5, 2);
              followersResult = _yield$Promise$all6[0];
              followingResult = _yield$Promise$all6[1];
              if (!followersResult.error) {
                _context13.next = 13;
                break;
              }
              throw followersResult.error;
            case 13:
              if (!followingResult.error) {
                _context13.next = 15;
                break;
              }
              throw followingResult.error;
            case 15:
              followerIds = _toConsumableArray(new Set((followersResult.data || []).map(function (item) {
                return item.follower_id;
              })));
              followingIds = _toConsumableArray(new Set((followingResult.data || []).map(function (item_0) {
                return item_0.following_id;
              })));
              allIds = _toConsumableArray(new Set([].concat(_toConsumableArray(followerIds), _toConsumableArray(followingIds))));
              profiles = [];
              if (!allIds.length) {
                _context13.next = 28;
                break;
              }
              _context13.next = 22;
              return supabase.from("profiles").select("id, full_name, username, avatar_url")["in"]("id", allIds);
            case 22:
              _yield$supabase$from$14 = _context13.sent;
              data = _yield$supabase$from$14.data;
              profilesError = _yield$supabase$from$14.error;
              if (!profilesError) {
                _context13.next = 27;
                break;
              }
              throw profilesError;
            case 27:
              profiles = data || [];
            case 28:
              if (active) {
                _context13.next = 30;
                break;
              }
              return _context13.abrupt("return");
            case 30:
              profileMap = new Map(profiles.map(function (profile) {
                return [profile.id, profile];
              }));
              setFollowers(followerIds.map(function (id) {
                return profileMap.get(id) || {
                  id: id,
                  full_name: "عضو مِداد",
                  username: "",
                  avatar_url: ""
                };
              }));
              setFollowing(followingIds.map(function (id_0) {
                return profileMap.get(id_0) || {
                  id: id_0,
                  full_name: "عضو مِداد",
                  username: "",
                  avatar_url: ""
                };
              }));
              _context13.next = 38;
              break;
            case 35:
              _context13.prev = 35;
              _context13.t0 = _context13["catch"](4);
              if (active) {
                setError(getErrorMessage(_context13.t0));
              }
            case 38:
              _context13.prev = 38;
              if (active) setLoading(false);
              return _context13.finish(38);
            case 41:
            case "end":
              return _context13.stop();
          }
        }, _callee13, null, [[4, 35, 38, 41]]);
      }));
      return _loadFollows.apply(this, arguments);
    }
    loadFollows();
    return function () {
      active = false;
    };
  }, [user === null || user === void 0 ? void 0 : user.id]);
  function renderPeople(people) {
    if (!people.length) {
      return /*#__PURE__*/_jsx("p", {
        className: "midad-muted",
        children: "\u0644\u0627 \u062A\u0648\u062C\u062F \u062D\u0633\u0627\u0628\u0627\u062A \u0641\u064A \u0647\u0630\u0647 \u0627\u0644\u0642\u0627\u0626\u0645\u0629 \u062D\u062A\u0649 \u0627\u0644\u0622\u0646."
      });
    }
    return /*#__PURE__*/_jsx("div", {
      className: "midad-follow-list",
      children: people.map(function (person) {
        return /*#__PURE__*/_jsxs("div", {
          className: "midad-follow-person",
          children: [person.avatar_url ? /*#__PURE__*/_jsx("img", {
            src: person.avatar_url,
            alt: ""
          }) : /*#__PURE__*/_jsx("div", {
            style: {
              width: 42,
              height: 42,
              borderRadius: "50%",
              background: "#F1E8EA",
              display: "grid",
              placeItems: "center",
              color: "#76283D"
            },
            children: "\u2659"
          }), /*#__PURE__*/_jsxs("div", {
            className: "midad-follow-person-info",
            children: [/*#__PURE__*/_jsx("strong", {
              children: person.full_name || "عضو مِداد"
            }), /*#__PURE__*/_jsx("span", {
              children: person.username ? "@".concat(person.username) : " "
            })]
          })]
        }, person.id);
      })
    });
  }
  return /*#__PURE__*/_jsxs("section", {
    className: "midad-card midad-section-card",
    children: [/*#__PURE__*/_jsx("h2", {
      className: "midad-title",
      children: "\u0639\u0644\u0627\u0642\u0627\u062A\u0643 \u0641\u064A \u0645\u0650\u062F\u0627\u062F"
    }), loading ? /*#__PURE__*/_jsx(LoadingMessage, {
      text: "\u062C\u0627\u0631\u064D \u062A\u062D\u0645\u064A\u0644 \u0642\u0648\u0627\u0626\u0645 \u0627\u0644\u0645\u062A\u0627\u0628\u0639\u0629..."
    }) : /*#__PURE__*/_jsxs(_Fragment, {
      children: [/*#__PURE__*/_jsxs("div", {
        className: "midad-follow-stats",
        children: [/*#__PURE__*/_jsxs("button", {
          type: "button",
          className: "midad-follow-stat",
          onClick: function onClick() {
            return setActiveList(activeList === "followers" ? "" : "followers");
          },
          children: [/*#__PURE__*/_jsx("strong", {
            children: formatCount(followers.length)
          }), "\u0627\u0644\u0645\u062A\u0627\u0628\u0639\u0648\u0646"]
        }), /*#__PURE__*/_jsxs("button", {
          type: "button",
          className: "midad-follow-stat",
          onClick: function onClick() {
            return setActiveList(activeList === "following" ? "" : "following");
          },
          children: [/*#__PURE__*/_jsx("strong", {
            children: formatCount(following.length)
          }), "\u0623\u062A\u0627\u0628\u0639\u0647\u0645"]
        })]
      }), error && /*#__PURE__*/_jsx(ErrorMessage, {
        message: error
      }), activeList === "followers" && /*#__PURE__*/_jsxs(_Fragment, {
        children: [/*#__PURE__*/_jsx("h3", {
          className: "midad-title",
          children: "\u0627\u0644\u0645\u062A\u0627\u0628\u0639\u0648\u0646"
        }), renderPeople(followers)]
      }), activeList === "following" && /*#__PURE__*/_jsxs(_Fragment, {
        children: [/*#__PURE__*/_jsx("h3", {
          className: "midad-title",
          children: "\u0627\u0644\u062D\u0633\u0627\u0628\u0627\u062A \u0627\u0644\u062A\u064A \u062A\u062A\u0627\u0628\u0639\u064A\u0646\u0647\u0627"
        }), renderPeople(following)]
      })]
    })]
  });
}

/* =========================
   التطبيق الرئيسي
========================= */

function App() {
  var _useState99 = useState(null),
    _useState100 = _slicedToArray(_useState99, 2),
    user = _useState100[0],
    setUser = _useState100[1];
  var _useState101 = useState(true),
    _useState102 = _slicedToArray(_useState101, 2),
    authLoading = _useState102[0],
    setAuthLoading = _useState102[1];
  var _useState103 = useState("home"),
    _useState104 = _slicedToArray(_useState103, 2),
    activeTab = _useState104[0],
    setActiveTab = _useState104[1];
  var _useState105 = useState([]),
    _useState106 = _slicedToArray(_useState105, 2),
    posts = _useState106[0],
    setPosts = _useState106[1];
  var _useState107 = useState(false),
    _useState108 = _slicedToArray(_useState107, 2),
    postsLoading = _useState108[0],
    setPostsLoading = _useState108[1];
  var _useState109 = useState(""),
    _useState110 = _slicedToArray(_useState109, 2),
    postsError = _useState110[0],
    setPostsError = _useState110[1];
  var _useState111 = useState(null),
    _useState112 = _slicedToArray(_useState111, 2),
    editingPost = _useState112[0],
    setEditingPost = _useState112[1];
  var _useState113 = useState(null),
    _useState114 = _slicedToArray(_useState113, 2),
    commentsPost = _useState114[0],
    setCommentsPost = _useState114[1];
  var _useState115 = useState(""),
    _useState116 = _slicedToArray(_useState115, 2),
    search = _useState116[0],
    setSearch = _useState116[1];
  var _useState117 = useState(0),
    _useState118 = _slicedToArray(_useState117, 2),
    profileVersion = _useState118[0],
    setProfileVersion = _useState118[1];
  var _useState119 = useState(0),
    _useState120 = _slicedToArray(_useState119, 2),
    refreshVersion = _useState120[0],
    setRefreshVersion = _useState120[1];
  useEffect(function () {
    var active = true;
    function getInitialSession() {
      return _getInitialSession.apply(this, arguments);
    }
    function _getInitialSession() {
      _getInitialSession = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee14() {
        var _data$session;
        var _yield$supabase$auth$3, data, error;
        return _regeneratorRuntime().wrap(function _callee14$(_context14) {
          while (1) switch (_context14.prev = _context14.next) {
            case 0:
              _context14.next = 2;
              return supabase.auth.getSession();
            case 2:
              _yield$supabase$auth$3 = _context14.sent;
              data = _yield$supabase$auth$3.data;
              error = _yield$supabase$auth$3.error;
              if (active) {
                _context14.next = 7;
                break;
              }
              return _context14.abrupt("return");
            case 7:
              if (error) {
                setPostsError(getErrorMessage(error));
              }
              setUser((data === null || data === void 0 || (_data$session = data.session) === null || _data$session === void 0 ? void 0 : _data$session.user) || null);
              setAuthLoading(false);
            case 10:
            case "end":
              return _context14.stop();
          }
        }, _callee14);
      }));
      return _getInitialSession.apply(this, arguments);
    }
    getInitialSession();
    var _supabase$auth$onAuth = supabase.auth.onAuthStateChange(function (_event, session) {
        setUser((session === null || session === void 0 ? void 0 : session.user) || null);
        setAuthLoading(false);
      }),
      subscription = _supabase$auth$onAuth.data.subscription;
    return function () {
      active = false;
      subscription.unsubscribe();
    };
  }, []);
  var loadPosts = useCallback(/*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee15() {
    var _yield$supabase$from$15, data_0, error_0;
    return _regeneratorRuntime().wrap(function _callee15$(_context15) {
      while (1) switch (_context15.prev = _context15.next) {
        case 0:
          setPostsLoading(true);
          setPostsError("");
          _context15.prev = 2;
          _context15.next = 5;
          return supabase.from("posts").select("*").order("created_at", {
            ascending: false
          });
        case 5:
          _yield$supabase$from$15 = _context15.sent;
          data_0 = _yield$supabase$from$15.data;
          error_0 = _yield$supabase$from$15.error;
          if (!error_0) {
            _context15.next = 10;
            break;
          }
          throw error_0;
        case 10:
          setPosts((data_0 || []).filter(function (post) {
            if (post.visibility === "public") return true;
            if (user !== null && user !== void 0 && user.id && post.user_id === user.id) {
              return true;
            }
            return false;
          }));
          _context15.next = 17;
          break;
        case 13:
          _context15.prev = 13;
          _context15.t0 = _context15["catch"](2);
          setPostsError(getErrorMessage(_context15.t0));
          setPosts([]);
        case 17:
          _context15.prev = 17;
          setPostsLoading(false);
          return _context15.finish(17);
        case 20:
        case "end":
          return _context15.stop();
      }
    }, _callee15, null, [[2, 13, 17, 20]]);
  })), [user === null || user === void 0 ? void 0 : user.id]);
  useEffect(function () {
    loadPosts();
  }, [loadPosts, refreshVersion]);
  function refreshApp() {
    setRefreshVersion(function (value) {
      return value + 1;
    });
  }
  function handlePublished() {
    setEditingPost(null);
    refreshApp();
    setActiveTab("home");
  }
  function handleEdit(post_0) {
    setEditingPost(post_0);
    setActiveTab("home");
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }
  function handleDelete(_x11) {
    return _handleDelete.apply(this, arguments);
  }
  function _handleDelete() {
    _handleDelete = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee16(post_1) {
      var confirmed, _yield$supabase$from$16, error_1;
      return _regeneratorRuntime().wrap(function _callee16$(_context16) {
        while (1) switch (_context16.prev = _context16.next) {
          case 0:
            if (!(!(post_1 !== null && post_1 !== void 0 && post_1.id) || !(user !== null && user !== void 0 && user.id))) {
              _context16.next = 2;
              break;
            }
            return _context16.abrupt("return");
          case 2:
            confirmed = window.confirm("هل أنتِ متأكدة من حذف هذا النص؟ لا يمكن التراجع عن الحذف.");
            if (confirmed) {
              _context16.next = 5;
              break;
            }
            return _context16.abrupt("return");
          case 5:
            _context16.next = 7;
            return supabase.from("posts")["delete"]().eq("id", post_1.id).eq("user_id", user.id);
          case 7:
            _yield$supabase$from$16 = _context16.sent;
            error_1 = _yield$supabase$from$16.error;
            if (!error_1) {
              _context16.next = 12;
              break;
            }
            window.alert(getErrorMessage(error_1));
            return _context16.abrupt("return");
          case 12:
            refreshApp();
          case 13:
          case "end":
            return _context16.stop();
        }
      }, _callee16);
    }));
    return _handleDelete.apply(this, arguments);
  }
  function signOut() {
    return _signOut.apply(this, arguments);
  }
  function _signOut() {
    _signOut = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee17() {
      var confirmed_0, _yield$supabase$auth$4, error_2;
      return _regeneratorRuntime().wrap(function _callee17$(_context17) {
        while (1) switch (_context17.prev = _context17.next) {
          case 0:
            confirmed_0 = window.confirm("هل تريدين تسجيل الخروج؟");
            if (confirmed_0) {
              _context17.next = 3;
              break;
            }
            return _context17.abrupt("return");
          case 3:
            _context17.next = 5;
            return supabase.auth.signOut();
          case 5:
            _yield$supabase$auth$4 = _context17.sent;
            error_2 = _yield$supabase$auth$4.error;
            if (!error_2) {
              _context17.next = 10;
              break;
            }
            window.alert(getErrorMessage(error_2));
            return _context17.abrupt("return");
          case 10:
            setUser(null);
            setPosts([]);
            setActiveTab("home");
          case 13:
          case "end":
            return _context17.stop();
        }
      }, _callee17);
    }));
    return _signOut.apply(this, arguments);
  }
  var visiblePosts = useMemo(function () {
    var result = _toConsumableArray(posts);
    if (activeTab === "space") {
      result = result.filter(function (post_2) {
        return post_2.user_id === (user === null || user === void 0 ? void 0 : user.id);
      });
    }
    if (activeTab === "community") {
      result = result.filter(function (post_3) {
        return post_3.visibility === "public";
      });
    }
    if (activeTab === "discover") {
      result = result.filter(function (post_4) {
        return post_4.visibility === "public";
      });
    }
    if (search.trim()) {
      var term = search.trim().toLowerCase();
      result = result.filter(function (post_5) {
        return String(post_5.content || "").toLowerCase().includes(term);
      });
    }
    return result;
  }, [posts, activeTab, user === null || user === void 0 ? void 0 : user.id, search]);
  function renderPosts() {
    if (postsLoading) {
      return /*#__PURE__*/_jsx(LoadingMessage, {
        text: "\u062C\u0627\u0631\u064D \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0646\u0635\u0648\u0635..."
      });
    }
    if (postsError) {
      return /*#__PURE__*/_jsxs("div", {
        className: "midad-card",
        children: [/*#__PURE__*/_jsx(ErrorMessage, {
          message: postsError
        }), /*#__PURE__*/_jsx("button", {
          className: "midad-button",
          onClick: refreshApp,
          type: "button",
          children: "\u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0629"
        })]
      });
    }
    if (!visiblePosts.length) {
      return /*#__PURE__*/_jsxs("div", {
        className: "midad-card midad-empty",
        children: [/*#__PURE__*/_jsx("h3", {
          className: "midad-title",
          children: "\u0627\u0644\u0645\u0633\u0627\u062D\u0629 \u0644\u0644\u0643\u0644\u0645\u0627\u062A \u0627\u0644\u0642\u0627\u062F\u0645\u0629"
        }), /*#__PURE__*/_jsx("p", {
          children: "\u0644\u0627 \u062A\u0648\u062C\u062F \u0646\u0635\u0648\u0635 \u0644\u0639\u0631\u0636\u0647\u0627 \u0647\u0646\u0627 \u062D\u062A\u0649 \u0627\u0644\u0622\u0646."
        })]
      });
    }
    return visiblePosts.map(function (post_6) {
      return /*#__PURE__*/_jsx(PostCard, {
        post: post_6,
        user: user,
        onEdit: handleEdit,
        onDelete: handleDelete,
        onOpenComments: function onOpenComments() {
          return setCommentsPost(post_6);
        },
        onChanged: refreshApp
      }, post_6.id);
    });
  }
  if (authLoading) {
    return /*#__PURE__*/_jsxs("div", {
      className: "midad-app",
      children: [/*#__PURE__*/_jsx(MidadLayoutFix, {}), /*#__PURE__*/_jsx(MidadStyles, {}), /*#__PURE__*/_jsx(LoadingMessage, {
        text: "\u062C\u0627\u0631\u064D \u0641\u062A\u062D \u0645\u0650\u062F\u0627\u062F..."
      })]
    });
  }
  if (!user) {
    return /*#__PURE__*/_jsxs("div", {
      className: "midad-app",
      children: [/*#__PURE__*/_jsx(MidadLayoutFix, {}), /*#__PURE__*/_jsx(MidadStyles, {}), /*#__PURE__*/_jsx(AuthScreen, {
        onAuthenticated: function onAuthenticated(value_0) {
          var _value_0$session;
          var authenticatedUser = (value_0 === null || value_0 === void 0 ? void 0 : value_0.user) || (value_0 === null || value_0 === void 0 || (_value_0$session = value_0.session) === null || _value_0$session === void 0 ? void 0 : _value_0$session.user) || value_0;
          setUser(authenticatedUser || null);
        }
      })]
    });
  }
  return /*#__PURE__*/_jsxs("div", {
    className: "midad-app",
    children: [/*#__PURE__*/_jsx(MidadLayoutFix, {}), /*#__PURE__*/_jsx(MidadStyles, {}), /*#__PURE__*/_jsx("header", {
      className: "midad-header",
      children: /*#__PURE__*/_jsxs("div", {
        className: "midad-header-inner",
        children: [/*#__PURE__*/_jsx(MidadLogo, {}), /*#__PURE__*/_jsx("button", {
          type: "button",
          className: "midad-icon-button",
          onClick: refreshApp,
          "aria-label": "\u062A\u062D\u062F\u064A\u062B",
          children: "\u21BB"
        })]
      })
    }), /*#__PURE__*/_jsxs("main", {
      className: "midad-main-content",
      children: [activeTab === "home" && /*#__PURE__*/_jsxs(_Fragment, {
        children: [/*#__PURE__*/_jsxs("section", {
          className: "midad-section",
          children: [/*#__PURE__*/_jsx("h1", {
            className: "midad-title",
            children: "\u0623\u0647\u0644\u064B\u0627 \u0628\u0643 \u0641\u064A \u0645\u0650\u062F\u0627\u062F"
          }), /*#__PURE__*/_jsx("p", {
            className: "midad-subtitle",
            children: "\u0645\u0633\u0627\u062D\u0629 \u0644\u0644\u0643\u0644\u0645\u0629\u060C \u0648\u0644\u0645\u0646 \u064A\u062D\u0645\u0644\u0647\u0627."
          })]
        }), /*#__PURE__*/_jsx(PostComposer, {
          user: user,
          editPost: editingPost,
          onPublished: handlePublished,
          onCancel: function onCancel() {
            return setEditingPost(null);
          }
        }), /*#__PURE__*/_jsx("div", {
          className: "midad-divider"
        }), /*#__PURE__*/_jsx("h2", {
          className: "midad-page-heading",
          children: "\u0623\u062D\u062F\u062B \u0627\u0644\u0646\u0635\u0648\u0635"
        }), renderPosts()]
      }), activeTab === "space" && /*#__PURE__*/_jsxs(_Fragment, {
        children: [/*#__PURE__*/_jsx("h1", {
          className: "midad-page-heading",
          children: "\u0645\u0633\u0627\u062D\u062A\u064A"
        }), /*#__PURE__*/_jsx("p", {
          className: "midad-subtitle",
          children: "\u0627\u0644\u0646\u0635\u0648\u0635 \u0627\u0644\u062A\u064A \u0643\u062A\u0628\u062A\u0647\u0627 \u0648\u0646\u0634\u0631\u062A\u0647\u0627."
        }), renderPosts()]
      }), activeTab === "community" && /*#__PURE__*/_jsxs(_Fragment, {
        children: [/*#__PURE__*/_jsx("h1", {
          className: "midad-page-heading",
          children: "\u0627\u0644\u0645\u062C\u062A\u0645\u0639"
        }), /*#__PURE__*/_jsx("p", {
          className: "midad-subtitle",
          children: "\u0646\u0635\u0648\u0635 \u0627\u0644\u0623\u0639\u0636\u0627\u0621 \u0627\u0644\u0645\u0646\u0634\u0648\u0631\u0629 \u0644\u0644\u062C\u0645\u064A\u0639."
        }), renderPosts()]
      }), activeTab === "discover" && /*#__PURE__*/_jsxs(_Fragment, {
        children: [/*#__PURE__*/_jsx("h1", {
          className: "midad-page-heading",
          children: "\u0627\u0643\u062A\u0634\u0641"
        }), /*#__PURE__*/_jsxs("div", {
          className: "midad-card midad-section-card",
          children: [/*#__PURE__*/_jsx("label", {
            className: "midad-label",
            children: "\u0627\u0628\u062D\u062B\u064A \u0641\u064A \u0627\u0644\u0646\u0635\u0648\u0635"
          }), /*#__PURE__*/_jsx("input", {
            className: "midad-input",
            value: search,
            onChange: function onChange(e) {
              return setSearch(e.target.value);
            },
            placeholder: "\u0627\u0643\u062A\u0628\u064A \u0643\u0644\u0645\u0629 \u0623\u0648 \u0639\u0628\u0627\u0631\u0629..."
          }), search && /*#__PURE__*/_jsx("button", {
            className: "midad-button secondary",
            type: "button",
            onClick: function onClick() {
              return setSearch("");
            },
            children: "\u0645\u0633\u062D \u0627\u0644\u0628\u062D\u062B"
          })]
        }), renderPosts()]
      }), activeTab === "account" && /*#__PURE__*/_jsxs(_Fragment, {
        children: [/*#__PURE__*/_jsx("h1", {
          className: "midad-page-heading",
          children: "\u062D\u0633\u0627\u0628\u064A"
        }), /*#__PURE__*/_jsx(MidadProfileEditor, {
          user: user,
          onSaved: function onSaved() {
            setProfileVersion(function (value_1) {
              return value_1 + 1;
            });
          }
        }, user.id + "-" + profileVersion), /*#__PURE__*/_jsx(MidadFollowSection, {
          user: user
        }, "follows-" + user.id), /*#__PURE__*/_jsxs("section", {
          className: "midad-card midad-section-card",
          children: [/*#__PURE__*/_jsx("h2", {
            className: "midad-title",
            children: "\u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0627\u0644\u062D\u0633\u0627\u0628"
          }), /*#__PURE__*/_jsx("p", {
            className: "midad-subtitle",
            children: "\u0625\u062F\u0627\u0631\u0629 \u062D\u0633\u0627\u0628\u0643 \u0648\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062E\u0631\u0648\u062C."
          }), /*#__PURE__*/_jsxs("div", {
            className: "midad-account-actions",
            children: [/*#__PURE__*/_jsx("button", {
              type: "button",
              className: "midad-button secondary",
              onClick: refreshApp,
              children: "\u062A\u062D\u062F\u064A\u062B \u0627\u0644\u062A\u0637\u0628\u064A\u0642"
            }), /*#__PURE__*/_jsx("button", {
              type: "button",
              className: "midad-button secondary",
              onClick: signOut,
              children: "\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062E\u0631\u0648\u062C"
            })]
          })]
        })]
      }), activeTab === "saved" && /*#__PURE__*/_jsxs(_Fragment, {
        children: [/*#__PURE__*/_jsx("h1", {
          className: "midad-page-heading",
          children: "\u0645\u062D\u0641\u0648\u0638\u0627\u062A\u064A"
        }), /*#__PURE__*/_jsx(SavedPostsSection, {
          user: user,
          onOpenComments: function onOpenComments(post_7) {
            return setCommentsPost(post_7);
          },
          onChanged: refreshApp
        })]
      })]
    }), /*#__PURE__*/_jsx("nav", {
      className: "midad-navigation",
      children: /*#__PURE__*/_jsxs("div", {
        className: "midad-navigation-inner",
        children: [NAV_ITEMS.map(function (item) {
          return /*#__PURE__*/_jsxs("button", {
            type: "button",
            className: activeTab === item.id ? "midad-nav-item active" : "midad-nav-item",
            onClick: function onClick() {
              setActiveTab(item.id);
              setEditingPost(null);
              setSearch("");
            },
            children: [/*#__PURE__*/_jsx("span", {
              className: "midad-nav-icon",
              children: item.icon
            }), /*#__PURE__*/_jsx("span", {
              children: item.label
            })]
          }, item.id);
        }), /*#__PURE__*/_jsxs("button", {
          type: "button",
          className: activeTab === "saved" ? "midad-nav-item active" : "midad-nav-item",
          onClick: function onClick() {
            setActiveTab("saved");
            setEditingPost(null);
          },
          children: [/*#__PURE__*/_jsx("span", {
            className: "midad-nav-icon",
            children: "\u2606"
          }), /*#__PURE__*/_jsx("span", {
            children: "\u0645\u062D\u0641\u0648\u0638\u0627\u062A\u064A"
          })]
        })]
      })
    }), commentsPost && /*#__PURE__*/_jsx(CommentsModal, {
      post: commentsPost,
      user: user,
      onClose: function onClose() {
        return setCommentsPost(null);
      },
      onChanged: refreshApp
    })]
  });
}

/* =========================
   تشغيل مِداد
========================= */

export default App;