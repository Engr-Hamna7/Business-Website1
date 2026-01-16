!(function (e, t) {
  "object" == typeof exports && "object" == typeof module
    ? (module.exports = t(require("_")))
    : "function" == typeof define && define.amd
    ? define("dbsm-viewer-app", ["_"], t)
    : "object" == typeof exports
    ? (exports["dbsm-viewer-app"] = t(require("_")))
    : (e["dbsm-viewer-app"] = t(e._));
})("undefined" != typeof self ? self : this, (e) =>
  (() => {
    var t,
      r,
      n = {
        161: (e, t, r) => {
          "use strict";
          (t.__esModule = !0), (t.makeValuePresentation = void 0);
          var n = r(2321),
            o = r(8536);
          t.makeValuePresentation = (
            { propConnection: e, fieldType: t, value: r },
            n
          ) => {
            const o = i({ propConnection: e, fieldType: t, value: r }, n);
            return s({ propConnection: e, fieldType: t, value: o });
          };
          const a = [n.FieldType.date, n.FieldType.time, n.FieldType.dateTime],
            i = (
              {
                propConnection: { format: { type: e, params: t } = {} },
                fieldType: r,
                value: n,
              },
              i
            ) =>
              "datetime" === e && (a.includes(r) || o.Value.isIsoString(n))
                ? l({ fieldType: r, value: n, dateFormat: t.dateFormat }, i)
                : c({ fieldType: r, value: n }),
            s = ({
              propConnection: { outputType: e },
              value: t,
              fieldType: r,
            }) => (d[e] ?? d.default)({ fieldType: r, value: t }),
            l = (
              { dateFormat: e, fieldType: t, value: r },
              { formatter: a }
            ) => {
              const i = t === n.FieldType.time ? `1970-01-01T${r}Z` : r,
                s = new Date(i);
              if (
                isNaN(s.getTime()) ||
                (t === n.FieldType.dateTime && !o.Value.isIsoString(r))
              )
                return r;
              const l =
                t === n.FieldType.date || t === n.FieldType.time
                  ? "UTC"
                  : void 0;
              return a.formatDateTime(s.toISOString(), e, { timeZone: l });
            },
            c = ({ fieldType: e, value: t }) =>
              t && (e === n.FieldType.dateTime || o.Value.isIsoString(t))
                ? new Date(t).toString()
                : t,
            d = {
              text: ({ fieldType: e, value: t }) =>
                null == t
                  ? ""
                  : Array.isArray(t)
                  ? t.join(", ")
                  : e === n.FieldType.address
                  ? "object" == typeof t && "formatted" in t
                    ? t.formatted
                    : t
                  : String(t),
              default: ({ value: e }) => e,
            };
        },
        168: (e, t, r) => {
          "use strict";
          var n = r(6441).isPromise,
            o = r(9199),
            a = o.sequence,
            i = o.try_,
            s = r(5369),
            l = r(5556),
            c = l.isEffect,
            d = l.isImmediateEffect,
            u = l.isQueuedEffect,
            p = function (e) {
              return function (t) {
                return (
                  e.push(t),
                  function () {
                    var r = e.indexOf(t);
                    r >= 0 && e.splice(r, 1);
                  }
                );
              };
            };
          e.exports = function () {
            var e = [],
              t = [],
              r = Promise.resolve();
            return {
              middleware: function (o) {
                return function (l) {
                  return function (p) {
                    var f = function (e) {
                        var t = i(function () {
                          return e.run();
                        });
                        return t.fold(
                          function (r) {
                            var n = e.resultActionCreator
                              ? o.dispatch(e.resultActionCreator(!0, r))
                              : Promise.resolve();
                            return [t, n];
                          },
                          function (r) {
                            if (n(r)) {
                              var a = r.then(
                                function (t) {
                                  return e.resultActionCreator
                                    ? o.dispatch(e.resultActionCreator(!1, t))
                                    : Promise.resolve();
                                },
                                function (t) {
                                  throw (
                                    (e.resultActionCreator &&
                                      o
                                        .dispatch(e.resultActionCreator(!0, t))
                                        .catch(function () {}),
                                    t)
                                  );
                                }
                              );
                              return [t, a];
                            }
                            var i = e.resultActionCreator
                              ? o.dispatch(e.resultActionCreator(!1, r))
                              : Promise.resolve();
                            return [t, i];
                          }
                        );
                      },
                      h = function () {
                        var e = void 0,
                          n = new Promise(function (t) {
                            return (e = t);
                          }),
                          o = new Promise(function (e, o) {
                            var a = (r = r
                              .then(function () {
                                return n;
                              })
                              .then(
                                (function (e, t) {
                                  return function (r) {
                                    if (r.length > 0) {
                                      var n = r.filter(u).map(f);
                                      return (
                                        Promise.all(
                                          n.map(function (e) {
                                            return e[1];
                                          })
                                        ).then(function () {
                                          return e();
                                        }, t),
                                        Promise.all(
                                          n
                                            .map(function (e) {
                                              return e[0];
                                            })
                                            .map(function (e) {
                                              return e.fold(
                                                function (e) {
                                                  return Promise.reject(e);
                                                },
                                                function (e) {
                                                  return e;
                                                }
                                              );
                                            })
                                        ).catch(t)
                                      );
                                    }
                                    return e(), Promise.resolve();
                                  };
                                })(e, o),
                                o
                              )
                              .catch(o)
                              .then(function () {
                                a === r &&
                                  t.slice().forEach(function (e) {
                                    return e();
                                  });
                              }));
                          });
                        return { promise: o, trigger: e };
                      },
                      m = function (e) {
                        var t = h(),
                          r = t.promise,
                          n = t.trigger;
                        return i(function () {
                          return (function (e) {
                            var t = e.filter(d).map(f);
                            return (
                              t
                                .map(function (e) {
                                  return e[0];
                                })
                                .map(function (e) {
                                  return e.fold(
                                    function (e) {
                                      throw e;
                                    },
                                    function (e) {
                                      return e;
                                    }
                                  );
                                }),
                              t
                                .map(function (e) {
                                  return e[1];
                                })
                                .map(function (e) {
                                  return e.catch(function () {});
                                }),
                              e.filter(u)
                            );
                          })(e);
                        }).fold(
                          function (e) {
                            throw (n([]), e);
                          },
                          function (e) {
                            return n(e), r;
                          }
                        );
                      },
                      g = o.getState(),
                      y = l(p),
                      v = o.getState();
                    if (g !== v) {
                      var _ = s(g, v);
                      return a(
                        e.slice().map(function (e) {
                          return i(function () {
                            return e(_) || [];
                          });
                        })
                      ).fold(
                        function (e) {
                          throw e;
                        },
                        function (e) {
                          return m(e.filter(c));
                        }
                      );
                    }
                    return Promise.resolve(y);
                  };
                };
              },
              subscribe: p(e),
              onIdle: p(t),
            };
          };
        },
        298: (e, t, r) => {
          "use strict";
          r.r(t),
            r.d(t, {
              ExpressionError: () => n,
              arrayResult: () => v,
              booleanResult: () => R,
              dateResult: () => y,
              errorResult: () => _,
              evaluateExpression: () => P,
              getErrorInExpression: () => C,
              getExpressionFunctions: () => D,
              htmlStringResult: () => T,
              isVariableUsed: () => O,
              loadExpressionFunctions: () => N,
              nullResult: () => E,
              numberResult: () => S,
              objectResult: () => g,
              plainTextResult: () => I,
              undefinedResult: () => w,
            });
          class n extends Error {
            constructor(e, t) {
              super(e), (this._errorParams = t);
            }
            get errorParams() {
              return this._errorParams;
            }
          }
          var o = r(3185);
          const a = {
              ALIGN: (e, t, r) =>
                `<p style="text-align: ${t};" class="wixui-rich-text__text">${r}</p>`,
              SPACES: (e, t) => "&nbsp;".repeat(Number(t)),
              STRIKE: (e, t) =>
                l(
                  e,
                  `<span style="text-decoration: line-through" class="wixui-rich-text__text">${t}</span>`
                ),
              UNDERLINE: (e, t) =>
                l(
                  e,
                  `<span style="text-decoration: underline" class="wixui-rich-text__text">${t}</span>`
                ),
              ITALIC: (e, t) =>
                l(
                  e,
                  `<span style="font-style: italic" class="wixui-rich-text__text">${t}</span>`
                ),
              BOLD: (e, t) =>
                l(
                  e,
                  `<span style="font-weight: bold" class="wixui-rich-text__text">${t}</span>`
                ),
              HIGHLIGHT: (e, t, r) =>
                l(
                  e,
                  `<span style="background-color: ${t}" class="wixui-rich-text__text">${r}</span>`
                ),
              COLOR: (e, t, r) =>
                l(
                  e,
                  `<span style="color: ${t}" class="wixui-rich-text__text">${r}</span>`
                ),
            },
            i = (e) => "string" == typeof e.name && e.name in a,
            s = (e) => void 0 !== e && (!!i(e) || s(e.parentFunction));
          function l(e, t) {
            return s(e.parentFunction)
              ? t
              : `<p class="wixui-rich-text__text">${t}</p>`;
          }
          const c = (...e) => [...e],
            d = { true: !0, false: !1, undefined: void 0, null: null },
            u = (e) => Object.prototype.hasOwnProperty.call(d, e),
            p = ({
              expression: e,
              functions: t,
              variables: r,
              throwIfVariableUnknown: s,
            }) => {
              if ("integer" === e.type) return parseInt(e.value);
              if ("float" === e.type) return parseFloat(e.value);
              if ("string" === e.type) return e.value;
              if ("function" === e.type) {
                const l = e.arguments.map((e) =>
                  (0, o.cloneDeep)(
                    p({
                      expression: e,
                      functions: t,
                      variables: r,
                      throwIfVariableUnknown: s,
                    })
                  )
                );
                if ("function" == typeof e.name) return e.name(...l);
                if (i(e)) return a[e.name](e, ...l);
                const c = t[e.name];
                if (c) return c(...l);
                throw new n("Unknown function " + e.name, {
                  key: "Expression_Editor_Error_Unknown_Function",
                  function: e.name,
                });
              }
              if ("variable" === e.type) {
                if (u(e.name)) return d[e.name];
                if (s && !(e.name in r))
                  throw new n("Unknown variable " + e.name, {
                    key: "Expression_Editor_Error_Unknown_Variable",
                    fieldId: e.name,
                  });
                return r[e.name];
              }
              throw new Error("Unknown AST node " + JSON.stringify(e));
            },
            f = (e, t) => new n("Syntax error. " + e, { key: t }),
            h = (e) => {
              if (0 === e.trim().length)
                return {
                  type: "string",
                  parentFunction: void 0,
                  closed: !0,
                  value: "",
                  doubleQuoted: !1,
                  startedAt: 0,
                };
              let t = { type: "initial", parentFunction: void 0 },
                r = 0,
                n = e[r];
              const o = () => {
                  n = e[++r];
                },
                a = (e) => {
                  (t = { type: "initial", parentFunction: e }), o();
                },
                i = () =>
                  void 0 === n ||
                  (")" === n &&
                    ((t.parentFunction && !t.parentFunction.closed) ||
                      ("function" === t.type && !t.closed))) ||
                  ("]" === n &&
                    ((t.parentFunction &&
                      t.parentFunction.name === c &&
                      !t.parentFunction.closed) ||
                      ("function" === t.type && t.name === c && !t.closed))),
                s = () => {
                  if (void 0 === n) {
                    const r = t.parentFunction || t;
                    if ("function" === r.type && !r.closed) {
                      if (r.name === c)
                        throw f(
                          "Array was not closed. Started at index " +
                            r.startedAt +
                            " with: " +
                            e.slice(r.startedAt),
                          "Expression_Editor_Error_Missing_Brackets"
                        );
                      throw f(
                        "Function was not closed. Started at index " +
                          r.startedAt +
                          " with: " +
                          e.slice(r.startedAt),
                        "Expression_Editor_Error_Missing_Parentheses"
                      );
                    }
                  }
                  if (t.parentFunction)
                    return (
                      "function" !== t.type || t.closed
                        ? ((t.parentFunction.closed = !0),
                          (t = t.parentFunction),
                          t.parentFunction && (t = t.parentFunction))
                        : ((t.closed = !0), (t = t.parentFunction)),
                      void o()
                    );
                  for (o(); /^\s$/.test(n || ""); ) o();
                  if (void 0 !== n)
                    throw f(
                      "Unexpected characters after a finished expression at index " +
                        r +
                        ": " +
                        e.slice(r),
                      "Expression_Editor_Error_Unexpected_Symbol_After_Parentheses"
                    );
                  return t;
                };
              for (;;) {
                if ("initial" === t.type) {
                  if ("[" === n) {
                    (t = {
                      type: "function",
                      parentFunction: t.parentFunction,
                      closed: !1,
                      name: c,
                      startedAt: r,
                      arguments: [],
                    }),
                      t.parentFunction && t.parentFunction.arguments.push(t),
                      o();
                    continue;
                  }
                  if ("-" === n) {
                    (t = {
                      type: "integer",
                      parentFunction: t.parentFunction,
                      closed: !1,
                      value: "-",
                    }),
                      t.parentFunction && t.parentFunction.arguments.push(t),
                      o();
                    continue;
                  }
                  if (n >= "0" && n <= "9") {
                    (t = {
                      type: "integer",
                      parentFunction: t.parentFunction,
                      closed: !1,
                      value: n,
                    }),
                      t.parentFunction && t.parentFunction.arguments.push(t),
                      o();
                    continue;
                  }
                  if (
                    "_" === n ||
                    (n >= "a" && n <= "z") ||
                    (n >= "A" && n <= "Z")
                  ) {
                    (t = {
                      type: "variable",
                      parentFunction: t.parentFunction,
                      closed: !1,
                      name: n,
                      startedAt: r,
                    }),
                      t.parentFunction && t.parentFunction.arguments.push(t),
                      o();
                    continue;
                  }
                  if ('"' === n || "'" === n) {
                    (t = {
                      type: "string",
                      parentFunction: t.parentFunction,
                      closed: !1,
                      doubleQuoted: '"' === n,
                      startedAt: r,
                      value: "",
                    }),
                      t.parentFunction && t.parentFunction.arguments.push(t),
                      o();
                    continue;
                  }
                  if (/^\s$/.test(n)) {
                    o();
                    continue;
                  }
                  throw f(
                    `Unexpected character "${n}" near: ${e.slice(r)}`,
                    "Expression_Editor_Error_Unwanted_Symbols"
                  );
                }
                if ("function" !== t.type) {
                  if ("integer" === t.type) {
                    if ("." === n) {
                      t.parentFunction && t.parentFunction.arguments.pop(),
                        (t = {
                          type: "float",
                          parentFunction: t.parentFunction,
                          closed: !1,
                          value: t.value + n,
                        }),
                        t.parentFunction && t.parentFunction.arguments.push(t),
                        o();
                      continue;
                    }
                    if (
                      "_" === n ||
                      "-" === n ||
                      (n >= "a" && n <= "z") ||
                      (n >= "A" && n <= "Z")
                    ) {
                      t.parentFunction && t.parentFunction.arguments.pop(),
                        (t = {
                          type: "variable",
                          parentFunction: t.parentFunction,
                          closed: !1,
                          name: t.value + n,
                          startedAt: r - t.value.length,
                        }),
                        t.parentFunction && t.parentFunction.arguments.push(t),
                        o();
                      continue;
                    }
                    if (n >= "0" && n <= "9") {
                      if (t.closed)
                        throw f(
                          `Integer has unexpected whitespace near: ${e.slice(
                            r - 1
                          )}`,
                          "Expression_Editor_Error_Separated_Integer"
                        );
                      (t.value += n), o();
                      continue;
                    }
                    if ("," === n && t.parentFunction) {
                      a(t.parentFunction);
                      continue;
                    }
                    if (i()) {
                      const e = s();
                      if (e) return e;
                      continue;
                    }
                    if (/^\s$/.test(n)) {
                      (t.closed = !0), o();
                      continue;
                    }
                    throw f(
                      `Unexpected character "${n}" after integer near: ${e.slice(
                        r
                      )}`,
                      "Expression_Editor_Error_Separated_Integer"
                    );
                  }
                  if ("float" === t.type) {
                    if (n >= "0" && n <= "9") {
                      if (t.closed)
                        throw f(
                          `Floating number has unexpected whitespace near: ${e.slice(
                            r - 1
                          )}`,
                          "Expression_Editor_Error_Separated_Decimal"
                        );
                      (t.value += n), o();
                      continue;
                    }
                    if ("," === n && t.parentFunction) {
                      a(t.parentFunction);
                      continue;
                    }
                    if (i()) {
                      const e = s();
                      if (e) return e;
                      continue;
                    }
                    if (/^\s$/.test(n)) {
                      (t.closed = !0), o();
                      continue;
                    }
                    throw f(
                      `Floating number has an unexpected character "${n}" near: ${e.slice(
                        r
                      )}`,
                      "Expression_Editor_Error_Separated_Decimal"
                    );
                  }
                  if ("string" !== t.type) {
                    if ("variable" === t.type) {
                      if (
                        (n >= "0" && n <= "9") ||
                        "_" === n ||
                        "-" === n ||
                        (n >= "a" && n <= "z") ||
                        (n >= "A" && n <= "Z")
                      ) {
                        if (t.closed)
                          throw f(
                            `Unexpected whitespace near: ${e.slice(r - 1)}`,
                            "Expression_Editor_Error_Separated_Field_Id"
                          );
                        (t.name += n), o();
                        continue;
                      }
                      if ("(" === n) {
                        t.parentFunction && t.parentFunction.arguments.pop(),
                          (t = {
                            type: "function",
                            parentFunction: t.parentFunction,
                            closed: !1,
                            name: t.name,
                            startedAt: t.startedAt,
                            arguments: [],
                          }),
                          t.parentFunction &&
                            t.parentFunction.arguments.push(t),
                          o();
                        continue;
                      }
                      if ("," === n && t.parentFunction) {
                        a(t.parentFunction);
                        continue;
                      }
                      if (i()) {
                        const e = s();
                        if (e) return e;
                        continue;
                      }
                      if (/^\s$/.test(n)) {
                        (t.closed = !0), o();
                        continue;
                      }
                      throw f(
                        `Unexpected character "${n}" in an identifier near: ${e.slice(
                          r - 1
                        )}`,
                        "Expression_Editor_Error_Separated_Field_Id"
                      );
                    }
                  } else {
                    if (t.closed) {
                      if ("," === n && t.parentFunction) {
                        a(t.parentFunction);
                        continue;
                      }
                      if (i()) {
                        const e = s();
                        if (e) return e;
                        continue;
                      }
                      if (/^\s$/.test(n)) {
                        o();
                        continue;
                      }
                      throw f(
                        "Unexpected characters after a closed string at index " +
                          r +
                          ": " +
                          e.slice(r),
                        "Expression_Editor_Error_Unexpected_Symbol_After_Quotes"
                      );
                    }
                    if (void 0 === n)
                      throw t.doubleQuoted
                        ? f(
                            `Double-quoted string was not closed. Started with: ${e.slice(
                              t.startedAt
                            )}`,
                            "Expression_Editor_Error_Missing_Double_Quotes"
                          )
                        : f(
                            `Single-quoted string was not closed. Started with: ${e.slice(
                              t.startedAt
                            )}`,
                            "Expression_Editor_Error_Missing_Single_Quote"
                          );
                    if ("\\" === n) {
                      if (
                        "\\" !== e[r + 1] &&
                        '"' !== e[r + 1] &&
                        "'" !== e[r + 1]
                      )
                        throw f(
                          `Backslash cannot escape character ${
                            e[r + 1]
                          } near: ${e.slice(r)}`,
                          "Expression_Editor_Error_Separated_Field_Id"
                        );
                      (t.value += e[r + 1]), o();
                    } else
                      (t.doubleQuoted && '"' === n) ||
                      (!t.doubleQuoted && "'" === n)
                        ? (t.closed = !0)
                        : (t.value += n);
                    o();
                  }
                } else {
                  if ("," === n) {
                    if (t.closed)
                      throw f(
                        "Unexpected comma after a closed top-level function near: " +
                          e.slice(r),
                        "Expression_Editor_Error_Unexpected_Symbol_After_Parentheses"
                      );
                    if (0 === t.arguments.length)
                      throw f(
                        "Function was not closed or first argument missing. Started at index " +
                          t.startedAt +
                          " with: " +
                          e.slice(t.startedAt),
                        "Expression_Editor_Error_Extra_Comma_In_Function"
                      );
                    a(t);
                    continue;
                  }
                  if (i()) {
                    const e = s();
                    if (e) return e;
                    continue;
                  }
                  if (/^\s$/.test(n)) {
                    o();
                    continue;
                  }
                  if (t.closed)
                    throw f(
                      `Unexpected character "${n}" near: ${e.slice(r)}`,
                      "Expression_Editor_Error_Unexpected_Symbol_After_Parentheses"
                    );
                  t = { type: "initial", parentFunction: t };
                }
              }
            },
            m = (e) =>
              "function" === e.type &&
              (!!i(e) || e.arguments.some((e) => m(e))),
            g = (e) => ({ type: "object", value: e }),
            y = (e) => ({ type: "date", value: e }),
            v = (e) => ({ type: "array", value: e }),
            _ = (e) => ({ type: "error", value: e }),
            E = () => ({ type: "null", value: null }),
            I = (e) => ({ type: "plainText", value: e }),
            T = (e) => ({ type: "htmlString", value: e }),
            S = (e) => ({ type: "number", value: e }),
            R = (e) => ({ type: "boolean", value: e }),
            w = () => ({ type: "undefined", value: void 0 }),
            P = ({
              expression: e,
              functions: t,
              variables: r,
              throwIfVariableUnknown: n = !1,
            }) =>
              (({
                expression: e,
                functions: t,
                variables: r,
                throwIfVariableUnknown: n,
              }) => {
                const o = p({
                  expression: e,
                  functions: t,
                  variables: r,
                  throwIfVariableUnknown: n,
                });
                return null === o
                  ? E()
                  : void 0 === o
                  ? w()
                  : "boolean" == typeof o
                  ? R(o)
                  : "number" == typeof o || "bigint" == typeof o
                  ? S(o)
                  : "string" == typeof o
                  ? m(e)
                    ? T(o)
                    : I(o)
                  : o instanceof Date
                  ? y(o)
                  : o instanceof Error
                  ? _(o)
                  : Array.isArray(o)
                  ? v(o)
                  : "object" == typeof o
                  ? g(o)
                  : I("Error: unsupported value type " + typeof o);
              })({
                expression: h(e),
                functions: t,
                variables: r,
                throwIfVariableUnknown: n,
              }),
            C = ({ expression: e, functions: t, variables: r }) => {
              try {
                return void (t && r
                  ? P({
                      expression: e,
                      functions: t,
                      variables: r,
                      throwIfVariableUnknown: !0,
                    })
                  : h(e));
              } catch (e) {
                return e instanceof n
                  ? e
                  : new n(
                      e instanceof Error ? e.message : "Unexpected error: " + e
                    );
              }
            },
            O = (e, t) => {
              if (u(t)) return !1;
              const r = (e) => {
                switch (e.type) {
                  case "variable":
                    return e.name === t;
                  case "function":
                    return e.arguments.some(r);
                  default:
                    return !1;
                }
              };
              try {
                return r(h(e));
              } catch {
                return !1;
              }
            };
          let b;
          const N = async () => {
              if (b) return;
              const { utils: e, ...t } = await r.e(622).then(r.bind(r, 1330));
              b = { ...t, ...e.symbols };
            },
            D = () => b;
        },
        958: (e) => {
          "use strict";
          const t = Symbol.for("union-type-any-symbol"),
            r = (e) => (r) => {
              const n = Object.keys(r);
              for (const t of n) if (t === e.name) return r[t](e.payload);
              if (r[t]) return r[t]();
              throw new Error(
                `Variant "${e.name}" not covered in pattern with keys [${n}].\nThis could mean you did not include all variants in your Union's matchWith function.`
              );
            },
            n = (e, t, n = {}) =>
              Object.keys(t).reduce(
                (o, a) => (
                  (o[a] = ((e, t, n, o) => {
                    const a = Symbol(`[${e}:${t}]`),
                      i = (...e) => {
                        const i = n(...e),
                          s = {
                            matchWith: r({ name: t, payload: i }),
                            toString: () => t,
                            [a]: !0,
                          };
                        return (
                          Object.keys(o).forEach((e) => {
                            s[e] = o[e](s);
                          }),
                          s
                        );
                      };
                    return (i.hasInstance = (e) => e && !0 === e[a]), i;
                  })(e, a, t[a], n)),
                  o
                ),
                {}
              );
          (n.any = t), (e.exports = n);
        },
        998: (e) => {
          function t(r) {
            return (
              (e.exports = t =
                "function" == typeof Symbol &&
                "symbol" == typeof Symbol.iterator
                  ? function (e) {
                      return typeof e;
                    }
                  : function (e) {
                      return e &&
                        "function" == typeof Symbol &&
                        e.constructor === Symbol &&
                        e !== Symbol.prototype
                        ? "symbol"
                        : typeof e;
                    }),
              (e.exports.__esModule = !0),
              (e.exports.default = e.exports),
              t(r)
            );
          }
          (e.exports = t),
            (e.exports.__esModule = !0),
            (e.exports.default = e.exports);
        },
        1205: (e, t) => {
          "use strict";
          Object.defineProperty(t, "__esModule", { value: !0 }),
            (t.CMS_PLUGIN_ID =
              t.PAGE_LINK_PLUGIN_ID =
              t.SHARED_PLUGIN_ID =
              t.MULTILINGUAL_PLUGIN_ID =
              t.UrlizedFormat =
              t.URLIZED_PLUGIN_ID =
              t.SINGLES_PLUGIN_ID =
              t.GRID_APPLESS_PLUGIN_ID =
              t.PublishingStatus =
              t.DRAFT_DATE_FIELD_KEY =
              t.PUBLISH_DATE_FIELD_KEY =
              t.PUBLISH_STATUS_FIELD_KEY =
              t.PUBLISHING_PLUGIN_ID =
                void 0),
            (t.PUBLISHING_PLUGIN_ID = "publishing"),
            (t.PUBLISH_STATUS_FIELD_KEY = "_publishStatus"),
            (t.PUBLISH_DATE_FIELD_KEY = "_publishDate"),
            (t.DRAFT_DATE_FIELD_KEY = "_draftDate"),
            (function (e) {
              (e.DRAFT = "DRAFT"), (e.PUBLISHED = "PUBLISHED");
            })(t.PublishingStatus || (t.PublishingStatus = {})),
            (t.GRID_APPLESS_PLUGIN_ID = "gridAppless"),
            (t.SINGLES_PLUGIN_ID = "singleItem"),
            (t.URLIZED_PLUGIN_ID = "urlized"),
            (function (e) {
              (e.PLAIN = "plain"), (e.ORIGINAL = "original");
            })(t.UrlizedFormat || (t.UrlizedFormat = {})),
            (t.MULTILINGUAL_PLUGIN_ID = "multilingual"),
            (t.SHARED_PLUGIN_ID = "shared"),
            (t.PAGE_LINK_PLUGIN_ID = "persistentPageLink"),
            (t.CMS_PLUGIN_ID = "cms");
        },
        1298: (e, t, r) => {
          "use strict";
          Object.defineProperty(t, "__esModule", { value: !0 }),
            (t.getBackendPackageNameFromImportName =
              t.generateBackendPackageWebMethodUrl =
              t.generatePackageWebMethodUrl =
              t.exceptionToWebMethodPayload =
              t.resultToWebMethodPayload =
                void 0);
          var n = r(9587);
          t.resultToWebMethodPayload = function (e, t) {
            var r = t
              ? JSON.parse(JSON.stringify(e, t))
              : (0, n.convertToCustomFormat)(e);
            return void 0 === r ? {} : { result: r };
          };
          t.exceptionToWebMethodPayload = function (e, t, r) {
            return (
              void 0 === t &&
                (t = function (e) {
                  return e;
                }),
              void 0 === r &&
                (r = function (e) {
                  return "";
                }),
              {
                result:
                  e instanceof Error
                    ? {
                        message: t(e.message),
                        name: e.name,
                        stack: r(e.stack),
                        code: e.code,
                        _elementoryError: !0,
                      }
                    : e,
                exception: !0,
              }
            );
          };
          var o = function (e, t) {
            return "/_webMethods/packages/"
              .concat(encodeURIComponent(e), "/")
              .concat(t, ".ajax");
          };
          t.generatePackageWebMethodUrl = o;
          t.generateBackendPackageWebMethodUrl = function (e, t) {
            return o("".concat(e, "-backend"), t);
          };
          t.getBackendPackageNameFromImportName = function (e) {
            return "".concat(e, "-backend");
          };
        },
        1406: (e, t, r) => {
          e.exports = { ITEM_TYPES: r(6724).w$ };
        },
        1460: (e) => {
          var t =
            ("undefined" != typeof crypto &&
              crypto.getRandomValues &&
              crypto.getRandomValues.bind(crypto)) ||
            ("undefined" != typeof msCrypto &&
              "function" == typeof window.msCrypto.getRandomValues &&
              msCrypto.getRandomValues.bind(msCrypto));
          if (t) {
            var r = new Uint8Array(16);
            e.exports = function () {
              return t(r), r;
            };
          } else {
            var n = new Array(16);
            e.exports = function () {
              for (var e, t = 0; t < 16; t++)
                3 & t || (e = 4294967296 * Math.random()),
                  (n[t] = (e >>> ((3 & t) << 3)) & 255);
              return n;
            };
          }
        },
        1568: function (e, t, r) {
          "use strict";
          var n =
              (this && this.__createBinding) ||
              (Object.create
                ? function (e, t, r, n) {
                    void 0 === n && (n = r);
                    var o = Object.getOwnPropertyDescriptor(t, r);
                    (o &&
                      !("get" in o
                        ? !t.__esModule
                        : o.writable || o.configurable)) ||
                      (o = {
                        enumerable: !0,
                        get: function () {
                          return t[r];
                        },
                      }),
                      Object.defineProperty(e, n, o);
                  }
                : function (e, t, r, n) {
                    void 0 === n && (n = r), (e[n] = t[r]);
                  }),
            o =
              (this && this.__exportStar) ||
              function (e, t) {
                for (var r in e)
                  "default" === r ||
                    Object.prototype.hasOwnProperty.call(t, r) ||
                    n(t, e, r);
              };
          Object.defineProperty(t, "__esModule", { value: !0 }),
            o(r(6036), t),
            o(r(8116), t),
            o(r(4268), t),
            o(r(2593), t),
            o(r(7617), t),
            o(r(8792), t),
            o(r(8893), t),
            o(r(2318), t),
            o(r(4196), t);
        },
        1822: (e, t, r) => {
          "use strict";
          (t.__esModule = !0), (t.Schema = void 0);
          var n = r(2321),
            o = r(6196),
            a = r(2569);
          const i = (t.Schema = {
              make: ({ id: e = "", fields: t = {} } = {}) => ({
                id: e,
                fields: t,
              }),
              makeField: ({
                type: e = "text",
                fields: t,
                referencedCollection: r,
              } = {}) => ({ type: e, fields: t, referencedCollection: r }),
              getFieldType: (e, t) => s(e, t).type,
              resolveFieldType: (e, t, r) => {
                const o = i.getFieldType(e, t.fieldKey),
                  {
                    schema: a,
                    propConnection: s,
                    fieldType: d,
                  } = o === n.FieldType.reference
                    ? l(e, t, r)
                    : { schema: e, propConnection: t, fieldType: o };
                return d === n.FieldType.object ? c(a, s) : d;
              },
              getReferencedCollectionIds: (e) => {
                const t = Object.entries(e.fields).reduce(
                  (e, [t, { referencedCollection: r }]) => (r ? e.add(r) : e),
                  new Set()
                );
                return Array.from(t);
              },
              getReferencedCollectionId: (e, t) => s(e, t).referencedCollection,
              isFieldOfType: (e, t, r) =>
                i.getFieldType(e, t) === n.FieldType[r],
            }),
            s = (e, t) => e.fields[t] ?? {},
            l = (e, { fieldKey: t, path: [r, ...n] }, s) => {
              const l = i.getReferencedCollectionId(e, t),
                c = s.find(({ id: e }) => e === l);
              if (void 0 === c)
                throw o.CoreError.of("Referenced schema not found");
              return {
                schema: c,
                propConnection: a.Connection.makePropertyConnectionToField({
                  fieldKey: r,
                  path: n,
                }),
                fieldType: i.getFieldType(c, r),
              };
            },
            c = (e, { fieldKey: t, path: r }) => {
              const n = s(e, t),
                { type: o } = d(n, r);
              return o;
            },
            d = (e, t) =>
              t.reduce((e, t) => {
                var r;
                const n = null == (r = e.fields) ? void 0 : r[t];
                if (void 0 === n)
                  throw o.CoreError.of("Path does not correspond field schema");
                return n;
              }, e);
        },
        2110: (e) => {
          (e.exports = function (e) {
            return e && e.__esModule ? e : { default: e };
          }),
            (e.exports.__esModule = !0),
            (e.exports.default = e.exports);
        },
        2129: (e, t, r) => {
          "use strict";
          (t.__esModule = !0), (t.datasetEvents = t.DatasetEvents = void 0);
          var n = r(6196);
          function o(e, t, r) {
            (function (e, t) {
              if (t.has(e))
                throw new TypeError(
                  "Cannot initialize the same private elements twice on an object"
                );
            })(e, t),
              t.set(e, r);
          }
          function a(e, t) {
            return e.get(
              (function (e, t, r) {
                if ("function" == typeof e ? e === t : e.has(t))
                  return arguments.length < 3 ? t : r;
                throw new TypeError(
                  "Private element is not present on this object"
                );
              })(e, t)
            );
          }
          var i = new WeakMap();
          class s {
            constructor() {
              o(this, i, new Map());
            }
            static of() {
              return new s();
            }
            on(e, t, r) {
              a(i, this).has(e.id) || a(i, this).set(e.id, new Map());
              const n = a(i, this).get(e.id);
              n.has(t) || n.set(t, new Set());
              n.get(t).add(r);
            }
            off(e, t, r) {
              if (!a(i, this).has(e.id))
                throw n.CoreError.of(`Dataset "${e.id}" has no subscriptions`);
              {
                const o = a(i, this).get(e.id);
                if (!o.has(t))
                  throw n.CoreError.of(
                    "Can't unsubscribe from non existent event"
                  );
                {
                  const s = o.get(t);
                  if (!s.delete(r))
                    throw n.CoreError.of(
                      "Can't unsubscribe a listener that was not subscribed"
                    );
                  0 === s.size &&
                    (o.delete(t), 0 === o.size && a(i, this).delete(e.id));
                }
              }
            }
            emit(e, t, ...r) {
              if (a(i, this).has(e.id)) {
                const n = a(i, this).get(e.id);
                if (n.has(t)) for (const e of n.get(t)) e(...r);
              }
            }
          }
          t.DatasetEvents = s;
          t.datasetEvents = s.of();
        },
        2318: (e, t) => {
          "use strict";
          Object.defineProperty(t, "__esModule", { value: !0 }),
            (t.CMS_FIELD_PLUGIN_ID = void 0),
            (t.CMS_FIELD_PLUGIN_ID = "cms");
        },
        2321: function (e, t, r) {
          "use strict";
          var n =
              (this && this.__createBinding) ||
              (Object.create
                ? function (e, t, r, n) {
                    void 0 === n && (n = r);
                    var o = Object.getOwnPropertyDescriptor(t, r);
                    (o &&
                      !("get" in o
                        ? !t.__esModule
                        : o.writable || o.configurable)) ||
                      (o = {
                        enumerable: !0,
                        get: function () {
                          return t[r];
                        },
                      }),
                      Object.defineProperty(e, n, o);
                  }
                : function (e, t, r, n) {
                    void 0 === n && (n = r), (e[n] = t[r]);
                  }),
            o =
              (this && this.__exportStar) ||
              function (e, t) {
                for (var r in e)
                  "default" === r ||
                    Object.prototype.hasOwnProperty.call(t, r) ||
                    n(t, e, r);
              };
          Object.defineProperty(t, "__esModule", { value: !0 }),
            o(r(3709), t),
            o(r(2931), t),
            o(r(8313), t),
            o(r(9998), t),
            o(r(9666), t),
            o(r(1205), t),
            o(r(6742), t),
            o(r(4145), t),
            o(r(6219), t);
        },
        2456: (e, t, r) => {
          "use strict";
          (t.__esModule = !0), (t.makeDatasetMetadataPropEntry = void 0);
          var n = r(2557);
          t.makeDatasetMetadataPropEntry = ({
            dataset: e,
            propName: t,
            propConnection: { datasetMetadataKey: r },
          }) =>
            "totalCount" === r && "cursor" !== e.pagination.type
              ? [t, String(n.Dataset.getTotalCount(e))]
              : void 0;
        },
        2523: (e) => {
          e.exports = (e, t) =>
            t.reduce(
              (e, t) =>
                e.chain((e) =>
                  t.map((t) => (Array.isArray(t) ? e.concat([t]) : e.concat(t)))
                ),
              e.of([])
            );
        },
        2557: (e, t) => {
          "use strict";
          (t.__esModule = !0), (t.Dataset = void 0);
          const r = (t.Dataset = {
            make: ({
              id: e = "",
              collectionId: t = "",
              mode: n = "read-write",
              pagination: o = r.makePagination(),
              currentRecordIndex: a = 0,
              filter: i = null,
              sort: s = null,
            } = {}) => ({
              id: e,
              collectionId: t,
              mode: n,
              pagination: o,
              currentRecordIndex: a,
              filter: i,
              sort: s,
            }),
            makePagination: ({
              type: e = "offset",
              offset: t = 0,
              pageSize: r = 1,
              total: n = 0,
            } = {}) => ({ type: e, offset: t, pageSize: r, total: n }),
            getReadOptions: ({ collectionId: e, filter: t, sort: r }) => ({
              collectionId: e,
              filter: t,
              sort: r,
            }),
            getTotalCount: (e) => e.pagination.total,
            getCurrentRecordIndex: (e) => e.currentRecordIndex,
            isReadonly: (e) => "read" === e.mode,
            hasNextRecord: ({
              pagination: { total: e },
              currentRecordIndex: t,
            }) => t + 1 < e,
            hasPrevRecord: ({ currentRecordIndex: e }) => e > 0,
            hasNextPage: ({
              currentRecordIndex: e,
              pagination: { total: t, pageSize: r },
            }) => {
              const n = Math.ceil(t / r);
              return Math.floor(e / r) + 1 < n;
            },
            hasPrevPage: ({
              currentRecordIndex: e,
              pagination: { pageSize: t },
            }) => Math.floor(e / t) - 1 >= 0,
            updateListing: (e, { records: t }) => ({ ...e, records: t }),
            updateCurrentRecord: (e, t) => ({ ...e, records: [t] }),
          });
        },
        2569: (e, t) => {
          "use strict";
          (t.__esModule = !0), (t.Connection = void 0);
          const r = "unknown";
          t.Connection = {
            make: ({
              properties: e = {},
              data: t = {},
              behaviors: r = {},
            } = {}) => ({ properties: e, data: t, behaviors: r }),
            makePropertyConnectionToField: ({
              fieldKey: e,
              path: t,
              format: n,
              outputType: o = r,
            }) => ({
              type: "field",
              fieldKey: e,
              path: t,
              format: n,
              outputType: o,
            }),
            makePropertyConnectionToExpression: ({
              expression: e,
              outputType: t = r,
            }) => ({ type: "expression", expression: e, outputType: t }),
            makePropertyConnectionToDatasetMetadata: ({
              datasetMetadataKey: e,
              outputType: t = r,
            }) => ({
              type: "datasetMetadata",
              datasetMetadataKey: e,
              outputType: t,
            }),
          };
        },
        2593: (e, t) => {
          "use strict";
          Object.defineProperty(t, "__esModule", { value: !0 }),
            (t.Storage =
              t.AccessLevel =
              t.PermissionRole =
              t.CollectionOperation =
              t.DataOperation =
                void 0),
            (function (e) {
              (e.aggregate = "aggregate"),
                (e.bulkInsert = "bulkInsert"),
                (e.bulkRemove = "bulkRemove"),
                (e.bulkSave = "bulkSave"),
                (e.bulkUpdate = "bulkUpdate"),
                (e.count = "count"),
                (e.distinct = "distinct"),
                (e.find = "find"),
                (e.get = "get"),
                (e.insert = "insert"),
                (e.insertReference = "insertReference"),
                (e.isReferenced = "isReferenced"),
                (e.queryReferenced = "queryReferenced"),
                (e.remove = "remove"),
                (e.removeReference = "removeReference"),
                (e.replaceReferences = "replaceReferences"),
                (e.save = "save"),
                (e.truncate = "truncate"),
                (e.update = "update"),
                (e.patch = "patch"),
                (e.bulkPatch = "bulkPatch");
            })(t.DataOperation || (t.DataOperation = {})),
            (function (e) {
              (e.UPDATE = "update"), (e.REMOVE = "remove");
            })(t.CollectionOperation || (t.CollectionOperation = {})),
            (function (e) {
              (e.anyone = "anyone"),
                (e.siteMember = "siteMember"),
                (e.siteMemberAuthor = "siteMemberAuthor"),
                (e.admin = "admin");
            })(t.PermissionRole || (t.PermissionRole = {})),
            (function (e) {
              (e.ANYONE = "ANYONE"),
                (e.SITE_MEMBER = "SITE_MEMBER"),
                (e.SITE_MEMBER_AUTHOR = "SITE_MEMBER_AUTHOR"),
                (e.CMS_EDITOR = "CMS_EDITOR"),
                (e.PRIVILEGED = "PRIVILEGED");
            })(t.AccessLevel || (t.AccessLevel = {})),
            (function (e) {
              (e.driver = "driver"),
                (e.docstore = "docstore"),
                (e.app = "app"),
                (e.external = "external"),
                (e.dynamicApplication = "dynamicApplication"),
                (e.staticAppSchema = "staticAppSchema");
            })(t.Storage || (t.Storage = {}));
        },
        2852: () => {
          if (
            ("function" != typeof self.queueMicrotask &&
              (self.queueMicrotask = function (e) {
                Promise.resolve()
                  .then(e)
                  .catch((e) =>
                    setTimeout(() => {
                      throw e;
                    })
                  );
              }),
            "function" != typeof Array.prototype.at)
          ) {
            const e = Reflect.getPrototypeOf(Int8Array);
            for (const t of [Array, String, e])
              Object.defineProperty(t.prototype, "at", {
                value: function (e) {
                  if (
                    ((e = Math.trunc(e) || 0) < 0 && (e += this.length),
                    !(e < 0 || e >= this.length))
                  )
                    return this[e];
                },
                writable: !0,
                enumerable: !1,
                configurable: !0,
              });
          }
        },
        2931: (e, t) => {
          "use strict";
          Object.defineProperty(t, "__esModule", { value: !0 }),
            (t.Operator = void 0),
            (function (e) {
              (e.and = "$and"),
                (e.or = "$or"),
                (e.not = "$not"),
                (e.eq = "$eq"),
                (e.ne = "$ne"),
                (e.lt = "$lt"),
                (e.lte = "$lte"),
                (e.gt = "$gt"),
                (e.gte = "$gte"),
                (e.hasSome = "$hasSome"),
                (e.hasAll = "$hasAll"),
                (e.contains = "$contains"),
                (e.startsWith = "$startsWith"),
                (e.endsWith = "$endsWith"),
                (e.urlized = "$urlized");
            })(t.Operator || (t.Operator = {}));
        },
        3185: (t) => {
          "use strict";
          t.exports = e;
        },
        3459: (e, t, r) => {
          var n,
            o,
            a = r(1460),
            i = r(7253),
            s = 0,
            l = 0;
          e.exports = function (e, t, r) {
            var c = (t && r) || 0,
              d = t || [],
              u = (e = e || {}).node || n,
              p = void 0 !== e.clockseq ? e.clockseq : o;
            if (null == u || null == p) {
              var f = a();
              null == u && (u = n = [1 | f[0], f[1], f[2], f[3], f[4], f[5]]),
                null == p && (p = o = 16383 & ((f[6] << 8) | f[7]));
            }
            var h = void 0 !== e.msecs ? e.msecs : new Date().getTime(),
              m = void 0 !== e.nsecs ? e.nsecs : l + 1,
              g = h - s + (m - l) / 1e4;
            if (
              (g < 0 && void 0 === e.clockseq && (p = (p + 1) & 16383),
              (g < 0 || h > s) && void 0 === e.nsecs && (m = 0),
              m >= 1e4)
            )
              throw new Error(
                "uuid.v1(): Can't create more than 10M uuids/sec"
              );
            (s = h), (l = m), (o = p);
            var y = (1e4 * (268435455 & (h += 122192928e5)) + m) % 4294967296;
            (d[c++] = (y >>> 24) & 255),
              (d[c++] = (y >>> 16) & 255),
              (d[c++] = (y >>> 8) & 255),
              (d[c++] = 255 & y);
            var v = ((h / 4294967296) * 1e4) & 268435455;
            (d[c++] = (v >>> 8) & 255),
              (d[c++] = 255 & v),
              (d[c++] = ((v >>> 24) & 15) | 16),
              (d[c++] = (v >>> 16) & 255),
              (d[c++] = (p >>> 8) | 128),
              (d[c++] = 255 & p);
            for (var _ = 0; _ < 6; ++_) d[c + _] = u[_];
            return t || i(d);
          };
        },
        3542: (e, t, r) => {
          "use strict";
          (t.__esModule = !0), (t.makeBehaviorRelatedProps = void 0);
          var n = r(2557);
          t.makeBehaviorRelatedProps = (e, t) => {
            const r = [];
            for (const [a, i] of Object.entries(e.connection.behaviors)) {
              var n;
              const e = null == (n = o[a]) ? void 0 : n.call(o, i, t);
              null != e && e.length && r.push(e);
            }
            return r;
          };
          const o = {
              input: ({ disabled: e }, t) => [e, n.Dataset.isReadonly(t)],
              click: ({ action: e, disabled: t }, r) => [t, !(0, a[e])(r)],
            },
            a = {
              next: n.Dataset.hasNextRecord,
              previous: n.Dataset.hasPrevRecord,
              nextPage: n.Dataset.hasNextPage,
              previousPage: n.Dataset.hasPrevPage,
              save: (e) =>
                n.Dataset.getTotalCount(e) > 0 && !n.Dataset.isReadonly(e),
            };
        },
        3709: (e, t) => {
          "use strict";
          Object.defineProperty(t, "__esModule", { value: !0 }),
            (t.Direction = void 0),
            (function (e) {
              (e.asc = "asc"), (e.desc = "desc");
            })(t.Direction || (t.Direction = {}));
        },
        4058: (e, t, r) => {
          "use strict";
          var n = r(168);
          e.exports = { createMiddleware: n };
        },
        4145: (e, t) => {
          "use strict";
          Object.defineProperty(t, "__esModule", { value: !0 }),
            (t.CMS_FIELD_PLUGIN_ID = void 0),
            (t.CMS_FIELD_PLUGIN_ID = "cms");
        },
        4196: (e, t) => {
          "use strict";
          Object.defineProperty(t, "__esModule", { value: !0 });
        },
        4268: (e, t) => {
          "use strict";
          Object.defineProperty(t, "__esModule", { value: !0 }),
            (t.PageLinkType = t.AllowedFilterOperator = t.FieldType = void 0),
            (function (e) {
              (e.number = "number"),
                (e.text = "text"),
                (e.image = "image"),
                (e.boolean = "boolean"),
                (e.document = "document"),
                (e.url = "url"),
                (e.email = "email"),
                (e.richText = "richtext"),
                (e.date = "date"),
                (e.dateTime = "datetime"),
                (e.video = "video"),
                (e.reference = "reference"),
                (e.multiReference = "multi-reference"),
                (e.pageLink = "pagelink"),
                (e.object = "object"),
                (e.mediaGallery = "media-gallery"),
                (e.address = "address"),
                (e.stringArray = "array<string>"),
                (e.color = "color"),
                (e.audio = "audio"),
                (e.time = "time"),
                (e.array = "array"),
                (e.richContent = "rich-content"),
                (e.language = "language"),
                (e.documentArray = "array<document>"),
                (e.any = "any"),
                (e.slug = "slug"),
                (e.legacyBook = "bookType"),
                (e.legacyExternalUrl = "externalUrl"),
                (e.legacyBrokenRef = "broken-reference"),
                (e.legacyExternalVideo = "externalVideo"),
                (e.legacyImage = "Image");
            })(t.FieldType || (t.FieldType = {})),
            (function (e) {
              (e.eq = "eq"),
                (e.ne = "ne"),
                (e.lt = "lt"),
                (e.lte = "lte"),
                (e.gt = "gt"),
                (e.gte = "gte"),
                (e.hasSome = "hasSome"),
                (e.hasAll = "hasAll"),
                (e.contains = "contains"),
                (e.startsWith = "startsWith"),
                (e.endsWith = "endsWith"),
                (e.urlized = "urlized"),
                (e.exists = "exists");
            })(t.AllowedFilterOperator || (t.AllowedFilterOperator = {})),
            (function (e) {
              (e.COLLECTION_DEFINED = "COLLECTION_DEFINED"),
                (e.ROUTER_DEFINED = "ROUTER_DEFINED");
            })(t.PageLinkType || (t.PageLinkType = {}));
        },
        4573: (e, t) => {
          "use strict";
          (t.EM = t.Jr = void 0),
            (t.Jr = "dataBinding"),
            (t.EM = "1380b703-ce81-ff05-f115-39571d94dfcd");
          var r = {};
        },
        5158: (e, t, r) => {
          "use strict";
          (t.__esModule = !0), (t.RenderDataToComponents = void 0);
          var n = r(6196),
            o = r(2557),
            a = r(1822),
            i = r(7845),
            s = r(2456),
            l = r(3542);
          t.RenderDataToComponents =
            ({
              formatter: e,
              dataStore: t,
              errorReporter: r,
              dataExpression: i,
            }) =>
            ({ dataset: s, components: l, updatedComponentIds: d = [] }) => {
              const p = c({
                  formatter: e,
                  dataExpression: i,
                  errorReporter: r,
                }),
                f = t.readSchema(s.collectionId),
                h = a.Schema.getReferencedCollectionIds(f),
                m = t.readSchemas(h),
                g = o.Dataset.getReadOptions(s),
                y = t.readRecords(g),
                v = u(s, y),
                _ = 0 !== d.length ? l.filter((e) => d.includes(e.id)) : l;
              for (const e of _) {
                const t = p({
                  component: e,
                  dataset: s,
                  schema: f,
                  schemas: m,
                  currentRecord: v,
                });
                if (t.length)
                  try {
                    e.setProps(Object.fromEntries(t));
                  } catch (e) {
                    r.report(
                      n.CoreError.of("Failed setting data to component", {
                        cause: e,
                      })
                    );
                  }
              }
            };
          const c = (e) => (t) => {
              const { component: r, dataset: n } = t,
                { connection: o } = r,
                a = [...(0, l.makeBehaviorRelatedProps)(r, n), ...d(o)];
              for (const [r, l] of Object.entries(o.properties)) {
                const o =
                  "datasetMetadata" === l.type
                    ? (0, s.makeDatasetMetadataPropEntry)({
                        dataset: n,
                        propName: r,
                        propConnection: l,
                      })
                    : (0, i.makePropEntry)(
                        { ...t, propName: r, propConnection: l },
                        e
                      );
                o && a.push(o);
              }
              return a;
            },
            d = (e) => {
              const t = [];
              for (const [r, n] of Object.entries(e.data)) t.push([r, n]);
              return t;
            },
            u = (e, t) => {
              const r = o.Dataset.getCurrentRecordIndex(e);
              return t.at(r);
            };
        },
        5212: (e, t, r) => {
          "use strict";
          (t.__esModule = !0), (t.Record = void 0);
          var n = r(3185);
          t.Record = {
            make: (e = {}) => ({ ...e }),
            getValue: (e, t, r = []) => (0, n.get)(e, [t, ...r]),
          };
        },
        5369: (e) => {
          "use strict";
          e.exports = function (e, t) {
            var r = {
              from: e,
              to: t,
              hasChanged: function (r) {
                return r(e) !== r(t);
              },
              hasChangedToMatch: function (e, n) {
                return r.hasChanged(e) && n(e(t));
              },
              hasChangedToTrue: function (e) {
                return r.hasChangedToMatch(e, function (e) {
                  return !0 === e;
                });
              },
              hasChangedToFalse: function (e) {
                return r.hasChangedToMatch(e, function (e) {
                  return !1 === e;
                });
              },
              hasChangedToNull: function (e) {
                return r.hasChangedToMatch(e, function (e) {
                  return null === e;
                });
              },
              hasChangedToNotNull: function (e) {
                return r.hasChangedToMatch(e, function (e) {
                  return null !== e;
                });
              },
            };
            return r;
          };
        },
        5533: (e) => {
          "use strict";
          const t = (e) => ({
              map: (r) => t(r(e)),
              chain: (t) => t(e),
              fold: (t, r) => r(e),
              getOrElse: () => e,
              orElse: () => t(e),
              filter: (n) => (n(e) ? t(e) : r()),
            }),
            r = () => ({
              map: () => r(),
              chain: () => r(),
              fold: (e) => e(),
              getOrElse: (e) => e,
              orElse: (e) => e(),
              filter: () => r(),
            }),
            n = {
              Just: t,
              Nothing: r,
              fromNullable: (e) => (null != e ? t(e) : r()),
              of: (e) => t(e),
            };
          e.exports = n;
        },
        5556: (e) => {
          "use strict";
          var t = function (e) {
            return (
              null != e &&
              "function" == typeof e.run &&
              "boolean" == typeof e.isQueued &&
              (!e.resultActionCreator ||
                "function" == typeof e.resultActionCreator)
            );
          };
          e.exports = {
            isEffect: t,
            isImmediateEffect: function (e) {
              return t(e) && !e.isQueued;
            },
            isQueuedEffect: function (e) {
              return t(e) && e.isQueued;
            },
          };
        },
        5583: (e) => {
          e.exports.$ = {
            COMPONENT: "COMPONENT_SCOPE",
            GLOBAL: "GLOBAL_SCOPE",
          };
        },
        6036: (e, t) => {
          "use strict";
          Object.defineProperty(t, "__esModule", { value: !0 }),
            (t.Direction = void 0),
            (function (e) {
              (e.asc = "asc"), (e.desc = "desc");
            })(t.Direction || (t.Direction = {}));
        },
        6076: (e, t, r) => {
          var n = r(998).default,
            o = r(8921);
          (e.exports = function (e) {
            var t = o(e, "string");
            return "symbol" == n(t) ? t : t + "";
          }),
            (e.exports.__esModule = !0),
            (e.exports.default = e.exports);
        },
        6096: (e, t, r) => {
          var n = r(1460),
            o = r(7253);
          e.exports = function (e, t, r) {
            var a = (t && r) || 0;
            "string" == typeof e &&
              ((t = "binary" === e ? new Array(16) : null), (e = null));
            var i = (e = e || {}).random || (e.rng || n)();
            if (((i[6] = (15 & i[6]) | 64), (i[8] = (63 & i[8]) | 128), t))
              for (var s = 0; s < 16; ++s) t[a + s] = i[s];
            return t || o(i);
          };
        },
        6196: (e, t, r) => {
          "use strict";
          var n = r(2110);
          (t.__esModule = !0),
            (t.UserError =
              t.ServerValidationError =
              t.ServerError =
              t.DatasetError =
              t.DataBindingError =
              t.CoreError =
              t.AppError =
                void 0);
          var o = n(r(9929));
          class a extends Error {
            static of(e, t, r) {
              return new this(e, t, r);
            }
            static withMessage(e) {
              return class extends this {
                constructor(t, r) {
                  super(e, t, r);
                }
              };
            }
            static with({ message: e, options: t }) {
              return class extends this {
                constructor(r) {
                  super(e || (r instanceof String && r), {
                    ...t,
                    ...(r instanceof Object ? r : {}),
                  });
                }
              };
            }
            constructor(e, t, r = "DataBindingError") {
              super(e, t),
                (0, o.default)(this, "options", void 0),
                (0, o.default)(this, "scope", void 0),
                (0, o.default)(this, "code", void 0);
              const { cause: n, ...a } = t || {};
              (this.name = r),
                (this.options = a),
                this.cause || (this.cause = n);
            }
            toString() {
              return this.cause
                ? `${super.toString()}\nCaused by ${this.cause.toString()}`
                : super.toString();
            }
          }
          (t.DataBindingError = a),
            (0, o.default)(a, "scopes", {
              USER_SCOPE: "userCodeZone",
              APPLICATION_SCOPE: "applicationCodeZone",
              SERVER_SCOPE: "wixDataCodeZone",
              CORE_SCOPE: "coreCodeZone",
            });
          t.AppError = class extends a {
            constructor(e, t) {
              super(e, t, "AppError"),
                (this.scope = a.scopes.APPLICATION_SCOPE);
            }
          };
          t.CoreError = class extends a {
            constructor(e, t) {
              super(e, t, "CoreError"), (this.scope = a.scopes.CORE_SCOPE);
            }
          };
          class i extends a {
            constructor(e, t, r = "UserError") {
              super(e, t, r), (this.scope = a.scopes.USER_SCOPE);
            }
          }
          t.UserError = i;
          t.DatasetError = class extends i {
            constructor(e, t) {
              const { code: r, ...n } = t;
              super(e, n, "DatasetError"), (this.code = r);
            }
          };
          class s extends i {
            constructor(e, t) {
              super(e, t, "ServerValidationError");
            }
          }
          (t.ServerValidationError = s),
            (0, o.default)(s, "codes", [
              "WD_SITE_IN_TEMPLATE_MODE",
              "WD_PERMISSION_DENIED",
              "WD_COLLECTION_DELETED",
              "WD_VALIDATION_FAILED",
            ]);
          t.ServerError = class extends a {
            constructor(e, t) {
              const { code: r, ...n } = t;
              super(e, n, "ServerError"),
                (this.scope = a.scopes.SERVER_SCOPE),
                (this.code = r);
            }
          };
        },
        6219: (e, t) => {
          "use strict";
          Object.defineProperty(t, "__esModule", { value: !0 });
        },
        6289: (e, t) => {
          "use strict";
          Object.defineProperty(t, "__esModule", { value: !0 }),
            (t.mapValues = void 0),
            (t.mapValues = function (e, t) {
              var r = {};
              return (
                Object.keys(e).forEach(function (n) {
                  var o = t(e[n]);
                  void 0 !== o && (r[n] = o);
                }),
                r
              );
            });
        },
        6441: (e) => {
          "use strict";
          e.exports.isPromise = function (e) {
            return null != e && "function" == typeof e.then;
          };
        },
        6492: (e, t, r) => {
          var n = r(3459),
            o = r(6096),
            a = o;
          (a.v1 = n), (a.v4 = o), (e.exports = a);
        },
        6500: (e, t) => {
          "use strict";
          Object.defineProperty(t, "__esModule", { value: !0 }),
            (t.DefaultConverter = void 0);
          var r = (function () {
            function e() {}
            return (
              (e.prototype.canConvertToCustomFormat = function () {
                return !0;
              }),
              (e.prototype.convertToCustomFormat = function (e, t) {
                return t && void 0 === e ? null : e;
              }),
              (e.prototype.canConvertFromCustomFormat = function () {
                return !0;
              }),
              (e.prototype.convertFromCustomFormat = function (e) {
                return e;
              }),
              e
            );
          })();
          t.DefaultConverter = r;
        },
        6692: (e) => {
          "use strict";
          const t = (e) => ({
              map: (r) => t(r(e)),
              chain: (t) => t(e),
              fold: (t, r) => r(e),
              getOrElse: () => e,
              merge: () => e,
            }),
            r = (e) => ({
              map: () => r(e),
              chain: () => r(e),
              fold: (t) => t(e),
              getOrElse: (e) => e,
              merge: () => e,
            }),
            n = {
              Ok: t,
              Error: r,
              try: (e) => {
                try {
                  return t(e());
                } catch (e) {
                  return r(e);
                }
              },
              fromNullable: (e, n) => (null != e ? t(e) : r(n)),
              fromMaybe: (e, n) =>
                e.fold(
                  () => r(n),
                  (e) => t(e)
                ),
              of: (e) => t(e),
            };
          e.exports = n;
        },
        6724: (e, t) => {
          "use strict";
          (t.w$ = t.cb = void 0),
            (t.cb = "STATIC_PAGE_V2"),
            (t.w$ = {
              DEFAULT: "DEFAULT",
              STATIC_PAGE: "STATIC_PAGE",
              STATIC_PAGE_V2: t.cb,
              STORES_PRODUCT: "STORES_PRODUCT",
              FORUM_POST: "FORUM_POST",
              FORUM_CATEGORY: "FORUM_CATEGORY",
              PRO_GALLERY_ITEM: "PRO_GALLERY_ITEM",
              BLOG_POST: "BLOG_POST",
              BLOG_CATEGORY: "BLOG_CATEGORY",
              BLOG_TAGS: "BLOG_TAGS",
              BLOG_ARCHIVE: "BLOG_ARCHIVE",
              GROUPS_PAGE: "GROUPS_PAGE",
              GROUPS_POST: "GROUPS_POST",
              EVENTS_PAGE: "EVENTS_PAGE",
              CHALLENGES_PAGE: "CHALLENGES_PAGE",
              SEARCH_PAGE: "SEARCH_PAGE",
              BOOKINGS_SERVICE: "BOOKINGS_SERVICE",
              BOOKINGS_CALENDAR: "BOOKINGS_CALENDAR",
              BOOKINGS_FORM: "BOOKINGS_FORM",
              BREADCRUMBS_COMPONENT: "BREADCRUMBS_COMPONENT",
              BLOG_HASHTAGS: "BLOG_HASHTAGS",
              RESTAURANTS_ORDER_PAGE: "RESTAURANTS_ORDER_PAGE",
              MEMBERS_AREA_PROFILE: "MEMBERS_AREA_PROFILE",
              VIDEO_COMPONENT: "VIDEO_COMPONENT",
              PORTFOLIO_COLLECTIONS: "PORTFOLIO_COLLECTIONS",
              PORTFOLIO_PROJECTS: "PORTFOLIO_PROJECTS",
              GIFT_CARD: "GIFT_CARD",
              SCHEDULE_PAGE: "SCHEDULE_PAGE",
              WIX_DATA_PAGE_ITEM: "WIX_DATA_PAGE_ITEM",
              REVIEWS_COMPONENT: "REVIEWS_COMPONENT",
              STORES_CATEGORY: "STORES_CATEGORY",
              STORES_GALLERY_COMPONENT: "STORES_GALLERY_COMPONENT",
              PAGINATED_COMPONENT: "PAGINATED_COMPONENT",
              RESTAURANTS_MENU_PAGE: "RESTAURANTS_MENU_PAGE",
              RESTAURANTS_MENU_COMPONENT: "RESTAURANTS_MENU_COMPONENT",
              MEMBERS_AREA_PROFILE_TABS: "MEMBERS_AREA_PROFILE_TABS",
              SERVICES_COMPONENT: "SERVICES_COMPONENT",
              PAYMENT_PAGE: "PAYMENT_PAGE",
              THANK_YOU_PAGE: "THANK_YOU_PAGE",
              PROTECTED_PAGE: "PROTECTED_PAGE",
              MEMBERS_AREA_AUTHOR_PROFILE: "MEMBERS_AREA_AUTHOR_PROFILE",
              PRICING_PLANS: "PRICING_PLANS",
              EVENTS_LIST_COMPONENT: "EVENTS_LIST_COMPONENT",
              STORES_SUB_CATEGORY: "STORES_SUB_CATEGORY",
              IMAGES_COMPONENT: "IMAGES_COMPONENT",
              MEDIA_COMPONENT: "MEDIA_COMPONENT",
            });
        },
        6742: (e, t, r) => {
          "use strict";
          Object.defineProperty(t, "__esModule", { value: !0 }),
            (t.DefaultMaxPageSize = void 0);
          const n = r(9666);
          t.DefaultMaxPageSize = {
            [n.PagingMode.Offset]: 1e3,
            [n.PagingMode.Cursor]: 100,
          };
        },
        7253: (e) => {
          for (var t = [], r = 0; r < 256; ++r)
            t[r] = (r + 256).toString(16).substr(1);
          e.exports = function (e, r) {
            var n = r || 0,
              o = t;
            return [
              o[e[n++]],
              o[e[n++]],
              o[e[n++]],
              o[e[n++]],
              "-",
              o[e[n++]],
              o[e[n++]],
              "-",
              o[e[n++]],
              o[e[n++]],
              "-",
              o[e[n++]],
              o[e[n++]],
              "-",
              o[e[n++]],
              o[e[n++]],
              o[e[n++]],
              o[e[n++]],
              o[e[n++]],
              o[e[n++]],
            ].join("");
          };
        },
        7301: (e, t, r) => {
          "use strict";
          const n = r(958),
            o = r(6692),
            a = r(5533);
          e.exports = { union: n, Result: o, Maybe: a };
        },
        7617: (e, t) => {
          "use strict";
          Object.defineProperty(t, "__esModule", { value: !0 }),
            (t.PagingMode = void 0),
            (function (e) {
              (e.Offset = "OFFSET"), (e.Cursor = "CURSOR");
            })(t.PagingMode || (t.PagingMode = {}));
        },
        7845: (e, t, r) => {
          "use strict";
          (t.__esModule = !0), (t.makePropEntry = void 0);
          var n = r(6196),
            o = r(5212),
            a = r(1822),
            i = r(8536),
            s = r(161);
          t.makePropEntry = (
            {
              schema: e,
              schemas: t,
              currentRecord: r,
              propName: n,
              propConnection: o,
            },
            a
          ) => {
            if (r) {
              const { value: i, fieldType: c } = l(
                {
                  schema: e,
                  currentRecord: r,
                  schemas: t,
                  propName: n,
                  propConnection: o,
                },
                a
              );
              return [
                n,
                (0, s.makeValuePresentation)(
                  { propConnection: o, fieldType: c, value: i },
                  a
                ),
              ];
            }
          };
          const l = (
              { schema: e, currentRecord: t, schemas: r, propConnection: n },
              o
            ) =>
              "expression" === n.type
                ? c({ propConnection: n, schema: e, currentRecord: t }, o)
                : d(
                    {
                      propConnection: n,
                      schema: e,
                      schemas: r,
                      currentRecord: t,
                    },
                    o
                  ),
            c = (
              {
                propConnection: { expression: e },
                schema: t,
                currentRecord: r,
              },
              { dataExpression: o, errorReporter: a }
            ) => {
              try {
                const { value: n } = o.evaluate({
                  expression: e,
                  variables: p(r, t),
                });
                return { value: n, fieldType: void 0 };
              } catch (e) {
                return (
                  a.report(
                    n.CoreError.of("Failed to evaluate expression", {
                      cause: e,
                    })
                  ),
                  { value: "", fieldType: void 0 }
                );
              }
            },
            d = (
              { propConnection: e, currentRecord: t, schema: r, schemas: n },
              { errorReporter: i }
            ) => {
              const { fieldKey: s, path: l } = e;
              return {
                value: o.Record.getValue(t, s, l),
                fieldType: u(() => a.Schema.resolveFieldType(r, e, n), i),
              };
            },
            u = (e, t) => {
              try {
                return e();
              } catch (e) {
                t.report(e);
              }
            },
            p = (e, t) => {
              const r = {};
              for (const [n, o] of Object.entries(e))
                r[n] =
                  (!a.Schema.isFieldOfType(t, n, "boolean") ||
                    !i.Value.isEmpty(o)) &&
                  o;
              return r;
            };
        },
        7877: (e, t, r) => {
          "use strict";
          t.__esModule = !0;
          var n = r(7889);
          Object.keys(n).forEach(function (e) {
            "default" !== e &&
              "__esModule" !== e &&
              ((e in t && t[e] === n[e]) || (t[e] = n[e]));
          });
          var o = r(5158);
          Object.keys(o).forEach(function (e) {
            "default" !== e &&
              "__esModule" !== e &&
              ((e in t && t[e] === o[e]) || (t[e] = o[e]));
          });
          var a = r(2557);
          Object.keys(a).forEach(function (e) {
            "default" !== e &&
              "__esModule" !== e &&
              ((e in t && t[e] === a[e]) || (t[e] = a[e]));
          });
          var i = r(2569);
          Object.keys(i).forEach(function (e) {
            "default" !== e &&
              "__esModule" !== e &&
              ((e in t && t[e] === i[e]) || (t[e] = i[e]));
          });
          var s = r(5212);
          Object.keys(s).forEach(function (e) {
            "default" !== e &&
              "__esModule" !== e &&
              ((e in t && t[e] === s[e]) || (t[e] = s[e]));
          });
          var l = r(1822);
          Object.keys(l).forEach(function (e) {
            "default" !== e &&
              "__esModule" !== e &&
              ((e in t && t[e] === l[e]) || (t[e] = l[e]));
          });
          var c = r(8536);
          Object.keys(c).forEach(function (e) {
            "default" !== e &&
              "__esModule" !== e &&
              ((e in t && t[e] === c[e]) || (t[e] = c[e]));
          });
          var d = r(6196);
          Object.keys(d).forEach(function (e) {
            "default" !== e &&
              "__esModule" !== e &&
              ((e in t && t[e] === d[e]) || (t[e] = d[e]));
          });
          var u = r(2129);
          Object.keys(u).forEach(function (e) {
            "default" !== e &&
              "__esModule" !== e &&
              ((e in t && t[e] === u[e]) || (t[e] = u[e]));
          });
          var p = r(8654);
          Object.keys(p).forEach(function (e) {
            "default" !== e &&
              "__esModule" !== e &&
              ((e in t && t[e] === p[e]) || (t[e] = p[e]));
          });
        },
        7889: (e, t, r) => {
          "use strict";
          (t.__esModule = !0), (t.BindBehaviorsToComponents = void 0);
          var n = r(6196);
          t.BindBehaviorsToComponents =
            ({ datasetEvents: e, errorReporter: t, api: r }) =>
            ({ dataset: n, components: s }) => {
              const l = a({
                errorReporter: t,
                errorMessage: "Failed executing component's method",
              });
              for (const t of s) {
                const { behaviors: r } = t.connection,
                  [a, i] = Object.entries(r).at(0) ?? [];
                if ("onSubmit" !== a || !i) continue;
                const { [i.type]: s } = o;
                e.on(n, "dataInitialLoadSuccess", () => l(t.execute, i.hide)),
                  e.on(n, "dataLoadSuccess", () => l(t.execute, i.hide)),
                  e.on(n, "recordSaveAttempt", () => l(t.execute, i.hide)),
                  e.on(n, "recordChange", () => l(t.execute, i.hide)),
                  e.on(n, s, () => l(t.execute, i.show));
              }
              for (const e of s) {
                const { connection: t } = e,
                  o = i({ dataset: n, connection: t, api: r });
                e.bind(o);
              }
            };
          const o = {
              success: "recordSaveSuccess",
              failure: "recordSaveFailure",
            },
            a =
              ({ errorReporter: e, errorMessage: t }) =>
              (r, ...o) => {
                try {
                  r(...o);
                } catch (r) {
                  e.report(n.CoreError.of(t, { cause: r }));
                }
              },
            i = ({ dataset: e, connection: t, api: r }) => {
              let n = {};
              const { behaviors: o, properties: a } = t;
              for (const [t, i] of Object.entries(o)) {
                const o = s[t];
                o &&
                  (n = {
                    ...n,
                    ...o({ dataset: e, properties: a, behavior: i, api: r }),
                  });
              }
              return n;
            },
            s = {
              input: ({
                behavior: { onChange: e, value: t },
                properties: {
                  [t]: { fieldKey: r },
                },
                api: { setFieldValue: n },
              }) => ({ [e]: (e) => n(r, e) }),
              click: (e) => l[e.behavior.action](e),
            },
            l = {
              next: ({
                behavior: { onClick: e },
                api: { renderNextRecord: t },
              }) => ({ [e]: t }),
              previous: ({
                behavior: { onClick: e },
                api: { renderPrevRecord: t },
              }) => ({ [e]: t }),
              nextPage: ({
                behavior: { onClick: e },
                api: { renderNextPage: t },
              }) => ({ [e]: t }),
              previousPage: ({
                behavior: { onClick: e },
                api: { renderPrevPage: t },
              }) => ({ [e]: t }),
              save: ({ behavior: { onClick: e }, api: { saveRecord: t } }) => ({
                [e]: t,
              }),
            };
        },
        8116: (e, t) => {
          "use strict";
          Object.defineProperty(t, "__esModule", { value: !0 }),
            (t.Operator = void 0),
            (function (e) {
              (e.and = "$and"),
                (e.or = "$or"),
                (e.not = "$not"),
                (e.eq = "$eq"),
                (e.ne = "$ne"),
                (e.lt = "$lt"),
                (e.lte = "$lte"),
                (e.gt = "$gt"),
                (e.gte = "$gte"),
                (e.hasSome = "$hasSome"),
                (e.hasAll = "$hasAll"),
                (e.contains = "$contains"),
                (e.startsWith = "$startsWith"),
                (e.endsWith = "$endsWith"),
                (e.urlized = "$urlized");
            })(t.Operator || (t.Operator = {}));
        },
        8313: (e, t) => {
          "use strict";
          Object.defineProperty(t, "__esModule", { value: !0 }),
            (t.AllowedFilterOperator = t.FieldType = void 0),
            (function (e) {
              (e.number = "number"),
                (e.text = "text"),
                (e.image = "image"),
                (e.boolean = "boolean"),
                (e.document = "document"),
                (e.url = "url"),
                (e.richText = "richtext"),
                (e.date = "date"),
                (e.dateTime = "datetime"),
                (e.video = "video"),
                (e.reference = "reference"),
                (e.multiReference = "multi-reference"),
                (e.pageLink = "pagelink"),
                (e.object = "object"),
                (e.mediaGallery = "media-gallery"),
                (e.address = "address"),
                (e.stringArray = "array<string>"),
                (e.color = "color"),
                (e.audio = "audio"),
                (e.time = "time"),
                (e.array = "array"),
                (e.richContent = "rich-content"),
                (e.language = "language"),
                (e.documentArray = "array<document>"),
                (e.any = "any"),
                (e.slug = "slug"),
                (e.legacyBook = "bookType"),
                (e.legacyExternalUrl = "externalUrl"),
                (e.legacyBrokenRef = "broken-reference"),
                (e.legacyExternalVideo = "externalVideo"),
                (e.legacyImage = "Image");
            })(t.FieldType || (t.FieldType = {})),
            (function (e) {
              (e.eq = "eq"),
                (e.ne = "ne"),
                (e.lt = "lt"),
                (e.lte = "lte"),
                (e.gt = "gt"),
                (e.gte = "gte"),
                (e.hasSome = "hasSome"),
                (e.hasAll = "hasAll"),
                (e.contains = "contains"),
                (e.startsWith = "startsWith"),
                (e.endsWith = "endsWith"),
                (e.urlized = "urlized"),
                (e.exists = "exists");
            })(t.AllowedFilterOperator || (t.AllowedFilterOperator = {}));
        },
        8360: (e, t, r) => {
          "use strict";
          Object.defineProperty(t, "__esModule", { value: !0 }),
            (t.ConvertersComposer = void 0);
          var n = r(6289),
            o = function (e) {
              return null !== e && "object" == typeof e;
            },
            a = (function () {
              function e() {
                for (var e = [], t = 0; t < arguments.length; t++)
                  e[t] = arguments[t];
                this._converters = e;
              }
              return (
                (e.prototype.convertToCustomFormat = function (e, t, r) {
                  var n;
                  if (
                    (void 0 === t && (t = new Set()),
                    void 0 === r && (r = !1),
                    o(e))
                  ) {
                    if (t.has(e))
                      throw new TypeError(
                        "Converting circular structure to JSON"
                      );
                    t.add(e);
                  }
                  if (Array.isArray(e)) return this._convertArray(e, t);
                  var a =
                    null === (n = this._findConverterToCustomFormat(e)) ||
                    void 0 === n
                      ? void 0
                      : n.convertToCustomFormat(e, r);
                  return o(e) ? this._convertObject(a, e, t) : a;
                }),
                (e.prototype.convertFromCustomFormat = function (e) {
                  var t,
                    r = this,
                    a = e;
                  return (
                    Array.isArray(e)
                      ? (a = e.map(function (e) {
                          return r.convertFromCustomFormat(e);
                        }))
                      : o(e) &&
                        (a = (0, n.mapValues)(
                          e,
                          this.convertFromCustomFormat.bind(this)
                        )),
                    null === (t = this._findConverterFromCustomFormat(a)) ||
                    void 0 === t
                      ? void 0
                      : t.convertFromCustomFormat(a)
                  );
                }),
                (e.prototype._convertObject = function (e, t, r) {
                  var o,
                    a = this;
                  return (
                    (o =
                      "function" == typeof e.toJSON
                        ? (0, n.mapValues)(e.toJSON(), function (e) {
                            return a.convertToCustomFormat(e, r);
                          })
                        : (0, n.mapValues)(e, function (e) {
                            return a.convertToCustomFormat(e, r);
                          })),
                    r.delete(t),
                    o
                  );
                }),
                (e.prototype._convertArray = function (e, t) {
                  var r = this,
                    n = e.map(function (e) {
                      return r.convertToCustomFormat(e, t, !0);
                    });
                  return t.delete(e), n;
                }),
                (e.prototype._findConverterFromCustomFormat = function (e) {
                  return this._converters.find(function (t) {
                    return t.canConvertFromCustomFormat(e);
                  });
                }),
                (e.prototype._findConverterToCustomFormat = function (e) {
                  return this._converters.find(function (t) {
                    return t.canConvertToCustomFormat(e);
                  });
                }),
                e
              );
            })();
          t.ConvertersComposer = a;
        },
        8536: (e, t) => {
          "use strict";
          (t.__esModule = !0), (t.Value = void 0);
          t.Value = {
            isEmpty: (e) => "" === e || null == e,
            isIsoString: (e) => "string" == typeof e && r.test(e),
          };
          const r = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d+)?Z$/;
        },
        8654: (e, t, r) => {
          "use strict";
          var n = r(2110);
          (t.__esModule = !0), (t.dataExpression = t.DataExpression = void 0);
          var o = n(r(9929)),
            a = r(298);
          function i(e, t, r) {
            (function (e, t) {
              if (t.has(e))
                throw new TypeError(
                  "Cannot initialize the same private elements twice on an object"
                );
            })(e, t),
              t.set(e, r);
          }
          function s(e, t) {
            return e.get(l(e, t));
          }
          function l(e, t, r) {
            if ("function" == typeof e ? e === t : e.has(t))
              return arguments.length < 3 ? t : r;
            throw new TypeError(
              "Private element is not present on this object"
            );
          }
          var c = new WeakMap();
          class d {
            static of(e) {
              return new d(e);
            }
            constructor(e) {
              var t, r, n;
              (0, o.default)(this, "initialize", async () => {
                await s(c, this).loadExpressionFunctions();
              }),
                (0, o.default)(
                  this,
                  "evaluate",
                  ({ expression: e, variables: t }) => {
                    const { evaluateExpression: r, getExpressionFunctions: n } =
                      s(c, this);
                    return r({ expression: e, variables: t, functions: n() });
                  }
                ),
                i(this, c, void 0),
                (r = this),
                (n = e),
                (t = c).set(l(t, r), n);
            }
          }
          t.DataExpression = d;
          t.dataExpression = d.of({
            loadExpressionFunctions: a.loadExpressionFunctions,
            getExpressionFunctions: a.getExpressionFunctions,
            evaluateExpression: a.evaluateExpression,
          });
        },
        8792: (e, t) => {
          "use strict";
          Object.defineProperty(t, "__esModule", { value: !0 }),
            (t.CMS_PLUGIN_ID =
              t.PAGE_LINK_PLUGIN_ID =
              t.SHARED_PLUGIN_ID =
              t.MULTILINGUAL_PLUGIN_ID =
              t.UrlizedFormat =
              t.URLIZED_PLUGIN_ID =
              t.SINGLES_PLUGIN_ID =
              t.GRID_APPLESS_PLUGIN_ID =
              t.PublishingStatus =
              t.DRAFT_DATE_FIELD_KEY =
              t.PUBLISH_DATE_FIELD_KEY =
              t.PUBLISH_STATUS_FIELD_KEY =
              t.PUBLISHING_PLUGIN_ID =
                void 0),
            (t.PUBLISHING_PLUGIN_ID = "publishing"),
            (t.PUBLISH_STATUS_FIELD_KEY = "_publishStatus"),
            (t.PUBLISH_DATE_FIELD_KEY = "_publishDate"),
            (t.DRAFT_DATE_FIELD_KEY = "_draftDate"),
            (function (e) {
              (e.DRAFT = "DRAFT"), (e.PUBLISHED = "PUBLISHED");
            })(t.PublishingStatus || (t.PublishingStatus = {})),
            (t.GRID_APPLESS_PLUGIN_ID = "gridAppless"),
            (t.SINGLES_PLUGIN_ID = "singleItem"),
            (t.URLIZED_PLUGIN_ID = "urlized"),
            (function (e) {
              (e.PLAIN = "plain"), (e.ORIGINAL = "original");
            })(t.UrlizedFormat || (t.UrlizedFormat = {})),
            (t.MULTILINGUAL_PLUGIN_ID = "multilingual"),
            (t.SHARED_PLUGIN_ID = "shared"),
            (t.PAGE_LINK_PLUGIN_ID = "persistentPageLink"),
            (t.CMS_PLUGIN_ID = "cms");
        },
        8815: (e, t) => {
          "use strict";
          Object.defineProperty(t, "__esModule", { value: !0 }),
            (t.DateConverter = void 0);
          var r = (function () {
            function e() {}
            return (
              (e.prototype.canConvertToCustomFormat = function (e) {
                return e instanceof Date;
              }),
              (e.prototype.convertToCustomFormat = function (e) {
                return { $date: e.toISOString() };
              }),
              (e.prototype.canConvertFromCustomFormat = function (e) {
                return (
                  this._isObjectWith$Date(e) &&
                  "string" == typeof e.$date &&
                  ((t = e.$date), !Number.isNaN(Date.parse(t)))
                );
                var t;
              }),
              (e.prototype.convertFromCustomFormat = function (e) {
                return new Date(e.$date);
              }),
              (e.prototype._isObjectWith$Date = function (e) {
                return !!e && "object" == typeof e && "$date" in e;
              }),
              e
            );
          })();
          t.DateConverter = r;
        },
        8893: (e, t, r) => {
          "use strict";
          Object.defineProperty(t, "__esModule", { value: !0 }),
            (t.DefaultMaxPageSize = void 0);
          const n = r(7617);
          t.DefaultMaxPageSize = {
            [n.PagingMode.Offset]: 1e3,
            [n.PagingMode.Cursor]: 100,
          };
        },
        8921: (e, t, r) => {
          var n = r(998).default;
          (e.exports = function (e, t) {
            if ("object" != n(e) || !e) return e;
            var r = e[Symbol.toPrimitive];
            if (void 0 !== r) {
              var o = r.call(e, t || "default");
              if ("object" != n(o)) return o;
              throw new TypeError(
                "@@toPrimitive must return a primitive value."
              );
            }
            return ("string" === t ? String : Number)(e);
          }),
            (e.exports.__esModule = !0),
            (e.exports.default = e.exports);
        },
        9199: (e) => {
          "use strict";
          var t = function () {},
            r = function (e, r) {
              return e.fold(r.Error || t, r.Ok || t);
            },
            n = function (e) {
              return {
                map: function (e) {
                  return this;
                },
                fold: function (t, r) {
                  return t(e);
                },
                chain: function (e) {
                  return this;
                },
                match: function (e) {
                  return r(this, e);
                },
                value: e,
              };
            },
            o = function e(t) {
              return {
                map: function (r) {
                  return e(r(t));
                },
                fold: function (e, r) {
                  return r(t);
                },
                chain: function (e) {
                  return e(t);
                },
                match: function (e) {
                  return r(this, e);
                },
                value: t,
              };
            },
            a = { Left: n, Right: o };
          e.exports = {
            Either: a,
            sequence: function (e) {
              return e.reduce(function (e, t) {
                return e.chain(function (e) {
                  return t.map(function (t) {
                    return e.concat(t);
                  });
                });
              }, o([]));
            },
            try_: function (e) {
              try {
                return o(e());
              } catch (e) {
                return n(e);
              }
            },
          };
        },
        9587: (e, t, r) => {
          "use strict";
          Object.defineProperty(t, "__esModule", { value: !0 }),
            (t.convertFromCustomFormat = t.convertToCustomFormat = void 0);
          var n = r(8360),
            o = r(8815),
            a = r(6500),
            i = new n.ConvertersComposer(
              new o.DateConverter(),
              new a.DefaultConverter()
            );
          t.convertToCustomFormat = function (e) {
            return i.convertToCustomFormat(e);
          };
          t.convertFromCustomFormat = function (e) {
            return i.convertFromCustomFormat(e);
          };
        },
        9666: (e, t) => {
          "use strict";
          Object.defineProperty(t, "__esModule", { value: !0 }),
            (t.PagingMode = void 0),
            (function (e) {
              (e.Offset = "OFFSET"), (e.Cursor = "CURSOR");
            })(t.PagingMode || (t.PagingMode = {}));
        },
        9676: (e, t, r) => {
          "use strict";
          t.aU = t.pY = void 0;
          var n = r(9587);
          Object.defineProperty(t, "pY", {
            enumerable: !0,
            get: function () {
              return n.convertToCustomFormat;
            },
          }),
            Object.defineProperty(t, "aU", {
              enumerable: !0,
              get: function () {
                return n.convertFromCustomFormat;
              },
            });
          var o = r(1298);
        },
        9929: (e, t, r) => {
          var n = r(6076);
          (e.exports = function (e, t, r) {
            return (
              (t = n(t)) in e
                ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0,
                  })
                : (e[t] = r),
              e
            );
          }),
            (e.exports.__esModule = !0),
            (e.exports.default = e.exports);
        },
        9998: (e, t) => {
          "use strict";
          Object.defineProperty(t, "__esModule", { value: !0 }),
            (t.Storage =
              t.AccessLevel =
              t.PermissionRole =
              t.CollectionOperation =
              t.DataOperation =
                void 0),
            (function (e) {
              (e.aggregate = "aggregate"),
                (e.bulkInsert = "bulkInsert"),
                (e.bulkRemove = "bulkRemove"),
                (e.bulkSave = "bulkSave"),
                (e.bulkUpdate = "bulkUpdate"),
                (e.count = "count"),
                (e.distinct = "distinct"),
                (e.find = "find"),
                (e.get = "get"),
                (e.insert = "insert"),
                (e.insertReference = "insertReference"),
                (e.isReferenced = "isReferenced"),
                (e.queryReferenced = "queryReferenced"),
                (e.remove = "remove"),
                (e.removeReference = "removeReference"),
                (e.replaceReferences = "replaceReferences"),
                (e.save = "save"),
                (e.truncate = "truncate"),
                (e.update = "update"),
                (e.patch = "patch"),
                (e.bulkPatch = "bulkPatch");
            })(t.DataOperation || (t.DataOperation = {})),
            (function (e) {
              (e.UPDATE = "update"), (e.REMOVE = "remove");
            })(t.CollectionOperation || (t.CollectionOperation = {})),
            (function (e) {
              (e.anyone = "anyone"),
                (e.siteMember = "siteMember"),
                (e.siteMemberAuthor = "siteMemberAuthor"),
                (e.admin = "admin");
            })(t.PermissionRole || (t.PermissionRole = {})),
            (function (e) {
              (e.ANYONE = "ANYONE"),
                (e.SITE_MEMBER = "SITE_MEMBER"),
                (e.SITE_MEMBER_AUTHOR = "SITE_MEMBER_AUTHOR"),
                (e.CMS_EDITOR = "CMS_EDITOR"),
                (e.PRIVILEGED = "PRIVILEGED");
            })(t.AccessLevel || (t.AccessLevel = {})),
            (function (e) {
              (e.driver = "driver"),
                (e.docstore = "docstore"),
                (e.app = "app"),
                (e.external = "external"),
                (e.dynamicApplication = "dynamicApplication"),
                (e.staticAppSchema = "staticAppSchema");
            })(t.Storage || (t.Storage = {}));
        },
      },
      o = {};
    function a(e) {
      var t = o[e];
      if (void 0 !== t) return t.exports;
      var r = (o[e] = { exports: {} });
      return n[e].call(r.exports, r, r.exports, a), r.exports;
    }
    (a.m = n),
      (a.n = (e) => {
        var t = e && e.__esModule ? () => e.default : () => e;
        return a.d(t, { a: t }), t;
      }),
      (r = Object.getPrototypeOf
        ? (e) => Object.getPrototypeOf(e)
        : (e) => e.__proto__),
      (a.t = function (e, n) {
        if ((1 & n && (e = this(e)), 8 & n)) return e;
        if ("object" == typeof e && e) {
          if (4 & n && e.__esModule) return e;
          if (16 & n && "function" == typeof e.then) return e;
        }
        var o = Object.create(null);
        a.r(o);
        var i = {};
        t = t || [null, r({}), r([]), r(r)];
        for (
          var s = 2 & n && e;
          ("object" == typeof s || "function" == typeof s) && !~t.indexOf(s);
          s = r(s)
        )
          Object.getOwnPropertyNames(s).forEach((t) => (i[t] = () => e[t]));
        return (i.default = () => e), a.d(o, i), o;
      }),
      (a.d = (e, t) => {
        for (var r in t)
          a.o(t, r) &&
            !a.o(e, r) &&
            Object.defineProperty(e, r, { enumerable: !0, get: t[r] });
      }),
      (a.f = {}),
      (a.e = (e) =>
        Promise.all(Object.keys(a.f).reduce((t, r) => (a.f[r](e, t), t), []))),
      (a.u = (e) => "formulajs.chunk.min.js"),
      (a.o = (e, t) => Object.prototype.hasOwnProperty.call(e, t)),
      (a.r = (e) => {
        "undefined" != typeof Symbol &&
          Symbol.toStringTag &&
          Object.defineProperty(e, Symbol.toStringTag, { value: "Module" }),
          Object.defineProperty(e, "__esModule", { value: !0 });
      }),
      (a.p =
        "https://static.parastorage.com/services/dbsm-viewer-app/f7722cbea5fcabeb753d472df1c9b89e180565d61002de8c9c6e5e35/webworker/"),
      (() => {
        var e = { 524: 1 };
        a.f.i = (t, r) => {
          e[t] || importScripts(a.p + a.u(t));
        };
        var t = (("undefined" != typeof self
            ? self
            : this
          ).webpackJsonp__wix_dbsm_viewer_app =
            ("undefined" != typeof self ? self : this)
              .webpackJsonp__wix_dbsm_viewer_app || []),
          r = t.push.bind(t);
        t.push = (t) => {
          var [n, o, i] = t;
          for (var s in o) a.o(o, s) && (a.m[s] = o[s]);
          for (i && i(a); n.length; ) e[n.pop()] = 1;
          r(t);
        };
      })();
    var i = {};
    return (
      (() => {
        "use strict";
        a.r(i),
          a.d(i, { createControllers: () => Py, initAppForPage: () => wy });
        var e = {};
        a.r(e), a.d(e, { Pz8: () => xe, t8M: () => Fe, Cm2: () => Le });
        var t = a(4573);
        const r = {
          "tpa/addVariantToCart": async ({ wixSdk: e, currentItem: r }) => {
            const { window: n, location: o, site: a, ecom: i, stores: s } = e,
              l = await a.getPublicAPI(t.EM),
              c = "Mobile" === n.formFactor;
            if (r.managedVariant)
              await s.cart.addProducts([
                {
                  productId: r.productId,
                  quantity: 1,
                  options: { choices: r.choices },
                },
              ]),
                c ? await i.navigateToCartPage() : i.openSideCart();
            else if (c) {
              const e = await l.product.getRelativeProductUrl({
                id: r.productId,
              });
              o.to?.(e);
            } else await s.product.openQuickView(r.productId);
          },
          "tpa/addProductToCart": async ({ wixSdk: e, currentItem: t }) => {
            const { window: r, location: n, ecom: o, stores: a } = e,
              i = "Mobile" === r.formFactor;
            var s;
            ((s = t).customFields && s.customFields.length > 0) ||
            Object.keys(s.productOptions || {}).length > 0
              ? i
                ? n.to?.(t.productPageUrl)
                : await a.product.openQuickView(t._id)
              : (await a.cart.addProducts([{ productId: t._id, quantity: 1 }]),
                i ? await o.navigateToCartPage() : o.openSideCart());
          },
          "tpa/quicklyViewProduct": async ({ wixSdk: e, currentItem: t }) => {
            await e.stores.product.openQuickView(t._id);
          },
          "tpa/purchasePricingPlan": async ({ wixSdk: e, currentItem: t }) => {
            await e["pricing-plans"].checkout.startOnlinePurchase(t._id);
          },
          "tpa/pricingPlansNavigateToCheckout": async ({
            wixSdk: e,
            currentItem: t,
          }) => {
            await e["pricing-plans"].customPurchaseFlow.navigateToCheckout({
              planId: t._id,
            });
          },
        };
        a(2852);
        var n = a(7877),
          o = a(9929),
          s = a.n(o),
          l = a(3185);
        function c(e, t, r) {
          (function (e, t) {
            if (t.has(e))
              throw new TypeError(
                "Cannot initialize the same private elements twice on an object"
              );
          })(e, t),
            t.set(e, r);
        }
        function d(e, t) {
          return e.get(
            (function (e, t, r) {
              if ("function" == typeof e ? e === t : e.has(t))
                return arguments.length < 3 ? t : r;
              throw new TypeError(
                "Private element is not present on this object"
              );
            })(e, t)
          );
        }
        var u = new WeakMap();
        const p = new (class {
            constructor() {
              c(
                this,
                u,
                new Proxy(
                  {},
                  {
                    get(e, t) {
                      if (e[t]) return e[t];
                      throw new ReferenceError(
                        `There is no ${t} in context. Check if the context has been already set`
                      );
                    },
                  }
                )
              );
            }
            set(e) {
              Object.entries(e).forEach((e) => {
                let [t, r] = e;
                d(u, this)[t] = r;
              });
            }
            get() {
              return d(u, this);
            }
          })(),
          f = p.get(),
          h = p.set.bind(p);
        class m {
          constructor(e) {
            (this._context = e), (this._eventToListener = new _());
          }
          dispatch(e) {
            for (
              var t = arguments.length, r = new Array(t > 1 ? t - 1 : 0), o = 1;
              o < t;
              o++
            )
              r[o - 1] = arguments[o];
            return this._eventToListener.has(e)
              ? this._eventToListener
                  .get(e)
                  .reduce(
                    (t, o) => [
                      ...t,
                      f.errorReporting(
                        o,
                        n.AppError.with({
                          message: `${e} listener failed`,
                          options: { extra: this._context },
                        })
                      )(this._context, ...r),
                    ],
                    []
                  )
              : void 0;
          }
          subscribe(e, t) {
            return e.constructor === Object
              ? Object.entries(e).reduce((e, t) => {
                  let [r, n] = t;
                  return [...e, this.subscribe(r, n)];
                }, [])
              : (this._eventToListener.getOrDefault(e, new E()).add(t),
                () => this.unsubscribe(e, t));
          }
          unsubscribe(e, t) {
            return (
              this._eventToListener.has(e) &&
              this._eventToListener.get(e).delete(t)
            );
          }
        }
        class g {
          constructor() {
            var e = this;
            this.promise = new Promise((t, r) => {
              (this.resolve = function () {
                return t(...arguments), e.promise;
              }),
                (this.reject = function () {
                  return r(...arguments), e.promise;
                });
            });
          }
        }
        const y = (e, t) =>
            function () {
              for (
                var r = arguments.length, n = new Array(r), o = 0;
                o < r;
                o++
              )
                n[o] = arguments[o];
              try {
                const r = e(...n);
                return (null == r ? void 0 : r.catch) instanceof Function
                  ? r.catch((e) => t(e, ...n))
                  : r;
              } catch (e) {
                return t(e, ...n);
              }
            },
          v = (e) => (null != e && e.then ? e : { then: (t) => t(e) });
        class _ extends Map {
          getOrDefault(e, t) {
            return this.has(e) ? this.get(e) : this.set(e, t).get(e);
          }
          find(e) {
            const [, t] =
              Array.from(this).find((t) => {
                let [r, n] = t;
                return e(n, r, this);
              }) || [];
            return t;
          }
        }
        class E extends Set {
          reduce(e, t) {
            return Array.from(this).reduce((t, r, n) => e(t, r, n, this), t);
          }
        }
        const I = "unknown",
          T = (e) => {
            const t = e.split("/"),
              r = t[t.length - 3],
              n = t[t.length - 2];
            if (!((e) => /^\d+\.\d+\.\d+$/.test(e))(n))
              throw new Error(`Invalid version string ${n}`);
            return { appName: r, version: n };
          },
          S = (e) => {
            try {
              const { appName: t, version: r } = T(e);
              return `${t}@${r}`;
            } catch {
              return I;
            }
          },
          R = () => {
            const e = new Error();
            return e.stack ? e.stack.toString() : "";
          },
          w = (e) => {
            const t = R().match(new RegExp(`https?://.*?${e}.*?.js`));
            return t ? t[0] : "";
          },
          P = "detailsRepeaterRole",
          C = "detailsDatasetRole",
          O = "filterInputRole",
          b = "textRole",
          N = "imageRole",
          D = "siteButtonRole",
          A = "checkboxRole",
          F = "galleryRole",
          x = "mediaGalleryRole",
          L = "ratingsDisplayRole",
          M = "dropdownOptionsRole",
          U = "MobuiPickerOptionsRole",
          k = "gridRole",
          B = "datepickerRole",
          G = "radioGroupRole",
          V = "uploadButtonRole",
          $ = "repeaterRole",
          j = "dynamicRepeaterRole",
          q = "pageRole",
          z = "paginationRole",
          W = "addressInputRole",
          H = "googleMapRole",
          Y = "timePickerRole",
          K = "progressBarRole",
          J = "selectionTagsOptionsRole",
          Q = "signatureInputRole",
          X = "richContentRole",
          Z = "userInputFilterDropdownRole",
          ee = "userInputFilterCheckboxRole",
          te = "userInputFilterRadioGroupRole",
          re = "userInputFilterCheckboxGroupRole",
          ne = "userInputFilterSelectionTagsRole",
          oe = "userInputFilterRangeSliderRole";
        var ae, ie;
        !(function (e) {
          (e.EQUALS = "eq"),
            (e.NOT_EQUALS = "ne"),
            (e.INCLUDES_ANY = "includesAny"),
            (e.EXCLUDES_ANY = "excludesAny"),
            (e.INCLUDES_ALL = "includesAll"),
            (e.GREATER_THAN_OR_EQUAL = "ge"),
            (e.LESS_THAN_OR_EQUAL = "le"),
            (e.IN_BETWEEN = "inBetween"),
            (e.OUTSIDE_OF = "outsideOf");
        })(ae || (ae = {})),
          (function (e) {
            (e.SINGLE_CHOICE = "SINGLE_CHOICE"),
              (e.MULTI_CHOICE = "MULTI_CHOICE"),
              (e.CHECKBOX = "CHECKBOX"),
              (e.RANGE_SLIDER = "RANGE_SLIDER");
          })(ie || (ie = {}));
        var se = a(2321);
        const le = [Z, ee, te, re, ne, oe],
          {
            EQUALS: ce,
            NOT_EQUALS: de,
            INCLUDES_ALL: ue,
            INCLUDES_ANY: pe,
            EXCLUDES_ANY: fe,
            GREATER_THAN_OR_EQUAL: he,
            LESS_THAN_OR_EQUAL: me,
            IN_BETWEEN: ge,
            OUTSIDE_OF: ye,
          } = ae,
          {
            SINGLE_CHOICE: ve,
            MULTI_CHOICE: _e,
            CHECKBOX: Ee,
            RANGE_SLIDER: Ie,
          } = ie,
          Te = (e) => (Array.isArray(e) ? e : [e]),
          Se =
            (se.FieldType.text,
            se.FieldType.text,
            se.FieldType.number,
            se.FieldType.number,
            se.FieldType.number,
            se.FieldType.number,
            se.FieldType.stringArray,
            se.FieldType.stringArray,
            se.FieldType.text,
            se.FieldType.text,
            se.FieldType.number,
            se.FieldType.number,
            se.FieldType.stringArray,
            se.FieldType.stringArray,
            se.FieldType.stringArray,
            se.FieldType.boolean,
            se.FieldType.boolean,
            se.FieldType.number,
            se.FieldType.number,
            "RESET_ALL"),
          Re = [Z, te, re, ne],
          we = new Map([["new", "add"]]),
          Pe = "dbsm-viewer-app";
        class Ce {
          constructor(e) {
            let {
              collectionId: r,
              collectionName: n,
              componentType: o,
              datasetId: a,
              datasetMode: i,
              datasetType: s,
              fieldType: l,
              filteredBy: c,
              id: d,
              numberOfResults: u,
              pageId: p,
              pageUrl: f,
              viewMode: h,
            } = e;
            (this.type = Ce.types.EVENT),
              (this.event = {
                pageId: p,
                src: 79,
                ver: S(w(Pe)),
                app_name: Pe,
                app_id: t.Jr,
                evid: d,
                ds_id: a,
                ds_type: s,
                mode: i,
                collection_name: n,
                collection_id: r,
                component_type: o,
                filtered_by: c,
                field_type: l,
                number_of_results: u,
                viewmode: h,
                page_url: f,
              });
          }
        }
        s()(Ce, "types", { EVENT: "event", ERROR: "error" });
        class Oe extends Ce {
          constructor(e) {
            let { message: t, code: r } = e;
            super({}), (this.type = Ce.types.ERROR);
            const n = ((e) => {
              if ((0, l.isString)(e)) {
                const t = e.replace(/\D/g, ""),
                  r = parseInt(t);
                if (Number.isNaN(r)) return 1;
              }
              return (0, l.isNumber)(e) ? (Number.isNaN(e) ? 1 : e) : 1;
            })(r);
            this.event = { evid: 10, src: 79, dsc: t, errn: t, errc: n };
          }
        }
        class be {
          constructor(e, t, r) {
            const { type: n, fn: o } =
              t instanceof Function
                ? { type: be.types.TRACE, fn: t }
                : { type: t };
            (this.name = e),
              (this.params = r),
              (this.run = () => this._handlerByType[n](o)),
              (this.onStart = (e) => (this._start = e)),
              (this.onEnd = (e) => (this._end = e)),
              (this._start = () => {}),
              (this._end = () => {}),
              (this._handlerByType = {
                [be.types.TRACE]: (e) => (
                  this._start(), v(e()).then((e) => (this._end(), e))
                ),
                [be.types.START]: () => this._start(),
                [be.types.END]: () => this._end(),
              });
          }
        }
        s()(be, "types", { START: "START", END: "END", TRACE: "TRACE" });
        class Ne {
          static with(e) {
            let { category: t, message: r, level: n, data: o } = e;
            return class extends this {
              constructor(e) {
                let {
                  category: a = t,
                  message: i = r,
                  level: s = n,
                  data: l,
                } = e;
                super({
                  category: a,
                  message: i,
                  level: s,
                  data: l || o ? { ...l, ...o } : void 0,
                });
              }
            };
          }
          constructor(e) {
            let { category: t, message: r, level: n = "info", data: o } = e;
            this.event = { category: t, message: r, level: n, data: o };
          }
        }
        class De {
          static with(e) {
            return class extends this {
              constructor(t, r) {
                void 0 === r && (r = {}), super(t, { ...e, ...r });
              }
            };
          }
          constructor(e, t) {
            (this._builderByType = {
              [De.types.DS_API.CALLED]: (e) => {
                let { methodName: t, args: r } = e;
                return 0 === r.length
                  ? [`[wix-dataset.${t}] called`]
                  : [
                      `[wix-dataset.${t}] called with (`,
                      JSON.stringify(r),
                      ")",
                    ];
              },
              [De.types.DS_API.SUCCED]: (e) => {
                let { methodName: t, result: r } = e;
                return void 0 === r
                  ? [`[wix-dataset.${t}] returned`]
                  : [
                      `[wix-dataset.${t}] returned with (`,
                      JSON.stringify(r),
                      ")",
                    ];
              },
              [De.types.DS_API.DEPRECATED]: (e) => {
                let { methodName: t, replacementMethodName: r } = e;
                return [
                  `[wix-dataset.${t}] is deprecated${
                    r ? `; use [wix-dataset.${r}] instead` : ""
                  }`,
                ];
              },
              [De.types.DS_API.REGISTERED]: (e) => {
                let { methodName: t } = e;
                return [`[${t} callback registered] on wix-dataset`];
              },
              [De.types.DS_API.TRIGGERED]: (e) => {
                let { eventName: t, eventArgs: r = [] } = e;
                if (r.length) {
                  const e = r.map((e) =>
                    e instanceof Error ? e.toString() : e
                  );
                  return [
                    `[${t} event] triggered on wix-dataset with (`,
                    JSON.stringify(e),
                    ")",
                  ];
                }
                return [`[${t} event] triggered on wix-dataset`];
              },
            }),
              (this._context = t),
              (this.messages = this._builderByType[e](t));
          }
          _getComponentPresentation() {
            const {
              component: { nickname: e, parentRepeater: t },
            } = this._context;
            return t ? `#${t.nickname}.#${e}` : `#${e}`;
          }
        }
        s()(De, "types", {
          DS_API: {
            CALLED: "DS_API_CALLED",
            SUCCED: "DS_API_SUCCED",
            DEPRECATED: "DS_API_DEPRECATED",
            REGISTERED: "DS_API_REGISTERED",
            TRIGGERED: "DS_API_TRIGGERED",
          },
        });
        class Ae {
          constructor(e, t) {
            void 0 === t && (t = "log"), (this.message = e), (this.level = t);
          }
        }
        const Fe = "READ_WRITE",
          xe = "READ",
          Le = "WRITE";
        var Me, Ue;
        !(function (e) {
          (e.HIDDEN = "hidden"), (e.VISIBLE = "visible");
        })(Me || (Me = {})),
          (function (e) {
            (e.URL_TOO_LONG = "URL_TOO_LONG"),
              (e.PREFIX_STARTS_WITH_TEXT = "PREFIX_STARTS_WITH_TEXT"),
              (e.NO_FIELD_IN_PREFIX = "NO_FIELD_IN_PREFIX"),
              (e.NO_SPECIAL_CHARS = "NO_SPECIAL_CHARS"),
              (e.NO_DELETED_FIELD = "NO_DELETED_FIELD"),
              (e.ONLY_EXISTING_FIELDS = "ONLY_EXISTING_FIELDS"),
              (e.PATTERN_ALREADY_EXISTS = "PATTERN_ALREADY_EXISTS"),
              (e.SEPARATE_FIELDS = "SEPARATE_FIELDS"),
              (e.UNSUPPORTED_FIELDS = "UNSUPPORTED_FIELDS"),
              (e.URL_EMPTY = "URL_EMPTY"),
              (e.NO_VARIABLE = "NO_VARIABLE"),
              (e.EXACT_PATTERN_EXISTS = "EXACT_PATTERN_EXISTS");
          })(Ue || (Ue = {}));
        const ke = (e, t) =>
          [k, z].includes(e) ||
          (t && t.properties && Object.keys(t.properties).length > 0);
        var Be = a(7301);
        const Ge = Object.keys,
          Ve = (Object.values, Object.entries),
          $e = (e) => null != e,
          je = {
            AddressInput: {
              viewerType: ["wixui.AddressInput"],
              sdkType: "$w.AddressInput",
            },
            Text: {
              viewerType: ["wysiwyg.viewer.components.WRichText"],
              sdkType: "$w.Text",
            },
            Image: {
              viewerType: ["wysiwyg.viewer.components.WPhoto", "wixui.ImageX"],
              sdkType: "$w.Image",
            },
            TextInput: {
              viewerType: ["wysiwyg.viewer.components.inputs.TextInput"],
              sdkType: "$w.TextInput",
            },
            TimePicker: {
              viewerType: ["wixui.TimePicker"],
              sdkType: "$w.TimePicker",
            },
            Button: {
              viewerType: ["wysiwyg.viewer.components.SiteButton"],
              sdkType: "$w.Button",
            },
            IconButton: {
              viewerType: [
                "wysiwyg.common.components.imagebutton.viewer.ImageButton",
              ],
              sdkType: "$w.IconButton",
            },
            RatingsDisplay: {
              viewerType: ["wixui.RatingsDisplay"],
              sdkType: "$w.RatingsDisplay",
            },
            RatingsInput: {
              viewerType: ["wixui.RatingsInput"],
              sdkType: "$w.RatingsInput",
            },
            VerticalMenu: {
              viewerType: [
                "wysiwyg.common.components.verticalmenu.viewer.VerticalMenu",
              ],
              sdkType: "$w.VerticalMenu",
            },
            Checkbox: {
              viewerType: ["wysiwyg.viewer.components.inputs.Checkbox"],
              sdkType: "$w.Checkbox",
            },
            Gallery: {
              viewerType: [
                "wysiwyg.viewer.components.MatrixGallery",
                "wysiwyg.viewer.components.SliderGallery",
                "wysiwyg.viewer.components.SlideShowGallery",
                "wysiwyg.viewer.components.PaginatedGridGallery",
                "wysiwyg.viewer.components.tpapps.TPAWidget",
              ],
              sdkType: "$w.Gallery",
            },
            Dropdown: {
              viewerType: [
                "wysiwyg.viewer.components.inputs.ComboBoxInput",
                "wixui.Dropdown",
              ],
              sdkType: "$w.Dropdown",
            },
            TextBox: {
              viewerType: ["wysiwyg.viewer.components.inputs.TextAreaInput"],
              sdkType: "$w.TextBox",
            },
            RichTextBox: {
              viewerType: ["wixui.RichTextBox"],
              sdkType: "$w.RichTextBox",
            },
            Table: {
              viewerType: ["wysiwyg.viewer.components.Grid"],
              sdkType: "$w.Table",
            },
            DatePicker: {
              viewerType: ["wysiwyg.viewer.components.inputs.DatePicker"],
              sdkType: "$w.DatePicker",
            },
            RadioButtonGroup: {
              viewerType: ["wysiwyg.viewer.components.inputs.RadioGroup"],
              sdkType: "$w.RadioButtonGroup",
            },
            UploadButton: {
              viewerType: [
                "wysiwyg.viewer.components.inputs.UploadButton",
                "wixui.FileUploaderNew",
                "wysiwyg.viewer.components.inputs.FileUploader",
              ],
              sdkType: "$w.UploadButton",
            },
            ClassicSection: {
              viewerType: ["wysiwyg.viewer.components.ClassicSection"],
              sdkType: "$w.Section",
            },
            Column: {
              viewerType: ["wysiwyg.viewer.components.Column"],
              sdkType: "$w.Column",
            },
            Video: {
              viewerType: ["wysiwyg.viewer.components.Video"],
              sdkType: "$w.Video",
            },
            VideoPlayer: {
              viewerType: ["wixui.VideoPlayer"],
              sdkType: "$w.VideoPlayer",
            },
            VideoBox: {
              viewerType: ["wysiwyg.viewer.components.MediaPlayer"],
              sdkType: "$w.VideoBox",
            },
            MusicPlayer: {
              viewerType: ["wixui.MusicPlayer"],
              sdkType: "$w.AudioPlayer",
            },
            Repeater: {
              viewerType: ["wysiwyg.viewer.components.Repeater"],
              sdkType: "$w.Repeater",
            },
            DynamicRepeater: {
              viewerType: ["wixSystemElements.DynamicRepeater"],
              sdkType: "$w.Repeater",
            },
            Pagination: {
              viewerType: ["wixui.Pagination"],
              sdkType: "$w.Pagination",
            },
            Page: {
              viewerType: ["mobile.core.components.Page"],
              sdkType: "$w.Page",
            },
            Document: {
              viewerType: ["fake-document-type"],
              sdkType: "$w.Document",
            },
            MediaContainer: {
              viewerType: ["wysiwyg.viewer.components.MediaContainer"],
              sdkType: "$w.Container",
            },
            StripColumnsContainer: {
              viewerType: ["wysiwyg.viewer.components.StripColumnsContainer"],
              sdkType: "$w.ColumnStrip",
            },
            ToggleSwitch: {
              viewerType: ["wixui.ToggleSwitch"],
              sdkType: "$w.Switch",
            },
            Slider: { viewerType: ["wixui.Slider"], sdkType: "$w.Slider" },
            RangeSlider: {
              viewerType: ["wixui.RangeSlider"],
              sdkType: "$w.RangeSlider",
            },
            StylableButton: {
              viewerType: ["wixui.StylableButton"],
              sdkType: "$w.StylableButton",
            },
            GoogleMap: {
              viewerType: ["wysiwyg.viewer.components.GoogleMap"],
              sdkType: "$w.GoogleMap",
            },
            CheckboxGroup: {
              viewerType: ["wysiwyg.viewer.components.inputs.CheckboxGroup"],
              sdkType: "$w.CheckboxGroup",
            },
            ProgressBar: {
              viewerType: ["wixui.ProgressBar"],
              sdkType: "$w.ProgressBar",
            },
            VectorImage: {
              viewerType: [
                "wysiwyg.viewer.components.VectorImage",
                "wysiwyg.viewer.components.svgshape.SvgShape",
              ],
              sdkType: "$w.VectorImage",
            },
            SelectionTags: {
              viewerType: ["wixui.SelectionTagsList"],
              sdkType: "$w.SelectionTags",
            },
            Section: {
              viewerType: ["responsive.components.Section"],
              sdkType: "$w.Section",
            },
            SignatureInput: {
              viewerType: ["wixui.SignatureInput"],
              sdkType: "$w.SignatureInput",
            },
            RefComponent: {
              viewerType: ["wysiwyg.viewer.components.RefComponent"],
              sdkType: "$w.RefComponent",
            },
            RichContent: {
              viewerType: ["wysiwyg.viewer.components.tpapps.TPAWidget"],
              sdkType: "$w.RichContent",
            },
            AppController: {
              viewerType: ["platform.components.AppController"],
              sdkType: "$w.AppController",
            },
            SlideshowRepeater: {
              viewerType: ["wixui.Slideshow"],
              sdkType: "$w.Slideshow",
            },
          },
          qe = (0, l.mapValues)(je, ({ sdkType: e }) => e),
          {
            AddressInput: ze,
            RatingsInput: We,
            TextInput: He,
            TextBox: Ye,
            RichTextBox: Ke,
            Checkbox: Je,
            DatePicker: Qe,
            RadioButtonGroup: Xe,
            Dropdown: Ze,
            UploadButton: et,
            ToggleSwitch: tt,
            Slider: rt,
            TimePicker: nt,
            CheckboxGroup: ot,
            SelectionTags: at,
            SignatureInput: it,
          } = (Ge(je).reduce((e, t) => (e.concat(je[t].viewerType), e), []),
          Ge(je)
            .map((e) => je[e].viewerType)
            .reduce((e, t) => e.concat(t), [])
            .reduce((e, t) => ((e[t.split(".").reverse()[0]] = t), e), {}),
          Ge(je).map((e) => je[e].sdkType),
          qe),
          st = [
            { type: ze, role: W },
            { type: We, role: "ratingsInputRole" },
            { type: He, role: "textInputRole" },
            { type: Ye, role: "textAreaRole" },
            { type: Ke, role: "richTextBoxRole" },
            { type: Je, role: A },
            { type: Qe, role: B },
            { type: Xe, role: G },
            { type: Ze, role: "dropdownRole" },
            { type: et, role: V },
            { type: tt, role: "toggleSwitchRole" },
            { type: rt, role: "sliderRole" },
            { type: nt, role: Y },
            { type: ot, role: "checkboxGroupRole" },
            { type: at, role: "selectionTagsRole" },
            { type: it, role: Q },
          ],
          lt = (st.map((e) => e.type), st.map((e) => e.role)),
          ct = (e) =>
            e.some((e) => {
              return (t = (0, l.get)(e, "role")), lt.includes(t);
              var t;
            }),
          dt = (e, t) =>
            ((e) => [Le, Fe].includes(e))(e) &&
            ((e) =>
              e.some(
                (e) => "save" === (0, l.get)(e, "config.events.onClick.action")
              ))(t) &&
            ct(t);
        function ut(e) {
          return (
            (ut =
              "function" == typeof Symbol && "symbol" == typeof Symbol.iterator
                ? function (e) {
                    return typeof e;
                  }
                : function (e) {
                    return e &&
                      "function" == typeof Symbol &&
                      e.constructor === Symbol &&
                      e !== Symbol.prototype
                      ? "symbol"
                      : typeof e;
                  }),
            ut(e)
          );
        }
        function pt(e) {
          var t = (function (e, t) {
            if ("object" != ut(e) || !e) return e;
            var r = e[Symbol.toPrimitive];
            if (void 0 !== r) {
              var n = r.call(e, t || "default");
              if ("object" != ut(n)) return n;
              throw new TypeError(
                "@@toPrimitive must return a primitive value."
              );
            }
            return ("string" === t ? String : Number)(e);
          })(e, "string");
          return "symbol" == ut(t) ? t : t + "";
        }
        function ft(e, t, r) {
          return (
            (t = pt(t)) in e
              ? Object.defineProperty(e, t, {
                  value: r,
                  enumerable: !0,
                  configurable: !0,
                  writable: !0,
                })
              : (e[t] = r),
            e
          );
        }
        function ht(e, t) {
          var r = Object.keys(e);
          if (Object.getOwnPropertySymbols) {
            var n = Object.getOwnPropertySymbols(e);
            t &&
              (n = n.filter(function (t) {
                return Object.getOwnPropertyDescriptor(e, t).enumerable;
              })),
              r.push.apply(r, n);
          }
          return r;
        }
        function mt(e) {
          for (var t = 1; t < arguments.length; t++) {
            var r = null != arguments[t] ? arguments[t] : {};
            t % 2
              ? ht(Object(r), !0).forEach(function (t) {
                  ft(e, t, r[t]);
                })
              : Object.getOwnPropertyDescriptors
              ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
              : ht(Object(r)).forEach(function (t) {
                  Object.defineProperty(
                    e,
                    t,
                    Object.getOwnPropertyDescriptor(r, t)
                  );
                });
          }
          return e;
        }
        function gt(e) {
          return (
            "Minified Redux error #" +
            e +
            "; visit https://redux.js.org/Errors?code=" +
            e +
            " for the full message or use the non-minified dev environment for full errors. "
          );
        }
        var yt =
            ("function" == typeof Symbol && Symbol.observable) ||
            "@@observable",
          vt = function () {
            return Math.random().toString(36).substring(7).split("").join(".");
          },
          _t = {
            INIT: "@@redux/INIT" + vt(),
            REPLACE: "@@redux/REPLACE" + vt(),
            PROBE_UNKNOWN_ACTION: function () {
              return "@@redux/PROBE_UNKNOWN_ACTION" + vt();
            },
          };
        function Et(e) {
          if ("object" != typeof e || null === e) return !1;
          for (var t = e; null !== Object.getPrototypeOf(t); )
            t = Object.getPrototypeOf(t);
          return Object.getPrototypeOf(e) === t;
        }
        function It(e, t, r) {
          var n;
          if (
            ("function" == typeof t && "function" == typeof r) ||
            ("function" == typeof r && "function" == typeof arguments[3])
          )
            throw new Error(gt(0));
          if (
            ("function" == typeof t && void 0 === r && ((r = t), (t = void 0)),
            void 0 !== r)
          ) {
            if ("function" != typeof r) throw new Error(gt(1));
            return r(It)(e, t);
          }
          if ("function" != typeof e) throw new Error(gt(2));
          var o = e,
            a = t,
            i = [],
            s = i,
            l = !1;
          function c() {
            s === i && (s = i.slice());
          }
          function d() {
            if (l) throw new Error(gt(3));
            return a;
          }
          function u(e) {
            if ("function" != typeof e) throw new Error(gt(4));
            if (l) throw new Error(gt(5));
            var t = !0;
            return (
              c(),
              s.push(e),
              function () {
                if (t) {
                  if (l) throw new Error(gt(6));
                  (t = !1), c();
                  var r = s.indexOf(e);
                  s.splice(r, 1), (i = null);
                }
              }
            );
          }
          function p(e) {
            if (!Et(e)) throw new Error(gt(7));
            if (void 0 === e.type) throw new Error(gt(8));
            if (l) throw new Error(gt(9));
            try {
              (l = !0), (a = o(a, e));
            } finally {
              l = !1;
            }
            for (var t = (i = s), r = 0; r < t.length; r++) {
              (0, t[r])();
            }
            return e;
          }
          return (
            p({ type: _t.INIT }),
            ((n = {
              dispatch: p,
              subscribe: u,
              getState: d,
              replaceReducer: function (e) {
                if ("function" != typeof e) throw new Error(gt(10));
                (o = e), p({ type: _t.REPLACE });
              },
            })[yt] = function () {
              var e,
                t = u;
              return (
                ((e = {
                  subscribe: function (e) {
                    if ("object" != typeof e || null === e)
                      throw new Error(gt(11));
                    function r() {
                      e.next && e.next(d());
                    }
                    return r(), { unsubscribe: t(r) };
                  },
                })[yt] = function () {
                  return this;
                }),
                e
              );
            }),
            n
          );
        }
        function Tt() {
          for (var e = arguments.length, t = new Array(e), r = 0; r < e; r++)
            t[r] = arguments[r];
          return 0 === t.length
            ? function (e) {
                return e;
              }
            : 1 === t.length
            ? t[0]
            : t.reduce(function (e, t) {
                return function () {
                  return e(t.apply(void 0, arguments));
                };
              });
        }
        function St() {
          for (var e = arguments.length, t = new Array(e), r = 0; r < e; r++)
            t[r] = arguments[r];
          return function (e) {
            return function () {
              var r = e.apply(void 0, arguments),
                n = function () {
                  throw new Error(gt(15));
                },
                o = {
                  getState: r.getState,
                  dispatch: function () {
                    return n.apply(void 0, arguments);
                  },
                },
                a = t.map(function (e) {
                  return e(o);
                });
              return (
                (n = Tt.apply(void 0, a)(r.dispatch)),
                mt(mt({}, r), {}, { dispatch: n })
              );
            };
          };
        }
        const Rt = {
            collectionName: null,
            readWriteType: xe,
            filter: null,
            sort: null,
            includes: null,
            nested: [],
            pageSize: 100,
            deferred: !1,
            onlyUsedFields: !1,
          },
          wt = "SET_CURRENT_RECORD",
          Pt = "UPDATE_FIELDS",
          Ct = "REFRESH_CURRENT_RECORD",
          Ot = "REFRESH_CURRENT_VIEW",
          bt = "INCREMENT_NUM_PAGES_TO_SHOW",
          Nt = "SET_DEFAULT_RECORD",
          Dt = "GO_TO_INDEX",
          At = "GO_TO_NEXT_PAGE",
          Ft = "GO_TO_PREVIOUS_PAGE",
          xt = "LOAD_PAGE",
          Lt = "GET_RECORD_BY_INDEX_RESULT",
          Mt = "CURRENT_VIEW_UPDATED",
          Ut = "REVERT_CHANGES",
          kt = "RECORD_REVERTED",
          Bt = "SAVE_RECORD",
          Gt = "SAVE_RECORD_RESULT",
          Vt = "REMOVE_CURRENT_RECORD",
          $t = "REMOVE_CURRENT_RECORD_RESULT",
          jt = "NEW_RECORD",
          qt = "NEW_RECORD_RESULT",
          zt = "REFRESH",
          Wt = "SET_USER_INPUT_OPTION_VALUES",
          Ht = { INIT: "INIT", SET_PAGINATION_DATA: "SET_PAGINATION_DATA" },
          Yt = Ht,
          Kt = (e) => {
            let {
              controllerConfig: t = {},
              connections: r = [],
              isScoped: n = !1,
              datasetType: o,
              pageOffset: a,
            } = e;
            return {
              type: Ht.INIT,
              datasetConfig: t.dataset || {},
              connections: r,
              isScoped: n,
              datasetType: o,
              pageOffset: a,
            };
          },
          Jt = (e) => ({ type: Ht.SET_PAGINATION_DATA, paginationData: e }),
          Qt = "SET_FILTER",
          Xt = "SET_SORT",
          Zt = "SET_IS_DATASET_READY",
          er = "SET_FIXED_FILTER_ITEM",
          tr = (e) => (null == e ? void 0 : e.readWriteType),
          rr = (e) => (null == e ? void 0 : e.pageSize),
          nr = tr,
          or = (e) => {
            let { error: t, payload: r } = e;
            return t ? Be.Result.Error(r) : Be.Result.Ok(r);
          },
          ar = {
            currentRecord: {
              index: void 0,
              data: void 0,
              fieldsToUpdate: void 0,
              updateSource: void 0,
            },
            lastSavedRecord: { index: void 0, data: void 0 },
            desiredIndex: void 0,
            refreshCurrentRecord: !1,
            removeCurrentRecord: !1,
            newRecordIndex: null,
            refreshCurrentView: !1,
            refreshController: !1,
            setFilterCalled: !1,
            revertChanges: !1,
            saveRecord: !1,
            defaultRecord: void 0,
            isForm: void 0,
            page: { numPagesToShow: 1, offset: 0, size: Rt.pageSize },
            schema: void 0,
            userFilterInitialData: null,
            isApplyUserInputFiltersActionBindingPresent: !1,
          },
          ir = (e) =>
            ((e, t) =>
              (0, l.inRange)(e, ur(t).offset, ur(t).offset + ur(t).size))(
              pr(e),
              e
            ),
          sr = (e) =>
            e.some(
              (e) =>
                "applyUserInputFilters" ===
                (0, l.get)(e, "config.events.onClick.action")
            ),
          lr = (e, t, r, n) => {
            const o = {
              ...e,
              currentRecord: { index: t, data: r, updateSource: n },
              desiredIndex: t,
              refreshCurrentRecord: !1,
              refreshController: !1,
            };
            return ir(o)
              ? o
              : {
                  ...o,
                  page: {
                    ...o.page,
                    offset:
                      Math.floor(o.currentRecord.index / o.page.size) *
                      o.page.size,
                    numPagesToShow: 1,
                  },
                };
          },
          cr = (e) => e.page.size,
          dr = (e) => e.currentRecord.data,
          ur = (e) => e.page,
          pr = (e) => e.currentRecord.index,
          fr = {
            reducer: function (e, t) {
              switch ((void 0 === e && (e = ar), t.type)) {
                case wt: {
                  const { recordIndex: r, record: n, updateSource: o } = t;
                  return lr(e, r, n, o);
                }
                case jt:
                  return { ...e, newRecordIndex: t.atIndex };
                case qt:
                  return or(t).fold(
                    () => ({ ...e, newRecordIndex: null }),
                    (t) => ({
                      ...lr(e, e.newRecordIndex, t),
                      newRecordIndex: null,
                    })
                  );
                case Pt: {
                  const { fieldsToUpdate: r, updateSource: n } = t;
                  return {
                    ...e,
                    currentRecord: {
                      ...e.currentRecord,
                      fieldsToUpdate: r,
                      updateSource: n,
                    },
                  };
                }
                case Dt:
                  return { ...e, desiredIndex: t.index };
                case Lt:
                  return or(t).fold(
                    () => ({
                      ...e,
                      desiredIndex: e.currentRecord.index,
                      refreshCurrentRecord: !1,
                      refreshController: !1,
                    }),
                    (t) =>
                      t.matchWith({
                        Record: (t) => {
                          let { index: r, record: n } = t;
                          return lr(e, r, n);
                        },
                        InvalidIndex: () => ({
                          ...e,
                          desiredIndex: e.currentRecord.index,
                          refreshCurrentRecord: !1,
                        }),
                        NoRecord: () => lr(e, null, null),
                      })
                  );
                case Ct:
                  return { ...e, refreshCurrentRecord: !0 };
                case Vt:
                  return { ...e, removeCurrentRecord: !0 };
                case $t:
                  return or(t).fold(
                    () => ({ ...e, removeCurrentRecord: !1 }),
                    () => ({
                      ...e,
                      removeCurrentRecord: !1,
                      refreshCurrentRecord: !0,
                    })
                  );
                case Ot:
                  return { ...e, refreshCurrentView: !0 };
                case Mt:
                  return { ...e, refreshCurrentView: !1 };
                case Ut:
                  return { ...e, revertChanges: !0 };
                case kt:
                  return { ...e, revertChanges: !1 };
                case Nt: {
                  const { record: r } = t;
                  return { ...e, defaultRecord: r };
                }
                case Yt.INIT: {
                  const { datasetConfig: r, connections: n, pageOffset: o } = t,
                    a = rr(r),
                    i = nr(r);
                  return {
                    ...e,
                    isForm: dt(i, n),
                    page: {
                      ...e.page,
                      size: a || e.page.size,
                      offset: o || e.page.offset,
                    },
                    isApplyUserInputFiltersActionBindingPresent: sr(n),
                  };
                }
                case Yt.SET_PAGINATION_DATA: {
                  const r = { ...e, page: { ...e.page, ...t.paginationData } };
                  return ir(r) ? r : { ...r, desiredIndex: r.page.offset };
                }
                case At: {
                  const t = ur(e),
                    r = cr(e),
                    n = t.offset + r,
                    o = {
                      ...e,
                      page: { ...e.page, numPagesToShow: 1, offset: n },
                    };
                  return ir(o) ? o : { ...o, desiredIndex: o.page.offset };
                }
                case Ft: {
                  const t = ur(e),
                    r = Math.max(0, t.offset - t.size),
                    n = {
                      ...e,
                      page: { ...e.page, numPagesToShow: 1, offset: r },
                    };
                  return ir(n) ? n : { ...n, desiredIndex: n.page.offset };
                }
                case xt: {
                  const { size: r } = ur(e),
                    n = {
                      ...e,
                      page: {
                        ...e.page,
                        numPagesToShow: 1,
                        offset: r * (t.pageNumber - 1),
                      },
                    };
                  return ir(n) ? n : { ...n, desiredIndex: n.page.offset };
                }
                case bt:
                  return {
                    ...e,
                    page: {
                      ...e.page,
                      numPagesToShow: e.page.numPagesToShow + 1,
                    },
                  };
                case Bt:
                  return {
                    ...e,
                    saveRecord: !0,
                    lastSavedRecord: { index: void 0, data: void 0 },
                  };
                case Gt:
                  return or(t).fold(
                    () => ({ ...e, saveRecord: !1 }),
                    (t) => ({
                      ...e,
                      saveRecord: !1,
                      lastSavedRecord: {
                        index: e.currentRecord.index,
                        data: t,
                      },
                    })
                  );
                case Qt:
                  return { ...e, setFilterCalled: !0, refreshController: !0 };
                case Xt:
                case zt:
                  return { ...e, refreshController: !0 };
                case Wt:
                  return {
                    ...e,
                    userFilterInitialData: t.userFilterInitialData,
                  };
                default:
                  return e;
              }
            },
            getPaginationData: ur,
            hasCurrentRecord: (e) => !!dr(e),
            selectDefaultDraft: (e) => ({ ...e.defaultRecord }),
            selectCurrentRecord: dr,
            selectCurrentRecordIndex: pr,
            selectDesiredRecordIndex: (e) => e.desiredIndex,
            selectFieldsToUpdate: (e) => e.currentRecord.fieldsToUpdate,
            selectLastSavedRecord: (e) => e.lastSavedRecord.data,
            selectLastSavedRecordIndex: (e) => e.lastSavedRecord.index,
            selectRefreshCurrentRecord: (e) => e.refreshCurrentRecord,
            selectRemoveCurrentRecord: (e) => e.removeCurrentRecord,
            selectRefreshController: (e) => e.refreshController,
            selectSetFilterCalled: (e) => e.setFilterCalled,
            selectRefreshCurrentView: (e) => e.refreshCurrentView,
            selectRevertChanges: (e) => e.revertChanges,
            selectSaveRecord: (e) => e.saveRecord,
            selectUpdateSource: (e) => e.currentRecord.updateSource,
            selectNewRecordIndex: (e) => e.newRecordIndex,
            isDuringSave: (e) => e.saveRecord,
            isForm: (e) => e.isForm,
            getUserFilterInitialData: (e) => e.userFilterInitialData,
            selectIsApplyUserInputFiltersActionBindingPresent: (e) =>
              e.isApplyUserInputFiltersActionBindingPresent,
          },
          hr = "dataset",
          mr = "router_dataset",
          gr = "widget",
          yr = (e) => {
            const { prop: t, fieldName: r } =
              (null == e ? void 0 : e.userInputFilter) ?? {};
            return !(!t || !r);
          },
          { Cm2: vr } = e,
          _r = ["collectionName", "readWriteType", "includes", "cursor"],
          Er = ["filter", "sort"],
          Ir = (e) => (0, l.pick)(e, _r),
          Tr = (e) => (0, l.pick)(e, Er),
          Sr = (e) => {
            let {
              datasetConfig: t,
              connections: r,
              isScoped: n,
              datasetType: o,
            } = e;
            const a = o === mr,
              i = r.some((e) => {
                let { role: t } = e;
                return t === C;
              }),
              s = n,
              l = !n,
              c = t.readWriteType === vr;
            return {
              datasetIsRouter: a,
              datasetIsMaster: i,
              datasetIsVirtual: s,
              datasetIsReal: l,
              datasetIsDeferred: Boolean(t.deferred) && !(s || i || a || c),
              dynamicPageNavComponentsShouldBeLinked: a && l,
              userFilterConnectionProps: r
                .filter((e) => {
                  let { role: t, config: r } = e;
                  return le.includes(t) && yr(r);
                })
                .map((e) => {
                  let {
                    config: { userInputFilter: t },
                    role: r,
                  } = e;
                  return { ...t, role: r };
                }),
            };
          },
          Rr = (e, t) => ({
            ...e,
            transientData: { ...e.transientData, ...t },
          }),
          wr = {
            canonicalData: Ir(Rt),
            canonicalCalculatedData: {},
            transientData: { isDatasetReady: !1, ...Tr(Rt) },
          },
          Pr = {
            reducer: function (e, t) {
              switch ((void 0 === e && (e = wr), t.type)) {
                case Yt.INIT: {
                  const {
                    datasetConfig: r,
                    connections: n,
                    isScoped: o,
                    datasetType: a,
                  } = t;
                  return {
                    ...e,
                    canonicalData: {
                      ...e.canonicalData,
                      ...Ir(t.datasetConfig),
                    },
                    canonicalCalculatedData: Sr({
                      datasetConfig: r,
                      connections: n,
                      isScoped: o,
                      datasetType: a,
                    }),
                    transientData: {
                      ...e.transientData,
                      ...Tr(t.datasetConfig),
                    },
                  };
                }
                case Qt: {
                  const { filter: r } = t;
                  return Rr(e, { filter: r });
                }
                case Xt: {
                  const { sort: r } = t;
                  return Rr(e, { sort: r });
                }
                case Zt: {
                  const { isDatasetReady: r } = t;
                  return Rr(e, { isDatasetReady: r });
                }
                case er: {
                  const { fixedFilterItem: r } = t;
                  return Rr(e, { fixedFilterItem: r });
                }
                default:
                  return e;
              }
            },
            isWriteOnly: (e) =>
              (0, l.get)(e, ["canonicalData", "readWriteType"]) === Le,
            isReadOnly: (e) =>
              (0, l.get)(e, ["canonicalData", "readWriteType"]) === xe,
            getReadWriteMode: (e) =>
              (0, l.get)(e, ["canonicalData", "readWriteType"]),
            isDatasetReady: (e) =>
              (0, l.get)(e, ["transientData", "isDatasetReady"]),
            isDatasetConfigured: (e) =>
              !!(0, l.get)(e, ["canonicalData", "collectionName"]),
            isCursorPagingRequired: (e) =>
              !!(0, l.get)(e, ["canonicalData", "cursor"]),
            isDatasetRouter: (e) => {
              let {
                canonicalCalculatedData: { datasetIsRouter: t },
              } = e;
              return t;
            },
            isDatasetMaster: (e) => {
              let {
                canonicalCalculatedData: { datasetIsMaster: t },
              } = e;
              return t;
            },
            isDatasetVirtual: (e) => {
              let {
                canonicalCalculatedData: { datasetIsVirtual: t },
              } = e;
              return t;
            },
            isDatasetReal: (e) => {
              let {
                canonicalCalculatedData: { datasetIsReal: t },
              } = e;
              return t;
            },
            isDatasetDeferred: (e) => {
              let {
                canonicalCalculatedData: { datasetIsDeferred: t },
              } = e;
              return t;
            },
            shouldLinkDynamicPageNavComponents: (e) => {
              let {
                canonicalCalculatedData: {
                  dynamicPageNavComponentsShouldBeLinked: t,
                },
              } = e;
              return t;
            },
            getUserFilterConnectionProps: (e) => {
              let {
                canonicalCalculatedData: { userFilterConnectionProps: t },
              } = e;
              return t;
            },
            getFixedFilterItem: (e) =>
              (0, l.get)(e, ["transientData", "fixedFilterItem"]),
            getFilter: (e) => (0, l.get)(e, ["transientData", "filter"]),
            getSort: (e) => (0, l.get)(e, ["transientData", "sort"]),
            getIncludes: (e) =>
              (0, l.get)(e, ["canonicalData", "includes"]) || [],
            getCollectionName: (e) =>
              (0, l.get)(e, ["canonicalData", "collectionName"]),
          },
          Cr = "NEXT_DYNAMIC_PAGE_URL_RESULT",
          Or = "PREVIOUS_DYNAMIC_PAGE_URL_RESULT",
          br = "INITIALIZE",
          Nr = (0, Be.union)(
            "DynamicPageUrlLoadState",
            {
              Empty() {},
              Loading() {},
              Loaded: (e) => {
                if (!e) throw new Error("url must exist");
                return { url: e };
              },
            },
            {
              hasUrl: (e) => () =>
                e.matchWith({
                  Empty: () => !1,
                  Loading: () => !1,
                  Loaded: () => !0,
                }),
              shouldLoadUrl: (e) => () =>
                e.matchWith({
                  Empty: () => !1,
                  Loading: () => !0,
                  Loaded: () => !1,
                }),
            }
          );
        Nr.fromUrl = (e) => (e ? Nr.Loaded(e) : Nr.Empty());
        const Dr = Nr,
          { fromUrl: Ar } = Nr,
          Fr = {
            nextDynamicPageUrl: Dr.Empty(),
            previousDynamicPageUrl: Dr.Empty(),
          },
          xr = (e) => {
            const t = ((e) => {
                const t = e.filter(
                  (e) => !!(0, l.get)(e, "config.events.onClick.action")
                );
                return new Set(
                  t.map((e) => (0, l.get)(e, "config.events.onClick.action"))
                );
              })(e),
              r = (e) => (e ? Dr.Loading() : Dr.Empty());
            return {
              nextDynamicPageUrl: r(t.has("nextDynamicPage")),
              previousDynamicPageUrl: r(t.has("previousDynamicPage")),
            };
          },
          Lr = {
            reducer: function (e, t) {
              switch ((void 0 === e && (e = Fr), t.type)) {
                case br:
                  return { ...e, ...xr(t.connections) };
                case Cr:
                  return { ...e, nextDynamicPageUrl: Dr.fromUrl(t.payload) };
                case Or:
                  return {
                    ...e,
                    previousDynamicPageUrl: Dr.fromUrl(t.payload),
                  };
                default:
                  return e;
              }
            },
            selectNextDynamicPageUrl: (e) => e.nextDynamicPageUrl,
            selectPreviousDynamicPageUrl: (e) => e.previousDynamicPageUrl,
          },
          Mr = (function (e) {
            for (var t = Object.keys(e), r = {}, n = 0; n < t.length; n++) {
              var o = t[n];
              0, "function" == typeof e[o] && (r[o] = e[o]);
            }
            var a,
              i = Object.keys(r);
            try {
              !(function (e) {
                Object.keys(e).forEach(function (t) {
                  var r = e[t];
                  if (void 0 === r(void 0, { type: _t.INIT }))
                    throw new Error(gt(12));
                  if (void 0 === r(void 0, { type: _t.PROBE_UNKNOWN_ACTION() }))
                    throw new Error(gt(13));
                });
              })(r);
            } catch (e) {
              a = e;
            }
            return function (e, t) {
              if ((void 0 === e && (e = {}), a)) throw a;
              for (var n = !1, o = {}, s = 0; s < i.length; s++) {
                var l = i[s],
                  c = r[l],
                  d = e[l],
                  u = c(d, t);
                if (void 0 === u) {
                  t && t.type;
                  throw new Error(gt(14));
                }
                (o[l] = u), (n = n || u !== d);
              }
              return (n = n || i.length !== Object.keys(e).length) ? o : e;
            };
          })({
            records: fr.reducer,
            config: Pr.reducer,
            dynamicPages: Lr.reducer,
          }),
          Ur = (e) => Pr.getCollectionName(e.config),
          kr = (e) => Pr.getFilter(e.config),
          Br = (e) => Pr.getSort(e.config),
          Gr = (e) => fr.getPaginationData(e.records),
          Vr = (e) => Pr.getReadWriteMode(e.config),
          $r = (e) => Pr.isDatasetConfigured(e.config),
          jr = (e) => Pr.isDatasetReady(e.config),
          qr = (e) => Pr.isReadOnly(e.config),
          zr = (e) => Pr.isWriteOnly(e.config),
          Wr = (e) => ((e) => fr.hasCurrentRecord(e.records))(e) && !qr(e),
          Hr = (e) => Pr.isDatasetRouter(e.config),
          Yr = (e) => Pr.isDatasetMaster(e.config),
          Kr = (e) => Pr.isDatasetVirtual(e.config),
          Jr = (e) => Pr.isDatasetReal(e.config),
          Qr = (e) => Pr.isDatasetDeferred(e.config),
          Xr = (e) => Pr.shouldLinkDynamicPageNavComponents(e.config),
          Zr = (e) => fr.selectCurrentRecord(e.records),
          en = (e) => fr.selectCurrentRecordIndex(e.records),
          tn = (e) => fr.selectDefaultDraft(e.records),
          rn = (e) => fr.selectDesiredRecordIndex(e.records),
          nn = (e) => fr.selectFieldsToUpdate(e.records),
          on = (e) => fr.selectUpdateSource(e.records),
          an = (e) => fr.selectNewRecordIndex(e.records),
          sn = (e) => Lr.selectNextDynamicPageUrl(e.dynamicPages),
          ln = (e) => Lr.selectPreviousDynamicPageUrl(e.dynamicPages),
          cn = (e) => fr.selectRefreshController(e.records),
          dn = (e) => fr.selectSetFilterCalled(e.records),
          un = (e) => fr.selectRefreshCurrentRecord(e.records),
          pn = (e) => fr.selectRefreshCurrentView(e.records),
          fn = (e) => fr.selectRemoveCurrentRecord(e.records),
          hn = (e) => fr.selectRevertChanges(e.records),
          mn = (e) => fr.selectSaveRecord(e.records),
          gn = (e) => fr.getUserFilterInitialData(e.records),
          { t8M: yn, Pz8: vn } = e;
        class _n {
          constructor(e) {
            (this._logger = e),
              (this._predicateByEventType = new _([
                [
                  Ce,
                  (e) => {
                    let { mode: t, env: r } = e;
                    return t.csr && !r.dev;
                  },
                ],
                [
                  De,
                  (e) => {
                    let { mode: t, env: r } = e;
                    return t.verbose && r.preview;
                  },
                ],
              ]));
          }
          log(e) {
            if (
              (this._shouldLogErrorBi(e) &&
                this._logger.log(e, new Oe(e.cause || e)),
              this._shouldLog(e))
            )
              return this._logger.log(e);
          }
          logError(e, t, r) {
            this.log(
              e instanceof n.DataBindingError
                ? e
                : new n.AppError(t, { cause: e, ...r })
            );
          }
          _shouldLog(e) {
            const t =
              this._predicateByEventType.find((t, r) => e instanceof r) ||
              (() => !0);
            return t(f.platform.settings);
          }
          _shouldLogErrorBi(e) {
            return (
              e instanceof n.DataBindingError &&
              !(e instanceof n.UserError) &&
              this._predicateByEventType.get(Ce)(f.platform.settings)
            );
          }
        }
        const En = (e) => (t, r) => y(t, (t) => e.log(new r({ cause: t }))),
          In = (e) => (t, r) =>
            y(
              function () {
                for (
                  var n = arguments.length, o = new Array(n), a = 0;
                  a < n;
                  a++
                )
                  o[a] = arguments[a];
                const i = t(...o);
                return e.log(new r({ data: { args: o, result: i } })), i;
              },
              (t) => {
                throw (
                  (e.log(new r({ data: { exception: t }, level: "error" })), t)
                );
              }
            ),
          Tn = (e) => (t, r) =>
            function () {
              for (
                var n = arguments.length, o = new Array(n), a = 0;
                a < n;
                a++
              )
                o[a] = arguments[a];
              if (r.startsWith("on"))
                return (
                  e.log(new De(De.types.DS_API.REGISTERED, { methodName: r })),
                  t(...o)
                );
              if (
                (e.log(
                  new De(De.types.DS_API.CALLED, { methodName: r, args: o })
                ),
                we.has(r))
              ) {
                const t = we.get(r);
                e.log(
                  new De(De.types.DS_API.DEPRECATED, {
                    methodName: r,
                    replacementMethodName: t,
                  })
                );
              }
              return v(t(...o)).then(
                (t) => (
                  e.log(
                    new De(De.types.DS_API.SUCCED, { methodName: r, result: t })
                  ),
                  t
                )
              );
            };
        class Sn extends Ce {
          constructor(e) {
            let {
              id: t,
              collectionId: r,
              collectionName: n,
              datasetId: o,
              datasetType: a,
              datasetMode: i,
              numberOfResults: s,
              filteredBy: l,
              componentType: c,
              fieldType: d,
            } = e;
            const {
              platform: {
                location: { pageId: u, pageUrl: p },
                settings: { env: h },
              },
            } = f;
            super({
              id: t,
              collectionId: r,
              collectionName: n,
              datasetId: o,
              datasetType: a,
              datasetMode: i,
              viewMode: h.name,
              pageId: u,
              pageUrl: p,
              numberOfResults: s,
              filteredBy: l,
              componentType: c,
              fieldType: d,
            });
          }
        }
        var Rn = a(9676);
        const wn = (e) => {
          let { message: t, code: r } = e;
          const n = new Error(t);
          return (n.code = r), n;
        };
        class Pn {
          constructor(e) {
            let { getRequestParams: t, httpClient: r } = e;
            (this.getRequestParams = t), (this.httpClient = r);
          }
          async _makeRequestTo(e, t) {
            const { instance: r, gridAppId: n } = this.getRequestParams();
            return (
              await this.httpClient.post(
                `/_serverless/data-binding-server/${e}`,
                t,
                {
                  params: { gridAppId: n },
                  headers: {
                    Authorization: r,
                    "Content-Type": "application/json",
                  },
                }
              )
            ).data;
          }
          async fetchBulkData(e) {
            const { recordsByCollectionId: t, recordsInfoByDataset: r } =
              await this._makeRequestTo("fetch-initial-data", e);
            return {
              recordsInfoByDataset: r.reduce((e, t) => {
                let { itemIds: r = [], totalCount: n = 0, error: o } = t;
                return [
                  ...e,
                  { itemIds: r, totalCount: n, error: o ? wn(o) : void 0 },
                ];
              }, []),
              recordsByCollectionId: Object.entries(t).reduce((e, t) => {
                let [r, n] = t;
                return {
                  ...e,
                  [r]: Object.entries(n).reduce((e, t) => {
                    let [r, n] = t;
                    return { ...e, [r]: (0, Rn.aU)(n) };
                  }, {}),
                };
              }, {}),
            };
          }
          async fetchData(e) {
            const { items: t, ...r } = await this._makeRequestTo(
              "fetch-data",
              e
            );
            return { ...r, items: t.map((e) => (0, Rn.aU)(e)) };
          }
          async remove(e) {
            return this._makeRequestTo("remove", e);
          }
          async save(e) {
            const { item: t } = await this._makeRequestTo("save", e);
            return (0, Rn.aU)(t);
          }
        }
        const Cn = ".",
          On = (e) => (0, l.head)(e.split(Cn)),
          bn = (e) => e.split(Cn),
          Nn = (e) => (0, l.isPlainObject)(e) && (0, l.has)(e, "_id"),
          Dn = (e, t) => (e !== t && Nn(e) && !Nn(t) ? e : t),
          An = function (e, t) {
            void 0 === t && (t = {});
            for (const r of e) {
              const e = t[r._id];
              t[r._id] = (0, l.mergeWith)(e, r, Dn);
            }
            return t;
          },
          Fn = (e, t) => {
            const r = t.flatMap((e) => ["fields", e]).concat("type");
            return (0, l.get)(e, r);
          },
          xn = (e, t) => (r) => {
            const n = bn(r);
            if (
              ((e, t) =>
                t.length >= 2 && Fn(e, [t[0]]) === se.FieldType.reference)(e, n)
            ) {
              const [r, ...o] = n,
                a = e && e.fields[r] ? e.fields[r].referencedCollection : null,
                i = t && a ? t[a] : null;
              return Fn(i, o);
            }
            return Fn(e, n);
          },
          Ln = (e, t) =>
            null != t && null != t.fields[e]
              ? t.fields[e].referencedCollection
              : null,
          Mn = (e) => (null != e ? e.displayField : null),
          Un = (e) => (null != e ? e.maxPageSize : void 0),
          kn = (e) => (0, l.includes)(e, Cn),
          Bn = (e) => {
            let { schema: t, defaultToDbDriverLimit: r } = e;
            const n = r ? 100 : 1e3;
            return Un(t) ?? n;
          },
          Gn = (e, t) => async (r) => {
            const { baseQuery: n, fieldName: o, schema: a } = r,
              i = ((e, t, r) => {
                const n = e.fields[t]?.queryOperators;
                return !n || n.includes(r);
              })(a, o, se.AllowedFilterOperator.ne);
            if (i) return t({ ...r, baseQuery: n.ne(o, e) });
            const s = await t(r);
            return (0, l.filter)(
              s,
              (t) => (((e) => (0, l.isObject)(e))(t) ? t[o] : t) !== e
            );
          },
          Vn = (e) => Gn("", e),
          $n = (e) => Gn(void 0, e),
          jn = async (e) => {
            let { baseQuery: t, schema: r, fieldName: n } = e;
            const o = Bn({ schema: r, defaultToDbDriverLimit: !0 }),
              { items: a } = await t.limit(o).find(),
              i = a.flatMap((e) => e[n]);
            return (0, l.uniq)(i);
          },
          qn = async (e) => {
            let { baseQuery: t, fieldName: r, schema: n } = e;
            const o = Bn({ schema: n, defaultToDbDriverLimit: !1 }),
              { items: a } = await t.limit(o).distinct(r, null);
            return a;
          },
          zn = (e) => {
            let {
              wixData: t,
              schema: r,
              sortModel: n,
              fieldName: o,
              filterModel: a,
            } = e;
            const i = ((e) => {
              let { wixData: t, schema: r, sortModel: n, fieldName: o } = e;
              const a = On(o);
              if (a) {
                var i, s;
                const e =
                    (null == (i = r.fields[a]) ? void 0 : i.sortable) ?? !0,
                  o = r.defaultSort
                    ? [{ [r.defaultSort.fieldName]: r.defaultSort.direction }]
                    : null,
                  l = (null == n ? void 0 : n.length) > 0,
                  c =
                    !(
                      (null == n ? void 0 : n.find((e) => e[a])) ||
                      (null == r || null == (s = r.defaultSort)
                        ? void 0
                        : s.fieldName) === a
                    ) && e,
                  d = t.sort().ascending(a).getSortModel();
                if (l) return c ? [...n, ...d] : n;
                if (o) return c ? [...o, ...d] : o;
                if (e) return d;
              }
              return null;
            })({ wixData: t, schema: r, sortModel: n, fieldName: o });
            return t.query(r.id).setFilterModel(a).setSortModel(i);
          },
          Wn = async (e) => {
            let { baseQuery: t, schema: r, references: n } = e;
            const o = Bn({ schema: r, defaultToDbDriverLimit: !0 }),
              { items: a } = await t.hasSome("_id", n).limit(o).find();
            return a;
          },
          Hn = async (e) => {
            let {
              baseQuery: t,
              schema: r,
              wixData: n,
              customSortExists: o,
              referencingFieldName: a,
              referencedFieldName: i,
              referencedSchema: s,
            } = e;
            const l = Bn({ schema: r, defaultToDbDriverLimit: !1 }),
              { items: c } = await t.limit(l).distinct(a, null),
              d = Vn($n(Wn)),
              u = await d({
                baseQuery: n.query(s.id),
                schema: s,
                fieldName: i,
                references: c,
              });
            return o ? c.flatMap((e) => u.filter((t) => t._id === e)) : u;
          },
          Yn = async (e) => {
            let { baseQuery: t, schema: r, fieldName: n } = e;
            const o = Bn({ schema: r, defaultToDbDriverLimit: !0 }),
              { items: a } = await t.limit(o).include(n).find();
            return a;
          },
          Kn = async (e) => {
            let {
              baseQuery: t,
              schema: r,
              referencingFieldName: n,
              referencedFieldName: o,
            } = e;
            const a = $n(Yn),
              i = await a({ baseQuery: t, schema: r, fieldName: n });
            return (0, l.uniqBy)(
              i.map((e) => e[n]).filter((e) => !["", void 0].includes(e[o])),
              "_id"
            );
          },
          Jn = async (e) => {
            var t, r;
            let {
              schema: n,
              schemas: o,
              wixData: a,
              fieldName: i,
              role: s,
              sortModel: c,
              filterModel: d,
            } = e;
            const u = zn({
                wixData: a,
                schema: n,
                fieldName: i,
                sortModel: c,
                filterModel: d,
              }),
              [p, f] = bn(i),
              h = null == (t = n.fields[p]) ? void 0 : t.referencedCollection;
            if (!h) return null;
            const m = o[h];
            if (!m) return null;
            const g = (null == c ? void 0 : c.length) > 0,
              y = (
                null == (r = n.allowedOperations)
                  ? void 0
                  : r.includes(se.DataOperation.distinct)
              )
                ? Hn
                : Kn,
              v = await y({
                baseQuery: u,
                schema: n,
                schemas: o,
                wixData: a,
                fieldName: i,
                customSortExists: g,
                referencingFieldName: p,
                referencedFieldName: f,
                referencedSchema: m,
              }),
              _ = ((e) => {
                let {
                  referencedItems: t,
                  referencedSchema: r,
                  referencedFieldName: n,
                  customSortExists: o,
                } = e;
                const a = (0, l.uniq)(t.flatMap((e) => e[n])),
                  i = r.fields[n].type;
                return o
                  ? a
                  : i === se.FieldType.number
                  ? a.sort((e, t) => e - t)
                  : a.sort();
              })({
                referencedItems: v,
                referencedSchema: m,
                referencedFieldName: f,
                customSortExists: g,
              }),
              E = ((e) => {
                let {
                  referencedItems: t,
                  referencedFieldName: r,
                  options: n,
                } = e;
                return Object.fromEntries(
                  n.map((e) => [
                    e,
                    t
                      .filter((t) =>
                        (0, l.isArray)(t[r]) ? t[r].includes(e) : t[r] === e
                      )
                      .map((e) => e._id),
                  ])
                );
              })({ referencedItems: v, options: _, referencedFieldName: f });
            return {
              fieldName: i,
              role: s,
              options: _,
              referencedItemIdsByOption: E,
            };
          },
          Qn = async (e) => {
            var t;
            let {
              schema: r,
              wixData: n,
              fieldName: o,
              role: a,
              filterModel: i,
            } = e;
            const s = {
              wixData: n,
              schema: r,
              filterModel: i,
              fieldName: o,
              role: a,
            };
            return (
              null == (t = r.allowedOperations)
                ? void 0
                : t.includes(se.DataOperation.aggregate)
            )
              ? (async (e) => {
                  let {
                    wixData: t,
                    schema: r,
                    filterModel: n,
                    fieldName: o,
                    role: a,
                  } = e;
                  const i = t.filter().setFilterModel(n),
                    { items: s } = await t
                      .aggregate(r.id)
                      .filter(i)
                      .max(o, "max")
                      .min(o, "min")
                      .run(),
                    { min: l, max: c } = s[0] ?? {};
                  return { fieldName: o, role: a, min: l, max: c };
                })(s)
              : (async (e) => {
                  let {
                    wixData: t,
                    schema: r,
                    filterModel: n,
                    fieldName: o,
                    role: a,
                  } = e;
                  const i = t.query(r.id).setFilterModel(n).limit(1),
                    [{ items: s }, { items: l }] = await Promise.all([
                      i.ascending(o).find(),
                      i.descending(o).find(),
                    ]),
                    c = s.map((e) => e[o])[0],
                    d = l.map((e) => e[o])[0];
                  return { fieldName: o, role: a, min: c, max: d };
                })(s);
          };
        class Xn {
          constructor(e) {
            let { wixData: t, wixDataSchemas: r, features: n } = e;
            (this._wixData = Zn.reduce(
              (e, r) => (
                (e[r] = function () {
                  const e = t[r](...arguments);
                  return e.catch instanceof Function
                    ? e.catch((e) => {
                        throw ao(e);
                      })
                    : e;
                }),
                e
              ),
              { ...t }
            )),
              (this._wixDataSchemas = r),
              (this._useGetForSchemaBulk = n.useGetForSchemaBulk),
              (this._usePropertyOptimizationForSchemaBulk =
                n.usePropertyOptimizationForSchemaBulk);
          }
          async fetchBulkData(e) {
            const t = await Promise.all(
              e.map((e) => {
                let {
                  collectionId: t,
                  filter: r,
                  sort: n,
                  randomSort: o,
                  offset: a,
                  cursor: i,
                  length: s,
                  includes: l,
                  uniqueFieldValues: c,
                  fieldIdsToFetch: d,
                } = e;
                return this.fetchData({
                  collectionId: t,
                  filter: r,
                  sort: n,
                  randomSort: o,
                  offset: a,
                  cursor: i,
                  length: s,
                  includes: l,
                  uniqueFieldValues: c,
                  fieldIdsToFetch: d,
                }).catch((e) => ({ error: e }));
              })
            );
            return ((e, t) =>
              t.reduce(
                (t, r, n) => {
                  let {
                    items: o,
                    nextCursor: a,
                    totalCount: i,
                    uniqueFieldValues: s,
                    error: l,
                  } = r;
                  if (l)
                    return t.recordInfosInDatasetOrder.push({ error: l }), t;
                  t.recordInfosInDatasetOrder.push({
                    itemIds: o.map((e) => {
                      let { _id: t } = e;
                      return t;
                    }),
                    totalCount: i,
                    nextCursor: a,
                  });
                  const c = e[n].collectionId,
                    d = t.recordsByCollectionId[c];
                  return (
                    (t.recordsByCollectionId[c] = An(o, d)),
                    (t.uniqueFieldValuesByCollection[c] = {
                      ...t.uniqueFieldValuesByCollection[c],
                      ...s,
                    }),
                    t
                  );
                },
                {
                  recordInfosInDatasetOrder: [],
                  recordsByCollectionId: {},
                  uniqueFieldValuesByCollection: {},
                }
              ))(e, t);
          }
          async fetchData(e) {
            let {
              collectionId: t,
              filter: r,
              sort: n,
              randomSort: o,
              offset: a = 0,
              includes: i,
              cursor: s,
              length: l,
              uniqueFieldValues: c,
              fieldIdsToFetch: d,
            } = e;
            const u = s
                ? this._wixData.fetch(t, s, l)
                : (() => {
                    let e = this._wixData
                      .query(t)
                      .setFilterModel(r)
                      .skip(a)
                      .limit(l);
                    return (
                      (e = o ? e.randomSort() : e.setSortModel(n)),
                      null == i ||
                        i.forEach((t) => {
                          e = e.include(t);
                        }),
                      d && (e = e.fields(...d)),
                      e.find()
                    );
                  })(),
              p =
                c.length > 0
                  ? this._fetchUniqueValues({ collectionId: t, fieldKeys: c })
                  : Promise.resolve({}),
              [f, h] = await Promise.all([u, p]),
              { items: m, totalCount: g, nextCursor: y } = f;
            return {
              items: m,
              nextCursor: y,
              totalCount: g || 0,
              uniqueFieldValues: h,
            };
          }
          async fetchUserFilterInitialData(e) {
            let {
              filter: t,
              sort: r,
              userFilterConnectionProps: n,
              schema: o,
              schemas: a,
            } = e;
            const i = [oe],
              s = (0, l.uniqBy)(
                n.filter((e) => {
                  let { role: t } = e;
                  return i.includes(t);
                }),
                "fieldName"
              ),
              c = (0, l.uniqWith)(
                n.filter((e) => {
                  let { role: t } = e;
                  return Re.includes(t);
                }),
                (e, t) => e.fieldName === t.fieldName
              ),
              d = await Promise.all([
                ...s.map(async (e) => {
                  let { fieldName: r, role: n } = e;
                  const a = {
                    schema: o,
                    wixData: this._wixData,
                    fieldName: r,
                    role: n,
                    filterModel: t,
                  };
                  return Qn(a);
                }),
                ...c.map(async (e) => {
                  let { fieldName: n, role: i } = e;
                  const s = kn(n),
                    l = {
                      wixData: this._wixData,
                      schema: o,
                      schemas: a,
                      fieldName: n,
                      role: i,
                      sortModel: r,
                      filterModel: t,
                    };
                  return s
                    ? Jn(l)
                    : (async (e) => {
                        var t;
                        let {
                          wixData: r,
                          schema: n,
                          fieldName: o,
                          role: a,
                          sortModel: i,
                          filterModel: s,
                        } = e;
                        const l = zn({
                            wixData: r,
                            schema: n,
                            fieldName: o,
                            sortModel: i,
                            filterModel: s,
                          }),
                          c =
                            null == (t = n.allowedOperations)
                              ? void 0
                              : t.includes(se.DataOperation.distinct),
                          d = Vn(c ? qn : $n(jn));
                        return {
                          fieldName: o,
                          role: a,
                          options: await d({
                            baseQuery: l,
                            fieldName: o,
                            schema: n,
                          }),
                        };
                      })(l);
                }),
              ]);
            return d.filter($e);
          }
          async remove(e) {
            let { collectionId: t, recordId: r } = e;
            return this._wixData.remove(t, r);
          }
          async save(e) {
            let { collectionId: t, record: r, includeReferences: n } = e;
            return this._wixData.save(t, r, { includeReferences: n });
          }
          async getSibling(e) {
            let {
              collectionName: t,
              filter: r,
              sort: n,
              fieldValues: o,
              sortFields: a,
              directionTowardSibling: i,
            } = e;
            const s = () => this._wixData.query(t).setFilterModel(r),
              {
                items: [l],
              } = await eo({
                sort: n,
                sortFields: a,
                fieldValues: o,
                baseQuery: s(),
                directionTowardSibling: i,
                createBaseQuery: s,
              }).find();
            return l;
          }
          fetchSchemas(e) {
            const t = { referencedCollectionsDepth: 1 };
            return (
              this._useGetForSchemaBulk && (t.preferGetForBulkGetSchemas = !0),
              this._usePropertyOptimizationForSchemaBulk &&
                (t.fields = [
                  "id",
                  "fields",
                  "displayField",
                  "displayName",
                  "maxPageSize",
                  "allowedOperations",
                  "defaultSort",
                  "pagingMode",
                ]),
              this._wixDataSchemas.bulkGet(e, t)
            );
          }
          createSimpleFilter(e, t) {
            return this._wixData.filter().eq(e, t).getFilterModel();
          }
          async _fetchUniqueValues(e) {
            let { collectionId: t, fieldKeys: r } = e;
            return (
              await Promise.all(
                r.map((e) => this._wixData.query(t).distinct(e))
              )
            ).reduce((e, t, n) => {
              let { _items: o } = t;
              return (e[r[n]] = o), e;
            }, {});
          }
        }
        const Zn = [
            "save",
            "remove",
            "find",
            "sort",
            "filter",
            "query",
            "fetch",
            "aggregate",
          ],
          eo = (e) => {
            let {
              sort: t,
              sortFields: r,
              directionTowardSibling: n,
              fieldValues: o,
              baseQuery: a,
              createBaseQuery: i,
            } = e;
            return to({
              sort: t,
              sortFields: r,
              directionTowardSibling: n,
              fieldValues: o,
              baseQuery: a,
              createBaseQuery: i,
            })(r.length - 1).reduce((e, t) => e.or(t));
          },
          to = (e) => {
            let {
              baseQuery: t,
              sortFields: r,
              sort: n,
              directionTowardSibling: o,
              fieldValues: a,
              createBaseQuery: i,
            } = e;
            return function e(s) {
              if (-1 === s) return [];
              const c = r[s];
              if (void 0 === a[c] && n[c] !== o) return e(s - 1);
              return [
                (0, l.flow)(ro(n, o), no(n[c], o, c, a[c], i), oo(s, r, a))(t),
                ...e(s - 1),
              ];
            };
          },
          ro = (e, t) => (r) =>
            Object.entries(e).reduce((e, r) => {
              let [n, o] = r;
              return o === t ? e.ascending(n) : e.descending(n);
            }, r),
          no = (e, t, r, n, o) => (a) =>
            e === t
              ? void 0 === n
                ? a.isNotEmpty(r)
                : a.gt(r, n)
              : a.lt(r, n).or(o().isEmpty(r)),
          oo = (e, t, r) => (n) =>
            (0, l.range)(e)
              .reduce((e, n) => e.eq(t[n], r[t[n]]), n)
              .limit(1),
          ao = (e) => {
            if (!e.stack) {
              const { message: t, code: r } =
                  "string" == typeof e
                    ? { message: e, code: "WD_VALIDATION_FAILED" }
                    : e,
                n = new Error(t);
              return (n.code = r), n;
            }
            return e;
          };
        class io {
          constructor(e) {
            s()(this, "warmupData", void 0), (this.warmupData = e);
          }
          getSchemas() {
            return this.warmupData.get("schemas");
          }
          setSchemas(e) {
            this.warmupData.set("schemas", e);
          }
          getDataStore() {
            return this.warmupData.get("dataStore");
          }
          setDataStore(e) {
            this.warmupData.set("dataStore", e);
          }
          getUserFilterInitialData(e) {
            return this.warmupData.get(`userFilterInitialData-${e}`);
          }
          setUserFilterInitialData(e, t) {
            this.warmupData.set(`userFilterInitialData-${e}`, t);
          }
        }
        class so {
          constructor(e) {
            if (e && e.config) {
              (this._collectionId = e.config.dataset.collectionName),
                (this._items = e.items),
                (this._schemas = e.schemas);
              const t = e.nextCursor || void 0,
                r = e.totalCount || 0,
                n = (e.items || []).length;
              this._datasetSize = { cursor: t, total: r, loaded: n };
            }
          }
          getSchemas() {
            return this._schemas;
          }
          getDataStore() {
            if (this._items)
              return ((e) => {
                let { items: t, datasetSize: r, collectionId: n } = e;
                return {
                  recordInfosInDatasetOrder: [
                    {
                      itemIds: t.map((e) => {
                        let { _id: t } = e;
                        return t;
                      }),
                      datasetSize: r,
                      collectionId: n,
                    },
                  ],
                  recordsByCollectionId: { [n]: An(t, {}) },
                };
              })({
                items: this._items,
                datasetSize: this._datasetSize,
                collectionId: this._collectionId,
              });
          }
          getItems() {
            return this._items;
          }
        }
        const {
            USER_SCOPE: lo,
            APPLICATION_SCOPE: co,
            SERVER_SCOPE: uo,
            CORE_SCOPE: po,
          } = n.DataBindingError.scopes,
          fo = {
            [co]: "https://cef68e5a2fd04f08a7c2a02738dbc237@sentry-next.wixpress.com/2411",
            [lo]: "https://e9289aa805f74cfabb806b3a206f4047@sentry-next.wixpress.com/10331",
            [uo]: "https://e9c9bfc492a8457e8358d001a0958cb5@sentry-next.wixpress.com/10332",
            [po]: "https://45f18e63f7064a63b07082d2bc09dfdc@sentry-next.wixpress.com/23244",
          };
        let ho = function (e, t) {
          return (r) =>
            this.mode.dev
              ? (e === Error &&
                  (this.console.error(r),
                  r.cause && this.console.error("Caused by:", r.cause)),
                null == r.run ? void 0 : r.run())
              : t(r);
        };
        class mo {
          constructor(e) {
            let {
              fedops: t,
              bi: r,
              monitor: n,
              verbose: o,
              console: a,
              platform: i,
              createPanoramaClient: s,
            } = e;
            const l = a.factory();
            if (
              ((ho = ho.bind({ mode: i.settings.mode, console: l })),
              (this._eventToHandler = this._createEventToHandler()),
              (this._fedOpsLogger = this._createFedopsLogger(t)),
              (this._bi = this._createBiLoggers({
                bi: r,
                settings: i.settings,
              })),
              (this._monitor = this._setupMonitor({ monitor: n, platform: i })),
              (this._verboseLogger = o.factory()),
              (this._console = l),
              (this._errorMonitorTags = {
                msid: i.settings.metaSiteId,
                url: (i.location.pageUrl || "").slice(0, 200),
                viewMode: i.settings.mode.name,
                renderMode: i.settings.env.name,
              }),
              !i.settings.env.editor)
            ) {
              if (!("true" === i.location.queryParams.enableTestApi)) {
                const { artifactVersion: e } = i.settings;
                if (/^\d+\.\d+\.\d+$/.test(e)) {
                  const t = {
                    artifactVersion: e,
                    componentId: "cms-viewer-app",
                    fullArtifactId: "com.wixpress.dbsm.dbsm-viewer-app",
                  };
                  (this._panoramaMonitor = s({
                    ...t,
                    sentryDsn:
                      "https://0821d2edbaaf494aa59dc98cacbcb7af@o37417.ingest.us.sentry.io/139045",
                    sentryEnvironment: i.settings.mode.name,
                  }).errorMonitor()),
                    s({
                      ...t,
                      sentryDsn:
                        "https://62f6a0a276194cb49cddd444a287aef2@sentry-next.wixpress.com/23630",
                    });
                }
              }
            }
          }
          log() {
            for (var e = arguments.length, t = new Array(e), r = 0; r < e; r++)
              t[r] = arguments[r];
            if (t.length > 1) return t.map((e) => this.log(e));
            const [n] = t,
              [, o] =
                Array.from(this._eventToHandler).find((e) => {
                  let [t] = e;
                  return t.prototype.isPrototypeOf(n);
                }) || [];
            return o
              ? o(n)
              : this._console.error("This event is not supported by logger", n);
          }
          _createEventToHandler() {
            return new Map([
              [
                Error,
                ho(Error, (e) => {
                  const {
                    scope: t,
                    cause: r,
                    options: { extra: o, ...a } = {},
                  } = e;
                  e instanceof n.UserError &&
                    (this._console.error(e),
                    r && this._console.error("Caused by:", r));
                  const i = r instanceof Error,
                    s = i ? r : e,
                    l = {
                      tags: {
                        ...a,
                        ...this._errorMonitorTags,
                        wrapperErrorMessage: i
                          ? `${e.name}: ${e.message}\n${e.stack}`.slice(0, 200)
                          : void 0,
                      },
                      contexts: { ...o, wrapperError: i ? e : void 0 },
                    };
                  var c;
                  (this._monitor[t].captureException(s, l), t === po) &&
                    (null == (c = this._panoramaMonitor) ||
                      c.reportError(s, l));
                }),
              ],
              [
                Ce,
                ho(Ce, (e) => {
                  let { event: t, type: r } = e;
                  return r === Ce.types.ERROR
                    ? this._bi.errorLogger.log(t)
                    : this._bi.logger.log(t);
                }),
              ],
              [
                be,
                ho(be, (e) => {
                  let { name: t, params: r, run: n, onStart: o, onEnd: a } = e;
                  return (
                    o(() => this._fedOpsLogger.interactionStarted(t, r)),
                    a(() => this._fedOpsLogger.interactionEnded(t, r)),
                    n()
                  );
                }),
              ],
              [
                Ne,
                ho(Ne, (e) => {
                  var t;
                  let { event: r } = e;
                  this._monitor[co].addBreadcrumb(r),
                    this._monitor[po].addBreadcrumb(r),
                    null == (t = this._panoramaMonitor) || t.addBreadcrumb(r);
                }),
              ],
              [
                De,
                (e) => {
                  let { messages: t } = e;
                  return this._verboseLogger.log(...t);
                },
              ],
              [
                Ae,
                (e) => {
                  let { message: t, level: r } = e;
                  return this._console[r](t);
                },
              ],
            ]);
          }
          _createFedopsLogger(e) {
            let {
              factory: t,
              hooks: { start: r, end: n },
            } = e;
            return t.getLoggerForWidget({
              appId: "databinding",
              appName: "databinding",
              startHook: r,
              endHook: n,
            });
          }
          _createBiLoggers(e) {
            let {
              bi: { factory: t },
              settings: { env: r },
            } = e;
            return {
              logger: t().logger({
                endpoint: r.editor ? "platform" : "platform-viewer",
              }),
              errorLogger: t().logger({ endpoint: "trg" }),
            };
          }
          _setupMonitor(e) {
            let { monitor: t, platform: r } = e;
            return Object.entries(fo).reduce((e, n) => {
              let [o, a] = n;
              return (
                (e[o] = ((e) => {
                  let { monitor: t, dsn: r, platform: n } = e;
                  const o = w(Pe),
                    a = S(o);
                  return t.createErrorMonitor({
                    dsn: r,
                    appName: Pe,
                    version: a,
                    environment: n.settings.mode.name,
                    user: { id: n.user.id },
                  });
                })({ monitor: t, dsn: a, platform: r })),
                e
              );
            }, {});
          }
        }
        const go = "dataBinding";
        class yo {
          constructor() {
            (this._recordInfosByDatasetId = {}),
              (this._recordsByCollectionId = {}),
              (this._uniqueFieldValuesByCollection = {}),
              (this._schemas = {}),
              (this._userFilterInitialData = {});
          }
          getData(e) {
            let { datasetId: t, collectionId: r, includes: n } = e;
            const o = this._recordInfosByDatasetId[t];
            return o
              ? {
                  datasetSize: o.datasetSize,
                  items: o.itemIds.map((e) =>
                    vo(this._recordsByCollectionId[r][e], this.getSchema(r), n)
                  ),
                }
              : null;
          }
          getRecord(e) {
            var t;
            let { collectionId: r, recordId: n, includes: o } = e;
            const a =
              null == (t = this._recordsByCollectionId[r]) ? void 0 : t[n];
            return a && vo(a, this.getSchema(r), o);
          }
          updateCollectionData(e) {
            let { collectionId: t, data: r } = e;
            const { [t]: n } = this._recordsByCollectionId,
              { [t]: o } = this._uniqueFieldValuesByCollection,
              { items: a, uniqueFieldValues: i } = r;
            (this._recordsByCollectionId[t] = _o(a, n)),
              (this._uniqueFieldValuesByCollection[t] = To(i, o));
          }
          getSchema(e) {
            return this._schemas[e];
          }
          updateStore(e) {
            let {
              recordsByCollectionId: t = {},
              recordInfosByDatasetId: r = {},
              uniqueFieldValuesByCollection: n = {},
            } = e;
            this._recordInfosByDatasetId = {
              ...this._recordInfosByDatasetId,
              ...r,
            };
            for (const [e, r] of Object.entries(t))
              this._recordsByCollectionId[e] = Eo(
                r,
                this._recordsByCollectionId[e]
              );
            for (const [e, t] of Object.entries(n))
              this._uniqueFieldValuesByCollection[e] = {
                ...this._uniqueFieldValuesByCollection[e],
                ...t,
              };
          }
          getStore() {
            return {
              recordInfosByDatasetId: this._recordInfosByDatasetId,
              recordsByCollectionId: this._recordsByCollectionId,
              uniqueFieldValuesByCollection:
                this._uniqueFieldValuesByCollection,
            };
          }
          hasDataset(e) {
            return Boolean(this._recordInfosByDatasetId[e]);
          }
          setUniqueFieldValues(e) {
            let { collectionId: t, fieldKey: r, data: n } = e;
            this._uniqueFieldValuesByCollection[t] = {
              ...this._uniqueFieldValuesByCollection[t],
              [r]: n,
            };
          }
          getUniqueFieldValues(e) {
            var t;
            let { collectionId: r, fieldKey: n } = e;
            return null == (t = this._uniqueFieldValuesByCollection[r])
              ? void 0
              : t[n];
          }
          updateSchemas(e) {
            for (const [t, r] of Object.entries(e))
              this._schemas[t] = { ...this._schemas[t], ...r };
          }
          getSchemas() {
            return this._schemas;
          }
          getUserFilterInitialData(e) {
            return this._userFilterInitialData[e];
          }
          setUserFilterInitialData(e, t) {
            this._userFilterInitialData[e] = t;
          }
        }
        const vo = (e, t, r) =>
            Object.entries(e).reduce((e, n) => {
              let [o, a] = n;
              return (
                ((e, t) => {
                  var r;
                  return (
                    (null == t || null == (r = t.fields) || null == (r = r[e])
                      ? void 0
                      : r.type) === se.FieldType.reference
                  );
                })(o, t) &&
                ((e, t) => !e || !e.includes(t))(r, o) &&
                Boolean(null == a ? void 0 : a._id)
                  ? (e[o] = a._id)
                  : (e[o] = a),
                e
              );
            }, {}),
          _o = function (e, t) {
            return (
              void 0 === t && (t = {}),
              e.reduce((e, t) => {
                const r = e[t._id];
                return (e[t._id] = Io(t, r)), e;
              }, t)
            );
          },
          Eo = function (e, t) {
            void 0 === t && (t = {});
            for (const [r, n] of Object.entries(e)) {
              const e = t[r];
              t[r] = Io(n, e);
            }
            return t;
          },
          Io = (e, t) => (t ? (0, l.mergeWith)(t, e, Dn) : e),
          To = function (e, t) {
            return (
              void 0 === e && (e = {}), void 0 === t && (t = {}), { ...t, ...e }
            );
          },
          So = (e) => e?.plugins?.[se.CMS_PLUGIN_ID]?.siteSort?.sort,
          Ro = async ({ datasetConfigSort: e, getSchema: t }) => {
            const r =
              e && e.length > 0
                ? e
                : ((n = await t()),
                  (So(n) || []).map(({ fieldName: e, direction: t }) => ({
                    [e]: t,
                  })));
            var n;
            return r.length > 0 ? r : null;
          },
          wo = {
            SCALE_TO_FILL: "fill",
            SCALE_TO_FIT: "fit",
            STRETCH: "stretch",
            ORIGINAL_SIZE: "original_size",
            TILE: "tile",
            TILE_HORIZONTAL: "tile_horizontal",
            TILE_VERTICAL: "tile_vertical",
            FIT_AND_TILE: "fit_and_tile",
            LEGACY_STRIP_TILE: "legacy_strip_tile",
            LEGACY_STRIP_TILE_HORIZONTAL: "legacy_strip_tile_horizontal",
            LEGACY_STRIP_TILE_VERTICAL: "legacy_strip_tile_vertical",
            LEGACY_STRIP_SCALE_TO_FILL: "legacy_strip_fill",
            LEGACY_STRIP_SCALE_TO_FIT: "legacy_strip_fit",
            LEGACY_STRIP_FIT_AND_TILE: "legacy_strip_fit_and_tile",
            LEGACY_STRIP_ORIGINAL_SIZE: "legacy_strip_original_size",
            LEGACY_ORIGINAL_SIZE: "actual_size",
            LEGACY_FIT_WIDTH: "fitWidth",
            LEGACY_FIT_HEIGHT: "fitHeight",
            LEGACY_FULL: "full",
            LEGACY_BG_FIT_AND_TILE: "legacy_tile",
            LEGACY_BG_FIT_AND_TILE_HORIZONTAL: "legacy_tile_horizontal",
            LEGACY_BG_FIT_AND_TILE_VERTICAL: "legacy_tile_vertical",
            LEGACY_BG_NORMAL: "legacy_normal",
          },
          Po = "fit",
          Co = "fill",
          Oo = "fill_focal",
          bo = "crop",
          No = "legacy_crop",
          Do = "legacy_fill",
          Ao = "center",
          Fo = "top",
          xo = "top_left",
          Lo = "top_right",
          Mo = "bottom",
          Uo = "bottom_left",
          ko = "bottom_right",
          Bo = "left",
          Go = "right",
          Vo = {
            [Ao]: { x: 0.5, y: 0.5 },
            [xo]: { x: 0, y: 0 },
            [Lo]: { x: 1, y: 0 },
            [Fo]: { x: 0.5, y: 0 },
            [Uo]: { x: 0, y: 1 },
            [ko]: { x: 1, y: 1 },
            [Mo]: { x: 0.5, y: 1 },
            [Go]: { x: 1, y: 0.5 },
            [Bo]: { x: 0, y: 0.5 },
          },
          $o = {
            center: "c",
            top: "t",
            top_left: "tl",
            top_right: "tr",
            bottom: "b",
            bottom_left: "bl",
            bottom_right: "br",
            left: "l",
            right: "r",
          },
          jo = "img",
          qo = { AUTO: "auto", CLASSIC: "classic", SUPER: "super" },
          zo = 1,
          Wo = 2,
          Ho = { radius: "0.66", amount: "1.00", threshold: "0.01" },
          Yo = 25e6,
          Ko = [1.5, 2, 4],
          Jo = {
            HIGH: { size: 196e4, quality: 90, maxUpscale: 1 },
            MEDIUM: { size: 36e4, quality: 85, maxUpscale: 1 },
            LOW: { size: 16e4, quality: 80, maxUpscale: 1.2 },
            TINY: { size: 0, quality: 80, maxUpscale: 1.4 },
          },
          Qo = "HIGH",
          Xo = "MEDIUM",
          Zo = "LOW",
          ea = "TINY",
          ta = "contrast",
          ra = "brightness",
          na = "saturation",
          oa = "hue",
          aa = "blur",
          ia = "jpg",
          sa = "jpeg",
          la = "jpe",
          ca = "png",
          da = "webp",
          ua = "gif",
          pa = "avif",
          fa = "unrecognized",
          ha = "AVIF",
          ma = "PAVIF";
        function ga(e, ...t) {
          return function (...r) {
            const n = r[r.length - 1] || {},
              o = [e[0]];
            return (
              t.forEach(function (t, a) {
                const i = Number.isInteger(t) ? r[t] : n[t];
                o.push(i, e[a + 1]);
              }),
              o.join("")
            );
          };
        }
        function ya(e) {
          return e[e.length - 1];
        }
        const va = [ca, sa, ia, la, "wix_ico_mp", "wix_mp", da, pa],
          _a = [sa, ia, la];
        function Ea(e, t, r, n) {
          if (
            (function (e) {
              return /(^https?)|(^data)|(^\/\/)/.test(e);
            })(e)
          )
            return !1;
          if (
            !(function (e, t, r) {
              return !(Ia(e) || Sa(e)) || !t || r;
            })(e, t, r)
          )
            return !1;
          const o = (function (e) {
              return va.includes(Ca(e));
            })(e),
            a = (function (e, t, r) {
              return !(!Ta(e) || (!t && !r));
            })(e, r, n);
          return o || a;
        }
        function Ia(e) {
          return Ca(e) === da;
        }
        function Ta(e) {
          return Ca(e) === ua;
        }
        function Sa(e) {
          return Ca(e) === pa;
        }
        const Ra = ["/", "\\", "?", "<", ">", "|", "\u201c", ":", '"'].map(
            encodeURIComponent
          ),
          wa = ["\\.", "\\*"];
        function Pa(e) {
          return (function (e) {
            return _a.includes(Ca(e));
          })(e)
            ? ia
            : (function (e) {
                return Ca(e) === ca;
              })(e)
            ? ca
            : Ia(e)
            ? da
            : Ta(e)
            ? ua
            : Sa(e)
            ? pa
            : fa;
        }
        function Ca(e) {
          return (
            (/[.]([^.]+)$/.exec(e) && /[.]([^.]+)$/.exec(e)[1]) ||
            ""
          ).toLowerCase();
        }
        function Oa(e, t, r, n, o) {
          let a;
          return (
            (a =
              o === Co
                ? (function (e, t, r, n) {
                    return Math.max(r / e, n / t);
                  })(e, t, r, n)
                : o === Po
                ? (function (e, t, r, n) {
                    return Math.min(r / e, n / t);
                  })(e, t, r, n)
                : 1),
            a
          );
        }
        function ba(e, t, r, n, o, a) {
          (e = e || n.width), (t = t || n.height);
          const {
            scaleFactor: i,
            width: s,
            height: l,
          } = (function (e, t, r, n, o) {
            let a,
              i = r,
              s = n;
            if (
              ((a = Oa(e, t, r, n, o)),
              o === Po && ((i = e * a), (s = t * a)),
              i && s && i * s > Yo)
            ) {
              const r = Math.sqrt(Yo / (i * s));
              (i *= r), (s *= r), (a = Oa(e, t, i, s, o));
            }
            return { scaleFactor: a, width: i, height: s };
          })(e, t, n.width * o, n.height * o, r);
          return (function (e, t, r, n, o, a, i) {
            const {
              optimizedScaleFactor: s,
              upscaleMethodValue: l,
              forceUSM: c,
            } = (function (e, t, r, n) {
              if ("auto" === n)
                return (function (e, t) {
                  const r = Fa(e, t);
                  return {
                    optimizedScaleFactor: Jo[r].maxUpscale,
                    upscaleMethodValue: zo,
                    forceUSM: !1,
                  };
                })(e, t);
              if ("super" === n)
                return (function (e) {
                  return {
                    optimizedScaleFactor: ya(Ko),
                    upscaleMethodValue: Wo,
                    forceUSM: !(Ko.includes(e) || e > ya(Ko)),
                  };
                })(r);
              return (function (e, t) {
                const r = Fa(e, t);
                return {
                  optimizedScaleFactor: Jo[r].maxUpscale,
                  upscaleMethodValue: zo,
                  forceUSM: !1,
                };
              })(e, t);
            })(e, t, a, o);
            let d = r,
              u = n;
            if (a <= s)
              return {
                width: d,
                height: u,
                scaleFactor: a,
                upscaleMethodValue: l,
                forceUSM: c,
                cssUpscaleNeeded: !1,
              };
            switch (i) {
              case Co:
                (d = r * (s / a)), (u = n * (s / a));
                break;
              case Po:
                (d = e * s), (u = t * s);
            }
            return {
              width: d,
              height: u,
              scaleFactor: s,
              upscaleMethodValue: l,
              forceUSM: c,
              cssUpscaleNeeded: !0,
            };
          })(e, t, s, l, a, i, r);
        }
        function Na(e, t, r, n) {
          const o =
            Aa(r) ||
            (function (e = Ao) {
              return Vo[e];
            })(n);
          return {
            x: Math.max(
              0,
              Math.min(e.width - t.width, o.x * e.width - t.width / 2)
            ),
            y: Math.max(
              0,
              Math.min(e.height - t.height, o.y * e.height - t.height / 2)
            ),
            width: Math.min(e.width, t.width),
            height: Math.min(e.height, t.height),
          };
        }
        function Da(e) {
          return (e.alignment && $o[e.alignment]) || $o[Ao];
        }
        function Aa(e) {
          let t;
          return (
            !e ||
              "number" != typeof e.x ||
              isNaN(e.x) ||
              "number" != typeof e.y ||
              isNaN(e.y) ||
              (t = {
                x: xa(Math.max(0, Math.min(100, e.x)) / 100, 2),
                y: xa(Math.max(0, Math.min(100, e.y)) / 100, 2),
              }),
            t
          );
        }
        function Fa(e, t) {
          const r = e * t;
          return r > Jo[Qo].size
            ? Qo
            : r > Jo[Xo].size
            ? Xo
            : r > Jo[Zo].size
            ? Zo
            : ea;
        }
        function xa(e, t) {
          const r = Math.pow(10, t || 0);
          return ((e * r) / r).toFixed(t);
        }
        function La(e) {
          return (
            (e && e.upscaleMethod && qo[e.upscaleMethod.toUpperCase()]) ||
            qo.AUTO
          );
        }
        function Ma(e, t) {
          const r = Ia(e) || Sa(e);
          return Ca(e) === ua || (r && t);
        }
        const Ua = { isMobile: !1 };
        function ka() {
          if ("undefined" != typeof window && "undefined" != typeof navigator) {
            const t =
                window.matchMedia &&
                window.matchMedia("(max-width: 767px)").matches,
              r =
                /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
                  navigator.userAgent
                );
            (e = t && r), (Ua["isMobile"] = e);
          }
          var e;
        }
        function Ba() {
          return Ua["isMobile"];
        }
        function Ga(e, t, r) {
          let n;
          switch (
            (t.crop &&
              ((n = (function (e, t) {
                const r = Math.max(
                    0,
                    Math.min(e.width, t.x + t.width) - Math.max(0, t.x)
                  ),
                  n = Math.max(
                    0,
                    Math.min(e.height, t.y + t.height) - Math.max(0, t.y)
                  );
                return r && n && (e.width !== r || e.height !== n)
                  ? {
                      x: Math.max(0, t.x),
                      y: Math.max(0, t.y),
                      width: r,
                      height: n,
                    }
                  : null;
              })(t, t.crop)),
              n &&
                ((e.src.width = n.width),
                (e.src.height = n.height),
                (e.src.isCropped = !0),
                e.parts.push($a(n)))),
            e.fittingType)
          ) {
            case wo.SCALE_TO_FIT:
            case wo.LEGACY_FIT_WIDTH:
            case wo.LEGACY_FIT_HEIGHT:
            case wo.LEGACY_FULL:
            case wo.FIT_AND_TILE:
            case wo.LEGACY_BG_FIT_AND_TILE:
            case wo.LEGACY_BG_FIT_AND_TILE_HORIZONTAL:
            case wo.LEGACY_BG_FIT_AND_TILE_VERTICAL:
            case wo.LEGACY_BG_NORMAL:
              e.parts.push(Va(e, r));
              break;
            case wo.SCALE_TO_FILL:
              e.parts.push(
                (function (e, t) {
                  const r = ba(
                      e.src.width,
                      e.src.height,
                      Co,
                      t,
                      e.devicePixelRatio,
                      e.upscaleMethod
                    ),
                    n = Aa(e.focalPoint);
                  return {
                    transformType: n ? Oo : Co,
                    width: Math.round(r.width),
                    height: Math.round(r.height),
                    alignment: Da(t),
                    focalPointX: n && n.x,
                    focalPointY: n && n.y,
                    upscale: r.scaleFactor > 1,
                    forceUSM: r.forceUSM,
                    scaleFactor: r.scaleFactor,
                    cssUpscaleNeeded: r.cssUpscaleNeeded,
                    upscaleMethodValue: r.upscaleMethodValue,
                  };
                })(e, r)
              );
              break;
            case wo.STRETCH:
              e.parts.push(
                (function (e, t) {
                  const r = Oa(
                      e.src.width,
                      e.src.height,
                      t.width,
                      t.height,
                      Co
                    ),
                    n = { ...t };
                  return (
                    (n.width = e.src.width * r),
                    (n.height = e.src.height * r),
                    Va(e, n)
                  );
                })(e, r)
              );
              break;
            case wo.TILE_HORIZONTAL:
            case wo.TILE_VERTICAL:
            case wo.TILE:
            case wo.LEGACY_ORIGINAL_SIZE:
            case wo.ORIGINAL_SIZE:
              (n = Na(e.src, r, e.focalPoint, r.alignment)),
                e.src.isCropped
                  ? (Object.assign(e.parts[0], n),
                    (e.src.width = n.width),
                    (e.src.height = n.height))
                  : e.parts.push($a(n));
              break;
            case wo.LEGACY_STRIP_TILE_HORIZONTAL:
            case wo.LEGACY_STRIP_TILE_VERTICAL:
            case wo.LEGACY_STRIP_TILE:
            case wo.LEGACY_STRIP_ORIGINAL_SIZE:
              e.parts.push(
                (function (e) {
                  return {
                    transformType: No,
                    width: Math.round(e.width),
                    height: Math.round(e.height),
                    alignment: Da(e),
                    upscale: !1,
                    forceUSM: !1,
                    scaleFactor: 1,
                    cssUpscaleNeeded: !1,
                  };
                })(r)
              );
              break;
            case wo.LEGACY_STRIP_SCALE_TO_FIT:
            case wo.LEGACY_STRIP_FIT_AND_TILE:
              e.parts.push(
                (function (e) {
                  return {
                    transformType: Po,
                    width: Math.round(e.width),
                    height: Math.round(e.height),
                    upscale: !1,
                    forceUSM: !0,
                    scaleFactor: 1,
                    cssUpscaleNeeded: !1,
                  };
                })(r)
              );
              break;
            case wo.LEGACY_STRIP_SCALE_TO_FILL:
              e.parts.push(
                (function (e) {
                  return {
                    transformType: Do,
                    width: Math.round(e.width),
                    height: Math.round(e.height),
                    alignment: Da(e),
                    upscale: !1,
                    forceUSM: !0,
                    scaleFactor: 1,
                    cssUpscaleNeeded: !1,
                  };
                })(r)
              );
          }
        }
        function Va(e, t) {
          const r = ba(
            e.src.width,
            e.src.height,
            Po,
            t,
            e.devicePixelRatio,
            e.upscaleMethod
          );
          return {
            transformType: !e.src.width || !e.src.height ? Po : Co,
            width: Math.round(r.width),
            height: Math.round(r.height),
            alignment: $o.center,
            upscale: r.scaleFactor > 1,
            forceUSM: r.forceUSM,
            scaleFactor: r.scaleFactor,
            cssUpscaleNeeded: r.cssUpscaleNeeded,
            upscaleMethodValue: r.upscaleMethodValue,
          };
        }
        function $a(e) {
          return {
            transformType: bo,
            x: Math.round(e.x),
            y: Math.round(e.y),
            width: Math.round(e.width),
            height: Math.round(e.height),
            upscale: !1,
            forceUSM: !1,
            scaleFactor: 1,
            cssUpscaleNeeded: !1,
          };
        }
        function ja(e, t) {
          (t = t || {}),
            (e.quality = (function (e, t) {
              const r = e.fileType === ca,
                n = e.fileType === ia,
                o = e.fileType === da,
                a = e.fileType === pa,
                i = n || r || o || a;
              if (i) {
                const n = ya(e.parts),
                  o = ((s = n.width), (l = n.height), Jo[Fa(s, l)].quality);
                let a =
                  t.quality && t.quality >= 5 && t.quality <= 90
                    ? t.quality
                    : o;
                return (a = r ? a + 5 : a), a;
              }
              var s, l;
              return 0;
            })(e, t)),
            (e.progressive = (function (e) {
              return !1 !== e.progressive;
            })(t)),
            (e.watermark = (function (e) {
              return e.watermark;
            })(t)),
            (e.autoEncode = t.autoEncode ?? !0),
            (e.encoding = t?.encoding),
            (e.unsharpMask = (function (e, t) {
              if (
                (function (e) {
                  const t =
                      "number" == typeof (e = e || {}).radius &&
                      !isNaN(e.radius) &&
                      e.radius >= 0.1 &&
                      e.radius <= 500,
                    r =
                      "number" == typeof e.amount &&
                      !isNaN(e.amount) &&
                      e.amount >= 0 &&
                      e.amount <= 10,
                    n =
                      "number" == typeof e.threshold &&
                      !isNaN(e.threshold) &&
                      e.threshold >= 0 &&
                      e.threshold <= 255;
                  return t && r && n;
                })(t.unsharpMask)
              )
                return {
                  radius: xa(t.unsharpMask?.radius, 2),
                  amount: xa(t.unsharpMask?.amount, 2),
                  threshold: xa(t.unsharpMask?.threshold, 2),
                };
              if (
                ("number" != typeof (r = (r = t.unsharpMask) || {}).radius ||
                  isNaN(r.radius) ||
                  0 !== r.radius ||
                  "number" != typeof r.amount ||
                  isNaN(r.amount) ||
                  0 !== r.amount ||
                  "number" != typeof r.threshold ||
                  isNaN(r.threshold) ||
                  0 !== r.threshold) &&
                (function (e) {
                  const t = ya(e.parts);
                  return (
                    !(t.scaleFactor >= 1) ||
                    t.forceUSM ||
                    t.transformType === Po
                  );
                })(e)
              )
                return Ho;
              var r;
              return;
            })(e, t)),
            (e.filters = (function (e) {
              const t = e.filters || {},
                r = {};
              qa(t[ta], -100, 100) && (r[ta] = t[ta]);
              qa(t[ra], -100, 100) && (r[ra] = t[ra]);
              qa(t[na], -100, 100) && (r[na] = t[na]);
              qa(t[oa], -180, 180) && (r[oa] = t[oa]);
              qa(t[aa], 0, 100) && (r[aa] = t[aa]);
              return r;
            })(t));
        }
        function qa(e, t, r) {
          return (
            "number" == typeof e && !isNaN(e) && 0 !== e && e >= t && e <= r
          );
        }
        function za(e, t, r, n) {
          const o = (function (e) {
              return e?.isSEOBot ?? !1;
            })(n),
            a = Pa(t.id),
            i = (function (e, t) {
              const r = /\.([^.]*)$/,
                n = new RegExp(`(${Ra.concat(wa).join("|")})`, "g");
              if (t && t.length) {
                let e = t;
                const o = t.match(r);
                return (
                  o && va.includes(o[1]) && (e = t.replace(r, "")),
                  encodeURIComponent(e).replace(n, "_")
                );
              }
              const o = e.match(/\/(.*?)$/);
              return (o ? o[1] : e).replace(r, "");
            })(t.id, t.name),
            s = o
              ? 1
              : (function (e) {
                  return Math.min(e.pixelAspectRatio || 1, 2);
                })(r),
            l = Ca(t.id),
            c = l,
            d = Ea(
              t.id,
              n?.hasAnimation,
              n?.allowAnimatedTransform,
              n?.allowFullGIFTransformation
            ),
            u = {
              fileName: i,
              fileExtension: l,
              fileType: a,
              fittingType: e,
              preferredExtension: c,
              src: {
                id: t.id,
                width: t.width,
                height: t.height,
                isCropped: !1,
                isAnimated: Ma(t.id, n?.hasAnimation),
              },
              focalPoint: {
                x: t.focalPoint && t.focalPoint.x,
                y: t.focalPoint && t.focalPoint.y,
              },
              parts: [],
              devicePixelRatio: s,
              quality: 0,
              upscaleMethod: La(n),
              progressive: !0,
              watermark: "",
              unsharpMask: {},
              filters: {},
              transformed: d,
              allowFullGIFTransformation: n?.allowFullGIFTransformation,
              isPlaceholderFlow: n?.isPlaceholderFlow,
            };
          return d && (Ga(u, t, r), ja(u, n)), u;
        }
        const Wa = ga`fit/w_${"width"},h_${"height"}`,
          Ha = ga`fill/w_${"width"},h_${"height"},al_${"alignment"}`,
          Ya = ga`fill/w_${"width"},h_${"height"},fp_${"focalPointX"}_${"focalPointY"}`,
          Ka = ga`crop/x_${"x"},y_${"y"},w_${"width"},h_${"height"}`,
          Ja = ga`crop/w_${"width"},h_${"height"},al_${"alignment"}`,
          Qa = ga`fill/w_${"width"},h_${"height"},al_${"alignment"}`,
          Xa = ga`,lg_${"upscaleMethodValue"}`,
          Za = ga`,q_${"quality"}`,
          ei = ga`,quality_auto`,
          ti = ga`,usm_${"radius"}_${"amount"}_${"threshold"}`,
          ri = ga`,bl`,
          ni = ga`,wm_${"watermark"}`,
          oi = {
            [ta]: ga`,con_${"contrast"}`,
            [ra]: ga`,br_${"brightness"}`,
            [na]: ga`,sat_${"saturation"}`,
            [oa]: ga`,hue_${"hue"}`,
            [aa]: ga`,blur_${"blur"}`,
          },
          ai = ga`,enc_auto`,
          ii = ga`,enc_avif`,
          si = ga`,enc_pavif`,
          li = ga`,pstr`,
          ci = ga`,anm_-1`;
        function di(e, t, r, n = {}, o) {
          if (
            Ea(
              t.id,
              n?.hasAnimation,
              n?.allowAnimatedTransform,
              n?.allowFullGIFTransformation
            )
          ) {
            if (Ia(t.id) || Sa(t.id)) {
              const { alignment: a, ...i } = r;
              (t.focalPoint = { x: void 0, y: void 0 }),
                delete t?.crop,
                (o = za(e, t, i, n));
            } else o = o || za(e, t, r, n);
            return (function (e) {
              const t = [];
              e.parts.forEach((e) => {
                switch (e.transformType) {
                  case bo:
                    t.push(Ka(e));
                    break;
                  case No:
                    t.push(Ja(e));
                    break;
                  case Do:
                    let r = Qa(e);
                    e.upscale && (r += Xa(e)), t.push(r);
                    break;
                  case Po:
                    let n = Wa(e);
                    e.upscale && (n += Xa(e)), t.push(n);
                    break;
                  case Co:
                    let o = Ha(e);
                    e.upscale && (o += Xa(e)), t.push(o);
                    break;
                  case Oo:
                    let a = Ya(e);
                    e.upscale && (a += Xa(e)), t.push(a);
                }
              });
              let r = t.join("/");
              if (
                (e.quality && (r += Za(e)),
                e.unsharpMask && (r += ti(e.unsharpMask)),
                e.progressive || (r += ri(e)),
                e.watermark && (r += ni(e)),
                e.filters &&
                  (r += Object.keys(e.filters)
                    .map((t) => oi[t](e.filters))
                    .join("")),
                e.fileType !== ua &&
                  (e.encoding === ha
                    ? ((r += ii(e)), (r += ei(e)))
                    : e.encoding === ma
                    ? ((r += si(e)), (r += ei(e)))
                    : e.autoEncode && (r += ai(e))),
                e.src?.isAnimated && e.transformed)
              ) {
                const t = Ta(e.src.id),
                  n = !0 === e.isPlaceholderFlow,
                  o = !0 === e.allowFullGIFTransformation;
                n ? (r += li(e)) : t && o && (r += ci(e));
              }
              return `${e.src.id}/v1/${r}/${e.fileName}.${e.preferredExtension}`;
            })(o);
          }
          return t.id;
        }
        const ui = {
          [Ao]: "50% 50%",
          [xo]: "0% 0%",
          [Lo]: "100% 0%",
          [Fo]: "50% 0%",
          [Uo]: "0% 100%",
          [ko]: "100% 100%",
          [Mo]: "50% 100%",
          [Go]: "100% 50%",
          [Bo]: "0% 50%",
        };
        Object.entries(ui).reduce((e, [t, r]) => ((e[r] = t), e), {});
        function pi(e, t, r, n) {
          if (
            (function (e, t, r) {
              return (
                r &&
                t &&
                !(function (e) {
                  return !e || !e.trim() || "none" === e.toLowerCase();
                })(t.id) &&
                Object.values(wo).includes(e)
              );
            })(e, t, r)
          ) {
            const o = (function (e, t, r) {
              const n = { ...r },
                o = Ba();
              switch (e) {
                case wo.LEGACY_BG_FIT_AND_TILE:
                case wo.LEGACY_BG_FIT_AND_TILE_HORIZONTAL:
                case wo.LEGACY_BG_FIT_AND_TILE_VERTICAL:
                case wo.LEGACY_BG_NORMAL:
                  const e = o ? 1e3 : 1920,
                    r = o ? 1e3 : 1920;
                  (n.width = Math.min(e, t.width)),
                    (n.height = Math.min(
                      r,
                      Math.round(n.width / (t.width / t.height))
                    )),
                    (n.pixelAspectRatio = 1);
              }
              return n;
            })(e, t, r);
            return { uri: di(e, t, o, n || {}, za(e, t, o, n)) };
          }
          return { uri: "" };
        }
        const fi = /^media\//i,
          hi = "undefined" != typeof window ? window.devicePixelRatio : 1,
          mi = (e, t) => {
            const r = t && t.baseHostURL;
            return r
              ? `${r}${e}`
              : ((e) =>
                  fi.test(e)
                    ? `https://static.wixstatic.com/${e}`
                    : `https://static.wixstatic.com/media/${e}`)(e);
          };
        ka();
        ka();
        const gi = {
            getScaleToFitImageURL: function (e, t, r, n, o, a) {
              const i = pi(
                wo.SCALE_TO_FIT,
                { id: e, width: t, height: r, name: a && a.name },
                {
                  width: n,
                  height: o,
                  htmlTag: jo,
                  alignment: Ao,
                  pixelAspectRatio: a?.devicePixelRatio ?? hi,
                },
                a
              );
              return mi(i.uri, a);
            },
            getScaleToFillImageURL: function (e, t, r, n, o, a) {
              const i = pi(
                wo.SCALE_TO_FILL,
                {
                  id: e,
                  width: t,
                  height: r,
                  name: a && a.name,
                  focalPoint: {
                    x: a && a.focalPoint && a.focalPoint.x,
                    y: a && a.focalPoint && a.focalPoint.y,
                  },
                },
                {
                  width: n,
                  height: o,
                  htmlTag: jo,
                  alignment: Ao,
                  pixelAspectRatio: a?.devicePixelRatio ?? hi,
                },
                a
              );
              return mi(i.uri, a);
            },
            getCropImageURL: function (e, t, r, n, o, a, i, s, l, c) {
              const d = pi(
                wo.SCALE_TO_FILL,
                {
                  id: e,
                  width: t,
                  height: r,
                  name: c && c.name,
                  crop: { x: n, y: o, width: a, height: i },
                },
                {
                  width: s,
                  height: l,
                  htmlTag: jo,
                  alignment: Ao,
                  pixelAspectRatio: c?.devicePixelRatio ?? hi,
                },
                c
              );
              return mi(d.uri, c);
            },
          },
          yi = "tpa/";
        var vi = a(2523),
          _i = a.n(vi);
        const Ei = function (e, t, r) {
            return (
              void 0 === r && (r = []),
              e(t)
                ? [{ path: (0, l.clone)(r), filterExpression: t }]
                : ((n = t),
                  Array.isArray(n) || (0, l.isPlainObject)(n)
                    ? (0, l.flatMap)(t, (t, n) => Ei(e, t, r.concat(n)))
                    : [])
            );
            var n;
          },
          Ii = (e) => (t) =>
            t.reduce((e, t) => {
              let { path: r, filterExpression: n } = t;
              return ((e, t, r) => (0, l.set)(e, t, r))(e, r, n);
            }, (0, l.cloneDeep)(e)),
          Ti = (e, t, r) => {
            const n = ((e, t) =>
              _i()(
                Be.Maybe,
                t.map((t) => {
                  let { path: r, filterExpression: n } = t;
                  return e(n).map((e) => ({ path: r, filterExpression: e }));
                })
              ))(t, Ei(e, r));
            return n.map(Ii(r));
          },
          Si = () => () =>
            Be.Maybe.fromNullable(f.platform.user).map((e) => {
              let { id: t, loggedIn: r } = e;
              return r ? t : null;
            }),
          Ri = (e) => (t) => {
            let { filterId: r } = t;
            return Be.Maybe.fromNullable(e(r)).chain((e) => {
              let t,
                { masterDataset: r, fieldName: n } = e;
              try {
                t = r.api.getCurrentItem();
              } catch {}
              return Be.Maybe.fromNullable(t).map((e) => {
                const t = (0, l.get)(e, n);
                return void 0 === t ? null : t;
              });
            });
          },
          wi = (e) =>
            Ci(e)
              .chain((e) => {
                let [t, r] = e;
                return "$not" === t && (0, l.isArray)(r)
                  ? Pi({ positive: !1, filterExpression: r[0] })
                  : Be.Maybe.Nothing();
              })
              .orElse(() => Pi({ positive: !0, filterExpression: e })),
          Pi = (e) => {
            let { positive: t, filterExpression: r } = e;
            return Ci(r).chain((e) => {
              let [r, n] = e;
              return Ci(n).map((e) => {
                let [n, o] = e;
                return { field: r, condition: n, value: o, positive: t };
              });
            });
          },
          Ci = (e) => {
            if (!(0, l.isPlainObject)(e)) return Be.Maybe.Nothing();
            const t = (0, l.entries)(e)[0];
            return Be.Maybe.fromNullable(t);
          },
          { stringArray: Oi, number: bi } = se.FieldType,
          Ni = (e, t) => (0, l.get)(e, t),
          Di = (e) => {
            let { previousRecord: t, currentRecord: r, fieldName: n } = e;
            return !(0, l.isEqual)(Ni(t, n), Ni(r, n));
          },
          Ai = (e) =>
            null == e || "function" != typeof e.toString
              ? ""
              : Array.isArray(e)
              ? e.join(", ")
              : e.toString(),
          Fi = (e) => /^\d{2}:\d{2}:\d{2}\.\d{3}$/.test(e),
          xi = (e) => e instanceof Date && !isNaN(e),
          Li = (e) => {
            let { time: t, date: r } = e;
            const [n, o] = t.split(":");
            return (
              r.setHours(n),
              r.setMinutes(o),
              r.setSeconds(0),
              r.setMilliseconds(0),
              r
            );
          },
          Mi = (e) => `${e.toTimeString().split(" ")[0]}.000`,
          Ui = (e) => {
            const t = new Date(e);
            return xi(t)
              ? t
              : (() => {
                  const e = new Date();
                  return (
                    e.setHours(0),
                    e.setMinutes(0),
                    e.setSeconds(0),
                    e.setMilliseconds(0),
                    e
                  );
                })();
          },
          ki = (e) => String(e).padStart(2, "0"),
          Bi = (e) =>
            [e.getFullYear(), ki(e.getMonth() + 1), ki(e.getDate())].join("-"),
          Gi = "datetime",
          Vi = (e) => {
            let { value: t, formatter: r, fieldType: n, format: o } = e;
            if (o.type === Gi) {
              const e = n === se.FieldType.date,
                a = ((e, t) => {
                  switch (t) {
                    case se.FieldType.date:
                      return new Date(e);
                    case se.FieldType.time:
                      return new Date(`1970-01-01T${e}`);
                    default:
                      return e;
                  }
                })(t, n);
              return xi(a)
                ? r
                  ? r.formatDateTime(a, o.params.dateFormat, {
                      timeZone: e ? "UTC" : void 0,
                    })
                  : e && "string" == typeof t
                  ? t
                  : ""
                : t;
            }
            return t;
          },
          { mediaGallery: $i, address: ji, date: qi } = se.FieldType,
          zi = (e) => {
            let {
              value: t,
              fieldType: r,
              role: n,
              componentIsInput: o,
              propPath: a,
              format: i,
              utils: { formatter: s } = {},
            } = e;
            const c = [
              {
                converter: (e) => {
                  let { formatted: t } = e;
                  return t;
                },
                condition: Boolean(t && r === ji && n !== W),
              },
              {
                converter: Ai,
                condition: Boolean(
                  (n === b && r !== se.FieldType.color) ||
                    (!o &&
                      r !== se.FieldType.boolean &&
                      r !== se.FieldType.color &&
                      ![L, x, K, X].includes(n))
                ),
              },
              {
                converter: (e) =>
                  ((e) => {
                    let { value: t } = e;
                    const {
                        platform: {
                          utils: { media: r },
                        },
                      } = f,
                      n = r.parseMediaItemUri(t);
                    if (n.error) return t;
                    switch (n.type) {
                      case r.types.IMAGE:
                        return r.getScaleToFillImageURL(
                          n.mediaId,
                          n.width,
                          n.height,
                          n.width,
                          n.height,
                          { name: n.title }
                        );
                      case r.types.VIDEO:
                        return `https://video.wixstatic.com/video/${n.mediaId}/file`;
                      case r.types.AUDIO:
                        return `https://static.wixstatic.com/mp3/${n.mediaId}`;
                      default:
                        return t;
                    }
                  })({ value: e }),
                condition: Boolean("link" === a && n !== H),
              },
              { converter: () => [], condition: Boolean(!t && r === $i) },
              { converter: Mi, condition: Boolean(n === Y && xi(t)) },
              {
                converter: (e) => {
                  const t = new Date(e);
                  return null !== e && xi(t)
                    ? t
                    : "" === e || null === e
                    ? void 0
                    : e;
                },
                condition: Boolean(n === B && r === qi),
              },
            ]
              .filter((e) => {
                let { condition: t } = e;
                return t;
              })
              .map((e) => {
                let { converter: t } = e;
                return t;
              });
            return (0, l.flow)([
              (e) =>
                ((e) => {
                  let { value: t, formatter: r, fieldType: n, format: o } = e;
                  return o
                    ? Vi({ value: t, formatter: r, fieldType: n, format: o })
                    : t;
                })({ value: e, formatter: s, fieldType: r, format: i }),
              ...c,
            ])(t);
          };
        var Wi = function (e) {
            var t = (function (e) {
              var t = 0;
              if (void 0 === e || 0 === e.length) return t;
              for (var r = 0; r < e.length; r++) {
                (t = (t << 5) - t + e.charCodeAt(r)), (t |= 0);
              }
              return (
                (t *= Math.sign(t)),
                (t = Math.sqrt(t)),
                (t = Math.floor(1e6 * (t - Math.floor(t))))
              );
            })(e);
            return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(
              /[xy]/g,
              function (e, r) {
                var n = Math.ceil(t / (r + 1)) % 16;
                return ("x" === e ? n : (3 & n) | 8).toString(16);
              }
            );
          },
          Hi = function (e) {
            return (
              void 0 === e && (e = ""),
              e
                ? e
                    .toString()
                    .toLowerCase()
                    .replace(/\s+/g, "-")
                    .replace(/[^\w\-\.]+/g, "")
                    .replace(/\-\-+/g, "-")
                    .replace(/^-+/, "")
                    .replace(/-+$/, "")
                : ""
            );
          };
        function Yi(e, t) {
          var r = Object.keys(e);
          if (Object.getOwnPropertySymbols) {
            var n = Object.getOwnPropertySymbols(e);
            t &&
              (n = n.filter(function (t) {
                return Object.getOwnPropertyDescriptor(e, t).enumerable;
              })),
              r.push.apply(r, n);
          }
          return r;
        }
        function Ki(e) {
          for (var t = 1; t < arguments.length; t++) {
            var r = null != arguments[t] ? arguments[t] : {};
            t % 2
              ? Yi(Object(r), !0).forEach(function (t) {
                  Ji(e, t, r[t]);
                })
              : Object.getOwnPropertyDescriptors
              ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
              : Yi(Object(r)).forEach(function (t) {
                  Object.defineProperty(
                    e,
                    t,
                    Object.getOwnPropertyDescriptor(r, t)
                  );
                });
          }
          return e;
        }
        function Ji(e, t, r) {
          var n;
          return (
            (t =
              "symbol" ==
              typeof (n = (function (e, t) {
                if ("object" != typeof e || !e) return e;
                var r = e[Symbol.toPrimitive];
                if (void 0 !== r) {
                  var n = r.call(e, t || "default");
                  if ("object" != typeof n) return n;
                  throw new TypeError(
                    "@@toPrimitive must return a primitive value."
                  );
                }
                return ("string" === t ? String : Number)(e);
              })(t, "string"))
                ? n
                : String(n)) in e
              ? Object.defineProperty(e, t, {
                  value: r,
                  enumerable: !0,
                  configurable: !0,
                  writable: !0,
                })
              : (e[t] = r),
            e
          );
        }
        var Qi = function (e, t) {
            return e && "object" == typeof e
              ? "direct" === e.type
                ? Ki(Ki({}, e), {}, { type: "web" })
                : { type: "wix", data: e }
              : "string" == typeof e
              ? { type: "web", url: e, target: t, text: e }
              : { target: "_blank", type: "none" };
          },
          Xi = function (e) {
            void 0 === e && (e = {});
            var t = { link: e.url };
            return e.url && (t.target = e.target), t;
          },
          Zi = function (e) {
            return null !== /^(wix:)?(image|video)(:\/\/)/.exec(e);
          },
          es = function (e) {
            return Zi(e) ? e.split("/")[3] : e;
          },
          ts = function (e) {
            try {
              return Zi(e)
                ? e.split("/")[4].split("#").slice(0, -1).join("#")
                : "_.jpg";
            } catch (e) {
              return "_.jpg";
            }
          },
          rs = function (e, t) {
            return (
              "wix:image://v1/" +
              (e || Hi(t.name)) +
              "/" +
              Hi(t.fileName || t.name) +
              "#originWidth=" +
              t.width +
              "&originHeight=" +
              t.height
            );
          },
          ns = function (e, t) {
            return (
              "wix:video://v1/" +
              (e || Hi(t.name)) +
              "/" +
              Hi(t.fileName || t.name) +
              "#posterUri=" +
              t.posters[0].url +
              "&posterWidth=" +
              t.width +
              "&posterHeight=" +
              t.height
            );
          },
          os = function (e) {
            var t = {},
              r = !1;
            try {
              var n = /\/\d*_\d*\//.exec(e);
              if (n && n[0] && n[0].length > 0) {
                var o = n[0]
                    .replace(/\//g, "")
                    .split("_")
                    .map(function (e) {
                      return Number(e);
                    }),
                  a = o[0],
                  i = o[1];
                a > 0 &&
                  i > 0 &&
                  ((r = !0), (t = { originWidth: a, originHeight: i }));
              }
            } catch (e) {
              r = !1;
            }
            if (!r)
              try {
                var s = /wm_(.*)\//.exec(e);
                if (s && s[0] && s[0].length > 0) {
                  var l = s[1];
                  l.length > 0 && (t.watermark = l);
                }
              } catch (e) {
                r = !1;
              }
            if (!r)
              try {
                e.split("#")
                  .pop()
                  .split("&")
                  .map(function (e) {
                    return e.split("=");
                  })
                  .forEach(function (e) {
                    t[e[0]] = isNaN(Number(e[1])) ? String(e[1]) : Number(e[1]);
                  });
              } catch (e) {
                r = !1;
              }
            return t;
          },
          as = function (e, t) {
            return (
              void 0 === t && (t = 0),
              (function (e) {
                return !!(e.src || (e.type && e.html));
              })(e)
                ? (function (e, t) {
                    var r,
                      n,
                      o,
                      a = os(e.src);
                    "video" ===
                      (null == (r = e.type) ? void 0 : r.toLowerCase()) &&
                      ((null != (n = e.src) && n.includes("youtube")) ||
                        (null != (o = e.src) && o.includes("vimeo"))) &&
                      ((a.originWidth = 1920), (a.originHeight = 1080)),
                      (a.width =
                        e.width ||
                        a.originWidth ||
                        a.originalWidth ||
                        a.posterWidth ||
                        1),
                      (a.height =
                        e.height ||
                        a.originHeight ||
                        a.originalHeight ||
                        a.posterHeight ||
                        1);
                    var i,
                      s = e.settings && e.settings.focalPoint,
                      l = a.watermark,
                      c = e.imageToken || e.token || a.token,
                      d = (e.type || "image").toLowerCase(),
                      u = Ki(
                        {
                          itemId:
                            Hi(e.slug) ||
                            (Hi(e.title || e.id) || Wi(e.src || e.html || t)) +
                              "_" +
                              t,
                          mediaUrl: es(e.src),
                          metaData: Object.assign(
                            Ki(
                              {
                                type: d,
                                alt: e.alt || "",
                                title: e.title || "",
                                description: e.description || "",
                                name: ts(e.src),
                                fileName: ts(e.src),
                                link: Qi(e.link, e.target),
                                width: a.width,
                                height: a.height,
                                sourceName: "private",
                              },
                              "customButtonText" in e && {
                                customButtonText: e.customButtonText,
                              }
                            ),
                            s ? { focalPoint: s } : {},
                            l ? { watermarkStr: l } : {}
                          ),
                          orderIndex: t,
                        },
                        c && { token: c }
                      );
                    if ("text" === d) {
                      var p = e.style;
                      (u.metaData.height = a.height || 500),
                        (u.metaData.width = a.width || 500 * p.layoutRatio),
                        (u.metaData.textStyle = {
                          width: u.metaData.width,
                          height: u.metaData.height,
                          backgroundColor: p.fillColor,
                        }),
                        (u.metaData.html = u.editorHtml = e.html);
                    }
                    if ("video" === d) {
                      var f = {};
                      e.thumbnail && (f = os(e.thumbnail));
                      var h =
                        ((i = es(e.thumbnail)),
                        null !== /^.*\.(jpeg|jpg|webp|png|jpe).*$/.exec(i)
                          ? es(e.thumbnail)
                          : a.posterUri);
                      (u.metaData.posters = [
                        {
                          url: h,
                          width: f.width || a.width,
                          height: f.height || a.height,
                        },
                      ]),
                        (u.isExternal = 0 === e.src.indexOf("http")),
                        u.isExternal || Zi(e.src)
                          ? ((u.metaData.source =
                              e.src.indexOf("youtube.com") > 0
                                ? "youtube"
                                : e.src.indexOf("vimeo.com") > 0
                                ? "vimeo"
                                : "wix"),
                            (u.metaData.videoUrl = e.src))
                          : (u.metaData.qualities = [
                              {
                                width: a.width,
                                height: a.height,
                                quality: a.height + "p",
                                formats: [
                                  Zi(e.src)
                                    ? "wix"
                                    : e.src
                                        .split(/#|\?/)[0]
                                        .split(".")
                                        .pop()
                                        .trim(),
                                ],
                              },
                            ]);
                    }
                    return u;
                  })(e, t)
                : (function (e, t) {
                    return {
                      itemId: Wi(t + "_" + (e.uri || e.alt || t)),
                      mediaUrl: e.uri || "",
                      metaData: {
                        height: e.height || 1,
                        lastModified: Date.now(),
                        link: Qi(e.link, e.target),
                        title: e.title || "",
                        description: e.description || "",
                        alt: e.alt || "",
                        sourceName: "private",
                        tags: [],
                        width: e.width || 1,
                      },
                      orderIndex: t,
                    };
                  })(e, t)
            );
          },
          is = function (e, t) {
            return (
              void 0 === e && (e = {}),
              void 0 === t && (t = !0),
              t
                ? (function (e) {
                    void 0 === e && (e = {});
                    var t = e.metaData || e.metadata || {},
                      r = Xi(t.link) || {},
                      n = Ki({ type: t.type || "image", slug: e.itemId }, r),
                      o = n.type.toLowerCase();
                    if ("text" === o) {
                      var a = t.testStyle || {};
                      Object.assign(n, {
                        html: t.html,
                        style: {
                          width: a.width,
                          height: a.height,
                          bgColor: a.backgroundColor,
                        },
                      });
                    } else
                      Object.assign(n, {
                        title: t.title,
                        description: t.description,
                        alt: t.alt,
                      }),
                        "image" === o
                          ? Object.assign(
                              n,
                              Ki(
                                Ki(
                                  {
                                    src: rs(e.mediaUrl, t),
                                    settings: Object.assign(
                                      {},
                                      t.focalPoint
                                        ? { focalPoint: t.focalPoint }
                                        : {}
                                    ),
                                  },
                                  "imageToken" in e && {
                                    imageToken: e.imageToken,
                                  }
                                ),
                                "token" in e && { token: e.token }
                              )
                            )
                          : "video" === o &&
                            Object.assign(n, {
                              src: ns(e.mediaUrl, t),
                              thumbnail: t.posters[0].url,
                            });
                    return n;
                  })(e)
                : ((n = (r = e).metaData || r.metadata || {}),
                  (o = Xi(n.link) || {}),
                  Ki(
                    {
                      uri: r.mediaUrl,
                      description: n.description,
                      alt: n.alt,
                      title: n.title,
                      height: n.height,
                      width: n.width,
                    },
                    o
                  ))
            );
            var r, n, o;
          };
        const { mediaGallery: ss, documentArray: ls } = se.FieldType,
          cs = (e) => {
            let { value: t, currentValue: r = [], fieldType: n } = e;
            switch (n) {
              case ss:
                return [
                  ...r,
                  ...t.map((e) => {
                    let { fileUrl: t, url: r } = e;
                    return ((e) => {
                      let { uploadedFileUrl: t } = e;
                      const {
                          platform: {
                            utils: { media: r },
                          },
                        } = f,
                        n = r.parseMediaItemUri(t),
                        o = r.createMediaItemUri(n).item,
                        a = as({ ...n, src: o });
                      return is(a);
                    })({ uploadedFileUrl: t || r });
                  }),
                ];
              case ls:
                return [
                  ...r,
                  ...t.map((e) => {
                    let { fileUrl: t, url: r } = e;
                    return t || r;
                  }),
                ];
              default:
                return t[0].fileUrl || t[0].url;
            }
          },
          { reference: ds, dateTime: us, date: ps } = se.FieldType,
          fs = (e) => {
            let {
              value: t,
              currentValue: r,
              fieldType: n,
              fieldName: o,
              role: a,
              utils: { referenceFetcher: i } = {},
            } = e;
            const s = [
              { converter: (e) => i(e, o), condition: Boolean(n === ds) },
              {
                converter: (e) =>
                  ((e, t) => {
                    const r = {},
                      n = {};
                    if (Fi(e)) (r.time = e), (r.date = new Date());
                    else {
                      const t = Ui(e);
                      (r.date = t), (r.time = Mi(t));
                    }
                    return (
                      Fi(t) ? (n.time = t) : (n.date = Ui(t)),
                      Li({ ...r, ...n })
                    );
                  })(r, e),
                condition: Boolean(n === us && [B, Y, G].includes(a)),
              },
              { converter: Bi, condition: Boolean(n === ps && a === B) },
              {
                converter: (e) =>
                  cs({ value: e, currentValue: r, fieldType: n }),
                condition: Boolean(a === V),
              },
            ]
              .filter((e) => {
                let { condition: t } = e;
                return t;
              })
              .map((e) => {
                let { converter: t } = e;
                return t;
              });
            return (0, l.flow)(s)(t);
          },
          hs = (e, t) =>
            t()
              .fold(
                () => [],
                (e) =>
                  Ge(e.fields).filter(
                    (t) => e.fields[t].type === se.FieldType.boolean
                  )
              )
              .reduce((e, t) => (void 0 === e[t] && (e[t] = !1), e), { ...e }),
          ms = (e) => {
            let {
              expression: t,
              record: r,
              prop: o,
              role: a,
              componentIsInput: i,
              logger: s,
              getSchema: l,
            } = e;
            try {
              const { type: e, value: s } = n.dataExpression.evaluate({
                  expression: t,
                  variables: hs(r, l),
                }),
                c = "$text" === o ? ("htmlString" === e ? "html" : "text") : o;
              return {
                value: zi({
                  value: s,
                  role: a,
                  componentIsInput: i,
                  propPath: c,
                }),
                propPath: c,
              };
            } catch (e) {
              return (
                s.log(`Failed to evaluate expression: ${e}`),
                { propPath: "$text" === o ? "text" : o, value: "", isError: !0 }
              );
            }
          },
          gs = (e) => {
            let { recordStore: t } = e;
            return t().fold(
              () => null,
              (e) => e.isCursorPaging()
            );
          },
          ys = (e) => {
            let { state: t } = e;
            const { size: r } = Gr(t);
            return r;
          },
          vs = (e) => {
            let { state: t } = e;
            const { offset: r } = Gr(t);
            return r;
          },
          _s = (e) => {
            let { state: t } = e;
            const { size: r, numPagesToShow: n } = Gr(t);
            return r * n;
          },
          Es = (e) => {
            let { state: t } = e;
            const r = en(t);
            return null == r ? null : r;
          },
          Is = (e) => {
            let { state: t } = e;
            if (null == Es({ state: t })) return null;
            const { features: r } = f;
            if (r.newCurrentPageIndex) {
              const { size: e, offset: r } = Gr(t);
              return r / e + 1;
            }
            const { size: n, offset: o, numPagesToShow: a } = Gr(t);
            return o / n + a;
          },
          Ts = (e) => {
            let { recordStore: t } = e;
            return t().fold(
              () => null,
              (e) => e.getDatasetSize()
            );
          },
          Ss = (e) => {
            let { state: t, recordStore: r } = e;
            const n = Ts({ recordStore: r });
            return n ? Math.ceil(n.total / ys({ state: t })) : null;
          },
          Rs = (e) => {
            let { recordStore: t } = e;
            return t().fold(
              () => !1,
              (e) => {
                const t = e.getDatasetSize();
                return e.isCursorPaging() && !(null == t || !t.cursor);
              }
            );
          },
          ws = (e) => {
            let { state: t, recordStore: r } = e;
            if (Rs({ recordStore: r })) return !0;
            const n = Ts({ recordStore: r });
            if (!n) return !1;
            return vs({ state: t }) + _s({ state: t }) < n.total;
          },
          Ps = (e) => {
            let { state: t } = e;
            const r = Es({ state: t });
            return null != r && r > 0;
          },
          Cs = (e) => {
            let { state: t, recordStore: r } = e;
            if (Rs({ recordStore: r })) return !0;
            const n = Ts({ recordStore: r });
            if (!n) return !1;
            const o = Es({ state: t });
            return null != o && o < n.total - 1;
          },
          Os = (e) => {
            let { state: t } = e;
            const { offset: r } = Gr(t);
            return r > 0;
          },
          bs = (e) => {
            let { state: t, recordStore: r } = e;
            if (Rs({ recordStore: r })) return !0;
            const n = Ts({ recordStore: r });
            if (!n) return !1;
            const { offset: o, size: a } = Gr(t);
            return o + a < n.total;
          },
          Ns = async (e) => {
            let { index: t, recordStore: r } = e;
            await r().fold(
              () => {},
              (e) => e.getRecords(t, 1)
            );
          },
          { Checkbox: Ds, Dropdown: As } = qe,
          Fs = (e) => (e.type === Ds ? "checked" : "value"),
          xs = (e) =>
            void 0 === e || "" === e || (Array.isArray(e) && 0 === e.length),
          Ls = (e) => {
            let {
              component: t,
              connectionConfig: r,
              currentRecord: o,
              previousRecord: a,
              getFieldType: i,
              getSchema: s,
              formatter: l,
              modeIsLivePreview: c,
              logger: d,
              recordStore: u,
              actions: p,
            } = e;
            const { role: f, isInput: h } = t,
              { properties: m = {}, totalCount: g, expressions: y = {} } = r,
              v = {};
            if (g && !p.isCursorPaging()) {
              var _;
              const e = null == (_ = Ts({ recordStore: u })) ? void 0 : _.total;
              if ("number" == typeof e) {
                const r = zi({ value: e, role: f });
                t.setValue(r, { propPath: g.prop });
              }
            }
            o &&
              (Ve(y).forEach((e) => {
                let [r, { expression: n }] = e;
                const {
                  value: a,
                  propPath: i,
                  isError: l,
                } = ms({
                  expression: n,
                  record: o,
                  prop: r,
                  role: f,
                  componentIsInput: h,
                  logger: d,
                  getSchema: s,
                });
                (v[i] = a),
                  (c && (xs(a) || l)) || t.setValue(a, { propPath: i });
              }),
              Ve(m).forEach((e) => {
                let [r, s] = e;
                try {
                  const { fieldName: e, format: n } = s,
                    d = i(e).getOrElse(void 0),
                    u = zi({
                      value: Ni(o, e),
                      role: f,
                      componentIsInput: h,
                      fieldType: d,
                      propPath: r,
                      format: n,
                      utils: { formatter: l },
                    });
                  if (
                    ((v[r] = u),
                    ((e) => {
                      let {
                        previousRecord: t,
                        currentRecord: r,
                        fieldName: n,
                      } = e;
                      return (
                        ((e) => !e)(t) ||
                        Di({
                          previousRecord: t,
                          currentRecord: r,
                          fieldName: n,
                        })
                      );
                    })({ currentRecord: o, previousRecord: a, fieldName: e }))
                  ) {
                    if (c && xs(u)) return;
                    t.setValue(u, { propPath: r, fieldType: d, binding: s });
                  }
                } catch (e) {
                  d.log(new n.AppError(`Failed setting ${r}`, { cause: e }));
                }
              }));
          },
          Ms = (e) => {
            let { getConnectedComponents: t, getFieldType: r } = e;
            return (e) => {
              const n = t();
              if (!n) return Be.Maybe.Nothing();
              const o = n.filter((e) => {
                let { role: t } = e;
                return t === O;
              });
              return wi(e).map((e) => {
                let { field: t, condition: n, value: a, positive: i } = e;
                const s = ((e, t) =>
                  e
                    .map((e) =>
                      e === bi &&
                      "string" == typeof t &&
                      /^[+-]?(?:\d+\.?\d*|\d*\.?\d+)$/.test(t.trim())
                        ? Number(t)
                        : e === Oi && 0 === (0, l.get)(t, "length", 0)
                        ? null
                        : t
                    )
                    .getOrElse(t))(
                  r(t),
                  ((e, t) => {
                    const { filterId: r } = e,
                      n = t.find((e) => e.connectionConfig.filters[r]);
                    if (!n) return;
                    const o = Fs(n);
                    return n.getValue({ propPath: o });
                  })(a, o)
                );
                if (!s && 0 !== s) return { $and: [] };
                const c = { [t]: { [n]: s } };
                return i ? c : { $not: [c] };
              });
            };
          },
          Us = "@resolver",
          ks = "currentUser",
          Bs = (e) => (0, l.isPlainObject)(e) && e[Us] === ks,
          Gs = t.Jr,
          Vs = (e) => (0, l.isPlainObject)(e) && e[Us] === Gs,
          $s = "slug",
          js = (e) => (0, l.isPlainObject)(e) && e[Us] === $s,
          qs = "userInput",
          zs = (e) => (0, l.isPlainObject)(e) && e[Us] === qs,
          Ws = (e) => Bs(e) || Vs(e) || Ks(e) || js(e),
          Hs = (e) => {
            let { role: t, fieldName: r, value: n, condition: o } = e;
            if (!o)
              return t === oe
                ? { [r]: { $gte: n[0], $lte: n[1] } }
                : { [r]: Array.isArray(n) ? { $hasSome: n } : n };
            const { getFilterQuery: a } = ((e) => {
              switch (e) {
                case ce:
                  return {
                    getFilterQuery: (e, t) => ({
                      [e]: Array.isArray(t) ? { $hasSome: t } : t,
                    }),
                    requiredQueryOperators: [
                      se.AllowedFilterOperator.eq,
                      se.AllowedFilterOperator.hasSome,
                    ],
                  };
                case de:
                  return {
                    getFilterQuery: (e, t) => ({
                      $not: [{ [e]: Array.isArray(t) ? { $hasSome: t } : t }],
                    }),
                    requiredQueryOperators: [
                      se.AllowedFilterOperator.eq,
                      se.AllowedFilterOperator.hasSome,
                    ],
                  };
                case pe:
                  return {
                    getFilterQuery: (e, t) => ({ [e]: { $hasSome: Te(t) } }),
                    requiredQueryOperators: [se.AllowedFilterOperator.hasSome],
                  };
                case fe:
                  return {
                    getFilterQuery: (e, t) => ({
                      $not: [{ [e]: { $hasSome: Te(t) } }],
                    }),
                    requiredQueryOperators: [se.AllowedFilterOperator.hasSome],
                  };
                case ue:
                  return {
                    getFilterQuery: (e, t) => ({ [e]: { $hasAll: Te(t) } }),
                    requiredQueryOperators: [se.AllowedFilterOperator.hasAll],
                  };
                case he:
                  return {
                    getFilterQuery: (e, t) => ({ [e]: { $gte: t } }),
                    requiredQueryOperators: [se.AllowedFilterOperator.gte],
                  };
                case me:
                  return {
                    getFilterQuery: (e, t) => ({ [e]: { $lte: t } }),
                    requiredQueryOperators: [se.AllowedFilterOperator.lte],
                  };
                case ge:
                  return {
                    getFilterQuery: (e, t) => ({
                      [e]: { $gte: t[0], $lte: t[1] },
                    }),
                    requiredQueryOperators: [
                      se.AllowedFilterOperator.gte,
                      se.AllowedFilterOperator.lte,
                    ],
                  };
                case ye:
                  return {
                    getFilterQuery: (e, t) => ({
                      $not: [{ [e]: { $gte: t[0], $lte: t[1] } }],
                    }),
                    requiredQueryOperators: [
                      se.AllowedFilterOperator.gte,
                      se.AllowedFilterOperator.lte,
                    ],
                  };
                default:
                  return {
                    getFilterQuery: (e, t) => ({
                      [e]: Array.isArray(t) ? { $hasSome: t } : t,
                    }),
                    requiredQueryOperators: [
                      se.AllowedFilterOperator.eq,
                      se.AllowedFilterOperator.hasSome,
                    ],
                  };
              }
            })(o);
            return a(r, n);
          },
          Ys = (e) => {
            let {
              valueResolvers: t,
              getConnectedComponents: r,
              getFieldType: n,
              getUserFilterInitialData: o,
              wasSetFilterCalled: a,
            } = e;
            return (e) => {
              const i = Ti(
                Ws,
                (e) =>
                  Bs(e)
                    ? t.currentUser()
                    : Vs(e)
                    ? t.dataBinding(e)
                    : Ks(e)
                    ? t.userInput(e)
                    : js(e)
                    ? t.slug(e)
                    : void 0,
                e
              ).map((e) => {
                if (a()) return e;
                const t = r()
                  .filter((e) => {
                    let { role: t, connectionConfig: r } = e;
                    return le.includes(t) && r && r.userInputFilter;
                  })
                  .map((e) => {
                    const { userInputFilter: t } = e.connectionConfig,
                      { prop: r, fieldName: a, condition: i } = t,
                      s = e.getValue({ propPath: r }),
                      c = kn(a) ? On(a) : a;
                    if (
                      [Se, "", !1].includes(s) ||
                      (0, l.isEqual)(s, []) ||
                      (e.role === oe && (0, l.isEqual)(s, e.getBounds()))
                    )
                      return null;
                    const d = ((e) => {
                      let {
                        value: t,
                        fieldType: r,
                        fieldName: n,
                        getUserFilterInitialData: o,
                      } = e;
                      switch (r) {
                        case se.FieldType.reference: {
                          var a;
                          const e =
                            null == (a = o())
                              ? void 0
                              : a.find(
                                  (e) =>
                                    e.fieldName === n && Re.includes(e.role)
                                );
                          if (!e) return null;
                          const { referencedItemIdsByOption: r } = e;
                          return (0, l.isArray)(t)
                            ? t.flatMap((e) => r[e])
                            : r[t];
                        }
                        case se.FieldType.number:
                          return Array.isArray(t) ? t.map(Number) : Number(t);
                        default:
                          return t;
                      }
                    })({
                      value: s,
                      fieldType: n(c).getOrElse(null),
                      fieldName: a,
                      getUserFilterInitialData: o,
                    });
                    return null === d
                      ? null
                      : Hs({
                          role: e.role,
                          fieldName: c,
                          value: d,
                          condition: i,
                        });
                  })
                  .filter(Boolean);
                return 0 === t.length
                  ? e
                  : { $and: [e].filter(Boolean).concat(t) };
              });
              return i;
            };
          },
          Ks = (e) =>
            wi(e)
              .map((e) => {
                let { value: t } = e;
                return zs(t);
              })
              .getOrElse(!1),
          Js = (e) => Ei(Vs, e),
          Qs = (e) => !(0, l.isEmpty)(Ei(zs, e)),
          Xs = (e) =>
            Qs(e) ||
            ((e) => !(0, l.isEmpty)(Ei(Bs, e)))(e) ||
            ((e) => Js(e).length > 0)(e);
        function Zs(e, t, r) {
          (function (e, t) {
            if (t.has(e))
              throw new TypeError(
                "Cannot initialize the same private elements twice on an object"
              );
          })(e, t),
            t.set(e, r);
        }
        function el(e, t) {
          return e.get(rl(e, t));
        }
        function tl(e, t, r) {
          return e.set(rl(e, t), r), r;
        }
        function rl(e, t, r) {
          if ("function" == typeof e ? e === t : e.has(t))
            return arguments.length < 3 ? t : r;
          throw new TypeError("Private element is not present on this object");
        }
        var nl = new WeakMap(),
          ol = new WeakMap(),
          al = new WeakMap(),
          il = new WeakMap(),
          sl = new WeakMap(),
          ll = new WeakMap(),
          cl = new WeakMap(),
          dl = new WeakMap();
        class ul {
          constructor(e) {
            let {
              platformUtils: t,
              platformSettings: r,
              wixSdk: n,
              bi: o,
              tpaActionImplementations: a,
              devMode: i,
              verbose: s,
              artifactVersion: l,
            } = e;
            Zs(this, nl, void 0),
              Zs(this, ol, void 0),
              Zs(this, al, void 0),
              Zs(this, il, void 0),
              Zs(this, sl, void 0),
              Zs(this, ll, void 0),
              Zs(this, cl, void 0),
              Zs(this, dl, void 0),
              tl(dl, this, (e) => n.window.postMessage(e)),
              tl(
                nl,
                this,
                this._getSettings({
                  wixSdk: n,
                  platformSettings: r,
                  bi: o,
                  devMode: i,
                  verbose: s,
                  artifactVersion: l,
                })
              ),
              tl(ol, this, this._getUser(n.user)),
              tl(al, this, this._getLocation(n.location, o)),
              tl(il, this, this._getUtils(t)),
              tl(sl, this, this._getTimers(n)),
              tl(ll, this, async (e) => {
                let { currentItem: t, action: r } = e;
                const o = a[r];
                await o({ wixSdk: n, currentItem: t });
              }),
              tl(cl, this, this._getSeo(n));
          }
          get postMessage() {
            return el(dl, this);
          }
          get settings() {
            return el(nl, this);
          }
          get user() {
            return el(ol, this);
          }
          get location() {
            return el(al, this);
          }
          get utils() {
            return el(il, this);
          }
          get timers() {
            return el(sl, this);
          }
          get executeTpaAction() {
            return el(ll, this);
          }
          get seo() {
            return el(cl, this);
          }
          _getSettings(e) {
            var t;
            let {
              wixSdk: {
                site: { language: r },
                window: {
                  viewMode: n,
                  rendering: { env: o },
                  browserLocale: a,
                  multilingual: {
                    currentLanguage: i,
                    siteLanguages: s,
                    isEnabled: l,
                  },
                },
                site: { regionalSettings: c = a },
              },
              platformSettings: {
                url: d,
                instance: u,
                appData: {
                  gridAppId: p,
                  veloCodeIsPresentOnCurrentPage: f,
                  blocksAppIsPresentOnSite: h,
                } = {
                  gridAppId: "",
                  veloCodeIsPresentOnCurrentPage: !0,
                  blocksAppIsPresentOnSite: !1,
                },
                isBuilderDocument: m,
              },
              bi: { metaSiteId: g, viewerName: y },
              devMode: v,
              verbose: _,
              artifactVersion: E,
            } = e;
            const I = l
              ? (null ==
                (t = s.find((e) => {
                  let { languageCode: t } = e;
                  return t === i;
                }))
                  ? void 0
                  : t.locale) ?? c
              : c;
            return {
              metaSiteId: g,
              gridAppId: p,
              url: d,
              artifactVersion: E,
              instance: u,
              language: i || r,
              locale: I,
              mode: {
                name: o,
                dev: v,
                verbose: _,
                ssr: "backend" === o,
                csr: "backend" !== o,
              },
              env: {
                name: n,
                live: "Site" === n,
                preview: "Preview" === n,
                livePreview: "Editor" === n,
                editor: "Preview" === n || "Editor" === n,
                builder: m,
                renderer: y,
                veloCodeIsPresentOnCurrentPage: f,
                blocksAppIsPresentOnSite: h,
              },
            };
          }
          _getUser(e) {
            return {
              get id() {
                return e.currentUser.id;
              },
              get loggedIn() {
                return e.currentUser.loggedIn;
              },
              onLogin: e.onLogin,
            };
          }
          _getLocation(e, t) {
            let { pageId: r } = t;
            return {
              pageId: r,
              get pageUrl() {
                return e.url;
              },
              get baseUrl() {
                return e.baseUrl;
              },
              get path() {
                return e.path;
              },
              queryParams: e.query,
              navigateTo: e.to,
              onChange: e.onChange,
            };
          }
          _getUtils(e) {
            let { links: t, mediaItemUtils: r } = e;
            return {
              links: t,
              media: {
                ...r,
                getScaleToFillImageURL: gi.getScaleToFillImageURL,
              },
            };
          }
          _getTimers(e) {
            var t;
            return {
              queueMicrotask:
                (null == (t = e.environment) || null == (t = t.timers)
                  ? void 0
                  : t.queueMicrotask) || queueMicrotask,
            };
          }
          _getSeo(e) {
            return { renderSEOTags: e.seo.renderSEOTags };
          }
        }
        const pl = { READ: "read", WRITE: "write", READ_WRITE: "read-write" },
          fl = (e) => {
            const t = new Set();
            for (const r of e) {
              const e = [r];
              for (; e.length; ) {
                const r = e.pop();
                if (r && "object" == typeof r && !Array.isArray(r))
                  for (const [n, o] of Object.entries(r)) {
                    if ("expressions" === n) return;
                    if (o && "string" == typeof o) {
                      if (
                        ("action" === n && o.startsWith(yi)) ||
                        ("role" === n && o === k)
                      )
                        return;
                      if ("fieldName" === n) {
                        t.add(o.split(".")[0]);
                        continue;
                      }
                    }
                    e.push(o);
                  }
              }
            }
            return t.size ? [...t] : ["_id"];
          },
          hl = { [hr]: "regular", [mr]: "router", [gr]: "widget" };
        function ml(e) {
          if (void 0 === e) return;
          const t = {};
          for (const r in e) void 0 !== e[r] && (t[r] = e[r]);
          return t;
        }
        const gl = {
            id: "",
            parentId: null,
            type: "regular",
            collectionId: Rt.collectionName,
            readWriteType: pl[Rt.readWriteType],
            deferred: Rt.deferred,
            private: !1,
            pagination: {
              pageSize: Rt.pageSize,
              currentPage: 1,
              type: "offset",
            },
            rendering: {
              nestedFieldIds: [],
              connections: [],
              componentIdsToRender: [],
            },
            dataLoading: {
              dataIsInvalidated: !1,
              referenceFieldIdsToFetch: [],
              filter: Rt.filter,
              sort: Rt.sort,
            },
            routerConfig: null,
          },
          yl = { ...gl, type: "router" },
          vl = { ...gl, type: "widget", collectionId: "WIDGET" },
          _l = (e) => {
            let {
              config: {
                pagination: { currentPage: t },
              },
            } = e;
            return t;
          },
          El = (e) => {
            let {
              config: {
                pagination: { pageSize: t },
              },
            } = e;
            return t;
          },
          Il = (e) => e.config.pagination.type,
          Tl = (e) => "router" === e.config.type,
          Sl = (e) => {
            var t;
            return (
              Tl(e) &&
              Boolean(
                null == (t = e.config.routerConfig) ||
                  null == (t = t.dynamicUrl)
                  ? void 0
                  : t.match(/\{.+\}/)
              ) &&
              1 === e.config.pagination.pageSize
            );
          },
          Rl = {
            make: function (e) {
              let t,
                { config: r, data: n = null } = void 0 === e ? {} : e;
              switch (null == r ? void 0 : r.type) {
                case "router":
                  t = yl;
                  break;
                case "widget":
                  t = vl;
                  break;
                default:
                  t = gl;
              }
              return {
                config: {
                  ...t,
                  ...ml(r),
                  pagination: {
                    ...t.pagination,
                    ...ml(null == r ? void 0 : r.pagination),
                  },
                  rendering: {
                    ...t.rendering,
                    ...ml(null == r ? void 0 : r.rendering),
                  },
                  dataLoading: {
                    ...t.dataLoading,
                    ...ml(null == r ? void 0 : r.dataLoading),
                  },
                },
                data: n,
              };
            },
            makeVirtual: (e, t) => {
              let { scopeId: r, itemId: n, scopedToItem: o = !1 } = t;
              return {
                ...e,
                config: {
                  ...e.config,
                  id: `${e.config.id}_componentId_${r}_itemId_${n}`,
                  parentId: e.config.id,
                  pagination: {
                    ...e.config.pagination,
                    currentPage: 1,
                    pageSize: o ? 1 : e.config.pagination.pageSize,
                  },
                  dataLoading: {
                    ...e.config.dataLoading,
                    filter: o
                      ? { _id: { $eq: n } }
                      : e.config.dataLoading.filter,
                  },
                },
              };
            },
            getId: (e) => {
              let {
                config: { id: t },
              } = e;
              return t;
            },
            isReal: (e) => null === e.config.parentId,
            isRouter: Tl,
            isItemPageRouter: Sl,
            isWriteOnly: (e) => "write" === e.config.readWriteType,
            isDeferred: (e) => e.config.deferred,
            isWidget: (e) => "widget" === e.config.type,
            getCurrentPage: _l,
            getPageSize: El,
            getOffset: (e) => (_l(e) - 1) * El(e),
            getCollectionId: (e) => {
              let {
                config: { collectionId: t },
              } = e;
              return t;
            },
            getRandomSort: (e) => e.config.dataLoading.randomSort,
            getFieldIdsToFetch: (e) => e.config.dataLoading.fieldIdsToFetch,
            initCurrentPage: (e, t) => {
              let r;
              return (
                (r = Sl(e)
                  ? 1
                  : Number(
                      t[Tl(e) ? "dynamic_page" : `${e.config.id}_page`] ?? 1
                    )),
                {
                  ...e,
                  config: {
                    ...e.config,
                    pagination: { ...e.config.pagination, currentPage: r },
                  },
                }
              );
            },
            getPaginationType: Il,
            isPaginationCursor: (e) => "cursor" === Il(e),
            isPrivate: (e) => e.config.private,
          },
          wl = (e) => "widget" === e.config.type;
        class Pl {
          constructor() {
            const { logger: e, dataFetcher: t } = f;
            (this._dataFetcher = t),
              (this._logger = e),
              (this._dataStore = new yo()),
              (this._dataFetchingBulk = {}),
              (this._bulkDataFetching = Promise.resolve());
          }
          createInitialDataRequest(e) {
            this._dataFetchingBulk = e.reduce((e, t) => {
              let { id: r, refresh: n } = t;
              return n || !this._dataStore.hasDataset(r)
                ? { ...e, [r]: new g() }
                : e;
            }, {});
            const t = Object.entries(this._dataFetchingBulk).map((e) => {
              let [, { promise: t }] = e;
              return t;
            });
            this._bulkDataFetching = this._waitForDataFetched(t).then(
              () => (this._dataFetchingBulk = {})
            );
          }
          async getInitialData(e) {
            let {
              datasetId: t,
              collectionId: r,
              cursorPaging: n,
              filter: o,
              sort: a,
              length: i,
              includes: s,
              uniqueFieldValues: l,
              fieldIdsToFetch: c,
            } = e;
            const d = Rl.getOffset(f.datasetStore[t]),
              u = Rl.getRandomSort(f.datasetStore[t]);
            return (
              this._dataFetchingBulk[t] &&
                (this._dataFetchingBulk[t].resolve({
                  datasetId: t,
                  collectionId: r,
                  cursorPaging: n,
                  filter: o,
                  sort: a,
                  offset: d,
                  randomSort: u,
                  length: i,
                  includes: s,
                  uniqueFieldValues: l,
                  fieldIdsToFetch: c,
                }),
                await this._bulkDataFetching),
              this._dataStore.getData({
                datasetId: t,
                collectionId: r,
                includes: s,
              }) ||
                this.getData({
                  datasetId: t,
                  collectionId: r,
                  cursorPaging: n,
                  filter: o,
                  sort: a,
                  randomSort: u,
                  offset: d,
                  length: i,
                  includes: s,
                  uniqueFieldValues: l,
                  fieldIdsToFetch: c,
                })
            );
          }
          async getSort(e) {
            let { sort: t, collectionId: r } = e;
            return await Ro({
              datasetConfigSort: t,
              getSchema: async () => (
                await this.waitForSchemasLoaded(), this.getSchema(r)
              ),
            });
          }
          async getData(e) {
            const {
              datasetId: t,
              collectionId: r,
              cursorPaging: n,
              offset: o,
              filter: a,
              includes: i,
              length: s,
              datasetSize: l,
              uniqueFieldValues: c,
              fieldIdsToFetch: d,
            } = e;
            if (wl(f.datasetStore[t]))
              return this._dataStore.getData({
                datasetId: t,
                collectionId: r,
                includes: i,
              });
            const u = Rl.getRandomSort(f.datasetStore[t]),
              p = (e) =>
                !this.getUniqueFieldValues({ collectionId: r, fieldKey: e }),
              h = await this.getSort(e),
              {
                items: m,
                totalCount: g,
                nextCursor: y,
                uniqueFieldValues: v,
              } = await this._dataFetcher
                .fetchData({
                  collectionId: r,
                  offset: o,
                  filter: a,
                  sort: h,
                  randomSort: u,
                  includes: i,
                  cursor: n ? (null == l ? void 0 : l.cursor) : void 0,
                  length: s,
                  uniqueFieldValues: c.filter((e) => p(e)),
                  fieldIdsToFetch: d,
                })
                .catch(Ol("Data fetching failed", { datasetConfig: e }));
            return (
              await this.waitForSchemasLoaded(),
              this._dataStore.updateCollectionData({
                collectionId: r,
                data: { items: m, uniqueFieldValues: v },
              }),
              {
                items: m,
                datasetSize: u
                  ? { total: m.length, loaded: m.length, cursor: void 0 }
                  : {
                      total: g,
                      loaded: ((null == l ? void 0 : l.loaded) || 0) + m.length,
                      cursor: y,
                    },
                uniqueFieldValues: v,
              }
            );
          }
          async remove(e) {
            let { collectionId: t, recordId: r } = e;
            return this._dataFetcher
              .remove({ collectionId: t, recordId: r })
              .catch(
                Ol("Record removing failed", { collectionId: t, recordId: r })
              );
          }
          async save(e) {
            let { collectionId: t, record: r, includeReferences: n } = e;
            return this._dataFetcher
              .save({ collectionId: t, record: r, includeReferences: n })
              .catch(
                Ol("Record saving failed", {
                  collectionId: t,
                  record: r,
                  includeReferences: n,
                })
              );
          }
          async getSibling(e) {
            return await this._dataFetcher.getSibling(e);
          }
          async loadSchemas(e) {
            const t = this._dataStore.getSchemas(),
              r = e.filter((e) => !t[e]);
            this._schemasLoading = r.length
              ? this._dataFetcher
                  .fetchSchemas(r)
                  .catch(Ol("Schema fetching failed", { collectionIds: r }))
              : Promise.resolve({});
            const n = await this._schemasLoading;
            return (
              this._dataStore.updateSchemas({ ...t, ...n }),
              this._dataStore.getSchemas()
            );
          }
          setSchemas(e) {
            this._dataStore.updateSchemas(e);
          }
          getSchemas() {
            return this._dataStore.getSchemas();
          }
          getRecord(e) {
            let { collectionId: t, recordId: r, includes: n } = e;
            return this._dataStore.getRecord({
              collectionId: t,
              recordId: r,
              includes: n,
            });
          }
          getSchema(e) {
            return this._dataStore.getSchema(e);
          }
          hasSchema(e) {
            return Boolean(this.getSchema(e));
          }
          getReferencedSchemas(e) {
            const t = this.getSchema(e),
              r = this._dataStore.getSchemas();
            return ((e) =>
              e
                ? (0, l.flow)(
                    (e) =>
                      (0, l.pickBy)(e, (e) => {
                        let { referencedCollection: t } = e;
                        return Boolean(t);
                      }),
                    (e) =>
                      (0, l.map)(e, (e) => {
                        let { referencedCollection: t } = e;
                        return t;
                      }),
                    l.uniq,
                    (e) => e.filter(Boolean)
                  )(e.fields)
                : [])(t).reduce((e, t) => ({ ...e, [t]: r[t] }), {});
          }
          setCollectionData(e) {
            let { collectionId: t, data: r } = e;
            r &&
              this._dataStore.updateCollectionData({
                collectionId: t,
                data: r,
              });
          }
          setStore(e) {
            e && this._dataStore.updateStore(e);
          }
          setStaticStore(e) {
            const {
                recordsByCollectionId: t,
                recordInfosInDatasetOrder: r,
                uniqueFieldValuesByCollectionId: n,
              } = e,
              o = this._datasetConfigs.find((e) => {
                let { type: t } = e;
                return t === mr;
              });
            if (o) {
              const { datasetId: e } = o,
                a = { [e]: r[0] };
              this._dataStore.updateStore({
                recordsByCollectionId: t,
                recordInfosByDatasetId: a,
                uniqueFieldValuesByCollectionId: n,
              });
            }
          }
          getStore() {
            return this._dataStore.getStore();
          }
          setUniqueFieldValues(e) {
            let { collectionId: t, fieldKey: r, data: n } = e;
            return this._dataStore.setUniqueFieldValues({
              collectionId: t,
              fieldKey: r,
              data: n,
            });
          }
          getUniqueFieldValues(e) {
            let { collectionId: t, fieldKey: r } = e;
            return this._dataStore.getUniqueFieldValues({
              collectionId: t,
              fieldKey: r,
            });
          }
          createSimpleFilter(e, t) {
            return this._dataFetcher.createSimpleFilter(e, t);
          }
          setDatasetConfigs(e) {
            this._datasetConfigs = e;
          }
          getUserFilterInitialData(e) {
            return this._dataStore.getUserFilterInitialData(e);
          }
          setUserFilterInitialData(e, t) {
            this._dataStore.setUserFilterInitialData(e, t);
          }
          async _fetchInitialData(e) {
            try {
              const {
                recordsByCollectionId: t,
                recordInfosInDatasetOrder: r,
                uniqueFieldValuesByCollection: n,
              } = await this._logger.log(
                new be("dataset/fetchPrimaryInitialData", async () =>
                  this._dataFetcher.fetchBulkData(
                    await Promise.all(
                      e.map(async (e) => {
                        const t = await this.getSort(e);
                        return (
                          !f.platform.settings.env.live ||
                            (e.sort && 0 !== e.sort.length) ||
                            !t ||
                            setTimeout(() =>
                              this._logger.log(
                                new Sn({
                                  id: 900,
                                  collectionId: e.collectionId,
                                })
                              )
                            ),
                          { ...e, sort: t }
                        );
                      })
                    )
                  )
                )
              );
              return {
                recordsByCollectionId: t,
                recordInfosByDatasetId: r.reduce((t, r, n) => {
                  let {
                    itemIds: o = [],
                    error: a,
                    nextCursor: i,
                    totalCount: s,
                  } = r;
                  const l = e[n];
                  return (
                    a &&
                      this._logger.log(
                        Cl(
                          "Initial data fetching failed for one of the datasets",
                          { cause: a, extra: { datasetConfig: l } }
                        )
                      ),
                    (f.platform.settings.mode.ssr &&
                      "WD_PERMISSION_DENIED" ===
                        (null == a ? void 0 : a.code)) ||
                      (t[l.datasetId] = {
                        itemIds: o,
                        datasetSize: l.randomSort
                          ? {
                              total: o.length,
                              loaded: o.length,
                              cursor: void 0,
                            }
                          : { total: s, loaded: o.length, cursor: i },
                      }),
                    t
                  );
                }, {}),
                uniqueFieldValuesByCollection: n,
              };
            } catch (t) {
              throw new n.AppError("Initial data fetching failed", {
                cause: t,
                extra: { datasetConfigs: e },
              });
            }
          }
          async waitForSchemasLoaded() {
            await this._schemasLoading;
          }
          async _waitForDataFetched(e) {
            if (e.length) {
              const t = await Promise.all(e),
                r = await this._fetchInitialData(t);
              await this.waitForSchemasLoaded(), this._dataStore.updateStore(r);
            }
          }
        }
        const Cl = (e, t) => {
            let { cause: r, ...o } = t;
            return new (
              n.ServerValidationError.codes.includes(r.code)
                ? n.ServerValidationError
                : n.ServerError
            )(e, { ...o, cause: r, code: r.code });
          },
          Ol = (e, t) => (r) => {
            throw Cl(e, { cause: r, extra: t });
          },
          bl = "PRIMARY",
          { Cm2: Nl } = e,
          Dl = (e, t, r, n) => {
            const { readWriteType: o, filter: a, collectionName: i } = e,
              s = o === Nl,
              l = r.some((e) => {
                let { role: t } = e;
                return t === C;
              }),
              c = t === mr,
              d = Rl.isDeferred(n) && !(l || c || s),
              u = a && Xs(a),
              p = ((e) => {
                let {
                  collectionId: t,
                  datasetHasDynamicFilter: r,
                  datasetIsDeferred: n,
                  datasetIsRouter: o,
                  datasetIsWriteOnly: a,
                  dataset: i,
                } = e;
                return t
                  ? r || n || o || a || wl(i)
                    ? "REGULAR"
                    : bl
                  : "UNCONFIGURED";
              })({
                collectionId: i,
                datasetHasDynamicFilter: u,
                datasetIsDeferred: d,
                datasetIsRouter: c,
                datasetIsWriteOnly: s,
                dataset: n,
              });
            return {
              sequenceType: p,
              datasetIsWriteOnly: s,
              datasetIsMaster: l,
              datasetIsRouter: c,
              datasetIsDeferred: d,
              datasetHasDynamicFilter: u,
            };
          },
          Al = { regular: hr, router: mr, widget: gr },
          Fl = { read: "READ", write: "WRITE", "read-write": "READ_WRITE" },
          xl = (e) => {
            const t = (0, l.values)({
              DATASET: hr,
              ROUTER_DATASET: mr,
              WIDGET_DATASET: gr,
            });
            return e.map((e) => {
              const {
                  id: r,
                  type: o,
                  collectionId: a,
                  readWriteType: i,
                  deferred: s,
                  private: l,
                  routerConfig: c,
                  pagination: { pageSize: d, type: u },
                  rendering: {
                    connections: p,
                    nestedFieldIds: h,
                    componentIdsToRender: m,
                  },
                  dataLoading: {
                    filter: g,
                    sort: y,
                    dataIsInvalidated: v,
                    referenceFieldIdsToFetch: _,
                  },
                } = e.config,
                E = Al[o];
              t.includes(E) ||
                f.logger.log(
                  new n.AppError(
                    `type of controller MUST be one of ${t} but is ${E}`
                  )
                );
              const I = {
                collectionName: a,
                filter: g,
                sort: y,
                includes: _,
                nested: h,
                pageSize: d,
                readWriteType: Fl[i],
                cursor: "cursor" === u,
                deferred: s,
                private: l,
                uniqueFieldValues: [],
              };
              return {
                id: r,
                compId: r,
                type: E,
                livePreviewOptions: { shouldFetchData: v, compsIdsToReset: m },
                connections: p,
                dynamicPageData: c
                  ? {
                      dynamicUrl: c.dynamicUrl,
                      userDefinedFilter: c.userDefinedFilter,
                      seoV2: c.seoEnabled,
                    }
                  : void 0,
                config: {
                  dataset: I,
                  datasetStaticConfig: Dl(I, E, p, e),
                  ...e.config,
                },
                data: e.data,
              };
            });
          };
        var Ll = a(6492);
        const Ml = Symbol("isPristine"),
          Ul = (e) => e._id,
          kl = (e) => ({ ...e, [Ml]: !1 }),
          Bl = (e, t) => ({ ...e, _id: t || (0, Ll.v4)(), [Ml]: !0 }),
          Gl = (e, t) => e && t && e._id === t._id,
          Vl = (e) => (0, l.omit)(e, [Ml]),
          $l = (e) => {
            let {
              record: t,
              draft: r,
              includes: n,
              nestedFieldKeys: o,
              fieldKey: a,
            } = e;
            return (
              ((e) => {
                let { includes: t, nestedFieldKeys: r, fieldKey: n } = e;
                const o = null == t ? void 0 : t.includes(n),
                  a = r.includes(n);
                return o || a;
              })({ includes: n, nestedFieldKeys: o, fieldKey: a }) &&
              ((e) => {
                let { record: t, draft: r, fieldKey: n } = e;
                return (0, l.isPlainObject)(t[n]) && (0, l.isPlainObject)(r[n]);
              })({ record: t, draft: r, fieldKey: a })
            );
          },
          jl = {
            chain: (e) => (t) =>
              e.matchWith({
                Empty: () => e,
                Results: (e) => {
                  let { items: r, datasetSize: n, offset: o } = e;
                  return t({ items: r, datasetSize: n, offset: o });
                },
              }),
            map: (e) => (t) =>
              e.matchWith({
                Empty: () => e,
                Results: (e) => {
                  let { items: r, datasetSize: n, offset: o } = e;
                  const {
                    items: a = r,
                    datasetSize: i = n,
                    offset: s = o,
                  } = t({ items: r, datasetSize: n, offset: o });
                  return ql.Results(a, i, s);
                },
              }),
            filter: (e) => (t) =>
              e.matchWith({
                Empty: () => e,
                Results: (r) => {
                  let { items: n, datasetSize: o, offset: a } = r;
                  return t({ items: n, datasetSize: o, offset: a })
                    ? e
                    : ql.Empty();
                },
              }),
            orElse: (e) => (t) =>
              e.matchWith({ Empty: () => t(), Results: () => e }),
            get: (e) => () =>
              e.matchWith({
                Empty: () => ({
                  items: [],
                  datasetSize: { total: 0, loaded: 0 },
                  offset: 0,
                }),
                Results: (e) => e,
              }),
            of: () => zl,
          },
          ql = (0, Be.union)(
            "QueryResults",
            {
              Empty: () => ({}),
              Results: function (e, t, r) {
                return (
                  void 0 === r && (r = 0),
                  { items: e, datasetSize: t, offset: r }
                );
              },
            },
            jl
          );
        function zl(e) {
          let { items: t, datasetSize: r, offset: n } = e;
          return r && Math.max(r.total, r.loaded) > 0 && Array.isArray(t)
            ? ql.Results(t, r, n)
            : ql.Empty();
        }
        const Wl = {
            Empty: ql.Empty,
            Results: ql.Results,
            fromWixDataQueryResults: function (e, t) {
              return e
                ? this.of({
                    items: e.items,
                    datasetSize: e.datasetSize,
                    offset: t,
                  })
                : ql.Empty();
            },
            of: zl,
          },
          Hl = (e) => (t) => ({ ...t, ...e }),
          Yl = (e, t) => (r) => t(e(r))(r),
          Kl = (e, t, r) => {
            const n = new Map();
            return function () {
              for (
                var o = arguments.length, a = new Array(o), i = 0;
                i < o;
                i++
              )
                a[i] = arguments[i];
              const s = t(a),
                l = n.get(s);
              if (l && r(a, l.args)) return l.result;
              const c = e.apply(this, a);
              return n.set(s, { args: a, result: c }), c;
            };
          },
          Jl = (e) => Hl({ records: e }),
          Ql = (e) => (t) => {
            var r, n, o;
            return {
              ...t,
              datasetSize: {
                cursor: null == (r = t.datasetSize) ? void 0 : r.cursor,
                total:
                  ((null == (n = t.datasetSize) ? void 0 : n.total) || 0) + e,
                loaded:
                  ((null == (o = t.datasetSize) ? void 0 : o.loaded) || 0) + e,
              },
            };
          },
          Xl = (e) => {
            let { cursor: t, loaded: r, total: n } = e;
            return (e) => ({
              ...e,
              datasetSize: { cursor: t, loaded: r + rc(e), total: n + rc(e) },
            });
          },
          Zl = (e) => ({ ...e, numSeedRecords: e.records.length }),
          ec = (e, t) =>
            e.matchWith({
              Empty: () => Xl({ total: 0, loaded: 0 }),
              Results: (e) => {
                let { items: r, datasetSize: n } = e;
                return (0, l.flow)(
                  Jl(new Array(t).concat(r.map((e) => Ul(e)))),
                  Xl(n),
                  Zl
                );
              },
            }),
          tc = (e) => (t) => ({
            ...t,
            newRecordMarkers: e(t.newRecordMarkers),
          }),
          rc = (e, t) =>
            e.newRecordMarkers.filter((e) => null == t || e <= t).length,
          nc = function (e, t, r) {
            let { overwrite: n = !0, fixIndex: o = !0 } = void 0 === r ? {} : r;
            return Yl((r) => {
              const a = e + (o ? rc(r, e) : 0),
                i = Math.max(0, a - r.records.length),
                s = a + (n ? t.length : 0);
              return r.records
                .slice(0, a)
                .concat(new Array(i))
                .concat(t.map((e) => Ul(e)))
                .concat(r.records.slice(s));
            }, Jl);
          },
          oc = (e, t, r) => (n) =>
            Object.assign({}, e(n), ...r.map((e) => ({ [t(e)]: e }))),
          ac = (e, t, r) => (n) => ({ ...e(n), [t]: r(e(n)[t]) }),
          ic = (e, t) => (r) =>
            Object.assign(
              {},
              ...Object.keys(e(r))
                .filter((e) => e !== t)
                .map((t) => ({ [t]: e(r)[t] }))
            ),
          sc = (e) => Hl({ records: e }),
          lc = (e) => Hl({ drafts: e }),
          cc = (0, l.curry)((e, t, r) =>
            Hl({ scopes: { ...r.scopes, [e]: t } })(r)
          ),
          dc = (e) => (t) => t.scopes[e],
          uc = (e) =>
            Yl(
              oc(
                (e) => {
                  let { records: t } = e;
                  return t;
                },
                Ul,
                e
              ),
              sc
            ),
          pc = (e) =>
            Yl(
              oc(
                (e) => {
                  let { drafts: t } = e;
                  return t;
                },
                Ul,
                [e]
              ),
              lc
            ),
          fc = (e) =>
            Yl(
              ic((e) => {
                let { drafts: t } = e;
                return t;
              }, Ul(e)),
              lc
            ),
          hc = () => lc({}),
          mc = (e) =>
            e.matchWith({
              Empty: () => (e) => e,
              Results: (e) => {
                let { items: t } = e;
                return t.length > 0 ? uc(t) : (e) => e;
              },
            }),
          gc = (e, t) =>
            Yl(
              ac(
                (e) => {
                  let { drafts: t } = e;
                  return t;
                },
                e,
                (0, l.flow)(
                  kl,
                  (
                    (e) => (t) =>
                      Object.entries(e).reduce((e, t) => {
                        let [r, n] = t;
                        return (0, l.set)(e, r, n);
                      }, (0, l.cloneDeep)(t))
                  )(t)
                )
              ),
              lc
            ),
          yc = (e, t, r, n) => {
            const o = t.records[e],
              a = t.drafts[e],
              i = (0, l.isPlainObject)(o),
              s = (0, l.isPlainObject)(a);
            return i && s
              ? ((e) => {
                  let {
                    record: t,
                    draft: { _id: r, ...n },
                    includes: o,
                    nestedFieldKeys: a,
                  } = e;
                  const i = Object.keys(n).filter((e) =>
                      $l({
                        record: t,
                        draft: n,
                        includes: o,
                        nestedFieldKeys: a,
                        fieldKey: e,
                      })
                    ),
                    s = { ...t, ...n };
                  return i.reduce(
                    (e, r) => ({ ...e, [r]: (0, l.merge)({}, t[r], n[r]) }),
                    s
                  );
                })({ record: o, draft: a, includes: r, nestedFieldKeys: n })
              : i
              ? { ...o }
              : s
              ? { ...a }
              : null;
          },
          vc = (0, l.curry)((e, t, r) =>
            Object.keys(r.scopes)
              .filter((e) => t(r.scopes[e], e))
              .map((t) => e(r.scopes[t], t))
          ),
          _c = (0, l.curry)(function (e, t, r, n, o, a, i) {
            void 0 === i && (i = !1);
            const { records: s, datasetSize: l } = dc(e)(a),
              c = r - t,
              d = s.slice(t, r).reduce((e, t) => {
                const r = yc(t, a, n, o);
                return null != r ? e.concat(Vl(r)) : e;
              }, []);
            return Wl.of({ items: d, datasetSize: l, offset: t }).filter(
              function (e) {
                let { items: t } = e;
                return i || t.length >= c;
              }
            );
          }),
          Ec = (0, l.curry)((e, t) => Yl((0, l.flow)(dc(e), t), cc(e))),
          Ic = (0, l.curry)((e, t) => Hl({ [e]: t })),
          Tc = (e) => (t) => t[e],
          Sc = (0, l.curry)((e, t) => Yl((0, l.flow)(Tc(e), t), Ic(e))),
          Rc = (e) => e === Le,
          wc = (e) => {
            let [{ datasetId: t }] = e;
            return t;
          },
          Pc = (e, t) => {
            let [r] = e,
              [n] = t;
            return (0, l.every)(r, (e, t) => {
              return "filter" === t
                ? ((r = e), (o = n[t]), JSON.stringify(r) === JSON.stringify(o))
                : e === n[t];
              var r, o;
            });
          },
          Cc = (e) => {
            let {
              primaryDatasetId: t,
              recordStoreCache: r,
              refreshStoreCache: n,
              dataProvider: o,
              mainCollectionName: a,
              includes: i,
              nestedFieldKeys: s,
              uniqueFieldValues: c,
              readWriteType: d,
              cursorPagingRequired: u,
              statusForEditor: p,
            } = e;
            const { breadcrumbReporting: h } = f,
              m = () => r[t],
              g = (e, n) => {
                (r[t] = e), n();
              };
            ((0, l.isEmpty)(m()) || n || Rc(d)) &&
              g(
                ((e) => ({ [e]: { records: {}, drafts: {}, scopes: {} } }))(a),
                () => {}
              );
            const y = [],
              v = Kl(
                (e) => {
                  let {
                    pageSize: t,
                    sort: r,
                    filter: n,
                    datasetId: v,
                    referencedCollectionName: _,
                    fixedRecordId: E,
                  } = e;
                  const I = null != _ ? _ : a,
                    T = JSON.stringify({ filter: n, sort: r }),
                    S = Tc(I),
                    R = Sc(I),
                    w = (0, l.flow)(S, dc(T)),
                    P = Ec(T),
                    C = () => o.getSchema(I),
                    O = () => {
                      var e;
                      const t = w(m()),
                        r =
                          null == t || null == (e = t.datasetSize)
                            ? void 0
                            : e.total;
                      "number" == typeof r && p.updateDatasetSize(v, r);
                    },
                    b = (e) => g(e, O),
                    N = (e) => e - (e % t),
                    D = (0, l.memoize)(
                      (e) => {
                        let { offset: t, length: a, datasetSize: s } = e;
                        return o
                          .getData({
                            datasetId: v,
                            length: a,
                            collectionId: I,
                            cursorPaging: G.isCursorPaging(),
                            offset: t,
                            filter: n,
                            sort: r,
                            includes: null != _ ? void 0 : i,
                            uniqueFieldValues: c,
                            datasetSize: s,
                          })
                          .then((e) => ({
                            items: e.items,
                            datasetSize: e.datasetSize,
                            offset: t,
                          }));
                      },
                      (e) => {
                        let { offset: t, length: r, datasetSize: n } = e;
                        return [t, r, null == n ? void 0 : n.cursor].join("-");
                      }
                    ),
                    A = (e) =>
                      G.isCursorPaging()
                        ? (async (e) => {
                            const t = [];
                            let { datasetSize: r } = w(m());
                            for (const { offset: n, length: o } of e) {
                              const e = await D({
                                offset: n,
                                length: o,
                                datasetSize: r,
                              });
                              if ((t.push(e), (r = e.datasetSize), !r.cursor))
                                break;
                            }
                            return t;
                          })(e)
                        : Promise.all(
                            e.map((e) => {
                              let { offset: t, length: r } = e;
                              return D({ offset: t, length: r });
                            })
                          ),
                    F = (e, r, n) => {
                      const o = G.isCursorPaging() ? 0 : N(r),
                        a =
                          ((i = r),
                          (s = n),
                          Math.ceil((N(i) + (s - N(i))) / t) * t);
                      var i, s;
                      const c = Un(C()) || se.DefaultMaxPageSize[G.getPaging()],
                        d = ((e, t, r) => {
                          const n = e.records.slice(t, r),
                            o = n.findIndex(u),
                            a = ((e, t) => {
                              if (t.length > 0)
                                for (let r = t.length - 1; r >= 0; r -= 1)
                                  if (e(t[r])) return r;
                              return -1;
                            })(u, n),
                            i = p(o, t),
                            s = p(a, r),
                            l = rc(e, i),
                            c = i - l,
                            d = s - l - c;
                          return 0 === d
                            ? Be.Maybe.Nothing()
                            : Be.Maybe.Just({ offset: c, length: d });
                          function u(e) {
                            return "string" != typeof e;
                          }
                          function p(t, r) {
                            return -1 === t
                              ? Math.max(e.records.length, r)
                              : o + r;
                          }
                        })(e, o, a),
                        u = d
                          .map((e) => {
                            let { offset: t, length: r } = e;
                            return r <= c
                              ? [{ offset: t, length: r }]
                              : (0, l.flatten)(
                                  (0, l.times)(Math.ceil(r / c), (e) => [
                                    {
                                      offset: t + e * c,
                                      length: Math.min(c, r - e * c),
                                    },
                                  ])
                                );
                          })
                          .getOrElse([]);
                      return A(u);
                    },
                    x = (e, t, r) =>
                      _i()(
                        Be.Result,
                        y.map((n) =>
                          Be.Result.try(() =>
                            n(
                              null != e ? Vl(e) : null,
                              null != t ? Vl(t) : null,
                              r
                            )
                          )
                        )
                      ),
                    L = function (e, t, r) {
                      const n = w(m()).records[r],
                        o = yc(n, S(m()), i, s);
                      if (null == o) return t();
                      {
                        const t = function () {
                            b((0, l.flow)(...arguments)(m()));
                          },
                          u = (e) => {
                            const t = yc(n, S(m()), i, s);
                            return (0, l.isEqual)(o, t)
                              ? Be.Result.Ok([])
                              : x(o, t, e);
                          };
                        for (
                          var a = arguments.length,
                            c = new Array(a > 3 ? a - 3 : 0),
                            d = 3;
                          d < a;
                          d++
                        )
                          c[d - 3] = arguments[d];
                        return e({ update: t, notifyIfChanged: u }, o, r, ...c);
                      }
                    },
                    M = (e, t) =>
                      function (r) {
                        for (
                          var n = arguments.length,
                            o = new Array(n > 1 ? n - 1 : 0),
                            a = 1;
                          a < n;
                          a++
                        )
                          o[a - 1] = arguments[a];
                        return L(e, t, r, ...o);
                      },
                    U = (e, t) =>
                      async function (r) {
                        for (
                          var n = arguments.length,
                            o = new Array(n > 1 ? n - 1 : 0),
                            a = 1;
                          a < n;
                          a++
                        )
                          o[a - 1] = arguments[a];
                        return L(e, t, r, ...o);
                      },
                    k = (e, t) =>
                      h(
                        t,
                        Ne.with({
                          category: "recordStore",
                          message: e,
                          data: { datasetId: v, scope: T },
                        })
                      ),
                    B = (e) => {
                      return e && ((t = Ul(e)), !S(m()).records[t]);
                      var t;
                    },
                    G = {
                      getRecords: k("getRecords", async (e, t) => {
                        const { datasetSize: r } = w(m()),
                          n = ((e) => {
                            let {
                              from: t,
                              length: r,
                              datasetSize: n,
                              cursorPaging: o,
                            } = e;
                            if (!n) return t + r;
                            const { total: a, loaded: i, cursor: s } = n,
                              l = o ? (s ? 1 / 0 : i) : a;
                            return Math.min(t + r, l);
                          })({
                            from: e,
                            length: t,
                            datasetSize: r,
                            cursorPaging: G.isCursorPaging(),
                          }),
                          o = _c(T, e, n, i, s),
                          a =
                            Rc(d) ||
                            !r ||
                            ((e) => {
                              let { loaded: t, total: r, cursor: n } = e;
                              return !t && !r && !n;
                            })(r);
                        return o(S(m()), a).orElse(async () => {
                          const t = await F(w(m()), e, n),
                            r = R(
                              (0, l.flow)(
                                ...t
                                  .map((e) => {
                                    let {
                                      items: t,
                                      datasetSize: r,
                                      offset: n,
                                    } = e;
                                    return Wl.fromWixDataQueryResults(
                                      { items: t, datasetSize: r },
                                      n
                                    );
                                  })
                                  .map((e) =>
                                    (0, l.flow)(
                                      mc(e),
                                      P(
                                        e.matchWith({
                                          Empty: () =>
                                            Xl({ total: 0, loaded: 0 }),
                                          Results: (e) => {
                                            let {
                                              items: t,
                                              datasetSize: r,
                                              offset: n,
                                            } = e;
                                            return (0, l.flow)(
                                              Xl(r),
                                              t.length > 0 ? nc(n, t) : (e) => e
                                            );
                                          },
                                        })
                                      )
                                    )
                                  )
                              )
                            ),
                            a = m();
                          var i, s;
                          return (
                            b(r(m())),
                            (i = S(a)),
                            (s = S(m())),
                            Object.keys(i.records)
                              .filter(
                                (e) =>
                                  (0, l.isPlainObject)(s.records[e]) &&
                                  s.records[e]._updatedDate >
                                    i.records[e]._updatedDate
                              )
                              .forEach((e) => x(i.records[e], s.records[e])),
                            o(S(m()), !0)
                          );
                        });
                      }),
                      getAllScopeRecordsSync: k(
                        "getAllScopeRecordsSync",
                        () => {
                          const e = w(m());
                          return _c(T, 0, e.records.length, i, s)(S(m()), !0);
                        }
                      ),
                      getRecordsLimitedByMaxPageSize: (e, t) => {
                        const r = Math.min(t, Un(C()) || t);
                        return G.getRecords(e, r);
                      },
                      seed: k("seed", () => {
                        if (0 === w(m()).numSeedRecords) {
                          const e = Rl.getOffset(f.datasetStore[v]),
                            a = Rl.getFieldIdsToFetch(f.datasetStore[v]);
                          return (
                            E
                              ? o.getData({
                                  datasetId: v,
                                  length: t,
                                  collectionId: I,
                                  cursorPaging: void 0,
                                  offset: e,
                                  filter: n,
                                  sort: r,
                                  includes: null != _ ? void 0 : i,
                                  uniqueFieldValues: c,
                                  fieldIdsToFetch: a,
                                })
                              : o.getInitialData({
                                  datasetId: v,
                                  collectionId: I,
                                  filter: n,
                                  sort: r,
                                  offset: e,
                                  includes: i,
                                  length: t,
                                  uniqueFieldValues: c,
                                  fieldIdsToFetch: a,
                                })
                          ).then((t) => {
                            const r = Wl.fromWixDataQueryResults(t, 0),
                              n = R((0, l.flow)(mc(r), P(ec(r, e))));
                            b(n(m()));
                          });
                        }
                        return Promise.resolve();
                      }),
                      getTheStore: m,
                      getPaging: () =>
                        (({ schema: e, cursorPagingPreferred: t }) => {
                          const r = e?.pagingMode?.includes(
                              se.PagingMode.Offset
                            ),
                            n = e?.pagingMode?.includes(se.PagingMode.Cursor);
                          return (1 === e?.pagingMode?.length && n) ||
                            (r && n && t)
                            ? se.PagingMode.Cursor
                            : se.PagingMode.Offset;
                        })({ schema: C(), cursorPagingPreferred: u }),
                      isCursorPaging: () =>
                        G.getPaging() === se.PagingMode.Cursor,
                      getSeedRecords: k("getSeedRecords", () =>
                        _c(T, 0, w(m()).numSeedRecords, i, s, S(m()), !0)
                      ),
                      getDatasetSize: k(
                        "getDatasetSize",
                        () => w(m()).datasetSize
                      ),
                      getRecordById: k("getRecordById", (e) =>
                        Be.Maybe.fromNullable(S(m()).records[e])
                      ),
                      removeRecord: k(
                        "removeRecord",
                        U(
                          async (e, t) => {
                            let { update: r, notifyIfChanged: n } = e;
                            const a = Ul(t);
                            !B(t) &&
                              a &&
                              (await o.remove({
                                collectionId: I,
                                recordId: a,
                              })),
                              D.cache.clear();
                            const i = vc(
                              (e, t) => {
                                return Ec(
                                  t,
                                  (0, l.flow)(
                                    ((n = a),
                                    Yl(
                                      (e) => e.records.filter((e) => e !== n),
                                      Jl
                                    )),
                                    Ql(-1),
                                    tc(
                                      ((r = ((e, t) => t.records.indexOf(e))(
                                        a,
                                        e
                                      )),
                                      (e) => e.filter((e) => e !== r))
                                    )
                                  )
                                );
                                var r, n;
                              },
                              ((s = a), (e) => e.records.includes(s)),
                              S(m())
                            );
                            var s;
                            return (
                              r(
                                R(
                                  (0, l.flow)(
                                    (0, l.flow)(
                                      fc(t),
                                      ((e) =>
                                        Yl(
                                          ic((e) => {
                                            let { records: t } = e;
                                            return t;
                                          }, e),
                                          sc
                                        ))(a)
                                    ),
                                    ...i
                                  )
                                )
                              ),
                              n()
                            );
                          },
                          () =>
                            Promise.resolve(
                              Be.Result.Error(
                                "cannot remove record: index not found"
                              )
                            )
                        )
                      ),
                      reset: k("reset", () => {
                        D.cache.clear(),
                          b(
                            R(
                              (0, l.flow)(
                                cc(T, {
                                  records: [],
                                  numSeedRecords: 0,
                                  newRecordMarkers: [],
                                }),
                                hc()
                              )
                            )(m())
                          );
                      }),
                      newRecord: k("newRecord", (e, t) => {
                        const r = Bl(t),
                          n = R(
                            (0, l.flow)(
                              pc(r),
                              P(
                                (0, l.flow)(
                                  Ql(1),
                                  Hl({ newRecordMarkers: [e] }),
                                  nc(e, [r], { overwrite: !1, fixIndex: !1 })
                                )
                              )
                            )
                          );
                        return b(n(m())), x(null, r), Vl(r);
                      }),
                      saveRecord: k(
                        "saveRecord",
                        U(
                          async (e, t, r) => {
                            let { update: n, notifyIfChanged: a } = e;
                            const i = await o.save({
                              collectionId: I,
                              record: Vl(t),
                              includeReferences: !0,
                            });
                            return (
                              n(
                                R(
                                  (0, l.flow)(
                                    ((e) => uc([e]))(i),
                                    fc(t),
                                    P(
                                      (0, l.flow)(
                                        ((e, t) =>
                                          nc(e, [t], { fixIndex: !1 }))(r, i),
                                        tc((e) => e.filter((e) => e !== r))
                                      )
                                    )
                                  )
                                )
                              ),
                              a(),
                              Vl(i)
                            );
                          },
                          () =>
                            Promise.reject(
                              new Error("cannot save record: index not found")
                            )
                        )
                      ),
                      setFieldsValues: k(
                        "setFieldsValues",
                        M(
                          (e, t, r, n, o) => {
                            let { update: a, notifyIfChanged: i } = e;
                            return (
                              Object.keys(n).length && a(R(gc(Ul(t), n))), i(o)
                            );
                          },
                          () =>
                            Be.Result.Error(
                              "cannot update field values: index not found"
                            )
                        )
                      ),
                      isPristine: k(
                        "isPristine",
                        M(
                          (e, t) =>
                            ((e) => "boolean" != typeof e[Ml] || e[Ml])(t),
                          () => !0
                        )
                      ),
                      hasDraft: k(
                        "hasDraft",
                        M(
                          (e, t) => ((e) => "boolean" == typeof e[Ml])(t),
                          () => !1
                        )
                      ),
                      isNewRecord: k(
                        "isNewRecord",
                        M(
                          (e, t) => B(t),
                          () => !0
                        )
                      ),
                      clearDrafts: k("clearDrafts", () => {
                        b(R(hc())(m()));
                      }),
                      resetDraft: k(
                        "resetDraft",
                        M(
                          (e, t, r, n) => {
                            let { update: o, notifyIfChanged: a } = e;
                            return (
                              o(
                                R(
                                  B(t)
                                    ? ((e, t) =>
                                        Yl(
                                          ac(
                                            (e) => {
                                              let { drafts: t } = e;
                                              return t;
                                            },
                                            Ul(e),
                                            (e) => Bl(t, e._id)
                                          ),
                                          lc
                                        ))(t, n)
                                    : fc(t)
                                )
                              ),
                              a()
                            );
                          },
                          () =>
                            Be.Result.Error(
                              "cannot reset draft: index not found"
                            )
                        )
                      ),
                      hasSeedData: k(
                        "hasSeedData",
                        () => w(m()).numSeedRecords > 0
                      ),
                      getUniqueFieldValues: k("getUniqueFieldValues", (e) =>
                        o.getUniqueFieldValues({ collectionId: I, fieldKey: e })
                      ),
                    };
                  if (
                    (S(m()) ||
                      b(Ic(I, { records: {}, drafts: {}, scopes: {} })(m())),
                    !S(m()).scopes[T])
                  ) {
                    const e = [];
                    if (E) {
                      const t =
                          o.getRecord({
                            collectionId: I,
                            recordId: E,
                            includes: i,
                          }) || yc(E, S(m()), i, s),
                        r = t ? [t] : [],
                        n =
                          r.length > 0
                            ? Wl.of({
                                items: r,
                                offset: 0,
                                datasetSize: {
                                  loaded: r.length,
                                  total: r.length,
                                },
                              })
                            : Wl.Empty(),
                        a = n.matchWith({
                          Empty: Be.Maybe.Nothing,
                          Results: (0, l.flow)(Wl.of, Be.Maybe.Just),
                        });
                      (0, l.some)(r, B) && e.push(mc(n)),
                        a.fold(
                          () => {
                            e.push(
                              cc(T, {
                                records: [],
                                numSeedRecords: 0,
                                newRecordMarkers: [],
                              })
                            );
                          },
                          (t) => {
                            e.push(
                              cc(
                                T,
                                ec(
                                  t,
                                  0
                                )({
                                  records: [],
                                  numSeedRecords: 0,
                                  newRecordMarkers: [],
                                })
                              )
                            );
                          }
                        );
                    } else
                      e.push(
                        cc(T, {
                          records: [],
                          numSeedRecords: 0,
                          newRecordMarkers: [],
                        })
                      );
                    b(R((0, l.flow)(...e))(m()));
                  }
                  return (
                    (G.externalApi = {
                      getRecords: async (e, t) =>
                        (await G.getRecords(e, t)).map((e) => {
                          let { items: t, ...r } = e;
                          return { items: (0, l.cloneDeep)(t), ...r };
                        }),
                      getSeedRecords: () =>
                        G.getSeedRecords().map((e) => {
                          let { items: t, ...r } = e;
                          return { items: (0, l.cloneDeep)(t), ...r };
                        }),
                      getRecordsLimitedByMaxPageSize: async (e, t) =>
                        (await G.getRecordsLimitedByMaxPageSize(e, t)).map(
                          (e) => {
                            let { items: t, ...r } = e;
                            return { items: (0, l.cloneDeep)(t), ...r };
                          }
                        ),
                    }),
                    G
                  );
                },
                wc,
                Pc
              );
            var _;
            return (
              (v.onChange =
                ((_ = y),
                (e) => (
                  _.push(e),
                  () => {
                    const t = _.indexOf(e);
                    t >= 0 && _.splice(t, 1);
                  }
                ))),
              v
            );
          },
          Oc = (e) => {
            const t = {};
            return {
              setController: (r, n) => {
                let { repeaterId: o, itemId: a } = r;
                e.log(
                  new Ne({
                    category: "scopeStore",
                    message: "adding scope",
                    data: { componentId: o, itemId: a },
                  })
                ),
                  (t[o] = t[o] || {}),
                  (t[o][a] = n);
              },
              getController: (e) => {
                let { repeaterId: r, itemId: n } = e;
                const o = t[r];
                return o && o[n];
              },
              removeController: (r) => {
                let { repeaterId: n, itemId: o } = r;
                e.log(
                  new Ne({
                    category: "scopeStore",
                    message: "removing scope",
                    data: { componentId: n, itemId: o },
                  })
                );
                const a = t[n];
                (0, l.get)(a, o) && (a[o].dispose(), (0, l.unset)(a, o));
              },
              getAll: () =>
                Object.values(t).reduce(
                  (e, t) => e.concat(Object.values(t)),
                  []
                ),
            };
          },
          bc = (0, Be.union)("GoToIndexResult", {
            Record: (e, t) => ({ index: e, record: t }),
            InvalidIndex: () => ({}),
            NoRecord: () => ({}),
          }),
          Nc = function (e, t) {
            return (
              void 0 === t && (t = !1),
              { type: Dt, index: e, suppressRefreshView: t }
            );
          },
          Dc = (e, t) => ({ type: Pt, fieldsToUpdate: e, updateSource: t }),
          Ac = (e) => ({ type: jt, atIndex: e }),
          Fc = () => ({ type: zt }),
          xc = async (e, t, r, n) => {
            const o = await e(n).fold(
              () => Wl.Empty(),
              (e) => e.externalApi.getRecords(t, r)
            );
            return o.get();
          },
          Lc = (e, t) => xc(e, vs({ state: t }), _s({ state: t })),
          Mc = (e) => ({ type: Wt, userFilterInitialData: e }),
          Uc = {
            doFetch: xc,
            fetchCurrentPage: Lc,
            getAllScopeRecordsSync: (e) =>
              ((e, t) =>
                e(t)
                  .fold(
                    () => Wl.Empty(),
                    (e) => e.getAllScopeRecordsSync()
                  )
                  .get())(e),
            flushDraft: () => ({ type: Bt }),
            goToRecordByIndexResult: (e, t) => ({
              type: Lt,
              error: e,
              payload: t,
            }),
            incrementNumOfPagesToShow: () => ({ type: bt }),
            initWriteOnly: (e) => (e ? Nc(0) : Ac(0)),
            loadPage: (e) => ({ type: xt, pageNumber: e }),
            newRecord: Ac,
            newRecordResult: (e, t) => ({ type: qt, error: e, payload: t }),
            nextPage: () => ({ type: At }),
            previousPage: () => ({ type: Ft }),
            reInitWriteOnly: () => Ac(0),
            refresh: Fc,
            refreshCurrentRecord: () => ({ type: Ct }),
            refreshCurrentView: () => ({ type: Ot }),
            refreshResult: (e, t) => ({ type: Lt, error: e, payload: t }),
            remove: () => ({ type: Vt }),
            removeCurrentRecordResult: (e, t) => ({
              type: $t,
              error: e,
              payload: t,
            }),
            revert: () => ({ type: Ut }),
            revertResult: (e, t) => ({ type: kt, error: e, payload: t }),
            saveRecordResult: (e, t) => ({ type: Gt, error: e, payload: t }),
            setCurrentIndex: Nc,
            setCurrentRecord: (e, t, r) => ({
              type: wt,
              record: e,
              recordIndex: t,
              updateSource: r,
            }),
            setDefaultRecord: (e) => ({ type: Nt, record: e }),
            updateCurrentViewResult: (e, t) => ({
              type: Mt,
              error: e,
              payload: t,
            }),
            updateFields: Dc,
            GoToIndexResult: bc,
          },
          kc = (e) => ({ type: br, connections: e }),
          Bc = (e) => ({ type: Qt, filter: e }),
          Gc = (e) => ({ type: Xt, sort: e }),
          Vc = (e) => ({ type: Zt, isDatasetReady: e });
        var $c = a(4058),
          jc = a.n($c);
        const qc = (e, t) => {
            const {
                middleware: r,
                subscribe: n,
                onIdle: o,
              } = jc().createMiddleware(),
              a = It(
                Mr,
                void 0,
                St(
                  r,
                  ((e, t) => () => (r) => (n) => (
                    e.log(
                      new Ne({
                        category: "redux",
                        message: `${n.type} (dataset: ${t})`,
                        data: (0, l.omit)(n, "type", "record"),
                      })
                    ),
                    r(n)
                  ))(e, t)
                )
              );
            return { store: a, subscribe: n, onIdle: o };
          },
          { Pz8: zc, Cm2: Wc, t8M: Hc } = e,
          Yc = { [zc]: "read-only", [Wc]: "write-only", [Hc]: "read-write" },
          Kc = (e, t) => {
            if (e)
              throw new n.DatasetError(
                `Operation (${t}) not allowed on a dataset with non-offset paging mode`,
                { code: "OPERATION_NOT_ALLOWED" }
              );
          },
          Jc = (e, t) => {
            if (((r = e()), fr.isDuringSave(r.records)))
              throw new n.DatasetError(
                `Operation (${t}) not allowed during save`,
                { code: "OPERATION_NOT_ALLOWED" }
              );
            var r;
          },
          Qc = function (e, t, r, o, a) {
            void 0 === t && (t = ""),
              void 0 === a && (a = !0),
              ((e, t, r) => {
                if (!$r(e()))
                  throw new n.DatasetError(
                    r === mr
                      ? `Operation (${t}) is not allowed because the field used to build this page's URL is empty`
                      : `Operation (${t}) not allowed on an unconfigured dataset`,
                    { code: "OPERATION_NOT_ALLOWED" }
                  );
              })(e, t, o),
              (function (e, t, r) {
                void 0 === r && (r = []);
                const o = Vr(e());
                if (!(0, l.includes)(r, o))
                  throw new n.DatasetError(
                    `Operation (${t}) not allowed on ${Yc[o]} dataset`,
                    { code: "OPERATION_NOT_ALLOWED" }
                  );
              })(e, t, r),
              a || Jc(e, t);
          },
          Xc = (e, t) => {
            if (!(0, l.isNumber)(t))
              throw new n.DatasetError(`Parameter (${e}) must be a number`, {
                code: "DS_INVALID_ARGUMENT",
              });
          },
          Zc = (e, t) => {
            if (!(0, l.isInteger)(t) || t < 1)
              throw new n.DatasetError(
                `Parameter (${e}) must be a positive integer number`,
                { code: "DS_INVALID_ARGUMENT" }
              );
          },
          ed = (e, t) => {
            if (!(0, l.isFunction)(t))
              throw new n.DatasetError(
                `The callback passed to (${e}) must be a function`,
                { code: "DS_INVALID_ARGUMENT" }
              );
          },
          td = (e, t) => {
            if (!jr(e()))
              throw new n.DatasetError(
                `The dataset didn't load yet. You need to call ${t} inside the onReady for the dataset.`,
                { code: "DS_NOT_LOADED" }
              );
          },
          rd = (e) => {
            if (null == Es({ state: e() }))
              throw new n.DatasetError("There is no current item", {
                code: "DS_NO_CURRENT_ITEM",
              });
          },
          nd = (e, t) => {
            if (e)
              throw new n.DatasetError(
                `The "${t}" function cannot be called on the dataset because the dataset was selected using a repeated item scope selector.\nRead more about repeated item scope selectors: http://wix.to/94BuAAs/$w.Repeater.html#repeated-item-scope`,
                { code: "OPERATION_NOT_ALLOWED" }
              );
          },
          od = (e, t) => {
            if (e === gr)
              throw new n.DatasetError(
                `"${t}" can't be called on a Property Dataset.`,
                { code: "OPERATION_NOT_ALLOWED" }
              );
          },
          ad = (e, t) => {
            if (e)
              throw new n.DatasetError(
                `Operation (${t}) not allowed on a dataset with random sort enabled`,
                { code: "OPERATION_NOT_ALLOWED" }
              );
          },
          id = (e) => {
            let { datasetType: t, siblingDynamicPageUrlGetter: r } = e;
            const o = {
              getNextDynamicPage: async () =>
                null != r ? r.getNextDynamicPageUrl() : null,
              getPreviousDynamicPage: async () =>
                r ? r.getPreviousDynamicPageUrl() : null,
            };
            return (0, l.mapValues)(
              o,
              (e, r) =>
                function () {
                  return (
                    ((e, t) => {
                      if (e !== mr)
                        throw new n.DatasetError(
                          `"${t}" function on the dataset is not allowed. "${t}" can only be called on a Dynamic Page Dataset.`,
                          { code: "OPERATION_NOT_ALLOWED" }
                        );
                    })(t, r),
                    e(...arguments)
                  );
                }
            );
          },
          { Pz8: sd, Cm2: ld, t8M: cd } = e,
          dd = (e) => {
            let {
              store: { dispatch: t, getState: r },
              recordStore: o,
              dataProvider: a,
              eventListeners: { fireEvent: i, register: s },
              controllerStore: c,
              datasetId: d,
              datasetType: u,
              collectionId: p,
              isFixedItem: h,
              siblingDynamicPageUrlGetter: m,
              onIdle: g,
              dispatcher: v,
              onReadyAsync: _,
              resolveDataSourceDependency: E,
              randomSort: I,
            } = e;
            const {
                logger: T,
                errorReporting: S,
                breadcrumbReporting: R,
                verboseReporting: w,
              } = f,
              P = () => {
                f.platform.settings.env.live &&
                  T.log(
                    new Sn({
                      id: 341,
                      collectionId: p,
                      datasetId: d,
                      datasetType: u,
                    })
                  );
              },
              C = async function () {
                try {
                  await t(Uc.flushDraft());
                  const n =
                    ((e = r()), fr.selectLastSavedRecord(e.records) || Zr(r()));
                  return (0, l.cloneDeep)(n);
                } catch (e) {
                  throw (v.dispatch("datasetSaveError"), e);
                }
                var e;
              },
              O = async function (e, a) {
                void 0 === e &&
                  (e = ((e) => {
                    let { state: t } = e;
                    const r = Es({ state: t });
                    return null == r ? 0 : r + 1;
                  })({ state: r() })),
                  od(u, a),
                  td(r, a),
                  Qc(r, a, [ld, cd], u, !1),
                  ad(I, a),
                  Xc("atIndex", e),
                  await C(),
                  gs({ recordStore: o }) &&
                    (await Ns({ index: e, recordStore: o })),
                  ((e) => {
                    let {
                      index: t,
                      datasetSize: { total: r, loaded: o },
                    } = e;
                    if (t < 0 || t > Math.max(r, o))
                      throw new n.DatasetError("Invalid index", {
                        code: "DS_INDEX_OUT_OF_RANGE",
                      });
                  })({ index: e, datasetSize: Ts({ recordStore: o }) }),
                  await t(Uc.newRecord(e));
              };
            return (e) => {
              const f = e
                  ? (e, t) =>
                      S(
                        e,
                        n.UserError.withMessage(
                          `An error occurred in one of ${t} callbacks`
                        )
                      )
                  : l.identity,
                v = {
                  async isIdle() {
                    await new Promise((e) => {
                      const t = g(() => {
                        t(), e();
                      });
                    });
                  },
                  onBeforeSave: (e) => (
                    od(u, "onBeforeSave"),
                    ed("onBeforeSave", e),
                    Qc(r, "onBeforeSave", [ld, cd], u, !1),
                    s("beforeSave", f(e, "beforeSave"))
                  ),
                  onAfterSave: (e) => (
                    od(u, "onAfterSave"),
                    ed("onAfterSave", e),
                    Qc(r, "onAfterSave", [ld, cd], u, !1),
                    s("afterSave", f(e, "afterSave"))
                  ),
                  async save() {
                    od(u, "save"), Qc(r, "save", [ld, cd], u, !1);
                    const e = await C();
                    return zr(r()) && (await t(Uc.reInitWriteOnly())), e;
                  },
                  async getItems(e, t) {
                    od(u, "getItems"),
                      Qc(r, "getItems", [sd, cd], u, !1),
                      Xc("fromIndex", e),
                      Xc("numberOfItems", t);
                    const {
                      items: n,
                      offset: a,
                      datasetSize: i,
                    } = await Uc.doFetch(o, e, t);
                    return {
                      items: n,
                      totalCount: gs({ recordStore: o }) ? void 0 : i.total,
                      offset: a,
                    };
                  },
                  getTotalCount: () => (
                    Qc(r, "getTotalCount", [sd, cd], u, !1),
                    jr(r())
                      ? (Kc(gs({ recordStore: o }), "getTotalCount"),
                        Ts({ recordStore: o }).total)
                      : null
                  ),
                  getCurrentItem: () => {
                    Qc(r, "getCurrentItem", [sd, ld, cd], u);
                    const e = Zr(r());
                    if (!e) return null;
                    const t = (0, l.cloneDeep)(e);
                    if ("widget" === u) {
                      const { _id: e, ...r } = t;
                      return r;
                    }
                    return t;
                  },
                  getCurrentItemIndex: () => (
                    Qc(r, "getCurrentItemIndex", [sd, cd], u),
                    Es({ state: r() })
                  ),
                  async setCurrentItemIndex(e) {
                    od(u, "setCurrentItemIndex"),
                      nd(h, "setCurrentItemIndex"),
                      od(u, "setCurrentItemIndex"),
                      Qc(r, "setCurrentItemIndex", [sd, cd], u, !1),
                      ((e) => {
                        if (!(0, l.isInteger)(e))
                          throw new n.DatasetError(
                            `Parameter (${e}) must be a number`,
                            { code: "PARAMETER_NOT_ALLOWED" }
                          );
                      })(e),
                      await new Promise((e) => N.onReady(e)),
                      qr(r()) || (await C()),
                      await t(Uc.setCurrentIndex(e));
                  },
                  setFieldValue: (e, n) => {
                    td(r, "setFieldValue"),
                      Qc(r, "setFieldValue", [ld, cd], u),
                      rd(r),
                      t(Uc.updateFields({ [e]: (0, l.cloneDeep)(n) }));
                  },
                  setFieldValues: (e) => {
                    td(r, "setFieldValues"),
                      Qc(r, "setFieldValues", [ld, cd], u),
                      rd(r),
                      t(Uc.updateFields((0, l.mapValues)(e, l.cloneDeep)));
                  },
                  async next() {
                    if (
                      (nd(h, "next"),
                      od(u, "next"),
                      td(r, "next"),
                      Qc(r, "next", [sd, cd], u, !1),
                      qr(r()) || (await C()),
                      !N.hasNext())
                    )
                      throw new n.DatasetError(
                        "There are no more items in the dataset",
                        { code: "NO_SUCH_ITEM" }
                      );
                    const e = Es({ state: r() });
                    return (
                      await t(Uc.setCurrentIndex(e + 1)), N.getCurrentItem()
                    );
                  },
                  async previous() {
                    if (
                      (nd(h, "previous"),
                      od(u, "previous"),
                      td(r, "previous"),
                      Qc(r, "previous", [sd, cd], u, !1),
                      qr(r()) || (await C()),
                      !N.hasPrevious())
                    )
                      throw new n.DatasetError(
                        "This is the first item in the dataset",
                        { code: "NO_SUCH_ITEM" }
                      );
                    const e = Es({ state: r() });
                    return (
                      await t(Uc.setCurrentIndex(e - 1)), N.getCurrentItem()
                    );
                  },
                  hasNext: () => (
                    Qc(r, "hasNext", [sd, cd], u),
                    Cs({ state: r(), recordStore: o })
                  ),
                  hasPrevious: () => (
                    Qc(r, "hasPrevious", [sd, cd], u), Ps({ state: r() })
                  ),
                  new: async (e) => O(e, "new"),
                  add: async (e) => O(e, "add"),
                  async remove() {
                    od(u, "remove"),
                      td(r, "remove"),
                      Qc(r, "remove", [cd], u, !1);
                    if (null == Es({ state: r() }))
                      throw new n.DatasetError("Invalid index", {
                        code: "DS_INDEX_OUT_OF_RANGE",
                      });
                    await t(Uc.remove());
                  },
                  revert: async () => (
                    od(u, "revert"),
                    td(r, "revert"),
                    Qc(r, "revert", [ld, cd], u, !1),
                    rd(r),
                    t(Uc.revert())
                  ),
                  async refresh() {
                    td(r, "refresh"),
                      Qc(r, "refresh", [sd, ld, cd], u, !1),
                      await t(Uc.refresh());
                  },
                  onCurrentIndexChanged: (e) => (
                    od(u, "onCurrentIndexChanged"),
                    ed("onCurrentIndexChanged", e),
                    Qc(r, "onCurrentIndexChanged", [cd, sd], u, !1),
                    s("currentIndexChanged", f(e, "currentIndexChanged"))
                  ),
                  onItemValuesChanged: (e) => (
                    ed("onItemValuesChanged", e),
                    Qc(r, "onItemValuesChanged", [cd, ld], u, !1),
                    s("itemValuesChanged", f(e, "itemValuesChanged"))
                  ),
                  onError: (e) => (
                    ed("onError", e),
                    Qc(r, "onError", [cd, sd, ld], u, !1),
                    s("datasetError", f(e, "datasetError"))
                  ),
                  onReady: (e) => (
                    ed("onReady", e),
                    Qc(r, "onReady", [sd, ld, cd], u, !1),
                    jr(r())
                      ? (Promise.resolve(f(e)()), l.noop)
                      : s("datasetReady", f(e, "datasetReady"))
                  ),
                  onReadyAsync: _,
                  async setSort(e) {
                    nd(h, "setSort"),
                      od(u, "setSort"),
                      Qc(r, "setSort", [sd, cd], u, !1),
                      ad(I, "setSort"),
                      ((e) => {
                        if (!e || !(0, l.isFunction)(e._build))
                          throw new n.DatasetError(
                            "The given sort object is invalid",
                            { code: "DS_INVALID_ARGUMENT" }
                          );
                      })(e),
                      await new Promise((e) => N.onReady(e)),
                      qr(r()) || (await C());
                    const o = S(
                      () => e._build(),
                      n.UserError.withMessage("Sort building failed")
                    );
                    await t(Gc((0, l.cloneDeep)(o()))), P();
                  },
                  async setFilter(o) {
                    nd(h, "setFilter"),
                      od(u, "setFilter"),
                      Qc(r, "setFilter", [sd, cd], u, !1),
                      ((e) => {
                        const t = e && (e._build || e.build);
                        if (!(0, l.isFunction)(t))
                          throw new n.DatasetError(
                            "The given filter object is invalid",
                            { code: "DS_INVALID_ARGUMENT" }
                          );
                      })(o),
                      await new Promise((e) => N.onReady(e)),
                      qr(r()) || (await C());
                    const a = S(
                      () => (o._build && o._build()) || (o.build && o.build()),
                      n.UserError.withMessage("Filter building failed")
                    );
                    await t(Bc((0, l.cloneDeep)(a()))), e && P();
                  },
                  loadMore: async () => {
                    nd(h, "loadMore"),
                      od(u, "loadMore"),
                      td(r, "loadMore"),
                      Qc(r, "loadMore", [sd, cd], u, !1),
                      ad(I, "loadMore"),
                      await t(Uc.incrementNumOfPagesToShow());
                  },
                  async nextPage() {
                    if (
                      (nd(h, "nextPage"),
                      od(u, "nextPage"),
                      td(r, "nextPage"),
                      Qc(r, "nextPage", [sd, cd], u, !1),
                      ad(I, "nextPage"),
                      qr(r()) || (await C()),
                      !N.hasNextPage())
                    )
                      throw new n.DatasetError(
                        "There are no more pages in the dataset",
                        { code: "NO_SUCH_PAGE" }
                      );
                    await t(Uc.nextPage());
                    const { items: e } = await Uc.fetchCurrentPage(o, r());
                    return e;
                  },
                  async previousPage() {
                    if (
                      (nd(h, "previousPage"),
                      od(u, "previousPage"),
                      td(r, "previousPage"),
                      Qc(r, "previousPage", [sd, cd], u, !1),
                      ad(I, "previousPage"),
                      qr(r()) || (await C()),
                      !N.hasPreviousPage())
                    )
                      throw new n.DatasetError(
                        "This is the first page in the dataset",
                        { code: "NO_SUCH_PAGE" }
                      );
                    await t(Uc.previousPage());
                    const { items: e } = await Uc.fetchCurrentPage(o, r());
                    return e;
                  },
                  hasNextPage: () => (
                    Qc(r, "hasNextPage", [sd, cd], u),
                    bs({ state: r(), recordStore: o })
                  ),
                  hasPreviousPage: () => (
                    Qc(r, "hasPreviousPage", [sd, cd], u), Os({ state: r() })
                  ),
                  getTotalPageCount: () => (
                    Qc(r, "getTotalPageCount", [sd, cd], u),
                    jr(r())
                      ? (Kc(gs({ recordStore: o }), "getTotalPageCount"),
                        Ss({ state: r(), recordStore: o }))
                      : null
                  ),
                  getCurrentPageIndex: () => (
                    Qc(r, "getCurrentPageIndex", [sd, cd], u),
                    Is({ state: r() })
                  ),
                  async loadPage(e) {
                    Qc(r, "loadPage", [sd, cd], u, !1),
                      nd(h, "loadPage"),
                      od(u, "loadPage"),
                      td(r, "loadPage"),
                      ad(I, "loadPage"),
                      Kc(gs({ recordStore: o }), "loadPage"),
                      ((e, t) => {
                        if ((Zc("pageNumber", e), e > t))
                          throw new n.DatasetError(`Page ${e} does not exist`, {
                            code: "NO_SUCH_PAGE",
                          });
                      })(e, N.getTotalPageCount()),
                      qr(r()) || (await C()),
                      await t(Uc.loadPage(e));
                    const { items: a } = await Uc.fetchCurrentPage(o, r());
                    return a;
                  },
                  inScope: (e, t) => {
                    Qc(r, "inScope", [sd, ld, cd], u, !1);
                    const n = c.getController({ repeaterId: e, itemId: t });
                    return n ? n.staticExports : N;
                  },
                  getPageSize: () => (
                    Qc(r, "getPageSize", [sd, cd], u), ys({ state: r() })
                  ),
                  async setPageSize(e) {
                    od(u, "setPageSize"),
                      Qc(r, "setPageSize", [sd, cd], u, !1),
                      ad(I, "setPageSize"),
                      Zc("size", e),
                      await new Promise((e) => N.onReady(e)),
                      qr(r()) || (await C()),
                      await t(Jt({ size: e }));
                  },
                };
              e ||
                (v.initDataSource = function (e) {
                  let { getData: r, onDataChanged: n, getSchema: o } = e;
                  const i = r();
                  a.setSchemas({ [p]: o() }),
                    a.setStore({
                      recordsByCollectionId: {
                        [p]: i.reduce((e, t) => ((e[t._id] = t), e), {}),
                      },
                      recordInfosByDatasetId: {
                        [d]: {
                          itemIds: i.map((e) => {
                            let { _id: t } = e;
                            return t;
                          }),
                          datasetSize: { total: i.length, loaded: i.length },
                        },
                      },
                    }),
                    n(async (e, r) => {
                      a.setCollectionData({
                        collectionId: p,
                        data: { items: r },
                      }),
                        await t(Uc.refresh());
                    }),
                    E();
                });
              const b = id({ datasetType: u, siblingDynamicPageUrlGetter: m }),
                N = Object.assign(v, b),
                D = {};
              for (const e in N)
                D[e] = (0, l.flow)(
                  (t) =>
                    R(
                      t,
                      Ne.with({
                        category: "datasetAPI",
                        message: `method: ${e} - datasetId:${d}`,
                      })
                    ),
                  (t) => w(t, e),
                  (t) => {
                    return y(
                      t,
                      ((r = e),
                      (e) => {
                        throw (
                          (e instanceof n.UserError
                            ? T.log(
                                new n.UserError(
                                  `datasetApi '${r}' operation failed`,
                                  { cause: e }
                                )
                              )
                            : e instanceof n.ServerError
                            ? T.log(e)
                            : T.log(
                                new n.AppError(
                                  `datasetApi '${r}' operation failed`,
                                  { cause: e }
                                )
                              ),
                          i(
                            "datasetError",
                            r,
                            e instanceof n.ServerValidationError
                              ? e.cause.message
                              : e.cause || e
                          ),
                          e.cause || e)
                        );
                      })
                    );
                    var r;
                  }
                )(N[e]);
              return D;
            };
          },
          ud = function (e) {
            void 0 === e && (e = l.noop);
            let t = !1,
              r = {};
            const n = (e) => (r[e] ? r[e] : (r[e] = [])),
              o = function (e) {
                for (
                  var t = arguments.length,
                    r = new Array(t > 1 ? t - 1 : 0),
                    o = 1;
                  o < t;
                  o++
                )
                  r[o - 1] = arguments[o];
                return Promise.all(n(e).map((e) => e(...r)));
              };
            return {
              register: (e, r) => {
                if (t) return l.noop;
                const o = ((e) =>
                  y(
                    function (t) {
                      for (
                        var r = arguments.length,
                          n = new Array(r > 1 ? r - 1 : 0),
                          o = 1;
                        o < r;
                        o++
                      )
                        n[o - 1] = arguments[o];
                      return Promise.resolve(e(t, ...n));
                    },
                    (e) => Promise.reject(e)
                  ))(r);
                return (
                  n(e).push(o),
                  () => {
                    (0, l.remove)(n(e), (e) => e === o);
                  }
                );
              },
              executeHooks: o,
              fireEvent: function (t) {
                for (
                  var r = arguments.length,
                    n = new Array(r > 1 ? r - 1 : 0),
                    a = 1;
                  a < r;
                  a++
                )
                  n[a - 1] = arguments[a];
                return (
                  f.logger.log(
                    new De(De.types.DS_API.TRIGGERED, {
                      eventName: t,
                      eventArgs: n,
                    })
                  ),
                  e(t, ...n),
                  o(t, ...n)
                );
              },
              dispose: () => {
                (t = !0), (r = {});
              },
            };
          };
        function pd(e) {
          return e.role === j;
        }
        function fd(e, t, r, n) {
          e.log(
            new Ne({
              category: "components",
              message: `${r} loadMoreButton state changed to ${
                n ? "visible" : "hidden"
              } (dataset: ${t})`,
            })
          );
        }
        function hd(e, t, r, n) {
          e.log(
            new Ne({
              category: "components",
              message: `${r} loadMoreButton state changed to ${
                n ? "enabled" : "disabled"
              } (dataset: ${t})`,
            })
          );
        }
        const md = (e) =>
            (0, l.uniqBy)(
              e.filter((e) => {
                let { enabled: t } = e;
                return t;
              }),
              (e) => {
                let { id: t } = e;
                return t;
              }
            ),
          gd = [M, U, O, J, ...le],
          yd = (e) =>
            md(e).filter((e) => {
              let { role: t, isInput: r } = e;
              return r && !gd.includes(t);
            }),
          vd = (e, t, r, n) => {
            e.enabled != t &&
              (t ? e.enable() : e.disable(),
              r.log(
                new Ne({
                  category: "components",
                  message: `${e.id} changed to ${
                    t ? "enabled" : "disabled"
                  } (dataset: ${n})`,
                })
              ));
          },
          _d = [D, "imageButtonRole", "stylableButtonRole"],
          Ed = (e, t) =>
            md(e)
              .filter((e) => {
                let { role: t } = e;
                return (0, l.includes)(_d, t);
              })
              .filter((e) => {
                var r;
                let { connectionConfig: n } = e;
                return (0, l.includes)(
                  t,
                  null == n || null == (r = n.events) || null == (r = r.onClick)
                    ? void 0
                    : r.action
                );
              }),
          Id = {
            next: "previous",
            previous: "next",
            nextPage: "previousPage",
            previousPage: "nextPage",
          },
          Td = (e, t, r, n, o) => {
            if (e.enabled !== t) {
              if (t) e.enable();
              else {
                var a;
                e.disable();
                const t =
                    null == (a = e.connectionConfig) ||
                    null == (a = a.events) ||
                    null == (a = a.onClick)
                      ? void 0
                      : a.action,
                  r = f.lastAction.get();
                if (
                  (null == r ? void 0 : r.datasetId) === n &&
                  (null == r ? void 0 : r.action) === t &&
                  Id[t]
                ) {
                  const e =
                    ((i = Id[t]),
                    o.find((e) => {
                      var t;
                      return (
                        (null == (t = e.connectionConfig) ||
                        null == (t = t.events) ||
                        null == (t = t.onClick)
                          ? void 0
                          : t.action) === i
                      );
                    }));
                  e && (e.focus(), f.lastAction.clear());
                }
              }
              var i;
              r.log(
                new Ne({
                  category: "components",
                  message: `${e.id} changed to ${
                    t ? "enabled" : "disabled"
                  } (dataset: ${n})`,
                })
              );
            }
          },
          Sd = [
            (e) => {
              let {
                store: { getState: t },
                logger: r,
                recordStore: n,
                datasetId: o,
                components: a,
              } = e;
              const i = a.filter(pd);
              if (0 !== i.length)
                return () => {
                  const e = t(),
                    a = Is({ state: e }),
                    s = ws({ state: e, recordStore: n }),
                    l = 1 === a && !s;
                  for (const { id: e, loadMoreButton: t } of i)
                    if (l) t.visible && (t.hide(), fd(r, o, e, !1));
                    else {
                      if (
                        (t.hidden && (t.show(), fd(r, o, e, !0)),
                        t.enabled === s)
                      )
                        continue;
                      s ? t.enable() : t.disable(), hd(r, o, e, s);
                    }
                };
            },
            (e) => {
              let {
                store: { getState: t },
                logger: r,
                datasetId: n,
                components: o,
              } = e;
              const a = yd(o);
              if (0 !== a.length)
                return () => {
                  const e = Wr(t());
                  a.forEach((t) => {
                    vd(t, e, r, n);
                  });
                };
            },
            (e) => {
              let {
                store: { getState: t },
                logger: r,
                recordStore: n,
                datasetId: o,
                components: a,
                randomSort: i,
              } = e;
              const s = {
                  new: () => !qr(t()) && !i,
                  save: () => Wr(t()),
                  revert: () => Wr(t()),
                  remove: () => Wr(t()),
                  next: () => Cs({ state: t(), recordStore: n }),
                  previous: () => Ps({ state: t() }),
                  nextPage: () => bs({ state: t(), recordStore: n }),
                  previousPage: () => Os({ state: t() }),
                  nextDynamicPage: () => sn(t()).hasUrl(),
                  previousDynamicPage: () => ln(t()).hasUrl(),
                  loadMore: () => ws({ state: t(), recordStore: n }),
                },
                l = Ed(a, Object.keys(s));
              if (0 !== l.length)
                return () => {
                  l.forEach((e) => {
                    var t;
                    const n =
                      null == (t = e.connectionConfig) ||
                      null == (t = t.events) ||
                      null == (t = t.onClick)
                        ? void 0
                        : t.action;
                    if (!n || !s[n]) return;
                    const a = s[n]();
                    Td(e, a, r, o, l);
                  });
                };
            },
          ],
          Rd = (e) => {
            const { subscribe: t, getState: r } = e.store,
              n = Sd.map((t) => t(e)).filter((e) => !!e);
            return 0 === n.length
              ? l.noop
              : t(() => {
                  jr(r()) && n.forEach((e) => e());
                });
          },
          wd = {
            SHORT_DATE: "SHORT_DATE",
            MEDIUM_DATE: "MEDIUM_DATE",
            LONG_DATE: "LONG_DATE",
            FULL_DATE: "FULL_DATE",
            SHORT_DATE_TIME: "SHORT_DATE_TIME",
            LONG_DATE_TIME: "LONG_DATE_TIME",
            FULL_DATE_TIME: "FULL_DATE_TIME",
            MEDIUM_TIME_12: "MEDIUM_TIME_12",
            MEDIUM_TIME_24: "MEDIUM_TIME_24",
            LONG_TIME_12: "LONG_TIME_12",
            LONG_TIME_24: "LONG_TIME_24",
            HOUR_ONLY: "HOUR_ONLY",
            MINUTE_ONLY: "MINUTE_ONLY",
            YEAR_ONLY: "YEAR_ONLY",
            MONTH_ONLY: "MONTH_ONLY",
            SHORT_MONTH_ONLY: "SHORT_MONTH_ONLY",
            DAY_ONLY: "DAY_ONLY",
          },
          Pd =
            (new Set([
              wd.SHORT_DATE_TIME,
              wd.LONG_DATE_TIME,
              wd.FULL_DATE_TIME,
              wd.MEDIUM_TIME_12,
              wd.MEDIUM_TIME_24,
              wd.LONG_TIME_12,
              wd.LONG_TIME_24,
              wd.HOUR_ONLY,
              wd.MINUTE_ONLY,
            ]),
            {
              [wd.SHORT_DATE]: {
                day: "numeric",
                month: "numeric",
                year: "2-digit",
              },
              [wd.MEDIUM_DATE]: {
                day: "numeric",
                month: "short",
                year: "numeric",
              },
              [wd.LONG_DATE]: {
                day: "numeric",
                month: "long",
                year: "numeric",
              },
              [wd.FULL_DATE]: {
                day: "numeric",
                month: "long",
                year: "numeric",
                weekday: "long",
              },
              [wd.SHORT_DATE_TIME]: {
                day: "numeric",
                month: "numeric",
                year: "2-digit",
                hour: "numeric",
                minute: "numeric",
              },
              [wd.LONG_DATE_TIME]: {
                day: "numeric",
                month: "long",
                year: "numeric",
                hour: "numeric",
                minute: "numeric",
                second: "numeric",
              },
              [wd.FULL_DATE_TIME]: {
                day: "numeric",
                month: "long",
                year: "numeric",
                hour: "numeric",
                minute: "numeric",
                second: "numeric",
                weekday: "long",
                timeZoneName: "short",
              },
              [wd.MEDIUM_TIME_12]: {
                minute: "numeric",
                hour: "numeric",
                hour12: !0,
              },
              [wd.MEDIUM_TIME_24]: {
                minute: "numeric",
                hour: "numeric",
                hour12: !1,
              },
              [wd.LONG_TIME_12]: {
                minute: "numeric",
                hour: "numeric",
                second: "numeric",
                hour12: !0,
              },
              [wd.LONG_TIME_24]: {
                minute: "numeric",
                hour: "numeric",
                second: "numeric",
                hour12: !1,
              },
              [wd.HOUR_ONLY]: { hour: "numeric" },
              [wd.MINUTE_ONLY]: { minute: "numeric" },
              [wd.YEAR_ONLY]: { year: "numeric" },
              [wd.MONTH_ONLY]: { month: "long" },
              [wd.SHORT_MONTH_ONLY]: { month: "short" },
              [wd.DAY_ONLY]: { weekday: "long" },
            }),
          Cd = (e) => (0, l.isEqual)(!1, e);
        function Od(e, t) {
          return (0, l.mapValues)(t, (t, r) =>
            e(r)
              .map((e) =>
                (function (e, t) {
                  switch (e) {
                    case "number":
                      return Number(t);
                    case "boolean":
                      if ("string" == typeof t)
                        return (
                          "true" === t.toLowerCase() || "1" === t.toLowerCase()
                        );
                      break;
                    case "text":
                      if (null != t && "function" == typeof t.toString)
                        return t.toString();
                  }
                  return t;
                })(e, t)
              )
              .getOrElse(t)
          );
        }
        const bd = function (e, t, r, o, a, i, s, c, d) {
            const { logger: u, errorReporting: p, breadcrumbReporting: h } = f,
              m = (e, t) =>
                h(
                  t,
                  Ne.with({
                    category: "effects",
                    message: e,
                    data: { datasetId: a },
                  })
                );
            function g(e, r) {
              d({ phase: "updateComponents" }), t.onCurrentRecordModified(r, e);
            }
            function y(e) {
              for (
                var t = arguments.length,
                  r = new Array(t > 1 ? t - 1 : 0),
                  o = 1;
                o < t;
                o++
              )
                r[o - 1] = arguments[o];
              return p(
                s,
                n.AppError.withMessage(`Dataset ${e} event execution failed`)
              )(e, ...r);
            }
            function v() {
              return (
                c.dispatch("dataLoadSuccess"), Promise.all(t.onRecordsLoaded())
              );
            }
            const _ = (e) => {
              throw new n.DatasetError(e, { code: "DS_OPERATION_FAILED" });
            };
            return {
              goToRecordByIndex: (t, r, n) => ({
                run: m("goToRecordByIndex", async function () {
                  let o;
                  gs({ recordStore: e }) &&
                    (await Ns({ index: r, recordStore: e }));
                  try {
                    o = ((e) => {
                      let { recordStore: t, index: r } = e;
                      const { total: n, loaded: o } = t().fold(
                        (e) => {
                          throw e;
                        },
                        (e) => e.getDatasetSize()
                      );
                      return Math.max(Math.min(r, Math.max(n, o) - 1), 0);
                    })({ recordStore: e, index: r });
                  } catch (e) {
                    _(e);
                  }
                  if (t !== o || n) {
                    const t = await ((a = o),
                    e().fold(_, (e) => e.getRecords(a, 1)));
                    return t.matchWith({
                      Empty: () => Uc.GoToIndexResult.NoRecord(),
                      Results: (e) => {
                        let { items: t } = e;
                        return Uc.GoToIndexResult.Record(o, t[0]);
                      },
                    });
                  }
                  return Uc.GoToIndexResult.InvalidIndex();
                  var a;
                }),
                isQueued: !0,
                resultActionCreator: Uc.goToRecordByIndexResult,
              }),
              setFieldsInCurrentRecord: (t, n, o) => ({
                run: m("setFieldsInCurrentRecord", function () {
                  const a = Od(r, t);
                  return e().fold(_, (e) =>
                    e.setFieldsValues(n, a, o).fold(
                      (e) => {
                        throw e;
                      },
                      () => {}
                    )
                  );
                }),
                isQueued: !1,
              }),
              revertChanges: (t, r) => ({
                run: m("revertChanges", function () {
                  e().chain((e) => e.resetDraft(t, r)), g();
                }),
                isQueued: !1,
                resultActionCreator: Uc.revertResult,
              }),
              saveRecord: (t, r) => ({
                run: m("saveRecord", async function () {
                  return (
                    await (u.log(
                      new De(De.types.DS_API.TRIGGERED, {
                        eventName: "beforeSave",
                      })
                    ),
                    o("beforeSave")
                      .then((e) => e.some(Cd))
                      .catch((e) => ({ error: e }))
                      .then((e) => {
                        if (e)
                          throw new n.DatasetError(
                            `Operation cancelled by user code. ${
                              (0, l.isBoolean)(e) ? "" : e.error
                            }`,
                            { code: "DS_OPERATION_CANCELLED" }
                          );
                      })),
                    e().fold(
                      () => !1,
                      async (e) => {
                        if (e.hasDraft(t)) {
                          !(function (e) {
                            const t = i.filter((t) => !t.isValid(e));
                            if (
                              (t.forEach((e) => e.updateValidityIndication()),
                              t.length)
                            )
                              throw new n.DatasetError(
                                "Some of the elements validation failed",
                                { code: "DS_VALIDATION_ERROR" }
                              );
                          })(r);
                          const o = await e.saveRecord(t);
                          return (
                            y("afterSave", r, o),
                            c.dispatch("afterSave", r, o),
                            o
                          );
                        }
                      }
                    )
                  );
                }),
                isQueued: !0,
                resultActionCreator: Uc.saveRecordResult,
              }),
              removeCurrentRecord: (t) => ({
                run: m("removeCurrentRecord", () =>
                  (function (t) {
                    return e().fold(_, (e) => e.removeRecord(t));
                  })(t)
                ),
                isQueued: !0,
                resultActionCreator: Uc.removeCurrentRecordResult,
              }),
              newRecord: (t, r) => ({
                run: m("newRecord", () =>
                  (function (t, r) {
                    return e().fold(_, (e) => e.newRecord(t, r));
                  })(t, r)
                ),
                isQueued: !0,
                resultActionCreator: Uc.newRecordResult,
              }),
              fireEvent: function (e) {
                for (
                  var t = arguments.length,
                    r = new Array(t > 1 ? t - 1 : 0),
                    n = 1;
                  n < t;
                  n++
                )
                  r[n - 1] = arguments[n];
                return { run: m("fireEvent", () => y(e, ...r)), isQueued: !1 };
              },
              notifyIndexChange: (e) => ({
                run: m("notifyIndexChange", () => {
                  d({ phase: "notifyIndexChange" }),
                    t.onCurrentIndexChanged(),
                    y("currentIndexChanged", e);
                }),
                isQueued: !1,
              }),
              notifyRecordSetLoaded: () => ({
                run: m("notifyRecordSetLoaded", v),
                isQueued: !0,
              }),
              updateCurrentView: (e) => ({
                run: m(
                  "updateCurrentView",
                  () => (
                    d({ phase: "updateCurrentView" }),
                    Promise.all(t.onCurrentViewChanged())
                  )
                ),
                isQueued: !0,
                resultActionCreator: Uc.updateCurrentViewResult,
              }),
              refresh: (t, r, n) => ({
                run: m("refresh", async function () {
                  return e().fold(
                    _,
                    async (e) => (
                      e.reset(),
                      n
                        ? Uc.GoToIndexResult.Record(0, e.newRecord(0, r))
                        : e.getRecords(0, 1).then((e) =>
                            e.matchWith({
                              Empty: () => Uc.GoToIndexResult.NoRecord(),
                              Results: (e) => {
                                let { items: t } = e;
                                return Uc.GoToIndexResult.Record(0, t[0]);
                              },
                            })
                          )
                    )
                  );
                }),
                isQueued: !0,
                resultActionCreator: Uc.refreshResult,
              }),
              updateComponents: (e, t) => ({
                run: m("updateComponents", () => {
                  g(e, t);
                }),
                isQueued: !1,
              }),
            };
          },
          Nd = (e) => ys({ state: e }),
          Dd = (e) => sn(e).shouldLoadUrl(),
          Ad = (e) => ln(e).shouldLoadUrl(),
          Fd = (e) => {
            let { getNextDynamicPageUrl: t, getPreviousDynamicPageUrl: r } = e;
            const n = {
                run: t,
                isQueued: !0,
                resultActionCreator: (e, t) => ({
                  type: Cr,
                  error: e,
                  payload: t,
                }),
              },
              o = {
                run: r,
                isQueued: !0,
                resultActionCreator: (e, t) => ({
                  type: Or,
                  error: e,
                  payload: t,
                }),
              },
              a = (e) => {
                let { hasChangedToTrue: t } = e;
                const r = [];
                return t(Dd) && r.push(n), t(Ad) && r.push(o), r;
              };
            return (e) => (0, l.flatten)([a].map((t) => t(e)));
          },
          xd = /[^{}]+(?=\})/g,
          Ld = /[^\dA-Za-z]/g,
          Md = async (e) => {
            let {
              dataProvider: t,
              dynamicPagesData: {
                dynamicPageData: r,
                datasetConfig: {
                  dataset: { sort: n, collectionName: o },
                },
                items: a,
              },
            } = e;
            const i = (await t.getSort({ sort: n, collectionId: o })) || [],
              { dynamicUrl: s, userDefinedFilter: c } = r,
              d = (0, Rn.aU)(a)[0],
              { fieldName: u, fieldDefinition: p } = $d({
                dynamicUrl: s,
                schema: t.getSchema(o),
              }),
              f =
                s && d
                  ? p &&
                    (!(m = p).queryOperators ||
                      [
                        se.AllowedFilterOperator.gt,
                        se.AllowedFilterOperator.lt,
                      ].every((e) => m.queryOperators.includes(e)))
                    ? [u]
                    : ((h = s),
                      (h = ((e) =>
                        e.replace(/(\/{2,})/g, "/").replace(/^\//, ""))(h)),
                      {
                        fields: h.match(xd) || [],
                        nonFields: h
                          .replace(xd, "")
                          .split(Ld)
                          .filter((e) => !!e),
                      }).fields
                  : [];
            var h, m;
            const g = Ud(i),
              y = (0, l.difference)(f, g),
              v = kd([...i, ...Bd(y)]),
              _ = [...g, ...y];
            return {
              dynamicUrl: s,
              userDefinedFilter: c,
              dynamicUrlPatternFieldsValues: Gd(d, _, f),
              sort: v,
              sortFields: _,
              patternFields: f,
            };
          },
          Ud = (e) =>
            (0, l.flatten)(e.map((e) => Object.keys(e).map((e) => e))),
          kd = (e) => e.reduce((e, t) => Object.assign(e, t), {}),
          Bd = (e) => e.map((e) => ({ [e]: "asc" })),
          Gd = (e, t, r) => {
            const n = r.concat(t);
            return r.length ? (0, l.pick)(e, n) : null;
          },
          Vd = async (e) => {
            let {
              dataProvider: t,
              collectionName: r,
              directionTowardSibling: n,
              dynamicPagesData: o,
            } = e;
            const {
              dynamicUrl: a,
              userDefinedFilter: i,
              dynamicUrlPatternFieldsValues: s,
              sort: l,
              sortFields: c,
              patternFields: d,
            } = o ? await Md({ dynamicPagesData: o, dataProvider: t }) : {};
            if (null == a || !d.length) return null;
            const u = await t.getSibling({
                collectionName: r,
                sort: l,
                sortFields: c,
                directionTowardSibling: n,
                fieldValues: s,
                filter: i,
              }),
              { fieldName: p } = $d({ dynamicUrl: a, schema: t.getSchema(r) });
            return u && p ? u[p] : void 0;
          },
          $d = (e) => {
            let { schema: t, dynamicUrl: r } = e;
            const [n, o] =
              Object.entries(t.fields).find((e) => {
                let [t, n] = e;
                return (
                  n.type === se.FieldType.pageLink &&
                  n.calculator.config.pattern === r
                );
              }) || [];
            return { fieldName: n, fieldDefinition: o };
          },
          jd = (e, t) => {
            try {
              return qd(e(t));
            } catch (e) {
              return zd(e);
            }
          },
          qd = (e) => ({ value: e, then: (t) => jd(t, e), catch: () => qd(e) }),
          zd = (e) => ({ error: e, then: () => zd(e), catch: (t) => jd(t, e) }),
          Wd = { resolve: qd, reject: zd },
          Hd = (e) => {
            let { recordStore: t, offset: r } = e;
            const { logger: n } = f;
            return t().fold(
              () => Promise.resolve(Be.Maybe.Nothing()),
              (e) =>
                e.hasSeedData()
                  ? ((e) =>
                      e.getSeedRecords().matchWith({
                        Empty: () => Wd.resolve(Be.Maybe.Nothing()),
                        Results: (e) => {
                          let { items: t } = e;
                          return Wd.resolve(Be.Maybe.Just(t[0]));
                        },
                      }))(e)
                  : n.log(
                      new be("dataset/pageReady/getData", () =>
                        ((e) =>
                          e
                            .seed()
                            .then(() =>
                              e.getRecords(r, 1).then((e) =>
                                e.chain((e) => {
                                  let { items: t } = e;
                                  return Be.Maybe.Just(t[0]);
                                })
                              )
                            )
                            .catch(
                              (e) => (
                                n.logError(e, "Fetch initial data failed"),
                                Be.Maybe.Nothing()
                              )
                            ))(e)
                      )
                    )
            );
          },
          Yd = (e) => {
            let {
              shouldFetchInitialData: t,
              recordStore: r,
              store: n,
              filter: o,
              sort: a,
              datasetIsDeferred: i,
              modeIsSSR: s,
              queueMicrotask: l,
              datasetIsReal: c,
              collectionId: d,
              filterResolver: u,
              dependencyManager: p,
              getSchemas: h,
              schemasLoading: m,
              getUserFilterInitialData: y,
              datasetId: v,
            } = e;
            const _ = () => {
                const e =
                  ((i = n.getState()),
                  Pr.getUserFilterConnectionProps(i.config));
                var i;
                const s = Rl.getOffset(f.datasetStore[v]),
                  l = t ? Hd({ recordStore: r, offset: s }) : Promise.resolve();
                if (!(c && (null == e ? void 0 : e.length) > 0))
                  return l.then((e) => Promise.resolve([e]));
                const p = u(o)
                  .map(async (t) => {
                    const r = y();
                    if (r) return n.dispatch(Mc(r)), r;
                    await m;
                    const o = h(),
                      i = o[d];
                    if (i) {
                      const r = await Ro({
                        datasetConfigSort: a,
                        getSchema: () => i,
                      });
                      !f.platform.settings.env.live ||
                        (a && 0 !== a.length) ||
                        !r ||
                        self.setTimeout(() =>
                          f.logger.log(new Sn({ id: 901, collectionId: d }))
                        );
                      try {
                        const a =
                          await f.dataFetcher.fetchUserFilterInitialData({
                            filter: t,
                            sort: r,
                            userFilterConnectionProps: e,
                            schema: i,
                            schemas: o,
                          });
                        return n.dispatch(Mc(a)), a;
                      } catch (e) {
                        f.logger.logError(
                          e,
                          "Failed to fetch user filter initial data for dataset",
                          { datasetId: v }
                        );
                      }
                    }
                  })
                  .getOrElse(null);
                return Promise.all([l, p]);
              },
              E = p.getDependencyResolutionPromise(o),
              I =
                i &&
                ((e, t) => {
                  const { promise: r, resolve: n } = new g();
                  return e || t(n), r;
                })(s, l),
              { waitingForUserInput: T, resolveUserInputDependency: S } =
                Qs(o) &&
                (() => {
                  const { promise: e, resolve: t } = new g();
                  return {
                    waitingForUserInput: e,
                    resolveUserInputDependency: t,
                  };
                })(),
              { waitingForDataSource: R, resolveDataSourceDependency: w } =
                wl(f.datasetStore[v]) &&
                (() => {
                  const { promise: e, resolve: t } = new g();
                  return {
                    waitingForDataSource: e,
                    resolveDataSourceDependency: t,
                  };
                })(),
              P = [E, I, T, R].filter((e) => Boolean(e));
            return {
              fetchingInitialData: P.length ? Promise.all(P).then(_) : _(),
              resolveUserInputDependency: () => S && S(),
              resolveDataSourceDependency: () => {
                w && w();
              },
            };
          },
          Kd = (e) => {
            let { value: t, fieldName: r, record: n, getFieldType: o } = e;
            const a = ((e) => {
              let { value: t, currentValue: r, fieldType: n } = e;
              return n === se.FieldType.date && xi(t)
                ? Bi(t)
                : Fi(r) && xi(t)
                ? Li({ time: r, date: t })
                : xi(r) && Fi(t)
                ? Li({ time: t, date: r })
                : t;
            })({
              value: t,
              currentValue: (0, l.get)(n, r),
              fieldType: o(r).getOrElse(null),
            });
            (0, l.set)(n, r, a);
          },
          Jd = (e, t) => {
            const r = ["value", "checked"];
            return e.reduce((e, n) => {
              var o;
              const a =
                (null == (o = n.connectionConfig) ? void 0 : o.properties) ||
                {};
              return (
                r.forEach((r) => {
                  (0, l.has)(a, r) &&
                    Kd({
                      value: n.getValue({ propPath: r }),
                      fieldName: a[r].fieldName,
                      record: e,
                      getFieldType: t,
                    });
                }),
                e
              );
            }, {});
          },
          Qd = (e, t, r) => {
            var n;
            return (
              t === r ||
              (null == (n = e[t]) ? void 0 : n.some((t) => Qd(e, t, r)))
            );
          },
          Xd = (e) => {
            let {
              components: t,
              connectionsGraph: r,
              updatedCompIds: n,
              datasetIsReal: o,
            } = e;
            const a = t.filter((e) =>
              ((e) => {
                let {
                  component: t,
                  updatedCompIds: r,
                  datasetIsReal: n,
                  connectionsGraph: o,
                } = e;
                if (r.length && n) {
                  const { id: e } = t;
                  return r.some((t) => Qd(o, e, t) || Qd(o, t, e));
                }
                return !0;
              })({
                component: e,
                connectionsGraph: r,
                updatedCompIds: n,
                datasetIsReal: o,
              })
            );
            return a.some((e) => {
              let { role: t } = e;
              return t === O;
            })
              ? t
              : a;
          },
          Zd = (e) => e.split("_componentId_")[0],
          eu = (e, t) => {
            const { logger: r } = f;
            return (o, a, i) => {
              const s = ((e, t) => (0, l.isNull)(e) && (0, l.isNull)(t))(o, a);
              if (s)
                return void r.log(
                  new n.AppError(
                    "onChangeHandler invoked with illegal arguments",
                    {
                      extra: {
                        arguments: {
                          before: o,
                          after: a,
                          componentIdToExclude: i,
                        },
                      },
                    }
                  )
                );
              if (((e) => (0, l.isNull)(e))(o))
                return void t(Uc.refreshCurrentView()).catch(() => {});
              const c = Zr(e());
              if (((e, t) => (0, l.isNull)(t))(0, a))
                return (
                  Gl(o, c) && t(Uc.refreshCurrentRecord()).catch(() => {}),
                  void t(Uc.refreshCurrentView()).catch(() => {})
                );
              if (((e, t) => Gl(e, t))(o, c)) {
                const r = Es({ state: e() });
                t(Uc.setCurrentRecord(a, r, i)).catch(() => {});
              }
            };
          },
          tu = (e) => {
            let {
              detailsDatasetApis: t,
              masterDatasetApi: r,
              controllerConfig: o,
              unsubscribeHandlers: a,
            } = e;
            const { logger: i } = f;
            t.forEach((e) => {
              const t = () => {
                a.push(
                  ru({
                    masterDatasetApi: r,
                    masterDatasetConfig: o,
                    detailsDatasetApi: e,
                  })
                );
              };
              try {
                a.push(r.onReady(t));
              } catch (e) {
                i.log(
                  new Ae(
                    new n.DatasetError(
                      "The dataset cannot filter by the dynamic dataset because the field used to build this page's URL is empty",
                      { code: "DS_EMPTY_URL_FIELD", cause: e }
                    ),
                    "error"
                  )
                );
              }
            });
          },
          ru = (e) => {
            let {
              masterDatasetConfig: t,
              masterDatasetApi: r,
              detailsDatasetApi: n,
            } = e;
            const o = tr(t.dataset);
            let a, i;
            return (
              o !== Le &&
                (a = r.onCurrentIndexChanged(() =>
                  n.onReady(() => n.refresh())
                )),
              o !== xe && (i = r.onItemValuesChanged(() => n.refresh())),
              () => [a, i].forEach((e) => (null == e ? void 0 : e()))
            );
          },
          nu = (e) => ({
            id: e.id,
            role: e.role,
            isValidConnection: () => !0,
            bind: () => {},
            clear: () => e.clear(),
            hide: () => e.hide(),
            show: (t) => e.show(t),
            resetUserFilter: () => {},
            onRecordsLoaded: async () => {},
            onCurrentViewChanged: async () => {},
            onCurrentIndexChanged: async () => {},
            onCurrentRecordModified: async () => {},
          }),
          ou = (e) => !!e && Object.values(e).some((e) => !(0, l.isEmpty)(e)),
          au = (e, t, r) => {
            const {
                logger: o,
                platform: { location: a, utils: i, executeTpaAction: s },
              } = f,
              {
                getSchema: c,
                getState: d,
                getFieldType: u,
                wixFormatter: p,
                modeIsLivePreview: h,
                datasetId: m,
              } = r,
              g = (n) => {
                Ls({
                  currentRecord: Zr(d()),
                  previousRecord: n,
                  component: e,
                  connectionConfig: t,
                  formatter: p,
                  modeIsLivePreview: h,
                  getFieldType: u,
                  getSchema: c,
                  logger: o,
                  recordStore: r.recordStore,
                  actions: r.actions,
                });
              },
              y = (e) =>
                e.matchWith({
                  Empty() {},
                  Loading() {},
                  Loaded(e) {
                    let { url: t } = e;
                    a.navigateTo(t);
                  },
                }),
              v = (t) => {
                const { datasetApi: c, getState: d, actions: u } = r;
                (0, l.forEach)(t, (t, r) => {
                  e.on(r, async () => {
                    if (!t) return;
                    const { action: e, postAction: r } = t;
                    try {
                      if (
                        (f.lastAction.set({ action: e, datasetId: m }),
                        e.startsWith(yi))
                      ) {
                        const t = c.getCurrentItem();
                        return void (await s({ currentItem: t, action: e }));
                      }
                      if ("nextDynamicPage" === e) return y(sn(d()));
                      if ("previousDynamicPage" === e) return y(ln(d()));
                      if ("applyUserInputFilters" === e) return u.refresh();
                      if ("resetUserFilter" === e)
                        return u.resetUserInputFilters();
                      const t = await Promise.resolve(c[e]());
                      if (r && r.navigate) {
                        const e = ((e, t) =>
                          e.fieldName
                            ? Ni(t, e.fieldName)
                            : e.linkObject
                            ? i.links.toUrl(e.linkObject)
                            : void 0)(r.navigate, t);
                        a.navigateTo(e);
                      }
                    } catch (t) {
                      t instanceof n.DataBindingError ||
                        o.log(
                          new n.AppError(`${e} operation failed:`, { cause: t })
                        );
                    }
                  });
                });
              };
            return {
              ...nu(e),
              isValidConnection: () => ou(t),
              bind() {
                const { events: n, behaviors: o } = t;
                n && v(n),
                  o &&
                    ((t) => {
                      const {
                          dispatcher: n,
                          eventListeners: { register: o },
                        } = r,
                        a = e.getValue({ propPath: "html" }),
                        i = `<div aria-hidden="true">${a}</div>`;
                      e.setValue(i, { propPath: "html" }),
                        e.setValue("polite", {
                          propPath: "accessibility.ariaLive",
                        });
                      const s = { state: { type: "untriggered" } },
                        l = () => {
                          if ((e.show(), "untriggered" === s.state.type)) {
                            const t = setTimeout(() => {
                              "pendingTriggering" === s.state.type &&
                                (e.setValue(
                                  `${i}<div style="height:0;width:0;overflow:hidden">${a}</div>`,
                                  { propPath: "html" }
                                ),
                                (s.state = { type: "triggered" }));
                            }, 150);
                            s.state = { type: "pendingTriggering", timerId: t };
                          }
                        },
                        c = () => {
                          e.hide(),
                            "untriggered" !== s.state.type &&
                              ("pendingTriggering" === s.state.type
                                ? clearTimeout(s.state.timerId)
                                : e.setValue(i, { propPath: "html" }),
                              (s.state = { type: "untriggered" }));
                        };
                      o("beforeSave", c),
                        o("itemValuesChanged", c),
                        t.forEach((e) => {
                          switch (e.type) {
                            case "saveSuccessFeedback":
                              o("afterSave", l);
                              break;
                            case "saveFailureFeedback":
                              n.subscribe("datasetSaveError", l);
                          }
                        });
                    })(o);
              },
              clear() {
                const { getFieldType: n } = r,
                  { properties: o } = t;
                (0, l.forEach)(o, (t, r) => {
                  const o = n(t.fieldName).getOrElse(void 0);
                  e.clear({ propPath: r, fieldType: o, binding: t });
                });
              },
              async onRecordsLoaded() {
                const { behaviors: t } = e.connectionConfig;
                g(),
                  !h &&
                    t &&
                    t.forEach(() => {
                      e.hide();
                    });
              },
              async onCurrentViewChanged() {
                g();
              },
              async onCurrentIndexChanged() {
                g();
              },
              async onCurrentRecordModified(e) {
                g(e);
              },
            };
          };
        const iu = (e, t) => {
            return (
              (r = e),
              (n = t),
              Object.defineProperties(
                {},
                {
                  ...Object.getOwnPropertyDescriptors(r),
                  ...Object.getOwnPropertyDescriptors(n),
                }
              )
            );
            var r, n;
          },
          su = (e) => {
            const t = {
              getValue: () => e.data,
              setValue(t) {
                e.data = t;
              },
              clear() {
                e.data = [];
              },
              onItemReady(t) {
                e.onItemReady(t);
              },
              onItemRemoved(t) {
                e.onItemRemoved(t);
              },
            };
            return iu(pu(e), t);
          },
          lu = (e) => {
            const { loadMoreButton: t } = e,
              r = {
                loadMoreButton: {
                  get hidden() {
                    return "hidden" in t && Boolean(t.hidden);
                  },
                  get visible() {
                    return !r.loadMoreButton.hidden;
                  },
                  hide() {
                    r.loadMoreButton.hidden || null == t.hide || t.hide();
                  },
                  show() {
                    r.loadMoreButton.visible || null == t.show || t.show();
                  },
                  get disabled() {
                    return "disabled" in t && Boolean(t.disabled);
                  },
                  get enabled() {
                    return !r.loadMoreButton.disabled;
                  },
                  disable() {
                    r.loadMoreButton.disabled ||
                      null == t.disable ||
                      t.disable();
                  },
                  enable() {
                    r.loadMoreButton.enabled || null == t.enable || t.enable();
                  },
                  onClick(e) {
                    null == t.onClick || t.onClick(e);
                  },
                },
              };
            return iu(su(e), r);
          },
          cu = (e) => "onChange" in e && ("value" in e || "checked" in e),
          du = (e, t) => {
            const r = t.split("."),
              n = r.slice(0, -1),
              [o] = r.slice(-1);
            return { obj: n.length > 0 ? (0, l.get)(e, n) : e, prop: o };
          },
          uu = (e) => {
            if (f.platform.settings.env.builder || !e || !e.parent) return;
            const { parent: t } = e;
            return t.type === qe.Repeater
              ? su(t)
              : t.role === j
              ? lu(t)
              : uu(t);
          },
          pu = (e) => {
            const {
                connectionConfig: t,
                uniqueId: r,
                type: n,
                role: o,
                id: a,
              } = e,
              i = !!e.hidden,
              s = {
                id: r,
                connectionConfig: t,
                nickname: a,
                type: n,
                role: o,
                isInput: cu(e),
                parentRepeater: uu(e),
                getValue(t) {
                  let { propPath: r } = void 0 === t ? {} : t;
                  if (r) {
                    const { obj: t, prop: n } = du(e, r);
                    return t[n];
                  }
                },
                setValue(t, r) {
                  let {
                    propPath: n,
                    fieldType: o,
                    binding: a,
                  } = void 0 === r ? {} : r;
                  if (n) {
                    const { obj: r, prop: i } = du(e, n);
                    (r[i] =
                      "reference" === o &&
                      ((e) => (0, l.isObject)(e) && (0, l.has)(e, "_id"))(t)
                        ? t._id
                        : t),
                      void 0 !== a &&
                        ((e) =>
                          e === se.FieldType.url ||
                          e === se.FieldType.pageLink)(o) &&
                        (a.linkTarget && (r.target = a.linkTarget),
                        void 0 !== a.linkRel && (r.rel = a.linkRel));
                  }
                },
                setOptions(t) {
                  "options" in e && (e.options = t);
                },
                hide() {
                  e.hidden || null == e.hide || e.hide();
                },
                show(t) {
                  let { ignoreInitiallyHidden: r } =
                    void 0 === t ? { ignoreInitiallyHidden: !1 } : t;
                  !e.hidden || (r && i) || null == e.show || e.show();
                },
                clear(e) {
                  let {
                    fieldType: t,
                    propPath: r,
                    binding: n,
                  } = void 0 === e ? {} : e;
                  const o = t === se.FieldType.mediaGallery ? [] : void 0;
                  s.setValue(o, { fieldType: t, propPath: r, binding: n });
                },
                get enabled() {
                  return !("enabled" in e) || e.enabled;
                },
                enable() {
                  "enable" in e && !s.enabled && e.enable();
                },
                disable() {
                  "disable" in e && s.enabled && e.disable();
                },
                focus() {
                  "focus" in e && "function" == typeof e.focus && e.focus();
                },
                isValid: () =>
                  !("validity" in e) ||
                  "object" != typeof e.validity ||
                  e.validity.valid,
                updateValidityIndication() {
                  "updateValidityIndication" in e &&
                    e.updateValidityIndication();
                },
                resetValidityIndication() {
                  "resetValidityIndication" in e && e.resetValidityIndication();
                },
                onChange(e) {
                  s.on("onChange", e);
                },
                on(t, r) {
                  var n;
                  null == (n = e[t]) || n.call(e, r);
                },
              };
            return (
              "placeholder" in e &&
                Object.defineProperty(s, "placeholder", {
                  get: () => e.placeholder,
                }),
              s
            );
          },
          fu = (e) => {
            switch (e.role) {
              case b:
                return ((e) => {
                  const t = pu(e),
                    r = {
                      setValue(r, n) {
                        let {
                          fieldType: o,
                          propPath: a = "text",
                          binding: i,
                        } = void 0 === n ? {} : n;
                        if (o === se.FieldType.url) {
                          const t =
                            (null == i ? void 0 : i.linkTarget) || "_blank";
                          e.text = `<a href=${r} target="${t}"${
                            null != i && i.linkRel
                              ? ` rel="${null == i ? void 0 : i.linkRel}"`
                              : ""
                          } style="text-decoration: underline">${r}</a>`;
                          const { html: n } = e;
                          return (
                            (e.text = ""), void (e.html = (0, l.unescape)(n))
                          );
                        }
                        t.setValue(r, {
                          fieldType: o,
                          propPath: a,
                          binding: i,
                        });
                      },
                      clear(e) {
                        let {
                          fieldType: r,
                          propPath: n,
                          binding: o,
                        } = void 0 === e ? {} : e;
                        const a =
                          null != n && n.includes("style") ? void 0 : "";
                        t.setValue(a, {
                          fieldType: r,
                          propPath: n,
                          binding: o,
                        });
                      },
                    };
                  return iu(t, r);
                })(e);
              case $:
              case P:
                return su(e);
              case j:
                return lu(e);
              case k:
                return ((e) => {
                  const t = {
                    get nextEnabled() {
                      return e.nextEnabled;
                    },
                    set nextEnabled(t) {
                      e.nextEnabled = t;
                    },
                    get previousEnabled() {
                      return e.previousEnabled;
                    },
                    set previousEnabled(t) {
                      e.previousEnabled = t;
                    },
                    setValue(t) {
                      e.rows = t;
                    },
                    getValue: () => e.rows,
                    set rows(e) {
                      t.setValue(e);
                    },
                    get rows() {
                      return e.rows;
                    },
                    get columns() {
                      return e.columns;
                    },
                    clear() {
                      (e.rows = []), (e.dataFetcher = void 0);
                    },
                    set dataFetcher(t) {
                      e.dataFetcher = t;
                    },
                    refresh: () => e.refresh(),
                    onCellSelect: (t) => e.onCellSelect(t),
                    onRowSelect: (t) => e.onRowSelect(t),
                  };
                  return iu(pu(e), t);
                })(e);
              case V:
                return ((e) => {
                  const t = {
                    isValid(t) {
                      const { connectionConfig: r, validity: n } = e;
                      if (n.valid) return !0;
                      if (
                        (0, l.some)(
                          (0, l.values)(
                            (0, l.omit)(n, ["valid", "valueMissing"])
                          ),
                          (e) => e
                        )
                      )
                        return !1;
                      const o =
                        (0, l.get)(r, "properties.value.fieldName") || "";
                      return !(0, l.isEmpty)(Ni(t, o));
                    },
                    set fileType(t) {
                      e.fileType = t;
                    },
                    get fileType() {
                      return e.fileType;
                    },
                    getValue: () => e.value,
                    clear() {
                      e.reset();
                    },
                    uploadFiles: async () => e.uploadFiles(),
                  };
                  return iu(pu(e), t);
                })(e);
              case Q:
                return ((e) => {
                  const t = pu(e),
                    r = {
                      setValue(r, n) {
                        r ? t.setValue(r, n) : e.clear();
                      },
                    };
                  return iu(t, r);
                })(e);
              case F:
                return ((e) => {
                  e.clickAction && (e.clickAction = e.clickAction);
                  const t = {
                    setValue(t) {
                      e.items = t;
                    },
                    getValue: () => e.items,
                    clear() {
                      e.items = [];
                    },
                    set currentIndex(t) {
                      try {
                        e.galleryCapabilities.hasCurrentItem &&
                          (e.currentIndex = t);
                      } catch {}
                    },
                    get currentIndex() {
                      return e.currentIndex;
                    },
                    get clickAction() {
                      return e.clickAction;
                    },
                    onCurrentItemChanged(t) {
                      e.galleryCapabilities.hasCurrentItem &&
                        e.onCurrentItemChanged((e) => {
                          let { item: r, itemIndex: n } = e;
                          return t(r, n);
                        });
                    },
                  };
                  return iu(pu(e), t);
                })(e);
              case z:
                return ((e) => {
                  const t = {
                    get currentPage() {
                      return e.currentPage;
                    },
                    set currentPage(t) {
                      e.currentPage = t;
                    },
                    get totalPages() {
                      return e.totalPages;
                    },
                    set totalPages(t) {
                      e.totalPages = t;
                    },
                    get nextEnabled() {
                      return e.nextEnabled;
                    },
                    set nextEnabled(t) {
                      e.nextEnabled = t;
                    },
                    get previousEnabled() {
                      return e.previousEnabled;
                    },
                    set previousEnabled(t) {
                      e.previousEnabled = t;
                    },
                    get navigationType() {
                      return e.navigationType;
                    },
                    set navigationType(t) {
                      e.navigationType = t;
                    },
                    onNextClicked(t) {
                      e.onNextClicked(t);
                    },
                    onPreviousClicked(t) {
                      e.onPreviousClicked(t);
                    },
                  };
                  return iu(pu(e), t);
                })(e);
              case H:
                return ((e) => {
                  const t = {
                    setValue(t) {
                      e.location = t;
                    },
                    getValue: () => e.location,
                    clear() {
                      e.markers = [];
                    },
                    set location(t) {
                      e.location = t;
                    },
                    get location() {
                      return e.location;
                    },
                    set markers(t) {
                      e.markers = t;
                    },
                    get markers() {
                      return e.markers;
                    },
                    setCenter(t) {
                      e.setCenter(t);
                    },
                  };
                  return iu(pu(e), t);
                })(e);
              case oe:
                return ((e) => {
                  const t = {
                    setValue(t) {
                      e.value = t;
                    },
                    getValue: () => e.value,
                    clear() {
                      e.value = [];
                    },
                    setBounds(t, r) {
                      (e.min = t), (e.max = r);
                    },
                    getBounds: () => [e.min, e.max],
                  };
                  return iu(pu(e), t);
                })(e);
              default:
                return pu(e);
            }
          },
          hu = (e) => (t) => {
            const r = [],
              n = [];
            (0, l.uniq)(
              t.map((e) => {
                let { role: t } = e;
                return t;
              })
            ).forEach((t) => {
              if (t === C) {
                return void (e("@" + t) || []).forEach((e) => e && n.push(e));
              }
              if (t === q) {
                const t = e("@" + q) || [],
                  [n] = Array.isArray(t) ? t : [t],
                  o = e("Document");
                if (o && n) {
                  const e = new Proxy(o, {
                    get: (e, t) =>
                      "connectionConfig" === t
                        ? n.connectionConfig
                        : "role" === t
                        ? q
                        : e[t],
                  });
                  r.push(e);
                }
                return;
              }
              (e("@" + t) || []).forEach((e) => {
                e && r.push(e);
              });
            });
            return {
              components: r.map((e) => fu(e)),
              detailsDatasetApis: n,
              originalComponents: r,
            };
          },
          mu = (e, t, r) => {
            const { errorReporting: o } = f,
              { controllerFactory: a, controllerStore: i } = r,
              s = [],
              l = (t, r) => {
                const n = { repeaterId: e.id, itemId: r._id },
                  o = a.createScopedDataset({ datasetScope: n, fixedItem: r });
                i.setController(n, o);
                const l = hu(t.scoped),
                  c = o.pageReady(l);
                s.push(c);
              },
              c = (t) => {
                const r = { repeaterId: e.id, itemId: t._id };
                i.removeController(r);
              },
              d = async () => {
                const { actions: t, getState: n, modeIsLivePreview: o } = r,
                  { items: a } = await t.fetchCurrentItems(n());
                (o && 0 === a.length) ||
                  (e.setValue(a), await Promise.all(s), s.splice(0));
              };
            return {
              ...nu(e),
              bind() {
                e.onItemReady(
                  o(
                    l,
                    n.AppError.withMessage(
                      "Repeater adapter onItemReady failed"
                    )
                  )
                ),
                  e.onItemRemoved(
                    o(
                      c,
                      n.AppError.withMessage(
                        "Repeater adapter onItemRemoved failed"
                      )
                    )
                  );
              },
              onRecordsLoaded: async () => d(),
              async onCurrentViewChanged() {
                d();
              },
              async onCurrentIndexChanged() {},
              async onCurrentRecordModified() {
                const { getState: t } = r,
                  n = Zr(t()),
                  o = e.getValue();
                if (o && o.length > 0) {
                  const t = o.map((e) => (e._id === n._id ? n : e));
                  e.setValue(t);
                }
              },
            };
          },
          gu = (e, t, r) => {
            const { logger: o, errorReporting: a } = f,
              {
                getState: i,
                getSchema: s,
                getFieldType: l,
                actions: c,
                modeIsLivePreview: d,
              } = r,
              u = (n) => {
                Ls({
                  currentRecord: Zr(i()),
                  previousRecord: n,
                  component: e,
                  connectionConfig: t,
                  modeIsLivePreview: d,
                  getFieldType: l,
                  getSchema: s,
                  logger: o,
                  recordStore: r.recordStore,
                  actions: r.actions,
                });
              },
              p = () => {
                const t = c.isCurrentRecordPristine(i()),
                  r = c.isCurrentRecordNew(i());
                t && r && e.resetValidityIndication();
              };
            return {
              ...nu(e),
              isValidConnection: () => ou(t),
              bind() {
                (() => {
                  const { id: r, role: o } = e,
                    { properties: s } = t;
                  e.onChange(
                    a((e) => {
                      const t = s.checked ? "checked" : "value",
                        n = s[t].fieldName,
                        a = Zr(i()),
                        d = fs({
                          value: e.target[t],
                          currentValue: Ni(a, n),
                          fieldType: l(n).getOrElse(void 0),
                          fieldName: n,
                          utils: {
                            referenceFetcher: (e, t) =>
                              c.fetchRecordById(e, t).getOrElse(e),
                          },
                          role: o,
                        });
                      c.setFieldInCurrentRecordAndSynchronize(n, d, r);
                    }, n.AppError.withMessage("Input adapter onChange - setting value to record failed"))
                  );
                })(),
                  t.filters &&
                    e.onChange(
                      a(
                        c.refresh,
                        n.AppError.withMessage(
                          "Input adapter onChange - sync actions failed"
                        )
                      )
                    );
              },
              async onRecordsLoaded() {
                u(), p();
              },
              async onCurrentViewChanged() {
                u(), p();
              },
              async onCurrentIndexChanged() {
                u(), p();
              },
              async onCurrentRecordModified(e) {
                u(e), p();
              },
            };
          },
          yu = { start: 0, end: 0 },
          vu = (e, t) => {
            let { valueSource: r, labelField: n, dataTransformer: o } = t;
            const a = o(e, r);
            return {
              value: a,
              label: n ? o(e, { type: "field", fieldName: n }) : a,
            };
          },
          _u = (e) => (0, l.get)(e, "properties.value.fieldName") || "",
          Eu = (e, t, r) => {
            const { errorReporting: o } = f,
              { actions: a, recordStore: i, getState: s } = r,
              l = t.userInputFilter.fieldName;
            e.onChange(
              o(async () => {
                const t = dn(s()),
                  n =
                    ((o = s()),
                    fr.selectIsApplyUserInputFiltersActionBindingPresent(
                      o.records
                    ));
                var o;
                if (t || n) return;
                await a.refresh();
                const c = i().fold(
                    () => {},
                    (e) => e.getDatasetSize().total
                  ),
                  d = Ur(s());
                ((e) => {
                  let {
                    state: t,
                    numberOfResults: r,
                    filteredBy: n,
                    componentType: o,
                    fieldType: a,
                    schema: i,
                  } = e;
                  const {
                      logger: s,
                      platform: {
                        settings: {
                          env: { editor: l },
                        },
                      },
                    } = f,
                    c = Vr(t),
                    d = Ur(t);
                  if (!d) return;
                  const u = i.getOrElse({ displayName: d }).displayName;
                  s.log(
                    new Sn({
                      id: l ? 366 : 371,
                      collectionId: d,
                      collectionName: u,
                      datasetMode: c,
                      numberOfResults: r,
                      filteredBy: n,
                      componentType: o,
                      fieldType: a,
                    })
                  );
                })({
                  filteredBy: l,
                  numberOfResults: c,
                  state: r.getState(),
                  componentType: e.type,
                  fieldType: r.getFieldType(l).getOrElse(void 0),
                  schema: r.getSchema(d),
                });
              }, n.AppError.withMessage("Filter input adapter onChange failed"))
            );
          },
          { NOT_EQUALS: Iu, EXCLUDES_ANY: Tu } = ae,
          Su = (e, t, r) => {
            const { i18n: n } = f,
              { getState: o } = r,
              a = (t) => {
                const r = Array.isArray(e.getValue({ propPath: t })) ? [] : Se;
                e.setValue(r, { propPath: t });
              },
              i = (e) =>
                [Iu, Tu].includes(e)
                  ? n.t("USER_INPUT_FILTER_OPTION_NONE")
                  : n.t("USER_INPUT_FILTER_OPTION_RESET_ALL");
            return {
              ...nu(e),
              isValidConnection: () => yr(t),
              bind() {
                Eu(e, t, r);
                const {
                    userInputFilter: { prop: n, fieldName: s, condition: l },
                  } = t,
                  c = ((e) => {
                    var t;
                    return null == (t = gn(o()))
                      ? void 0
                      : t.find((t) => t.fieldName === e && Re.includes(t.role));
                  })(s);
                c &&
                  (e.setOptions(
                    ((e) => {
                      let {
                        component: t,
                        prop: r,
                        userFilterInitialData: n,
                        condition: o,
                      } = e;
                      return [
                        !Array.isArray(t.getValue({ propPath: r })) && {
                          value: Se,
                          label: i(o),
                        },
                        ...n.options.map((e) => ({
                          value: String(e),
                          label: String(e),
                        })),
                      ].filter(Boolean);
                    })({
                      component: e,
                      prop: n,
                      userFilterInitialData: c,
                      condition: l,
                    })
                  ),
                  ((e) => "placeholder" in e)(e) || a(n));
              },
              resetUserFilter() {
                const {
                  userInputFilter: { prop: r },
                } = t;
                e.getValue({ propPath: r }) && a(r);
              },
            };
          },
          { richText: Ru } = se.FieldType,
          wu = { $text: (e) => (e === Ru ? "html" : "text") },
          Pu = (e) => {
            let { propName: t, getFieldType: r } = e;
            return t in wu ? wu[t](r()) : t;
          },
          Cu = (e) => e.startsWith("$"),
          Ou = new Map([
            [$, mu],
            [
              j,
              (e, t, r) => {
                const { datasetApi: n } = r,
                  o = mu(e, 0, r);
                return {
                  ...o,
                  bind() {
                    o.bind(),
                      e.loadMoreButton.onClick(() => {
                        n.loadMore();
                      });
                  },
                };
              },
            ],
            [
              P,
              (e, t, r) => {
                const { errorReporting: o } = f,
                  { controllerFactory: a, controllerStore: i } = r,
                  s = (t, r) => {
                    const n = { repeaterId: e.id, itemId: r._id },
                      o = a.createScopedDetailsDataset({ datasetScope: n });
                    i.setController(n, o);
                    const s = hu(t.scoped);
                    o.pageReady(s);
                  },
                  l = (t) => {
                    const r = { repeaterId: e.id, itemId: t._id };
                    i.removeController(r);
                  };
                return {
                  ...nu(e),
                  bind() {
                    e.onItemReady(
                      o(
                        s,
                        n.AppError.withMessage(
                          "Details repeater adapter onItemReady failed"
                        )
                      )
                    ),
                      e.onItemRemoved(
                        o(
                          l,
                          n.AppError.withMessage(
                            "Details repeater adapter onItemRemoved failed"
                          )
                        )
                      );
                  },
                };
              },
            ],
            [
              O,
              (e, t, r) => {
                const { errorReporting: o } = f,
                  { actions: a } = r;
                return {
                  ...nu(e),
                  isValidConnection: () => ou(t),
                  bind() {
                    e.onChange(
                      o(
                        a.refresh,
                        n.AppError.withMessage(
                          "Filter input adapter onChange failed"
                        )
                      )
                    );
                  },
                  resetUserFilter() {
                    const t = Fs(e);
                    e.setValue(
                      ((e) => {
                        switch (e.type) {
                          case Ds:
                            return !1;
                          case As:
                            return "";
                          default:
                            return null;
                        }
                      })(e),
                      { propPath: t }
                    );
                  },
                };
              },
            ],
            [Z, Su],
            [re, Su],
            [te, Su],
            [ne, Su],
            [
              ee,
              (e, t, r) => {
                const n = () => {
                  const {
                    userInputFilter: { prop: r },
                  } = t;
                  e.setValue(null, { propPath: r });
                };
                return {
                  ...nu(e),
                  isValidConnection: () => yr(t),
                  bind() {
                    Eu(e, t, r), n();
                  },
                  resetUserFilter() {
                    n();
                  },
                };
              },
            ],
            [
              oe,
              (e, t, r) => {
                const { getState: n } = r,
                  o = (t) => {
                    var r;
                    const o =
                      null == (r = gn(n()))
                        ? void 0
                        : r.find((r) => r.fieldName === t && r.role === e.role);
                    if (!o) return null;
                    const { min: a, max: i } = o;
                    return void 0 === a || void 0 === i
                      ? null
                      : { min: a, max: i };
                  },
                  a = (r) => {
                    let { firstRender: n, min: o, max: a } = r;
                    const {
                      userInputFilter: { prop: i },
                    } = t;
                    n && e.setBounds(o, a), e.setValue([o, a], { propPath: i });
                  };
                return {
                  ...nu(e),
                  isValidConnection: () => yr(t),
                  bind() {
                    const n = o(t.userInputFilter.fieldName);
                    n && (Eu(e, t, r), a({ firstRender: !0, ...n }));
                  },
                  resetUserFilter() {
                    const e = o(t.userInputFilter.fieldName);
                    e && a({ firstRender: !1, ...e });
                  },
                };
              },
            ],
            [
              k,
              (e, t, r) => {
                const { errorReporting: o } = f,
                  {
                    datasetApi: a,
                    getState: i,
                    modeIsLivePreview: s,
                    actions: c,
                  } = r;
                let d = yu;
                const u = (e) => (d = e),
                  p = () => u(yu),
                  h = (e) => {
                    let {
                      fetchRows: t,
                      logGridValue: r,
                      disableNavigation: n = !1,
                    } = e;
                    return async (e, o) => {
                      const { items: a, datasetSize: i } = await t(e, o - e);
                      return (
                        r(a),
                        { pageRows: a, totalRowsCount: n ? a.length : i.total }
                      );
                    };
                  },
                  m = (t) => {
                    let { fetchRows: r, logGridValue: n } = t;
                    return async (t) => {
                      let { direction: o, limit: a } = t,
                        { start: i, end: s } = d;
                      "previous" === o
                        ? ((s = i), (i -= a))
                        : ((i = s), (s += a));
                      const { items: l, datasetSize: c } = await r(i, s - i);
                      return (
                        u({ start: i, end: s }),
                        (e.nextEnabled = !!c.cursor || s < c.loaded),
                        (e.previousEnabled = i > 0),
                        n(l),
                        { pageRows: l, totalRowsCount: c.total || void 0 }
                      );
                    };
                  },
                  g = (t) => {
                    const r = [],
                      n = e.columns;
                    (0, l.forEach)(t, (e) => {
                      const t = {};
                      (0, l.forEach)(n, (r) => {
                        t[r.label] = (0, l.get)(e, r.dataPath);
                      }),
                        r.push(t);
                    });
                  };
                return {
                  ...nu(e),
                  bind() {
                    c.getInitialData().chain((t) => {
                      let { items: r } = t;
                      e.rows = r;
                    });
                    const t = Zr(i());
                    if (s && !t) return;
                    const r = c.isCursorPaging();
                    (e.dataFetcher = r
                      ? {
                          type: "directional",
                          value: m({
                            fetchRows: c.fetch,
                            logGridValue: g,
                            component: e,
                          }),
                        }
                      : {
                          type: "pages",
                          value: h({ fetchRows: c.fetch, logGridValue: g }),
                        }),
                      e.onCellSelect(
                        o((e) => {
                          let { cellRowIndex: t } = e;
                          a.setCurrentItemIndex(t);
                        }, n.AppError.withMessage("Grid adapter onCellSelect failed"))
                      ),
                      e.onRowSelect(
                        o((e) => {
                          let { rowIndex: t } = e;
                          a.setCurrentItemIndex(t);
                        }, n.AppError.withMessage("Grid adapter onRowSelect failed"))
                      ),
                      (() => {
                        const t = {};
                        e.columns.forEach((e) => {
                          let { label: r, dataPath: n, linkPath: o } = e;
                          (n || o) &&
                            (t[r] = Object.assign(
                              n ? { dataPath: n } : {},
                              o ? { linkPath: o } : {}
                            ));
                        });
                      })();
                  },
                  async onCurrentRecordModified() {
                    e.refresh();
                  },
                  async onRecordsLoaded() {
                    p(), e.refresh();
                  },
                  async onCurrentViewChanged() {
                    p(), e.refresh();
                  },
                };
              },
            ],
            [
              M,
              (e, t, r) => {
                const { logger: n } = f,
                  { actions: o, getFieldType: a, getSchema: i } = r,
                  s = async () => {
                    var r;
                    const { role: s } = e,
                      c = ((e) => {
                        const t = e[0];
                        return 1 === e.length &&
                          "" === t.label &&
                          "" === t.value
                          ? []
                          : e;
                      })(
                        await (async (e, t) => {
                          if (
                            "field" === t.type &&
                            a(t.fieldName)
                              .map((e) => "reference" === e)
                              .getOrElse(!1)
                          ) {
                            const { fieldName: r } = t;
                            return i()
                              .chain((t) => {
                                const n = Ln(r, t);
                                return i(n)
                                  .map(Mn)
                                  .map(async (t) => {
                                    const { items: n } = await o.fetchAll(r),
                                      a = n.map((r) =>
                                        vu(r, {
                                          valueSource: {
                                            type: "field",
                                            fieldName: "_id",
                                          },
                                          labelField: t,
                                          dataTransformer: e,
                                        })
                                      );
                                    return (0, l.orderBy)(a, [
                                      (e) => e.label.toLowerCase(),
                                    ]);
                                  });
                              })
                              .getOrElse(Promise.resolve([]));
                          }
                          {
                            const { items: r } = await o.fetchAll(),
                              n = r.map((r) =>
                                vu(r, { valueSource: t, dataTransformer: e })
                              );
                            return (0, l.uniqBy)(n, "value");
                          }
                        })(
                          (e, t) =>
                            "expression" === t.type
                              ? ms({
                                  expression: t.expression,
                                  record: e,
                                  prop: "value",
                                  role: s,
                                  logger: n,
                                  getSchema: i,
                                }).value
                              : zi({ value: Ni(e, t.fieldName), role: s }),
                          null != (r = t.expressions) && r.value
                            ? {
                                type: "expression",
                                expression: t.expressions.value.expression,
                              }
                            : {
                                type: "field",
                                fieldName: t.properties.value.fieldName,
                              }
                        )
                      );
                    e.setOptions(c);
                  };
                return {
                  ...nu(e),
                  isValidConnection: () => ou(t),
                  clear() {
                    e.setOptions([]);
                  },
                  async onRecordsLoaded() {
                    s();
                  },
                  async onCurrentRecordModified() {
                    s();
                  },
                };
              },
            ],
            [
              U,
              (e, t, r) => {
                const { logger: n } = f,
                  { actions: o, getSchema: a } = r,
                  i = async () => {
                    var r;
                    const { role: i } = e,
                      s = ((e) => {
                        const t = e[0];
                        return 1 === e.length &&
                          "" === t.label &&
                          "" === t.value
                          ? []
                          : e;
                      })(
                        await (async (e, t) => {
                          const { items: r } = await o.fetchAll(),
                            n = r.map((r) =>
                              ((e, t) => {
                                let {
                                  valueSource: r,
                                  labelField: n,
                                  dataTransformer: o,
                                } = t;
                                const a = o(e, r);
                                return {
                                  value: a,
                                  label: n
                                    ? o(e, { type: "field", fieldName: n })
                                    : a,
                                };
                              })(r, { valueSource: t, dataTransformer: e })
                            );
                          return (0, l.uniqBy)(n, "value");
                        })(
                          (e, t) =>
                            "expression" === t.type
                              ? ms({
                                  expression: t.expression,
                                  record: e,
                                  prop: "options",
                                  role: i,
                                  logger: n,
                                  getSchema: a,
                                }).value
                              : zi({ value: Ni(e, t.fieldName), role: i }),
                          null != (r = t.expressions) && r.value
                            ? {
                                type: "expression",
                                expression: t.expressions.options.expression,
                              }
                            : {
                                type: "field",
                                fieldName: t.properties.options.fieldName,
                              }
                        )
                      );
                    e.setOptions(s);
                  };
                return {
                  ...nu(e),
                  isValidConnection: () => ou(t),
                  clear() {
                    e.setOptions([]);
                  },
                  async onRecordsLoaded() {
                    i();
                  },
                  async onCurrentRecordModified() {
                    i();
                  },
                };
              },
            ],
            [
              J,
              (e, t, r) => {
                const { logger: n } = f,
                  { actions: o, modeIsLivePreview: a, getSchema: i } = r,
                  s = async () => {
                    const { role: r } = e,
                      { items: s } = await o.fetchAll(),
                      l = s.reduce((e, o) => {
                        var a;
                        if (null != (a = t.expressions) && a.options) {
                          const { value: a } = ms({
                            expression: t.expressions.options.expression,
                            record: o,
                            prop: "options",
                            role: r,
                            logger: n,
                            getSchema: i,
                          });
                          return e.push({ value: a, label: a }), e;
                        }
                        const {
                            properties: {
                              options: { fieldName: s },
                            },
                          } = t,
                          l = zi({ value: Ni(o, s), role: r });
                        return l && e.push({ value: l, label: l }), e;
                      }, []);
                    (a && 0 === l.length) || e.setOptions(l);
                  };
                return {
                  ...nu(e),
                  isValidConnection: () => ou(t),
                  clear() {
                    e.setOptions([]);
                  },
                  async onRecordsLoaded() {
                    s();
                  },
                  async onCurrentRecordModified() {
                    s();
                  },
                };
              },
            ],
            [
              V,
              (e, t, r) => {
                const { logger: o, errorReporting: a } = f,
                  {
                    actions: i,
                    datasetApi: s,
                    getState: c,
                    getFieldType: d,
                  } = r,
                  u = {},
                  p = function (r) {
                    void 0 === r && (r = !1);
                    const n = Zr(c()),
                      o = _u(t),
                      a = i.isCurrentRecordNew(c()),
                      s = (0, l.isEmpty)(Ni(n, o));
                    (i.isCurrentRecordPristine(c()) || r) && e.clear(),
                      !s || (a && !r) || e.updateValidityIndication();
                  };
                return {
                  ...nu(e),
                  isValidConnection: () => ou(t),
                  bind() {
                    if (qr(c())) return;
                    const { id: r, role: l } = e,
                      p = _u(t),
                      f = d(p).getOrElse(void 0);
                    e.onChange(
                      a(() => {
                        u[r] = !0;
                      }, n.AppError.withMessage("Upload button adapter onChange failed"))
                    ),
                      s.onBeforeSave(() => {
                        if (u[r] && e.getValue().length)
                          return e
                            .uploadFiles()
                            .then((e) => {
                              u[r] = !1;
                              const t = Zr(c()),
                                n = fs({
                                  value: e,
                                  currentValue: Ni(t, p),
                                  fieldType: f,
                                  fieldName: p,
                                  role: l,
                                });
                              i.setFieldInCurrentRecordAndSynchronize(p, n, r);
                            })
                            .catch((t) => {
                              const r = e.getValue(),
                                a =
                                  Array.isArray(r) && 1 === r.length
                                    ? r[0].name
                                    : "unknown";
                              throw (
                                (o.log(
                                  new n.UserError(
                                    `The ${a} file failed to upload. Please try again later.`,
                                    { cause: t }
                                  )
                                ),
                                t)
                              );
                            });
                      }),
                      d(p).map((t) => {
                        switch (t) {
                          case "image":
                            e.fileType = "Image";
                            break;
                          case "document":
                            e.fileType = "Document";
                        }
                      });
                  },
                  async onCurrentRecordModified(r) {
                    const { id: n } = e,
                      o = _u(t),
                      a = Zr(c()),
                      i = Di({
                        previousRecord: r,
                        currentRecord: a,
                        fieldName: o,
                      });
                    i && (u[n] = !1), p(i);
                  },
                  async onRecordsLoaded() {
                    p();
                  },
                  async onCurrentViewChanged() {
                    p();
                  },
                  async onCurrentIndexChanged() {
                    p();
                  },
                };
              },
            ],
            [
              F,
              (e, t, r) => {
                const { logger: o, errorReporting: a } = f,
                  {
                    actions: i,
                    getState: s,
                    getFieldType: c,
                    getSchema: d,
                    modeIsLivePreview: u,
                    wixFormatter: p,
                  } = r,
                  h = (e, t, r, n) => {
                    (0, l.forEach)(r.expressions, (r, a) => {
                      let { expression: i } = r;
                      const { value: s } = ms({
                        expression: i,
                        record: t,
                        prop: a,
                        role: n,
                        logger: o,
                        getSchema: d,
                      });
                      e[a] = s;
                    }),
                      (0, l.forEach)(r.properties, (r, o) => {
                        let { fieldName: a, format: i } = r;
                        const s = zi({
                          value: Ni(t, a),
                          role: n,
                          fieldType: c(a).getOrElse(void 0),
                          propPath: o,
                          format: i,
                          utils: { formatter: p },
                        });
                        e[o] = s;
                      });
                  },
                  m = () => {
                    e.currentIndex = Es({ state: s() });
                  },
                  g = async () => {
                    const { role: r } = e,
                      { items: n } = await i.fetchCurrentItems(s());
                    try {
                      const o = n.map((e) => {
                          const n = {};
                          return h(n, e, t, r), n;
                        }),
                        a = o.every((e) => {
                          let { src: t } = e;
                          return !t;
                        });
                      if (u && a) return;
                      e.setValue(o);
                    } catch (e) {
                      if ("URIError" !== e.name) throw e;
                    }
                    m();
                  };
                return {
                  ...nu(e),
                  isValidConnection: () => ou(t),
                  bind() {
                    e.onCurrentItemChanged(
                      a(() => {
                        i.setCurrentIndex(e.currentIndex);
                      }, n.AppError.withMessage("Gallery adapter onItemReady failed"))
                    );
                  },
                  async onCurrentRecordModified() {
                    const { role: r } = e,
                      n = Zr(s()),
                      o = Es({ state: s() }),
                      a = e.getValue() || [],
                      i = a[o];
                    i && h(i, n, t, r), e.setValue(a), m();
                  },
                  async onRecordsLoaded() {
                    g();
                  },
                  async onCurrentViewChanged() {
                    g();
                  },
                  async onCurrentIndexChanged() {
                    m();
                  },
                };
              },
            ],
            [
              z,
              (e, t, r) => {
                const { errorReporting: o } = f,
                  { actions: a, getState: i } = r,
                  s = () => {
                    a.isCursorPaging()
                      ? (() => {
                          const t = Is({ state: i() });
                          (e.nextEnabled = a.hasNextPage(i())),
                            (e.previousEnabled = t > 1);
                        })()
                      : (() => {
                          const t = Is({ state: i() }),
                            r = a.getTotalPageCount(i());
                          (e.currentPage = t),
                            r < 1
                              ? e.disable()
                              : (e.enable(), (e.totalPages = r));
                        })();
                  };
                return {
                  ...nu(e),
                  bind() {
                    const t = a.isCursorPaging(),
                      r = (e) => {
                        let { delta: r, index: n } = e;
                        const o = Is({ state: i() }),
                          s = r ? o + r : n,
                          c = ys({ state: i() }),
                          d = t
                            ? s
                            : (0, l.clamp)(s, 1, a.getTotalPageCount(i()));
                        a.setCurrentIndex(((e, t) => t * (e - 1))(d, c));
                      };
                    t
                      ? ((e.navigationType = "arrowsOnly"),
                        e.onNextClicked(
                          o(
                            () => r({ delta: 1 }),
                            n.AppError.withMessage(
                              "Pagination adapter onNextClicked failed"
                            )
                          )
                        ),
                        e.onPreviousClicked(
                          o(
                            () => r({ delta: -1 }),
                            n.AppError.withMessage(
                              "Pagination adapter onPreviousClicked failed"
                            )
                          )
                        ))
                      : e.onChange(
                          o(
                            (e) => r({ index: e.target.currentPage }),
                            n.AppError.withMessage(
                              "Pagination adapter onChange failed"
                            )
                          )
                        );
                  },
                  async onRecordsLoaded() {
                    s();
                  },
                  async onCurrentViewChanged() {
                    s();
                  },
                };
              },
            ],
            [
              H,
              (e, t, r) => {
                const { logger: o } = f,
                  {
                    actions: a,
                    getState: i,
                    getFieldType: s,
                    wixFormatter: c,
                  } = r,
                  d = (e, t, r) => {
                    let { expressions: o = {}, properties: a = {} } = t;
                    const i = (e) => {
                      let {
                        propPath: t,
                        marker: n,
                        value: o,
                        fieldType: a,
                        format: i,
                      } = e;
                      if ("address" === t)
                        return Object.assign(n, {
                          address: (null == o ? void 0 : o.formatted) ?? "",
                          location: (null == o ? void 0 : o.location) ?? {
                            latitude: 0,
                            longitude: 0,
                          },
                        });
                      if ("link" === t && (0, l.isEmpty)(o)) return n;
                      const s = zi({
                        value: o,
                        role: r,
                        fieldType: a,
                        propPath: t,
                        format: i,
                        utils: { formatter: c },
                      });
                      return Object.assign(n, { [t]: s });
                    };
                    let d = {};
                    return (
                      (d = (0, l.reduce)(
                        o,
                        (t, r, o) => {
                          let { expression: a } = r;
                          const { value: s } = n.dataExpression.evaluate({
                            expression: a,
                            variables: e,
                          });
                          return i({ propPath: o, marker: t, value: s });
                        },
                        d
                      )),
                      (d = (0, l.reduce)(
                        a,
                        (t, r, n) => {
                          let { fieldName: o, format: a } = r;
                          const l = Ni(e, o);
                          return i({
                            propPath: n,
                            marker: t,
                            format: a,
                            value: l,
                            fieldType: s(o).getOrElse(void 0),
                          });
                        },
                        d
                      )),
                      d
                    );
                  },
                  u = async () => {
                    const { role: r } = e;
                    try {
                      const { items: n } = await a.fetchCurrentItems(i());
                      e.markers = n.map((e) => d(e, t, r));
                    } catch (e) {
                      o.log(
                        new n.AppError("Failed setting markers", { cause: e })
                      );
                    }
                  };
                return {
                  ...nu(e),
                  isValidConnection: () => ou(t),
                  async onRecordsLoaded() {
                    u();
                  },
                  async onCurrentViewChanged() {
                    u();
                  },
                  async onCurrentIndexChanged() {
                    const t = Es({ state: i() });
                    e.setCenter((0, l.get)(e, ["markers", t, "location"]));
                  },
                  async onCurrentRecordModified() {
                    const { role: r } = e,
                      n = Zr(i()),
                      o = Es({ state: i() });
                    (e.markers[o] = d(n, t, r)),
                      e.setCenter((0, l.get)(e, ["markers", o, "location"]));
                  },
                };
              },
            ],
          ]),
          bu = (e) => {
            let { components: t, context: r } = e;
            const n = ((e) => {
                let { recordStore: t, dispatch: n } = e;
                const a = {
                  fetchRecordById: (e, r) =>
                    t(r).fold(
                      () => Be.Maybe.Nothing(),
                      (t) => t.getRecordById(e)
                    ),
                  fetchAll: (e) =>
                    (async (e, t, r, n) => {
                      const o = await e(n).fold(
                        () => Wl.Empty(),
                        (e) =>
                          e.externalApi.getRecordsLimitedByMaxPageSize(t, r)
                      );
                      return o.get();
                    })(t, 0, 1e3, e),
                  fetchCurrentItems: (e) =>
                    Lc(t, e).catch(() => Wl.Empty().get()),
                  fetchOne: () => xc(t, 0, 1),
                  fetch: (e, r, n) => xc(t, e, r, n),
                  getTotalPageCount: (e) => Ss({ state: e, recordStore: t }),
                  getInitialData: () =>
                    t().fold(
                      () => Wl.Empty(),
                      (e) => e.externalApi.getSeedRecords()
                    ),
                  setCurrentIndex: (e, t) => n(Nc(e, t)),
                  setFieldInCurrentRecordAndSynchronize: (e, t, r) => {
                    n(Dc({ [e]: (0, l.cloneDeep)(t) }, r));
                  },
                  refresh: () => n(Fc()),
                  resetUserInputFilters: () => {
                    const e = o.filter((e) => {
                        let { role: t } = e;
                        return t === O || le.includes(t);
                      }),
                      t = dn(r.getState());
                    e.length &&
                      (e.forEach((e) => e.resetUserFilter()), t || a.refresh());
                  },
                  isCurrentRecordNew: (e) =>
                    t().fold(
                      () => !1,
                      (t) => t.isNewRecord(Es({ state: e }))
                    ),
                  isCurrentRecordPristine: (e) =>
                    t().fold(
                      () => !1,
                      (t) => t.isPristine(Es({ state: e }))
                    ),
                  isCursorPaging: () => gs({ recordStore: t }),
                  hasNextPage: (e) => bs({ state: e, recordStore: t }),
                  getUniqueFieldValues: (e) =>
                    t().fold(
                      () => !1,
                      (t) => t.getUniqueFieldValues(e)
                    ),
                };
                return a;
              })(r),
              o = t
                .map((e) =>
                  ((e, t, r) =>
                    (Ou.get(e.role) || (e.isInput ? gu : au))(e, t, r))(
                    e,
                    ((e, t) => {
                      if (!e) return e;
                      const { properties: r, totalCount: n } = e;
                      return {
                        ...e,
                        ...(r
                          ? {
                              properties: (0, l.mapKeys)(r, (e, r) =>
                                Cu(r)
                                  ? Pu({
                                      propName: r,
                                      getFieldType: () =>
                                        t(e.fieldName).getOrElse(null),
                                    })
                                  : r
                              ),
                            }
                          : {}),
                        ...(n
                          ? {
                              totalCount: {
                                prop: Cu(n.prop)
                                  ? Pu({
                                      propName: n.prop,
                                      getFieldType: () => null,
                                    })
                                  : n.prop,
                              },
                            }
                          : {}),
                      };
                    })(e.connectionConfig, r.getFieldType),
                    { ...r, actions: n }
                  )
                )
                .filter((e) => e.isValidConnection());
            return {
              bindAll: async () =>
                Promise.all(o.map((e) => (e.bind(), e.onRecordsLoaded()))),
              hideAll: () => o.map((e) => e.hide()),
              showAll: () =>
                o.map((e) => e.show({ ignoreInitiallyHidden: !0 })),
              clearAll: () => o.map((e) => e.clear()),
              onRecordsLoaded: () => o.map((e) => e.onRecordsLoaded()),
              onCurrentViewChanged: () =>
                o.map((e) => e.onCurrentViewChanged()),
              onCurrentIndexChanged: () =>
                o.map((e) => e.onCurrentIndexChanged()),
              onCurrentRecordModified: (e, t) =>
                o
                  .filter((e) => {
                    let { id: r } = e;
                    return !t || t !== r;
                  })
                  .map((t) => t.onCurrentRecordModified(e)),
            };
          },
          Nu = (e) => {
            let { datasetId: t, masterIds: r, connectionsGraph: n } = e;
            const o = (e) =>
              n[t].includes(e.id)
                ? "PRIMARY"
                : r.some((t) => n[t].includes(e.id))
                ? "DETAILS"
                : "OTHER";
            return {
              isInsidePrimaryOrDetailsRepeater: (e) => {
                let { parentRepeater: t } = e;
                return !!(r = t) && ["PRIMARY", "DETAILS"].includes(o(r));
                var r;
              },
              getDetailsRepeaters: (e) => {
                const t = [];
                return (
                  e.forEach((e) => {
                    let { parentRepeater: r } = e;
                    r &&
                      "DETAILS" === o(r) &&
                      t.push(
                        new Proxy(r, {
                          get: (e, t) => ("role" === t ? P : e[t]),
                        })
                      );
                  }),
                  (0, l.uniqBy)(t, "uniqueId")
                );
              },
            };
          },
          Du = [
            se.FieldType.text,
            se.FieldType.number,
            se.FieldType.image,
            se.FieldType.video,
            se.FieldType.mediaGallery,
            se.FieldType.richContent,
          ],
          Au = {
            [se.FieldType.text]: "text",
            [se.FieldType.number]: "number",
            [se.FieldType.image]: "image",
            [se.FieldType.video]: "video",
            [se.FieldType.mediaGallery]: "gallery",
            [se.FieldType.richContent]: "rich-content",
          },
          Fu = (e) => {
            let {
              recordStore: t,
              state: r,
              schema: n,
              connections: o,
              isDpItemDataset: a,
            } = e;
            if (!a && !o.length) return { collectionData: void 0 };
            const i = Zr(r);
            if (!i) return { collectionData: void 0 };
            const { id: s, displayName: l, displayField: c, fields: d } = n,
              u = a && c ? i[c] : void 0,
              p = a
                ? 1
                : ((e) => {
                    let { recordStore: t } = e;
                    const r = Ts({ recordStore: t });
                    return r ? r.total : null;
                  })({ recordStore: t }) ?? void 0;
            return {
              title: u,
              collectionData: {
                id: s,
                name: l || s,
                totalCount: p,
                fields: xu({ connections: o, fields: d, currentRecord: i }),
                primary: a,
              },
            };
          },
          xu = (e) => {
            let { connections: t, fields: r, currentRecord: n } = e;
            const o = t.reduce(Mu, {});
            return Object.entries(r)
              .filter((e) => {
                let [t, r] = e;
                return !r.pii && !r.isDeleted && Du.includes(r.type);
              })
              .map((e) => {
                var t;
                let [r, a] = e;
                return {
                  key: r,
                  type: Au[a.type],
                  label: a.displayName,
                  connected: !(null == (t = o[r]) || !t.length),
                  value: Lu({
                    key: r,
                    field: a,
                    currentRecord: n,
                    connections: o[r] || [],
                  }),
                };
              });
          },
          Lu = (e) => {
            let { key: t, field: r, currentRecord: n, connections: o } = e;
            const { type: a } = r,
              i = n[t];
            switch (a) {
              case se.FieldType.image:
                return ((e) => "string" == typeof e && "" !== e)(i)
                  ? Uu({ src: i }, o)
                  : void 0;
              case se.FieldType.video:
                return ((e) => "string" == typeof e && "" !== e)(i)
                  ? ku({ src: i }, o)
                  : void 0;
              case se.FieldType.mediaGallery:
                return ((e) =>
                  Array.isArray(e) &&
                  e.every((e) => {
                    if (
                      "object" == typeof e &&
                      null !== e &&
                      "type" in e &&
                      "string" == typeof e.type &&
                      "src" in e &&
                      "string" == typeof e.src
                    )
                      switch (e.type) {
                        case "image":
                          return $u(e.src);
                        case "video":
                          return ju(e.src);
                      }
                    return !1;
                  }))(i)
                  ? Bu(i, o)
                  : [];
              case se.FieldType.text:
                return ((e) => "string" == typeof e)(i) ? i : void 0;
              case se.FieldType.number:
                return ((e) => "number" == typeof e)(i) ? i : void 0;
              case se.FieldType.richContent:
                return ((e) =>
                  "object" == typeof e &&
                  null !== e &&
                  "nodes" in e &&
                  Array.isArray(e.nodes))(i)
                  ? i
                  : void 0;
              default:
                throw new Error(`Unsupported field type: ${a}`);
            }
          },
          Mu = (e, t) => {
            var r;
            const n =
              (null == t || null == (r = t.config) ? void 0 : r.properties) ||
              {};
            return (
              Object.values(n)
                .map((e) => {
                  let { fieldName: t } = e;
                  return t;
                })
                .forEach((r) => {
                  e[r] || (e[r] = []), e[r].push(t);
                }),
              e
            );
          },
          Uu = (e, t) => {
            let { src: r } = e;
            const n = t.some((e) => {
              var t, r, n;
              let { role: o, config: a } = e;
              return (
                (o === x &&
                  Boolean(
                    null == a || null == (t = a.properties) ? void 0 : t.items
                  )) ||
                (o === F &&
                  Boolean(
                    null == a || null == (r = a.properties) ? void 0 : r.src
                  )) ||
                (o === N &&
                  Boolean(
                    null == a || null == (n = a.properties) ? void 0 : n.src
                  ))
              );
            });
            return { url: r, ...Gu(r), connectedToSrc: n };
          },
          ku = (e, t) => {
            let { src: r, title: n, description: o } = e;
            const a = t.some((e) => {
              var t, r, n;
              let { role: o, config: a } = e;
              return (
                (o === x &&
                  Boolean(
                    null == a || null == (t = a.properties) ? void 0 : t.items
                  )) ||
                ("videoPlayerRole" === o &&
                  Boolean(
                    null == a || null == (r = a.properties) ? void 0 : r.src
                  )) ||
                ("videoRole" === o &&
                  Boolean(
                    null == a || null == (n = a.properties) ? void 0 : n.src
                  ))
              );
            });
            if (!ju(r))
              return {
                thumbnailUrl: void 0,
                title: n,
                description: o,
                uploadDate: void 0,
                connectedToSrc: a,
              };
            const [i, s] = r.match(/posterUri=(\w+)/) || [],
              [l, c] = r.match(/posterWidth=(\d+)/) || [],
              [d, u] = r.match(/posterHeight=(\d+)/) || [];
            return {
              thumbnailUrl: Vu({ uri: s, width: Number(c), height: Number(u) }),
              title: n,
              description: o,
              uploadDate: void 0,
              connectedToSrc: a,
            };
          },
          Bu = function (e, t) {
            return (
              void 0 === e && (e = []),
              e.map((e) => ("image" === e.type ? Uu(e, t) : ku(e, t)), t)
            );
          },
          Gu = (e) => {
            if (!$u(e)) return { height: void 0, width: void 0 };
            const [t, r] = e.match(/originHeight=(\d+)/) || [],
              [n, o] = e.match(/originWidth=(\d+)/) || [];
            return {
              height: r ? Number(r) : void 0,
              width: o ? Number(o) : void 0,
            };
          },
          Vu = (e) => {
            let { uri: t, width: r, height: n, filename: o = "image.ext" } = e;
            return `wix:image://v1/${t}/${o}#originWidth=${r}&originHeight=${n}`;
          },
          $u = (e) => e.startsWith("wix:image://"),
          ju = (e) => e.startsWith("wix:video://"),
          qu = (e, t) => {
            var r;
            const n = null == (r = Ku[e]) ? void 0 : r[t];
            return Ju[n] ?? "unknown";
          },
          zu = (e) => {
            let { linkRel: t, linkTarget: r } = e;
            const n = [];
            return (
              void 0 !== t && n.push(["rel", t]),
              void 0 !== r && n.push(["target", r]),
              n.length > 0 ? Object.fromEntries(n) : {}
            );
          },
          Wu = (e) => {
            let [t] = e;
            return t
              ? { onSubmit: { type: Yu[t.type], show: "show", hide: "hide" } }
              : {};
          },
          Hu = (e) => {
            let t = {};
            for (const [r, { action: n }] of Object.entries(e))
              "onClick" === r &&
                (t.click = {
                  onClick: "onClick",
                  action: n,
                  disabled: "disabled",
                });
            return t;
          },
          Yu = {
            saveSuccessFeedback: "success",
            saveFailureFeedback: "failure",
          },
          Ku = {
            [b]: {
              $text: se.FieldType.text,
              "style.color": se.FieldType.color,
            },
            [N]: {
              src: se.FieldType.image,
              alt: se.FieldType.text,
              tooltip: se.FieldType.text,
              link: se.FieldType.url,
            },
            [D]: {
              label: se.FieldType.text,
              link: se.FieldType.url,
              "accessibility.ariaLabel": se.FieldType.text,
              "style.color": se.FieldType.color,
              "style.iconColor": se.FieldType.color,
              "style.borderColor": se.FieldType.color,
              "style.backgroundColor": se.FieldType.color,
              "style.hover.color": se.FieldType.color,
              "style.hover.iconColor": se.FieldType.color,
              "style.hover.borderColor": se.FieldType.color,
              "style.hover.backgroundColor": se.FieldType.color,
              "style.disabled.color": se.FieldType.color,
              "style.disabled.iconColor": se.FieldType.color,
              "style.disabled.borderColor": se.FieldType.color,
              "style.disabled.backgroundColor": se.FieldType.color,
            },
            [A]: { checked: se.FieldType.boolean },
            [W]: { value: se.FieldType.address },
          },
          Ju = {
            [se.FieldType.text]: "text",
            [se.FieldType.image]: "text",
            [se.FieldType.boolean]: "boolean",
            [se.FieldType.address]: "schema",
            [se.FieldType.color]: "unknown",
            [se.FieldType.url]: "text",
          },
          Qu = (e) => {
            let { environment: t, schema: r, schemas: o, mediaUtils: a } = e;
            return (e) => {
              const i = op(e),
                s = ((e, t) => {
                  const {
                      properties: r = {},
                      expressions: o = {},
                      behaviors: a = [],
                      events: i = {},
                      totalCount: s,
                    } = e,
                    l = Wu(a),
                    c = Hu(i),
                    d = n.Connection.make({ behaviors: { ...l, ...c } });
                  for (const [
                    e,
                    { fieldName: o, format: a, ...i },
                  ] of Object.entries(r)) {
                    d.data = { ...d.data, ...zu(i) };
                    const [r, ...s] = o.split(".");
                    d.properties[e] =
                      n.Connection.makePropertyConnectionToField({
                        fieldKey: r,
                        path: 0 === s.length ? void 0 : s,
                        format: a,
                        outputType: "link" !== e ? qu(t, e) : "unknown",
                      });
                  }
                  for (const [e, { expression: r }] of Object.entries(o))
                    d.properties[e] =
                      n.Connection.makePropertyConnectionToExpression({
                        expression: r,
                        outputType: qu(t, e),
                      });
                  if (s) {
                    const e = s.prop;
                    d.properties["$text" === e ? "text" : e] =
                      n.Connection.makePropertyConnectionToDatasetMetadata({
                        datasetMetadataKey: "totalCount",
                        outputType: "text",
                      });
                  }
                  return d;
                })(e.connectionConfig, e.role);
              return {
                id: e.uniqueId,
                connection: s,
                setProps: (n) => {
                  const i = Xu({
                    connection: s,
                    environment: t,
                    legacyComponent: e,
                    mediaUtils: a,
                    props: n,
                    schema: r,
                    schemas: o,
                  });
                  if (i.length > 0) {
                    const { errors: e, props: t } = i.reduce(
                      (e, t) => {
                        let [r, n] = t;
                        return {
                          errors: [...e.errors, n],
                          props: [...e.props, r],
                        };
                      },
                      { errors: [], props: [] }
                    );
                    throw new AggregateError(
                      e,
                      `Failed to set properties: ${t.join(", ")}`
                    );
                  }
                },
                bind: (t) => {
                  for (const [r, n] of Object.entries(t)) e[r](n);
                },
                execute: function (t) {
                  for (
                    var r = arguments.length,
                      n = new Array(r > 1 ? r - 1 : 0),
                      o = 1;
                    o < r;
                    o++
                  )
                    n[o - 1] = arguments[o];
                  e[t](...n), ap(i, e, t);
                },
                getProp: (t) => ("disabled" === t ? !e.enabled : e[t]),
              };
            };
          },
          Xu = (e) => {
            let {
              connection: t,
              environment: r,
              legacyComponent: o,
              mediaUtils: a,
              props: i,
              schema: s,
              schemas: c,
            } = e;
            const d = [],
              {
                htmlLinkProps: u,
                disabledProps: p,
                linkProps: f,
                restProps: h,
              } = tp({ connection: t, props: i, schema: s, schemas: c });
            if (
              (u && ep(() => rp(o, u), '$text (connected to "url" field)', d),
              p &&
                ep(
                  () => np(o, p),
                  "disabled (disable/enable component method)",
                  d
                ),
              f)
            ) {
              const { link: e } = f;
              ep(
                () => {
                  o.link = e ? Zu(e, a) : "";
                },
                "link",
                d
              );
            }
            for (const [e, t] of Object.entries(h))
              ("editor" === r && n.Value.isEmpty(t)) ||
                ep(() => (0, l.set)(o, e, t), e, d);
            return d;
          },
          Zu = (e, t) => {
            try {
              return t.convertToUrl(e);
            } catch {
              return e;
            }
          },
          ep = (e, t, r) => {
            try {
              e();
            } catch (e) {
              r.push([t, e]);
            }
          },
          tp = (e) => {
            let { connection: t, props: r, schema: o, schemas: a } = e;
            const { $text: i, disabled: s, link: l, ...c } = r,
              d = { restProps: c };
            if (
              (void 0 !== s && (d.disabledProps = { disabled: s }),
              void 0 !== i)
            ) {
              const e = n.Schema.resolveFieldType(
                o,
                t.properties.$text,
                Object.values(a)
              );
              if (e === se.FieldType.url) {
                const { target: e, rel: t, ...r } = c;
                (d.htmlLinkProps = { href: i, target: e, rel: t }),
                  (d.restProps = r);
              } else {
                const t = e === se.FieldType.richText ? "html" : "text";
                d.restProps = { ...c, [t]: i };
              }
            } else "link" in r && (d.linkProps = { link: l });
            return d;
          },
          rp = (e, t) => {
            let { href: r, target: n, rel: o } = t;
            const a = `<a href=${r} target="${n ?? "_blank"}"${
              o ? ` rel="${o}"` : ""
            } style="text-decoration: underline">${r}</a>`;
            e.text = a;
            const { html: i } = e;
            (e.text = ""), (e.html = (0, l.unescape)(i));
          },
          np = (e, t) => {
            let { disabled: r } = t;
            e.enabled && r ? e.disable() : e.enabled || r || e.enable();
          },
          op = (e) => {
            var t;
            if (
              (null == (t = e.connectionConfig.behaviors) ? void 0 : t.length) >
              0
            ) {
              const t = e.html,
                r = `<div aria-hidden="true">${t}</div>`;
              (e.html = r), (e.accessibility.ariaLive = "polite");
              return {
                originalHtml: t,
                originalHtmlHiddenFromAccessibilityTree: r,
                announcement: { state: { type: "untriggered" } },
              };
            }
          },
          ap = (e, t, r) => {
            if (e) {
              const {
                originalHtml: n,
                originalHtmlHiddenFromAccessibilityTree: o,
                announcement: a,
              } = e;
              if ("show" === r) {
                if ("untriggered" === a.state.type) {
                  const e = setTimeout(() => {
                    (t.html = `${o}<div style="height:0;width:0;overflow:hidden">${n}</div>`),
                      (a.state = { type: "triggered" });
                  }, 150);
                  a.state = { type: "pendingTriggering", timerId: e };
                }
              } else
                "hide" === r &&
                  ("pendingTriggering" === a.state.type
                    ? (clearTimeout(a.state.timerId),
                      (a.state = { type: "untriggered" }))
                    : (t.html = o));
            }
          };
        class ip extends Error {
          state = {};
          displayName;
          prefix;
          errorMessage;
          parent;
          messages = [];
          code;
          constructor(e, t, r) {
            const n = `[${r}]#${t}`;
            super(`${n}.${e ? ` ${e}` : ""}`),
              (this.displayName = n),
              (this.errorMessage = e),
              (this.prefix = r),
              (this.code = t),
              (this.name = n),
              Object.defineProperty(this, "message", {
                get: () => this.getDisplayMessage(),
              }),
              Error.captureStackTrace && Error.captureStackTrace(this, ip);
          }
          get parentError() {
            const e = this.parent;
            if (!e) return null;
            if (this.parent instanceof ip) return this.parent;
            const t = e.name ?? "[Unknown Error]";
            return {
              getBreadcrumbs: () => [t],
              getMessage: () =>
                [t, e.message ?? "unknown error message"].join("\n"),
            };
          }
          getDisplayMessage() {
            return [
              (this.parentError ? this.getBreadcrumbs() : []).join(" -> "),
              this.getMessage(),
            ]
              .filter((e) => e.trim().length)
              .join("\n");
          }
          getMessage() {
            const e = Object.entries(this.state)
                .reduce(
                  (e, [t, r]) => (r && e.push(` \u2013 ${t}: ${r}`), e),
                  []
                )
                .join("\n"),
              t = this.messages
                .reduce((e, t) => (e.push(` - ${t.join(" ")}`), e), [])
                .join("\n"),
              r = this.parentError;
            return [
              r ? ["", r.getMessage(), ""].join("\n") : "",
              this.errorMessage
                ? `${this.displayName}: ${this.errorMessage}`
                : this.displayName,
              e,
              t,
            ]
              .filter((e) => e.trim().length)
              .join("\n");
          }
          getBreadcrumbs() {
            const e = this.parentError;
            return e
              ? [...e.getBreadcrumbs(), this.displayName]
              : [this.displayName];
          }
          withParentError(e) {
            return (this.parent = e), this;
          }
          withMessage(...e) {
            return this.messages.push(e), this;
          }
        }
        function sp(e) {
          return function t(r, n = "") {
            const o = new e(n, r);
            return Error.captureStackTrace && Error.captureStackTrace(o, t), o;
          };
        }
        sp(
          class extends ip {
            state = {};
            constructor(e, t) {
              super(e, t, "Editor Platform Internal Error");
            }
            withHost(e) {
              return (this.state = { ...this.state, host: e }), this;
            }
          }
        );
        let lp = (function (e) {
          return (
            (e.InvalidBindingKeyFormat = "InvalidBindingKeyFormat"),
            (e.UnsupportedBindingType = "UnsupportedBindingType"),
            e
          );
        })({});
        const cp = sp(
          class extends ip {
            constructor(e, t) {
              super(e, t, "Data Binding Key Manager Error");
            }
          }
        );
        class dp {
          static encode(e, t) {
            const r = e.length ? e.join(this.PATH_SEPARATOR) : "",
              n = t.subItemId || "";
            return `${t.type}${this.DELIMITER}${r}${this.DELIMITER}${t.id}${this.DELIMITER}${n}`;
          }
          static decode(e) {
            if (!e.includes(this.DELIMITER))
              return { type: "dataItem", id: e, innerElementPath: [] };
            const t = e.split(this.DELIMITER);
            if (4 === t.length) {
              const [e, r, n, o] = t;
              if ("dataItem" !== e)
                throw cp(
                  lp.UnsupportedBindingType,
                  `Unsupported binding type: ${e}`
                );
              return {
                type: "dataItem",
                id: n,
                innerElementPath: r ? r.split(this.PATH_SEPARATOR) : [],
                subItemId: o || void 0,
              };
            }
            throw cp(
              lp.InvalidBindingKeyFormat,
              `Invalid binding key format: ${e}`
            );
          }
        }
        ft(dp, "DELIMITER", "::"), ft(dp, "PATH_SEPARATOR", "/");
        const up = new Map([
            ["imageRole", "image.src"],
            ["textRole", "richText"],
            ["siteButtonRole", "link"],
          ]),
          pp = (e) => {
            let {
              emptyValueReporter: t,
              environment: r,
              mediaUtils: o,
              schema: a,
            } = e;
            return (e) => {
              const i = ((e) => {
                  const t = "byItem" in e,
                    r = t
                      ? Object.fromEntries(
                          Object.entries(e.byItem).map((e) => {
                            let [
                              t,
                              {
                                config: {
                                  dataType: r,
                                  fieldKey: o,
                                  format: a,
                                  parentDataType: i,
                                },
                              },
                            ] = e;
                            const { id: s, subItemId: l } = dp.decode(t);
                            return [
                              void 0 === l ? s : `${s}.${l}`,
                              n.Connection.makePropertyConnectionToField({
                                fieldKey: o,
                                format: a,
                                outputType:
                                  "text" === r || "richText" === r || i
                                    ? "text"
                                    : "unknown",
                              }),
                            ];
                          })
                        )
                      : {},
                    o = dp.encode([], { type: "dataItem", id: "link" }),
                    { [o]: { config: { data: a } } = { config: {} } } = t
                      ? e.byItem
                      : {};
                  return n.Connection.make({ properties: r, data: a });
                })(e.connectionConfig, e.role),
                s = {
                  id: e.uniqueId,
                  connection: i,
                  setProps: (l) => {
                    const { role: c } = e,
                      d = new Map();
                    for (const [t, r] of Object.entries(l)) {
                      const { fieldKey: s } = i.properties[t],
                        [l, u] = fp({
                          fieldKey: s,
                          propertyName: t,
                          role: c,
                          schema: a,
                        });
                      void 0 === u
                        ? (e[l] = hp({
                            mediaUtils: o,
                            propertyName: t,
                            propertyValue: r,
                          }))
                        : (e[l][u] = r),
                        n.Value.isEmpty(r) && d.set(t, s);
                    }
                    const u = up.has(c) && d.has(up.get(c));
                    "editor" === r &&
                      d.size > 0 &&
                      t.reportComponentPropertiesConnectedToEmptyFields({
                        componentId: s.id,
                        propertyNameToEmptyFieldKey: Object.fromEntries(
                          d.entries()
                        ),
                        primaryPropertyIsConnectedToEmptyField: u,
                      }),
                      u && e["editor" === r ? "hide" : "collapse"]();
                  },
                  bind: () => {},
                };
              return s;
            };
          },
          fp = (e) => {
            let { fieldKey: t, propertyName: r, role: o, schema: a } = e;
            const i = r.split(".");
            if (1 === i.length) {
              if ("richText" === r && "textRole" === o) {
                return [
                  n.Schema.getFieldType(a, t) === se.FieldType.richText
                    ? "html"
                    : "text",
                ];
              }
              return i;
            }
            return "image" === i[0] && "imageRole" === o
              ? [i[1]]
              : "a11y" === i[0]
              ? ["accessibility", i[1]]
              : i;
          },
          hp = (e) => {
            let { mediaUtils: t, propertyName: r, propertyValue: n } = e;
            if ("link" === r) {
              return mp(n, t);
            }
            return n;
          },
          mp = (e, t) => {
            if (!e) return "";
            try {
              return t.convertToUrl(e);
            } catch {
              return e;
            }
          },
          gp = (e) => {
            const t = Object.entries(e).map((e) => {
              let [t, r] = e;
              return [
                t,
                r && r.constructor === Object
                  ? gp(r)
                  : r instanceof Date
                  ? isNaN(r)
                    ? void 0
                    : r.toISOString()
                  : r,
              ];
            });
            return Object.fromEntries(t);
          };
        function yp(e, t, r) {
          (function (e, t) {
            if (t.has(e))
              throw new TypeError(
                "Cannot initialize the same private elements twice on an object"
              );
          })(e, t),
            t.set(e, r);
        }
        function vp(e, t) {
          return e.get(_p(e, t));
        }
        function _p(e, t, r) {
          if ("function" == typeof e ? e === t : e.has(t))
            return arguments.length < 3 ? t : r;
          throw new TypeError("Private element is not present on this object");
        }
        var Ep = new WeakMap();
        class Ip {
          static of(e) {
            return new Ip(e);
          }
          constructor(e) {
            var t, r, n;
            yp(this, Ep, void 0),
              (r = this),
              (n = e),
              (t = Ep).set(_p(t, r), n);
          }
          convertToUrl(e) {
            const t = vp(Ep, this).parseMediaItemUri(e);
            if (t.error)
              throw new Error(
                "MediaUtils: Failed to convert wix media uri to URL",
                { cause: t.error }
              );
            switch (t.type) {
              case vp(Ep, this).types.IMAGE:
                return vp(Ep, this).getScaleToFillImageURL(
                  t.mediaId,
                  t.width,
                  t.height,
                  t.width,
                  t.height,
                  { name: t.title }
                );
              case vp(Ep, this).types.VIDEO:
                return `https://video.wixstatic.com/video/${t.mediaId}/file`;
              case vp(Ep, this).types.AUDIO:
                return `https://static.wixstatic.com/mp3/${t.mediaId}`;
              default:
                throw new Error("MediaUtils: Unsupported media type");
            }
          }
        }
        const Tp = (e, t) => (r) => {
          let {
            shouldCollectSeoData: o,
            controllerConfig: a,
            datasetType: i,
            connections: s,
            connectionsGraph: c,
            isScoped: d,
            datasetScope: u,
            dataProvider: p,
            dependencyManager: h,
            seoManager: g,
            firePlatformEvent: v,
            dynamicPagesData: _,
            datasetId: E,
            fixedRecordId: I,
            recordStoreService: T,
            updatedCompIds: S,
            markControllerAsRendered: R,
            markDatasetDataFetched: w,
            renderingRegularControllers: P,
            modeIsLivePreview: C,
            modeIsSSR: O,
            schemasLoading: b,
            listenersByEvent: N,
            statusForEditor: A,
            dataset: F,
          } = r;
          const x = Rl.getCollectionId(F),
            L = s.filter(
              (e) =>
                !((e) => {
                  let { role: t } = e;
                  return le.includes(t);
                })(e) || e.config
            ),
            M = !!I,
            {
              logger: U,
              platform: {
                user: B,
                settings: {
                  locale: G,
                  env: { builder: $, live: j },
                },
                utils: { media: q },
                timers: { queueMicrotask: W },
                location: { pageUrl: H, onChange: Y },
              },
              features: K,
            } = f,
            { setConnectedComponents: J, getConnectedComponents: X } = (() => {
              let e;
              return {
                setConnectedComponents: (t) => (e = t),
                getConnectedComponents: () => e,
              };
            })(),
            Z = [],
            { store: ee, subscribe: te, onIdle: re } = qc(U, E),
            ne = ud(v),
            { fireEvent: oe, register: ae } = ne;
          Z.push(ne.dispose);
          const ie = new m({
              datasetId: Zd(E),
              scopedDatasetId: d ? E : void 0,
              getState: ee.getState,
              getSchema: function (e) {
                return void 0 === e && (e = x), p.getSchema(e);
              },
            }),
            se = ie.subscribe(N);
          Z.push(...se),
            ee.dispatch(
              Kt({
                controllerConfig: a,
                connections: L,
                isScoped: d,
                datasetType: i,
                pageOffset: Rl.getOffset(F),
              })
            );
          const {
            datasetIsVirtual: ce,
            datasetIsReal: de,
            datasetIsDeferred: ue,
            datasetIsWriteOnly: pe,
            datasetIsRouter: fe,
            dynamicPageNavComponentsShouldBeLinked: he,
          } = ((me = ee.getState()),
          {
            datasetIsRouter: Hr(me),
            datasetIsMaster: Yr(me),
            datasetIsVirtual: Kr(me),
            datasetIsReal: Jr(me),
            datasetIsDeferred: Qr(me),
            datasetIsWriteOnly: zr(me),
            datasetCollectionName: Ur(me),
            dynamicPageNavComponentsShouldBeLinked: Xr(me),
          });
          var me;
          const ge = kr(ee.getState()),
            ye = Br(ee.getState()),
            ve = function (e) {
              return (
                void 0 === e && (e = x), Be.Maybe.fromNullable(p.getSchema(e))
              );
            },
            _e = (e) => {
              const t = ve(x),
                r = p.getReferencedSchemas(x);
              return t.chain((t) => Be.Maybe.fromNullable(xn(t, r)(e)));
            },
            Ee = ((e, t, r) => ({
              dataBinding: Ri(e),
              currentUser: Si(),
              userInput: Ms({ getConnectedComponents: t, getFieldType: r }),
              slug: () =>
                Be.Maybe.fromNullable(f.platform.location.path).map(
                  (e) => e[e.length - 1]
                ),
            }))((e) => h.getDependencyById(e, u), X, _e),
            Ie = Ys({
              valueResolvers: Ee,
              getConnectedComponents: () => (jr(ee.getState()) ? X() : []),
              getFieldType: _e,
              getUserFilterInitialData: () => gn(ee.getState()),
              wasSetFilterCalled: (0, l.flow)(() => ee.getState(), dn),
            }),
            Te = ((e) => {
              let {
                recordStoreService: t,
                getFilter: r,
                getSort: n,
                getPageSize: o,
                datasetId: a,
                filterResolver: i,
                getSchema: s,
                fixedRecordId: l,
              } = e;
              return (e) => {
                const c = o();
                return t.chain((t) => {
                  if (e)
                    return Be.Result.fromMaybe(
                      s().map((t) => Ln(e, t)),
                      `cannot resolve referenced collection name for field ${e}`
                    ).map((e) =>
                      t({
                        pageSize: c,
                        sort: null,
                        filter: null,
                        datasetId: a,
                        referencedCollectionName: e,
                        fixedRecordId: l,
                      })
                    );
                  {
                    const e = r();
                    return Be.Result.fromMaybe(
                      i(e).map((e) =>
                        t({
                          pageSize: c,
                          sort: n(),
                          filter: e,
                          datasetId: a,
                          referencedCollectionName: null,
                          fixedRecordId: l,
                        })
                      ),
                      "could not resolve dynamic filter"
                    );
                  }
                });
              };
            })({
              recordStoreService: T,
              getFilter: (0, l.flow)(() => ee.getState(), kr),
              getSort: (0, l.flow)(() => ee.getState(), Br),
              getPageSize: () => ys({ state: ee.getState() }),
              datasetId: E,
              filterResolver: Ie,
              getSchema: ve,
              fixedRecordId: I,
            }),
            Se = he
              ? ((e) => {
                  let {
                    dataProvider: t,
                    dynamicPagesData: r,
                    collectionName: n,
                  } = e;
                  return {
                    getNextDynamicPageUrl: () =>
                      Vd({
                        dataProvider: t,
                        dynamicPagesData: r,
                        collectionName: n,
                        directionTowardSibling: "asc",
                      }),
                    getPreviousDynamicPageUrl: () =>
                      Vd({
                        dataProvider: t,
                        dynamicPagesData: r,
                        collectionName: n,
                        directionTowardSibling: "desc",
                      }),
                  };
                })({ dataProvider: p, dynamicPagesData: _, collectionName: x })
              : null;
          let Re, we;
          he && (te(Fd(Se)), ee.dispatch(kc(L)));
          const Pe = new Promise((e, t) => {
              (Re = e), (we = t);
            }),
            Ce = d ? void 0 : () => Pe;
          d || ae("datasetReady", Re),
            Z.push(
              T.map((e) => e.onChange(eu(ee.getState, ee.dispatch))).getOrElse(
                () => {}
              )
            );
          const {
              fetchingInitialData: Oe,
              resolveUserInputDependency: Ne,
              resolveDataSourceDependency: De,
            } = Yd({
              dependencyManager: h,
              shouldFetchInitialData: a && !pe,
              recordStore: Te,
              store: ee,
              filter: ge,
              sort: ye,
              datasetIsDeferred: ue,
              modeIsSSR: O,
              queueMicrotask: W,
              datasetIsReal: de,
              collectionId: x,
              filterResolver: Ie,
              getSchemas: () => p.getSchemas(),
              schemasLoading: b,
              getUserFilterInitialData: () => p.getUserFilterInitialData(E),
              datasetId: E,
            }),
            Ae = [Oe];
          L.some((e) => {
            var t;
            return (
              Object.keys(
                (null == e || null == (t = e.config)
                  ? void 0
                  : t.expressions) || {}
              ).length > 0
            );
          }) &&
            de &&
            Ae.push(n.dataExpression.initialize());
          const Fe = dd({
              store: ee,
              recordStore: Te,
              dataProvider: p,
              eventListeners: ne,
              controllerStore: t,
              datasetId: E,
              datasetType: i,
              collectionId: x,
              isFixedItem: M,
              siblingDynamicPageUrlGetter: Se,
              onIdle: re,
              dispatcher: ie,
              onReadyAsync: Ce,
              resolveDataSourceDependency: De,
              randomSort: Rl.getRandomSort(F),
            }),
            xe = Fe(!1);
          Oe.then(() => {
            w();
            const e = Te().fold(
              () => {},
              (e) =>
                e.getSeedRecords().matchWith({
                  Empty: () => {},
                  Results: (e) => {
                    let { items: t } = e;
                    return t[0];
                  },
                })
            );
            e && ee.dispatch(Uc.setCurrentRecord(e, Rl.getOffset(F)));
          });
          d &&
            !M &&
            h.getDependenciesByFilter(ge, u).forEach((e) => {
              let {
                masterDataset: { api: t },
              } = e;
              tu({
                detailsDatasetApis: [xe],
                store: ee,
                masterDatasetApi: t,
                controllerConfig: a,
                unsubscribeHandlers: Z,
              });
            });
          o &&
            de &&
            !ue &&
            Promise.all([Oe, b]).then(() => {
              let e = {};
              try {
                e = Fu({
                  isDpItemDataset: fe,
                  recordStore: Te,
                  state: ee.getState(),
                  schema: p.getSchema(x),
                  connections: L,
                });
              } catch (e) {
                U.log(
                  new n.AppError(
                    `Failed to extract seo data for dataset ${E}`,
                    { cause: e }
                  )
                );
              }
              g.submitSeoData(e);
            });
          const Le = async function (r) {
              B.onLogin(() => {
                (() => {
                  const e = Es({ state: ee.getState() }),
                    t = Te().fold(
                      () => !1,
                      (t) => t.isPristine(e)
                    );
                  return t && !pe;
                })() && xe.refresh();
              });
              const o = ((e) => !(0, l.isEmpty)(Ei(js, e)))(ge);
              o && Y(xe.refresh);
              const {
                  components: s,
                  detailsDatasetApis: d,
                  originalComponents: u,
                } = r(L),
                m = Xd({
                  updatedCompIds: S,
                  datasetIsReal: de,
                  connectionsGraph: c,
                  components: s,
                });
              J(m);
              const y = ((e, t) => {
                  let {
                    builder: r,
                    datasetId: n,
                    connectionsGraph: o,
                    datasetIsReal: a,
                    getDependencies: i,
                  } = t;
                  if (r || !a) return e;
                  const {
                      isInsidePrimaryOrDetailsRepeater: s,
                      getDetailsRepeaters: l,
                    } = Nu({
                      datasetId: n,
                      connectionsGraph: o,
                      masterIds: i().map((e) => e.masterDatasetId),
                    }),
                    c = e.filter((e) => !s(e));
                  return c.push(...l(e)), c;
                })(m, {
                  builder: $,
                  datasetId: E,
                  datasetIsReal: de,
                  connectionsGraph: c,
                  getDependencies: () => h.getDependenciesByFilter(ge),
                }),
                v = y.filter(
                  (e) =>
                    !Cp(e, {
                      builder: $,
                      features: K,
                      datasetIsDeferred: ue,
                      modeIsLivePreview: C,
                      controllerConfig: a,
                    })
                );
              if (
                (tu({
                  detailsDatasetApis: d,
                  masterDatasetApi: xe,
                  dependencyManager: h,
                  controllerConfig: a,
                  unsubscribeHandlers: Z,
                }),
                de && (await b),
                Ne(),
                wl(F) && (await Oe),
                !$r(ee.getState()) || !p.hasSchema(a.dataset.collectionName))
              )
                return (
                  Oe.then(() => {
                    R(),
                      h.resolveDependants(E),
                      ee.dispatch(Vc(!0)),
                      oe("datasetReady");
                  }),
                  Promise.resolve()
                );
              const _ = G
                  ? (({ locale: e, timeZone: t } = {}) => {
                      if (!e)
                        throw new Error(
                          'A "locale" parameter is required for wixFormatting'
                        );
                      return {
                        formatDateTime(r, n, { locale: o, timeZone: a } = {}) {
                          const i = { ...Pd[n], timeZone: a || t };
                          return new Intl.DateTimeFormat(o || e, i).format(r);
                        },
                        dateFormats: wd,
                      };
                    })({ locale: G })
                  : null,
                I = bu({
                  components: v,
                  context: {
                    connections: L,
                    recordStore: Te,
                    dispatch: ee.dispatch,
                    getState: ee.getState,
                    datasetApi: xe,
                    eventListeners: ne,
                    dispatcher: ie,
                    getFieldType: _e,
                    getSchema: ve,
                    controllerFactory: e,
                    controllerStore: t,
                    modeIsLivePreview: C,
                    wixFormatter: _,
                    datasetId: E,
                  },
                }),
                {
                  formatter: T,
                  dataStore: w,
                  errorReporter: N,
                  mediaUtils: M,
                } = Sp({
                  wixFormatter: _,
                  getSchema: ve,
                  recordStore: Te,
                  logger: U,
                  dataProvider: p,
                  wixMedia: q,
                }),
                W = (e, t) => {
                  try {
                    return e();
                  } catch (e) {
                    throw (U.log(n.CoreError.of(t, { cause: e })), e);
                  }
                },
                H = W(() => {
                  const e = Pp(y, u, {
                      builder: $,
                      features: K,
                      datasetIsDeferred: ue,
                      modeIsLivePreview: C,
                      controllerConfig: a,
                    }),
                    t = ($ ? pp : Qu)({
                      emptyValueReporter: {
                        reportComponentPropertiesConnectedToEmptyFields: (
                          e
                        ) => {
                          let {
                            componentId: t,
                            propertyNameToEmptyFieldKey: r,
                            primaryPropertyIsConnectedToEmptyField: n,
                          } = e;
                          A.updateComponentPropertiesConnectedToEmptyFields(t, {
                            propertyToField: r,
                            includesPrimaryProperty: n,
                          });
                        },
                      },
                      environment: C ? "editor" : "viewer",
                      schema: p.getSchema(x),
                      schemas: p.getReferencedSchemas(x),
                      mediaUtils: M,
                    });
                  return e
                    .map((e) => {
                      try {
                        return W(
                          () => t(e),
                          "CVCI - component adaption failed"
                        );
                      } catch {
                        return null;
                      }
                    })
                    .filter((e) => null !== e);
                }, "CVCI - components adaption failed"),
                {
                  executeBindBehaviorsToComponents: X,
                  executeRenderDataToComponents: re,
                } = (() => {
                  if (0 === H.length)
                    return {
                      executeBindBehaviorsToComponents: () => {},
                      executeRenderDataToComponents: () => {},
                    };
                  const e = (0, n.RenderDataToComponents)({
                      formatter: T,
                      dataStore: w,
                      errorReporter: N,
                      dataExpression: n.dataExpression,
                      mediaUtils: M,
                    }),
                    t = (0, n.BindBehaviorsToComponents)({
                      api: {
                        renderNextRecord: xe.next,
                        renderPrevRecord: xe.previous,
                        renderNextPage: xe.nextPage,
                        renderPrevPage: xe.previousPage,
                        saveRecord: xe.save,
                      },
                      datasetEvents: n.datasetEvents,
                      errorReporter: N,
                    });
                  return {
                    executeBindBehaviorsToComponents: () => {
                      const e = W(
                        () =>
                          Rp({
                            datasetId: E,
                            controllerConfig: a,
                            recordStore: Te,
                            store: ee,
                          }),
                        "CVCI - bindBehaviorsToComponents dataset adapation failed"
                      );
                      W(
                        () => t({ dataset: e, components: H }),
                        "CVCI - bindBehaviorsToComponents failed"
                      );
                    },
                    executeRenderDataToComponents: (t) => {
                      let { phase: r } = t;
                      const n = W(
                        () =>
                          Rp({
                            datasetId: E,
                            controllerConfig: a,
                            recordStore: Te,
                            store: ee,
                          }),
                        "CVCI - renderDataToComponents dataset adapation failed"
                      );
                      W(
                        () =>
                          e({
                            dataset: n,
                            components: H,
                            updatedComponentIds: C ? S : [],
                          }),
                        `CVCI - renderDataToComponents failed - phase ${r}`
                      );
                    },
                  };
                })();
              wp({
                register: ae,
                dispatcher: ie,
                datasetEvents: n.datasetEvents,
                dataset: Rp({
                  datasetId: E,
                  controllerConfig: a,
                  recordStore: Te,
                  store: ee,
                }),
              }),
                te(
                  ((e, t, r, n, o, a, i, s, c) => {
                    const d = bd(e, t, r, n, o, a, i, s, c),
                      u = (e) => {
                        let {
                          from: t,
                          to: r,
                          hasChanged: n,
                          hasChangedToFalse: o,
                          hasChangedToTrue: a,
                          hasChangedToMatch: i,
                        } = e;
                        const s = en(r),
                          l = en(t),
                          c = rn(r),
                          u = un(r),
                          p = [];
                        return (
                          (i(rn, (e) => e >= 0 && e !== s) || a(un)) &&
                            p.push(d.goToRecordByIndex(l, c, u)),
                          ((n(en) && l >= 0) || (o(cn) && 0 === s)) &&
                            p.push(d.notifyIndexChange(s)),
                          p
                        );
                      },
                      p = (e) => {
                        let {
                          from: t,
                          to: r,
                          hasChanged: n,
                          hasChangedToMatch: o,
                          hasChangedToTrue: a,
                        } = e;
                        const i = en(r),
                          s = Zr(r),
                          c = Zr(t),
                          u = [];
                        Gl(c, s)
                          ? (0, l.isEqual)(c, s) ||
                            (u.push(d.updateComponents(on(r), c)),
                            u.push(
                              d.fireEvent(
                                "itemValuesChanged",
                                (0, l.cloneDeep)(c),
                                (0, l.cloneDeep)(s)
                              )
                            ))
                          : null == c ||
                            null == s ||
                            n(en) ||
                            u.push(d.updateComponents());
                        const p = nn(r);
                        return (
                          o(nn, (e) => null != e) &&
                            u.push(d.setFieldsInCurrentRecord(p, i, on(r))),
                          a(hn) && u.push(d.revertChanges(i, tn(r))),
                          a(fn) && u.push(d.removeCurrentRecord(i)),
                          u
                        );
                      },
                      f = (e) => {
                        let {
                          to: t,
                          hasChanged: r,
                          hasChangedToFalse: n,
                          hasChangedToTrue: o,
                        } = e;
                        const a = [];
                        return (
                          r(Nd) && a.push(d.refresh(en(t), tn(t), zr(t))),
                          r(Gr) && a.push(d.notifyRecordSetLoaded()),
                          o(cn) && a.push(d.refresh(en(t), tn(t), zr(t))),
                          n(cn) && a.push(d.notifyRecordSetLoaded()),
                          o(pn) && a.push(d.updateCurrentView()),
                          a
                        );
                      },
                      h = (e) => {
                        let { to: t, hasChangedToTrue: r } = e;
                        const n = en(t),
                          o = Zr(t);
                        if (r(mn)) return d.saveRecord(n, o);
                      },
                      m = (e) => {
                        let { to: t, hasChangedToNotNull: r } = e;
                        const n = [];
                        return r(an) && n.push(d.newRecord(an(t), tn(t))), n;
                      };
                    return (e) =>
                      (0, l.flatten)([u, p, f, h, m].map((t) => t(e)));
                  })(Te, I, _e, ne.executeHooks, E, v, oe, ie, re)
                ),
                Z.push(
                  Rd({
                    store: ee,
                    logger: U,
                    recordStore: Te,
                    datasetId: E,
                    components: v,
                    randomSort: Rl.getRandomSort(F),
                  })
                );
              const se = Jd(
                v.filter((e) => {
                  let { role: t } = e;
                  return ![V, Q].includes(t);
                }),
                _e
              );
              ee.dispatch(Uc.setDefaultRecord(se)),
                pe && (await ee.dispatch(Uc.initWriteOnly(ce))),
                ue && (I.hideAll(), O && I.clearAll());
              const le = Promise.all(Ae).then(async () => {
                if ((ue && (await P), !O))
                  try {
                    ((e, t, r, n, o, a) => {
                      if (n) return;
                      const i = Ur(e);
                      if (!i) return;
                      const s = a.fold(
                          () => i,
                          (e) => e.displayName
                        ),
                        l = Vr(e),
                        c = !!Zr(e),
                        {
                          logger: d,
                          platform: {
                            settings: {
                              env: { editor: u },
                            },
                          },
                        } = f;
                      c &&
                        [yn, vn].includes(l) &&
                        t.find((e) => {
                          let { role: t, config: r } = e;
                          return ke(t, r);
                        }) &&
                        d.log(
                          new Sn({
                            id: u ? 153 : 152,
                            collectionId: i,
                            collectionName: s,
                            datasetId: o,
                            datasetType: r,
                            datasetMode: l,
                          })
                        ),
                        dt(Vr(e), t) &&
                          d.log(
                            new Sn({
                              id: u ? 157 : 156,
                              collectionId: i,
                              collectionName: s,
                              datasetId: o,
                              datasetType: r,
                              datasetMode: l,
                            })
                          );
                    })(ee.getState(), L, i, ce, E, ve(x));
                  } catch (e) {
                    U.log(
                      new n.AppError("Failed to report dataset active BI", {
                        cause: e,
                      })
                    );
                  }
                C || X(),
                  ie.dispatch("dataInitialLoadSuccess"),
                  re({ phase: "pageReady" }),
                  await I.bindAll(),
                  de &&
                    (await ((e) =>
                      Promise.all(
                        e.getAll().map(
                          (e) =>
                            new Promise((t) => {
                              e.staticExports.onReady(t);
                            })
                        )
                      ))(t)),
                  ue && I.showAll(),
                  h.resolveDependants(E),
                  ee.dispatch(Vc(!0)),
                  j &&
                    (function (e, t) {
                      void 0 === t && (t = []);
                      return (
                        Rl.isReal(e) &&
                        !Rl.isDeferred(e) &&
                        !Rl.isWriteOnly(e) &&
                        !Rl.isPaginationCursor(e) &&
                        (function (e) {
                          return e.some((e) => {
                            var t;
                            return (
                              (null == e ? void 0 : e.role) === z ||
                              (null == e ? void 0 : e.role) === k ||
                              ((null == e ? void 0 : e.role) === D &&
                                [
                                  "loadMore",
                                  "next",
                                  "nextPage",
                                  "previous",
                                  "previousPage",
                                ].includes(
                                  null == e ||
                                    null == (t = e.config) ||
                                    null == (t = t.events) ||
                                    null == (t = t.onClick)
                                    ? void 0
                                    : t.action
                                ))
                            );
                          });
                        })(t)
                      );
                    })(F, L) &&
                    (await g.renderDatasetSeoTags({
                      totalPages: Rl.isItemPageRouter(F)
                        ? 1
                        : xe.getTotalPageCount(ee.getState()),
                      currentPage: xe.getCurrentPageIndex(ee.getState()),
                      queryParam: Rl.isRouter(F) ? "dynamic_page" : `${E}_page`,
                    })),
                  oe("datasetReady");
              });
              return ue ? (R(), Promise.resolve()) : (le.then(R), le);
            },
            Me = Fe(!0);
          return {
            pageReady: y(
              ce
                ? Le
                : function () {
                    for (
                      var e = arguments.length, t = new Array(e), r = 0;
                      r < e;
                      r++
                    )
                      t[r] = arguments[r];
                    return U.log(new be("dataset/pageReady", () => Le(...t)));
                  },
              (e) => (
                we(e),
                U.logError(e, "Dataset pageReady callback failed", {
                  datasetId: E,
                })
              )
            ),
            staticExports: Me,
            dispose: () => {
              Z.forEach((e) => e());
            },
            api: xe,
            userFilterInitialDataPromise: Oe.then((e) => {
              let [t, r] = e;
              return r;
            }),
          };
        };
        const Sp = (e) => {
            let {
              wixFormatter: t,
              getSchema: r,
              recordStore: o,
              logger: a,
              dataProvider: i,
              wixMedia: s,
            } = e;
            const l = { report: (e) => a.log(e) };
            return {
              formatter: {
                formatDateTime: (e, r, n) =>
                  (null == t ? void 0 : t.formatDateTime(new Date(e), r, n)) ??
                  e,
              },
              dataStore: {
                readSchema: (e) =>
                  r(e)
                    .chain((e) =>
                      e ? Be.Maybe.Just(n.Schema.make(e)) : Be.Maybe.Nothing()
                    )
                    .getOrElse(null),
                readSchemas: (e) =>
                  Object.entries(i.getSchemas()).reduce((t, r) => {
                    let [o, a] = r;
                    return e.includes(o) ? [...t, n.Schema.make(a)] : t;
                  }, []),
                readRecords: () => Uc.getAllScopeRecordsSync(o).items.map(gp),
              },
              mediaUtils: Ip.of(s),
              errorReporter: l,
            };
          },
          Rp = (e) => {
            var t;
            let {
              datasetId: r,
              controllerConfig: o,
              recordStore: a,
              store: i,
            } = e;
            return n.Dataset.make({
              id: r,
              collectionId: o.dataset.collectionName,
              mode: o.dataset.readWriteType,
              pagination: n.Dataset.makePagination({
                type: gs({ recordStore: a }) ? "cursor" : "offset",
                offset: (Is({ state: i.getState() }) - 1) * o.dataset.pageSize,
                pageSize: o.dataset.pageSize,
                total:
                  (null == (t = Ts({ recordStore: a })) ? void 0 : t.total) ??
                  0,
              }),
              currentRecordIndex: en(i.getState()),
            });
          },
          wp = (e) => {
            let {
              register: t,
              dispatcher: r,
              datasetEvents: n,
              dataset: o,
            } = e;
            t("datasetReady", () => n.emit(o, "ready")),
              t("datasetError", () => n.emit(o, "error")),
              t("beforeSave", () => n.emit(o, "recordSaveAttempt")),
              t("afterSave", (e, t) =>
                n.emit(o, "recordSaveSuccess", { nextRecord: t, prevRecord: e })
              ),
              t("currentIndexChanged", (e) =>
                n.emit(o, "currentRecordSwitch", { nextIndex: e })
              ),
              t("itemValuesChanged", (e, t) =>
                n.emit(o, "recordChange", { nextRecord: t, prevRecord: e })
              ),
              r.subscribe("datasetSaveError", () =>
                n.emit(o, "recordSaveFailure")
              ),
              r.subscribe("dataInitialLoadSuccess", () =>
                n.emit(o, "dataInitialLoadSuccess")
              ),
              r.subscribe("dataLoadSuccess", () =>
                n.emit(o, "dataLoadSuccess")
              );
          },
          Pp = (e, t, r) => {
            let {
              builder: n,
              features: o,
              datasetIsDeferred: a,
              modeIsLivePreview: i,
              controllerConfig: s,
            } = r;
            const l = e.map((e) => {
              let { id: t } = e;
              return t;
            });
            return t.filter(
              (e) =>
                l.includes(e.uniqueId) &&
                Boolean(e.connectionConfig) &&
                Cp(e, {
                  builder: n,
                  features: o,
                  datasetIsDeferred: a,
                  modeIsLivePreview: i,
                  controllerConfig: s,
                })
            );
          },
          Cp = (e, t) => {
            var r;
            let {
              builder: n,
              features: o,
              datasetIsDeferred: a,
              modeIsLivePreview: i,
              controllerConfig: s,
            } = t;
            const { role: l, connectionConfig: c } = e;
            return n
              ? ["textRole", "imageRole", "siteButtonRole"].includes(l)
              : o.enableNewCore &&
                  !a &&
                  (o.newCoreLivePreview || !i) &&
                  (o.newCoreReferences ||
                    !(null != (r = s.dataset.includes) && r.length)) &&
                  Op(l, { features: o }) &&
                  (o.newCoreFormatters || !Np(c)) &&
                  (o.newCoreExpressions || !Dp(c)) &&
                  !bp(c, { features: o });
          },
          Op = (e, t) => {
            let { features: r } = t;
            return [
              "textRole",
              r.newCoreImageStaticBinding && "imageRole",
              r.newCoreSiteButtonStaticBinding && "siteButtonRole",
            ]
              .filter(Boolean)
              .includes(e);
          },
          bp = (e, t) => {
            var r;
            let { features: n } = t;
            const o = n.newCoreClickEventActions1 ? ["onClick"] : [],
              a = n.newCoreClickEventActions1
                ? ["next", "previous", "nextPage", "previousPage", "save"]
                : [],
              i = e.events ? Object.keys(e.events) : [],
              s =
                null == (r = e.events) || null == (r = r.onClick)
                  ? void 0
                  : r.action;
            return i.some((e) => !o.includes(e)) || (s && !a.includes(s));
          },
          Np = (e) =>
            Object.values((null == e ? void 0 : e.properties) ?? {}).some((e) =>
              Boolean(null == e ? void 0 : e.format)
            ),
          Dp = (e) =>
            Object.entries((null == e ? void 0 : e.expressions) || {}).length >
            0,
          Ap = (e, t) => {
            const r = Oc(e),
              n = {
                createRealDataset: () => o({ ...t, isScoped: !1 }),
                createScopedDetailsDataset: (e) => {
                  let { datasetScope: r } = e;
                  const n = f.datasetStore[t.datasetId],
                    a = Rl.makeVirtual(n, {
                      scopeId: r.repeaterId,
                      itemId: r.itemId,
                    });
                  return (
                    h({
                      datasetStore: { ...f.datasetStore, [a.config.id]: a },
                    }),
                    o({
                      ...t,
                      isScoped: !0,
                      firePlatformEvent: l.noop,
                      datasetId: a.config.id,
                      datasetScope: r,
                      dataset: a,
                    })
                  );
                },
                createScopedDataset: (e) => {
                  let { datasetScope: r, fixedItem: n } = e;
                  const {
                      dataProvider: a,
                      controllerConfig: i,
                      dynamicPagesData: s,
                    } = t,
                    c = (0, l.cloneDeep)(i),
                    d = { items: [n] };
                  c.dataset.filter = a.createSimpleFilter("_id", n._id);
                  const { collectionName: u } = i.dataset;
                  a.setCollectionData({ collectionId: u, data: d });
                  const p = f.datasetStore[t.datasetId],
                    m = Rl.makeVirtual(p, {
                      scopeId: r.repeaterId,
                      itemId: n._id,
                      scopedToItem: !0,
                    });
                  return (
                    h({
                      datasetStore: { ...f.datasetStore, [m.config.id]: m },
                    }),
                    o({
                      ...t,
                      isScoped: !0,
                      controllerConfig: c,
                      firePlatformEvent: l.noop,
                      dynamicPagesData: s,
                      datasetId: m.config.id,
                      fixedRecordId: r.itemId,
                      dataset: m,
                    })
                  );
                },
              },
              o = Tp(n, r);
            return n;
          },
          Fp = (e) =>
            Js(e).map((e) => {
              let {
                filterExpression: { filterId: t },
              } = e;
              return t;
            });
        var xp = a(1406);
        const Lp = (e) => {
          let { seo: t, pageUrl: r } = e;
          const { logger: o } = f;
          let a;
          const i = ((e) => {
              const t = new URL(e);
              return (
                t.pathname.endsWith("/") &&
                  (t.pathname = t.pathname.slice(0, -1)),
                t.href
              );
            })(r),
            s = { title: void 0, pageUrl: i, collections: [] };
          return {
            submitSeoData: (e) => {
              let { title: t, collectionData: r } = e;
              a || (t && (s.title = t), r && s.collections.push(r));
            },
            renderSeoTagsOnce: () => (
              a ||
                (a = t
                  .renderSEOTags({
                    itemType: xp.ITEM_TYPES.WIX_DATA_PAGE_ITEM,
                    itemData: s,
                  })
                  .catch((e) => {
                    o.log(
                      new n.AppError("Failed to render seo tags", { cause: e })
                    );
                  })),
              a
            ),
            renderDatasetSeoTags: (e) => {
              let { totalPages: r, currentPage: a, queryParam: i } = e;
              return t
                .renderSEOTags({
                  itemType: "PAGINATED_COMPONENT",
                  itemData: {
                    pagination: {
                      totalPages: `${r}`,
                      currentPage: `${a}`,
                      queryParam: i,
                    },
                  },
                })
                .catch((e) => {
                  o.log(
                    new n.AppError("Failed to render dataset seo tags", {
                      cause: e,
                    })
                  );
                });
            },
          };
        };
        class Mp {
          constructor() {
            this._datasetConfigs = new Map();
          }
          get datasetConfigs() {
            return this._datasetConfigs;
          }
        }
        function Up(e, t, r) {
          (function (e, t) {
            if (t.has(e))
              throw new TypeError(
                "Cannot initialize the same private elements twice on an object"
              );
          })(e, t),
            t.set(e, r);
        }
        function kp(e, t, r) {
          return e.set(Bp(e, t), r), r;
        }
        function Bp(e, t, r) {
          if ("function" == typeof e ? e === t : e.has(t))
            return arguments.length < 3 ? t : r;
          throw new TypeError("Private element is not present on this object");
        }
        var Gp = new WeakMap();
        class Vp {
          constructor() {
            Up(this, Gp, void 0);
          }
          set(e) {
            let { action: t, datasetId: r } = e;
            kp(Gp, this, { action: t, datasetId: r });
          }
          get() {
            return (t = this), (e = Gp).get(Bp(e, t));
            var e, t;
          }
          clear() {
            kp(Gp, this, void 0);
          }
        }
        class $p {
          constructor(e) {
            let {
              platform: t,
              dataFetcher: r,
              warmupCache: n,
              staticCache: o,
              features: a,
              listenersByEvent: i,
              logger: s,
              i18n: l,
            } = e;
            const c = new _n(s);
            h({
              platform: t,
              features: a,
              dataFetcher: r,
              i18n: l,
              appState: new Mp(),
              logger: c,
              errorReporting: En(c),
              breadcrumbReporting: In(c),
              verboseReporting: Tn(c),
              datasetStore: {},
              lastAction: new Vp(),
            }),
              (this._listenersByEvent = i),
              (this._dataProvider = new Pl()),
              (this._warmupCache = n),
              (this._staticCache = o),
              (this._features = a),
              (this._logger = c),
              (this._recordStoreCache = {});
          }
          initializeDatasets(e) {
            let {
              datasetConfigs: t,
              firePlatformEvent: r,
              templateData: n,
            } = e;
            try {
              return this._logger.log(
                new be("databinding/createControllers", () =>
                  this._initializeDatasets({
                    datasetConfigs: t,
                    firePlatformEvent: r,
                    templateData: n,
                  })
                )
              );
            } catch (e) {
              return (
                this._logger.logError(e, "Datasets initialisation failed"), []
              );
            }
          }
          _initializeDatasets(e) {
            let {
              datasetConfigs: t,
              firePlatformEvent: r,
              templateData: n,
            } = e;
            const {
                platform: {
                  postMessage: o,
                  settings: {
                    mode: { name: a, csr: i, ssr: s, verbose: c },
                    env: { livePreview: d, live: u },
                  },
                  seo: p,
                  location: m,
                },
              } = f,
              y = t.reduce((e, t) => {
                const r = Rl.initCurrentPage(t, m.queryParams);
                return (e[Rl.getId(t)] = r), e;
              }, f.datasetStore);
            h({ datasetStore: y });
            const v = xl(t.map((e) => y[Rl.getId(e)])),
              _ = this._updateDatasetConfigsState(v),
              E = this._features.warmupData,
              I = [],
              T = [],
              S = [],
              { resolve: R, promise: w } = new g(),
              P = jp(v),
              O = this._staticCache.getSchemas(),
              b = O
                ? P.regularDatasetCollectionIds.reduce(
                    (e, t) => (e[t] && delete e[t], e),
                    O
                  )
                : {},
              N = {
                ...((E && i && this._warmupCache.getSchemas()) || {}),
                ...b,
                ...qp(t),
                ...(null !== n
                  ? Object.fromEntries(
                      Object.values(n).map((e) => {
                        let { schema: t } = e;
                        return [t.id, t];
                      })
                    )
                  : null),
              };
            this._dataProvider.setSchemas(N);
            const D = this._logger.log(
              new be("databinding/loadSchemas", () =>
                this._dataProvider
                  .loadSchemas(P.allDatasetCollectionIds)
                  .then(
                    () =>
                      E &&
                      s &&
                      this._warmupCache.setSchemas(
                        this._dataProvider.getSchemas()
                      )
                  )
              )
            );
            this._dataProvider.setDatasetConfigs(
              v.map((e) => {
                let {
                  config: {
                    dataset: { collectionName: t },
                  },
                  compId: r,
                  type: n,
                } = e;
                return { collectionId: t, datasetId: r, type: n };
              })
            );
            const A = i && E && this._warmupCache.getDataStore();
            A && this._dataProvider.setStore(Hp(A));
            const F = this._staticCache.getDataStore();
            if ((F && this._dataProvider.setStaticStore(Hp(F)), null !== n)) {
              const e = Object.values(n).reduce(
                (e, t) => {
                  let {
                      recordsByCollectionId: r,
                      recordInfosByDatasetId: n,
                      uniqueFieldValuesByCollection: o,
                    } = e,
                    {
                      data: a,
                      schema: { id: i },
                    } = t;
                  return {
                    recordsByCollectionId: {
                      ...r,
                      [i]: Object.fromEntries(a.map((e) => [e._id, e])),
                    },
                    recordInfosByDatasetId: {
                      ...n,
                      [i]: {
                        datasetSize: { loaded: a.length, total: a.length },
                        itemIds: a.map((e) => e._id),
                      },
                    },
                    uniqueFieldValuesByCollection: o,
                  };
                },
                {
                  recordsByCollectionId: {},
                  recordInfosByDatasetId: {},
                  uniqueFieldValuesByCollection: {},
                }
              );
              this._dataProvider.setStore(Hp(e));
            }
            this._dataProvider.createInitialDataRequest(
              this._getInitialDataRequestConfigs(v, _, n)
            );
            const x = v.reduce((e, t) => {
                let { compId: r, connections: n } = t;
                return (
                  (e[r] = n.map((e) => {
                    let { compId: t } = e;
                    return t;
                  })),
                  e
                );
              }, {}),
              L = ((e) => {
                let { datasetConfigs: t } = e;
                const r = {},
                  n = {},
                  o = (e, t) => {
                    const o = n[e];
                    if (!o) return;
                    const a = r[o.masterDatasetId];
                    return a
                      ? {
                          ...o,
                          masterDataset: t
                            ? {
                                ...a,
                                api: a.api.inScope(t.repeaterId, t.itemId),
                              }
                            : a,
                        }
                      : o;
                  };
                return (
                  t.forEach((e) => {
                    let { id: t, connections: r } = e;
                    r.forEach((e) => {
                      let { role: r, config: o } = e;
                      r === C &&
                        Object.entries(o.filters).forEach((e) => {
                          let r,
                            [o, { fieldName: a }] = e;
                          n[o] = {
                            id: o,
                            fieldName: a,
                            masterDatasetId: t,
                            isResolved: !1,
                            promise: new Promise((e) => (r = e)),
                            resolve: () => {
                              (n[o].isResolved = !0), r();
                            },
                          };
                        });
                    });
                  }),
                  {
                    resolveDependants: (e) =>
                      Object.values(n).forEach((t) => {
                        let { id: r, masterDatasetId: o } = t;
                        e === o && n[r].resolve();
                      }),
                    getDependencyResolutionPromise: (e) => {
                      const t = Fp(e).flatMap((e) =>
                        n[e] && !n[e].isResolved ? [n[e].promise] : []
                      );
                      return t.length > 0 ? Promise.all(t) : void 0;
                    },
                    getDependencyById: o,
                    getDependenciesByFilter: (e, t) =>
                      Fp(e).flatMap((e) => o(e, t) || []),
                    registerDataset: (e) => {
                      let { id: t, api: n, config: o } = e;
                      r[t] = { id: t, api: n, config: o };
                    },
                  }
                );
              })({ datasetConfigs: v }),
              M = v.some((e) => {
                let { type: t, dynamicPageData: r } = e;
                return (
                  t === mr &&
                  !(
                    null == (n = null == r ? void 0 : r.dynamicUrl) ||
                    !n.match(/\{.+\}/)
                  )
                );
                var n;
              }),
              U =
                M &&
                v.some((e) => {
                  let { type: t, dynamicPageData: r } = e;
                  return t === mr && (null == r ? void 0 : r.seoV2);
                }),
              k = u && M && U,
              B = Lp({ seo: p, pageUrl: m.pageUrl }),
              G = ((e) => {
                let { global: t, postMessage: r, enabled: n } = e;
                const o = {
                  datasetSize: {},
                  componentToPropertiesConnectedToEmptyFields: {},
                };
                t._dataBindingViewerStatusForEditorInterval &&
                  t.clearInterval(t._dataBindingViewerStatusForEditorInterval),
                  n &&
                    (t._dataBindingViewerStatusForEditorInterval =
                      t.setInterval(() => {
                        r({
                          app: go,
                          type: "viewerStatusForEditor",
                          message: JSON.stringify(o),
                        });
                      }, 1e3));
                const a = new Map(),
                  i = (e, t) => {
                    a.has(t) && clearTimeout(a.get(t)),
                      a.set(
                        t,
                        setTimeout(() => {
                          a.delete(t),
                            r({ app: go, type: t, message: JSON.stringify(e) });
                        })
                      );
                  };
                return {
                  updateDatasetSize: (e, t) => {
                    n &&
                      o.datasetSize[e] !== t &&
                      ((o.datasetSize[e] = t),
                      i(o.datasetSize, "datasetIdToSize"));
                  },
                  updateComponentPropertiesConnectedToEmptyFields: (e, t) => {
                    n &&
                      !(0, l.isEqual)(
                        o.componentToPropertiesConnectedToEmptyFields[e],
                        t
                      ) &&
                      ((o.componentToPropertiesConnectedToEmptyFields[e] = t),
                      i(
                        o.componentToPropertiesConnectedToEmptyFields,
                        "componentIdToPropertiesConnectedToEmptyFields"
                      ));
                  },
                };
              })({ global: self, postMessage: o, enabled: c }),
              V = v.map((e) => {
                const {
                    type: t,
                    config: n,
                    connections: o,
                    compId: c,
                    livePreviewOptions: {
                      shouldFetchData: u,
                      compsIdsToReset: p = [],
                    } = {},
                    dynamicPageData: f,
                  } = e,
                  { datasetIsRouter: h, datasetIsDeferred: m } =
                    n.datasetStaticConfig;
                this._logger.log(
                  new Ne({
                    category: "createControllers",
                    message: "warmup data contents",
                    data: {
                      datasetId: c,
                      datasetType: t,
                      mode: a,
                      warmupData: Boolean(A),
                    },
                  })
                );
                const y = ((e) => {
                    let {
                      primaryDatasetId: t,
                      recordStoreCache: r,
                      refreshStoreCache: n,
                      dataProvider: o,
                      controllerConfig: a,
                      statusForEditor: i,
                    } = e;
                    return Be.Result.fromNullable(
                      a,
                      "missing controller configuration"
                    )
                      .chain((e) => {
                        let { dataset: t } = e;
                        return Be.Result.fromNullable(
                          t,
                          "controller configuration is missing dataset object"
                        );
                      })
                      .chain((e) => {
                        let { collectionName: t } = e;
                        return Be.Result.fromNullable(
                          t,
                          "dataset is not connected to a collection"
                        );
                      })
                      .map((e) => {
                        const s = (0, l.get)(a, ["dataset", "includes"]),
                          c = (0, l.get)(a, ["dataset", "nested"]),
                          d = (0, l.get)(a, ["dataset", "cursor"]),
                          u = (0, l.get)(a, ["dataset", "readWriteType"]),
                          p = (0, l.get)(a, ["dataset", "uniqueFieldValues"]);
                        return Cc({
                          statusForEditor: i,
                          primaryDatasetId: t,
                          recordStoreCache: r,
                          refreshStoreCache: n,
                          dataProvider: o,
                          mainCollectionName: e,
                          includes: s,
                          nestedFieldKeys: c,
                          uniqueFieldValues: p,
                          readWriteType: u,
                          cursorPagingRequired: d,
                        });
                      });
                  })({
                    primaryDatasetId: c,
                    recordStoreCache: this._recordStoreCache,
                    refreshStoreCache: u,
                    dataProvider: this._dataProvider,
                    controllerConfig: n,
                    statusForEditor: G,
                  }),
                  { promise: v, resolve: _ } = new g();
                m || (I.push(v), h || T.push(v));
                const { promise: R, resolve: P } = new g();
                S.push(R);
                const C =
                  i && E && this._warmupCache.getUserFilterInitialData(c);
                C && this._dataProvider.setUserFilterInitialData(c, C);
                const O = Ap(this._logger, {
                  shouldCollectSeoData: k,
                  seoManager: B,
                  statusForEditor: G,
                  dependencyManager: L,
                  controllerConfig: n,
                  datasetType: t,
                  connections: o,
                  connectionsGraph: x,
                  recordStoreService: y,
                  dataProvider: this._dataProvider,
                  firePlatformEvent: r(c),
                  dynamicPagesData:
                    h && f
                      ? {
                          dynamicPageData: f,
                          items: this._staticCache.getItems(),
                          datasetConfig: n,
                        }
                      : void 0,
                  datasetId: c,
                  schemasLoading: D,
                  listenersByEvent: this._listenersByEvent,
                  updatedCompIds: p,
                  markControllerAsRendered: P,
                  markDatasetDataFetched: _,
                  renderingRegularControllers: w,
                  modeIsLivePreview: d,
                  modeIsSSR: s,
                  dataset: e,
                }).createRealDataset();
                return (
                  L.registerDataset({ id: c, api: O.api, config: n }),
                  s &&
                    E &&
                    O.userFilterInitialDataPromise.then((e) => {
                      this._warmupCache.setUserFilterInitialData(c, e);
                    }),
                  O
                );
              });
            s &&
              E &&
              T.length &&
              Promise.all(T).then(() => {
                this._warmupCache.setDataStore(
                  Wp(this._dataProvider.getStore())
                );
              }),
              Promise.all(S).then(R);
            const $ = () => Promise.all([...I, D]).then(B.renderSeoTagsOnce);
            return k
              ? V.map((e) => ({
                  ...e,
                  pageReady: function () {
                    return e.pageReady(...arguments).then($);
                  },
                }))
              : V;
          }
          _updateDatasetConfigsState(e) {
            const { appState: t } = f;
            return e.reduce((e, r) => {
              let {
                compId: n,
                config: { dataset: o },
              } = r;
              const a = t.datasetConfigs.get(n);
              return (
                a && !(0, l.isEqual)(a, o) && e.push(n),
                t.datasetConfigs.set(n, o),
                e
              );
            }, []);
          }
          _getInitialDataRequestConfigs(e, t, r) {
            return e.reduce((e, n) => {
              let {
                compId: o,
                config: {
                  datasetStaticConfig: { sequenceType: a },
                },
                livePreviewOptions: { shouldFetchData: i } = {},
              } = n;
              return a === bl
                ? [
                    ...e,
                    {
                      id: o,
                      refresh:
                        (null === r || !(o in r)) && (i || t.includes(o)),
                    },
                  ]
                : e;
            }, []);
          }
        }
        const jp = (e) => {
            const [
                {
                  config: {
                    dataset: { collectionName: t },
                  },
                } = { config: { dataset: {} } },
              ] = e.filter((e) => {
                let { type: t } = e;
                return t === mr;
              }),
              r = e.reduce((e, r) => {
                let {
                  type: n,
                  config: {
                    dataset: { collectionName: o },
                  },
                } = r;
                return n !== gr && o && o !== t && e.add(o), e;
              }, new Set()),
              n = [...r],
              o = [...r];
            return (
              t && o.push(t),
              { allDatasetCollectionIds: o, regularDatasetCollectionIds: n }
            );
          },
          qp = (e) =>
            e.reduce(
              (e, t) => (Rl.isWidget(t) && (e[Rl.getCollectionId(t)] = {}), e),
              {}
            ),
          zp = (e) => (t) => {
            if (t)
              return {
                ...t,
                recordsByCollectionId: Object.entries(
                  t.recordsByCollectionId
                ).reduce((t, r) => {
                  let [n, o] = r;
                  return (t[n] = e(o)), t;
                }, {}),
              };
          },
          Wp = zp(Rn.pY),
          Hp = zp(Rn.aU),
          {
            text: Yp,
            boolean: Kp,
            number: Jp,
            dateTime: Qp,
            date: Xp,
            richText: Zp,
            url: ef,
            reference: tf,
            stringArray: rf,
            time: nf,
          } = se.FieldType,
          of = [Yp, Zp, Kp, Qp, Xp, nf, tf, Jp, ef, rf],
          af = (e, t) =>
            e.toLocaleTimeString("en-US", {
              hour: "2-digit",
              minute: "2-digit",
              second: "2-digit",
              hour12: !0,
              timeZone: t,
            }),
          sf = (e, t) =>
            t === se.FieldType.text
              ? Ai(e)
              : t === se.FieldType.time
              ? ((e) => {
                  if (!e) return "";
                  const t = new Date(`1970-01-01T${String(e).trim()}Z`);
                  return Number.isNaN(t.getTime()) ? "" : af(t, "UTC");
                })(e)
              : t === se.FieldType.dateTime
              ? ((e) => {
                  if (!e) return "";
                  const t = new Date(String(e).trim());
                  return Number.isNaN(t.getTime())
                    ? ""
                    : `${t.toLocaleDateString("en-CA")} ${af(t)}`;
                })(e)
              : e,
          lf = (e) => {
            let { datasetId: t, record: r, schema: n, getSchema: o } = e;
            const a = { "form-id": { value: t, keyName: "" } },
              i = (0, l.pickBy)(
                n.fields,
                (e, t) =>
                  ((e, t) => {
                    const { type: r, systemField: n } = e,
                      o = of.includes(r),
                      a = !!n,
                      i = [
                        "_id",
                        "_owner",
                        "_createdDate",
                        "_updatedDate",
                      ].includes(t);
                    return o && (!a || i);
                  })(e, t) &&
                  !(function (e) {
                    return !!e.isDeleted;
                  })(e)
              );
            return (
              (0, l.forEach)(i, (e, n) => {
                const i = (function (e) {
                  let {
                    record: t,
                    fieldData: r,
                    fieldName: n,
                    getSchema: o,
                  } = e;
                  if (r.type === se.FieldType.reference) {
                    const e = o(r.referencedCollection);
                    if (!e || !e.displayField) return;
                    const a = Ni(t[n], e.displayField);
                    return {
                      value: sf(a, r.type),
                      type: e.fields[e.displayField].type,
                    };
                  }
                  const a = Ni(t, n);
                  return { value: sf(a, r.type), type: r.type };
                })({ record: r, fieldData: e, fieldName: n, getSchema: o });
                if (!i) return;
                const { value: s, type: l } = i,
                  { displayName: c, index: d } = e,
                  u = ((e, t) => `${e}.${t}`)(t, n);
                a[`field:${u}`] = {
                  value: s,
                  keyName: c,
                  index: d,
                  valueType: l,
                };
              }),
              a
            );
          },
          cf = (e) => {
            let { datasetId: t, getSchema: r, record: n, schema: o } = e;
            return {
              eventUTCTime: Ni(n, "_updatedDate"),
              detailedEventPayload: lf({
                datasetId: t,
                record: n,
                schema: o,
                getSchema: r,
              }),
              collectionId: o.id,
              submitterId: n._owner,
            };
          };
        const df = (e) => {
          let { automationsClientCreator: t, pageId: r } = e;
          const n = t().reportFormEventToAutomationCreator();
          return {
            afterSave: async (e, t, o) => {
              let { datasetId: a, getSchema: i, getState: s } = e;
              const l = s(),
                c = i();
              if (!Boolean(l.records.isForm) || !c) return;
              const {
                eventUTCTime: d,
                detailedEventPayload: u,
                collectionId: p,
                submitterId: f,
              } = cf({ datasetId: a, record: o, schema: c, getSchema: i });
              await n({ eventUTCTime: d, detailedEventPayload: u }, p, r, f);
            },
          };
        };
        Object.prototype.hasOwnProperty;
        const uf = "WD_UNKNOWN_ERROR";
        function pf(e, t, r) {
          const n = new (t && t !== uf ? ff : Error)(e);
          return t && (n.code = t), r && (n.details = r), n;
        }
        class ff extends Error {
          constructor(e) {
            super(e),
              (this.name = "Error"),
              (this.errorGroup = "User"),
              Error.captureStackTrace && Error.captureStackTrace(this, ff);
          }
        }
        Error;
        const hf = (e) =>
          `WDE0025: The ${e} collection does not exist. You cannot work with a collection using the Data API before it is created in the Editor.`;
        function mf(e) {
          return pf(hf(e), "WD_SCHEMA_DOES_NOT_EXIST", t);
          var t;
        }
        var gf,
          yf,
          vf,
          _f,
          Ef,
          If,
          Tf,
          Sf,
          Rf,
          wf,
          Pf,
          Cf,
          Of,
          bf,
          Nf,
          Df,
          Af,
          Ff,
          xf,
          Lf,
          Mf,
          Uf = a(1568);
        function kf(e) {
          return Object.keys(e).reduce(function (t, r) {
            return void 0 !== e[r] && (t[r] = e[r]), t;
          }, {});
        }
        function Bf(e) {
          for (var t = {}, r = 0, n = Object.keys(e); r < n.length; r++) {
            var o = n[r],
              a = e[o];
            void 0 !== a && (t[a] = o);
          }
          return t;
        }
        function Gf(e, t) {
          return null == e ? void 0 : t(e);
        }
        !(function (e) {
          (e.NATIVE = "NATIVE"),
            (e.WIX_APP = "WIX_APP"),
            (e.BLOCKS_APP = "BLOCKS_APP"),
            (e.EXTERNAL = "EXTERNAL");
        })(gf || (gf = {})),
          (function (e) {
            (e.ASC = "ASC"), (e.DESC = "DESC");
          })(yf || (yf = {})),
          (function (e) {
            (e.AGGREGATE = "AGGREGATE"),
              (e.BULK_INSERT = "BULK_INSERT"),
              (e.BULK_REMOVE = "BULK_REMOVE"),
              (e.BULK_SAVE = "BULK_SAVE"),
              (e.BULK_UPDATE = "BULK_UPDATE"),
              (e.COUNT = "COUNT"),
              (e.DISTINCT = "DISTINCT"),
              (e.FIND = "FIND"),
              (e.GET = "GET"),
              (e.INSERT = "INSERT"),
              (e.INSERT_REFERENCE = "INSERT_REFERENCE"),
              (e.IS_REFERENCED = "IS_REFERENCED"),
              (e.QUERY_REFERENCED = "QUERY_REFERENCED"),
              (e.REMOVE = "REMOVE"),
              (e.REMOVE_REFERENCE = "REMOVE_REFERENCE"),
              (e.REPLACE_REFERENCES = "REPLACE_REFERENCES"),
              (e.SAVE = "SAVE"),
              (e.TRUNCATE = "TRUNCATE"),
              (e.UPDATE = "UPDATE"),
              (e.PATCH = "PATCH"),
              (e.BULK_PATCH = "BULK_PATCH");
          })(vf || (vf = {})),
          (function (e) {
            (e.UPDATE = "UPDATE"), (e.REMOVE = "REMOVE");
          })(_f || (_f = {})),
          (function (e) {
            (e.UNKNOWN_FIELD_TYPE = "UNKNOWN_FIELD_TYPE"),
              (e.TEXT = "TEXT"),
              (e.NUMBER = "NUMBER"),
              (e.DATE = "DATE"),
              (e.DATETIME = "DATETIME"),
              (e.IMAGE = "IMAGE"),
              (e.BOOLEAN = "BOOLEAN"),
              (e.DOCUMENT = "DOCUMENT"),
              (e.URL = "URL"),
              (e.RICH_TEXT = "RICH_TEXT"),
              (e.VIDEO = "VIDEO"),
              (e.ANY = "ANY"),
              (e.ARRAY_STRING = "ARRAY_STRING"),
              (e.ARRAY_DOCUMENT = "ARRAY_DOCUMENT"),
              (e.AUDIO = "AUDIO"),
              (e.TIME = "TIME"),
              (e.LANGUAGE = "LANGUAGE"),
              (e.RICH_CONTENT = "RICH_CONTENT"),
              (e.MEDIA_GALLERY = "MEDIA_GALLERY"),
              (e.ADDRESS = "ADDRESS"),
              (e.PAGE_LINK = "PAGE_LINK"),
              (e.REFERENCE = "REFERENCE"),
              (e.MULTI_REFERENCE = "MULTI_REFERENCE"),
              (e.OBJECT = "OBJECT"),
              (e.ARRAY = "ARRAY"),
              (e.LEGACY_TIME = "LEGACY_TIME"),
              (e.LEGACY_BOOK = "LEGACY_BOOK"),
              (e.LEGACY_EXTERNAL_URL = "LEGACY_EXTERNAL_URL"),
              (e.LEGACY_BROKEN_REFERENCE = "LEGACY_BROKEN_REFERENCE"),
              (e.LEGACY_IMAGE = "LEGACY_IMAGE"),
              (e.LEGACY_COLOR = "LEGACY_COLOR"),
              (e.LEGACY_EXTERNAL_VIDEO = "LEGACY_EXTERNAL_VIDEO"),
              (e.SLUG = "SLUG"),
              (e.EMAIL = "EMAIL");
          })(Ef || (Ef = {})),
          (function (e) {
            (e.EQ = "EQ"),
              (e.LT = "LT"),
              (e.GT = "GT"),
              (e.NE = "NE"),
              (e.LTE = "LTE"),
              (e.GTE = "GTE"),
              (e.STARTS_WITH = "STARTS_WITH"),
              (e.ENDS_WITH = "ENDS_WITH"),
              (e.CONTAINS = "CONTAINS"),
              (e.HAS_SOME = "HAS_SOME"),
              (e.HAS_ALL = "HAS_ALL"),
              (e.EXISTS = "EXISTS"),
              (e.URLIZED = "URLIZED");
          })(If || (If = {})),
          (function (e) {
            (e.UNKNOWN_PAGE_LINK_TYPE = "UNKNOWN_PAGE_LINK_TYPE"),
              (e.COLLECTION_DEFINED = "COLLECTION_DEFINED"),
              (e.ROUTER_DEFINED = "ROUTER_DEFINED");
          })(Tf || (Tf = {})),
          (function (e) {
            (e.UNKNOWN = "UNKNOWN"), (e.CMS = "CMS");
          })(Sf || (Sf = {})),
          (function (e) {
            (e.UNKNOWN_ROLE = "UNKNOWN_ROLE"),
              (e.ADMIN = "ADMIN"),
              (e.SITE_MEMBER_AUTHOR = "SITE_MEMBER_AUTHOR"),
              (e.SITE_MEMBER = "SITE_MEMBER"),
              (e.ANYONE = "ANYONE");
          })(Rf || (Rf = {})),
          (function (e) {
            (e.UNKNOWN_PUBLISH_PLUGIN_STATUS = "UNKNOWN_PUBLISH_PLUGIN_STATUS"),
              (e.PUBLISHED = "PUBLISHED"),
              (e.DRAFT = "DRAFT");
          })(wf || (wf = {})),
          (function (e) {
            (e.UNKNOWN_URLIZED_PLUGIN_FORMAT = "UNKNOWN_URLIZED_PLUGIN_FORMAT"),
              (e.ORIGINAL = "ORIGINAL"),
              (e.PLAIN = "PLAIN");
          })(Pf || (Pf = {})),
          (function (e) {
            (e.UNKNOWN_PLUGIN_TYPE = "UNKNOWN_PLUGIN_TYPE"),
              (e.PUBLISH = "PUBLISH"),
              (e.SINGLE_ITEM = "SINGLE_ITEM"),
              (e.URLIZED = "URLIZED"),
              (e.GRIDAPPLESS = "GRIDAPPLESS"),
              (e.MULTILINGUAL = "MULTILINGUAL"),
              (e.SHARED = "SHARED"),
              (e.EDITABLE_PAGE_LINK = "EDITABLE_PAGE_LINK"),
              (e.CMS = "CMS"),
              (e.CATALOG = "CATALOG");
          })(Cf || (Cf = {})),
          (function (e) {
            (e.OFFSET = "OFFSET"), (e.CURSOR = "CURSOR");
          })(Of || (Of = {})),
          (function (e) {
            (e.UNDEFINED = "UNDEFINED"),
              (e.ANYONE = "ANYONE"),
              (e.SITE_MEMBER = "SITE_MEMBER"),
              (e.SITE_MEMBER_AUTHOR = "SITE_MEMBER_AUTHOR"),
              (e.CMS_EDITOR = "CMS_EDITOR"),
              (e.PRIVILEGED = "PRIVILEGED");
          })(bf || (bf = {})),
          (function (e) {
            (e.UNKNOWN_SEGMENT = "UNKNOWN_SEGMENT"),
              (e.PUBLIC = "PUBLIC"),
              (e.DEV = "DEV");
          })(Nf || (Nf = {})),
          (function (e) {
            (e.ASC = "ASC"), (e.DESC = "DESC");
          })(Df || (Df = {})),
          (function (e) {
            (e.META_SITE = "META_SITE"),
              (e.ACCOUNT = "ACCOUNT"),
              (e.APP = "APP");
          })(Af || (Af = {})),
          (function (e) {
            (e.ASC = "ASC"), (e.DESC = "DESC");
          })(Ff || (Ff = {})),
          (function (e) {
            (e.UNKNOWN = "UNKNOWN"),
              (e.BUILDING = "BUILDING"),
              (e.ACTIVE = "ACTIVE"),
              (e.DROPPING = "DROPPING"),
              (e.DROPPED = "DROPPED"),
              (e.FAILED = "FAILED"),
              (e.INVALID = "INVALID");
          })(xf || (xf = {})),
          (function (e) {
            (e.UNKNOWN_INDEX_SOURCE = "UNKNOWN_INDEX_SOURCE"),
              (e.SYSTEM = "SYSTEM"),
              (e.USER = "USER"),
              (e.AUTO = "AUTO");
          })(Lf || (Lf = {})),
          (function (e) {
            (e.UNKNOWN = "UNKNOWN"),
              (e.ANONYMOUS_VISITOR = "ANONYMOUS_VISITOR"),
              (e.MEMBER = "MEMBER"),
              (e.WIX_USER = "WIX_USER"),
              (e.APP = "APP");
          })(Mf || (Mf = {}));
        var Vf,
          $f = function () {
            return (
              ($f =
                Object.assign ||
                function (e) {
                  for (var t, r = 1, n = arguments.length; r < n; r++)
                    for (var o in (t = arguments[r]))
                      Object.prototype.hasOwnProperty.call(t, o) &&
                        (e[o] = t[o]);
                  return e;
                }),
              $f.apply(this, arguments)
            );
          },
          jf = {
            ADMIN: Uf.PermissionRole.admin,
            SITE_MEMBER_AUTHOR: Uf.PermissionRole.siteMemberAuthor,
            SITE_MEMBER: Uf.PermissionRole.siteMember,
            ANYONE: Uf.PermissionRole.anyone,
            UNKNOWN_ROLE: void 0,
          },
          qf = Bf(jf),
          zf = {
            TEXT: Uf.FieldType.text,
            NUMBER: Uf.FieldType.number,
            DATE: Uf.FieldType.date,
            DATETIME: Uf.FieldType.dateTime,
            IMAGE: Uf.FieldType.image,
            BOOLEAN: Uf.FieldType.boolean,
            DOCUMENT: Uf.FieldType.document,
            URL: Uf.FieldType.url,
            EMAIL: Uf.FieldType.email,
            RICH_TEXT: Uf.FieldType.richText,
            VIDEO: Uf.FieldType.video,
            ANY: Uf.FieldType.any,
            ARRAY_STRING: Uf.FieldType.stringArray,
            ARRAY_DOCUMENT: Uf.FieldType.documentArray,
            AUDIO: Uf.FieldType.audio,
            TIME: Uf.FieldType.time,
            LANGUAGE: Uf.FieldType.language,
            RICH_CONTENT: Uf.FieldType.richContent,
            MEDIA_GALLERY: Uf.FieldType.mediaGallery,
            ADDRESS: Uf.FieldType.address,
            PAGE_LINK: Uf.FieldType.pageLink,
            REFERENCE: Uf.FieldType.reference,
            MULTI_REFERENCE: Uf.FieldType.multiReference,
            OBJECT: Uf.FieldType.object,
            ARRAY: Uf.FieldType.array,
            SLUG: Uf.FieldType.slug,
            LEGACY_TIME: Uf.FieldType.time,
            LEGACY_BOOK: Uf.FieldType.legacyBook,
            LEGACY_EXTERNAL_URL: Uf.FieldType.legacyExternalUrl,
            LEGACY_BROKEN_REFERENCE: Uf.FieldType.legacyBrokenRef,
            LEGACY_IMAGE: Uf.FieldType.legacyImage,
            LEGACY_COLOR: Uf.FieldType.color,
            LEGACY_EXTERNAL_VIDEO: Uf.FieldType.legacyExternalVideo,
            UNKNOWN_FIELD_TYPE: void 0,
          },
          Wf = $f(
            $f({}, Bf(zf)),
            (((Vf = {})[Uf.FieldType.time] = Ef.TIME), Vf)
          ),
          Hf = [
            {
              v1Type: Uf.MULTILINGUAL_PLUGIN_ID,
              v2Type: Cf.MULTILINGUAL,
              toV2: function (e) {
                return {
                  multilingualOptions: {
                    translatableFieldKeys: e.translatable,
                  },
                };
              },
              toV1: function (e) {
                var t, r;
                return {
                  translatable:
                    null !==
                      (r =
                        null === (t = e.multilingualOptions) || void 0 === t
                          ? void 0
                          : t.translatableFieldKeys) && void 0 !== r
                      ? r
                      : [],
                };
              },
            },
            {
              v1Type: Uf.PUBLISHING_PLUGIN_ID,
              v2Type: Cf.PUBLISH,
              toV2: function (e) {
                return { publishOptions: { defaultStatus: e.defaultStatus } };
              },
              toV1: function (e) {
                var t;
                return {
                  defaultStatus:
                    null === (t = e.publishOptions) || void 0 === t
                      ? void 0
                      : t.defaultStatus,
                };
              },
            },
            {
              v1Type: Uf.SINGLES_PLUGIN_ID,
              v2Type: Cf.SINGLE_ITEM,
              toV2: function (e) {
                return { singleItemOptions: { singleItemId: e.singleItemId } };
              },
              toV1: function (e) {
                var t, r;
                return {
                  singleItemId:
                    null !==
                      (r =
                        null === (t = e.singleItemOptions) || void 0 === t
                          ? void 0
                          : t.singleItemId) && void 0 !== r
                      ? r
                      : "SINGLE_ITEM_ID",
                };
              },
            },
            {
              v1Type: Uf.URLIZED_PLUGIN_ID,
              v2Type: Cf.URLIZED,
              toV2: function (e) {
                return { urlizedOptions: { format: e.format.toUpperCase() } };
              },
              toV1: function (e) {
                var t;
                return {
                  format:
                    (null === (t = e.urlizedOptions) || void 0 === t
                      ? void 0
                      : t.format) === Pf.ORIGINAL
                      ? Uf.UrlizedFormat.ORIGINAL
                      : Uf.UrlizedFormat.PLAIN,
                };
              },
            },
            {
              v1Type: Uf.SHARED_PLUGIN_ID,
              v2Type: Cf.SHARED,
              toV2: function (e) {
                return {};
              },
              toV1: function (e) {
                return {};
              },
            },
            {
              v1Type: Uf.PAGE_LINK_PLUGIN_ID,
              v2Type: Cf.EDITABLE_PAGE_LINK,
              toV2: function (e) {
                return {
                  editablePageLinkOptions: {
                    isPersisted: e.isPersisted,
                    isMutable: e.isUpdatable,
                  },
                };
              },
              toV1: function (e) {
                var t, r, n, o;
                return {
                  isPersisted:
                    null !==
                      (r =
                        null === (t = e.editablePageLinkOptions) || void 0 === t
                          ? void 0
                          : t.isPersisted) &&
                    void 0 !== r &&
                    r,
                  isUpdatable:
                    null !==
                      (o =
                        null === (n = e.editablePageLinkOptions) || void 0 === n
                          ? void 0
                          : n.isMutable) &&
                    void 0 !== o &&
                    o,
                };
              },
            },
            {
              v1Type: Uf.CMS_PLUGIN_ID,
              v2Type: Cf.CMS,
              toV1: function (e) {
                var t, r;
                return $f(
                  $f({}, null !== (t = e.cmsOptions) && void 0 !== t ? t : {}),
                  {
                    siteSort: Gf(
                      null === (r = e.cmsOptions) || void 0 === r
                        ? void 0
                        : r.siteSort,
                      function (e) {
                        var t;
                        return {
                          sort: (null !== (t = e.sort) && void 0 !== t
                            ? t
                            : []
                          ).map(function (e) {
                            var t;
                            return {
                              fieldName: e.fieldKey,
                              direction:
                                null === (t = e.direction) || void 0 === t
                                  ? void 0
                                  : t.toLowerCase(),
                            };
                          }),
                        };
                      }
                    ),
                  }
                );
              },
              toV2: function (e) {
                return {
                  cmsOptions: $f($f({}, e), {
                    siteSort: Gf(e.siteSort, function (e) {
                      return {
                        sort: e.sort.map(function (e) {
                          var t;
                          return {
                            fieldKey: e.fieldName,
                            direction:
                              null === (t = e.direction) || void 0 === t
                                ? void 0
                                : t.toUpperCase(),
                          };
                        }),
                      };
                    }),
                  }),
                };
              },
            },
          ];
        var Yf = [
          {
            v1Type: Uf.CMS_FIELD_PLUGIN_ID,
            v2Type: Sf.CMS,
            toV1: function (e) {
              var t, r;
              return {
                internal:
                  null !==
                    (r =
                      null === (t = e.cmsOptions) || void 0 === t
                        ? void 0
                        : t.internal) &&
                  void 0 !== r &&
                  r,
              };
            },
            toV2: function (e) {
              return { cmsOptions: { internal: e.internal } };
            },
          },
        ];
        function Kf(e) {
          for (
            var t = {},
              r = function (e) {
                var r = Yf.find(function (t) {
                  return t.v2Type === e.type;
                });
                void 0 !== r ? (t[r.v1Type] = r.toV1(e)) : (t[e.type] = e);
              },
              n = 0,
              o = e;
            n < o.length;
            n++
          ) {
            r(o[n]);
          }
          return t;
        }
        function Jf(e) {
          for (
            var t = [],
              r = function (e, r) {
                var n = Yf.find(function (t) {
                  return t.v1Type === e;
                });
                void 0 !== n
                  ? t.push($f({ type: n.v2Type }, n.toV2(r)))
                  : t.push(r);
              },
              n = 0,
              o = Object.entries(e);
            n < o.length;
            n++
          ) {
            var a = o[n];
            r(a[0], a[1]);
          }
          return t;
        }
        function Qf(e) {
          var t;
          return kf({
            id: e.id,
            displayName: e.displayName,
            displayField: e.displayField,
            fields: rh(e),
            permissions: th(e),
            revision:
              null === (t = e.version) || void 0 === t ? void 0 : t.toString(),
            plugins: ah(e),
          });
        }
        var Xf,
          Zf,
          eh = {
            displayName: "displayName",
            namespace: null,
            displayNamespace: "displayNamespace",
            isDeleted: null,
            id: null,
            ownerAppId: "ownerAppId",
            allowedOperations: "capabilities",
            collectionOperations: "capabilities",
            permissions: "permissions",
            dataPermissions: "dataPermissions",
            allowedPermissions: "allowedDataPermissions",
            defaultSort: "defaultDisplayOrder",
            displayField: "displayField",
            fields: "fields",
            maxPageSize: "maxPageSize",
            storage: "collectionType",
            plugins: "plugins",
            version: "revision",
            ttl: null,
            pagingMode: "pagingModes",
            capabilities: "capabilities",
          };
        function th(e) {
          if (e.permissions)
            return {
              insert: qf[e.permissions.insert],
              update: qf[e.permissions.update],
              remove: qf[e.permissions.remove],
              read: qf[e.permissions.read],
            };
        }
        function rh(e) {
          return Object.entries(e.fields || {})
            .filter(function (e) {
              e[0];
              return !e[1].isDeleted;
            })
            .sort(function (e, t) {
              var r,
                n,
                o = null !== (r = e[1].index) && void 0 !== r ? r : 0,
                a = null !== (n = t[1].index) && void 0 !== n ? n : 0;
              return o > a
                ? 1
                : o < a || (null != o && null == a)
                ? -1
                : null == o && null != a
                ? 1
                : 0;
            })
            .map(function (e) {
              return nh(e[0], e[1]);
            });
        }
        function nh(e, t) {
          function r(e) {
            return Object.values(e).some(function (e) {
              return void 0 !== e;
            })
              ? e
              : void 0;
          }
          return kf({
            key: e,
            displayName: t.displayName,
            type: Wf[t.type],
            typeMetadata: oh(t),
            encrypted: t.pii,
            description: t.description,
            plugin: t.plugin,
            stringLengthRange: r({
              minLength: t.minStrLength,
              maxLength: t.maxStrLength,
            }),
            arraySizeRange: r({
              minSize: t.minArraySize,
              maxSize: t.maxArraySize,
            }),
            readOnly: t.readOnly,
            numberRange: r({ min: t.minValue, max: t.maxValue }),
            immutable: t.immutable,
            required: t.required,
            plugins: Gf(t.plugins, Jf),
          });
        }
        function oh(e) {
          switch (e.type) {
            case "pagelink":
              return (function (e) {
                return null == e.calculator || null == e.calculator.config
                  ? void 0
                  : {
                      pageLink: {
                        linkedRouterPage: e.linkedRouterPage,
                        calculator: kf({
                          fieldsPattern: kf({
                            pattern: e.calculator.config.pattern,
                            lowercase: e.calculator.config.lowercase,
                          }),
                          urlizedOnlyPattern: kf({
                            pattern: e.calculator.config.pattern,
                          }),
                        }),
                        pageLinkType: e.pageLinkType,
                      },
                    };
              })(e);
            case "reference":
              return (function (e) {
                return {
                  reference: { referencedCollectionId: e.referencedCollection },
                };
              })(e);
            case "multi-reference":
              return (function (e) {
                return {
                  multiReference: {
                    referencedCollectionId: e.referencedCollection,
                    referencingFieldKey: e.referencingFieldKey,
                    referencingDisplayName: e.referencingDisplayName,
                  },
                };
              })(e);
            case "object":
              return (function (e) {
                return null == e.fields
                  ? void 0
                  : {
                      object: {
                        fields: Object.entries(e.fields).map(function (e) {
                          return (function (e, t) {
                            return kf({
                              key: e,
                              displayName: t.displayName,
                              type: Wf[t.type],
                              typeMetadata: oh(t),
                            });
                          })(e[0], e[1]);
                        }),
                      },
                    };
              })(e);
            case "array":
              return (function (e) {
                return null == e.elementType
                  ? void 0
                  : {
                      array: kf({
                        elementType: Wf[e.elementType.type],
                        typeMetadata: oh(e.elementType),
                      }),
                    };
              })(e);
            case "slug":
              return (function (e) {
                return { slug: { pattern: e.pattern } };
              })(e);
          }
        }
        function ah(e) {
          var t;
          return (function (e) {
            for (
              var t = [],
                r = function (e, r) {
                  var n = Hf.find(function (t) {
                    return t.v1Type === e;
                  });
                  void 0 !== n
                    ? t.push($f({ type: n.v2Type }, n.toV2(r)))
                    : t.push(r);
                },
                n = 0,
                o = Object.entries(e);
              n < o.length;
              n++
            ) {
              var a = o[n];
              r(a[0], a[1]);
            }
            return t;
          })(null !== (t = e.plugins) && void 0 !== t ? t : {});
        }
        var ih =
            (((Xf = {})[Of.OFFSET] = Uf.PagingMode.Offset),
            (Xf[Of.CURSOR] = Uf.PagingMode.Cursor),
            Xf),
          sh =
            (((Zf = {})[gf.NATIVE] = Uf.Storage.docstore),
            (Zf[gf.WIX_APP] = Uf.Storage.driver),
            (Zf[gf.BLOCKS_APP] = Uf.Storage.staticAppSchema),
            (Zf[gf.EXTERNAL] = Uf.Storage.external),
            Zf),
          lh = {
            IS_REFERENCED: Uf.DataOperation.isReferenced,
            INSERT: Uf.DataOperation.insert,
            SAVE: Uf.DataOperation.save,
            BULK_INSERT: Uf.DataOperation.bulkInsert,
            BULK_UPDATE: Uf.DataOperation.bulkUpdate,
            UPDATE: Uf.DataOperation.update,
            TRUNCATE: Uf.DataOperation.truncate,
            REMOVE: Uf.DataOperation.remove,
            REMOVE_REFERENCE: Uf.DataOperation.removeReference,
            COUNT: Uf.DataOperation.count,
            FIND: Uf.DataOperation.find,
            REPLACE_REFERENCES: Uf.DataOperation.replaceReferences,
            BULK_REMOVE: Uf.DataOperation.bulkRemove,
            INSERT_REFERENCE: Uf.DataOperation.insertReference,
            GET: Uf.DataOperation.get,
            BULK_SAVE: Uf.DataOperation.bulkSave,
            QUERY_REFERENCED: Uf.DataOperation.queryReferenced,
            DISTINCT: Uf.DataOperation.distinct,
            AGGREGATE: Uf.DataOperation.aggregate,
            PATCH: Uf.DataOperation.patch,
            BULK_PATCH: Uf.DataOperation.bulkPatch,
          },
          ch = {
            UPDATE: Uf.CollectionOperation.UPDATE,
            REMOVE: Uf.CollectionOperation.REMOVE,
          },
          dh = {
            EQ: Uf.AllowedFilterOperator.eq,
            LT: Uf.AllowedFilterOperator.lt,
            GT: Uf.AllowedFilterOperator.gt,
            NE: Uf.AllowedFilterOperator.ne,
            LTE: Uf.AllowedFilterOperator.lte,
            GTE: Uf.AllowedFilterOperator.gte,
            STARTS_WITH: Uf.AllowedFilterOperator.startsWith,
            ENDS_WITH: Uf.AllowedFilterOperator.endsWith,
            CONTAINS: Uf.AllowedFilterOperator.contains,
            HAS_SOME: Uf.AllowedFilterOperator.hasSome,
            HAS_ALL: Uf.AllowedFilterOperator.hasAll,
            EXISTS: Uf.AllowedFilterOperator.exists,
            URLIZED: Uf.AllowedFilterOperator.urlized,
          },
          uh = {
            UNKNOWN_PAGE_LINK_TYPE: void 0,
            COLLECTION_DEFINED: Uf.PageLinkType.COLLECTION_DEFINED,
            ROUTER_DEFINED: Uf.PageLinkType.ROUTER_DEFINED,
          };
        function ph(e) {
          var t,
            r,
            n,
            o = e;
          return kf({
            id: o.id,
            isDeleted: !1,
            namespace: Ch(o.id),
            storage: sh[o.collectionType],
            ownerAppId: o.ownerAppId || null,
            displayNamespace: o.displayNamespace || null,
            displayField: o.displayField,
            allowedOperations: yh(o),
            collectionOperations: vh(o),
            fields: Ih(o),
            displayName:
              null !== (t = o.displayName) && void 0 !== t ? t : o.id,
            permissions: hh(o),
            dataPermissions: mh(o),
            allowedPermissions: gh(o),
            maxPageSize:
              null !== (r = o.maxPageSize) && void 0 !== r ? r : void 0,
            defaultSort: _h(o.defaultDisplayOrder),
            version: fh(o.revision),
            plugins: Eh(o.plugins),
            pagingMode:
              null === (n = o.pagingModes) || void 0 === n
                ? void 0
                : n.map(function (e) {
                    return ih[e];
                  }),
            translatable: !1,
            ttl: null,
            capabilities: bh(o),
          });
        }
        function fh(e) {
          var t = parseInt(null != e ? e : "0", 10);
          return isNaN(t) ? 0 : t;
        }
        function hh(e) {
          if (e.permissions) {
            var t = e.permissions;
            return {
              read: jf[t.read],
              insert: jf[t.insert],
              remove: jf[t.remove],
              update: jf[t.update],
            };
          }
        }
        function mh(e) {
          if (e.dataPermissions) {
            var t = function (e) {
                switch (e) {
                  case bf.ANYONE:
                    return Uf.AccessLevel.ANYONE;
                  case bf.SITE_MEMBER:
                    return Uf.AccessLevel.SITE_MEMBER;
                  case bf.SITE_MEMBER_AUTHOR:
                    return Uf.AccessLevel.SITE_MEMBER_AUTHOR;
                  case bf.CMS_EDITOR:
                    return Uf.AccessLevel.CMS_EDITOR;
                  default:
                    return Uf.AccessLevel.PRIVILEGED;
                }
              },
              r = e.dataPermissions;
            return {
              itemRead: t(r.itemRead),
              itemInsert: t(r.itemInsert),
              itemUpdate: t(r.itemUpdate),
              itemRemove: t(r.itemRemove),
            };
          }
        }
        function gh(e) {
          var t, r, n, o;
          if (e.allowedDataPermissions) {
            var a = e.allowedDataPermissions;
            return {
              itemInsert: null !== (t = a.itemInsert) && void 0 !== t && t,
              itemRead: null !== (r = a.itemRead) && void 0 !== r && r,
              itemUpdate: null !== (n = a.itemUpdate) && void 0 !== n && n,
              itemRemove: null !== (o = a.itemRemove) && void 0 !== o && o,
            };
          }
        }
        function yh(e) {
          var t,
            r =
              null === (t = null == e ? void 0 : e.capabilities) || void 0 === t
                ? void 0
                : t.dataOperations;
          return null == r
            ? void 0
            : r.map(function (e) {
                return lh[e];
              });
        }
        function vh(e) {
          var t,
            r =
              null === (t = null == e ? void 0 : e.capabilities) || void 0 === t
                ? void 0
                : t.collectionOperations;
          return null == r
            ? void 0
            : r.map(function (e) {
                return ch[e];
              });
        }
        function _h(e) {
          return e
            ? {
                direction:
                  e.direction === yf.DESC
                    ? Uf.Direction.desc
                    : Uf.Direction.asc,
                fieldName: e.fieldKey,
              }
            : null;
        }
        function Eh(e) {
          if (e)
            return (function (e) {
              for (
                var t = {},
                  r = function (e) {
                    var r = Hf.find(function (t) {
                      return t.v2Type === e.type;
                    });
                    void 0 !== r ? (t[r.v1Type] = r.toV1(e)) : (t[e.type] = e);
                  },
                  n = 0,
                  o = e;
                n < o.length;
                n++
              )
                r(o[n]);
              return t;
            })(e);
        }
        function Ih(e) {
          return e.fields
            ? e.fields.reduce(function (e, t, r) {
                var n;
                return Object.assign(
                  {},
                  e,
                  (((n = {})[t.key] = (function (e, t) {
                    var r,
                      n,
                      o,
                      a,
                      i,
                      s,
                      l,
                      c,
                      d,
                      u,
                      p,
                      f,
                      h,
                      m,
                      g,
                      y,
                      v,
                      _,
                      E,
                      I,
                      T,
                      S,
                      R,
                      w,
                      P,
                      C,
                      O,
                      b,
                      N,
                      D,
                      A,
                      F,
                      x = e;
                    return kf({
                      displayName:
                        null !== (r = x.displayName) && void 0 !== r
                          ? r
                          : x.key,
                      systemField:
                        null !== (n = x.systemField) && void 0 !== n && n,
                      sortable:
                        null === (o = null == x ? void 0 : x.capabilities) ||
                        void 0 === o
                          ? void 0
                          : o.sortable,
                      isDeleted: !1,
                      index: t,
                      queryOperators: wh(x),
                      plugin:
                        null !== (a = null == x ? void 0 : x.plugin) &&
                        void 0 !== a
                          ? a
                          : void 0,
                      calculator: Ph(x),
                      pii: !!x.encrypted || void 0,
                      linkedRouterPage:
                        null !==
                          (l =
                            null ===
                              (s =
                                null ===
                                  (i = null == x ? void 0 : x.typeMetadata) ||
                                void 0 === i
                                  ? void 0
                                  : i.pageLink) || void 0 === s
                              ? void 0
                              : s.linkedRouterPage) && void 0 !== l
                          ? l
                          : void 0,
                      description:
                        null !== (c = x.description) && void 0 !== c
                          ? c
                          : void 0,
                      readOnly:
                        null !== (d = x.readOnly) && void 0 !== d ? d : void 0,
                      immutable:
                        null !== (u = x.immutable) && void 0 !== u ? u : void 0,
                      required:
                        null !== (p = x.required) && void 0 !== p ? p : void 0,
                      minValue:
                        null !==
                          (h =
                            null === (f = null == x ? void 0 : x.numberRange) ||
                            void 0 === f
                              ? void 0
                              : f.min) && void 0 !== h
                          ? h
                          : void 0,
                      maxValue:
                        null !==
                          (g =
                            null === (m = null == x ? void 0 : x.numberRange) ||
                            void 0 === m
                              ? void 0
                              : m.max) && void 0 !== g
                          ? g
                          : void 0,
                      minStrLength:
                        null !==
                          (v =
                            null ===
                              (y = null == x ? void 0 : x.stringLengthRange) ||
                            void 0 === y
                              ? void 0
                              : y.minLength) && void 0 !== v
                          ? v
                          : void 0,
                      maxStrLength:
                        null !==
                          (E =
                            null ===
                              (_ = null == x ? void 0 : x.stringLengthRange) ||
                            void 0 === _
                              ? void 0
                              : _.maxLength) && void 0 !== E
                          ? E
                          : void 0,
                      minArraySize:
                        null !==
                          (T =
                            null ===
                              (I = null == x ? void 0 : x.arraySizeRange) ||
                            void 0 === I
                              ? void 0
                              : I.minSize) && void 0 !== T
                          ? T
                          : void 0,
                      maxArraySize:
                        null !==
                          (R =
                            null ===
                              (S = null == x ? void 0 : x.arraySizeRange) ||
                            void 0 === S
                              ? void 0
                              : S.maxSize) && void 0 !== R
                          ? R
                          : void 0,
                      type: zf[x.type],
                      referencedCollection: Oh(x.typeMetadata),
                      referencingFieldKey:
                        null ===
                          (P =
                            null === (w = x.typeMetadata) || void 0 === w
                              ? void 0
                              : w.multiReference) || void 0 === P
                          ? void 0
                          : P.referencingFieldKey,
                      referencingDisplayName:
                        null ===
                          (O =
                            null === (C = x.typeMetadata) || void 0 === C
                              ? void 0
                              : C.multiReference) || void 0 === O
                          ? void 0
                          : O.referencingDisplayName,
                      fields: Sh(x.typeMetadata),
                      elementType: Rh(x.typeMetadata),
                      pattern:
                        null ===
                          (N =
                            null === (b = x.typeMetadata) || void 0 === b
                              ? void 0
                              : b.slug) || void 0 === N
                          ? void 0
                          : N.pattern,
                      plugins: Gf(x.plugins, Kf),
                      pageLinkType:
                        null !==
                          (F = Nh(
                            null ===
                              (A =
                                null ===
                                  (D = null == x ? void 0 : x.typeMetadata) ||
                                void 0 === D
                                  ? void 0
                                  : D.pageLink) || void 0 === A
                              ? void 0
                              : A.pageLinkType
                          )) && void 0 !== F
                          ? F
                          : void 0,
                    });
                  })(t, r)),
                  n)
                );
              }, {})
            : {};
        }
        function Th(e, t) {
          return { type: zf[e], fields: Sh(t), elementType: Rh(t) };
        }
        function Sh(e) {
          var t,
            r = null == e ? void 0 : e.object;
          if (r)
            return null === (t = r.fields) || void 0 === t
              ? void 0
              : t.reduce(function (e, t) {
                  var r;
                  return Object.assign(
                    e,
                    (((r = {})[t.key] = (function (e) {
                      var t;
                      return kf(
                        Object.assign(
                          {
                            displayName: e.displayName,
                            sortable:
                              null ===
                                (t = null == e ? void 0 : e.capabilities) ||
                              void 0 === t
                                ? void 0
                                : t.sortable,
                            queryOperators: wh(e),
                          },
                          Th(e.type, e.typeMetadata)
                        )
                      );
                    })(t)),
                    r)
                  );
                }, {});
        }
        function Rh(e) {
          var t = null == e ? void 0 : e.array;
          if (t) return kf(Th(t.elementType, t.typeMetadata));
        }
        function wh(e) {
          var t,
            r =
              null === (t = null == e ? void 0 : e.capabilities) || void 0 === t
                ? void 0
                : t.queryOperators;
          return r
            ? r.length >= Object.keys(dh).length
              ? void 0
              : r.map(function (e) {
                  return dh[e];
                })
            : [];
        }
        function Ph(e) {
          var t,
            r,
            n,
            o,
            a,
            i,
            s,
            l,
            c,
            d,
            u =
              null === (t = e.typeMetadata) || void 0 === t
                ? void 0
                : t.pageLink;
          return u
            ? {
                config: {
                  lowercase:
                    null !==
                      (o =
                        null ===
                          (n =
                            null === (r = u.calculator) || void 0 === r
                              ? void 0
                              : r.fieldsPattern) || void 0 === n
                          ? void 0
                          : n.lowercase) &&
                    void 0 !== o &&
                    o,
                  pattern:
                    null !==
                      (d =
                        null !==
                          (s =
                            null ===
                              (i =
                                null === (a = u.calculator) || void 0 === a
                                  ? void 0
                                  : a.fieldsPattern) || void 0 === i
                              ? void 0
                              : i.pattern) && void 0 !== s
                          ? s
                          : null ===
                              (c =
                                null === (l = u.calculator) || void 0 === l
                                  ? void 0
                                  : l.urlizedOnlyPattern) || void 0 === c
                          ? void 0
                          : c.pattern) && void 0 !== d
                      ? d
                      : "unknown",
                },
              }
            : void 0;
        }
        function Ch(e) {
          if (!e) return null;
          var t = e.lastIndexOf("/");
          return -1 === t ? null : e.substring(0, t);
        }
        function Oh(e) {
          var t, r, n;
          return null !==
            (r =
              null === (t = null == e ? void 0 : e.multiReference) ||
              void 0 === t
                ? void 0
                : t.referencedCollectionId) && void 0 !== r
            ? r
            : null === (n = null == e ? void 0 : e.reference) || void 0 === n
            ? void 0
            : n.referencedCollectionId;
        }
        function bh(e) {
          var t,
            r,
            n =
              null === (t = null == e ? void 0 : e.capabilities) || void 0 === t
                ? void 0
                : t.indexQuotaLimits;
          if (n)
            return {
              indexing: {
                regular: n.regular1Field + n.regular3Field,
                regular1Field: n.regular1Field,
                compound: n.regular3Field,
                unique: n.unique1Field,
                total: n.total,
              },
            };
          var o =
            null === (r = null == e ? void 0 : e.capabilities) || void 0 === r
              ? void 0
              : r.indexLimits;
          return o
            ? {
                indexing: {
                  regular: o.regular,
                  unique: o.unique,
                  total: o.total,
                },
              }
            : void 0;
        }
        function Nh(e) {
          return e ? uh[e] : void 0;
        }
        var Dh = function () {
            return (
              (Dh =
                Object.assign ||
                function (e) {
                  for (var t, r = 1, n = arguments.length; r < n; r++)
                    for (var o in (t = arguments[r]))
                      Object.prototype.hasOwnProperty.call(t, o) &&
                        (e[o] = t[o]);
                  return e;
                }),
              Dh.apply(this, arguments)
            );
          },
          Ah = function (e, t, r, n) {
            return new (r || (r = Promise))(function (o, a) {
              function i(e) {
                try {
                  l(n.next(e));
                } catch (e) {
                  a(e);
                }
              }
              function s(e) {
                try {
                  l(n.throw(e));
                } catch (e) {
                  a(e);
                }
              }
              function l(e) {
                var t;
                e.done
                  ? o(e.value)
                  : ((t = e.value),
                    t instanceof r
                      ? t
                      : new r(function (e) {
                          e(t);
                        })).then(i, s);
              }
              l((n = n.apply(e, t || [])).next());
            });
          },
          Fh = function (e, t) {
            var r,
              n,
              o,
              a,
              i = {
                label: 0,
                sent: function () {
                  if (1 & o[0]) throw o[1];
                  return o[1];
                },
                trys: [],
                ops: [],
              };
            return (
              (a = { next: s(0), throw: s(1), return: s(2) }),
              "function" == typeof Symbol &&
                (a[Symbol.iterator] = function () {
                  return this;
                }),
              a
            );
            function s(s) {
              return function (l) {
                return (function (s) {
                  if (r) throw new TypeError("Generator is already executing.");
                  for (; a && ((a = 0), s[0] && (i = 0)), i; )
                    try {
                      if (
                        ((r = 1),
                        n &&
                          (o =
                            2 & s[0]
                              ? n.return
                              : s[0]
                              ? n.throw || ((o = n.return) && o.call(n), 0)
                              : n.next) &&
                          !(o = o.call(n, s[1])).done)
                      )
                        return o;
                      switch (((n = 0), o && (s = [2 & s[0], o.value]), s[0])) {
                        case 0:
                        case 1:
                          o = s;
                          break;
                        case 4:
                          return i.label++, { value: s[1], done: !1 };
                        case 5:
                          i.label++, (n = s[1]), (s = [0]);
                          continue;
                        case 7:
                          (s = i.ops.pop()), i.trys.pop();
                          continue;
                        default:
                          if (
                            !((o = i.trys),
                            (o = o.length > 0 && o[o.length - 1]) ||
                              (6 !== s[0] && 2 !== s[0]))
                          ) {
                            i = 0;
                            continue;
                          }
                          if (
                            3 === s[0] &&
                            (!o || (s[1] > o[0] && s[1] < o[3]))
                          ) {
                            i.label = s[1];
                            break;
                          }
                          if (6 === s[0] && i.label < o[1]) {
                            (i.label = o[1]), (o = s);
                            break;
                          }
                          if (o && i.label < o[2]) {
                            (i.label = o[2]), i.ops.push(s);
                            break;
                          }
                          o[2] && i.ops.pop(), i.trys.pop();
                          continue;
                      }
                      s = t.call(e, i);
                    } catch (e) {
                      (s = [6, e]), (n = 0);
                    } finally {
                      r = o = 0;
                    }
                  if (5 & s[0]) throw s[1];
                  return { value: s[0] ? s[1] : void 0, done: !0 };
                })([s, l]);
              };
            }
          },
          xh = (function () {
            function e(e) {
              this.transport = e;
            }
            return (
              (e.prototype.get = function (e, t) {
                var r, n, o;
                return Ah(this, void 0, void 0, function () {
                  var a;
                  return Fh(this, function (i) {
                    switch (i.label) {
                      case 0:
                        return (
                          i.trys.push([0, 2, , 3]),
                          [
                            4,
                            Mh(
                              "get method failure",
                              this.transport.get({
                                dataCollectionId: e,
                                consistentRead:
                                  null == t ? void 0 : t.consistentRead,
                                includeAllowedDataPermissions:
                                  null == t
                                    ? void 0
                                    : t.includeAllowedPermissions,
                                fields: Bh(null == t ? void 0 : t.fields),
                              })
                            ),
                          ]
                        );
                      case 1:
                        return [2, ph(i.sent().collection)];
                      case 2:
                        if (
                          ((a = i.sent()),
                          "WDE0025" ===
                            (null ===
                              (o =
                                null ===
                                  (n =
                                    null ===
                                      (r =
                                        null == a ? void 0 : a.responseText) ||
                                    void 0 === r
                                      ? void 0
                                      : r.details) || void 0 === n
                                  ? void 0
                                  : n.applicationError) || void 0 === o
                              ? void 0
                              : o.code))
                        )
                          throw mf(e);
                        throw a;
                      case 3:
                        return [2];
                    }
                  });
                });
              }),
              (e.prototype.bulkGet = function (e, t) {
                return (
                  void 0 === t && (t = { referencedCollectionsDepth: 0 }),
                  Ah(this, void 0, void 0, function () {
                    var r = this;
                    return Fh(this, function (n) {
                      switch (n.label) {
                        case 0:
                          return [
                            4,
                            kh(e, 100, function (e) {
                              return Ah(r, void 0, void 0, function () {
                                var r, n, o, a, i;
                                return Fh(this, function (s) {
                                  switch (s.label) {
                                    case 0:
                                      return (
                                        (r = {
                                          dataCollectionIds: e,
                                          includeReferencedCollections:
                                            (null !==
                                              (i =
                                                t.referencedCollectionsDepth) &&
                                            void 0 !== i
                                              ? i
                                              : 0) > 0,
                                          showDeletedCollections:
                                            t.includeDeletedCollections,
                                          consistentRead:
                                            null == t
                                              ? void 0
                                              : t.consistentRead,
                                          includeAllowedDataPermissions:
                                            null == t
                                              ? void 0
                                              : t.includeAllowedPermissions,
                                          fields: Bh(
                                            null == t ? void 0 : t.fields
                                          ),
                                        }),
                                        [
                                          4,
                                          Mh(
                                            "bulkGet method failure",
                                            this.transport.getBulk(r)
                                          ),
                                        ]
                                      );
                                    case 1:
                                      return (
                                        (n = s.sent()),
                                        (o = (n.activeCollections || []).map(
                                          ph
                                        )),
                                        (a = (n.deletedCollections || []).map(
                                          ph
                                        )).forEach(function (e) {
                                          return (e.isDeleted = !0);
                                        }),
                                        [2, o.concat(a)]
                                      );
                                  }
                                });
                              });
                            }),
                          ];
                        case 1:
                          return [2, Uh(n.sent())];
                      }
                    });
                  })
                );
              }),
              (e.prototype.listCollections = function (e) {
                var t, r, n, o;
                return Ah(this, void 0, void 0, function () {
                  var a, i, s, l, c, d;
                  return Fh(this, function (u) {
                    switch (u.label) {
                      case 0:
                        (a = []), (i = { offset: 0 }), (u.label = 1);
                      case 1:
                        return [
                          4,
                          Mh(
                            "listCollections method failure",
                            this.transport.list({
                              paging: i,
                              consistentRead:
                                null == e ? void 0 : e.consistentRead,
                              includeAllowedDataPermissions:
                                null == e
                                  ? void 0
                                  : e.includeAllowedPermissions,
                              fields: Bh(null == e ? void 0 : e.fields),
                            })
                          ),
                        ];
                      case 2:
                        return (
                          (s = u.sent()),
                          (a = a.concat(
                            null !== (t = s.collections) && void 0 !== t
                              ? t
                              : []
                          )),
                          (l = s.pagingMetadata),
                          (c =
                            (null !== (r = null == l ? void 0 : l.offset) &&
                            void 0 !== r
                              ? r
                              : 0) +
                            (null !== (n = null == l ? void 0 : l.count) &&
                            void 0 !== n
                              ? n
                              : 0)),
                          (d =
                            null !== (o = null == l ? void 0 : l.total) &&
                            void 0 !== o
                              ? o
                              : 0),
                          c < d ? ((i.offset = c), [3, 1]) : [2, a]
                        );
                      case 3:
                        return [2];
                    }
                  });
                });
              }),
              (e.prototype.list = function (e) {
                return Ah(this, void 0, void 0, function () {
                  return Fh(this, function (t) {
                    switch (t.label) {
                      case 0:
                        return [4, this.listCollections(e)];
                      case 1:
                        return [2, Uh(t.sent().map(ph))];
                    }
                  });
                });
              }),
              (e.prototype.save = function (e, t) {
                var r;
                return Ah(this, void 0, void 0, function () {
                  var n, o, a;
                  return Fh(this, function (i) {
                    switch (i.label) {
                      case 0:
                        return (
                          ((n = Qf(t)).id = e || n.id),
                          (o =
                            null === (r = n.id) || void 0 === r
                              ? void 0
                              : r.startsWith("Forms/")),
                          (a = void 0 !== t.version && t.version > 0),
                          [
                            4,
                            Mh(
                              "save method failure",
                              o || a
                                ? this.transport.update({ collection: n })
                                : this.transport.create({ collection: n })
                            ),
                          ]
                        );
                      case 1:
                        return [2, [ph(i.sent().collection)]];
                    }
                  });
                });
              }),
              (e.prototype.create = function (e, t) {
                return Ah(this, void 0, void 0, function () {
                  var r;
                  return Fh(this, function (n) {
                    switch (n.label) {
                      case 0:
                        return (
                          ((r = Qf(t)).id = e || r.id),
                          [
                            4,
                            Mh(
                              "create method failure",
                              this.transport.create({ collection: r })
                            ),
                          ]
                        );
                      case 1:
                        return [2, [ph(n.sent().collection)]];
                    }
                  });
                });
              }),
              (e.prototype.update = function (e, t) {
                return Ah(this, void 0, void 0, function () {
                  var r;
                  return Fh(this, function (n) {
                    switch (n.label) {
                      case 0:
                        return (
                          ((r = Qf(t)).id = e || r.id),
                          [
                            4,
                            Mh(
                              "update method failure",
                              this.transport.update({ collection: r })
                            ),
                          ]
                        );
                      case 1:
                        return [2, [ph(n.sent().collection)]];
                    }
                  });
                });
              }),
              (e.prototype.remove = function (e) {
                return Ah(this, void 0, void 0, function () {
                  return Fh(this, function (t) {
                    switch (t.label) {
                      case 0:
                        return [
                          4,
                          Mh(
                            "remove method failure",
                            this.transport.delete({ dataCollectionId: e })
                          ),
                        ];
                      case 1:
                        return t.sent(), [2, [{ id: e, isDeleted: !0 }]];
                    }
                  });
                });
              }),
              (e.prototype.restore = function (e) {
                return Ah(this, void 0, void 0, function () {
                  return Fh(this, function (t) {
                    switch (t.label) {
                      case 0:
                        return [
                          4,
                          Mh(
                            "restore method failure",
                            this.transport.restore({ dataCollectionId: e })
                          ),
                        ];
                      case 1:
                        return [2, ph(t.sent().dataCollection)];
                    }
                  });
                });
              }),
              (e.prototype.createField = function (e, t, r) {
                return Ah(this, void 0, void 0, function () {
                  return Fh(this, function (n) {
                    switch (n.label) {
                      case 0:
                        return [
                          4,
                          Mh(
                            "createField method failure",
                            this.transport.createField({
                              dataCollectionId: e,
                              field: nh(t, r),
                            })
                          ),
                        ];
                      case 1:
                        return [2, ph(n.sent().dataCollection)];
                    }
                  });
                });
              }),
              (e.prototype.updateField = function (e, t, r) {
                return Ah(this, void 0, void 0, function () {
                  return Fh(this, function (n) {
                    switch (n.label) {
                      case 0:
                        return [
                          4,
                          Mh(
                            "updateField method failure",
                            this.transport.updateField({
                              dataCollectionId: e,
                              field: nh(t, r),
                            })
                          ),
                        ];
                      case 1:
                        return [2, ph(n.sent().dataCollection)];
                    }
                  });
                });
              }),
              (e.prototype.deleteField = function (e, t) {
                return Ah(this, void 0, void 0, function () {
                  return Fh(this, function (r) {
                    switch (r.label) {
                      case 0:
                        return [
                          4,
                          Mh(
                            "deleteField method failure",
                            this.transport.deleteField({
                              dataCollectionId: e,
                              fieldKey: t,
                            })
                          ),
                        ];
                      case 1:
                        return [2, ph(r.sent().dataCollection)];
                    }
                  });
                });
              }),
              e
            );
          })();
        const Lh = xh;
        function Mh(e, t) {
          return t.catch(function (t) {
            if (!t.response)
              return Promise.reject(
                new Error(e + ": request failed: " + t.message, { cause: t })
              );
            var r = t.response,
              n = r.headers && r.headers["x-wix-request-id"],
              o = new Error(
                e +
                  ": request (" +
                  n +
                  ") unsuccessful: " +
                  (function (e) {
                    if ("object" == typeof e && e.message) return e.message;
                    if ("string" == typeof e) return e;
                    return JSON.stringify(e);
                  })(r.data),
                { cause: t }
              );
            return Promise.reject(o);
          });
        }
        function Uh(e) {
          return e.reduce(function (e, t) {
            var r;
            return Dh(Dh({}, e), (((r = {})[t.id] = t), r));
          }, {});
        }
        function kh(e, t, r) {
          return Ah(this, void 0, void 0, function () {
            var n, o;
            return Fh(this, function (a) {
              switch (a.label) {
                case 0:
                  for (n = [], o = 0; o < e.length; o += t)
                    n.push(r(e.slice(o, o + t)));
                  return [4, Promise.all(n)];
                case 1:
                  return [
                    2,
                    a.sent().reduce(function (e, t) {
                      return e.concat(t);
                    }, []),
                  ];
              }
            });
          });
        }
        function Bh(e) {
          return null == e
            ? void 0
            : e
                .map(function (e) {
                  return eh[e];
                })
                .filter(function (e) {
                  return null !== e;
                });
        }
        const Gh = (e) => e.split("#");
        const Vh = /{(.*)}/,
          $h = new RegExp(`\\.(${["wix.com", "editorx.com"].join("|")})$`),
          jh = new RegExp(
            `\\.(${["42.wixprod.net", "uw2-edt-1.wixprod.net"].join("|")})$`
          ),
          qh = new RegExp(".*\\.dev.wix-code.com$");
        function zh(e) {
          const t = (function (e, t) {
            const r = t[e];
            if (r) return r;
            const n = (function (e, t) {
              return Object.entries(t).find(([t]) => {
                const [r, ...n] = e.split(".");
                return n.join(".") === t;
              })?.[1];
            })(e, t);
            if (!n) {
              const r = t._;
              if (r) return r;
              if (
                (function (e) {
                  return !!e.match(/\._base_domain_$/);
                })(e)
              )
                return t[Wh];
            }
            return n ?? [];
          })(
            (function (e) {
              return e.replace("create.editorx.com", "editor.editorx.com");
            })(e.host)
              .replace($h, "._base_domain_")
              .replace(jh, "._api_base_domain_")
              .replace(qh, "*.dev.wix-code.com"),
            e.domainToMappings
          );
          var r, n;
          return (function (e, t) {
            const r = t?.find((t) => e.startsWith(t.destPath));
            if (!r) return e;
            return r.srcPath + e.slice(r.destPath.length);
          })(
            ((r = e.protoPath),
            (n = e.data || {}),
            r
              .split("/")
              .map((e) =>
                (function (e, t) {
                  const r = e.match(Vh) || [],
                    n = r[1];
                  if (n) {
                    const o = e.replace(r[0], "");
                    return (function (e, t, r, n) {
                      let o = e;
                      for (const e of t.split(".")) {
                        if (!o) return r;
                        o = o[e];
                      }
                      return `${o}${n}`;
                    })(t, n, e, o);
                  }
                  return e;
                })(e, n)
              )
              .join("/")),
            t
          );
        }
        const Wh = "www._base_domain_",
          Hh = "function" == typeof Buffer,
          Yh =
            ("function" == typeof TextDecoder && new TextDecoder(),
            "function" == typeof TextEncoder ? new TextEncoder() : void 0),
          Kh = Array.prototype.slice.call(
            "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/="
          ),
          Jh = ((e) => {
            let t = {};
            return e.forEach((e, r) => (t[e] = r)), t;
          })(Kh),
          Qh =
            /^(?:[A-Za-z\d+\/]{4})*?(?:[A-Za-z\d+\/]{2}(?:==)?|[A-Za-z\d+\/]{3}=?)?$/,
          Xh = String.fromCharCode.bind(String),
          Zh =
            ("function" == typeof Uint8Array.from &&
              Uint8Array.from.bind(Uint8Array),
            (e) =>
              e
                .replace(/=/g, "")
                .replace(/[+\/]/g, (e) => ("+" == e ? "-" : "_"))),
          em = (e) => e.replace(/[^A-Za-z0-9\+\/]/g, ""),
          tm = (e) => {
            let t,
              r,
              n,
              o,
              a = "";
            const i = e.length % 3;
            for (let i = 0; i < e.length; ) {
              if (
                (r = e.charCodeAt(i++)) > 255 ||
                (n = e.charCodeAt(i++)) > 255 ||
                (o = e.charCodeAt(i++)) > 255
              )
                throw new TypeError("invalid character found");
              (t = (r << 16) | (n << 8) | o),
                (a +=
                  Kh[(t >> 18) & 63] +
                  Kh[(t >> 12) & 63] +
                  Kh[(t >> 6) & 63] +
                  Kh[63 & t]);
            }
            return i ? a.slice(0, i - 3) + "===".substring(i) : a;
          },
          rm =
            "function" == typeof btoa
              ? (e) => btoa(e)
              : Hh
              ? (e) => Buffer.from(e, "binary").toString("base64")
              : tm,
          nm = Hh
            ? (e) => Buffer.from(e).toString("base64")
            : (e) => {
                let t = [];
                for (let r = 0, n = e.length; r < n; r += 4096)
                  t.push(Xh.apply(null, e.subarray(r, r + 4096)));
                return rm(t.join(""));
              },
          om = (e) => {
            if (e.length < 2)
              return (t = e.charCodeAt(0)) < 128
                ? e
                : t < 2048
                ? Xh(192 | (t >>> 6)) + Xh(128 | (63 & t))
                : Xh(224 | ((t >>> 12) & 15)) +
                  Xh(128 | ((t >>> 6) & 63)) +
                  Xh(128 | (63 & t));
            var t =
              65536 +
              1024 * (e.charCodeAt(0) - 55296) +
              (e.charCodeAt(1) - 56320);
            return (
              Xh(240 | ((t >>> 18) & 7)) +
              Xh(128 | ((t >>> 12) & 63)) +
              Xh(128 | ((t >>> 6) & 63)) +
              Xh(128 | (63 & t))
            );
          },
          am = /[\uD800-\uDBFF][\uDC00-\uDFFFF]|[^\x00-\x7F]/g,
          im = (e) => e.replace(am, om),
          sm = Hh
            ? (e) => Buffer.from(e, "utf8").toString("base64")
            : Yh
            ? (e) => nm(Yh.encode(e))
            : (e) => rm(im(e)),
          lm = (e, t = !1) => (t ? Zh(sm(e)) : sm(e)),
          cm = (e) => {
            if (((e = e.replace(/\s+/g, "")), !Qh.test(e)))
              throw new TypeError("malformed base64.");
            let t, r, n;
            e += "==".slice(2 - (3 & e.length));
            let o = [];
            for (let a = 0; a < e.length; )
              (t =
                (Jh[e.charAt(a++)] << 18) |
                (Jh[e.charAt(a++)] << 12) |
                ((r = Jh[e.charAt(a++)]) << 6) |
                (n = Jh[e.charAt(a++)])),
                64 === r
                  ? o.push(Xh((t >> 16) & 255))
                  : 64 === n
                  ? o.push(Xh((t >> 16) & 255, (t >> 8) & 255))
                  : o.push(Xh((t >> 16) & 255, (t >> 8) & 255, 255 & t));
            return o.join("");
          };
        function dm(e, t = "") {
          const r = {};
          return (
            Object.entries(e).forEach(([e, n]) => {
              const o = null !== n && "object" == typeof n && !Array.isArray(n),
                a = (function (e, t) {
                  return `${e}${e ? "." : ""}${t}`;
                })(t, e);
              if (o) {
                const e = dm(n, a);
                Object.assign(r, e);
              } else r[a] = n;
            }),
            r
          );
        }
        function um(e, t) {
          const r = dm(e),
            n = Object.entries(r).some(
              ([e, t]) =>
                e.includes(".") ||
                (Array.isArray(t) && t.some((e) => "object" == typeof e))
            );
          return t && n
            ? new URLSearchParams({ ".r": lm(JSON.stringify(e), !0) })
            : Object.entries(r).reduce(
                (e, [t, r]) => (
                  (Array.isArray(r) ? r : [r]).forEach((n) => {
                    null == n ||
                      (Array.isArray(r) && "object" == typeof n) ||
                      e.append(t, n);
                  }),
                  e
                ),
                new URLSearchParams()
              );
        }
        var pm;
        function fm(e, t = {}, r) {
          return function (n = {}, o) {
            return "string" == typeof n ? n : a(e, n);
            function a(e, t) {
              const r = {};
              return [null, void 0].includes(t)
                ? t
                : (Object.entries(t).forEach(([t, n]) => {
                    const o = e[t],
                      { schemaName: a, schemaType: l } = (function (e = "") {
                        const [t, r] = Gh(e);
                        return r
                          ? { schemaName: r, schemaType: t }
                          : { schemaName: t };
                      })(o),
                      c = "Map" === l;
                    let d;
                    (d =
                      s(a)?.checkRepetable?.(n) ?? Array.isArray(n)
                        ? n.map((e) => i(e, a))
                        : c
                        ? (function (e, t) {
                            return Object.entries(e).reduce(
                              (e, [r, n]) => ((e[r] = i(n, t)), e),
                              {}
                            );
                          })(n, a)
                        : i(n, a)),
                      (r[t] = d);
                  }),
                  r);
            }
            function i(e, r) {
              if (!r) return e;
              const n = t[r];
              if (s(r)) return s(r).transform(e);
              if (n) return a(n, e);
              throw new Error(`${r} is neither schema nor serializable type`);
            }
            function s(e) {
              return r[e]?.[o];
            }
          };
        }
        !(function (e) {
          (e[(e.TO_JSON = 0)] = "TO_JSON"),
            (e[(e.FROM_JSON = 1)] = "FROM_JSON");
        })(pm || (pm = {}));
        const hm = {
            types: ["google.protobuf.Timestamp"],
            [pm.TO_JSON]: {
              transform: (e) =>
                "string" != typeof e && e ? e.toISOString() : e,
            },
            [pm.FROM_JSON]: { transform: (e) => (e ? new Date(e) : e) },
          },
          mm = {
            types: ["google.protobuf.FieldMask"],
            [pm.TO_JSON]: {
              transform: (e) => e.join(","),
              checkRepetable: (e) => e.some((e) => Array.isArray(e)),
            },
            [pm.FROM_JSON]: {
              transform: (e) => ("object" == typeof e ? e.paths : e.split(",")),
            },
          },
          gm = {
            types: ["google.protobuf.BytesValue", "BYTES"],
            [pm.TO_JSON]: {
              transform: (e) => {
                const t = e.reduce((e, t) => e + String.fromCharCode(t), "");
                return btoa(t);
              },
            },
            [pm.FROM_JSON]: {
              transform: (e) =>
                Uint8Array.from(atob(e), (e) => e.charCodeAt(0)),
            },
          },
          ym = {
            types: ["google.protobuf.Duration"],
            [pm.TO_JSON]: {
              transform: ({ seconds: e = "0", nanos: t = 0 }) => {
                let r = "";
                return (
                  0 !== t && (r = `.${t.toString().padStart(9, "0")}`),
                  `${e}${r}s`
                );
              },
            },
            [pm.FROM_JSON]: {
              transform: (e) => {
                const [t, r] = e.substring(0, e.length - 1).split(".");
                return { seconds: t, nanos: vm(r) };
              },
            },
          };
        function vm(e) {
          let t = 0;
          if (void 0 !== e) {
            const r = 3 - e.length / 3;
            t = parseInt(e, 10) * Math.pow(1e3, r);
          }
          return t;
        }
        const _m = {
          types: [
            "FLOAT",
            "DOUBLE",
            "google.protobuf.FloatValue",
            "google.protobuf.DoubleValue",
          ],
          [pm.TO_JSON]: { transform: (e) => (isFinite(e) ? e : e.toString()) },
          [pm.FROM_JSON]: {
            transform: (e) =>
              "NaN" === e
                ? NaN
                : "Infinity" === e
                ? 1 / 0
                : "-Infinity" === e
                ? -1 / 0
                : e,
          },
        };
        const Em = [...[hm, mm, gm, ym, _m]].reduce(
          (e, t) => ({
            ...e,
            ...t.types.reduce((e, r) => ({ ...e, [r]: t }), {}),
          }),
          {}
        );
        function Im(e, t = {}) {
          const r = fm(e, t, Em);
          return {
            fromJSON(e) {
              const t =
                (function (e) {
                  try {
                    return JSON.parse(e);
                  } catch (e) {}
                })(e) || e;
              return r(t, pm.FROM_JSON);
            },
            toJSON: (e) => r(e, pm.TO_JSON),
          };
        }
        var Tm = { typeMetadata: "_typeMetadata" },
          Sm = {},
          Rm = {
            activeCollections: "_dataCollection",
            deletedCollections: "_dataCollection",
          },
          wm = { field: "_field" },
          Pm = { dataCollection: "_dataCollection" },
          Cm = { collection: "_dataCollection" },
          Om = { collection: "_dataCollection" },
          bm = {
            createdDate: "google.protobuf.Timestamp",
            updatedDate: "google.protobuf.Timestamp",
            fields: "_field",
          },
          Nm = {},
          Dm = { dataCollection: "_dataCollection" },
          Am = {},
          Fm = {},
          xm = { numberRange: "_numberRange", typeMetadata: "_typeMetadata" },
          Lm = {},
          Mm = {
            collection: "_dataCollection",
            referencedCollections: "_dataCollection",
          },
          Um = {},
          km = { collections: "_dataCollection" },
          Bm = {
            min: "google.protobuf.DoubleValue",
            max: "google.protobuf.DoubleValue",
          },
          Gm = { fields: "_objectField" },
          Vm = { typeMetadata: "_typeMetadata" },
          $m = {},
          jm = { dataCollection: "_dataCollection" },
          qm = { object: "_object", array: "_array" },
          zm = { field: "_field" },
          Wm = { dataCollection: "_dataCollection" },
          Hm = { collection: "_dataCollection" },
          Ym = { collection: "_dataCollection" };
        function Km(e) {
          return zh(
            Object.assign(e, {
              domainToMappings: {
                "api._api_base_domain_": [
                  { srcPath: "/cloud-data", destPath: "" },
                ],
                "code._base_domain_": [
                  {
                    srcPath: "/_api/cloud-data/v1/data-settings",
                    destPath: "/v1/data-settings",
                  },
                  {
                    srcPath: "/_api/cloud-data/v1/schemas",
                    destPath: "/v1/schemas",
                  },
                  {
                    srcPath: "/_api/cloud-data/v1/connector",
                    destPath: "/v1/connector",
                  },
                  {
                    srcPath: "/_api/data/v1/data-settings",
                    destPath: "/v1/data-settings",
                  },
                  { srcPath: "/_api/data/v1/schemas", destPath: "/v1/schemas" },
                  {
                    srcPath: "/_api/data/v1/connector",
                    destPath: "/v1/connector",
                  },
                  {
                    srcPath: "/_api/cloud-data/v1/wix-data",
                    destPath: "/v1/wix-data",
                  },
                ],
                "cloud-data.wix-code.com": [{ srcPath: "", destPath: "" }],
                _: [{ srcPath: "/_api/cloud-data", destPath: "" }],
                "www._base_domain_": [
                  { srcPath: "/_api/cloud-data", destPath: "" },
                  { srcPath: "/_api/data", destPath: "" },
                  { srcPath: "/_api/cloud-data", destPath: "" },
                ],
                "dev._base_domain_": [
                  { srcPath: "/_api/cloud-data", destPath: "" },
                ],
                "bo._base_domain_": [
                  { srcPath: "/_api/cloud-data/v1", destPath: "/v1" },
                  { srcPath: "/_api/cloud-data/v2", destPath: "/v2" },
                ],
                "wixbo.ai": [
                  { srcPath: "/_api/cloud-data/v1", destPath: "/v1" },
                  { srcPath: "/_api/cloud-data/v2", destPath: "/v2" },
                ],
                "wix-bo.com": [
                  { srcPath: "/_api/cloud-data/v1", destPath: "/v1" },
                  { srcPath: "/_api/cloud-data/v2", destPath: "/v2" },
                ],
                "manage._base_domain_": [
                  { srcPath: "/_api/cloud-data", destPath: "" },
                  { srcPath: "/_api/data", destPath: "" },
                  { srcPath: "/_api/cloud-data", destPath: "" },
                ],
                "editor._base_domain_": [
                  {
                    srcPath: "/_api/cloud-data/v1/schemas",
                    destPath: "/v1/schemas",
                  },
                  {
                    srcPath: "/_api/cloud-data/dbs/tasks",
                    destPath: "/dbs/tasks",
                  },
                  { srcPath: "/_api/data/v1/schemas", destPath: "/v1/schemas" },
                  { srcPath: "/_api/data/dbs/tasks", destPath: "/dbs/tasks" },
                  {
                    srcPath: "/_api/cloud-data/v1/wix-data",
                    destPath: "/v1/wix-data",
                  },
                  {
                    srcPath: "/_api/cloud-data/v1/data-settings",
                    destPath: "/v1/data-settings",
                  },
                  { srcPath: "/_api/data/v2/indexes", destPath: "/v2/indexes" },
                  {
                    srcPath:
                      "/_api/cloud-data/v1/external-database-connections",
                    destPath: "/v1/external-database-connections",
                  },
                  {
                    srcPath: "/_api/data/v1/data-collection-sharing",
                    destPath: "/v1/data-collection-sharing",
                  },
                  {
                    srcPath: "/_api/cloud-data/v2/collections",
                    destPath: "/v2/collections",
                  },
                  { srcPath: "/_api/cloud-data/v2/bulk", destPath: "/v2/bulk" },
                  {
                    srcPath: "/_api/cloud-data/v2/items",
                    destPath: "/v2/items",
                  },
                  {
                    srcPath: "/_api/cloud-data/v2/dbs/tasks",
                    destPath: "/v2/dbs/tasks",
                  },
                ],
                "blocks._base_domain_": [
                  {
                    srcPath: "/_api/cloud-data/v1/schemas",
                    destPath: "/v1/schemas",
                  },
                  {
                    srcPath: "/_api/cloud-data/dbs/tasks",
                    destPath: "/dbs/tasks",
                  },
                  { srcPath: "/_api/data/v1/schemas", destPath: "/v1/schemas" },
                  { srcPath: "/_api/data/dbs/tasks", destPath: "/dbs/tasks" },
                  {
                    srcPath: "/_api/cloud-data/v1/wix-data",
                    destPath: "/v1/wix-data",
                  },
                  {
                    srcPath: "/_api/cloud-data/v1/data-settings",
                    destPath: "/v1/data-settings",
                  },
                  { srcPath: "/_api/data/v2/indexes", destPath: "/v2/indexes" },
                  {
                    srcPath:
                      "/_api/cloud-data/v1/external-database-connections",
                    destPath: "/v1/external-database-connections",
                  },
                  {
                    srcPath: "/_api/data/v1/data-collection-sharing",
                    destPath: "/v1/data-collection-sharing",
                  },
                  {
                    srcPath: "/_api/cloud-data/v2/collections",
                    destPath: "/v2/collections",
                  },
                  { srcPath: "/_api/cloud-data/v2/bulk", destPath: "/v2/bulk" },
                  {
                    srcPath: "/_api/cloud-data/v2/items",
                    destPath: "/v2/items",
                  },
                  {
                    srcPath: "/_api/cloud-data/v2/dbs/tasks",
                    destPath: "/v2/dbs/tasks",
                  },
                ],
                "create.editorx": [
                  {
                    srcPath: "/_api/cloud-data/v1/schemas",
                    destPath: "/v1/schemas",
                  },
                  {
                    srcPath: "/_api/cloud-data/dbs/tasks",
                    destPath: "/dbs/tasks",
                  },
                  { srcPath: "/_api/data/v1/schemas", destPath: "/v1/schemas" },
                  { srcPath: "/_api/data/dbs/tasks", destPath: "/dbs/tasks" },
                  {
                    srcPath: "/_api/cloud-data/v1/wix-data",
                    destPath: "/v1/wix-data",
                  },
                  {
                    srcPath: "/_api/cloud-data/v1/data-settings",
                    destPath: "/v1/data-settings",
                  },
                  { srcPath: "/_api/data/v2/indexes", destPath: "/v2/indexes" },
                  {
                    srcPath:
                      "/_api/cloud-data/v1/external-database-connections",
                    destPath: "/v1/external-database-connections",
                  },
                  {
                    srcPath: "/_api/data/v1/data-collection-sharing",
                    destPath: "/v1/data-collection-sharing",
                  },
                  {
                    srcPath: "/_api/cloud-data/v2/collections",
                    destPath: "/v2/collections",
                  },
                  { srcPath: "/_api/cloud-data/v2/bulk", destPath: "/v2/bulk" },
                  {
                    srcPath: "/_api/cloud-data/v2/items",
                    destPath: "/v2/items",
                  },
                  {
                    srcPath: "/_api/cloud-data/v2/dbs/tasks",
                    destPath: "/v2/dbs/tasks",
                  },
                ],
                "www.wixapis.com": [
                  {
                    srcPath: "/wix-data/v1/collections",
                    destPath: "/v1/wix-data/collections",
                  },
                  {
                    srcPath: "/wix-data/v1/external-database-connections",
                    destPath: "/v1/external-database-connections",
                  },
                  { srcPath: "/wix-data/v2/indexes", destPath: "/v2/indexes" },
                  { srcPath: "/wix-data/v1/items", destPath: "/v1/items" },
                  { srcPath: "/wix-data/v1/bulk", destPath: "/v1/bulk" },
                  {
                    srcPath: "/wix-data/v1/external-databases",
                    destPath: "/v1/external-databases",
                  },
                  { srcPath: "/wix-data/v2", destPath: "/v2" },
                  {
                    srcPath: "/data/v2/collections",
                    destPath: "/v2/collections",
                  },
                  { srcPath: "/data/v2/items", destPath: "/v2/items" },
                  {
                    srcPath: "/data/v2/bulk/items",
                    destPath: "/v2/bulk/items",
                  },
                  { srcPath: "/data/v2/indexes", destPath: "/v2/indexes" },
                  {
                    srcPath: "/data/v1/external-database-connections",
                    destPath: "/v1/external-database-connections",
                  },
                  {
                    srcPath: "/data/v1/data-collection-sharing",
                    destPath: "/v1/data-collection-sharing",
                  },
                ],
                "www.wixgateway.com": [
                  { srcPath: "/wix-data/v1/items", destPath: "/v1/items" },
                  { srcPath: "/wix-data/v1/bulk", destPath: "/v1/bulk" },
                ],
                "*.dev.wix-code.com": [
                  { srcPath: "/_api/cloud-data/v2", destPath: "/v2" },
                  {
                    srcPath:
                      "/_api/cloud-data/v1/external-database-connections",
                    destPath: "/v1/external-database-connections",
                  },
                  {
                    srcPath: "/data/v1/data-collection-sharing",
                    destPath: "/v1/data-collection-sharing",
                  },
                ],
              },
            })
          );
        }
        function Jm(e) {
          return (
            "string" != typeof e && (e = JSON.stringify(e)),
            (function (e) {
              if (
                (function () {
                  try {
                    return "8J+mhA==" === btoa("\u{1f984}");
                  } catch (e) {
                    return !1;
                  }
                })()
              )
                return btoa(e);
              return btoa(
                (function (e) {
                  if ("function" == typeof TextEncoder) {
                    const t = new TextEncoder().encode(e);
                    return Array.from(t, (e) => String.fromCodePoint(e)).join(
                      ""
                    );
                  }
                  return e.replace(Xm, eg);
                })(e)
              );
            })(e)
              .replace(/[+/]/g, (e) => Qm[e])
              .replace(/={1,3}$/, "")
          );
        }
        const Qm = { "+": "-", "/": "_" };
        const Xm = /[\uD800-\uDBFF][\uDC00-\uDFFFF]|[^\x00-\x7F]/g,
          Zm = (e) => String.fromCharCode(e);
        function eg(e) {
          if (e.length < 2) {
            const t = e.charCodeAt(0);
            return t < 128
              ? e
              : t < 2048
              ? Zm(192 | (t >>> 6)) + Zm(128 | (63 & t))
              : Zm(224 | ((t >>> 12) & 15)) +
                Zm(128 | ((t >>> 6) & 63)) +
                Zm(128 | (63 & t));
          }
          const t =
            65536 +
            1024 * (e.charCodeAt(0) - 55296) +
            (e.charCodeAt(1) - 56320);
          return (
            Zm(240 | ((t >>> 18) & 7)) +
            Zm(128 | ((t >>> 12) & 63)) +
            Zm(128 | ((t >>> 6) & 63)) +
            Zm(128 | (63 & t))
          );
        }
        var tg = function () {
            return (
              (tg =
                Object.assign ||
                function (e) {
                  for (var t, r = 1, n = arguments.length; r < n; r++)
                    for (var o in (t = arguments[r]))
                      Object.prototype.hasOwnProperty.call(t, o) &&
                        (e[o] = t[o]);
                  return e;
                }),
              tg.apply(this, arguments)
            );
          },
          rg = (function () {
            function e(e, t, r) {
              (this.httpClient = e),
                (this.signedInstance = t),
                (this.options = r),
                (this.baseUrl = (function (e) {
                  var t = null == e ? void 0 : e.baseUrl;
                  if (!t) return "https://cloud-data.wix-code.com";
                  return (t = og(t, "/")), (t = og(t, "/v1/schemas"));
                })(r));
            }
            return (
              (e.prototype._call = function (e, t, r) {
                var n = this;
                return (
                  void 0 === t && (t = {}),
                  void 0 === r && (r = !1),
                  this.httpClient
                    .request(
                      function (o) {
                        var a = e(o),
                          i =
                            n.baseUrl +
                            (function (e, t) {
                              return e.startsWith(t)
                                ? e.substring(t.length)
                                : e;
                            })(a.url, "/_api/cloud-data"),
                          s = tg(tg({}, a.headers), {
                            authorization: n.signedInstance,
                          });
                        if (r && "GET" !== a.method) {
                          var l = "".concat(i, "?.r=").concat(Jm(t));
                          if (l.length < 2048)
                            return tg(tg({}, a), {
                              url: l,
                              method: "GET",
                              headers: s,
                            });
                        }
                        return tg(tg({}, a), { url: i, headers: s });
                      },
                      { signedInstance: this.signedInstance }
                    )
                    .then(function (e) {
                      return e.data;
                    })
                );
              }),
              (e.prototype.create = function (e) {
                return this._call(
                  (function (e) {
                    var t = Im(Cm, {
                        _array: Tm,
                        _dataCollection: bm,
                        _field: xm,
                        _numberRange: Bm,
                        _object: Gm,
                        _objectField: Vm,
                        _typeMetadata: qm,
                      }),
                      r = t.toJSON,
                      n = t.fromJSON,
                      o = Im(Om, {
                        _array: Tm,
                        _dataCollection: bm,
                        _field: xm,
                        _numberRange: Bm,
                        _object: Gm,
                        _objectField: Vm,
                        _typeMetadata: qm,
                      }).fromJSON;
                    function a(t) {
                      var n = t.host,
                        a = r(e);
                      return {
                        entityFqdn: "wix.data.v2.data_collection",
                        method: "POST",
                        methodFqn:
                          "com.wixpress.cloud.data.api.collectionservice.DataCollectionService.CreateDataCollection",
                        migrationOptions: { optInTransformResponse: !0 },
                        url: Km({
                          protoPath: "/v2/collections",
                          data: a,
                          host: n,
                        }),
                        data: a,
                        transformResponse: o,
                      };
                    }
                    return (a.fromReq = n), (a.__isAmbassador = !0), a;
                  })(e)
                );
              }),
              (e.prototype.delete = function (e) {
                return this._call(
                  (function (e) {
                    var t = Im(Am, {}),
                      r = t.toJSON,
                      n = t.fromJSON,
                      o = Im(Fm, {}).fromJSON;
                    function a(t) {
                      var n = t.host,
                        a = r(e);
                      return {
                        entityFqdn: "wix.data.v2.data_collection",
                        method: "DELETE",
                        methodFqn:
                          "com.wixpress.cloud.data.api.collectionservice.DataCollectionService.DeleteDataCollection",
                        migrationOptions: { optInTransformResponse: !0 },
                        url: Km({
                          protoPath: "/v2/collections/{dataCollectionId}",
                          data: a,
                          host: n,
                        }),
                        params: um(a),
                        transformResponse: o,
                      };
                    }
                    return (a.fromReq = n), (a.__isAmbassador = !0), a;
                  })(e)
                );
              }),
              (e.prototype.restore = function (e) {
                return this._call(
                  (function (e) {
                    var t = Im($m, {}),
                      r = t.toJSON,
                      n = t.fromJSON,
                      o = Im(jm, {
                        _array: Tm,
                        _dataCollection: bm,
                        _field: xm,
                        _numberRange: Bm,
                        _object: Gm,
                        _objectField: Vm,
                        _typeMetadata: qm,
                      }).fromJSON;
                    function a(t) {
                      var n = t.host,
                        a = r(e);
                      return {
                        entityFqdn: "wix.data.v2.data_collection",
                        method: "POST",
                        methodFqn:
                          "com.wixpress.cloud.data.api.collectionservice.DataCollectionService.RestoreDataCollection",
                        migrationOptions: { optInTransformResponse: !0 },
                        url: Km({
                          protoPath:
                            "/v2/collections/restore/{dataCollectionId}",
                          data: a,
                          host: n,
                        }),
                        data: a,
                        transformResponse: o,
                      };
                    }
                    return (a.fromReq = n), (a.__isAmbassador = !0), a;
                  })(e)
                );
              }),
              (e.prototype.get = function (e) {
                return this._call(
                  (function (e) {
                    var t = Im(Lm, {}),
                      r = t.toJSON,
                      n = t.fromJSON,
                      o = Im(Mm, {
                        _array: Tm,
                        _dataCollection: bm,
                        _field: xm,
                        _numberRange: Bm,
                        _object: Gm,
                        _objectField: Vm,
                        _typeMetadata: qm,
                      }).fromJSON;
                    function a(t) {
                      var n = t.host,
                        a = r(e);
                      return {
                        entityFqdn: "wix.data.v2.data_collection",
                        method: "GET",
                        methodFqn:
                          "com.wixpress.cloud.data.api.collectionservice.DataCollectionService.GetDataCollection",
                        migrationOptions: { optInTransformResponse: !0 },
                        url: Km({
                          protoPath: "/v2/collections/{dataCollectionId}",
                          data: a,
                          host: n,
                        }),
                        params: um(a),
                        transformResponse: o,
                      };
                    }
                    return (a.fromReq = n), (a.__isAmbassador = !0), a;
                  })(e)
                );
              }),
              (e.prototype.getBulk = function (e) {
                var t;
                return this._call(
                  (function (e) {
                    var t = Im(Sm, {}),
                      r = t.toJSON,
                      n = t.fromJSON,
                      o = Im(Rm, {
                        _array: Tm,
                        _dataCollection: bm,
                        _field: xm,
                        _numberRange: Bm,
                        _object: Gm,
                        _objectField: Vm,
                        _typeMetadata: qm,
                      }).fromJSON;
                    function a(t) {
                      var n = t.host,
                        a = r(e);
                      return {
                        entityFqdn: "wix.data.v2.data_collection",
                        method: "GET",
                        methodFqn:
                          "com.wixpress.cloud.data.api.collectionservice.DataCollectionService.BulkGetDataCollections",
                        migrationOptions: { optInTransformResponse: !0 },
                        url: Km({
                          protoPath: "/v2/bulk/collections/get",
                          data: a,
                          host: n,
                        }),
                        params: um(a),
                        transformResponse: o,
                        fallback: [
                          {
                            method: "POST",
                            url: Km({
                              protoPath: "/v2/bulk/collections/get",
                              data: a,
                              host: n,
                            }),
                            data: a,
                          },
                        ],
                      };
                    }
                    return (a.fromReq = n), (a.__isAmbassador = !0), a;
                  })(e),
                  e,
                  null !== (t = this.options.preferGetForBulkGetSchemas) &&
                    void 0 !== t &&
                    t
                );
              }),
              (e.prototype.list = function (e) {
                return this._call(
                  (function (e) {
                    var t = Im(Um, {}),
                      r = t.toJSON,
                      n = t.fromJSON,
                      o = Im(km, {
                        _array: Tm,
                        _dataCollection: bm,
                        _field: xm,
                        _numberRange: Bm,
                        _object: Gm,
                        _objectField: Vm,
                        _typeMetadata: qm,
                      }).fromJSON;
                    function a(t) {
                      var n = t.host,
                        a = r(e);
                      return {
                        entityFqdn: "wix.data.v2.data_collection",
                        method: "GET",
                        methodFqn:
                          "com.wixpress.cloud.data.api.collectionservice.DataCollectionService.ListDataCollections",
                        migrationOptions: { optInTransformResponse: !0 },
                        url: Km({
                          protoPath: "/v2/collections",
                          data: a,
                          host: n,
                        }),
                        params: um(a),
                        transformResponse: o,
                      };
                    }
                    return (a.fromReq = n), (a.__isAmbassador = !0), a;
                  })(e)
                );
              }),
              (e.prototype.update = function (e) {
                return this._call(
                  (function (e) {
                    var t = Im(Hm, {
                        _array: Tm,
                        _dataCollection: bm,
                        _field: xm,
                        _numberRange: Bm,
                        _object: Gm,
                        _objectField: Vm,
                        _typeMetadata: qm,
                      }),
                      r = t.toJSON,
                      n = t.fromJSON,
                      o = Im(Ym, {
                        _array: Tm,
                        _dataCollection: bm,
                        _field: xm,
                        _numberRange: Bm,
                        _object: Gm,
                        _objectField: Vm,
                        _typeMetadata: qm,
                      }).fromJSON;
                    function a(t) {
                      var n = t.host,
                        a = r(e);
                      return {
                        entityFqdn: "wix.data.v2.data_collection",
                        method: "PUT",
                        methodFqn:
                          "com.wixpress.cloud.data.api.collectionservice.DataCollectionService.UpdateDataCollection",
                        migrationOptions: { optInTransformResponse: !0 },
                        url: Km({
                          protoPath: "/v2/collections",
                          data: a,
                          host: n,
                        }),
                        data: a,
                        transformResponse: o,
                      };
                    }
                    return (a.fromReq = n), (a.__isAmbassador = !0), a;
                  })(e)
                );
              }),
              (e.prototype.createField = function (e) {
                return this._call(
                  (function (e) {
                    var t = Im(wm, {
                        _array: Tm,
                        _field: xm,
                        _numberRange: Bm,
                        _object: Gm,
                        _objectField: Vm,
                        _typeMetadata: qm,
                      }),
                      r = t.toJSON,
                      n = t.fromJSON,
                      o = Im(Pm, {
                        _array: Tm,
                        _dataCollection: bm,
                        _field: xm,
                        _numberRange: Bm,
                        _object: Gm,
                        _objectField: Vm,
                        _typeMetadata: qm,
                      }).fromJSON;
                    function a(t) {
                      var n = t.host,
                        a = r(e);
                      return {
                        entityFqdn: "wix.data.v2.data_collection",
                        method: "POST",
                        methodFqn:
                          "com.wixpress.cloud.data.api.collectionservice.DataCollectionService.CreateDataCollectionField",
                        migrationOptions: { optInTransformResponse: !0 },
                        url: Km({
                          protoPath: "/v2/collections/create-field",
                          data: a,
                          host: n,
                        }),
                        data: a,
                        transformResponse: o,
                      };
                    }
                    return (a.fromReq = n), (a.__isAmbassador = !0), a;
                  })(e)
                );
              }),
              (e.prototype.updateField = function (e) {
                return this._call(
                  (function (e) {
                    var t = Im(zm, {
                        _array: Tm,
                        _field: xm,
                        _numberRange: Bm,
                        _object: Gm,
                        _objectField: Vm,
                        _typeMetadata: qm,
                      }),
                      r = t.toJSON,
                      n = t.fromJSON,
                      o = Im(Wm, {
                        _array: Tm,
                        _dataCollection: bm,
                        _field: xm,
                        _numberRange: Bm,
                        _object: Gm,
                        _objectField: Vm,
                        _typeMetadata: qm,
                      }).fromJSON;
                    function a(t) {
                      var n = t.host,
                        a = r(e);
                      return {
                        entityFqdn: "wix.data.v2.data_collection",
                        method: "POST",
                        methodFqn:
                          "com.wixpress.cloud.data.api.collectionservice.DataCollectionService.UpdateDataCollectionField",
                        migrationOptions: { optInTransformResponse: !0 },
                        url: Km({
                          protoPath: "/v2/collections/update-field",
                          data: a,
                          host: n,
                        }),
                        data: a,
                        transformResponse: o,
                      };
                    }
                    return (a.fromReq = n), (a.__isAmbassador = !0), a;
                  })(e)
                );
              }),
              (e.prototype.deleteField = function (e) {
                return this._call(
                  (function (e) {
                    var t = Im(Nm, {}),
                      r = t.toJSON,
                      n = t.fromJSON,
                      o = Im(Dm, {
                        _array: Tm,
                        _dataCollection: bm,
                        _field: xm,
                        _numberRange: Bm,
                        _object: Gm,
                        _objectField: Vm,
                        _typeMetadata: qm,
                      }).fromJSON;
                    function a(t) {
                      var n = t.host,
                        a = r(e);
                      return {
                        entityFqdn: "wix.data.v2.data_collection",
                        method: "POST",
                        methodFqn:
                          "com.wixpress.cloud.data.api.collectionservice.DataCollectionService.DeleteDataCollectionField",
                        migrationOptions: { optInTransformResponse: !0 },
                        url: Km({
                          protoPath: "/v2/collections/delete-field",
                          data: a,
                          host: n,
                        }),
                        data: a,
                        transformResponse: o,
                      };
                    }
                    return (a.fromReq = n), (a.__isAmbassador = !0), a;
                  })(e)
                );
              }),
              e
            );
          })();
        const ng = rg;
        function og(e, t) {
          return e.endsWith(t) ? e.substring(0, e.length - t.length) : e;
        }
        var ag = function (e, t, r, n) {
            return new (r || (r = Promise))(function (o, a) {
              function i(e) {
                try {
                  l(n.next(e));
                } catch (e) {
                  a(e);
                }
              }
              function s(e) {
                try {
                  l(n.throw(e));
                } catch (e) {
                  a(e);
                }
              }
              function l(e) {
                var t;
                e.done
                  ? o(e.value)
                  : ((t = e.value),
                    t instanceof r
                      ? t
                      : new r(function (e) {
                          e(t);
                        })).then(i, s);
              }
              l((n = n.apply(e, t || [])).next());
            });
          },
          ig = function (e, t) {
            var r,
              n,
              o,
              a,
              i = {
                label: 0,
                sent: function () {
                  if (1 & o[0]) throw o[1];
                  return o[1];
                },
                trys: [],
                ops: [],
              };
            return (
              (a = { next: s(0), throw: s(1), return: s(2) }),
              "function" == typeof Symbol &&
                (a[Symbol.iterator] = function () {
                  return this;
                }),
              a
            );
            function s(s) {
              return function (l) {
                return (function (s) {
                  if (r) throw new TypeError("Generator is already executing.");
                  for (; a && ((a = 0), s[0] && (i = 0)), i; )
                    try {
                      if (
                        ((r = 1),
                        n &&
                          (o =
                            2 & s[0]
                              ? n.return
                              : s[0]
                              ? n.throw || ((o = n.return) && o.call(n), 0)
                              : n.next) &&
                          !(o = o.call(n, s[1])).done)
                      )
                        return o;
                      switch (((n = 0), o && (s = [2 & s[0], o.value]), s[0])) {
                        case 0:
                        case 1:
                          o = s;
                          break;
                        case 4:
                          return i.label++, { value: s[1], done: !1 };
                        case 5:
                          i.label++, (n = s[1]), (s = [0]);
                          continue;
                        case 7:
                          (s = i.ops.pop()), i.trys.pop();
                          continue;
                        default:
                          if (
                            !((o = i.trys),
                            (o = o.length > 0 && o[o.length - 1]) ||
                              (6 !== s[0] && 2 !== s[0]))
                          ) {
                            i = 0;
                            continue;
                          }
                          if (
                            3 === s[0] &&
                            (!o || (s[1] > o[0] && s[1] < o[3]))
                          ) {
                            i.label = s[1];
                            break;
                          }
                          if (6 === s[0] && i.label < o[1]) {
                            (i.label = o[1]), (o = s);
                            break;
                          }
                          if (o && i.label < o[2]) {
                            (i.label = o[2]), i.ops.push(s);
                            break;
                          }
                          o[2] && i.ops.pop(), i.trys.pop();
                          continue;
                      }
                      s = t.call(e, i);
                    } catch (e) {
                      (s = [6, e]), (n = 0);
                    } finally {
                      r = o = 0;
                    }
                  if (5 & s[0]) throw s[1];
                  return { value: s[0] ? s[1] : void 0, done: !0 };
                })([s, l]);
              };
            }
          };
        const sg = (function () {
          function e(e, t, r, n) {
            (this._mapDefaults = function (e) {
              return (
                e.displayField ||
                  (e.fields && e.fields.title
                    ? (e.displayField = "title")
                    : (e.displayField = "_id")),
                e
              );
            }),
              (null == n ? void 0 : n.client)
                ? (this._client = n.client)
                : (this._client = new Lh(new ng(e, t, n)));
          }
          return (
            (e.prototype.get = function (e, t) {
              var r = this;
              return this._client.get(e, t).then(function (e) {
                return r._mapDefaults(e);
              });
            }),
            (e.prototype.bulkGet = function (e, t) {
              return ag(this, void 0, void 0, function () {
                var r = this;
                return ig(this, function (n) {
                  return e && 0 !== e.length
                    ? [
                        2,
                        this._client.bulkGet(e, t).then(function (e) {
                          return r._mapDefaultsForSchemas(e);
                        }),
                      ]
                    : [2, {}];
                });
              });
            }),
            (e.prototype.list = function (e) {
              var t = this;
              return this._client.list(e).then(function (e) {
                return t._mapDefaultsForSchemas(e);
              });
            }),
            (e.prototype.save = function (e, t) {
              return this._client.save(e, t);
            }),
            (e.prototype.create = function (e, t) {
              return this._client.create(e, t);
            }),
            (e.prototype.update = function (e, t) {
              return this._client.update(e, t);
            }),
            (e.prototype.remove = function (e) {
              return this._client.remove(e);
            }),
            (e.prototype.restore = function (e) {
              return this._client.restore(e);
            }),
            (e.prototype.createField = function (e, t, r) {
              return this._client.createField(e, t, r).then(this._mapDefaults);
            }),
            (e.prototype.updateField = function (e, t, r) {
              return this._client.updateField(e, t, r).then(this._mapDefaults);
            }),
            (e.prototype.deleteField = function (e, t) {
              return this._client.deleteField(e, t).then(this._mapDefaults);
            }),
            (e.prototype._mapDefaultsForSchemas = function (e) {
              var t = this;
              return Object.keys(e).reduce(function (r, n) {
                var o = e[n];
                return (r[n] = t._mapDefaults(o)), r;
              }, {});
            }),
            e
          );
        })();
        var lg = function (e, t, r, n) {
          return new sg(e, t, r, n);
        };
        const cg = JSON.parse(
          '{"USER_INPUT_FILTER_OPTION_RESET_ALL":"\u0627\u0644\u0643\u0644","USER_INPUT_FILTER_OPTION_NONE":"None"}'
        );
        var dg = a.t(cg, 2);
        const ug = JSON.parse(
          '{"USER_INPUT_FILTER_OPTION_NONE":"None","USER_INPUT_FILTER_OPTION_RESET_ALL":"\u0412\u0441\u0438\u0447\u043a\u0438"}'
        );
        var pg = a.t(ug, 2);
        const fg = JSON.parse(
          '{"USER_INPUT_FILTER_OPTION_RESET_ALL":"Tot","USER_INPUT_FILTER_OPTION_NONE":"None"}'
        );
        var hg = a.t(fg, 2);
        const mg = JSON.parse(
          '{"USER_INPUT_FILTER_OPTION_NONE":"\u017d\xe1dn\xe9","USER_INPUT_FILTER_OPTION_RESET_ALL":"V\u0161e"}'
        );
        var gg = a.t(mg, 2);
        const yg = JSON.parse(
          '{"USER_INPUT_FILTER_OPTION_NONE":"Ingen","USER_INPUT_FILTER_OPTION_RESET_ALL":"Alle"}'
        );
        var vg = a.t(yg, 2);
        const _g = JSON.parse(
          '{"USER_INPUT_FILTER_OPTION_NONE":"Keine","USER_INPUT_FILTER_OPTION_RESET_ALL":"Alle"}'
        );
        var Eg = a.t(_g, 2);
        const Ig = JSON.parse(
          '{"USER_INPUT_FILTER_OPTION_NONE":"None","USER_INPUT_FILTER_OPTION_RESET_ALL":"\u038c\u03bb\u03b1"}'
        );
        var Tg = a.t(Ig, 2);
        const Sg = JSON.parse(
          '{"USER_INPUT_FILTER_OPTION_RESET_ALL":"All","USER_INPUT_FILTER_OPTION_NONE":"None"}'
        );
        var Rg = a.t(Sg, 2);
        const wg = JSON.parse(
          '{"USER_INPUT_FILTER_OPTION_NONE":"Ninguno","USER_INPUT_FILTER_OPTION_RESET_ALL":"Todo"}'
        );
        var Pg = a.t(wg, 2);
        const Cg = JSON.parse(
          '{"USER_INPUT_FILTER_OPTION_NONE":"Aucun","USER_INPUT_FILTER_OPTION_RESET_ALL":"Tout"}'
        );
        var Og = a.t(Cg, 2);
        const bg = JSON.parse(
          '{"USER_INPUT_FILTER_OPTION_NONE":"None","USER_INPUT_FILTER_OPTION_RESET_ALL":"\u05d4\u05db\u05dc"}'
        );
        var Ng = a.t(bg, 2);
        const Dg = JSON.parse(
          '{"USER_INPUT_FILTER_OPTION_RESET_ALL":"\u0938\u092d\u0940","USER_INPUT_FILTER_OPTION_NONE":"None"}'
        );
        var Ag = a.t(Dg, 2);
        const Fg = JSON.parse(
          '{"USER_INPUT_FILTER_OPTION_RESET_ALL":"\xd6sszes","USER_INPUT_FILTER_OPTION_NONE":"None"}'
        );
        var xg = a.t(Fg, 2);
        const Lg = JSON.parse(
          '{"USER_INPUT_FILTER_OPTION_RESET_ALL":"Semua","USER_INPUT_FILTER_OPTION_NONE":"Tidak ada"}'
        );
        var Mg = a.t(Lg, 2);
        const Ug = JSON.parse(
          '{"USER_INPUT_FILTER_OPTION_NONE":"Nessuno","USER_INPUT_FILTER_OPTION_RESET_ALL":"Tutti"}'
        );
        var kg = a.t(Ug, 2);
        const Bg = JSON.parse(
          '{"USER_INPUT_FILTER_OPTION_RESET_ALL":"\u3059\u3079\u3066","USER_INPUT_FILTER_OPTION_NONE":"\u306a\u3057"}'
        );
        var Gg = a.t(Bg, 2);
        const Vg = JSON.parse(
          '{"USER_INPUT_FILTER_OPTION_RESET_ALL":"\uc804\uccb4","USER_INPUT_FILTER_OPTION_NONE":"\uc0ac\uc6a9\ud558\uc9c0 \uc54a\uc74c"}'
        );
        var $g = a.t(Vg, 2);
        const jg = JSON.parse(
          '{"USER_INPUT_FILTER_OPTION_RESET_ALL":"Viskas","USER_INPUT_FILTER_OPTION_NONE":"None"}'
        );
        var qg = a.t(jg, 2);
        const zg = JSON.parse(
          '{"USER_INPUT_FILTER_OPTION_RESET_ALL":"Semua","USER_INPUT_FILTER_OPTION_NONE":"None"}'
        );
        var Wg = a.t(zg, 2);
        const Hg = JSON.parse(
          '{"USER_INPUT_FILTER_OPTION_RESET_ALL":"Alle","USER_INPUT_FILTER_OPTION_NONE":"Geen"}'
        );
        var Yg = a.t(Hg, 2);
        const Kg = JSON.parse(
          '{"USER_INPUT_FILTER_OPTION_NONE":"Ingen","USER_INPUT_FILTER_OPTION_RESET_ALL":"Alle"}'
        );
        var Jg = a.t(Kg, 2);
        const Qg = JSON.parse(
          '{"USER_INPUT_FILTER_OPTION_NONE":"Brak","USER_INPUT_FILTER_OPTION_RESET_ALL":"Wszystkie"}'
        );
        var Xg = a.t(Qg, 2);
        const Zg = JSON.parse(
          '{"USER_INPUT_FILTER_OPTION_RESET_ALL":"Todos","USER_INPUT_FILTER_OPTION_NONE":"Nenhum"}'
        );
        var ey = a.t(Zg, 2);
        const ty = JSON.parse(
          '{"USER_INPUT_FILTER_OPTION_NONE":"None","USER_INPUT_FILTER_OPTION_RESET_ALL":"Toate"}'
        );
        var ry = a.t(ty, 2);
        const ny = JSON.parse(
          '{"USER_INPUT_FILTER_OPTION_RESET_ALL":"\u0412\u0441\u0435","USER_INPUT_FILTER_OPTION_NONE":"\u041d\u0435\u0442"}'
        );
        var oy = a.t(ny, 2);
        const ay = JSON.parse(
          '{"USER_INPUT_FILTER_OPTION_NONE":"None","USER_INPUT_FILTER_OPTION_RESET_ALL":"V\u0161etky"}'
        );
        var iy = a.t(ay, 2);
        const sy = JSON.parse(
          '{"USER_INPUT_FILTER_OPTION_NONE":"None","USER_INPUT_FILTER_OPTION_RESET_ALL":"Vse"}'
        );
        var ly = a.t(sy, 2);
        const cy = JSON.parse(
          '{"USER_INPUT_FILTER_OPTION_NONE":"Inget","USER_INPUT_FILTER_OPTION_RESET_ALL":"Alla"}'
        );
        var dy = a.t(cy, 2);
        const uy = JSON.parse(
          '{"USER_INPUT_FILTER_OPTION_RESET_ALL":"\u0e17\u0e31\u0e49\u0e07\u0e2b\u0e21\u0e14","USER_INPUT_FILTER_OPTION_NONE":"\u0e44\u0e21\u0e48\u0e21\u0e35"}'
        );
        var py = a.t(uy, 2);
        const fy = JSON.parse(
          '{"USER_INPUT_FILTER_OPTION_RESET_ALL":"Lahat","USER_INPUT_FILTER_OPTION_NONE":"None"}'
        );
        var hy = a.t(fy, 2);
        const my = JSON.parse(
          '{"USER_INPUT_FILTER_OPTION_RESET_ALL":"Hepsi","USER_INPUT_FILTER_OPTION_NONE":"Yok"}'
        );
        var gy = a.t(my, 2);
        const yy = JSON.parse(
          '{"USER_INPUT_FILTER_OPTION_RESET_ALL":"\u0423\u0441\u0456","USER_INPUT_FILTER_OPTION_NONE":"\u041d\u0435\u043c\u0430\u0454"}'
        );
        var vy = a.t(yy, 2);
        const _y = JSON.parse(
          '{"USER_INPUT_FILTER_OPTION_NONE":"Kh\xf4ng","USER_INPUT_FILTER_OPTION_RESET_ALL":"T\u1ea5t c\u1ea3"}'
        );
        var Ey = a.t(_y, 2);
        const Iy = JSON.parse(
          '{"USER_INPUT_FILTER_OPTION_RESET_ALL":"\u6240\u6709","USER_INPUT_FILTER_OPTION_NONE":"\u7121"}'
        );
        const Ty = {
            ar: dg,
            bg: pg,
            ca: hg,
            cs: gg,
            da: vg,
            de: Eg,
            el: Tg,
            en: Rg,
            es: Pg,
            fr: Og,
            he: Ng,
            hi: Ag,
            hu: xg,
            id: Mg,
            it: kg,
            ja: Gg,
            ko: $g,
            lt: qg,
            ms: Wg,
            nl: Yg,
            no: Jg,
            pl: Xg,
            pt: ey,
            ro: ry,
            ru: oy,
            sk: iy,
            sl: ly,
            sv: dy,
            th: py,
            tl: hy,
            tr: gy,
            uk: vy,
            vi: Ey,
            zh: a.t(Iy, 2),
          },
          Sy = Ty.en;
        var Ry = a(5583);
        const { initAppForPage: wy, createControllers: Py } = (function (e) {
          let t,
            o,
            i,
            s,
            {
              verbose: c = !1,
              wixDataSchemasForItTests: d,
              tpaActionImplementations: u = r,
            } = void 0 === e ? {} : e;
          const p = (e) => {
              if (!e.length) return [];
              const r = ((e) => {
                  let { makeDataset: t, features: r } = e;
                  return (e, n) =>
                    e.map((e) => {
                      let {
                        compId: o,
                        type: a,
                        connections: i,
                        config: { dataset: s = {} },
                        essentials: {
                          env: { compId: l },
                        },
                        livePreviewOptions: {
                          shouldFetchData: c,
                          compsIdsToReset: d,
                        } = {},
                      } = e;
                      const u = a === gr ? l : o,
                        {
                          readWriteType: p,
                          deferred: f,
                          onlyUsedFields: h,
                          cursor: m,
                          nested: g,
                          private: y,
                          randomSort: v,
                        } = s,
                        {
                          collectionName: _,
                          pageSize: E,
                          filter: I,
                          sort: T,
                          includes: S,
                        } = a === mr
                          ? (null == n ? void 0 : n.config.dataset) ?? {}
                          : s;
                      return t({
                        config: {
                          id: u,
                          type: hl[a],
                          collectionId: a === gr ? u : _,
                          readWriteType: p ? pl[p] : void 0,
                          deferred: !(r.deferredIsDead && !Xs(I)) && f,
                          private: y,
                          pagination: {
                            pageSize: E,
                            type: m ? "cursor" : "offset",
                          },
                          rendering: {
                            connections: i,
                            nestedFieldIds: g,
                            componentIdsToRender: d,
                          },
                          dataLoading: {
                            filter: I,
                            sort: T,
                            randomSort: v,
                            fieldIdsToFetch:
                              !r.fetchOnlyConnectedFields ||
                              (r.fetchOnlyConnectedFieldsIsBlockedByAnotherApp &&
                                !h) ||
                              "READ" !== p
                                ? void 0
                                : fl(i),
                            referenceFieldIdsToFetch: S ?? void 0,
                            dataIsInvalidated: c,
                          },
                          routerConfig: n
                            ? {
                                dynamicUrl: n.dynamicUrl,
                                userDefinedFilter: n.userDefinedFilter,
                                seoEnabled: n.config.dataset.seoV2,
                              }
                            : null,
                        },
                      });
                    });
                })({ makeDataset: Rl.make, features: i }),
                [{ livePreviewOptions: { templateData: a = null } = {} }] = e,
                s = r(
                  null !== a
                    ? e.map((e) => {
                        const t = e.compId;
                        if (t in a) {
                          const { schema: r, data: n } = a[t];
                          return {
                            ...e,
                            config: {
                              dataset: {
                                collectionName: r.id,
                                filter: null,
                                includes: null,
                                nested: [],
                                pageSize: n.length,
                                readWriteType: "READ",
                                sort: null,
                              },
                            },
                          };
                        }
                        return e;
                      })
                    : e,
                  t
                ),
                c = e.reduce((e, t) => {
                  let { $w: r, compId: n } = t;
                  return (e[n] = r.fireEvent), e;
                }, {});
              return o
                .initializeDatasets({
                  datasetConfigs: s,
                  firePlatformEvent: (e) => c[e],
                  templateData: a,
                })
                .map((e, t) => {
                  "widget" === s[t].config.type &&
                    (e.staticExports.initWidgetDataSource = (t) => {
                      let { getData: r, onDataChanged: o } = t;
                      ((e, t) => {
                        if (
                          !t ||
                          !(0, l.isFunction)(t.getData) ||
                          !(0, l.isFunction)(t.onDataChanged)
                        )
                          throw new n.DatasetError(
                            `The callbacks {getData, onDataChanged} passed to (${e}) must be functions`,
                            { code: "DS_INVALID_ARGUMENT" }
                          );
                      })("initWidgetDataSource", {
                        getData: r,
                        onDataChanged: o,
                      });
                      const a = (e) => ({ ...e, _id: "widget_record_id" });
                      return e.api.initDataSource({
                        getData: () => [a(r())],
                        onDataChanged: (e) => o((t, r) => e([a(t)], [a(r)])),
                        getSchema: () => ({
                          fields: {},
                          displayName: "",
                          id: "WIDGET",
                        }),
                      });
                    });
                  return {
                    pageReady: (t) => e.pageReady(hu(t)),
                    exports: (t) =>
                      t.type === Ry.$.COMPONENT
                        ? e.staticExports.inScope(
                            t.compId,
                            t.additionalData.itemId
                          )
                        : e.staticExports,
                    dispose: e.dispose,
                  };
                });
            },
            f = (e) => {
              let { envIsEditor: t, baseUrl: r } = e;
              const n = "_api/cloud-data";
              return t ? `/${n}` : `${r}/${n}`;
            };
          return {
            initAppForPage: function (e, r, l, p) {
              let h,
                {
                  bi: m = {},
                  fedOpsLoggerFactory: g,
                  biLoggerFactory: y,
                  essentials: {
                    env: { artifactVersion: v },
                    httpClient: _,
                    experiments: E,
                    createErrorMonitor: I,
                    createPanoramaClient: T,
                  },
                } = void 0 === p ? {} : p;
              try {
                s = new ul({
                  platformUtils: r,
                  platformSettings: e,
                  wixSdk: l,
                  bi: m,
                  tpaActionImplementations: u,
                  devMode: !1,
                  verbose: c,
                  artifactVersion: v,
                });
                const { settings: n } = s;
                ((e) => {
                  try {
                    a.p = e.substr(0, e.lastIndexOf("/") + 1);
                  } catch {}
                })(s.settings.url);
                const {
                  data: p,
                  window: { warmupData: S, getRouterData: R },
                  location: { baseUrl: w },
                  site: { currentPage: P },
                } = l;
                (t = R()),
                  (h = new mo({
                    fedops: {
                      factory: g,
                      hooks: {
                        start: (e) => {
                          let { name: t } = e;
                          return h.log(
                            new Ne({
                              category: "interaction start",
                              message: `interaction ${t} started`,
                            })
                          );
                        },
                        end: (e) => {
                          let { name: t, duration: r } = e;
                          return h.log(
                            new Ne({
                              category: "interaction end",
                              message: `interaction ${t} ended after ${r} ms`,
                            })
                          );
                        },
                      },
                    },
                    bi: { factory: y },
                    monitor: { createErrorMonitor: I },
                    verbose: {
                      factory: () => ({
                        log: function () {
                          var e;
                          return (
                            (null == (e = l.telemetry) ? void 0 : e.console) ||
                            console
                          ).verbose(...arguments);
                        },
                      }),
                    },
                    console: {
                      factory: () => {
                        var e;
                        return (
                          (null == (e = l.telemetry) ? void 0 : e.console) ||
                          console
                        );
                      },
                    },
                    platform: s,
                    createPanoramaClient: T,
                  })),
                  h.log(new be("databinding/initAppForPage", be.types.START));
                const C = ((e) => {
                  const t = Ty[e] ?? Sy;
                  return { t: (e) => (null == t ? void 0 : t[e]) ?? e };
                })(s.settings.language);
                i = ((e) => {
                  let {
                    experiments: t,
                    settings: { env: r },
                  } = e;
                  return {
                    get fes() {
                      return t.enabled("specs.wixDataViewer.EnableFES");
                    },
                    get warmupData() {
                      return r.live;
                    },
                    get newCurrentPageIndex() {
                      return t.enabled(
                        "specs.wixDataViewer.NewCurrentPageIndex"
                      );
                    },
                    get fetchOnlyConnectedFields() {
                      return (
                        t.enabled(
                          "specs.wixDataViewer.fetchOnlyConnectedFields"
                        ) && !r.livePreview
                      );
                    },
                    get fetchOnlyConnectedFieldsIsBlockedByAnotherApp() {
                      return (
                        r.veloCodeIsPresentOnCurrentPage ||
                        r.blocksAppIsPresentOnSite
                      );
                    },
                    get useGetForSchemaBulk() {
                      return t.enabled(
                        "specs.wixDataViewer.useGetForSchemaBulk"
                      );
                    },
                    get usePropertyOptimizationForSchemaBulk() {
                      return t.enabled(
                        "specs.wixDataViewer.usePropertyOptimizationForSchemaBulk"
                      );
                    },
                    get deferredIsDead() {
                      return t.enabled("specs.wixDataViewer.deferredIsDead");
                    },
                    get enableNewCore() {
                      return t.enabled("specs.wixDataViewer.EnableNewCore");
                    },
                    get newCoreFormatters() {
                      return t.enabled("specs.wixDataViewer.NewCoreFormatters");
                    },
                    get newCoreReferences() {
                      return t.enabled("specs.wixDataViewer.NewCoreReferences");
                    },
                    get newCoreLivePreview() {
                      return t.enabled(
                        "specs.wixDataViewer.NewCoreLivePreview"
                      );
                    },
                    get newCoreExpressions() {
                      return t.enabled(
                        "specs.wixDataViewer.NewCoreExpressions"
                      );
                    },
                    get newCoreImageStaticBinding() {
                      return t.enabled(
                        "specs.wixDataViewer.NewCoreImageStaticBinding"
                      );
                    },
                    get newCoreSiteButtonStaticBinding() {
                      return t.enabled(
                        "specs.wixDataViewer.NewCoreSiteButtonStaticBinding"
                      );
                    },
                    get newCoreClickEventActions1() {
                      return t.enabled(
                        "specs.wixDataViewer.NewCoreClickEventActions1"
                      );
                    },
                  };
                })({ experiments: E, settings: n });
                const { instance: O, gridAppId: b } = s.settings,
                  N = i.fes
                    ? new Pn({
                        httpClient: _,
                        getRequestParams: () => ({ instance: O, gridAppId: b }),
                      })
                    : new Xn({
                        wixData: p,
                        wixDataSchemas:
                          d ||
                          lg(_, O, b, {
                            baseUrl: f({
                              envIsEditor: n.env.editor,
                              baseUrl: w,
                            }),
                            useApiV2: !0,
                            preferGetForBulkGetSchemas: i.useGetForSchemaBulk,
                          }),
                        features: i,
                      }),
                  D = new io(S),
                  A = new so(t),
                  F = df({
                    automationsClientCreator: () =>
                      ((e) => ({
                        reportFormEventToAutomationCreator:
                          () => async (t, r, n, o) => {
                            const a = t.detailedEventPayload["form-id"].value,
                              i = Ge(t.detailedEventPayload)
                                .filter((e) => "form-id" !== e)
                                .reduce((e, r) => {
                                  const n = r.split(".").join(":"),
                                    {
                                      keyName: o,
                                      valueType: a,
                                      value: i,
                                    } = t.detailedEventPayload[r];
                                  return (
                                    (e[n] = {
                                      displayName: o,
                                      value: i,
                                      type: a,
                                    }),
                                    e
                                  );
                                }, {}),
                              s = {
                                formId: a,
                                pageId: n,
                                submissionTime: new Date(),
                                submitterId: o,
                                fields: i,
                                collectionId: r,
                              };
                            await e.post(
                              "/_serverless/cms-automations/report-cms-form-submission",
                              s
                            );
                          },
                      }))(_),
                    pageId: P.id,
                  });
                return (
                  (o = new $p({
                    platform: s,
                    dataFetcher: N,
                    warmupCache: D,
                    staticCache: A,
                    features: i,
                    listenersByEvent: F,
                    logger: h,
                    i18n: C,
                  })),
                  h.log(new be("databinding/initAppForPage", be.types.END)),
                  Promise.resolve()
                );
              } catch (e) {
                return (
                  h &&
                    h.log(
                      new n.AppError("App initialisation failed", { cause: e })
                    ),
                  Promise.reject(e)
                );
              }
            },
            createControllers: (e) => {
              var t, r;
              return null != (t = s) &&
                t.settings.env.livePreview &&
                null != (r = s) &&
                r.location.baseUrl.startsWith("https://blocks.wix.com")
                ? ((e, t) => {
                    const r = [],
                      n = e(
                        t.filter(
                          (e, t) => "widget" !== e.type || (r.push(t), !1)
                        )
                      );
                    return 0 === r.length
                      ? n
                      : new Array(t.length).fill(void 0).map((e, t) => {
                          if (!r.length || r[0] !== t) return n.shift();
                          r.shift();
                        });
                  })(p, e)
                : p(e);
            },
          };
        })();
      })(),
      i
    );
  })()
);
//# sourceMappingURL=app.js.map
//# sourceURL=https://static.parastorage.com/services/dbsm-viewer-app/1.9010.0/app.js
