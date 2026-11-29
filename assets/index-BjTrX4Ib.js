var e = Object.defineProperty,
  t = (e, t, n) => () => {
    if (n) throw n[0]
    try {
      return (e && (t = e((e = 0))), t)
    } catch (e) {
      throw ((n = [e]), e)
    }
  },
  n = (t, n) => {
    let r = Object.setPrototypeOf({}, null)
    for (var i in t) e(r, i, { get: t[i], enumerable: !0 })
    return (
      n & 1 || e(r, Symbol.toStringTag, { value: `Module` }),
      n & 2 ? r : Object.preventExtensions(r)
    )
  }
;(function () {
  let e = document.createElement(`link`).relList
  if (e && e.supports && e.supports(`modulepreload`)) return
  for (let e of document.querySelectorAll(`link[rel="modulepreload"]`)) n(e)
  new MutationObserver((e) => {
    for (let t of e)
      if (t.type === `childList`)
        for (let e of t.addedNodes)
          e.tagName === `LINK` && e.rel === `modulepreload` && n(e)
  }).observe(document, { childList: !0, subtree: !0 })
  function t(e) {
    let t = {}
    return (
      e.integrity && (t.integrity = e.integrity),
      e.referrerPolicy && (t.referrerPolicy = e.referrerPolicy),
      (t.credentials =
        e.crossOrigin === `use-credentials`
          ? `include`
          : e.crossOrigin === `anonymous`
            ? `omit`
            : `same-origin`),
      t
    )
  }
  function n(e) {
    if (e.ep) return
    e.ep = !0
    let n = t(e)
    fetch(e.href, n)
  }
})()
function r(e) {
  let t = Object.create(null)
  for (let n of e.split(`,`)) t[n] = 1
  return (e) => e in t
}
var i = {},
  a = [],
  o = () => {},
  s = () => !1,
  c = (e) =>
    e.charCodeAt(0) === 111 &&
    e.charCodeAt(1) === 110 &&
    (e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97),
  l = (e) => e.startsWith(`onUpdate:`),
  u = Object.assign,
  d = (e, t) => {
    let n = e.indexOf(t)
    n > -1 && e.splice(n, 1)
  },
  f = Object.prototype.hasOwnProperty,
  p = (e, t) => f.call(e, t),
  m = Array.isArray,
  h = (e) => T(e) === `[object Map]`,
  g = (e) => T(e) === `[object Set]`,
  v = (e) => T(e) === `[object Date]`,
  y = (e) => typeof e == `function`,
  b = (e) => typeof e == `string`,
  x = (e) => typeof e == `symbol`,
  S = (e) => typeof e == `object` && !!e,
  C = (e) => (S(e) || y(e)) && y(e.then) && y(e.catch),
  w = Object.prototype.toString,
  T = (e) => w.call(e),
  ee = (e) => T(e).slice(8, -1),
  te = (e) => T(e) === `[object Object]`,
  E = (e) => b(e) && e !== `NaN` && e[0] !== `-` && `` + parseInt(e, 10) === e,
  ne = r(
    `,key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted`,
  ),
  re = 1e4,
  ie = (e) => {
    let t = Object.create(null),
      n = 0
    return (r) => {
      let i = t[r]
      return i === void 0
        ? (++n > re && ((t = Object.create(null)), (n = 1)), (t[r] = e(r)))
        : i
    }
  },
  ae = /-\w/g,
  D = ie((e) => e.replace(ae, (e) => e.slice(1).toUpperCase())),
  oe = /\B([A-Z])/g,
  se = ie((e) => e.replace(oe, `-$1`).toLowerCase()),
  O = ie((e) => e.charAt(0).toUpperCase() + e.slice(1)),
  ce = ie((e) => (e ? `on${O(e)}` : ``)),
  k = (e, t) => !Object.is(e, t),
  le = (e, ...t) => {
    for (let n = 0; n < e.length; n++) e[n](...t)
  },
  ue = (e, t, n, r = !1) => {
    Object.defineProperty(e, t, {
      configurable: !0,
      enumerable: !1,
      writable: r,
      value: n,
    })
  },
  de = (e) => {
    let t = parseFloat(e)
    return isNaN(t) ? e : t
  },
  fe = (e) => {
    let t = b(e) ? Number(e) : NaN
    return isNaN(t) ? e : t
  },
  pe,
  me = () =>
    (pe ||=
      typeof globalThis < `u`
        ? globalThis
        : typeof self < `u`
          ? self
          : typeof window < `u`
            ? window
            : typeof global < `u`
              ? global
              : {})
function A(e) {
  if (m(e)) {
    let t = {}
    for (let n = 0; n < e.length; n++) {
      let r = e[n],
        i = b(r) ? ve(r) : A(r)
      if (i) for (let e in i) t[e] = i[e]
    }
    return t
  }
  if (b(e) || S(e)) return e
}
var he = /;(?![^(]*\))/g,
  ge = /:([^]+)/,
  _e = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g
function ve(e) {
  let t = {}
  return (
    e
      .replace(_e, (e) => (e.startsWith(`/*`) ? `` : e))
      .split(he)
      .forEach((e) => {
        if (e) {
          let n = e.split(ge)
          n.length > 1 && (t[n[0].trim()] = n[1].trim())
        }
      }),
    t
  )
}
function ye(e) {
  let t = ``
  if (b(e)) t = e
  else if (m(e))
    for (let n = 0; n < e.length; n++) {
      let r = ye(e[n])
      r && (t += r + ` `)
    }
  else if (S(e)) for (let n in e) e[n] && (t += n + ` `)
  return t.trim()
}
var be = `itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly`,
  xe = r(be)
be + ``
function Se(e) {
  return !!e || e === ``
}
function Ce(e, t, n) {
  if (e.length !== t.length) return !1
  let r = !0
  for (let i = 0; r && i < e.length; i++) r = De(e[i], t[i], n)
  return r
}
function we(e, t, n) {
  if (e.size !== t.size) return !1
  let r = Array.from(t),
    i = new Uint8Array(r.length)
  for (let t of e) {
    let e = -1
    for (let a = 0; a < r.length; a++)
      if (!i[a] && De(t, r[a], n)) {
        e = a
        break
      }
    if (e < 0) return !1
    i[e] = 1
  }
  return !0
}
function Te(e, t, n) {
  let r = h(e),
    i = h(t)
  if (r || i || ((r = g(e)), (i = g(t)), r || i))
    return r && i ? we(e, t, n) : !1
  if (Object.keys(e).length !== Object.keys(t).length) return !1
  for (let r in e) {
    let i = p(e, r),
      a = p(t, r)
    if ((i && !a) || (!i && a) || !De(e[r], t[r], n)) return !1
  }
  return Oe(e) === Oe(t)
}
function Ee(e, t, n, r) {
  n ||= [new Map(), new Map()]
  let [i, a] = n
  if (i.has(e) || a.has(t)) return i.get(e) === t && a.get(t) === e
  ;(i.set(e, t), a.set(t, e))
  let o = r(e, t, n)
  return (i.delete(e), a.delete(t), o)
}
function De(e, t, n) {
  if (e === t) return !0
  let r = v(e),
    i = v(t)
  return r || i
    ? r && i
      ? e.getTime() === t.getTime()
      : !1
    : ((r = x(e)),
      (i = x(t)),
      r || i
        ? e === t
        : ((r = m(e)),
          (i = m(t)),
          r || i
            ? r && i
              ? Ee(e, t, n, Ce)
              : !1
            : ((r = S(e)),
              (i = S(t)),
              r || i
                ? !r || !i
                  ? !1
                  : Ee(e, t, n, Te)
                : String(e) === String(t))))
}
function Oe(e) {
  return Object.getPrototypeOf(e) === null &&
    e[Symbol.toPrimitive] == null &&
    typeof e.toString != `function` &&
    typeof e.valueOf != `function`
    ? T(e)
    : String(e)
}
var ke = (e) => !!(e && e.__v_isRef === !0),
  Ae = (e) =>
    b(e)
      ? e
      : e == null
        ? ``
        : m(e) || (S(e) && (e.toString === w || !y(e.toString)))
          ? ke(e)
            ? Ae(e.value)
            : JSON.stringify(e, je, 2)
          : String(e),
  je = (e, t) =>
    ke(t)
      ? je(e, t.value)
      : h(t)
        ? {
            [`Map(${t.size})`]: [...t.entries()].reduce(
              (e, [t, n], r) => ((e[Me(t, r) + ` =>`] = n), e),
              {},
            ),
          }
        : g(t)
          ? { [`Set(${t.size})`]: [...t.values()].map((e) => Me(e)) }
          : x(t)
            ? Me(t)
            : S(t) && !m(t) && !te(t)
              ? String(t)
              : t,
  Me = (e, t = ``) => (x(e) ? `Symbol(${e.description ?? t})` : e),
  j,
  Ne = class {
    constructor(e = !1) {
      ;((this.detached = e),
        (this._active = !0),
        (this._on = 0),
        (this.effects = []),
        (this.cleanups = []),
        (this._isPaused = !1),
        (this._warnOnRun = !0),
        (this.__v_skip = !0),
        !e &&
          j &&
          (j.active
            ? ((this.parent = j),
              (this.index = (j.scopes || (j.scopes = [])).push(this) - 1))
            : ((this._active = !1), (this._warnOnRun = !1))))
    }
    get active() {
      return this._active
    }
    pause() {
      if (this._active) {
        this._isPaused = !0
        let e, t
        if (this.scopes) {
          let n = this.scopes.slice()
          for (e = 0, t = n.length; e < t; e++) n[e].pause()
        }
        for (e = 0, t = this.effects.length; e < t; e++) this.effects[e].pause()
      }
    }
    resume() {
      if (this._active && this._isPaused) {
        this._isPaused = !1
        let e, t
        if (this.scopes) {
          let n = this.scopes.slice()
          for (e = 0, t = n.length; e < t; e++) n[e].resume()
        }
        let n = this.effects.slice()
        for (e = 0, t = n.length; e < t; e++) n[e].resume()
      }
    }
    run(e) {
      if (this._active) {
        let t = j
        try {
          return ((j = this), e())
        } finally {
          j = t
        }
      }
    }
    on() {
      ++this._on === 1 && ((this.prevScope = j), (j = this))
    }
    off() {
      if (this._on > 0 && --this._on === 0) {
        if (j === this) j = this.prevScope
        else {
          let e = j
          for (; e;) {
            if (e.prevScope === this) {
              e.prevScope = this.prevScope
              break
            }
            e = e.prevScope
          }
        }
        this.prevScope = void 0
      }
    }
    stop(e) {
      if (this._active) {
        this._active = !1
        let t, n
        for (t = 0, n = this.effects.length; t < n; t++) this.effects[t].stop()
        for (
          this.effects.length = 0, t = 0, n = this.cleanups.length;
          t < n;
          t++
        )
          this.cleanups[t]()
        if (((this.cleanups.length = 0), this.scopes)) {
          let e = this.scopes.slice()
          for (t = 0, n = e.length; t < n; t++) e[t].stop(!0)
          this.scopes.length = 0
        }
        if (!this.detached && this.parent && !e) {
          let e = this.parent.scopes.pop()
          e &&
            e !== this &&
            ((this.parent.scopes[this.index] = e), (e.index = this.index))
        }
        this.parent = void 0
      }
    }
  }
function Pe(e) {
  return new Ne(e)
}
function Fe() {
  return j
}
function Ie(e, t = !1) {
  j && (j.active ? j.cleanups.push(e) : e())
}
var M,
  Le = new WeakSet(),
  Re = class {
    constructor(e) {
      ;((this.fn = e),
        (this.deps = void 0),
        (this.depsTail = void 0),
        (this.flags = 5),
        (this.next = void 0),
        (this.cleanup = void 0),
        (this.scheduler = void 0),
        j && (j.active ? j.effects.push(this) : (this.flags &= -2)))
    }
    pause() {
      this.flags |= 64
    }
    resume() {
      this.flags & 64 &&
        ((this.flags &= -65), Le.has(this) && (Le.delete(this), this.trigger()))
    }
    notify() {
      ;(this.flags & 2 && !(this.flags & 32)) || this.flags & 8 || He(this)
    }
    run() {
      if (!(this.flags & 1)) return this.fn()
      ;((this.flags |= 2), tt(this), Ge(this))
      let e = M,
        t = Ze
      ;((M = this), (Ze = !0))
      try {
        return this.fn()
      } finally {
        ;(Ke(this), (M = e), (Ze = t), (this.flags &= -3))
      }
    }
    stop() {
      if (this.flags & 1) {
        for (let e = this.deps; e; e = e.nextDep) Ye(e)
        ;((this.deps = this.depsTail = void 0),
          tt(this),
          this.onStop && this.onStop(),
          (this.flags &= -2))
      }
    }
    trigger() {
      this.flags & 64
        ? Le.add(this)
        : this.scheduler
          ? this.scheduler()
          : this.runIfDirty()
    }
    runIfDirty() {
      qe(this) && this.run()
    }
    get dirty() {
      return qe(this)
    }
  },
  ze = 0,
  Be,
  Ve
function He(e, t = !1) {
  ;((e.flags |= 8), t ? ((e.next = Ve), (Ve = e)) : ((e.next = Be), (Be = e)))
}
function Ue() {
  ze++
}
function We() {
  if (--ze > 0) return
  if (Ve) {
    let e = Ve
    for (Ve = void 0; e;) {
      let t = e.next
      ;((e.next = void 0), (e.flags &= -9), (e = t))
    }
  }
  let e
  for (; Be;) {
    let t = Be
    for (Be = void 0; t;) {
      let n = t.next
      if (((t.next = void 0), (t.flags &= -9), t.flags & 1))
        try {
          t.trigger()
        } catch (t) {
          e ||= t
        }
      t = n
    }
  }
  if (e) throw e
}
function Ge(e) {
  for (let t = e.deps; t; t = t.nextDep)
    ((t.version = -1),
      (t.prevActiveLink = t.dep.activeLink),
      (t.dep.activeLink = t))
}
function Ke(e) {
  let t,
    n = e.depsTail,
    r = n
  for (; r;) {
    let e = r.prevDep
    ;(r.version === -1 ? (r === n && (n = e), Ye(r), Xe(r)) : (t = r),
      (r.dep.activeLink = r.prevActiveLink),
      (r.prevActiveLink = void 0),
      (r = e))
  }
  ;((e.deps = t), (e.depsTail = n))
}
function qe(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (
      t.dep.version !== t.version ||
      (t.dep.computed && (Je(t.dep.computed) || t.dep.version !== t.version))
    )
      return !0
  return !!e._dirty
}
function Je(e) {
  if (
    (e.flags & 4 && !(e.flags & 16)) ||
    ((e.flags &= -17), e.globalVersion === nt) ||
    ((e.globalVersion = nt),
    !e.isSSR && e.flags & 128 && ((!e.deps && !e._dirty) || !qe(e)))
  )
    return
  e.flags |= 2
  let t = e.dep,
    n = M,
    r = Ze
  ;((M = e), (Ze = !0))
  try {
    Ge(e)
    let n = e.fn(e._value)
    ;(t.version === 0 || k(n, e._value)) &&
      ((e.flags |= 128), (e._value = n), t.version++)
  } catch (e) {
    throw (t.version++, e)
  } finally {
    ;((M = n), (Ze = r), Ke(e), (e.flags &= -3))
  }
}
function Ye(e, t = !1) {
  let { dep: n, prevSub: r, nextSub: i } = e
  if (
    (r && ((r.nextSub = i), (e.prevSub = void 0)),
    i && ((i.prevSub = r), (e.nextSub = void 0)),
    n.subs === e && ((n.subs = r), !r && n.computed))
  ) {
    n.computed.flags &= -5
    for (let e = n.computed.deps; e; e = e.nextDep) Ye(e, !0)
  }
  !t && !--n.sc && n.map && n.map.delete(n.key)
}
function Xe(e) {
  let { prevDep: t, nextDep: n } = e
  ;(t && ((t.nextDep = n), (e.prevDep = void 0)),
    n && ((n.prevDep = t), (e.nextDep = void 0)))
}
var Ze = !0,
  Qe = []
function $e() {
  ;(Qe.push(Ze), (Ze = !1))
}
function et() {
  let e = Qe.pop()
  Ze = e === void 0 || e
}
function tt(e) {
  let { cleanup: t } = e
  if (((e.cleanup = void 0), t)) {
    let e = M
    M = void 0
    try {
      t()
    } finally {
      M = e
    }
  }
}
var nt = 0,
  rt = class {
    constructor(e, t) {
      ;((this.sub = e),
        (this.dep = t),
        (this.version = t.version),
        (this.nextDep =
          this.prevDep =
          this.nextSub =
          this.prevSub =
          this.prevActiveLink =
            void 0))
    }
  },
  it = class {
    constructor(e) {
      ;((this.computed = e),
        (this.version = 0),
        (this.activeLink = void 0),
        (this.subs = void 0),
        (this.map = void 0),
        (this.key = void 0),
        (this.sc = 0),
        (this.__v_skip = !0))
    }
    track(e) {
      if (!M || !Ze || M === this.computed) return
      let t = this.activeLink
      if (t === void 0 || t.sub !== M)
        ((t = this.activeLink = new rt(M, this)),
          M.deps
            ? ((t.prevDep = M.depsTail),
              (M.depsTail.nextDep = t),
              (M.depsTail = t))
            : (M.deps = M.depsTail = t),
          at(t))
      else if (t.version === -1 && ((t.version = this.version), t.nextDep)) {
        let e = t.nextDep
        ;((e.prevDep = t.prevDep),
          t.prevDep && (t.prevDep.nextDep = e),
          (t.prevDep = M.depsTail),
          (t.nextDep = void 0),
          (M.depsTail.nextDep = t),
          (M.depsTail = t),
          M.deps === t && (M.deps = e))
      }
      return t
    }
    trigger(e) {
      ;(this.version++, nt++, this.notify(e))
    }
    notify(e) {
      Ue()
      try {
        for (let e = this.subs; e; e = e.prevSub)
          e.sub.notify() && e.sub.dep.notify()
      } finally {
        We()
      }
    }
  }
function at(e) {
  if ((e.dep.sc++, e.sub.flags & 4)) {
    let t = e.dep.computed
    if (t && !e.dep.subs) {
      t.flags |= 20
      for (let e = t.deps; e; e = e.nextDep) at(e)
    }
    let n = e.dep.subs
    ;(n !== e && ((e.prevSub = n), n && (n.nextSub = e)), (e.dep.subs = e))
  }
}
var ot = new WeakMap(),
  st = Symbol(``),
  ct = Symbol(``),
  lt = Symbol(``)
function N(e, t, n) {
  if (Ze && M) {
    let t = ot.get(e)
    t || ot.set(e, (t = new Map()))
    let r = t.get(n)
    ;(r || (t.set(n, (r = new it())), (r.map = t), (r.key = n)), r.track())
  }
}
function ut(e, t, n, r, i, a) {
  let o = ot.get(e)
  if (!o) {
    nt++
    return
  }
  let s = (e) => {
    e && e.trigger()
  }
  if ((Ue(), t === `clear`)) o.forEach(s)
  else {
    let i = m(e),
      a = i && E(n)
    if (i && n === `length`) {
      let e = Number(r)
      o.forEach((t, n) => {
        ;(n === `length` || n === lt || (!x(n) && n >= e)) && s(t)
      })
    } else
      switch (
        ((n !== void 0 || o.has(void 0)) && s(o.get(n)), a && s(o.get(lt)), t)
      ) {
        case `add`:
          i ? a && s(o.get(`length`)) : (s(o.get(st)), h(e) && s(o.get(ct)))
          break
        case `delete`:
          i || (s(o.get(st)), h(e) && s(o.get(ct)))
          break
        case `set`:
          h(e) && s(o.get(st))
      }
  }
  We()
}
function dt(e, t) {
  let n = ot.get(e)
  return n && n.get(t)
}
function ft(e) {
  let t = F(e)
  return t === e || (N(t, `iterate`, lt), P(e))
    ? t
    : Zt(e)
      ? Xt(e)
        ? t.map((e) => en(I(e)))
        : t.map(en)
      : t.map(I)
}
function pt(e) {
  return (N((e = F(e)), `iterate`, lt), e)
}
function mt(e, t) {
  return Zt(e) ? en(Xt(e) ? I(t) : t) : I(t)
}
var ht = {
  __proto__: null,
  [Symbol.iterator]() {
    return gt(this, Symbol.iterator, (e) => mt(this, e))
  },
  concat(...e) {
    return ft(this).concat(...e.map((e) => (m(e) ? ft(e) : e)))
  },
  entries() {
    return gt(this, `entries`, (e) => ((e[1] = mt(this, e[1])), e))
  },
  every(e, t) {
    return yt(this, `every`, e, t, void 0, arguments)
  },
  filter(e, t) {
    return yt(this, `filter`, e, t, (e) => e.map((e) => mt(this, e)), arguments)
  },
  find(e, t) {
    return yt(this, `find`, e, t, (e) => mt(this, e), arguments)
  },
  findIndex(e, t) {
    return yt(this, `findIndex`, e, t, void 0, arguments)
  },
  findLast(e, t) {
    return yt(this, `findLast`, e, t, (e) => mt(this, e), arguments)
  },
  findLastIndex(e, t) {
    return yt(this, `findLastIndex`, e, t, void 0, arguments)
  },
  forEach(e, t) {
    return yt(this, `forEach`, e, t, void 0, arguments)
  },
  includes(...e) {
    return xt(this, `includes`, e)
  },
  indexOf(...e) {
    return xt(this, `indexOf`, e)
  },
  join(e) {
    return ft(this).join(e)
  },
  lastIndexOf(...e) {
    return xt(this, `lastIndexOf`, e)
  },
  map(e, t) {
    return yt(this, `map`, e, t, void 0, arguments)
  },
  pop() {
    return St(this, `pop`)
  },
  push(...e) {
    return St(this, `push`, e)
  },
  reduce(e, ...t) {
    return bt(this, `reduce`, e, t)
  },
  reduceRight(e, ...t) {
    return bt(this, `reduceRight`, e, t)
  },
  shift() {
    return St(this, `shift`)
  },
  some(e, t) {
    return yt(this, `some`, e, t, void 0, arguments)
  },
  splice(...e) {
    return St(this, `splice`, e)
  },
  toReversed() {
    return ft(this).toReversed()
  },
  toSorted(e) {
    return ft(this).toSorted(e)
  },
  toSpliced(...e) {
    return ft(this).toSpliced(...e)
  },
  unshift(...e) {
    return St(this, `unshift`, e)
  },
  values() {
    return gt(this, `values`, (e) => mt(this, e))
  },
}
function gt(e, t, n) {
  let r = pt(e),
    i = r[t],
    a = i.call(r)
  if (r !== e && !P(e)) {
    if (a[Symbol.toStringTag] === `Array Iterator`) {
      let e = Object.create(Object.getPrototypeOf(a))
      return (
        (e.next = () => _t(a.next(), n)),
        i !== vt[t] &&
          Object.defineProperties(e, {
            return: {
              get() {
                let e = a.return
                return typeof e == `function` ? e.bind(a) : e
              },
            },
            throw: {
              get() {
                let e = a.throw
                return typeof e == `function` ? e.bind(a) : e
              },
            },
          }),
        e
      )
    }
    ;((a._next = a.next), (a.next = () => _t(a._next(), n)))
  }
  return a
}
function _t(e, t) {
  return (e.done || (e.value = t(e.value)), e)
}
var vt = Array.prototype
function yt(e, t, n, r, i, a) {
  let o = pt(e),
    s = o !== e && !P(e),
    c = o[t]
  if (c !== vt[t]) {
    let t = c.apply(e, a)
    return s ? I(t) : t
  }
  let l = n
  o !== e &&
    (s
      ? (l = function (t, r) {
          return n.call(this, mt(e, t), r, e)
        })
      : n.length > 2 &&
        (l = function (t, r) {
          return n.call(this, t, r, e)
        }))
  let u = c.call(o, l, r)
  return s && i ? i(u) : u
}
function bt(e, t, n, r) {
  let i = pt(e),
    a = i !== e && !P(e),
    o = n,
    s = !1
  i !== e &&
    (a
      ? ((s = r.length === 0),
        (o = function (t, r, i) {
          return (
            s && ((s = !1), (t = mt(e, t))),
            n.call(this, t, mt(e, r), i, e)
          )
        }))
      : n.length > 3 &&
        (o = function (t, r, i) {
          return n.call(this, t, r, i, e)
        }))
  let c = i[t](o, ...r)
  return s ? mt(e, c) : c
}
function xt(e, t, n) {
  let r = F(e)
  N(r, `iterate`, lt)
  let i = r[t](...n)
  return (i === -1 || i === !1) && Qt(n[0]) ? ((n[0] = F(n[0])), r[t](...n)) : i
}
function St(e, t, n = []) {
  ;($e(), Ue())
  let r = F(e)[t].apply(e, n)
  return (We(), et(), r)
}
var Ct = r(`__proto__,__v_isRef,__isVue`),
  wt = new Set(
    Object.getOwnPropertyNames(Symbol)
      .filter((e) => e !== `arguments` && e !== `caller`)
      .map((e) => Symbol[e])
      .filter(x),
  )
function Tt(e) {
  x(e) || (e = String(e))
  let t = F(this)
  return (N(t, `has`, e), t.hasOwnProperty(e))
}
var Et = class {
    constructor(e = !1, t = !1) {
      ;((this._isReadonly = e), (this._isShallow = t))
    }
    get(e, t, n) {
      if (t === `__v_skip`) return e.__v_skip
      let r = this._isReadonly,
        i = this._isShallow
      if (t === `__v_isReactive`) return !r
      if (t === `__v_isReadonly`) return r
      if (t === `__v_isShallow`) return i
      if (t === `__v_raw`)
        return n === (r ? (i ? Wt : Ut) : i ? Ht : Vt).get(e) ||
          Object.getPrototypeOf(e) === Object.getPrototypeOf(n)
          ? e
          : void 0
      let a = m(e)
      if (!r) {
        let e
        if (a && (e = ht[t])) return e
        if (t === `hasOwnProperty`) return Tt
      }
      let o = Reflect.get(e, t, L(e) ? e : n)
      if ((x(t) ? wt.has(t) : Ct(t)) || (r || N(e, `get`, t), i)) return o
      if (L(o)) {
        let e = a && E(t) ? o : o.value
        return r && S(e) ? Jt(e) : e
      }
      return S(o) ? (r ? Jt(o) : Kt(o)) : o
    }
  },
  Dt = class extends Et {
    constructor(e = !1) {
      super(!1, e)
    }
    set(e, t, n, r) {
      let i = e[t],
        a = m(e) && E(t)
      if (!this._isShallow) {
        let e = Zt(i)
        if ((!P(n) && !Zt(n) && ((i = F(i)), (n = F(n))), !a && L(i) && !L(n)))
          return (e || (i.value = n), !0)
      }
      let o = a ? Number(t) < e.length : p(e, t),
        s = Reflect.set(e, t, n, L(e) ? e : r)
      return (
        e === F(r) &&
          s &&
          (o ? k(n, i) && ut(e, `set`, t, n, i) : ut(e, `add`, t, n)),
        s
      )
    }
    deleteProperty(e, t) {
      let n = p(e, t),
        r = e[t],
        i = Reflect.deleteProperty(e, t)
      return (i && n && ut(e, `delete`, t, void 0, r), i)
    }
    has(e, t) {
      let n = Reflect.has(e, t)
      return ((x(t) && wt.has(t)) || N(e, `has`, t), n)
    }
    ownKeys(e) {
      return (N(e, `iterate`, m(e) ? `length` : st), Reflect.ownKeys(e))
    }
  },
  Ot = class extends Et {
    constructor(e = !1) {
      super(!0, e)
    }
    set(e, t) {
      return !0
    }
    deleteProperty(e, t) {
      return !0
    }
  },
  kt = new Dt(),
  At = new Ot(),
  jt = new Dt(!0),
  Mt = (e) => e,
  Nt = (e) => Reflect.getPrototypeOf(e)
function Pt(e, t, n) {
  return function (...r) {
    let i = this.__v_raw,
      a = F(i),
      o = h(a),
      s = e === `entries` || (e === Symbol.iterator && o),
      c = e === `keys` && o,
      l = i[e](...r),
      d = n ? Mt : t ? en : I
    return (
      !t && N(a, `iterate`, c ? ct : st),
      u(Object.create(l), {
        next() {
          let { value: e, done: t } = l.next()
          return t
            ? { value: e, done: t }
            : { value: s ? [d(e[0]), d(e[1])] : d(e), done: t }
        },
      })
    )
  }
}
function Ft(e) {
  return function (...t) {
    return e === `delete` ? !1 : e === `clear` ? void 0 : this
  }
}
function It(e, t) {
  let n = {
    get(n) {
      let r = this.__v_raw,
        i = F(r),
        a = F(n)
      e || (k(n, a) && N(i, `get`, n), N(i, `get`, a))
      let { has: o } = Nt(i),
        s = t ? Mt : e ? en : I
      if (o.call(i, n)) return s(r.get(n))
      if (o.call(i, a)) return s(r.get(a))
      r !== i && r.get(n)
    },
    get size() {
      let t = this.__v_raw
      return (!e && N(F(t), `iterate`, st), t.size)
    },
    has(t) {
      let n = this.__v_raw,
        r = F(n),
        i = F(t)
      return (
        e || (k(t, i) && N(r, `has`, t), N(r, `has`, i)),
        t === i ? n.has(t) : n.has(t) || n.has(i)
      )
    },
    forEach(n, r) {
      let i = this,
        a = i.__v_raw,
        o = F(a),
        s = t ? Mt : e ? en : I
      return (
        !e && N(o, `iterate`, st),
        a.forEach((e, t) => n.call(r, s(e), s(t), i))
      )
    },
  }
  return (
    u(
      n,
      e
        ? {
            add: Ft(`add`),
            set: Ft(`set`),
            delete: Ft(`delete`),
            clear: Ft(`clear`),
          }
        : {
            add(e) {
              let n = F(this),
                r = Nt(n),
                i = F(e),
                a = !t && !P(e) && !Zt(e) ? i : e
              return (
                r.has.call(n, a) ||
                  (k(e, a) && r.has.call(n, e)) ||
                  (k(i, a) && r.has.call(n, i)) ||
                  (n.add(a), ut(n, `add`, a, a)),
                this
              )
            },
            set(e, n) {
              t || P(n) || Zt(n) || (n = F(n))
              let r = F(this),
                { has: i, get: a } = Nt(r),
                o = i.call(r, e)
              o ||= ((e = F(e)), i.call(r, e))
              let s = a.call(r, e)
              return (
                r.set(e, n),
                o ? k(n, s) && ut(r, `set`, e, n, s) : ut(r, `add`, e, n),
                this
              )
            },
            delete(e) {
              let t = F(this),
                { has: n, get: r } = Nt(t),
                i = n.call(t, e)
              i ||= ((e = F(e)), n.call(t, e))
              let a = r ? r.call(t, e) : void 0,
                o = t.delete(e)
              return (i && ut(t, `delete`, e, void 0, a), o)
            },
            clear() {
              let e = F(this),
                t = e.size !== 0,
                n = e.clear()
              return (t && ut(e, `clear`, void 0, void 0, void 0), n)
            },
          },
    ),
    [`keys`, `values`, `entries`, Symbol.iterator].forEach((r) => {
      n[r] = Pt(r, e, t)
    }),
    n
  )
}
function Lt(e, t) {
  let n = It(e, t)
  return (r, i, a) =>
    i === `__v_isReactive`
      ? !e
      : i === `__v_isReadonly`
        ? e
        : i === `__v_isShallow`
          ? t
          : i === `__v_raw`
            ? r
            : Reflect.get(p(n, i) && i in r ? n : r, i, a)
}
var Rt = { get: Lt(!1, !1) },
  zt = { get: Lt(!1, !0) },
  Bt = { get: Lt(!0, !1) },
  Vt = new WeakMap(),
  Ht = new WeakMap(),
  Ut = new WeakMap(),
  Wt = new WeakMap()
function Gt(e) {
  switch (e) {
    case `Object`:
    case `Array`:
      return 1
    case `Map`:
    case `Set`:
    case `WeakMap`:
    case `WeakSet`:
      return 2
    default:
      return 0
  }
}
function Kt(e) {
  return Zt(e) ? e : Yt(e, !1, kt, Rt, Vt)
}
function qt(e) {
  return Yt(e, !1, jt, zt, Ht)
}
function Jt(e) {
  return Yt(e, !0, At, Bt, Ut)
}
function Yt(e, t, n, r, i) {
  if (
    !S(e) ||
    (e.__v_raw && !(t && e.__v_isReactive)) ||
    e.__v_skip ||
    !Object.isExtensible(e)
  )
    return e
  let a = i.get(e)
  if (a) return a
  let o = Gt(ee(e))
  if (o === 0) return e
  let s = new Proxy(e, o === 2 ? r : n)
  return (i.set(e, s), s)
}
function Xt(e) {
  return Zt(e) ? Xt(e.__v_raw) : !!(e && e.__v_isReactive)
}
function Zt(e) {
  return !!(e && e.__v_isReadonly)
}
function P(e) {
  return !!(e && e.__v_isShallow)
}
function Qt(e) {
  return e ? !!e.__v_raw : !1
}
function F(e) {
  let t = e && e.__v_raw
  return t ? F(t) : e
}
function $t(e) {
  return (
    !p(e, `__v_skip`) && Object.isExtensible(e) && ue(e, `__v_skip`, !0),
    e
  )
}
var I = (e) => (S(e) ? Kt(e) : e),
  en = (e) => (S(e) ? Jt(e) : e)
function L(e) {
  return e ? e.__v_isRef === !0 : !1
}
function tn(e) {
  return rn(e, !1)
}
function nn(e) {
  return rn(e, !0)
}
function rn(e, t) {
  return L(e) ? e : new an(e, t)
}
var an = class {
  constructor(e, t) {
    ;((this.dep = new it()),
      (this.__v_isRef = !0),
      (this.__v_isShallow = !1),
      (this._rawValue = t ? e : F(e)),
      (this._value = t ? e : I(e)),
      (this.__v_isShallow = t))
  }
  get value() {
    return (this.dep.track(), this._value)
  }
  set value(e) {
    let t = this._rawValue,
      n = this.__v_isShallow || P(e) || Zt(e)
    ;((e = n ? e : F(e)),
      k(e, t) &&
        ((this._rawValue = e),
        (this._value = n ? e : I(e)),
        this.dep.trigger()))
  }
}
function on(e) {
  e.dep && e.dep.trigger()
}
function R(e) {
  return L(e) ? e.value : e
}
var sn = {
  get: (e, t, n) => (t === `__v_raw` ? e : R(Reflect.get(e, t, n))),
  set: (e, t, n, r) => {
    let i = e[t]
    return L(i) && !L(n) ? ((i.value = n), !0) : Reflect.set(e, t, n, r)
  },
}
function cn(e) {
  return Xt(e) ? e : new Proxy(e, sn)
}
function ln(e) {
  let t = m(e) ? Array(e.length) : {}
  for (let n in e) t[n] = dn(e, n)
  return t
}
var un = class {
  constructor(e, t, n) {
    ;((this._object = e),
      (this._defaultValue = n),
      (this.__v_isRef = !0),
      (this._value = void 0),
      (this._key = x(t) ? t : String(t)),
      (this._raw = F(e)))
    let r = !0,
      i = e
    if (!m(e) || x(this._key) || !E(this._key))
      do r = !Qt(i) || P(i)
      while (r && (i = i.__v_raw))
    this._shallow = r
  }
  get value() {
    let e = this._object[this._key]
    return (
      this._shallow && (e = R(e)),
      (this._value = e === void 0 ? this._defaultValue : e)
    )
  }
  set value(e) {
    if (this._shallow && L(this._raw[this._key])) {
      let t = this._object[this._key]
      if (L(t)) {
        t.value = e
        return
      }
    }
    this._object[this._key] = e
  }
  get dep() {
    return dt(this._raw, this._key)
  }
}
function dn(e, t, n) {
  return new un(e, t, n)
}
var fn = class {
  constructor(e, t, n) {
    ;((this.fn = e),
      (this.setter = t),
      (this._value = void 0),
      (this.dep = new it(this)),
      (this.__v_isRef = !0),
      (this.deps = void 0),
      (this.depsTail = void 0),
      (this.flags = 16),
      (this.globalVersion = nt - 1),
      (this.next = void 0),
      (this.effect = this),
      (this.__v_isReadonly = !t),
      (this.isSSR = n))
  }
  notify() {
    if (((this.flags |= 16), !(this.flags & 8) && M !== this))
      return (He(this, !0), !0)
  }
  get value() {
    let e = this.dep.track()
    return (Je(this), e && (e.version = this.dep.version), this._value)
  }
  set value(e) {
    this.setter && this.setter(e)
  }
}
function pn(e, t, n = !1) {
  let r, i
  return (y(e) ? (r = e) : ((r = e.get), (i = e.set)), new fn(r, i, n))
}
var mn = {},
  hn = new WeakMap(),
  gn = void 0
function _n(e, t = !1, n = gn) {
  if (n) {
    let t = hn.get(n)
    ;(t || hn.set(n, (t = [])), t.push(e))
  }
}
function vn(e, t, n = i) {
  let {
      immediate: r,
      deep: a,
      once: s,
      scheduler: c,
      augmentJob: l,
      call: u,
    } = n,
    f = (e) => (a ? e : P(e) || a === !1 || a === 0 ? yn(e, 1) : yn(e)),
    p,
    h,
    g,
    v,
    b = !1,
    x = !1
  if (
    (L(e)
      ? ((h = () => e.value), (b = P(e)))
      : Xt(e)
        ? ((h = () => f(e)), (b = !0))
        : m(e)
          ? ((x = !0),
            (b = e.some((e) => Xt(e) || P(e))),
            (h = () =>
              e.map((e) => {
                if (L(e)) return e.value
                if (Xt(e)) return f(e)
                if (y(e)) return u ? u(e, 2) : e()
              })))
          : (h = y(e)
              ? t
                ? u
                  ? () => u(e, 2)
                  : e
                : () => {
                    if (g) {
                      $e()
                      try {
                        g()
                      } finally {
                        et()
                      }
                    }
                    let t = gn
                    gn = p
                    try {
                      return u ? u(e, 3, [v]) : e(v)
                    } finally {
                      gn = t
                    }
                  }
              : o),
    t && a)
  ) {
    let e = h,
      t = a === !0 ? 1 / 0 : a
    h = () => yn(e(), t)
  }
  let S = Fe(),
    C = () => {
      ;(p.stop(), S && S.active && d(S.effects, p))
    }
  if (s && t) {
    let e = t
    t = (...t) => {
      try {
        return e(...t)
      } finally {
        C()
      }
    }
  }
  let w = x ? Array(e.length).fill(mn) : mn,
    T = (e) => {
      if (p.flags & 1 && (p.dirty || e)) {
        if (t) {
          let n = p.run()
          if (e || a || b || (x ? n.some((e, t) => k(e, w[t])) : k(n, w))) {
            let e = gn
            $e()
            try {
              ;(g && g(), (gn = p))
              let e = [n, w === mn ? void 0 : x && w[0] === mn ? [] : w, v]
              ;((w = n), u ? u(t, 3, e) : t(...e))
            } finally {
              ;((gn = e), et())
            }
          }
        } else p.run()
      }
    }
  return (
    l && l(T),
    (p = new Re(h)),
    (p.scheduler = c ? () => c(T, !1) : T),
    (v = (e) => _n(e, !1, p)),
    (g = p.onStop =
      () => {
        let e = hn.get(p)
        if (e) {
          if (u) u(e, 4)
          else for (let t of e) t()
          hn.delete(p)
        }
      }),
    t ? (r ? T(!0) : (w = p.run())) : c ? c(T.bind(null, !0), !0) : p.run(),
    (C.pause = p.pause.bind(p)),
    (C.resume = p.resume.bind(p)),
    (C.stop = C),
    C
  )
}
function yn(e, t = 1 / 0, n) {
  if (
    t <= 0 ||
    !S(e) ||
    e.__v_skip ||
    ((n ||= new Map()), (n.get(e) || 0) >= t)
  )
    return e
  if ((n.set(e, t), t--, L(e))) yn(e.value, t, n)
  else if (m(e)) for (let r = 0; r < e.length; r++) yn(e[r], t, n)
  else if (g(e) || h(e))
    e.forEach((e) => {
      yn(e, t, n)
    })
  else if (te(e)) {
    for (let r in e) yn(e[r], t, n)
    for (let r of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, r) && yn(e[r], t, n)
  }
  return e
}
function bn(e, t, n, r) {
  try {
    return r ? e(...r) : e()
  } catch (e) {
    xn(e, t, n)
  }
}
function z(e, t, n, r) {
  if (y(e)) {
    let i = bn(e, t, n, r)
    return (
      i &&
        C(i) &&
        i.catch((e) => {
          xn(e, t, n, void 0, !0)
        }),
      i
    )
  }
  if (m(e)) {
    let i = []
    for (let a = 0; a < e.length; a++) i.push(z(e[a], t, n, r))
    return i
  }
}
function xn(e, t, n, r = !0, a = !1) {
  let o = t ? t.vnode : null,
    { errorHandler: s, throwUnhandledErrorInProduction: c } =
      (t && t.appContext.config) || i
  if (t) {
    let r = t.parent,
      i = t.proxy,
      o = `https://vuejs.org/error-reference/#runtime-${n}`
    for (; r;) {
      let t = r.ec
      if (t && !r.isUnmounted && (!a || r.scope.active)) {
        for (let n = 0; n < t.length; n++) if (t[n](e, i, o) === !1) return
      }
      r = r.parent
    }
    if (s) {
      ;($e(), bn(s, null, 10, [e, i, o]), et())
      return
    }
  }
  Sn(e, n, o, r, c)
}
function Sn(e, t, n, r = !0, i = !1) {
  if (i) throw e
  console.error(e)
}
var B = [],
  Cn = -1,
  wn = [],
  Tn = null,
  En = 0,
  Dn = Promise.resolve(),
  On = null
function kn(e) {
  let t = On || Dn
  return e ? t.then(this ? e.bind(this) : e) : t
}
function An(e) {
  let t = Cn + 1,
    n = B.length
  for (; t < n;) {
    let r = (t + n) >>> 1,
      i = B[r],
      a = Rn(i)
    a < e || (a === e && i.flags & 2) ? (t = r + 1) : (n = r)
  }
  return t
}
function jn(e) {
  if (!(e.flags & 1)) {
    let t = Rn(e),
      n = B[B.length - 1]
    ;(!n || (!(e.flags & 2) && t >= Rn(n)) ? B.push(e) : B.splice(An(t), 0, e),
      (e.flags |= 1),
      Mn())
  }
}
function Mn() {
  On ||= Dn.then(zn)
}
function Nn(e) {
  if (!m(e))
    Tn && e.id === -1
      ? Tn.splice(En + 1, 0, e)
      : e.flags & 1 || (wn.push(e), (e.flags |= 1))
  else for (let t = 0; t < e.length; t++) wn.push(e[t])
  Mn()
}
function Pn(e, t, n, r = Cn + 1) {
  for (; r < B.length; r++) {
    let n = B[r]
    if (n && n.flags & 2) {
      if ((e && n.id !== e.uid) || (t !== void 0 && !(n.id >= t))) continue
      ;(B.splice(r, 1),
        (r = e ? r - 1 : Cn),
        n.flags & 4 && (n.flags &= -2),
        n(),
        n.flags & 4 || (n.flags &= -2))
    }
  }
}
function Fn(e, t, n = 0) {
  if (wn.length) {
    let e = wn,
      r = 0
    if (t) {
      e = []
      for (let i = 0; i < wn.length; i++) {
        let a = wn[i]
        ;(a.i === void 0 ? t.has(a) : !a.i || a.i.uid < n)
          ? (wn[r++] = a)
          : e.push(a)
      }
    }
    let i = [...new Set(e)].sort((e, t) => Rn(e) - Rn(t))
    if (((wn.length = r), Tn)) {
      for (let e = 0; e < i.length; e++) Tn.push(i[e])
      return
    }
    for (Tn = i, En = 0; En < Tn.length; En++) {
      let e = Tn[En]
      ;(e.flags & 4 && (e.flags &= -2), e.flags & 8 || e(), (e.flags &= -2))
    }
    ;((Tn = null), (En = 0))
  }
}
var In = !1
function Ln(e, t) {
  if (In) {
    e()
    return
  }
  let n = t === void 0 ? void 0 : new Set(wn)
  ;(e(), (In = !0))
  try {
    ;(Pn(void 0, t), Fn(void 0, n, t))
  } finally {
    In = !1
  }
}
var Rn = (e) => (e.id == null ? (e.flags & 2 ? -1 : 1 / 0) : e.id)
function zn(e) {
  try {
    for (Cn = 0; Cn < B.length; Cn++) {
      let e = B[Cn]
      e &&
        !(e.flags & 8) &&
        (e.flags & 4 && (e.flags &= -2),
        bn(e, e.i, e.i ? 15 : 14),
        e.flags & 4 || (e.flags &= -2))
    }
  } finally {
    for (; Cn < B.length; Cn++) {
      let e = B[Cn]
      e && (e.flags &= -2)
    }
    ;((Cn = -1),
      (B.length = 0),
      Fn(e),
      (On = null),
      (B.length || wn.length) && zn(e))
  }
}
var V = null,
  Bn = null
function Vn(e) {
  let t = V
  return ((V = e), (Bn = (e && e.type.__scopeId) || null), t)
}
function Hn(e, t = V, n) {
  if (!t || e._n) return e
  let r = (...n) => {
    r._d && ua(-1)
    let i = Vn(t),
      a = sa.length,
      o
    try {
      o = e(...n)
    } finally {
      for (let e = sa.length; e > a; e--) ca()
      ;(Vn(i), r._d && ua(1))
    }
    return o
  }
  return ((r._n = !0), (r._c = !0), (r._d = !0), r)
}
function Un(e, t, n, r) {
  let i = e
  if (r === `beforeMount`) e._mount = e
  else if (r === `beforeUpdate`) {
    let n = t && t._mount
    n && ((n._latest = e), (e._mount = n))
  } else if (r === `mounted`) {
    let t = e._latest
    ;((e._mount = e._latest = void 0), t && ((i = t), (t._mount = void 0)))
  }
  let a = i.dirs,
    o = t && t.dirs
  for (let s = 0; s < a.length; s++) {
    let c = a[s]
    o
      ? (c.oldValue = o[s].value)
      : r === `mounted` &&
        c.oldValue !== void 0 &&
        (c = u({}, c, { oldValue: void 0 }))
    let l = c.dir[r]
    l && ($e(), z(l, n, 8, [e.el, c, i, t]), et())
  }
}
function Wn(e, t) {
  if (Z) {
    let n = Z.provides,
      r = Z.parent && Z.parent.provides
    ;(r === n && (n = Z.provides = Object.create(r)), (n[e] = t))
  }
}
function Gn(e, t, n = !1) {
  let r = Na()
  if (r || mi) {
    let i = mi
      ? mi._context.provides
      : r
        ? r.parent == null || r.ce
          ? r.vnode.appContext && r.vnode.appContext.provides
          : r.parent.provides
        : void 0
    if (i && e in i) return i[e]
    if (arguments.length > 1) return n && y(t) ? t.call(r && r.proxy) : t
  }
}
function Kn() {
  return !!(Na() || mi)
}
var qn = Symbol.for(`v-scx`),
  Jn = () => Gn(qn)
function Yn(e, t, n) {
  return Xn(e, t, n)
}
function Xn(e, t, n = i) {
  let { immediate: r, deep: a, flush: s, once: c } = n,
    l = u({}, n),
    d = (t && r) || (!t && s !== `post`),
    f
  if (za) {
    if (s === `sync`) {
      let e = Jn()
      f = e.__watcherHandles ||= []
    } else if (!d) {
      let e = () => {}
      return ((e.stop = o), (e.resume = o), (e.pause = o), e)
    }
  }
  let p = Z
  l.call = (e, t, n) => z(e, p, t, n)
  let m = !1
  ;(s === `post`
    ? (l.scheduler = (e) => {
        ;((e.i = p), G(e, p && p.suspense))
      })
    : s !== `sync` &&
      ((m = !0),
      (l.scheduler = (e, t) => {
        t ? e() : jn(e)
      })),
    (l.augmentJob = (e) => {
      ;(t && (e.flags |= 4),
        m && ((e.flags |= 2), p && ((e.id = p.uid), (e.i = p))))
    }))
  let h = vn(e, t, l)
  return (za && (f ? f.push(h) : d && h()), h)
}
function Zn(e, t, n) {
  let r = this.proxy,
    i = b(e) ? (e.includes(`.`) ? Qn(r, e) : () => r[e]) : e.bind(r, r),
    a
  y(t) ? (a = t) : ((a = t.handler), (n = t))
  let o = Ia(this),
    s = Xn(i, a.bind(r), n)
  return (o(), s)
}
function Qn(e, t) {
  let n = t.split(`.`)
  return () => {
    let t = e
    for (let e = 0; e < n.length && t; e++) t = t[n[e]]
    return t
  }
}
var $n = Symbol(`_vte`),
  er = (e) => e.__isTeleport,
  H = Symbol(`_leaveCb`),
  tr = Symbol(`_enterCb`)
function nr() {
  let e = {
    isMounted: !1,
    isLeaving: !1,
    isUnmounting: !1,
    leavingVNodes: new Map(),
  }
  return (
    kr(() => {
      e.isMounted = !0
    }),
    Mr(() => {
      e.isUnmounting = !0
    }),
    e
  )
}
var U = [Function, Array],
  rr = {
    mode: String,
    appear: Boolean,
    persisted: Boolean,
    onBeforeEnter: U,
    onEnter: U,
    onAfterEnter: U,
    onEnterCancelled: U,
    onBeforeLeave: U,
    onLeave: U,
    onAfterLeave: U,
    onLeaveCancelled: U,
    onBeforeAppear: U,
    onAppear: U,
    onAfterAppear: U,
    onAppearCancelled: U,
  },
  ir = {
    name: `BaseTransition`,
    props: rr,
    setup(e, { slots: t }) {
      let n = Na(),
        r = nr()
      return () => {
        let i = t.default && fr(t.default(), !0),
          a = i && i.length ? ar(i) : n.subTree ? Ca() : void 0
        if (!a) return
        let o = F(e),
          { mode: s } = o
        if (r.isLeaving) return lr(a)
        let c = ur(a)
        if (!c) return lr(a)
        let l = cr(c, o, r, n)
        c.type !== q && dr(c, l)
        let u = n.subTree && ur(n.subTree)
        if (u && u.type !== q && !ha(u, c) && pr(n.subTree)) {
          let e = cr(u, o, r, n)
          if ((dr(u, e), s === `out-in` && c.type !== q))
            return (
              (r.isLeaving = !0),
              (e.afterLeave = () => {
                if (((r.isLeaving = !1), !(n.job.flags & 8))) {
                  if (n.effect.flags & 2) {
                    let e = () => {
                      n.job.flags & 8 || n.update()
                    }
                    ;((e.i = n), jn(e))
                  } else n.update()
                }
                ;(delete e.afterLeave, (u = void 0))
              }),
              lr(a)
            )
          s === `in-out` && c.type !== q
            ? (e.delayLeave = (e, t, n) => {
                let i = sr(r, u)
                ;((i[String(u.key)] = u),
                  (e[H] = () => {
                    ;(t(), (e[H] = void 0), delete l.delayedLeave, (u = void 0))
                  }),
                  (l.delayedLeave = () => {
                    ;(n(), delete l.delayedLeave, (u = void 0))
                  }))
              })
            : (u = void 0)
        } else u &&= void 0
        return a
      }
    },
  }
function ar(e) {
  let t = e[0]
  if (e.length > 1) {
    for (let n of e)
      if (n.type !== q) {
        t = n
        break
      }
  }
  return t
}
var or = ir
function sr(e, t) {
  let { leavingVNodes: n } = e,
    r = n.get(t.type)
  return (r || ((r = Object.create(null)), n.set(t.type, r)), r)
}
function cr(e, t, n, r) {
  let {
      appear: i,
      mode: a,
      persisted: o = !1,
      onBeforeEnter: s,
      onEnter: c,
      onAfterEnter: l,
      onEnterCancelled: u,
      onBeforeLeave: d,
      onLeave: f,
      onAfterLeave: p,
      onLeaveCancelled: h,
      onBeforeAppear: g,
      onAppear: v,
      onAfterAppear: y,
      onAppearCancelled: b,
    } = t,
    x = String(e.key),
    S = sr(n, e),
    C = (e, t) => {
      e && z(e, r, 9, t)
    },
    w = (e, t) => {
      let n = t[1]
      ;(C(e, t),
        m(e) ? e.every((e) => e.length <= 1) && n() : e.length <= 1 && n())
    },
    T = {
      mode: a,
      persisted: o,
      beforeEnter(t) {
        let r = s
        if (!n.isMounted) {
          if (i) r = g || s
          else return
        }
        t[H] && t[H](!0)
        let a = S[x]
        if (a && ha(e, a)) {
          let e = a.el[H]
          if (!e) {
            let t = pr(a)
            e = t && t.el[H]
          }
          e && e()
        }
        C(r, [t])
      },
      enter(e) {
        if (e[H]) {
          T.delayedLeave && T.delayedLeave()
          return
        }
        let t = c,
          r = l,
          a = u
        if (!n.isMounted) {
          if (i) ((t = v || c), (r = y || l), (a = b || u))
          else return
        }
        let o = !1
        e[tr] = (t) => {
          o ||
            ((o = !0),
            C(t ? a : r, [e]),
            T.delayedLeave && T.delayedLeave(),
            (e[tr] = void 0))
        }
        let s = e[tr].bind(null, !1)
        t ? w(t, [e, s]) : s()
      },
      leave(t, r) {
        let i = String(e.key)
        if ((t[tr] && t[tr](!0), n.isUnmounting)) return r()
        C(d, [t])
        let a = !1
        t[H] = (n) => {
          a ||
            ((a = !0),
            r(),
            C(n ? h : p, [t]),
            (t[H] = void 0),
            S[i] === e && delete S[i])
        }
        let o = t[H].bind(null, !1)
        ;((S[i] = e), f ? w(f, [t, o]) : o())
      },
      clone(e) {
        let i = cr(e, t, n, r)
        return (
          (i.afterLeave = () => {
            T.afterLeave && T.afterLeave()
          }),
          (i.delayLeave = (e, t, n) => {
            T.delayLeave ? T.delayLeave(e, t, n) : n()
          }),
          (i.delayedLeave = () => {
            T.delayedLeave && T.delayedLeave()
          }),
          i
        )
      },
    }
  return T
}
function lr(e) {
  if (xr(e)) return ((e = xa(e)), (e.children = null), e)
}
function ur(e) {
  if (!xr(e)) return er(e.type) && e.children ? ar(e.children) : e
  if (e.component) return e.component.subTree
  let { shapeFlag: t, children: n } = e
  if (n) {
    if (t & 16) return n[0]
    if (t & 32 && y(n.default)) return n.default()
  }
}
function dr(e, t) {
  if (e.shapeFlag & 6 && e.component) {
    e.transition = t
    let n = e.component.subTree
    dr((er(n.type) && ur(n)) || n, t)
  } else if (e.shapeFlag & 128) {
    let n = e.suspense
    if (n) {
      let e = n.isHydrating ? n.pendingBranch : n.activeBranch
      e && dr(e, t.clone(e))
    } else
      ((e.ssContent.transition = t.clone(e.ssContent)),
        (e.ssFallback.transition = t.clone(e.ssFallback)))
  } else if (((e.transition = t), e.type === K && m(e.children))) {
    let n = xi(e.children, !1)
    n && dr(n, t)
  }
}
function fr(e, t = !1, n) {
  let r = [],
    i = 0
  for (let a = 0; a < e.length; a++) {
    let o = e[a],
      s = n == null ? o.key : String(n) + String(o.key == null ? a : o.key)
    o.type === K
      ? (o.patchFlag & 128 && i++, (r = r.concat(fr(o.children, t, s))))
      : (t || o.type !== q) && r.push(s == null ? o : xa(o, { key: s }))
  }
  if (i > 1) for (let e = 0; e < r.length; e++) r[e].patchFlag = -2
  return r
}
function pr(e) {
  if (e.component) return pr(e.component.subTree)
  if (e.type === K) {
    let t = m(e.children) && xi(e.children, !1)
    return t ? pr(t) : void 0
  }
  if (e.type !== q) return e
}
function mr(e, t) {
  return y(e) ? u({ name: e.name }, t, { setup: e }) : e
}
function hr(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + `-`, 0, 0]
}
function gr(e, t) {
  let n
  return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable)
}
var _r = new WeakMap()
function vr(e, t, n, r, a = !1) {
  if (m(e)) {
    e.forEach((e, i) => vr(e, t && (m(t) ? t[i] : t), n, r, a))
    return
  }
  if (br(r) && !a) {
    r.shapeFlag & 512 &&
      r.type.__asyncResolved &&
      r.component.subTree.component &&
      vr(e, t, n, r.component.subTree)
    return
  }
  let o = r.shapeFlag & 4 ? qa(r.component) : r.el,
    c = a ? null : o,
    { i: l, r: u } = e,
    f = t && t.r,
    h = l.refs === i ? (l.refs = {}) : l.refs,
    g = l.setupState,
    v = F(g),
    x = g === i ? s : (e) => !gr(h, e) && p(v, e),
    S = (e, t) => !(t && gr(h, t))
  if (f != null && f !== u) {
    if ((yr(t), b(f))) ((h[f] = null), x(f) && (g[f] = null))
    else if (L(f)) {
      let e = t
      ;(S(f, e.k) && (f.value = null), e.k && (h[e.k] = null))
    }
  }
  if (y(u)) bn(u, l, 12, [c, h])
  else {
    let t = b(u),
      r = L(u)
    if (t || r) {
      let i = () => {
        if (e.f) {
          let n = t ? (x(u) ? g[u] : h[u]) : S(u) || !e.k ? u.value : h[e.k]
          if (a) m(n) && d(n, o)
          else if (m(n)) n.includes(o) || n.push(o)
          else if (t) ((h[u] = [o]), x(u) && (g[u] = h[u]))
          else {
            let t = [o]
            ;(S(u, e.k) && (u.value = t), e.k && (h[e.k] = t))
          }
        } else
          t
            ? ((h[u] = c), x(u) && (g[u] = c))
            : r && (S(u, e.k) && (u.value = c), e.k && (h[e.k] = c))
      }
      if (c) {
        let t = () => {
          ;(i(), _r.delete(e))
        }
        ;((t.id = -1), _r.set(e, t), G(t, n))
      } else (yr(e), i())
    }
  }
}
function yr(e) {
  let t = _r.get(e)
  t && ((t.flags |= 8), _r.delete(e))
}
;(me().requestIdleCallback, me().cancelIdleCallback)
var br = (e) => !!e.type.__asyncLoader,
  xr = (e) => e.type.__isKeepAlive
function Sr(e, t) {
  wr(e, `a`, t)
}
function Cr(e, t) {
  wr(e, `da`, t)
}
function wr(e, t, n = Z) {
  let r = (e.__wdc ||= () => {
    let t = n
    for (; t;) {
      if (t.isDeactivated) return
      t = t.parent
    }
    return e()
  })
  if ((Er(t, r, n), n)) {
    let e = n.parent
    for (; e && e.parent;)
      (xr(e.parent.vnode) && Tr(r, t, n, e), (e = e.parent))
  }
}
function Tr(e, t, n, r) {
  let i = Er(t, e, r, !0),
    a = Er(`um`, () => d(r[t], i), n)
  a.flags = 16
}
function Er(e, t, n = Z, r = !1) {
  if (n) {
    let i = n[e] || (n[e] = []),
      a = (t.__weh ||= (...r) => {
        $e()
        let i = Ia(n),
          a = z(t, n, e, r)
        return (i(), et(), a)
      })
    return (r ? i.unshift(a) : i.push(a), a)
  }
}
var Dr =
    (e) =>
    (t, n = Z) => {
      ;(za && e !== `sp`) || Er(e, (...e) => t(...e), n)
    },
  Or = Dr(`bm`),
  kr = Dr(`m`),
  Ar = Dr(`bu`),
  jr = Dr(`u`),
  Mr = Dr(`bum`),
  Nr = Dr(`um`),
  Pr = Dr(`sp`),
  Fr = Dr(`rtg`),
  Ir = Dr(`rtc`)
function Lr(e, t = Z) {
  Er(`ec`, e, t)
}
var Rr = `components`
function zr(e, t) {
  return Vr(Rr, e, !0, t) || e
}
var Br = Symbol.for(`v-ndc`)
function Vr(e, t, n = !0, r = !1) {
  let i = V || Z
  if (i) {
    let n = i.type
    if (e === Rr) {
      let e = Ja(n, !1)
      if (e && (e === t || e === D(t) || e === O(D(t)))) return n
    }
    let a = Hr(i[e] || n[e], t) || Hr(i.appContext[e], t)
    return !a && r ? n : a
  }
}
function Hr(e, t) {
  return e && (e[t] || e[D(t)] || e[O(D(t))])
}
function Ur(e, t, n, r) {
  let i,
    a = n && n[r],
    o = m(e)
  if (o || b(e)) {
    let n = o && Xt(e),
      r = !1,
      s = !1
    ;(n && ((r = !P(e)), (s = Zt(e)), (e = pt(e))), (i = Array(e.length)))
    for (let n = 0, o = e.length; n < o; n++)
      i[n] = t(r ? (s ? en(I(e[n])) : I(e[n])) : e[n], n, void 0, a && a[n])
  } else if (typeof e == `number`) {
    if (!Number.isInteger(e) || e < 0) i = []
    else {
      i = Array(e)
      for (let n = 0; n < e; n++) i[n] = t(n + 1, n, void 0, a && a[n])
    }
  } else if (S(e)) {
    if (e[Symbol.iterator])
      i = Array.from(e, (e, n) => t(e, n, void 0, a && a[n]))
    else {
      let n = Object.keys(e)
      i = Array(n.length)
      for (let r = 0, o = n.length; r < o; r++) {
        let o = n[r]
        i[r] = t(e[o], o, r, a && a[r])
      }
    }
  } else i = []
  return (n && (n[r] = i), i)
}
function Wr(e, t, n, r, i, a) {
  if (((n ??= {}), V.ce || (V.parent && br(V.parent) && V.parent.ce))) {
    let e = a != null && n.key == null ? u({}, n, { key: a }) : n,
      i = Object.keys(e).length > 0
    return (
      t !== 'default' && (e.name = t),
      Y(),
      pa(K, null, [X(`slot`, e, r && r())], i ? -2 : 64)
    )
  }
  let o = e[t]
  o && o._c && (o._d = !1)
  let s = sa.length
  Y()
  let c
  try {
    let i = o && Gr(o(n)),
      s = n.key || a || (i && i.key)
    c = pa(
      K,
      { key: (s && !x(s) ? s : `_${t}`) + (!i && r ? `_fb` : ``) },
      i || (r ? r() : []),
      i && e._ === 1 ? 64 : -2,
    )
  } catch (e) {
    for (let e = sa.length; e > s; e--) ca()
    throw e
  } finally {
    o && o._c && (o._d = !0)
  }
  return (!i && c.scopeId && (c.slotScopeIds = [c.scopeId + `-s`]), c)
}
function Gr(e) {
  return e.some(
    (e) => !ma(e) || !(e.type === q || (e.type === K && !Gr(e.children))),
  )
    ? e
    : null
}
var Kr = (e) => (e ? (Ra(e) ? qa(e) : Kr(e.parent)) : null),
  qr = u(Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => Kr(e.parent),
    $root: (e) => Kr(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => ni(e),
    $forceUpdate: (e) =>
      (e.f ||= () => {
        jn(e.update)
      }),
    $nextTick: (e) => (e.n ||= kn.bind(e.proxy)),
    $watch: (e) => Zn.bind(e),
  }),
  Jr = (e, t) => e !== i && !e.__isScriptSetup && p(e, t),
  Yr = {
    get({ _: e }, t) {
      if (t === `__v_skip`) return !0
      let {
        ctx: n,
        setupState: r,
        data: a,
        props: o,
        accessCache: s,
        type: c,
        appContext: l,
      } = e
      if (t[0] !== `$`) {
        let e = s[t]
        if (e !== void 0)
          switch (e) {
            case 1:
              return r[t]
            case 2:
              return a[t]
            case 4:
              return n[t]
            case 3:
              return o[t]
          }
        else if (Jr(r, t)) return ((s[t] = 1), r[t])
        else if (a !== i && p(a, t)) return ((s[t] = 2), a[t])
        else if (p(o, t)) return ((s[t] = 3), o[t])
        else if (n !== i && p(n, t)) return ((s[t] = 4), n[t])
        else Zr && (s[t] = 0)
      }
      let u = qr[t],
        d,
        f
      if (u) return (t === `$attrs` && N(e.attrs, `get`, ``), u(e))
      if ((d = c.__cssModules) && (d = d[t])) return d
      if (n !== i && p(n, t)) return ((s[t] = 4), n[t])
      if (((f = l.config.globalProperties), p(f, t))) return f[t]
    },
    set({ _: e }, t, n) {
      let { data: r, setupState: a, ctx: o } = e
      return Jr(a, t)
        ? ((a[t] = n), !0)
        : r !== i && p(r, t)
          ? ((r[t] = n), !0)
          : p(e.props, t) || (t[0] === `$` && t.slice(1) in e)
            ? !1
            : ((o[t] = n), !0)
    },
    has(
      {
        _: {
          data: e,
          setupState: t,
          accessCache: n,
          ctx: r,
          appContext: a,
          props: o,
          type: s,
        },
      },
      c,
    ) {
      let l
      return !!(
        n[c] ||
        (e !== i && c[0] !== `$` && p(e, c)) ||
        Jr(t, c) ||
        p(o, c) ||
        p(r, c) ||
        p(qr, c) ||
        p(a.config.globalProperties, c) ||
        ((l = s.__cssModules) && l[c])
      )
    },
    defineProperty(e, t, n) {
      return (
        n.get == null
          ? p(n, `value`) && this.set(e, t, n.value, null)
          : (e._.accessCache[t] = 0),
        Reflect.defineProperty(e, t, n)
      )
    },
  }
function Xr(e) {
  return m(e) ? e.reduce((e, t) => ((e[t] = null), e), {}) : e
}
var Zr = !0
function Qr(e) {
  let t = ni(e),
    n = e.proxy,
    r = e.ctx
  ;((Zr = !1), t.beforeCreate && ei(t.beforeCreate, e, `bc`))
  let {
    data: i,
    computed: a,
    methods: s,
    watch: c,
    provide: l,
    inject: u,
    created: d,
    beforeMount: f,
    mounted: p,
    beforeUpdate: h,
    updated: g,
    activated: v,
    deactivated: b,
    beforeDestroy: x,
    beforeUnmount: C,
    destroyed: w,
    unmounted: T,
    render: ee,
    renderTracked: te,
    renderTriggered: E,
    errorCaptured: ne,
    serverPrefetch: re,
    expose: ie,
    inheritAttrs: ae,
    components: D,
    directives: oe,
    filters: se,
  } = t
  if ((u && $r(u, r, null), s))
    for (let e in s) {
      let t = s[e]
      y(t) && (r[e] = t.bind(n))
    }
  if (i) {
    let t = i.call(n, n)
    S(t) && (e.data = Kt(t))
  }
  if (((Zr = !0), a))
    for (let e in a) {
      let t = a[e],
        i = Q({
          get: y(t) ? t.bind(n, n) : y(t.get) ? t.get.bind(n, n) : o,
          set: !y(t) && y(t.set) ? t.set.bind(n) : o,
        })
      Object.defineProperty(r, e, {
        enumerable: !0,
        configurable: !0,
        get: () => i.value,
        set: (e) => (i.value = e),
      })
    }
  if (c) for (let e in c) ti(c[e], r, n, e)
  if (l) {
    let e = y(l) ? l.call(n) : l
    Reflect.ownKeys(e).forEach((t) => {
      Wn(t, e[t])
    })
  }
  d && ei(d, e, `c`)
  function O(e, t) {
    m(t) ? t.forEach((t) => e(t.bind(n))) : t && e(t.bind(n))
  }
  if (
    (O(Or, f),
    O(kr, p),
    O(Ar, h),
    O(jr, g),
    O(Sr, v),
    O(Cr, b),
    O(Lr, ne),
    O(Ir, te),
    O(Fr, E),
    O(Mr, C),
    O(Nr, T),
    O(Pr, re),
    m(ie))
  ) {
    if (ie.length) {
      let t = (e.exposed ||= {})
      ie.forEach((e) => {
        Object.defineProperty(t, e, {
          get: () => n[e],
          set: (t) => (n[e] = t),
          enumerable: !0,
        })
      })
    } else e.exposed ||= {}
  }
  ;(ee && e.render === o && (e.render = ee),
    ae != null && (e.inheritAttrs = ae),
    D && (e.components = D),
    oe && (e.directives = oe),
    re && hr(e))
}
function $r(e, t, n = o) {
  m(e) && (e = si(e))
  for (let n in e) {
    let r = e[n],
      i
    ;((i = S(r)
      ? `default` in r
        ? Gn(r.from || n, r.default, !0)
        : Gn(r.from || n)
      : Gn(r)),
      L(i)
        ? Object.defineProperty(t, n, {
            enumerable: !0,
            configurable: !0,
            get: () => i.value,
            set: (e) => (i.value = e),
          })
        : (t[n] = i))
  }
}
function ei(e, t, n) {
  z(m(e) ? e.map((e) => e.bind(t.proxy)) : e.bind(t.proxy), t, n)
}
function ti(e, t, n, r) {
  let i = r.includes(`.`) ? Qn(n, r) : () => n[r]
  if (b(e)) {
    let n = t[e]
    y(n) && Yn(i, n)
  } else if (y(e)) Yn(i, e.bind(n))
  else if (S(e)) {
    if (m(e)) e.forEach((e) => ti(e, t, n, r))
    else {
      let r = y(e.handler) ? e.handler.bind(n) : t[e.handler]
      y(r) && Yn(i, r, e)
    }
  }
}
function ni(e) {
  let t = e.type,
    { mixins: n, extends: r } = t,
    {
      mixins: i,
      optionsCache: a,
      config: { optionMergeStrategies: o },
    } = e.appContext,
    s = a.get(t),
    c
  return (
    s
      ? (c = s)
      : !i.length && !n && !r
        ? (c = t)
        : ((c = {}),
          i.length && i.forEach((e) => ri(c, e, o, !0)),
          ri(c, t, o)),
    S(t) && a.set(t, c),
    c
  )
}
function ri(e, t, n, r = !1) {
  let { mixins: i, extends: a } = t
  ;(a && ri(e, a, n, !0), i && i.forEach((t) => ri(e, t, n, !0)))
  for (let i in t)
    if (!(r && i === `expose`)) {
      let r = ii[i] || (n && n[i])
      e[i] = r ? r(e[i], t[i]) : t[i]
    }
  return e
}
var ii = {
  data: ai,
  props: li,
  emits: li,
  methods: ci,
  computed: ci,
  beforeCreate: W,
  created: W,
  beforeMount: W,
  mounted: W,
  beforeUpdate: W,
  updated: W,
  beforeDestroy: W,
  beforeUnmount: W,
  destroyed: W,
  unmounted: W,
  activated: W,
  deactivated: W,
  errorCaptured: W,
  serverPrefetch: W,
  components: ci,
  directives: ci,
  watch: ui,
  provide: ai,
  inject: oi,
}
function ai(e, t) {
  return t
    ? e
      ? function () {
          return u(y(e) ? e.call(this, this) : e, y(t) ? t.call(this, this) : t)
        }
      : t
    : e
}
function oi(e, t) {
  return ci(si(e), si(t))
}
function si(e) {
  if (m(e)) {
    let t = {}
    for (let n = 0; n < e.length; n++) t[e[n]] = e[n]
    return t
  }
  return e
}
function W(e, t) {
  return e ? [...new Set([].concat(e, t))] : t
}
function ci(e, t) {
  return e ? u(Object.create(null), e, t) : t
}
function li(e, t) {
  return e
    ? m(e) && m(t)
      ? [...new Set([...e, ...t])]
      : u(Object.create(null), Xr(e), Xr(t ?? {}))
    : t
}
function ui(e, t) {
  if (!e) return t
  if (!t) return e
  let n = u(Object.create(null), e)
  for (let r in t) n[r] = W(e[r], t[r])
  return n
}
function di() {
  return {
    app: null,
    config: {
      isNativeTag: s,
      performance: !1,
      globalProperties: {},
      optionMergeStrategies: {},
      errorHandler: void 0,
      warnHandler: void 0,
      compilerOptions: {},
    },
    mixins: [],
    components: {},
    directives: {},
    provides: Object.create(null),
    optionsCache: new WeakMap(),
    propsCache: new WeakMap(),
    emitsCache: new WeakMap(),
  }
}
var fi = 0
function pi(e, t) {
  return function (n, r = null) {
    ;(y(n) || (n = u({}, n)), r != null && !S(r) && (r = null))
    let i = di(),
      a = new WeakSet(),
      o = [],
      s = !1,
      c = (i.app = {
        _uid: fi++,
        _component: n,
        _props: r,
        _container: null,
        _context: i,
        _instance: null,
        version: Za,
        get config() {
          return i.config
        },
        set config(e) {},
        use(e, ...t) {
          return (
            a.has(e) ||
              (e && y(e.install)
                ? (a.add(e), e.install(c, ...t))
                : y(e) && (a.add(e), e(c, ...t))),
            c
          )
        },
        mixin(e) {
          return (i.mixins.includes(e) || i.mixins.push(e), c)
        },
        component(e, t) {
          return t ? ((i.components[e] = t), c) : i.components[e]
        },
        directive(e, t) {
          return t ? ((i.directives[e] = t), c) : i.directives[e]
        },
        mount(a, o, l) {
          if (!s) {
            let u = c._ceVNode || X(n, r)
            return (
              (u.appContext = i),
              l === !0 ? (l = `svg`) : l === !1 && (l = void 0),
              o && t ? t(u, a) : e(u, a, l),
              (s = !0),
              (c._container = a),
              (a.__vue_app__ = c),
              qa(u.component)
            )
          }
        },
        onUnmount(e) {
          o.push(e)
        },
        unmount() {
          s &&
            (z(o, c._instance, 16),
            e(null, c._container),
            delete c._container.__vue_app__)
        },
        provide(e, t) {
          return ((i.provides[e] = t), c)
        },
        runWithContext(e) {
          let t = mi
          mi = c
          try {
            return e()
          } finally {
            mi = t
          }
        },
      })
    return c
  }
}
var mi = null,
  hi = (e, t) =>
    t === `modelValue` || t === `model-value`
      ? e.modelModifiers
      : e[`${t}Modifiers`] || e[`${D(t)}Modifiers`] || e[`${se(t)}Modifiers`]
function gi(e, t, ...n) {
  if (e.isUnmounted) return
  let r = e.vnode.props || i,
    a = n,
    o = t.startsWith(`update:`),
    s = o && hi(r, t.slice(7))
  s &&
    (s.trim && (a = n.map((e) => (b(e) ? e.trim() : e))),
    s.number && (a = a.map(de)))
  let c,
    l = r[(c = ce(t))] || r[(c = ce(D(t)))]
  ;(!l && o && (l = r[(c = ce(se(t)))]), l && z(l, e, 6, a))
  let u = r[c + `Once`]
  if (u) {
    if (!e.emitted) e.emitted = {}
    else if (e.emitted[c]) return
    ;((e.emitted[c] = !0), z(u, e, 6, a))
  }
}
var _i = new WeakMap()
function vi(e, t, n = !1) {
  let r = n ? _i : t.emitsCache,
    i = r.get(e)
  if (i !== void 0) return i
  let a = e.emits,
    o = {},
    s = !1
  if (!y(e)) {
    let r = (e) => {
      let n = vi(e, t, !0)
      n && ((s = !0), u(o, n))
    }
    ;(!n && t.mixins.length && t.mixins.forEach(r),
      e.extends && r(e.extends),
      e.mixins && e.mixins.forEach(r))
  }
  return !a && !s
    ? (S(e) && r.set(e, null), null)
    : (m(a) ? a.forEach((e) => (o[e] = null)) : u(o, a), S(e) && r.set(e, o), o)
}
function yi(e, t) {
  return !e || !c(t)
    ? !1
    : ((t = t.slice(2)),
      (t = t === `Once` ? t : t.replace(/Once$/, ``)),
      p(e, t[0].toLowerCase() + t.slice(1)) || p(e, se(t)) || p(e, t))
}
function bi(e) {
  let {
      type: t,
      vnode: n,
      proxy: r,
      withProxy: i,
      propsOptions: [a],
      slots: o,
      attrs: s,
      emit: c,
      render: u,
      renderCache: d,
      props: f,
      data: p,
      setupState: m,
      ctx: h,
      inheritAttrs: g,
    } = e,
    v = Vn(e),
    y,
    b
  try {
    if (n.shapeFlag & 4) {
      let e = i || r,
        t = e
      ;((y = wa(u.call(t, e, d, f, m, p, h))), (b = s))
    } else {
      let e = t
      ;((y = wa(
        e.length > 1 ? e(f, { attrs: s, slots: o, emit: c }) : e(f, null),
      )),
        (b = t.props ? s : Si(s)))
    }
  } catch (t) {
    ;((sa.length = 0), xn(t, e, 1), (y = X(q)))
  }
  let x = y
  if (b && g !== !1) {
    let e = Object.keys(b),
      { shapeFlag: t } = x
    e.length &&
      t & 7 &&
      (a && e.some(l) && (b = Ci(b, a)), (x = xa(x, b, !1, !0)))
  }
  return (
    n.dirs &&
      ((x = xa(x, null, !1, !0)),
      (x.dirs = x.dirs ? x.dirs.concat(n.dirs) : n.dirs)),
    n.transition && dr((er(x.type) && ur(x)) || x, n.transition),
    (y = x),
    Vn(v),
    y
  )
}
function xi(e, t = !0) {
  let n
  for (let t = 0; t < e.length; t++) {
    let r = e[t]
    if (ma(r)) {
      if (r.type !== q || r.children === `v-if`) {
        if (n) return
        n = r
      }
    } else return
  }
  return n
}
var Si = (e) => {
    let t
    for (let n in e)
      (n === `class` || n === `style` || c(n)) && ((t ||= {})[n] = e[n])
    return t
  },
  Ci = (e, t) => {
    let n = {}
    for (let r in e) (l(r) && r.slice(9) in t) || (n[r] = e[r])
    return n
  }
function wi(e, t, n) {
  let { props: r, children: i, component: a } = e,
    { props: o, children: s, patchFlag: c } = t,
    l = a.emitsOptions
  if (t.dirs || t.transition) return !0
  if (n && c >= 0) {
    if (c & 1024) return !0
    if (c & 16) return r ? Ti(r, o, l) : !!o
    if (c & 8) {
      let e = t.dynamicProps
      for (let t = 0; t < e.length; t++) {
        let n = e[t]
        if (Ei(o, r, n) && !yi(l, n)) return !0
      }
    }
  } else
    return (i || s) && (!s || !s.$stable)
      ? !0
      : r === o
        ? !1
        : r
          ? !o || Ti(r, o, l)
          : !!o
  return !1
}
function Ti(e, t, n) {
  let r = Object.keys(t)
  if (r.length !== Object.keys(e).length) return !0
  for (let i = 0; i < r.length; i++) {
    let a = r[i]
    if (!p(e, a) || (Ei(t, e, a) && !yi(n, a))) return !0
  }
  return !1
}
function Ei(e, t, n) {
  let r = e[n],
    i = t[n]
  return n === `style` && S(r) && S(i) ? !De(r, i) : r !== i
}
function Di({ vnode: e, parent: t, suspense: n }, r) {
  for (; t;) {
    let n = t.subTree
    if (
      (n.suspense &&
        n.suspense.activeBranch === e &&
        ((n.suspense.vnode.el = n.el = r), (e = n)),
      n === e)
    )
      (((e = t.vnode).el = r), (t = t.parent))
    else break
  }
  n && n.activeBranch === e && (n.vnode.el = r)
}
var Oi = {},
  ki = () => Object.create(Oi),
  Ai = (e) => Object.getPrototypeOf(e) === Oi
function ji(e, t, n, r = !1) {
  let i = {},
    a = ki()
  ;((e.propsDefaults = Object.create(null)), Ni(e, t, i, a))
  for (let t in e.propsOptions[0]) t in i || (i[t] = void 0)
  ;((e.props = n ? (r ? i : qt(i)) : e.type.props ? i : a), (e.attrs = a))
}
function Mi(e, t, n, r) {
  let {
      props: i,
      attrs: a,
      vnode: { patchFlag: o },
    } = e,
    s = F(i),
    [c] = e.propsOptions,
    l = !1
  if ((r || o > 0) && !(o & 16)) {
    if (o & 8) {
      let n = e.vnode.dynamicProps
      for (let r = 0; r < n.length; r++) {
        let o = n[r]
        if (yi(e.emitsOptions, o)) continue
        let u = t[o]
        if (c) {
          if (p(a, o)) u !== a[o] && ((a[o] = u), (l = !0))
          else {
            let t = D(o)
            i[t] = Pi(c, s, t, u, e, !1)
          }
        } else u !== a[o] && ((a[o] = u), (l = !0))
      }
    }
  } else {
    Ni(e, t, i, a) && (l = !0)
    let r
    for (let a in s)
      (t && (p(t, a) || ((r = se(a)) !== a && p(t, r)))) ||
        (c
          ? n &&
            (n[a] !== void 0 || n[r] !== void 0) &&
            (i[a] = Pi(c, s, a, void 0, e, !0))
          : delete i[a])
    if (a !== s) for (let e in a) (t && p(t, e)) || (delete a[e], (l = !0))
  }
  l && ut(e.attrs, `set`, ``)
}
function Ni(e, t, n, r) {
  let [a, o] = e.propsOptions,
    s = !1,
    c
  if (t)
    for (let i in t) {
      if (ne(i)) continue
      let l = t[i],
        u
      a && p(a, (u = D(i)))
        ? !o || !o.includes(u)
          ? (n[u] = l)
          : ((c ||= {})[u] = l)
        : yi(e.emitsOptions, i) ||
          (i in r && l === r[i]) ||
          ((r[i] = l), (s = !0))
    }
  if (o) {
    let t = F(n),
      r = c || i
    for (let i = 0; i < o.length; i++) {
      let s = o[i]
      n[s] = Pi(a, t, s, r[s], e, !p(r, s))
    }
  }
  return s
}
function Pi(e, t, n, r, i, a) {
  let o = e[n]
  if (o != null) {
    let e = p(o, `default`)
    if (e && r === void 0) {
      let e = o.default
      if (o.type !== Function && !o.skipFactory && y(e)) {
        let { propsDefaults: a } = i
        if (n in a) r = a[n]
        else {
          let o = Ia(i)
          ;((r = a[n] = e.call(null, t)), o())
        }
      } else r = e
      i.ce && i.ce._setProp(n, r)
    }
    o[0] && (a && !e ? (r = !1) : o[1] && (r === `` || r === se(n)) && (r = !0))
  }
  return r
}
var Fi = new WeakMap()
function Ii(e, t, n = !1) {
  let r = n ? Fi : t.propsCache,
    o = r.get(e)
  if (o) return o
  let s = e.props,
    c = {},
    l = [],
    d = !1
  if (!y(e)) {
    let r = (e) => {
      d = !0
      let [n, r] = Ii(e, t, !0)
      ;(u(c, n), r && l.push(...r))
    }
    ;(!n && t.mixins.length && t.mixins.forEach(r),
      e.extends && r(e.extends),
      e.mixins && e.mixins.forEach(r))
  }
  if (!s && !d) return (S(e) && r.set(e, a), a)
  if (m(s))
    for (let e = 0; e < s.length; e++) {
      let t = D(s[e])
      Li(t) && (c[t] = i)
    }
  else if (s)
    for (let e in s) {
      let t = D(e)
      if (Li(t)) {
        let n = s[e],
          r = (c[t] = m(n) || y(n) ? { type: n } : u({}, n)),
          i = r.type,
          a = !1,
          o = !0
        if (m(i))
          for (let e = 0; e < i.length; ++e) {
            let t = i[e],
              n = y(t) && t.name
            if (n === `Boolean`) {
              a = !0
              break
            }
            n === `String` && (o = !1)
          }
        else a = y(i) && i.name === `Boolean`
        ;((r[0] = a), (r[1] = o), (a || p(r, `default`)) && l.push(t))
      }
    }
  let f = [c, l]
  return (S(e) && r.set(e, f), f)
}
function Li(e) {
  return e[0] !== `$` && !ne(e)
}
var Ri = (e) => e === `_` || e === `_ctx` || e === `$stable`,
  zi = (e) => (m(e) ? e.map(wa) : [wa(e)]),
  Bi = (e, t, n) => {
    if (t._n) return t
    let r = Hn((...e) => zi(t(...e)), n)
    return ((r._c = !1), r)
  },
  Vi = (e, t, n) => {
    let r = e._ctx
    for (let n in e) {
      if (Ri(n)) continue
      let i = e[n]
      if (y(i)) t[n] = Bi(n, i, r)
      else if (i != null) {
        let e = zi(i)
        t[n] = () => e
      }
    }
  },
  Hi = (e, t) => {
    let n = zi(t)
    e.slots.default = () => n
  },
  Ui = (e, t, n) => {
    for (let r in t) (n || !Ri(r)) && (e[r] = t[r])
  },
  Wi = (e, t, n) => {
    let r = (e.slots = ki())
    if (e.vnode.shapeFlag & 32) {
      let e = t._
      e ? (Ui(r, t, n), n && ue(r, `_`, e, !0)) : Vi(t, r)
    } else t && Hi(e, t)
  },
  Gi = (e, t, n) => {
    let { vnode: r, slots: a } = e,
      o = !0,
      s = i
    if (r.shapeFlag & 32) {
      let e = t._
      ;(e
        ? n && e === 1
          ? (o = !1)
          : Ui(a, t, n)
        : ((o = !t.$stable), Vi(t, a)),
        (s = t))
    } else t && (Hi(e, t), (s = { default: 1 }))
    if (o) for (let e in a) !Ri(e) && s[e] == null && delete a[e]
  },
  G = ia
function Ki(e) {
  return qi(e)
}
function qi(e, t) {
  let n = me()
  n.__VUE__ = !0
  let {
      insert: r,
      remove: s,
      patchProp: c,
      createElement: l,
      createText: u,
      createComment: d,
      setText: f,
      setElementText: p,
      parentNode: m,
      nextSibling: h,
      setScopeId: g = o,
      insertStaticContent: v,
    } = e,
    y = (
      e,
      t,
      n,
      r = null,
      i = null,
      o = null,
      s = void 0,
      c = null,
      l = !!t.dynamicChildren,
    ) => {
      if (e === t) return
      ;(e && !ha(e, t) && ((r = ye(e)), A(e, i, o, !0), (e = null)),
        t.patchFlag === -2 && ((l = !1), (t.dynamicChildren = null)),
        t.dynamicChildren &&
          e &&
          e.dynamicChildren &&
          e.dynamicChildren.hasOnce &&
          (t.dynamicChildren === a && (t.dynamicChildren = []),
          (t.dynamicChildren.hasOnce = !0)))
      let { type: u, ref: d, shapeFlag: f } = t
      switch (u) {
        case aa:
          b(e, t, n, r)
          break
        case q:
          x(e, t, n, r)
          break
        case oa:
          e ?? S(t, n, r, s)
          break
        case K:
          D(e, t, n, r, i, o, s, c, l)
          break
        default:
          f & 1
            ? T(e, t, n, r, i, o, s, c, l)
            : f & 6
              ? oe(e, t, n, r, i, o, s, c, l)
              : (f & 64 || f & 128) && u.process(e, t, n, r, i, o, s, c, l, xe)
      }
      d != null && i
        ? vr(d, e && e.ref, o, t || e, !t)
        : d == null && e && e.ref != null && vr(e.ref, null, o, e, !0)
    },
    b = (e, t, n, i) => {
      if (e == null) r((t.el = u(t.children)), n, i)
      else {
        let n = (t.el = e.el)
        t.children !== e.children && f(n, t.children)
      }
    },
    x = (e, t, n, i) => {
      e == null ? r((t.el = d(t.children || ``)), n, i) : (t.el = e.el)
    },
    S = (e, t, n, r) => {
      ;[e.el, e.anchor] = v(e.children, t, n, r, e.el, e.anchor)
    },
    C = ({ el: e, anchor: t }, n, i) => {
      let a
      for (; e && e !== t;) ((a = h(e)), r(e, n, i), (e = a))
      r(t, n, i)
    },
    w = ({ el: e, anchor: t }) => {
      let n
      for (; e && e !== t;) ((n = h(e)), s(e), (e = n))
      s(t)
    },
    T = (e, t, n, r, i, a, o, s, c) => {
      if (
        (t.type === `svg` ? (o = `svg`) : t.type === `math` && (o = `mathml`),
        e == null)
      )
        ee(t, n, r, i, a, o, s, c)
      else {
        let n = e.el && e.el._isVueCE ? e.el : null
        try {
          ;(n && n._beginPatch(), re(e, t, i, a, o, s, c))
        } finally {
          n && n._endPatch()
        }
      }
    },
    ee = (e, t, n, i, a, o, s, u) => {
      let d,
        f,
        { props: m, shapeFlag: h, transition: g, dirs: v } = e
      if (
        ((d = e.el = l(e.type, o, m && m.is, m)),
        h & 8
          ? p(d, e.children)
          : h & 16 && E(e.children, d, null, i, a, Ji(e, o), s, u),
        v && Un(e, null, i, `created`),
        te(d, e, e.scopeId, s, i),
        m)
      ) {
        for (let e in m) e !== `value` && !ne(e) && c(d, e, null, m[e], o, i)
        ;(`value` in m && c(d, `value`, null, m.value, o),
          (f = m.onVnodeBeforeMount) && Oa(f, i, e))
      }
      v && Un(e, null, i, `beforeMount`)
      let y = Xi(a, g)
      ;(y ? g.beforeEnter(d) : g && !g.persisted && (d[ra] = !0),
        r(d, t, n),
        ((f = m && m.onVnodeMounted) || y || v) &&
          G(() => {
            try {
              ;(f && Oa(f, i, e),
                y && g.enter(d),
                v && Un(e, null, i, `mounted`))
            } finally {
            }
          }, a))
    },
    te = (e, t, n, r, i) => {
      if ((n && g(e, n), r)) for (let t = 0; t < r.length; t++) g(e, r[t])
      if (i) {
        let n = i.subTree
        if (
          t === n ||
          (na(n.type) && (n.ssContent === t || n.ssFallback === t))
        ) {
          let t = i.vnode
          te(e, t, t.scopeId, t.slotScopeIds, i.parent)
        }
      }
    },
    E = (e, t, n, r, i, a, o, s, c = 0) => {
      for (let l = c; l < e.length; l++) {
        let c = (e[l] = s ? Ta(e[l]) : wa(e[l]))
        y(null, c, t, n, r, i, a, o, s)
      }
    },
    re = (e, t, n, r, a, o, s) => {
      let l = (t.el = e.el),
        { patchFlag: u, dynamicChildren: d, dirs: f } = t
      u |= e.patchFlag & 16
      let m = e.props || i,
        h = t.props || i,
        g
      if (
        (n && Yi(n, !1),
        (g = h.onVnodeBeforeUpdate) && Oa(g, n, t, e),
        f && Un(t, e, n, `beforeUpdate`),
        n && Yi(n, !0),
        d &&
          (!e.dynamicChildren || e.dynamicChildren.length !== d.length) &&
          ((u = 0), (s = !1), (d = null)),
        ((m.innerHTML && h.innerHTML == null) ||
          (m.textContent && h.textContent == null)) &&
          p(l, ``),
        d
          ? ie(e.dynamicChildren, d, l, n, r, Ji(t, a), o)
          : s || ue(e, t, l, null, n, r, Ji(t, a), o, !1),
        u > 0)
      ) {
        if (u & 16) ae(l, m, h, n, a)
        else if (
          (u & 2 && m.class !== h.class && c(l, `class`, null, h.class, a),
          u & 4 && c(l, `style`, m.style, h.style, a),
          u & 8)
        ) {
          let e = t.dynamicProps
          for (let t = 0; t < e.length; t++) {
            let r = e[t],
              i = m[r],
              o = h[r]
            ;(o !== i || r === `value`) && c(l, r, i, o, a, n)
          }
        }
        u & 1 && e.children !== t.children && p(l, t.children)
      } else !s && d == null && ae(l, m, h, n, a)
      ;((g = h.onVnodeUpdated) || f) &&
        G(() => {
          ;(g && Oa(g, n, t, e), f && Un(t, e, n, `updated`))
        }, r)
    },
    ie = (e, t, n, r, i, a, o) => {
      for (let s = 0; s < t.length; s++) {
        let c = e[s],
          l = t[s],
          u = c.el || ta(c),
          d = u && (c.type === K || !ha(c, l) || c.shapeFlag & 198) ? m(u) : n
        y(c, l, d, null, r, i, a, o, !0)
      }
    },
    ae = (e, t, n, r, a) => {
      if (t !== n) {
        if (t !== i)
          for (let i in t) !ne(i) && !(i in n) && c(e, i, t[i], null, a, r)
        for (let i in n) {
          if (ne(i)) continue
          let o = n[i],
            s = t[i]
          o !== s && i !== `value` && c(e, i, s, o, a, r)
        }
        ;`value` in n && c(e, `value`, t.value, n.value, a)
      }
    },
    D = (e, t, n, i, a, o, s, c, l) => {
      let d = (t.el = e ? e.el : u(``)),
        f = (t.anchor = e ? e.anchor : u(``)),
        { patchFlag: p, dynamicChildren: m, slotScopeIds: h } = t
      ;(h && (c = c ? c.concat(h) : h),
        e == null
          ? (r(d, n, i), r(f, n, i), E(t.children || [], n, f, a, o, s, c, l))
          : p > 0 &&
              p & 64 &&
              m &&
              e.dynamicChildren &&
              e.dynamicChildren.length === m.length
            ? (ie(e.dynamicChildren, m, n, a, o, s, c),
              (t.key != null || (a && t === a.subTree)) && Zi(e, t, !0))
            : ue(e, t, n, f, a, o, s, c, l))
    },
    oe = (e, t, n, r, i, a, o, s, c) => {
      ;((t.slotScopeIds = s),
        e == null
          ? t.shapeFlag & 512
            ? i.ctx.activate(t, n, r, o, c)
            : se(t, n, r, i, a, o, c)
          : O(e, t, c))
    },
    se = (e, t, n, r, i, a, o) => {
      let s = (e.component = Ma(e, r, i))
      if ((xr(e) && (s.ctx.renderer = xe), Ba(s, !1, o), s.asyncDep)) {
        if ((i && i.registerDep(s, ce, o, a), !e.el)) {
          let r = (s.subTree = X(q))
          ;(x(null, r, t, n), (e.placeholder = r.el))
        }
      } else ce(s, e, t, n, i, a, o)
    },
    O = (e, t, n) => {
      let r = (t.component = e.component)
      if (wi(e, t, n)) {
        if (r.asyncDep && !r.asyncResolved) {
          ;((t.el = e.el), (t.placeholder = e.placeholder), k(r, t, n))
          return
        }
        ;((r.next = t), r.update())
      } else ((t.el = e.el), (t.placeholder = e.placeholder), (r.vnode = t))
    },
    ce = (e, t, n, r, i, a, o) => {
      let s = () => {
        if (e.isMounted) {
          let { next: t, bu: n, u: r, parent: s, vnode: c } = e
          {
            let n = $i(e)
            if (n) {
              ;(t && ((t.el = c.el), k(e, t, o)),
                n.asyncDep.then(() => {
                  let t = () => {
                    e.job.flags & 8 || (i && i.pendingBranch ? G(t, i) : l())
                  }
                  ;((t.flags = 48), G(t, i))
                }))
              return
            }
          }
          let u = t,
            d
          ;(Yi(e, !1),
            t ? ((t.el = c.el), k(e, t, o)) : (t = c),
            n && le(n),
            (d = t.props && t.props.onVnodeBeforeUpdate) && Oa(d, s, t, c),
            Yi(e, !0))
          let f = bi(e),
            p = e.subTree
          ;((e.subTree = f),
            y(p, f, m(p.el || ta(p)), ye(p), e, i, a),
            (t.el = f.el),
            u === null && Di(e, f.el),
            r && G(r, i),
            (d = t.props && t.props.onVnodeUpdated) &&
              G(() => Oa(d, s, t, c), i))
        } else {
          let o,
            { el: s, props: c } = t,
            { bm: l, m: u, parent: d, root: f, type: p } = e,
            m = br(t)
          if (
            (Yi(e, !1),
            l && le(l),
            !m && (o = c && c.onVnodeBeforeMount) && Oa(o, d, t),
            Yi(e, !0),
            s && Ce)
          ) {
            let t = () => {
              ;((e.subTree = bi(e)), Ce(s, e.subTree, e, i, null))
            }
            m && p.__asyncHydrate ? p.__asyncHydrate(s, e, t) : t()
          } else {
            f.ce &&
              f.ce._hasShadowRoot() &&
              f.ce._injectChildStyle(p, e.parent ? e.parent.type : void 0)
            let o = (e.subTree = bi(e))
            ;(y(null, o, n, r, e, i, a), (t.el = o.el))
          }
          if ((u && G(u, i), !m && (o = c && c.onVnodeMounted))) {
            let e = t
            G(() => Oa(o, d, e), i)
          }
          ;((t.shapeFlag & 256 ||
            (d && br(d.vnode) && d.vnode.shapeFlag & 256)) &&
            e.a &&
            G(e.a, i),
            (e.isMounted = !0),
            (t = n = r = null))
        }
      }
      e.scope.on()
      let c = (e.effect = new Re(s))
      e.scope.off()
      let l = (e.update = c.run.bind(c)),
        u = (e.job = c.runIfDirty.bind(c))
      ;((u.i = e), (u.id = e.uid), (c.scheduler = () => jn(u)), Yi(e, !0), l())
    },
    k = (e, t, n) => {
      t.component = e
      let r = e.vnode.props
      ;((e.vnode = t),
        (e.next = null),
        Mi(e, t.props, r, n),
        Gi(e, t.children, n),
        $e(),
        Pn(e),
        et())
    },
    ue = (e, t, n, r, i, a, o, s, c = !1) => {
      let l = e && e.children,
        u = e ? e.shapeFlag : 0,
        d = t.children,
        { patchFlag: f, shapeFlag: m } = t
      if (f > 0) {
        if (f & 128) {
          fe(l, d, n, r, i, a, o, s, c)
          return
        }
        if (f & 256) {
          de(l, d, n, r, i, a, o, s, c)
          return
        }
      }
      m & 8
        ? (u & 16 && ve(l, i, a), d !== l && p(n, d))
        : u & 16
          ? m & 16
            ? fe(l, d, n, r, i, a, o, s, c)
            : ve(l, i, a, !0)
          : (u & 8 && p(n, ``), m & 16 && E(d, n, r, i, a, o, s, c))
    },
    de = (e, t, n, r, i, o, s, c, l) => {
      ;((e ||= a), (t ||= a))
      let u = e.length,
        d = t.length,
        f = Math.min(u, d),
        p = 0
      for (; p < f; p++) {
        let r = (t[p] = l ? Ta(t[p]) : wa(t[p]))
        y(e[p], r, n, null, i, o, s, c, l)
      }
      u > d ? ve(e, i, o, !0, !1, f) : E(t, n, r, i, o, s, c, l, f)
    },
    fe = (e, t, n, r, i, o, s, c, l) => {
      let u = 0,
        d = t.length,
        f = e.length - 1,
        p = d - 1
      for (; u <= f && u <= p;) {
        let r = e[u],
          a = (t[u] = l ? Ta(t[u]) : wa(t[u]))
        if (ha(r, a)) y(r, a, n, null, i, o, s, c, l)
        else break
        u++
      }
      for (; u <= f && u <= p;) {
        let r = e[f],
          a = (t[p] = l ? Ta(t[p]) : wa(t[p]))
        if (ha(r, a)) y(r, a, n, null, i, o, s, c, l)
        else break
        ;(f--, p--)
      }
      if (u > f) {
        if (u <= p) {
          let e = p + 1,
            a = e < d ? t[e].el : r
          for (; u <= p;)
            (y(null, (t[u] = l ? Ta(t[u]) : wa(t[u])), n, a, i, o, s, c, l),
              u++)
        }
      } else if (u > p) for (; u <= f;) (A(e[u], i, o, !0), u++)
      else {
        let m = u,
          h = u,
          g = new Map()
        for (u = h; u <= p; u++) {
          let e = (t[u] = l ? Ta(t[u]) : wa(t[u]))
          e.key != null && g.set(e.key, u)
        }
        let v,
          b = 0,
          x = p - h + 1,
          S = !1,
          C = 0,
          w = Array(x)
        for (u = 0; u < x; u++) w[u] = 0
        for (u = m; u <= f; u++) {
          let r = e[u]
          if (b >= x) {
            A(r, i, o, !0)
            continue
          }
          let a
          if (r.key != null) a = g.get(r.key)
          else
            for (v = h; v <= p; v++)
              if (w[v - h] === 0 && ha(r, t[v])) {
                a = v
                break
              }
          a === void 0
            ? A(r, i, o, !0)
            : ((w[a - h] = u + 1),
              a >= C ? (C = a) : (S = !0),
              y(r, t[a], n, null, i, o, s, c, l),
              b++)
        }
        let T = S ? Qi(w) : a
        for (v = T.length - 1, u = x - 1; u >= 0; u--) {
          let e = h + u,
            a = t[e],
            f = t[e + 1],
            p = e + 1 < d ? f.el || ta(f) : r
          w[u] === 0
            ? y(null, a, n, p, i, o, s, c, l)
            : S && (v < 0 || u !== T[v] ? pe(a, n, p, 2) : v--)
        }
      }
    },
    pe = (e, t, n, i, a = null) => {
      let { el: o, type: c, transition: l, children: u, shapeFlag: d } = e
      if (d & 6) pe(e.component.subTree, t, n, i)
      else if (d & 128) e.suspense.move(t, n, i)
      else if (d & 64) c.move(e, t, n, xe)
      else if (c === K) {
        r(o, t, n)
        for (let e = 0; e < u.length; e++) pe(u[e], t, n, i)
        r(e.anchor, t, n)
      } else if (c === oa) C(e, t, n)
      else if (i !== 2 && d & 1 && l) {
        if (i === 0)
          l.persisted && !o[H]
            ? r(o, t, n)
            : (l.beforeEnter(o), r(o, t, n), G(() => l.enter(o), a))
        else {
          let { leave: i, delayLeave: a, afterLeave: c } = l,
            u = () => {
              e.ctx.isUnmounted ? s(o) : r(o, t, n)
            },
            d = () => {
              let e = o._isLeaving || !!o[H]
              ;(o._isLeaving && o[H](!0),
                l.persisted && !e
                  ? u()
                  : i(o, () => {
                      ;(u(), c && c())
                    }))
            }
          a ? a(o, u, d) : d()
        }
      } else r(o, t, n)
    },
    A = (e, t, n, r = !1, i = !1) => {
      let {
        type: a,
        props: o,
        ref: s,
        children: c,
        dynamicChildren: l,
        shapeFlag: u,
        patchFlag: d,
        dirs: f,
        cacheIndex: p,
        memo: m,
      } = e
      if (
        ((d === -2 || (l && l.hasOnce)) && (i = !1),
        s != null && ($e(), vr(s, null, n, e, !0), et()),
        p == null || (e.ctx && e.ctx !== t) || (t.renderCache[p] = void 0),
        u & 256 && t.ctx.deactivate(e))
      )
        return
      let h = u & 1 && f,
        g = !br(e),
        v
      if ((g && (v = o && o.onVnodeBeforeUnmount) && Oa(v, t, e), u & 6))
        _e(e.component, n, r)
      else {
        if (u & 128) {
          e.suspense.unmount(n, r)
          return
        }
        ;(h && Un(e, null, t, `beforeUnmount`),
          u & 64
            ? e.type.remove(e, t, n, xe, r)
            : l && !l.hasOnce && (a !== K || (d > 0 && d & 64))
              ? ve(l, t, n, !1, !0)
              : ((a === K && d & 384) || (!i && u & 16)) && ve(c, t, n),
          r && he(e))
      }
      let y = m != null && p == null
      ;((g && (v = o && o.onVnodeUnmounted)) || h || y) &&
        G(() => {
          ;(v && Oa(v, t, e),
            h && Un(e, null, t, `unmounted`),
            y && (e.el = null))
        }, n)
    },
    he = (e) => {
      let { type: t, el: n, anchor: r, transition: i } = e,
        a = t === K
      if (a && !i) {
        ge(n, r)
        return
      }
      if (t === oa) {
        ;(w(e), i && !i.persisted && i.afterLeave && i.afterLeave())
        return
      }
      let o = a ? pr(e) : e,
        c = () => {
          ;(a ? m(n) && ge(n, r) : s(n),
            i && !i.persisted && i.afterLeave && i.afterLeave())
        }
      if (o && o.shapeFlag & 1 && i && !i.persisted) {
        let { leave: e, delayLeave: t } = i,
          n = o.el,
          r = () => e(n, c)
        t ? t(n, c, r) : r()
      } else c()
    },
    ge = (e, t) => {
      let n
      for (; e !== t;) ((n = h(e)), s(e), (e = n))
      s(t)
    },
    _e = (e, t, n) => {
      let { bum: r, scope: i, job: a, subTree: o, um: s, m: c, a: l } = e
      ;(ea(c),
        ea(l),
        r && le(r),
        i.stop(),
        a
          ? ((a.flags |= 8), A(o, e, t, n))
          : o && ((o.transition = e.vnode.transition), A(o, e, t, n)),
        s && G(s, t))
      let u = () => {
        e.isUnmounted = !0
      }
      ;((u.flags = 16), G(u, t))
    },
    ve = (e, t, n, r = !1, i = !1, a = 0) => {
      for (let o = a; o < e.length; o++) A(e[o], t, n, r, i)
    },
    ye = (e) => {
      if (e.shapeFlag & 6) return ye(e.component.subTree)
      if (e.shapeFlag & 128) return e.suspense.next()
      let t = h(e.anchor || e.el),
        n = t && t[$n]
      return n ? h(n) : t
    },
    be = (e, t, n) => {
      Ln(
        () => {
          ;(e == null
            ? t._vnode && A(t._vnode, null, null, !0)
            : y(t._vnode || null, e, t, null, null, null, n),
            (t._vnode = e))
        },
        e && t._vnode ? void 0 : e && e.component ? e.component.uid : ja(),
      )
    },
    xe = {
      p: y,
      um: A,
      m: pe,
      r: he,
      mt: se,
      mc: E,
      pc: ue,
      pbc: ie,
      n: ye,
      o: e,
    },
    Se,
    Ce
  return (
    t && ([Se, Ce] = t(xe)),
    { render: be, hydrate: Se, createApp: pi(be, Se) }
  )
}
function Ji({ type: e, props: t }, n) {
  return (n === `svg` && e === `foreignObject`) ||
    (n === `mathml` &&
      e === `annotation-xml` &&
      t &&
      t.encoding &&
      t.encoding.includes(`html`))
    ? void 0
    : n
}
function Yi({ effect: e, job: t }, n) {
  n ? ((e.flags |= 32), (t.flags |= 4)) : ((e.flags &= -33), (t.flags &= -5))
}
function Xi(e, t) {
  return (!e || (e && !e.pendingBranch)) && t && !t.persisted
}
function Zi(e, t, n = !1) {
  let r = e.children,
    i = t.children
  if (m(r) && m(i))
    for (let e = 0; e < r.length; e++) {
      let t = r[e],
        a = i[e]
      ;(a.shapeFlag & 1 &&
        !a.dynamicChildren &&
        ((a.patchFlag <= 0 || a.patchFlag === 32) &&
          ((a = i[e] = Ta(i[e])), (a.el = t.el)),
        !n && a.patchFlag !== -2 && Zi(t, a)),
        a.type === aa &&
          (a.patchFlag === -1 && (a = i[e] = Ta(a)), (a.el = t.el)),
        a.type === q && !a.el && (a.el = t.el))
    }
}
function Qi(e) {
  let t = e.slice(),
    n = [0],
    r,
    i,
    a,
    o,
    s,
    c = e.length
  for (r = 0; r < c; r++) {
    let c = e[r]
    if (c !== 0) {
      if (((i = n[n.length - 1]), e[i] < c)) {
        ;((t[r] = i), n.push(r))
        continue
      }
      for (a = 0, o = n.length - 1; a < o;)
        ((s = (a + o) >> 1), e[n[s]] < c ? (a = s + 1) : (o = s))
      c < e[n[a]] && (a > 0 && (t[r] = n[a - 1]), (n[a] = r))
    }
  }
  for (a = n.length, o = n[a - 1]; a-- > 0;) ((n[a] = o), (o = t[o]))
  return n
}
function $i(e) {
  let t = e.subTree.component
  if (t) return t.asyncDep && !t.asyncResolved ? t : $i(t)
}
function ea(e) {
  if (e) for (let t = 0; t < e.length; t++) e[t].flags |= 8
}
function ta(e) {
  if (e.placeholder) return e.placeholder
  let t = e.component
  if (t) return ta(t.subTree)
  let n = e.suspense
  return n && n.activeBranch ? ta(n.activeBranch) : null
}
var na = (e) => e.__isSuspense,
  ra = Symbol(`_deferredEnter`)
function ia(e, t) {
  t && t.pendingBranch
    ? m(e)
      ? t.effects.push(...e)
      : t.effects.push(e)
    : Nn(e)
}
var K = Symbol.for(`v-fgt`),
  aa = Symbol.for(`v-txt`),
  q = Symbol.for(`v-cmt`),
  oa = Symbol.for(`v-stc`),
  sa = [],
  J = null
function Y(e = !1) {
  sa.push((J = e ? null : []))
}
function ca() {
  ;(sa.pop(), (J = sa[sa.length - 1] || null))
}
var la = 1
function ua(e, t = !1) {
  ;((la += e), e < 0 && J && t && (J.hasOnce = !0))
}
function da(e) {
  return (
    (e.dynamicChildren = la > 0 ? J || a : null),
    ca(),
    la > 0 && J && J.push(e),
    e
  )
}
function fa(e, t, n, r, i, a) {
  return da(va(e, t, n, r, i, a, !0))
}
function pa(e, t, n, r, i) {
  return da(X(e, t, n, r, i, !0))
}
function ma(e) {
  return e ? e.__v_isVNode === !0 : !1
}
function ha(e, t) {
  return e.type === t.type && e.key === t.key
}
var ga = ({ key: e }) => e ?? null,
  _a = ({ ref: e, ref_key: t, ref_for: n }) => (
    typeof e == `number` && (e = `` + e),
    e == null ? null : b(e) || L(e) || y(e) ? { i: V, r: e, k: t, f: !!n } : e
  )
function va(
  e,
  t = null,
  n = null,
  r = 0,
  i = null,
  a = e === K ? 0 : 1,
  o = !1,
  s = !1,
) {
  let c = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && ga(t),
    ref: t && _a(t),
    scopeId: Bn,
    slotScopeIds: null,
    children: n,
    component: null,
    suspense: null,
    ssContent: null,
    ssFallback: null,
    dirs: null,
    transition: null,
    el: null,
    anchor: null,
    target: null,
    targetStart: null,
    targetAnchor: null,
    staticCount: 0,
    shapeFlag: a,
    patchFlag: r,
    dynamicProps: i,
    dynamicChildren: null,
    appContext: null,
    ctx: V,
  }
  return (
    s
      ? (Ea(c, n), a & 128 && e.normalize(c))
      : n && (c.shapeFlag |= b(n) ? 8 : 16),
    la > 0 &&
      !o &&
      J &&
      (c.patchFlag > 0 || a & 6) &&
      c.patchFlag !== 32 &&
      J.push(c),
    c
  )
}
var X = ya
function ya(e, t = null, n = null, r = 0, i = null, a = !1) {
  if (((e && e !== Br) || (e = q), ma(e))) {
    let r = xa(e, t, !0)
    return (
      n && Ea(r, n),
      la > 0 &&
        !a &&
        J &&
        (r.shapeFlag & 6 ? (J[J.indexOf(e)] = r) : J.push(r)),
      (r.patchFlag = -2),
      r
    )
  }
  if ((Ya(e) && (e = e.__vccOpts), t)) {
    t = ba(t)
    let { class: e, style: n } = t
    ;(e && !b(e) && (t.class = ye(e)),
      S(n) && (Qt(n) && !m(n) && (n = u({}, n)), (t.style = A(n))))
  }
  let o = b(e) ? 1 : na(e) ? 128 : er(e) ? 64 : S(e) ? 4 : y(e) ? 2 : 0
  return va(e, t, n, r, i, o, a, !0)
}
function ba(e) {
  return e ? (Qt(e) ? u({}, e) : Ai(e) ? u({}, e[Wa] || e) : e) : null
}
function xa(e, t, n = !1, r = !1) {
  let { props: i, ref: a, patchFlag: o, children: s, transition: c } = e,
    l = t ? Da(i || {}, t) : i,
    u = {
      __v_isVNode: !0,
      __v_skip: !0,
      type: e.type,
      props: l,
      key: l && ga(l),
      ref:
        t && t.ref
          ? n && a
            ? m(a)
              ? a.concat(_a(t))
              : [a, _a(t)]
            : _a(t)
          : a,
      scopeId: e.scopeId,
      slotScopeIds: e.slotScopeIds,
      children: s,
      target: e.target,
      targetStart: e.targetStart,
      targetAnchor: e.targetAnchor,
      staticCount: e.staticCount,
      shapeFlag: e.shapeFlag,
      patchFlag: t && e.type !== K ? (o === -1 ? 16 : o | 16) : o,
      dynamicProps: e.dynamicProps,
      dynamicChildren: e.dynamicChildren,
      appContext: e.appContext,
      dirs: e.dirs,
      transition: c,
      component: e.component,
      suspense: e.suspense,
      ssContent: e.ssContent && xa(e.ssContent),
      ssFallback: e.ssFallback && xa(e.ssFallback),
      placeholder: e.placeholder,
      el: e.el,
      anchor: e.anchor,
      ctx: e.ctx,
      ce: e.ce,
      cacheIndex: e.cacheIndex,
    }
  return (c && r && dr(u, c.clone(u)), u)
}
function Sa(e = ` `, t = 0) {
  return X(aa, null, e, t)
}
function Ca(e = ``, t = !1) {
  return t ? (Y(), pa(q, null, e)) : X(q, null, e)
}
function wa(e) {
  return e == null || typeof e == `boolean`
    ? X(q)
    : m(e)
      ? X(K, null, e.slice())
      : ma(e)
        ? Ta(e)
        : X(aa, null, String(e))
}
function Ta(e) {
  return (e.el === null && e.patchFlag !== -1) || e.memo ? e : xa(e)
}
function Ea(e, t) {
  let n = 0,
    { shapeFlag: r } = e
  if (t == null) t = null
  else if (m(t)) n = 16
  else if (typeof t == `object`) {
    if (r & 65) {
      let n = t.default
      n && (n._c && (n._d = !1), Ea(e, n()), n._c && (n._d = !0))
      return
    }
    {
      n = 32
      let r = t._
      !r && !Ai(t)
        ? (t._ctx = V)
        : r === 3 &&
          V &&
          (V.slots._ === 1 ? (t._ = 1) : ((t._ = 2), (e.patchFlag |= 1024)))
    }
  } else if (y(t)) {
    if (r & 65) {
      Ea(e, { default: t })
      return
    }
    ;((t = { default: t, _ctx: V }), (n = 32))
  } else ((t = String(t)), r & 64 ? ((n = 16), (t = [Sa(t)])) : (n = 8))
  ;((e.children = t), (e.shapeFlag |= n))
}
function Da(...e) {
  let t = {}
  for (let n = 0; n < e.length; n++) {
    let r = e[n]
    for (let e in r)
      if (e === `class`)
        t.class !== r.class && (t.class = ye([t.class, r.class]))
      else if (e === `style`) t.style = A([t.style, r.style])
      else if (c(e)) {
        let n = t[e],
          i = r[e]
        i && n !== i && !(m(n) && n.includes(i))
          ? (t[e] = n ? [].concat(n, i) : i)
          : i == null && n == null && !l(e) && (t[e] = i)
      } else e !== `` && (t[e] = r[e])
  }
  return t
}
function Oa(e, t, n, r = null) {
  z(e, t, 7, [n, r])
}
var ka = di(),
  Aa = 0
function ja() {
  return Aa
}
function Ma(e, t, n) {
  let r = e.type,
    a = (t ? t.appContext : e.appContext) || ka,
    o = {
      uid: Aa++,
      vnode: e,
      type: r,
      parent: t,
      appContext: a,
      root: null,
      next: null,
      subTree: null,
      effect: null,
      update: null,
      job: null,
      scope: new Ne(!0),
      render: null,
      proxy: null,
      exposed: null,
      exposeProxy: null,
      withProxy: null,
      provides: t ? t.provides : Object.create(a.provides),
      ids: t ? t.ids : [``, 0, 0],
      accessCache: null,
      renderCache: [],
      components: null,
      directives: null,
      propsOptions: Ii(r, a),
      emitsOptions: vi(r, a),
      emit: null,
      emitted: null,
      propsDefaults: i,
      inheritAttrs: r.inheritAttrs,
      ctx: i,
      data: i,
      props: i,
      attrs: i,
      slots: i,
      refs: i,
      setupState: i,
      setupContext: null,
      suspense: n,
      suspenseId: n ? n.pendingId : 0,
      asyncDep: null,
      asyncResolved: !1,
      isMounted: !1,
      isUnmounted: !1,
      isDeactivated: !1,
      bc: null,
      c: null,
      bm: null,
      m: null,
      bu: null,
      u: null,
      um: null,
      bum: null,
      da: null,
      a: null,
      rtg: null,
      rtc: null,
      ec: null,
      sp: null,
    }
  return (
    (o.ctx = { _: o }),
    (o.root = t ? t.root : o),
    (o.emit = gi.bind(null, o)),
    e.ce && e.ce(o),
    o
  )
}
var Z = null,
  Na = () => Z || V,
  Pa,
  Fa
{
  let e = me(),
    t = (t, n) => {
      let r
      return (
        (r = e[t]) || (r = e[t] = []),
        r.push(n),
        (e) => {
          r.length > 1 ? r.forEach((t) => t(e)) : r[0](e)
        }
      )
    }
  ;((Pa = t(`__VUE_INSTANCE_SETTERS__`, (e) => (Z = e))),
    (Fa = t(`__VUE_SSR_SETTERS__`, (e) => (za = e))))
}
var Ia = (e) => {
    let t = Z
    return (
      Pa(e),
      e.scope.on(),
      () => {
        ;(e.scope.off(), Pa(t))
      }
    )
  },
  La = () => {
    ;(Z && Z.scope.off(), Pa(null))
  }
function Ra(e) {
  return e.vnode.shapeFlag & 4
}
var za = !1
function Ba(e, t = !1, n = !1) {
  t && Fa(t)
  let { props: r, children: i } = e.vnode,
    a = Ra(e)
  ;(ji(e, r, a, t), Wi(e, i, n || t))
  let o = a ? Va(e, t) : void 0
  return (t && Fa(!1), o)
}
function Va(e, t) {
  let n = e.type
  ;((e.accessCache = Object.create(null)), (e.proxy = new Proxy(e.ctx, Yr)))
  let { setup: r } = n
  if (r) {
    $e()
    let n = (e.setupContext = r.length > 1 ? Ka(e) : null),
      i = Ia(e),
      a = bn(r, e, 0, [e.props, n]),
      o = C(a)
    if ((et(), i(), (o || e.sp) && !br(e) && hr(e), o)) {
      if ((a.then(La, La), t))
        return a
          .then((n) => {
            Fa(!0)
            try {
              Ha(e, n, t)
            } finally {
              Fa(!1)
            }
          })
          .catch((t) => {
            ;(xn(t, e, 0, void 0, !0), (e.ssrRender = (e, t) => t(`<!---->`)))
          })
      e.asyncDep = a
    } else Ha(e, a, t)
  } else Ua(e, t)
}
function Ha(e, t, n) {
  ;(y(t)
    ? e.type.__ssrInlineRender
      ? (e.ssrRender = t)
      : (e.render = t)
    : S(t) && (e.setupState = cn(t)),
    Ua(e, n))
}
function Ua(e, t, n) {
  let r = e.type
  e.render ||= r.render || o
  {
    let t = Ia(e)
    $e()
    try {
      Qr(e)
    } finally {
      ;(et(), t())
    }
  }
}
var Wa = Symbol(),
  Ga = {
    get(e, t) {
      return (N(e, `get`, ``), t === Wa ? e : e[t])
    },
  }
function Ka(e) {
  return {
    attrs: new Proxy(e.attrs, Ga),
    slots: e.slots,
    emit: e.emit,
    expose: (t) => {
      e.exposed = t || {}
    },
  }
}
function qa(e) {
  return e.exposed
    ? (e.exposeProxy ||= new Proxy(cn($t(e.exposed)), {
        get(t, n) {
          if (n in t) return t[n]
          if (n in qr) return qr[n](e)
        },
        has(e, t) {
          return t in e || t in qr
        },
      }))
    : e.proxy
}
function Ja(e, t = !0) {
  return y(e) ? e.displayName || e.name : e.name || (t && e.__name)
}
function Ya(e) {
  return y(e) && `__vccOpts` in e
}
var Q = (e, t) => pn(e, t, za)
function Xa(e, t, n) {
  try {
    ua(-1)
    let r = arguments.length
    return r === 2
      ? S(t) && !m(t)
        ? ma(t)
          ? X(e, null, [t])
          : X(e, t)
        : X(e, null, t)
      : (r > 3
          ? (n = Array.prototype.slice.call(arguments, 2))
          : r === 3 && ma(n) && (n = [n]),
        X(e, t, n))
  } finally {
    ua(1)
  }
}
var Za = `3.5.46`,
  Qa = void 0,
  $a = typeof window < `u` && window.trustedTypes
if ($a)
  try {
    Qa = $a.createPolicy(`vue`, { createHTML: (e) => e })
  } catch {}
var eo = Qa ? (e) => Qa.createHTML(e) : (e) => e,
  to = `http://www.w3.org/2000/svg`,
  no = `http://www.w3.org/1998/Math/MathML`,
  ro = typeof document < `u` ? document : null,
  io = ro && ro.createElement(`template`),
  ao = {
    insert: (e, t, n) => {
      t.insertBefore(e, n || null)
    },
    remove: (e) => {
      let t = e.parentNode
      t && t.removeChild(e)
    },
    createElement: (e, t, n, r) => {
      let i =
        t === `svg`
          ? ro.createElementNS(to, e)
          : t === `mathml`
            ? ro.createElementNS(no, e)
            : n
              ? ro.createElement(e, { is: n })
              : ro.createElement(e)
      return (
        e === `select` &&
          r &&
          r.multiple != null &&
          i.setAttribute(`multiple`, r.multiple),
        i
      )
    },
    createText: (e) => ro.createTextNode(e),
    createComment: (e) => ro.createComment(e),
    setText: (e, t) => {
      e.nodeValue = t
    },
    setElementText: (e, t) => {
      e.textContent = t
    },
    parentNode: (e) => e.parentNode,
    nextSibling: (e) => e.nextSibling,
    querySelector: (e) => ro.querySelector(e),
    setScopeId(e, t) {
      e.setAttribute(t, ``)
    },
    insertStaticContent(e, t, n, r, i, a) {
      let o = n ? n.previousSibling : t.lastChild
      if (i && (i === a || i.nextSibling))
        for (
          ;
          t.insertBefore(i.cloneNode(!0), n), i !== a && (i = i.nextSibling);
        );
      else {
        io.innerHTML = eo(
          r === `svg`
            ? `<svg>${e}</svg>`
            : r === `mathml`
              ? `<math>${e}</math>`
              : e,
        )
        let i = io.content
        if (r === `svg` || r === `mathml`) {
          let e = i.firstChild
          for (; e.firstChild;) i.appendChild(e.firstChild)
          i.removeChild(e)
        }
        t.insertBefore(i, n)
      }
      return [
        o ? o.nextSibling : t.firstChild,
        n ? n.previousSibling : t.lastChild,
      ]
    },
  },
  oo = `transition`,
  so = `animation`,
  co = Symbol(`_vtc`),
  lo = {
    name: String,
    type: String,
    css: { type: Boolean, default: !0 },
    duration: [String, Number, Object],
    enterFromClass: String,
    enterActiveClass: String,
    enterToClass: String,
    appearFromClass: String,
    appearActiveClass: String,
    appearToClass: String,
    leaveFromClass: String,
    leaveActiveClass: String,
    leaveToClass: String,
  },
  uo = u({}, rr, lo),
  fo = ((e) => ((e.displayName = `Transition`), (e.props = uo), e))(
    (e, { slots: t }) => Xa(or, ho(e), t),
  ),
  po = (e, t = []) => {
    m(e) ? e.forEach((e) => e(...t)) : e && e(...t)
  },
  mo = (e) => (e ? (m(e) ? e.some((e) => e.length > 1) : e.length > 1) : !1)
function ho(e) {
  let t = {}
  for (let n in e) n in lo || (t[n] = e[n])
  if (e.css === !1) return t
  let {
      name: n = `v`,
      type: r,
      duration: i,
      enterFromClass: a = `${n}-enter-from`,
      enterActiveClass: o = `${n}-enter-active`,
      enterToClass: s = `${n}-enter-to`,
      appearFromClass: c = a,
      appearActiveClass: l = o,
      appearToClass: d = s,
      leaveFromClass: f = `${n}-leave-from`,
      leaveActiveClass: p = `${n}-leave-active`,
      leaveToClass: m = `${n}-leave-to`,
    } = e,
    h = go(i),
    g = h && h[0],
    v = h && h[1],
    {
      onBeforeEnter: y,
      onEnter: b,
      onEnterCancelled: x,
      onLeave: S,
      onLeaveCancelled: C,
      onBeforeAppear: w = y,
      onAppear: T = b,
      onAppearCancelled: ee = x,
    } = t,
    te = (e, t, n, r) => {
      ;((e._enterResolve = void 0),
        (e._enterCancelled = r),
        yo(e, t ? d : s),
        yo(e, t ? l : o),
        n && n())
    },
    E = (e, t) => {
      ;((e._leaveResolve = void 0),
        (e._isLeaving = !1),
        yo(e, f),
        yo(e, m),
        yo(e, p),
        t && t())
    },
    ne = (e) => (t, n) => {
      let i = e ? T : b,
        o = () => {
          t._enterResolve === o && te(t, e, n)
        }
      ;((t._enterResolve = o),
        po(i, [t, o]),
        bo(() => {
          ;(yo(t, e ? c : a),
            t._enterResolve === o &&
              (vo(t, e ? d : s), mo(i) || So(t, r, g, o)))
        }))
    }
  return u(t, {
    onBeforeEnter(e) {
      ;(po(y, [e]), vo(e, a), vo(e, o))
    },
    onBeforeAppear(e) {
      ;(po(w, [e]), vo(e, c), vo(e, l))
    },
    onEnter: ne(!1),
    onAppear: ne(!0),
    onLeave(e, t) {
      e._isLeaving = !0
      let n = () => {
        e._leaveResolve === n && E(e, t)
      }
      ;((e._leaveResolve = n),
        vo(e, f),
        e._enterCancelled ? (vo(e, p), Eo(e)) : (Eo(e), vo(e, p)),
        bo(() => {
          e._leaveResolve === n && (yo(e, f), vo(e, m), mo(S) || So(e, r, v, n))
        }),
        po(S, [e, n]))
    },
    onEnterCancelled(e) {
      ;(te(e, !1, void 0, !0), po(x, [e]))
    },
    onAppearCancelled(e) {
      ;(te(e, !0, void 0, !0), po(ee, [e]))
    },
    onLeaveCancelled(e) {
      ;(E(e), po(C, [e]))
    },
  })
}
function go(e) {
  if (e == null) return null
  if (S(e)) return [_o(e.enter), _o(e.leave)]
  {
    let t = _o(e)
    return [t, t]
  }
}
function _o(e) {
  return fe(e)
}
function vo(e, t) {
  ;(t.split(/\s+/).forEach((t) => t && e.classList.add(t)),
    (e[co] || (e[co] = new Set())).add(t))
}
function yo(e, t) {
  t.split(/\s+/).forEach((t) => t && e.classList.remove(t))
  let n = e[co]
  n && (n.delete(t), n.size || (e[co] = void 0))
}
function bo(e) {
  requestAnimationFrame(() => {
    requestAnimationFrame(e)
  })
}
var xo = 0
function So(e, t, n, r) {
  let i = (e._endId = ++xo),
    a = () => {
      i === e._endId && r()
    }
  if (n != null) return setTimeout(a, n)
  let { type: o, timeout: s, propCount: c } = Co(e, t)
  if (!o) return r()
  let l = o + `end`,
    u = 0,
    d = () => {
      ;(e.removeEventListener(l, f), a())
    },
    f = (t) => {
      t.target === e && ++u >= c && d()
    }
  ;(setTimeout(() => {
    u < c && d()
  }, s + 1),
    e.addEventListener(l, f))
}
function Co(e, t) {
  let n = window.getComputedStyle(e),
    r = (e) => (n[e] || ``).split(`, `),
    i = r(`${oo}Delay`),
    a = r(`${oo}Duration`),
    o = wo(i, a),
    s = r(`${so}Delay`),
    c = r(`${so}Duration`),
    l = wo(s, c),
    u = null,
    d = 0,
    f = 0
  t === oo
    ? o > 0 && ((u = oo), (d = o), (f = a.length))
    : t === so
      ? l > 0 && ((u = so), (d = l), (f = c.length))
      : ((d = Math.max(o, l)),
        (u = d > 0 ? (o > l ? oo : so) : null),
        (f = u ? (u === oo ? a.length : c.length) : 0))
  let p =
    u === oo && /\b(?:transform|all)(?:,|$)/.test(r(`${oo}Property`).toString())
  return { type: u, timeout: d, propCount: f, hasTransform: p }
}
function wo(e, t) {
  for (; e.length < t.length;) e = e.concat(e)
  return Math.max(...t.map((t, n) => To(t) + To(e[n])))
}
function To(e) {
  return e === `auto` ? 0 : Number(e.slice(0, -1).replace(`,`, `.`)) * 1e3
}
function Eo(e) {
  return (e ? e.ownerDocument : document).body.offsetHeight
}
function Do(e, t, n) {
  let r = e[co]
  ;(r && (t = (t ? [t, ...r] : [...r]).join(` `)),
    t == null
      ? e.removeAttribute(`class`)
      : n
        ? e.setAttribute(`class`, t)
        : (e.className = t))
}
var Oo = Symbol(`_vod`),
  ko = Symbol(`_vsh`),
  Ao = Symbol(``),
  jo = /(?:^|;)\s*display\s*:/
function Mo(e, t, n) {
  let r = e.style,
    i = b(n),
    a = !1
  if (n && !i) {
    if (t) {
      if (b(t))
        for (let e of t.split(`;`)) {
          let t = e.slice(0, e.indexOf(`:`)).trim()
          n[t] ?? Po(r, t, ``)
        }
      else for (let e in t) n[e] ?? Po(r, e, ``)
    }
    for (let i in n) {
      i === `display` && (a = !0)
      let o = n[i]
      o == null
        ? Po(r, i, ``)
        : Ro(e, i, !b(t) && t ? t[i] : void 0, o) || Po(r, i, o)
    }
  } else if (i) {
    if (t !== n) {
      let e = r[Ao]
      ;(e && (n += `;` + e), (r.cssText = n), (a = jo.test(n)))
    }
  } else t && e.removeAttribute(`style`)
  Oo in e &&
    ((i && t === n) || (e[Oo] = a ? r.display : ``),
    e[ko] && (r.display = `none`))
}
var No = /\s*!important$/
function Po(e, t, n) {
  if (m(n)) n.forEach((n) => Po(e, t, n))
  else if (((n ??= ``), t.startsWith(`--`)))
    No.test(n)
      ? e.setProperty(t, n.replace(No, ``), `important`)
      : e.setProperty(t, n)
  else {
    let r = Lo(e, t)
    No.test(n)
      ? e.setProperty(se(r), n.replace(No, ``), `important`)
      : (e[r] = n)
  }
}
var Fo = [`Webkit`, `Moz`, `ms`],
  Io = {}
function Lo(e, t) {
  let n = Io[t]
  if (n) return n
  let r = D(t)
  if (r !== `filter` && r in e) return (Io[t] = r)
  r = O(r)
  for (let n = 0; n < Fo.length; n++) {
    let i = Fo[n] + r
    if (i in e) return (Io[t] = i)
  }
  return t
}
function Ro(e, t, n, r) {
  return (
    e.tagName === `TEXTAREA` &&
    (t === `width` || t === `height`) &&
    b(r) &&
    n === r
  )
}
var zo = `http://www.w3.org/1999/xlink`
function Bo(e, t, n, r, i, a = xe(t)) {
  r && t.startsWith(`xlink:`)
    ? n == null
      ? e.removeAttributeNS(zo, t.slice(6, t.length))
      : e.setAttributeNS(zo, t, n)
    : n == null || (a && !Se(n))
      ? e.removeAttribute(t)
      : e.setAttribute(t, a ? `` : x(n) ? String(n) : n)
}
function Vo(e, t, n, r, i) {
  if (t === `innerHTML` || t === `textContent`) {
    n != null && (e[t] = t === `innerHTML` ? eo(n) : n)
    return
  }
  let a = e.tagName
  if (t === `value` && a !== `PROGRESS` && !a.includes(`-`)) {
    let r = a === `OPTION` ? e.getAttribute(`value`) || `` : e.value,
      i = n == null ? (e.type === `checkbox` ? `on` : ``) : String(n)
    ;((r === i && `_value` in e) || (e.value = i),
      n ?? e.removeAttribute(t),
      (e._value = n))
    return
  }
  let o = !1
  if (n === `` || n == null) {
    let r = typeof e[t]
    r === `boolean`
      ? (n = Se(n))
      : n == null && r === `string`
        ? ((n = ``), (o = !0))
        : r === `number` && ((n = 0), (o = !0))
  }
  try {
    e[t] = n
  } catch {}
  o && e.removeAttribute(i || t)
}
function Ho(e, t, n, r) {
  e.addEventListener(t, n, r)
}
function Uo(e, t, n, r) {
  e.removeEventListener(t, n, r)
}
var Wo = Symbol(`_vei`)
function Go(e, t, n, r, i = null) {
  let a = e[Wo] || (e[Wo] = {}),
    o = a[t]
  if (r && o) o.value = r
  else {
    let [n, s] = Jo(t)
    r ? Ho(e, n, (a[t] = Qo(r, i)), s) : o && (Uo(e, n, o, s), (a[t] = void 0))
  }
}
var Ko = /(Once|Passive|Capture)$/,
  qo = /^on:?(?:Once|Passive|Capture)$/
function Jo(e) {
  let t, n
  for (; (n = e.match(Ko)) && !qo.test(e);)
    ((t ||= {}),
      (e = e.slice(0, e.length - n[1].length)),
      (t[n[1].toLowerCase()] = !0))
  return [e[2] === `:` ? e.slice(3) : se(e.slice(2)), t]
}
var Yo = 0,
  Xo = Promise.resolve(),
  Zo = () => (Yo ||= (Xo.then(() => (Yo = 0)), Date.now()))
function Qo(e, t) {
  let n = (e) => {
    if (!e._vts) e._vts = Date.now()
    else if (e._vts <= n.attached) return
    let r = n.value
    if (m(r)) {
      let n = e.stopImmediatePropagation
      e.stopImmediatePropagation = () => {
        ;(n.call(e), (e._stopped = !0))
      }
      let i = r.slice(),
        a = [e]
      for (let n = 0; n < i.length && !e._stopped; n++) {
        let e = i[n]
        e && z(e, t, 5, a)
      }
    } else z(r, t, 5, [e])
  }
  return ((n.value = e), (n.attached = Zo()), n)
}
var $o = (e) =>
    e.charCodeAt(0) === 111 &&
    e.charCodeAt(1) === 110 &&
    e.charCodeAt(2) > 96 &&
    e.charCodeAt(2) < 123,
  es = (e, t, n, r, i, a) => {
    let o = i === `svg`
    t === `class`
      ? Do(e, r, o)
      : t === `style`
        ? Mo(e, n, r)
        : c(t)
          ? l(t) || Go(e, t, n, r, a)
          : (
                t[0] === `.`
                  ? ((t = t.slice(1)), 1)
                  : t[0] === `^`
                    ? ((t = t.slice(1)), 0)
                    : ts(e, t, r, o)
              )
            ? (Vo(e, t, r),
              e.tagName.includes(`-`) ||
                (t !== `value` && t !== `checked` && t !== `selected`) ||
                Bo(e, t, r, o, a, t !== `value`))
            : e._isVueCE &&
                (ns(e, t) ||
                  (e._def.__asyncLoader && (/[A-Z]/.test(t) || !b(r))))
              ? Vo(e, D(t), r, a, t)
              : (t === `true-value`
                  ? (e._trueValue = r)
                  : t === `false-value` && (e._falseValue = r),
                Bo(e, t, r, o))
  }
function ts(e, t, n, r) {
  if (r)
    return !!(
      t === `innerHTML` ||
      t === `textContent` ||
      (t in e && $o(t) && y(n))
    )
  if (
    t === `spellcheck` ||
    t === `draggable` ||
    t === `translate` ||
    t === `autocorrect` ||
    (t === `sandbox` && e.tagName === `IFRAME`) ||
    t === `form` ||
    (t === `list` && e.tagName === `INPUT`) ||
    (t === `type` && e.tagName === `TEXTAREA`)
  )
    return !1
  if (t === `width` || t === `height`) {
    let t = e.tagName
    if (t === `IMG` || t === `VIDEO` || t === `CANVAS` || t === `SOURCE`)
      return !1
  }
  return $o(t) && b(n) ? !1 : t in e
}
function ns(e, t) {
  let n = e._def.props
  if (!n) return !1
  let r = D(t)
  return Array.isArray(n)
    ? n.some((e) => D(e) === r)
    : Object.keys(n).some((e) => D(e) === r)
}
var rs = u({ patchProp: es }, ao),
  is
function as() {
  return (is ||= Ki(rs))
}
var os = (...e) => {
  let t = as().createApp(...e),
    { mount: n } = t
  return (
    (t.mount = (e) => {
      let r = cs(e)
      if (!r) return
      let i = t._component
      ;(y(i) || i.render || i.template || (i.template = r.innerHTML),
        r.nodeType === 1 && (r.textContent = ``))
      let a = n(r, !1, ss(r))
      return (
        r instanceof Element &&
          (r.removeAttribute(`v-cloak`), r.setAttribute(`data-v-app`, ``)),
        a
      )
    }),
    t
  )
}
function ss(e) {
  if (e instanceof SVGElement) return `svg`
  if (typeof MathMLElement == `function` && e instanceof MathMLElement)
    return `mathml`
}
function cs(e) {
  return b(e) ? document.querySelector(e) : e
}
var ls = typeof window < `u`,
  us,
  ds = (e) => (us = e),
  fs = Symbol()
function ps(e) {
  return (
    e &&
    typeof e == `object` &&
    Object.prototype.toString.call(e) === `[object Object]` &&
    typeof e.toJSON != `function`
  )
}
var ms =
  typeof window == `object` && window.window === window
    ? window
    : typeof self == `object` && self.self === self
      ? self
      : typeof global == `object` && global.global === global
        ? global
        : typeof globalThis == `object`
          ? globalThis
          : { HTMLElement: null }
function hs(e, { autoBom: t = !1 } = {}) {
  return t &&
    /^\s*(?:text\/\S*|application\/xml|\S*\/\S*\+xml)\s*;.*charset\s*=\s*utf-8/i.test(
      e.type,
    )
    ? new Blob([`﻿`, e], { type: e.type })
    : e
}
function gs(e, t, n) {
  let r = new XMLHttpRequest()
  ;(r.open(`GET`, e),
    (r.responseType = `blob`),
    (r.onload = function () {
      xs(r.response, t, n)
    }),
    (r.onerror = function () {
      console.error(`could not download file`)
    }),
    r.send())
}
function _s(e) {
  let t = new XMLHttpRequest()
  t.open(`HEAD`, e, !1)
  try {
    t.send()
  } catch {}
  return t.status >= 200 && t.status <= 299
}
function vs(e) {
  try {
    e.dispatchEvent(new MouseEvent(`click`))
  } catch {
    let t = new MouseEvent(`click`, {
      bubbles: !0,
      cancelable: !0,
      view: window,
      detail: 0,
      screenX: 80,
      screenY: 20,
      clientX: 80,
      clientY: 20,
      ctrlKey: !1,
      altKey: !1,
      shiftKey: !1,
      metaKey: !1,
      button: 0,
      relatedTarget: null,
    })
    e.dispatchEvent(t)
  }
}
var ys = typeof navigator == `object` ? navigator : { userAgent: `` },
  bs =
    /Macintosh/.test(ys.userAgent) &&
    /AppleWebKit/.test(ys.userAgent) &&
    !/Safari/.test(ys.userAgent),
  xs = ls
    ? typeof HTMLAnchorElement < `u` &&
      `download` in HTMLAnchorElement.prototype &&
      !bs
      ? Ss
      : `msSaveOrOpenBlob` in ys
        ? Cs
        : ws
    : () => {}
function Ss(e, t = `download`, n) {
  let r = document.createElement(`a`)
  ;((r.download = t),
    (r.rel = `noopener`),
    typeof e == `string`
      ? ((r.href = e),
        r.origin === location.origin
          ? vs(r)
          : _s(r.href)
            ? gs(e, t, n)
            : ((r.target = `_blank`), vs(r)))
      : ((r.href = URL.createObjectURL(e)),
        setTimeout(function () {
          URL.revokeObjectURL(r.href)
        }, 4e4),
        setTimeout(function () {
          vs(r)
        }, 0)))
}
function Cs(e, t = `download`, n) {
  if (typeof e == `string`) {
    if (_s(e)) gs(e, t, n)
    else {
      let t = document.createElement(`a`)
      ;((t.href = e),
        (t.target = `_blank`),
        setTimeout(function () {
          vs(t)
        }))
    }
  } else navigator.msSaveOrOpenBlob(hs(e, n), t)
}
function ws(e, t, n, r) {
  if (
    ((r ||= open(``, `_blank`)),
    r && (r.document.title = r.document.body.innerText = `downloading...`),
    typeof e == `string`)
  )
    return gs(e, t, n)
  let i = e.type === `application/octet-stream`,
    a = /constructor/i.test(String(ms.HTMLElement)) || `safari` in ms,
    o = /CriOS\/[\d]+/.test(navigator.userAgent)
  if ((o || (i && a) || bs) && typeof FileReader < `u`) {
    let t = new FileReader()
    ;((t.onloadend = function () {
      let e = t.result
      if (typeof e != `string`)
        throw ((r = null), Error(`Wrong reader.result type`))
      ;((e = o ? e : e.replace(/^data:[^;]*;/, `data:attachment/file;`)),
        r ? (r.location.href = e) : location.assign(e),
        (r = null))
    }),
      t.readAsDataURL(e))
  } else {
    let t = URL.createObjectURL(e)
    ;(r ? r.location.assign(t) : (location.href = t),
      (r = null),
      setTimeout(function () {
        URL.revokeObjectURL(t)
      }, 4e4))
  }
}
var { assign: Ts } = Object
function Es() {
  let e = Pe(!0),
    t = e.run(() => tn({})),
    n = [],
    r = [],
    i = $t({
      install(e) {
        ;(ds(i),
          (i._a = e),
          e.provide(fs, i),
          (e.config.globalProperties.$pinia = i),
          r.forEach((e) => n.push(e)),
          (r = []))
      },
      use(e) {
        return (this._a ? n.push(e) : r.push(e), this)
      },
      _p: n,
      _a: null,
      _e: e,
      _s: new Map(),
      state: t,
    })
  return i
}
var Ds = () => {}
function Os(e, t, n, r = Ds) {
  e.add(t)
  let i = () => {
    e.delete(t) && r()
  }
  return (!n && Fe() && Ie(i), i)
}
function ks(e, ...t) {
  e.forEach((e) => {
    e(...t)
  })
}
var As = (e) => e(),
  js = Symbol(),
  Ms = Symbol()
function Ns(e, t) {
  e instanceof Map && t instanceof Map
    ? t.forEach((t, n) => e.set(n, t))
    : e instanceof Set && t instanceof Set && t.forEach(e.add, e)
  for (let n in t) {
    if (!Object.hasOwn(t, n)) continue
    let r = t[n],
      i = e[n]
    if (ps(i) && ps(r) && Object.hasOwn(e, n) && !L(r) && !Xt(r)) {
      e[n] = Ns(i, r)
      let t = F(e)[n]
      L(t) && P(t) && on(t)
    } else e[n] = r
  }
  return e
}
var Ps = Symbol()
function Fs(e) {
  return !e || typeof e != `object` || !Object.hasOwn(e, Ps)
}
var { assign: Is } = Object
function Ls(e) {
  return !!(L(e) && e.effect)
}
function Rs(e, t, n, r) {
  let { state: i, actions: a, getters: o } = t,
    s = n.state.value[e],
    c
  function l() {
    return (
      s || (n.state.value[e] = i ? i() : {}),
      Is(
        ln(n.state.value[e]),
        a,
        Object.keys(o || {}).reduce(
          (t, r) => (
            (t[r] = $t(
              Q(() => {
                ds(n)
                let t = n._s.get(e)
                return o[r].call(t, t)
              }),
            )),
            t
          ),
          {},
        ),
      )
    )
  }
  return ((c = zs(e, l, t, n, r, !0)), c)
}
function zs(e, t, n = {}, r, i, a) {
  let o,
    s = Is({ actions: {} }, n),
    c = { deep: !0 },
    l,
    u,
    d = new Set(),
    f = new Set(),
    p,
    m = r.state.value[e]
  !a && !m && (r.state.value[e] = {})
  let h
  function g(t) {
    let n
    ;((l = u = !1),
      typeof t == `function`
        ? (t(r.state.value[e]),
          (n = { type: `patch function`, storeId: e, events: p }))
        : (Ns(r.state.value[e], t),
          (n = { type: `patch object`, payload: t, storeId: e, events: p })))
    let i = (h = Symbol())
    ;(kn().then(() => {
      h === i && (l = !0)
    }),
      (u = !0),
      ks(d, n, r.state.value[e]))
  }
  let v = a
    ? function () {
        let { state: e } = n,
          t = e ? e() : {}
        this.$patch((e) => {
          Is(e, t)
        })
      }
    : Ds
  function y() {
    ;(o.stop(), d.clear(), f.clear(), r._s.delete(e))
  }
  let b = (t, n = ``) => {
      if (js in t) return ((t[Ms] = n), t)
      let i = function () {
        ds(r)
        let n = Array.from(arguments),
          a = new Set(),
          o = new Set()
        function s(e) {
          a.add(e)
        }
        function c(e) {
          o.add(e)
        }
        ks(f, { args: n, name: i[Ms], store: x, after: s, onError: c })
        let l
        try {
          l = t.apply(this && this.$id === e ? this : x, n)
        } catch (e) {
          throw (ks(o, e), e)
        }
        return l instanceof Promise
          ? l
              .then((e) => (ks(a, e), e))
              .catch((e) => (ks(o, e), Promise.reject(e)))
          : (ks(a, l), l)
      }
      return ((i[js] = !0), (i[Ms] = n), i)
    },
    x = Kt({
      _p: r,
      $id: e,
      $onAction: Os.bind(null, f),
      $patch: g,
      $reset: v,
      $subscribe(t, n = {}) {
        if (d.has(t)) return Ds
        let i = Os(d, t, n.detached, () => a()),
          a = o.run(() =>
            Yn(
              () => r.state.value[e],
              (r) => {
                ;(n.flush === `sync` ? u : l) &&
                  t({ storeId: e, type: `direct`, events: p }, r)
              },
              Is({}, c, n),
            ),
          )
        return i
      },
      $dispose: y,
    })
  r._s.set(e, x)
  let S = ((r._a && r._a.runWithContext) || As)(() =>
    r._e.run(() => (o = Pe()).run(() => t({ action: b }))),
  )
  for (let t in S) {
    let n = S[t]
    ;(L(n) && !Ls(n)) || Xt(n)
      ? a ||
        (m &&
          Fs(n) &&
          (L(n)
            ? (n.value = m[t])
            : ((n instanceof Set || n instanceof Map) && n.clear(),
              Ns(n, m[t]))),
        (r.state.value[e][t] = n))
      : typeof n == `function` && ((S[t] = b(n, t)), (s.actions[t] = n))
  }
  return (
    Is(x, S),
    Is(F(x), S),
    Object.defineProperty(x, '$state', {
      get: () => r.state.value[e],
      set: (e) => {
        g((t) => {
          Is(t, e)
        })
      },
    }),
    r._p.forEach((e) => {
      let t = o.run(() => e({ store: x, app: r._a, pinia: r, options: s }))
      Is(x, t)
    }),
    m && a && n.hydrate && n.hydrate(x.$state, m),
    (l = !0),
    (u = !0),
    x
  )
}
function Bs(e, t, n) {
  let r,
    i = typeof t == `function`
  r = i ? n : t
  function a(n, a) {
    let o = Kn()
    return (
      (n ||= o ? Gn(fs, null) : null),
      n && ds(n),
      (n = us),
      n._s.has(e) || (i ? zs(e, t, r, n) : Rs(e, r, n)),
      n._s.get(e)
    )
  }
  return ((a.$id = e), a)
}
var Vs = `modulepreload`,
  Hs = function (e) {
    return `/` + e
  },
  Us = {},
  Ws = {},
  Gs = function (e) {
    return e.pathname.endsWith(`.css`)
  },
  Ks = function (e, t, n) {
    if (t in e) return e[t]
    let r = n()
    if (!r) {
      e[t] = void 0
      return
    }
    let i = r.then(
      () => {
        e[t] = void 0
      },
      (n) => {
        throw (delete e[t], n)
      },
    )
    return ((e[t] = i), i)
  },
  qs = function (e, t, n) {
    let r = Promise.resolve()
    if (t && t.length > 0) {
      let e,
        i = document.querySelector(`meta[property=csp-nonce]`),
        a = i?.nonce || i?.getAttribute(`nonce`)
      function o(e) {
        return Promise.all(
          e.map((e) =>
            Promise.resolve(e).then(
              (e) => ({ status: `fulfilled`, value: e }),
              (e) => ({ status: `rejected`, reason: e }),
            ),
          ),
        )
      }
      function s(e) {
        return import.meta.resolve
          ? new URL(import.meta.resolve(e))
          : new URL(e, import.meta.url)
      }
      r = o(
        t
          .map((t) => {
            t = Hs(t, n)
            let r = s(t),
              i = Gs(r)
            return Ks(Us, r.href, () => {
              if (e === void 0) {
                e = { all: new Set(), styles: new Set() }
                let t = document.getElementsByTagName(`link`)
                for (let n = t.length - 1; n >= 0; n--) {
                  let r = t[n]
                  ;(e.all.add(r.href),
                    r.rel === `stylesheet` && e.styles.add(r.href))
                }
              }
              let t = i ? e.styles : e.all,
                n = i ? Ws[r.href] : void 0
              if (!n && t.has(r.href)) return
              let o = document.createElement(`link`)
              if (
                ((o.rel = i ? `stylesheet` : Vs),
                i || (o.as = `script`),
                (o.crossOrigin = ``),
                (o.href = r.href),
                a && o.setAttribute(`nonce`, a),
                n && delete Ws[r.href],
                n?.isConnected
                  ? n.replaceWith(o)
                  : document.head.appendChild(o),
                i)
              )
                return new Promise((e, t) => {
                  let n = (i) => {
                    ;(o.removeEventListener(`load`, n),
                      o.removeEventListener(`error`, n),
                      i.type === `error`
                        ? ((Ws[r.href] = o),
                          t(Error(`Unable to preload CSS for ${r}`)))
                        : e(i))
                  }
                  ;(o.addEventListener(`load`, n),
                    o.addEventListener(`error`, n))
                })
            })
          })
          .filter((e) => e !== void 0),
      )
    }
    function i(e) {
      let t = new Event(`vite:preloadError`, { cancelable: !0 })
      if (((t.payload = e), window.dispatchEvent(t), !t.defaultPrevented))
        throw e
    }
    return r.then((t) => {
      for (let e of t || []) e.status === `rejected` && i(e.reason)
      return e().catch(i)
    })
  },
  Js = n({ Workbox: () => cc, WorkboxEvent: () => oc, messageSW: () => Ys })
function Ys(e, t) {
  return new Promise(function (n) {
    var r = new MessageChannel()
    ;((r.port1.onmessage = function (e) {
      n(e.data)
    }),
      e.postMessage(t, [r.port2]))
  })
}
function Xs(e, t) {
  ;(t == null || t > e.length) && (t = e.length)
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n]
  return r
}
function Zs(e, t, n) {
  return (
    t &&
      (function (e, t) {
        for (var n = 0; n < t.length; n++) {
          var r = t[n]
          ;((r.enumerable = r.enumerable || !1),
            (r.configurable = !0),
            `value` in r && (r.writable = !0),
            Object.defineProperty(e, ec(r.key), r))
        }
      })(e.prototype, t),
    Object.defineProperty(e, 'prototype', { writable: !1 }),
    e
  )
}
function Qs(e, t) {
  var n = (typeof Symbol < `u` && e[Symbol.iterator]) || e[`@@iterator`]
  if (n) return (n = n.call(e)).next.bind(n)
  if (
    Array.isArray(e) ||
    (n = (function (e, t) {
      if (e) {
        if (typeof e == `string`) return Xs(e, t)
        var n = {}.toString.call(e).slice(8, -1)
        return (
          n === `Object` && e.constructor && (n = e.constructor.name),
          n === `Map` || n === `Set`
            ? Array.from(e)
            : n === `Arguments` ||
                /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
              ? Xs(e, t)
              : void 0
        )
      }
    })(e)) ||
    t
  ) {
    n && (e = n)
    var r = 0
    return function () {
      return r >= e.length ? { done: !0 } : { done: !1, value: e[r++] }
    }
  }
  throw TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)
}
function $s(e, t) {
  return (
    ($s = Object.setPrototypeOf
      ? Object.setPrototypeOf.bind()
      : function (e, t) {
          return ((e.__proto__ = t), e)
        }),
    $s(e, t)
  )
}
function ec(e) {
  var t = (function (e, t) {
    if (typeof e != `object` || !e) return e
    var n = e[Symbol.toPrimitive]
    if (n !== void 0) {
      var r = n.call(e, t)
      if (typeof r != `object`) return r
      throw TypeError(`@@toPrimitive must return a primitive value.`)
    }
    return String(e)
  })(e, `string`)
  return typeof t == `symbol` ? t : t + ``
}
function tc(e, t) {
  var n = location.href
  return new URL(e, n).href === new URL(t, n).href
}
function nc(e, t, n) {
  return ((e && e.then) || (e = Promise.resolve(e)), t ? e.then(t) : e)
}
function rc() {}
function ic(e, t) {
  return e && e.then ? e.then(rc) : Promise.resolve()
}
var ac,
  oc,
  sc,
  cc,
  lc = t(() => {
    try {
      self[`workbox:window:7.4.0`] && _()
    } catch {}
    try {
      self[`workbox:core:7.4.0`] && _()
    } catch {}
    ;((ac = function () {
      var e = this
      this.promise = new Promise(function (t, n) {
        ;((e.resolve = t), (e.reject = n))
      })
    }),
      (oc = function (e, t) {
        ;((this.type = e), Object.assign(this, t))
      }),
      (sc = { type: `SKIP_WAITING` }),
      (cc = (function (e) {
        function t(t, n) {
          var r, i
          return (
            n === void 0 && (n = {}),
            ((r = e.call(this) || this).nn = {}),
            (r.tn = 0),
            (r.rn = new ac()),
            (r.en = new ac()),
            (r.on = new ac()),
            (r.un = 0),
            (r.an = new Set()),
            (r.cn = function () {
              var e = r.fn,
                t = e.installing
              ;(r.tn > 0 ||
              !tc(t.scriptURL, r.sn.toString()) ||
              performance.now() > r.un + 6e4
                ? ((r.vn = t), e.removeEventListener(`updatefound`, r.cn))
                : ((r.hn = t), r.an.add(t), r.rn.resolve(t)),
                ++r.tn,
                t.addEventListener(`statechange`, r.ln))
            }),
            (r.ln = function (e) {
              var t = r.fn,
                n = e.target,
                i = n.state,
                a = n === r.vn,
                o = { sw: n, isExternal: a, originalEvent: e }
              ;(!a && r.mn && (o.isUpdate = !0),
                r.dispatchEvent(new oc(i, o)),
                i === `installed`
                  ? (r.wn = self.setTimeout(function () {
                      i === `installed` &&
                        t.waiting === n &&
                        r.dispatchEvent(new oc(`waiting`, o))
                    }, 200))
                  : i === `activating` &&
                    (clearTimeout(r.wn), a || r.en.resolve(n)))
            }),
            (r.yn = function (e) {
              var t = r.hn,
                n = t !== navigator.serviceWorker.controller
              ;(r.dispatchEvent(
                new oc(`controlling`, {
                  isExternal: n,
                  originalEvent: e,
                  sw: t,
                  isUpdate: r.mn,
                }),
              ),
                n || r.on.resolve(t))
            }),
            (r.gn =
              ((i = function (e) {
                var t = e.data,
                  n = e.ports,
                  i = e.source
                return nc(r.getSW(), function () {
                  r.an.has(i) &&
                    r.dispatchEvent(
                      new oc(`message`, {
                        data: t,
                        originalEvent: e,
                        ports: n,
                        sw: i,
                      }),
                    )
                })
              }),
              function () {
                var e = [...arguments]
                try {
                  return Promise.resolve(i.apply(this, e))
                } catch (e) {
                  return Promise.reject(e)
                }
              })),
            (r.sn = t),
            (r.nn = n),
            navigator.serviceWorker.addEventListener(`message`, r.gn),
            r
          )
        }
        var n,
          r = e
        ;(((n = t).prototype = Object.create(r.prototype)),
          (n.prototype.constructor = n),
          $s(n, r))
        var i = t.prototype
        return (
          (i.register = function (e) {
            var t = (e === void 0 ? {} : e).immediate,
              n = t !== void 0 && t
            try {
              var r = this
              return nc(
                (function (e, t) {
                  var n = e()
                  return n && n.then ? n.then(t) : t(n)
                })(
                  function () {
                    if (!n && document.readyState !== `complete`)
                      return ic(
                        new Promise(function (e) {
                          return window.addEventListener(`load`, e)
                        }),
                      )
                  },
                  function () {
                    return (
                      (r.mn = !!navigator.serviceWorker.controller),
                      (r.dn = r.pn()),
                      nc(r.bn(), function (e) {
                        ;((r.fn = e),
                          r.dn &&
                            ((r.hn = r.dn),
                            r.en.resolve(r.dn),
                            r.on.resolve(r.dn),
                            r.dn.addEventListener(`statechange`, r.ln, {
                              once: !0,
                            })))
                        var t = r.fn.waiting
                        return (
                          t &&
                            tc(t.scriptURL, r.sn.toString()) &&
                            ((r.hn = t),
                            Promise.resolve()
                              .then(function () {
                                r.dispatchEvent(
                                  new oc(`waiting`, {
                                    sw: t,
                                    wasWaitingBeforeRegister: !0,
                                  }),
                                )
                              })
                              .then(function () {})),
                          r.hn && (r.rn.resolve(r.hn), r.an.add(r.hn)),
                          r.fn.addEventListener(`updatefound`, r.cn),
                          navigator.serviceWorker.addEventListener(
                            `controllerchange`,
                            r.yn,
                          ),
                          r.fn
                        )
                      })
                    )
                  },
                ),
              )
            } catch (e) {
              return Promise.reject(e)
            }
          }),
          (i.update = function () {
            try {
              return this.fn ? nc(ic(this.fn.update())) : nc()
            } catch (e) {
              return Promise.reject(e)
            }
          }),
          (i.getSW = function () {
            return this.hn === void 0
              ? this.rn.promise
              : Promise.resolve(this.hn)
          }),
          (i.messageSW = function (e) {
            try {
              return nc(this.getSW(), function (t) {
                return Ys(t, e)
              })
            } catch (e) {
              return Promise.reject(e)
            }
          }),
          (i.messageSkipWaiting = function () {
            this.fn && this.fn.waiting && Ys(this.fn.waiting, sc)
          }),
          (i.pn = function () {
            var e = navigator.serviceWorker.controller
            return e && tc(e.scriptURL, this.sn.toString()) ? e : void 0
          }),
          (i.bn = function () {
            try {
              var e = this
              return nc(
                (function (e, t) {
                  try {
                    var n = e()
                  } catch (e) {
                    return t(e)
                  }
                  return n && n.then ? n.then(void 0, t) : n
                })(
                  function () {
                    return nc(
                      navigator.serviceWorker.register(e.sn, e.nn),
                      function (t) {
                        return ((e.un = performance.now()), t)
                      },
                    )
                  },
                  function (e) {
                    throw e
                  },
                ),
              )
            } catch (e) {
              return Promise.reject(e)
            }
          }),
          Zs(t, [
            {
              key: `active`,
              get: function () {
                return this.en.promise
              },
            },
            {
              key: `controlling`,
              get: function () {
                return this.on.promise
              },
            },
          ])
        )
      })(
        (function () {
          function e() {
            this.Pn = new Map()
          }
          var t = e.prototype
          return (
            (t.addEventListener = function (e, t) {
              this.jn(e).add(t)
            }),
            (t.removeEventListener = function (e, t) {
              this.jn(e).delete(t)
            }),
            (t.dispatchEvent = function (e) {
              e.target = this
              for (var t, n = Qs(this.jn(e.type)); !(t = n()).done;)
                (0, t.value)(e)
            }),
            (t.jn = function (e) {
              return (
                this.Pn.has(e) || this.Pn.set(e, new Set()),
                this.Pn.get(e)
              )
            }),
            e
          )
        })(),
      )))
  }),
  uc = `true`,
  dc = `false`,
  fc = uc === `true`,
  pc = dc === `true`
function mc(e = {}) {
  let {
      immediate: t = !1,
      onNeedReload: n,
      onNeedRefresh: r,
      onOfflineReady: i,
      onRegistered: a,
      onRegisteredSW: o,
      onRegisterError: s,
    } = e,
    c,
    l,
    u,
    d = async (e = !0) => {
      ;(await l, fc || u?.())
    }
  async function f() {
    if (`serviceWorker` in navigator) {
      if (
        ((c = await qs(
          async () => {
            let { Workbox: e } = await Promise.resolve().then(() => (lc(), Js))
            return { Workbox: e }
          },
          void 0,
        )
          .then(
            ({ Workbox: e }) =>
              new e(`./sw.js`, { scope: `./`, type: `classic` }),
          )
          .catch((e) => {
            s?.(e)
          })),
        !c)
      )
        return
      if (
        ((u = () => {
          c?.messageSkipWaiting()
        }),
        !pc)
      ) {
        if (fc)
          (c.addEventListener(`activated`, (e) => {
            ;(e.isUpdate || e.isExternal) &&
              (n ? n() : window.location.reload())
          }),
            c.addEventListener(`installed`, (e) => {
              e.isUpdate || i?.()
            }))
        else {
          let e = !1,
            t = () => {
              ;((e = !0),
                c?.addEventListener(`controlling`, (e) => {
                  e.isUpdate && (n ? n() : window.location.reload())
                }),
                r?.())
            }
          ;(c.addEventListener(`installed`, (n) => {
            n.isUpdate === void 0
              ? n.isExternal === void 0
                ? !e && i?.()
                : n.isExternal
                  ? t()
                  : !e && i?.()
              : n.isUpdate || i?.()
          }),
            c.addEventListener(`waiting`, t))
        }
      }
      c.register({ immediate: t })
        .then((e) => {
          o ? o(`./sw.js`, e) : a?.(e)
        })
        .catch((e) => {
          s?.(e)
        })
    }
  }
  return ((l = f()), d)
}
var hc = (e) => e.startsWith(`/`)
function gc(e) {
  return (
    typeof e == `object` ||
    `displayName` in e ||
    `props` in e ||
    `__vccOpts` in e
  )
}
function _c(e) {
  return (
    e.__esModule ||
    e[Symbol.toStringTag] === `Module` ||
    (e.default && gc(e.default))
  )
}
var $ = Object.assign
function vc(e, t) {
  let n = {}
  for (let r in t) {
    let i = t[r]
    n[r] = bc(i) ? i.map(e) : e(i)
  }
  return n
}
var yc = () => {},
  bc = Array.isArray
function xc(e, t) {
  let n = {}
  for (let r in e) n[r] = r in t ? t[r] : e[r]
  return n
}
var Sc = Symbol(``)
function Cc(e, t) {
  return $(Error(), { type: e, [Sc]: !0 }, t)
}
function wc(e, t) {
  return e instanceof Error && Sc in e && (t == null || !!(e.type & t))
}
var Tc = Symbol(``),
  Ec = Symbol(``),
  Dc = Symbol(``),
  Oc = Symbol(``),
  kc = Symbol(``),
  Ac = Symbol(``),
  jc = typeof document < `u`,
  Mc = /#/g,
  Nc = /&/g,
  Pc = /\//g,
  Fc = /=/g,
  Ic = /\?/g,
  Lc = /\+/g,
  Rc = /'/g,
  zc = /%5B/g,
  Bc = /%5D/g,
  Vc = /%5E/g,
  Hc = /%60/g,
  Uc = /%7B/g,
  Wc = /%7C/g,
  Gc = /%7D/g,
  Kc = /%20/g
function qc(e) {
  return e == null
    ? ``
    : encodeURI(`` + e)
        .replace(Wc, `|`)
        .replace(zc, `[`)
        .replace(Bc, `]`)
}
function Jc(e) {
  return qc(e).replace(Uc, `{`).replace(Gc, `}`).replace(Vc, `^`)
}
function Yc(e) {
  return qc(e)
    .replace(Lc, `%2B`)
    .replace(Kc, `+`)
    .replace(Mc, `%23`)
    .replace(Nc, `%26`)
    .replace(Rc, `%27`)
    .replace(Hc, '`')
    .replace(Uc, `{`)
    .replace(Gc, `}`)
    .replace(Vc, `^`)
}
function Xc(e) {
  return Yc(e).replace(Fc, `%3D`)
}
function Zc(e) {
  return qc(e).replace(Mc, `%23`).replace(Ic, `%3F`)
}
function Qc(e) {
  return Zc(e).replace(Pc, `%2F`)
}
function $c(e) {
  if (e == null) return null
  try {
    return decodeURIComponent(`` + e)
  } catch {}
  return `` + e
}
var el = /\/$/,
  tl = (e) => e.replace(el, ``)
function nl(e, t, n = `/`) {
  let r,
    i = {},
    a = ``,
    o = ``,
    s = t.indexOf(`#`),
    c = t.indexOf(`?`)
  return (
    (c = s >= 0 && c > s ? -1 : c),
    c >= 0 &&
      ((r = t.slice(0, c)),
      (a = t.slice(c, s > 0 ? s : t.length)),
      (i = e(a.slice(1)))),
    s >= 0 && ((r ??= t.slice(0, s)), (o = t.slice(s, t.length))),
    (r = ul(r ?? t, n)),
    { fullPath: r + a + o, path: r, query: i, hash: $c(o) }
  )
}
function rl(e, t) {
  let n = t.query ? e(t.query) : ``
  return t.path + (n && `?`) + n + (t.hash || ``)
}
function il(e, t) {
  return !t || !e.toLowerCase().startsWith(t.toLowerCase())
    ? e
    : e.slice(t.length) || `/`
}
function al(e, t, n) {
  let r = t.matched.length - 1,
    i = n.matched.length - 1
  return (
    r > -1 &&
    r === i &&
    ol(t.matched[r], n.matched[i]) &&
    sl(t.params, n.params) &&
    e(t.query) === e(n.query) &&
    t.hash === n.hash
  )
}
function ol(e, t) {
  return (e.aliasOf || e) === (t.aliasOf || t)
}
function sl(e, t) {
  if (Object.keys(e).length !== Object.keys(t).length) return !1
  for (var n in e) if (!cl(e[n], t[n])) return !1
  return !0
}
function cl(e, t) {
  return bc(e)
    ? ll(e, t)
    : bc(t)
      ? ll(t, e)
      : (e && e.valueOf()) === (t && t.valueOf())
}
function ll(e, t) {
  return bc(t)
    ? e.length === t.length && e.every((e, n) => e === t[n])
    : e.length === 1 && e[0] === t
}
function ul(e, t) {
  if (hc(e)) return e
  if (!e) return t
  let n = t.split(`/`),
    r = e.split(`/`),
    i = r[r.length - 1]
  ;(i === `..` || i === `.`) && r.push(``)
  let a = n.length - 1,
    o,
    s
  for (o = 0; o < r.length; o++)
    if (((s = r[o]), s !== `.`)) {
      if (s === `..`) a > 1 && a--
      else break
    }
  return n.slice(0, a).join(`/`) + `/` + r.slice(o).join(`/`)
}
var dl = {
  path: `/`,
  name: void 0,
  params: {},
  query: {},
  hash: ``,
  fullPath: `/`,
  matched: [],
  meta: {},
  redirectedFrom: void 0,
}
function fl(e) {
  let t = {}
  for (let n in dl)
    Object.defineProperty(t, n, { get: () => e.value[n], enumerable: !0 })
  return qt(t)
}
function pl(e) {
  return typeof e == `string` || (e && typeof e == `object`)
}
function ml(e) {
  return typeof e == `string` || typeof e == `symbol`
}
function hl(e) {
  let t = Gn(Dc),
    n = Gn(Oc),
    r = Q(() => {
      let n = R(e.to)
      return t.resolve(n)
    }),
    i = Q(() => {
      let { matched: e } = r.value,
        { length: t } = e,
        i = e[t - 1],
        a = n.matched
      if (!i || !a.length) return -1
      let o = a.findIndex(ol.bind(null, i))
      if (o > -1) return o
      let s = xl(e[t - 2])
      return t > 1 && xl(i) === s && a[a.length - 1].path !== s
        ? a.findIndex(ol.bind(null, e[t - 2]))
        : o
    }),
    a = Q(() => i.value > -1 && bl(n.params, r.value.params)),
    o = Q(
      () =>
        i.value > -1 &&
        i.value === n.matched.length - 1 &&
        sl(n.params, r.value.params),
    )
  function s(n = {}) {
    if (yl(n)) {
      n.preventDefault?.()
      let r = t[R(e.replace) ? `replace` : `push`](R(e.to)).catch(yc)
      return (
        e.viewTransition &&
          typeof document < `u` &&
          `startViewTransition` in document &&
          document.startViewTransition(() => r),
        r
      )
    }
    return Promise.resolve()
  }
  return {
    route: r,
    href: Q(() => r.value.href),
    isActive: a,
    isExactActive: o,
    navigate: s,
  }
}
function gl(e) {
  return e.length === 1 ? e[0] : e
}
var _l = mr({
    name: `RouterLink`,
    compatConfig: { MODE: 3 },
    props: {
      to: { type: [String, Object], required: !0 },
      replace: Boolean,
      activeClass: String,
      exactActiveClass: String,
      custom: Boolean,
      ariaCurrentValue: { type: String, default: `page` },
      viewTransition: Boolean,
    },
    useLink: hl,
    setup(e, { slots: t }) {
      let n = Kt(hl(e)),
        { options: r } = Gn(Dc),
        i = Q(() => ({
          [Sl(e.activeClass, r.linkActiveClass, `router-link-active`)]:
            n.isActive,
          [Sl(
            e.exactActiveClass,
            r.linkExactActiveClass,
            `router-link-exact-active`,
          )]: n.isExactActive,
        }))
      return () => {
        let r = t.default && gl(t.default(n))
        return e.custom
          ? r
          : Xa(
              `a`,
              {
                'aria-current': n.isExactActive ? e.ariaCurrentValue : null,
                href: n.href,
                onClick: n.navigate,
                class: i.value,
              },
              r,
            )
      }
    },
  }),
  vl = /\b_blank\b/i
function yl(e, t = e.currentTarget) {
  return !(
    e.metaKey ||
    e.altKey ||
    e.ctrlKey ||
    e.shiftKey ||
    e.defaultPrevented ||
    e.button ||
    vl.test(t?.getAttribute?.(`target`) || ``)
  )
}
function bl(e, t) {
  for (let n in t) {
    let r = t[n],
      i = e[n]
    if (bc(r)) {
      if (
        !bc(i) ||
        i.length !== r.length ||
        r.some((e, t) => e.valueOf() !== i[t].valueOf())
      )
        return !1
    } else if (r !== i) return !1
  }
  return !0
}
function xl(e) {
  return e ? (e.aliasOf ? e.aliasOf.path : e.path) : ``
}
var Sl = (e, t, n) => e ?? t ?? n
function Cl(e) {
  if (!e) {
    if (jc) {
      let t = document.querySelector(`base`)
      ;((e = (t && t.getAttribute(`href`)) || `/`),
        (e = e.replace(/^\w+:\/\/[^/]+/, ``)))
    } else e = `/`
  }
  return (e[0] !== `/` && e[0] !== `#` && (e = `/` + e), tl(e))
}
var wl = /^[^#]+#/
function Tl(e, t) {
  return e.replace(wl, `#`) + t
}
function El(e, t) {
  let n = document.documentElement.getBoundingClientRect(),
    r = e.getBoundingClientRect()
  return {
    behavior: t.behavior,
    left: r.left - n.left - (t.left || 0),
    top: r.top - n.top - (t.top || 0),
  }
}
function Dl(e) {
  let t
  if (`el` in e) {
    let n = e.el,
      r = typeof n == `string` && n.startsWith(`#`),
      i =
        typeof n == `string`
          ? r
            ? document.getElementById(n.slice(1))
            : document.querySelector(n)
          : n
    if (!i) return
    t = El(i, e)
  } else t = e
  ;`scrollBehavior` in document.documentElement.style
    ? window.scrollTo(t)
    : window.scrollTo(
        t.left == null ? window.scrollX : t.left,
        t.top == null ? window.scrollY : t.top,
      )
}
var Ol = `vue-router:scroll`
function kl() {
  try {
    return $({}, JSON.parse(sessionStorage[Ol]))
  } catch {
    return {}
  }
}
var Al = kl()
function jl() {
  try {
    sessionStorage[Ol] = JSON.stringify(Al)
  } catch {}
}
function Ml(e, t) {
  return (history.state ? history.state.position - t : -1) + e
}
function Nl(e, t = 0) {
  history.scrollRestoration === `manual` &&
    ((Al[Ml(e, t)] = { left: window.scrollX, top: window.scrollY }), jl())
}
function Pl(e) {
  let t = Ml(e, 0),
    n = Al[t]
  return (delete Al[t], jl(), n)
}
function Fl(e, t = !1) {
  for (let n in Al) {
    let r = parseInt(n, 10)
    ;(r === e || (!t && r > e)) && delete Al[n]
  }
  jl()
}
function Il(e) {
  let t = {}
  if (e === `` || e === `?`) return t
  let n = (e[0] === `?` ? e.slice(1) : e).split(`&`)
  for (let e = 0; e < n.length; ++e) {
    let r = n[e].replace(Lc, ` `),
      i = r.indexOf(`=`),
      a = $c(i < 0 ? r : r.slice(0, i)),
      o = i < 0 ? null : $c(r.slice(i + 1))
    if (a in t) {
      let e = t[a]
      ;(bc(e) || (e = t[a] = [e]), e.push(o))
    } else t[a] = o
  }
  return t
}
function Ll(e) {
  let t = ``
  for (let n in e) {
    let r = e[n]
    ;((n = Xc(n)),
      r == null
        ? r !== void 0 && (t += (t.length ? `&` : ``) + n)
        : (bc(r) ? r.map((e) => e && Yc(e)) : [r && Yc(r)]).forEach((e) => {
            e !== void 0 &&
              ((t += (t.length ? `&` : ``) + n), e != null && (t += `=` + e))
          }))
  }
  return t
}
function Rl(e) {
  let t = {}
  for (let n in e) {
    let r = e[n]
    r !== void 0 &&
      (t[n] = bc(r)
        ? r.map((e) => (e == null ? null : `` + e))
        : r == null
          ? r
          : `` + r)
  }
  return t
}
function zl() {
  let e = []
  function t(t) {
    return (
      e.push(t),
      () => {
        let n = e.indexOf(t)
        n > -1 && e.splice(n, 1)
      }
    )
  }
  function n() {
    e = []
  }
  return { add: t, list: () => e.slice(), reset: n }
}
function Bl(e, t, n, r, i, a = (e) => e()) {
  let o = r && (r.enterCallbacks[i] = r.enterCallbacks[i] || [])
  return () =>
    new Promise((s, c) => {
      let l = (e) => {
          e === !1
            ? c(Cc(4, { from: n, to: t }))
            : e instanceof Error
              ? c(e)
              : pl(e)
                ? c(Cc(2, { from: t, to: e }))
                : (o &&
                    r.enterCallbacks[i] === o &&
                    typeof e == `function` &&
                    o.push(e),
                  s())
        },
        u = a(() => e.call(r ? r.instances[i] : void 0, t, n, l)),
        d = Promise.resolve(u)
      ;(e.length < 3 && (d = d.then(l)), d.catch((e) => c(e)))
    })
}
function Vl(e, t) {
  return e.__vapor ? void 0 : (e.__vccOpts || e)[t]
}
function Hl(e, t, n, r, i = (e) => e()) {
  let a = []
  for (let o of e)
    for (let e in o.components) {
      let s = o.components[e]
      if (t === `beforeRouteEnter` || o.instances[e]) {
        if (gc(s)) {
          let c = Vl(s, t)
          c && a.push(Bl(c, n, r, o, e, i))
        } else {
          let c = s()
          a.push(() =>
            c.then((a) => {
              if (!a)
                throw Error(`Couldn't resolve component "${e}" at "${o.path}"`)
              let s = _c(a) ? a.default : a
              ;((o.mods[e] = a), (o.components[e] = s))
              let c = Vl(s, t)
              return c && Bl(c, n, r, o, e, i)()
            }),
          )
        }
      }
    }
  return a
}
function Ul(e, t) {
  let n = [],
    r = [],
    i = [],
    a = Math.max(t.matched.length, e.matched.length)
  for (let o = 0; o < a; o++) {
    let a = t.matched[o]
    a && (e.matched.find((e) => ol(e, a)) ? r.push(a) : n.push(a))
    let s = e.matched[o]
    s && (t.matched.find((e) => ol(e, s)) || i.push(s))
  }
  return [n, r, i]
}
var Wl = { name: { type: String, default: `default` }, route: Object }
function Gl(e) {
  let t = Gn(kc),
    n = Q(() => e.route || t.value),
    r = Gn(Ec, 0),
    i = Q(() => {
      let e = R(r),
        { matched: t } = n.value,
        i
      for (; (i = t[e]) && !i.components;) e++
      return e
    }),
    a = Q(() => n.value.matched[i.value])
  ;(Wn(
    Ec,
    Q(() => i.value + 1),
  ),
    Wn(Tc, a),
    Wn(kc, n),
    Wn(Oc, fl(n)))
  let o = new Set()
  Wn(Ac, o)
  let s = nn(),
    c = dl
  return (
    Yn(
      () => [s.value, a.value, e.name],
      ([e, t, n], [r, i, a]) => {
        ;(t &&
          i &&
          i !== t &&
          e &&
          e === r &&
          (t.leaveGuards.size || (t.leaveGuards = i.leaveGuards),
          t.updateGuards.size || (t.updateGuards = i.updateGuards)),
          !e ||
            !t ||
            (i && ol(t, i) && r) ||
            (t.enterCallbacks[n] || []).forEach((t) => t(e)))
      },
      { flush: `post` },
    ),
    [
      n,
      a,
      s,
      (e) => {
        if (c !== e && n.value === e) {
          let t = c
          c = e
          for (let n of o) n(e, t)
        }
      },
    ]
  )
}
var Kl = mr({
  name: `RouterView`,
  inheritAttrs: !1,
  props: Wl,
  compatConfig: { MODE: 3 },
  setup(e, { attrs: t, slots: n }) {
    let [r, i, a, o, s] = Gl(e),
      { app: c } = Na().appContext
    return () => {
      let s = r.value,
        l = e.name,
        u = i.value,
        d = u && u.components[l]
      if (!d) return ql(n.default, { Component: d, route: s })
      let f = (e) => {
          ;((u.instances[l] = a.value),
            kn(() => {
              for (; !e.el && e.component;) e = e.component.subTree
              e.el?.getRootNode() === c._container.getRootNode() && o(s)
            }))
        },
        p = u.props[l],
        m = Xa(
          d,
          $(
            {},
            p
              ? p === !0
                ? s.params
                : typeof p == `function`
                  ? p(s)
                  : p
              : null,
            t,
            {
              onVnodeUnmounted: (e) => {
                e.component.isUnmounted && (u.instances[l] = null)
              },
              onVnodeMounted: f,
              onVnodeUpdated: f,
              ref: a,
            },
          ),
        )
      return ql(n.default, { Component: m, route: s }) || m
    }
  },
})
function ql(e, t) {
  if (!e) return null
  let n = e(t)
  return n.length === 1 ? n[0] : n
}
var Jl = Kl
function Yl() {
  return Gn(Dc)
}
function Xl(e) {
  return Gn(Oc)
}
function Zl(e, t) {
  let { pathname: n, search: r, hash: i } = t,
    a = e.indexOf(`#`)
  if (a > -1) {
    let t = i.includes(e.slice(a)) ? e.slice(a).length : 1,
      n = i.slice(t)
    return (n[0] !== `/` && (n = `/` + n), il(n, ``))
  }
  return il(n, e) + r + i
}
function Ql(e, t, n, r) {
  let i = [],
    a = [],
    o = null,
    s = ({ state: a }) => {
      let s = Zl(e, location),
        c = n.value,
        l = t.value,
        u = 0
      if (a) {
        if (((n.value = s), (t.value = a), o && o === c)) {
          o = null
          return
        }
        u = l ? a.position - l.position : 0
      } else r(s)
      i.forEach((e) => {
        e(n.value, c, {
          delta: u,
          type: `pop`,
          direction: u ? (u > 0 ? `forward` : `back`) : ``,
        })
      })
    }
  function c() {
    o = n.value
  }
  function l(e) {
    i.push(e)
    let t = () => {
      let t = i.indexOf(e)
      t > -1 && i.splice(t, 1)
    }
    return (a.push(t), t)
  }
  function u() {
    Nl(n.value)
  }
  function d() {
    for (let e of a) e()
    ;((a = []),
      window.removeEventListener(`popstate`, s),
      window.removeEventListener(`pagehide`, u))
  }
  return (
    window.addEventListener(`popstate`, s),
    window.addEventListener(`pagehide`, u),
    { pauseListeners: c, listen: l, destroy: d }
  )
}
function $l(e, t, n, r = !1) {
  return {
    back: e,
    current: t,
    forward: n,
    replaced: r,
    position: window.history.length,
  }
}
function eu(e) {
  let { history: t, location: n } = window,
    r = { value: Zl(e, n) },
    i = { value: t.state }
  i.value ||
    a(
      r.value,
      {
        back: null,
        current: r.value,
        forward: null,
        position: t.length - 1,
        replaced: !0,
      },
      !0,
    )
  function a(r, a, o) {
    let s = e.indexOf(`#`),
      c =
        s > -1
          ? (n.host && document.querySelector(`base`) ? e : e.slice(s)) + r
          : `/.` + e + r
    try {
      ;(t[o ? `replaceState` : `pushState`](a, ``, c), (i.value = a))
    } catch (e) {
      ;(console.error(e), n[o ? `replace` : `assign`](c))
    }
  }
  function o(e, n) {
    let o = $({}, t.state, $l(i.value.back, e, i.value.forward, !0), n, {
      position: i.value.position,
    })
    ;(a(e, o, !0), Fl(o.position, !0), (r.value = e))
  }
  function s(e, n) {
    let o = $({}, i.value, t.state, { forward: e })
    ;(a(o.current, o, !0),
      Fl(o.position),
      Nl(o.current),
      a(e, $({}, $l(r.value, e, null), { position: o.position + 1 }, n), !1),
      (r.value = e))
  }
  return { location: r, state: i, push: s, replace: o }
}
function tu(e) {
  e = Cl(e)
  let t = eu(e),
    n = Ql(e, t.state, t.location, t.replace)
  function r(e, t = !0) {
    ;(t || n.pauseListeners(), history.go(e))
  }
  let i = $(
    { location: ``, base: e, go: r, createHref: Tl.bind(null, e) },
    t,
    n,
  )
  return (
    Object.defineProperty(i, 'location', {
      enumerable: !0,
      get: () => t.location.value,
    }),
    Object.defineProperty(i, 'state', {
      enumerable: !0,
      get: () => t.state.value,
    }),
    i
  )
}
function nu(e) {
  return (
    (e = location.host ? e || location.pathname + location.search : ``),
    e.includes(`#`) || (e += `#`),
    tu(e)
  )
}
var ru = { type: 0, value: `` },
  iu = /[a-zA-Z0-9_]/
function au(e) {
  if (!e) return [[]]
  if (e === `/`) return [[ru]]
  if (!hc(e)) throw Error(`Invalid path "${e}"`)
  function t(e) {
    throw Error(`ERR (${n})/"${l}": ${e}`)
  }
  let n = 0,
    r = n,
    i = [],
    a
  function o() {
    ;(a && i.push(a), (a = []))
  }
  let s = 0,
    c,
    l = ``,
    u = ``
  function d() {
    if (!l) return
    let r = a[a.length - 1]
    if (r?.type === 1 && r.repeatable) throw SyntaxError(`Invalid path "${e}"`)
    if (n === 0) a.push({ type: 0, value: l })
    else if (n === 1 || n === 2 || n === 3) {
      if (a.length && (c === `*` || c === `+`))
        throw SyntaxError(`Invalid path "${e}"`)
      a.push({
        type: 1,
        value: l,
        regexp: u,
        repeatable: c === `*` || c === `+`,
        optional: c === `*` || c === `?`,
      })
    } else t(`Invalid state to consume buffer`)
    l = ``
  }
  function f() {
    l += c
  }
  for (; s < e.length;)
    switch (((c = e[s++]), n)) {
      case 0:
        c === `\\`
          ? ((r = n), (n = 4))
          : c === `/`
            ? (l && d(), o())
            : c === `:`
              ? (d(), (n = 1))
              : f()
        break
      case 4:
        ;(f(), (n = r))
        break
      case 1:
        c === `(`
          ? (n = 2)
          : iu.test(c)
            ? f()
            : (d(), (n = 0), c !== `*` && c !== `?` && c !== `+` && s--)
        break
      case 2:
        c === `)`
          ? u[u.length - 1] == `\\`
            ? (u = u.slice(0, -1) + c)
            : (n = 3)
          : (u += c)
        break
      case 3:
        ;(d(), (n = 0), c !== `*` && c !== `?` && c !== `+` && s--, (u = ``))
        break
      default:
        t(`Unknown state`)
    }
  return (
    n === 2 && t(`Unfinished custom RegExp for param "${l}"`),
    d(),
    o(),
    i
  )
}
var ou = `[^/]+?`,
  su = { sensitive: !1, strict: !1, start: !0, end: !0 },
  cu = /[.+*?^${}()[\]/\\|]/g
function lu(e, t) {
  let n = $({}, su, t),
    r = [],
    i = n.start ? `^` : ``,
    a = [],
    o = e.some((e) =>
      e.some((e) => e.type === 1 && /\\[1-9k]/.test(e.regexp || ``)),
    )
  for (let t of e) {
    let e = t.length ? [] : [90]
    n.strict && !t.length && (i += `/`)
    for (let r = 0; r < t.length; r++) {
      let s = t[r],
        c = 40 + (n.sensitive ? 0.25 : 0)
      if (s.type === 0)
        (r || (i += `/`), (i += s.value.replace(cu, `\\$&`)), (c += 40))
      else if (s.type === 1) {
        let { value: e, repeatable: n, optional: l, regexp: u } = s
        a.push({ name: e, repeatable: n, optional: l })
        let d = u || ou
        if (d !== ou) {
          c += 10
          try {
            RegExp(`(${d})`)
          } catch (t) {
            throw Error(
              `Invalid custom RegExp for param "${e}" (${d}): ` + t.message,
            )
          }
        }
        let f =
            n && d !== `.+` && d !== `.*`
              ? `((?:${d})(?:/(?:${d}))*)`
              : `(${d})`,
          p = t[r + 1],
          m = t[r + 2]
        ;(o ||
          u ||
          n ||
          !m ||
          m.type !== 1 ||
          m.regexp ||
          p.type !== 0 ||
          (f = `([^/](?:(?!${p.value.replace(cu, `\\$&`)})[^/])*)`),
          r || (f = l && t.length < 2 ? `(?:/${f})` : `/` + f),
          l && (f += `?`),
          (i += f),
          (c += 20),
          l && (c += -8),
          n && (c += -20),
          d === `.*` && (c += -50))
      }
      e.push(c)
    }
    r.push(e)
  }
  if (n.strict && n.end) {
    let e = r.length - 1
    r[e][r[e].length - 1] += 0.7000000000000001
  }
  ;(n.strict || (i += `/?`),
    n.end ? (i += `$`) : n.strict && !i.endsWith(`/`) && (i += `(?:/|$)`))
  let s = new RegExp(i, n.sensitive ? `` : `i`)
  function c(e) {
    let t = e.match(s),
      n = {}
    if (!t) return null
    for (let e = 1; e < t.length; e++) {
      let r = t[e] || ``,
        i = a[e - 1]
      n[i.name] = r && i.repeatable ? r.split(`/`) : r
    }
    return n
  }
  function l(t) {
    let n = ``,
      r = !1
    for (let i of e) {
      ;((r && n.endsWith(`/`)) || (n += `/`), (r = !1))
      for (let e of i)
        if (e.type === 0) n += e.value
        else if (e.type === 1) {
          let { value: a, repeatable: o, optional: s } = e,
            c = a in t ? t[a] : ``
          if (bc(c) && !o)
            throw Error(
              `Provided param "${a}" is an array but it is not repeatable (* or + modifiers)`,
            )
          let l = bc(c) ? c.join(`/`) : c
          if (!l) {
            if (s)
              i.length < 2 &&
                (n.endsWith(`/`) ? (n = n.slice(0, -1)) : (r = !0))
            else throw Error(`Missing required param "${a}"`)
          }
          n += l
        }
    }
    return n || `/`
  }
  return { re: s, score: r, keys: a, parse: c, stringify: l }
}
function uu(e, t) {
  let n = 0
  for (; n < e.length && n < t.length;) {
    let r = t[n] - e[n]
    if (r) return r
    n++
  }
  return e.length < t.length
    ? e.length === 1 && e[0] === 80
      ? -1
      : 1
    : e.length > t.length
      ? t.length === 1 && t[0] === 80
        ? 1
        : -1
      : 0
}
function du(e, t) {
  let n = 0,
    r = e.score,
    i = t.score
  for (; n < r.length && n < i.length;) {
    let e = uu(r[n], i[n])
    if (e) return e
    n++
  }
  if (Math.abs(i.length - r.length) === 1) {
    if (fu(r)) return 1
    if (fu(i)) return -1
  }
  return i.length - r.length
}
function fu(e) {
  let t = e[e.length - 1]
  return e.length > 0 && t[t.length - 1] < 0
}
var pu = { strict: !1, end: !0, sensitive: !1 }
function mu(e, t, n) {
  let r = $(lu(au(e.path), n), {
    record: e,
    parent: t,
    children: [],
    alias: [],
  })
  return (t && !r.record.aliasOf == !t.record.aliasOf && t.children.push(r), r)
}
function hu(e, t) {
  let n = [],
    r = new Map()
  t = xc(pu, t)
  function i(e) {
    return r.get(e)
  }
  function a(e, n, r) {
    let i = !r,
      s = _u(e)
    s.aliasOf = r && r.record
    let l = xc(t, e),
      u = [s]
    if (`alias` in e) {
      let t = typeof e.alias == `string` ? [e.alias] : e.alias
      for (let e of t)
        u.push(
          _u(
            $({}, s, {
              components: r ? r.record.components : s.components,
              path: e,
              aliasOf: r ? r.record : s,
            }),
          ),
        )
    }
    let d, f
    for (let t of u) {
      let { path: u } = t
      if (n && !hc(u)) {
        let e = n.record.path,
          r = e[e.length - 1] === `/` ? `` : `/`
        t.path = n.record.path + (u && r + u)
      }
      if (
        ((d = mu(t, n, l)),
        r
          ? r.alias.push(d)
          : ((f ||= d),
            f !== d && f.alias.push(d),
            i && e.name && !yu(d) && o(e.name)),
        wu(d) && c(d),
        s.children)
      ) {
        let e = s.children
        for (let t = 0; t < e.length; t++) a(e[t], d, r && r.children[t])
      }
      r ||= d
    }
    return f
      ? () => {
          o(f)
        }
      : yc
  }
  function o(e) {
    if (ml(e)) {
      let t = r.get(e)
      t &&
        (r.delete(e),
        n.splice(n.indexOf(t), 1),
        t.children.forEach(o),
        t.alias.forEach(o))
    } else {
      let t = n.indexOf(e)
      ;(t > -1 && (n.splice(t, 1), e.record.name && r.delete(e.record.name)),
        e.children.forEach(o),
        e.alias.forEach(o))
    }
  }
  function s() {
    return n
  }
  function c(e) {
    let t = Su(e, n)
    ;(n.splice(t, 0, e), e.record.name && !yu(e) && r.set(e.record.name, e))
  }
  function l(e, t) {
    let i,
      a = {},
      o,
      s
    if (`name` in e && e.name) {
      if (((i = r.get(e.name)), !i)) throw Cc(1, { location: e })
      s = i.record.name
      let n = gu(
        t.params,
        i.keys
          .filter((e) => !e.optional)
          .concat(i.parent ? i.parent.keys.filter((e) => e.optional) : [])
          .map((e) => e.name),
      )
      ;((a = $(
        {},
        n,
        e.params &&
          gu(
            e.params,
            i.keys.map((e) => e.name),
          ),
      )),
        xu(i, a, n),
        (o = i.stringify(a)))
    } else if (e.path != null)
      ((o = e.path),
        (i = n.find((e) => e.re.test(o))),
        i &&
          ((a = i.parse(o)),
          (s = i.record.name),
          i.keys.forEach((e) => {
            e.optional && !a[e.name] && delete a[e.name]
          })))
    else {
      if (((i = t.name ? r.get(t.name) : n.find((e) => e.re.test(t.path))), !i))
        throw Cc(1, { location: e, currentLocation: t })
      ;((s = i.record.name),
        (a = $({}, t.params, e.params)),
        xu(i, a, t.params),
        (o = i.stringify(a)))
    }
    let c = [],
      l = i
    for (; l;) (c.unshift(l.record), (l = l.parent))
    return { name: s, path: o, params: a, matched: c, meta: bu(c) }
  }
  e.forEach((e) => a(e))
  function u() {
    ;((n.length = 0), r.clear())
  }
  return {
    addRoute: a,
    resolve: l,
    removeRoute: o,
    clearRoutes: u,
    getRoutes: s,
    getRecordMatcher: i,
  }
}
function gu(e, t) {
  let n = {}
  for (let r of t) r in e && (n[r] = e[r])
  return n
}
function _u(e) {
  let t = {
    path: e.path,
    redirect: e.redirect,
    name: e.name,
    meta: e.meta || {},
    aliasOf: e.aliasOf,
    beforeEnter: e.beforeEnter,
    props: vu(e),
    children: e.children || [],
    instances: {},
    leaveGuards: new Set(),
    updateGuards: new Set(),
    enterCallbacks: {},
    components:
      `components` in e
        ? e.components || null
        : e.component && { default: e.component },
  }
  return (Object.defineProperty(t, 'mods', { value: {} }), t)
}
function vu(e) {
  let t = {},
    n = e.props || !1
  if (`component` in e) t.default = n
  else for (let r in e.components) t[r] = typeof n == `object` ? n[r] : n
  return t
}
function yu(e) {
  for (; e;) {
    if (e.record.aliasOf) return !0
    e = e.parent
  }
  return !1
}
function bu(e) {
  return e.reduce((e, t) => $(e, t.meta), {})
}
function xu(e, t, n) {
  for (let r in t)
    if (t[r] == null) {
      let i = e.keys.find((e) => e.name === r)
      i && !i.optional && r in n ? (t[r] = n[r]) : delete t[r]
    }
}
function Su(e, t) {
  let n = 0,
    r = t.length
  for (; n !== r;) {
    let i = (n + r) >> 1
    du(e, t[i]) < 0 ? (r = i) : (n = i + 1)
  }
  let i = Cu(e)
  return (i && (r = t.lastIndexOf(i, r - 1)), r)
}
function Cu(e) {
  let t = e
  for (; (t = t.parent);) if (wu(t) && du(e, t) === 0) return t
}
function wu({ record: e }) {
  return !!(
    e.name ||
    (e.components && Object.keys(e.components).length) ||
    e.redirect
  )
}
function Tu(e) {
  let t = e.matcher || hu(e.routes, e),
    n = e.parseQuery || Il,
    r = e.stringifyQuery || Ll,
    i = e.history,
    a = zl(),
    o = zl(),
    s = zl(),
    c = nn(dl),
    l = nn(0),
    u = dl
  jc &&
    e.scrollBehavior &&
    `scrollRestoration` in history &&
    (history.scrollRestoration = `manual`)
  let d = vc.bind(null, (e) => `` + e),
    f = vc.bind(null, (e) => (e == null ? e : Qc(e))),
    p = vc.bind(null, $c)
  function m(e, n) {
    let r, i
    ml(e) ? ((r = t.getRecordMatcher(e)), (i = n)) : (i = e)
    let a = t.addRoute(i, r)
    return (
      l.value++,
      () => {
        ;(a(), l.value++)
      }
    )
  }
  function h(e) {
    let n = t.getRecordMatcher(e)
    n && (t.removeRoute(n), l.value++)
  }
  function g() {
    ;(t.clearRoutes(), l.value++)
  }
  function v() {
    return t.getRoutes().map((e) => e.record)
  }
  function y(e) {
    return !!t.getRecordMatcher(e)
  }
  function b(e, a) {
    if ((l.value, typeof e == `string`)) {
      a ||= e.startsWith(`/`) ? dl : c.value
      let r = nl(n, e, a.path),
        o = t.resolve({ path: r.path }, a),
        s = i.createHref(r.fullPath)
      return $(r, o, { params: p(o.params), redirectedFrom: void 0, href: s })
    }
    a = $(
      {},
      a ||
        (e.path != null && e.path.startsWith(`/`) && !(`name` in e && e.name)
          ? dl
          : c.value),
    )
    let o
    e.path == null
      ? ((o = $({}, e, { params: f(e.params) })), (a.params = f(a.params)))
      : (o = $({}, e, { path: nl(n, e.path, a.path).path }))
    let s = t.resolve(o, a),
      u = e.hash || ``
    s.params = d(p(s.params))
    let m = rl(r, $({}, e, { hash: Jc(u), path: s.path })),
      h = i.createHref(m)
    return $(
      { fullPath: m, hash: u, query: r === Ll ? Rl(e.query) : e.query || {} },
      s,
      { redirectedFrom: void 0, href: h },
    )
  }
  function x(e) {
    return typeof e == `string` ? nl(n, e, c.value.path) : $({}, e)
  }
  function S(e, t) {
    if (u !== e) return Cc(8, { from: t, to: e })
  }
  function C(e) {
    return ee(e)
  }
  function w(e) {
    return C($(x(e), { replace: !0 }))
  }
  function T(e, t) {
    let n = e.matched[e.matched.length - 1]
    if (n && n.redirect) {
      let { redirect: r } = n,
        i = typeof r == `function` ? r(e, t) : r
      return (
        typeof i == `string` &&
          ((i = i.includes(`?`) || i.includes(`#`) ? (i = x(i)) : { path: i }),
          (i.params = {})),
        $(
          {
            query: e.query,
            hash: e.hash,
            params: i.path == null ? e.params : {},
          },
          i,
        )
      )
    }
  }
  function ee(e, t) {
    let n = (u = b(e)),
      i = c.value,
      a = e.state,
      o = e.force,
      s = e.replace === !0,
      l = T(n, i)
    if (l)
      return ee(
        $(x(l), {
          state: typeof l == `object` ? $({}, a, l.state) : a,
          force: o,
          replace: s,
        }),
        t || n,
      )
    let d = n
    d.redirectedFrom = t
    let f
    return (
      !o && al(r, i, n) && ((f = Cc(16, { to: d, from: i })), ue(i, i)),
      (f ? Promise.resolve(f) : ne(d, i))
        .catch((e) => (wc(e) ? (wc(e, 2) ? e : le(e)) : ce(e, d, i)))
        .then((e) => {
          if (e) {
            if (wc(e, 2))
              return ee(
                $({ replace: s }, x(e.to), {
                  state: typeof e.to == `object` ? $({}, a, e.to.state) : a,
                  force: o,
                }),
                t || d,
              )
          } else e = ie(d, i, !0, s, a)
          return (re(d, i, e), e)
        })
    )
  }
  function te(e, t) {
    let n = S(e, t)
    return n ? Promise.reject(n) : Promise.resolve()
  }
  function E(e) {
    let t = pe.values().next().value
    return t && typeof t.runWithContext == `function`
      ? t.runWithContext(e)
      : e()
  }
  function ne(e, t) {
    let n,
      [r, i, s] = Ul(e, t)
    n = Hl(r.reverse(), `beforeRouteLeave`, e, t)
    for (let i of r)
      i.leaveGuards.forEach((r) => {
        n.push(Bl(r, e, t))
      })
    let c = te.bind(null, e, t)
    return (
      n.push(c),
      A(n)
        .then(() => {
          n = []
          for (let r of a.list()) n.push(Bl(r, e, t))
          return (n.push(c), A(n))
        })
        .then(() => {
          n = Hl(i, `beforeRouteUpdate`, e, t)
          for (let r of i)
            r.updateGuards.forEach((r) => {
              n.push(Bl(r, e, t))
            })
          return (n.push(c), A(n))
        })
        .then(() => {
          n = []
          for (let r of s)
            if (r.beforeEnter) {
              if (bc(r.beforeEnter))
                for (let i of r.beforeEnter) n.push(Bl(i, e, t))
              else n.push(Bl(r.beforeEnter, e, t))
            }
          return (n.push(c), A(n))
        })
        .then(
          () => (
            e.matched.forEach((e) => (e.enterCallbacks = {})),
            (n = Hl(s, `beforeRouteEnter`, e, t, E)),
            n.push(c),
            A(n)
          ),
        )
        .then(() => {
          n = []
          for (let r of o.list()) n.push(Bl(r, e, t))
          return (n.push(c), A(n))
        })
        .catch((e) => (wc(e, 8) ? e : Promise.reject(e)))
    )
  }
  function re(e, t, n) {
    s.list().forEach((r) => E(() => r(e, t, n)))
  }
  function ie(e, t, n, r, a) {
    let o = S(e, t)
    if (o) return o
    let s = t === dl,
      l = jc && (s || !n) && Pl(e.fullPath)
    ;(n && (r || s ? i.replace(e.fullPath, a) : i.push(e.fullPath, a)),
      (c.value = e),
      ue(e, t, l),
      le())
  }
  let ae
  function D() {
    ae ||= i.listen((e, t, n) => {
      if (!me.listening) return
      let r = b(e),
        a = T(r, me.currentRoute.value)
      if (a) {
        ee($(a, { replace: !0, force: !0 }), r).catch(yc)
        return
      }
      u = r
      let o = c.value
      ;(jc && n.delta && Nl(o.fullPath, n.delta),
        ne(r, o)
          .catch((e) =>
            wc(e, 12)
              ? e
              : wc(e, 2)
                ? (ee($(x(e.to), { force: !0 }), r)
                    .then((e) => {
                      wc(e, 20) && !n.delta && n.type === `pop` && i.go(-1, !1)
                    })
                    .catch(yc),
                  Promise.reject())
                : (n.delta && i.go(-n.delta, !1), ce(e, r, o)),
          )
          .then((e) => {
            ;((e ||= ie(r, o, !1)),
              e &&
                (n.delta && !wc(e, 8)
                  ? i.go(-n.delta, !1)
                  : n.type === `pop` && wc(e, 20) && i.go(-1, !1)),
              re(r, o, e))
          })
          .catch(yc))
    })
  }
  let oe = zl(),
    se = zl(),
    O
  function ce(e, t, n) {
    le(e)
    let r = se.list()
    return (
      r.length ? r.forEach((r) => r(e, t, n)) : console.error(e),
      Promise.reject(e)
    )
  }
  function k() {
    return O && c.value !== dl
      ? Promise.resolve()
      : new Promise((e, t) => {
          oe.add([e, t])
        })
  }
  function le(e) {
    return (
      O ||
        ((O = !e),
        D(),
        oe.list().forEach(([t, n]) => (e ? n(e) : t())),
        oe.reset()),
      e
    )
  }
  function ue(t, n, r) {
    let { scrollBehavior: i } = e
    return !jc || !i
      ? Promise.resolve()
      : kn()
          .then(() => i(t, n, r || null))
          .then((e) => t === c.value && e && Dl(e))
          .catch((e) => t === c.value && ce(e, t, n))
  }
  let de = (e) => i.go(e),
    fe,
    pe = new Set(),
    me = {
      currentRoute: c,
      listening: !0,
      addRoute: m,
      removeRoute: h,
      clearRoutes: g,
      hasRoute: y,
      getRoutes: v,
      resolve: b,
      options: e,
      push: C,
      replace: w,
      go: de,
      back: () => de(-1),
      forward: () => de(1),
      beforeEach: a.add,
      beforeResolve: o.add,
      afterEach: s.add,
      onError: se.add,
      isReady: k,
      install(e) {
        ;(e.vapor ||
          (e.component(`RouterLink`, _l), e.component(`RouterView`, Jl)),
          (e.config.globalProperties.$router = me),
          Object.defineProperty(e.config.globalProperties, '$route', {
            enumerable: !0,
            get: () => R(c),
          }),
          jc &&
            !fe &&
            c.value === dl &&
            ((fe = !0), C(i.location).catch((e) => {})),
          e.provide(Dc, me),
          e.provide(Oc, fl(c)),
          e.provide(kc, c))
        let t = e.unmount
        ;(pe.add(e),
          (e.unmount = function () {
            ;(pe.delete(e),
              pe.size < 1 &&
                ((u = dl),
                ae && ae(),
                (ae = null),
                (c.value = dl),
                (fe = !1),
                (O = !1)),
              t())
          }))
      },
    }
  function A(e) {
    return e.reduce((e, t) => e.then(() => E(t)), Promise.resolve())
  }
  return me
}
var Eu = (e, t) => {
    let n = e.__vccOpts || e
    for (let [e, r] of t) n[e] = r
    return n
  },
  Du = {}
function Ou(e, t) {
  return `Settings 1`
}
var ku = Eu(Du, [[`render`, Ou]]),
  Au = n({ default: () => ju }),
  ju = {
    path: `/settings`,
    meta: { title: `Настройки` },
    component: Jl,
    children: [{ path: ``, meta: { title: `Настройки` }, component: ku }],
  },
  Mu = {}
function Nu(e, t) {
  return `Page 1`
}
var Pu = Eu(Mu, [[`render`, Nu]]),
  Fu = {}
function Iu(e, t) {
  return `Page 2`
}
var Lu = Eu(Fu, [[`render`, Iu]]),
  Ru = n({ default: () => zu }),
  zu = {
    path: `/main`,
    meta: { title: `Главная` },
    component: Jl,
    children: [
      { path: ``, meta: { title: `Страница 1` }, component: Pu },
      { path: `page`, meta: { title: `Страница 2` }, component: Lu },
    ],
  },
  Bu = Object.entries(
    Object.assign({
      '/src/pages/item/route.ts': Au,
      '/src/pages/main/route.ts': Ru,
    }),
  ).map(([e, t]) => {
    let n = { ...t.default },
      r = e.split(`/`).slice(-2, -1)[0]
    return (
      (n.name ||= `${r}-parent`),
      (n.children &&= n.children.map((e) => {
        if (e.redirect) return e
        let t = e.path === `` ? `root` : e.path
        return { ...e, name: e.name || `${r}-${t}` }
      })),
      n
    )
  }),
  Vu = Tu({
    history: nu(`/PWA-experiment/`),
    routes: [{ path: `/`, redirect: `/home` }, ...Bu],
  }),
  Hu = Bs(`nav`, () => {
    let e = tn(!1)
    function t() {
      e.value = !e.value
    }
    return { toggle: t, isOpened: e }
  }),
  Uu = Eu(
    mr({
      __name: `Button`,
      setup(e) {
        let t = Hu()
        return (e, n) => (
          Y(),
          fa(
            `button`,
            {
              class: ye([`layout-button`, [{ actived: R(t).isOpened }]]),
              onClick: (n[0] ||= (e) => R(t).toggle()),
            },
            [...(n[1] ||= [va(`div`, null, null, -1)])],
            2,
          )
        )
      },
    }),
    [[`__scopeId`, `data-v-5e4211ed`]],
  )
function Wu() {
  let e = Yl(),
    t = Xl(),
    n = Q(() =>
      e
        .getRoutes()
        .filter(
          (e) =>
            (e.path.replace(/\/$/, ``).match(/\//g) || []).length === 1 &&
            e.path !== `/:pathMatch(.*)*` &&
            e.children.length > 0 &&
            !e.path.includes(`:`) &&
            !e.redirect,
        ),
    ),
    r = Q(() => {
      let t = e.currentRoute.value.matched[0]
      return !t || !t.children
        ? []
        : t.children.filter(
            (e) => !e.redirect && !e.path.includes(`:`) && e.meta?.title,
          )
    }),
    i = Q(() => t.matched[0]?.meta?.title || ``)
  function a(t) {
    let n = e.currentRoute.value.matched[0]?.path || ``
    return t === `` ? n : `${n.replace(/\/$/, ``)}/${t}`
  }
  return { sublist: r, list: n, title: i, getPath: a }
}
var Gu = { class: `layout-header` },
  Ku = Eu(
    mr({
      __name: `Header`,
      setup(e) {
        let t = Wu()
        return (e, n) => (
          Y(),
          fa(`div`, Gu, [
            X(Uu),
            va(`div`, null, [va(`h1`, null, Ae(R(t).title), 1)]),
          ])
        )
      },
    }),
    [[`__scopeId`, `data-v-df9c7360`]],
  ),
  qu = {},
  Ju = {
    width: `20`,
    height: `20`,
    viewBox: `0 0 21 21`,
    fill: `none`,
    xmlns: `http://www.w3.org/2000/svg`,
  }
function Yu(e, t) {
  return (
    Y(),
    fa(`svg`, Ju, [
      ...(t[0] ||= [
        va(
          `path`,
          {
            d: `M10 0L10 0C15.5236 0 20 4.4764 20 10L20 10C20 15.5236 15.5236 20 10 20L10 20C4.4764 20 0 15.5236 0 10L0 10C0 4.4764 4.4764 0 10 0L10 0Z`,
            fill: `none`,
            'stroke-width': `1`,
            stroke: `currentColor`,
            transform: `translate(0.5 0.5)`,
          },
          null,
          -1,
        ),
      ]),
    ])
  )
}
var Xu = Eu(qu, [[`render`, Yu]]),
  Zu = { class: `layout-footer` },
  Qu = Eu(
    mr({
      __name: `Footer`,
      setup(e) {
        let t = Wu()
        return (e, n) => {
          let r = zr(`RouterLink`)
          return (
            Y(),
            fa(`ul`, Zu, [
              (Y(!0),
              fa(
                K,
                null,
                Ur(
                  R(t).sublist.value,
                  (e) => (
                    Y(),
                    fa(`li`, { key: e.path }, [
                      X(
                        r,
                        {
                          'exact-active-class': `actived`,
                          to: R(t).getPath(e.path),
                        },
                        {
                          default: Hn(() => [
                            X(Xu),
                            Sa(` ` + Ae(e.meta?.title), 1),
                          ]),
                          _: 2,
                        },
                        1032,
                        [`to`],
                      ),
                    ])
                  ),
                ),
                128,
              )),
            ])
          )
        }
      },
    }),
    [[`__scopeId`, `data-v-1a1dd4ee`]],
  ),
  $u = {},
  ed = { class: `layout-page` }
function td(e, t) {
  return (Y(), fa(`div`, ed, [Wr(e.$slots, `default`, {}, void 0, !0)]))
}
var nd = Eu($u, [
    [`render`, td],
    [`__scopeId`, `data-v-c6e2d16a`],
  ]),
  rd = { class: `layout-nav` },
  id = Eu(
    mr({
      __name: `Nav`,
      setup(e) {
        let t = Wu(),
          n = Hu()
        return (e, r) => {
          let i = zr(`RouterLink`)
          return (
            Y(),
            fa(`div`, rd, [
              (r[0] ||= va(`div`, { class: `overlay` }, null, -1)),
              va(`ul`, null, [
                (Y(!0),
                fa(
                  K,
                  null,
                  Ur(
                    R(t).list.value,
                    (e) => (
                      Y(),
                      fa(`li`, { key: e.path }, [
                        X(
                          i,
                          {
                            'active-class': `actived`,
                            to: e.path,
                            onClick: R(n).toggle,
                          },
                          {
                            default: Hn(() => [Sa(Ae(e.meta.title), 1)]),
                            _: 2,
                          },
                          1032,
                          [`to`, `onClick`],
                        ),
                      ])
                    ),
                  ),
                  128,
                )),
              ]),
            ])
          )
        }
      },
    }),
    [[`__scopeId`, `data-v-c49346fd`]],
  ),
  ad = Eu(
    mr({
      __name: `Shell`,
      setup(e) {
        let t = Hu()
        return (e, n) => (
          Y(),
          fa(
            K,
            null,
            [
              X(Ku),
              X(
                fo,
                { name: `fade`, mode: `out-in` },
                {
                  default: Hn(() => [
                    R(t).isOpened ? (Y(), pa(id, { key: 0 })) : Ca(``, !0),
                  ]),
                  _: 1,
                },
              ),
              X(nd, null, {
                default: Hn(() => [Wr(e.$slots, `default`, {}, void 0, !0)]),
                _: 3,
              }),
              X(Qu),
            ],
            64,
          )
        )
      },
    }),
    [[`__scopeId`, `data-v-4723531d`]],
  ),
  od = os(
    mr({
      __name: `App`,
      setup(e) {
        return (e, t) => {
          let n = zr(`RouterView`)
          return (Y(), pa(R(ad), null, { default: Hn(() => [X(n)]), _: 1 }))
        }
      },
    }),
  ),
  sd = Es()
;(od.use(sd),
  od.use(Vu),
  od.mount(`#app`),
  mc({
    onNeedRefresh() {
      console.log(`Доступен новый контент, нужно обновить страницу.`)
    },
    onOfflineReady() {
      console.log(`Приложение готово к работе в офлайн-режиме.`)
    },
    onRegisterError(e) {
      console.error(`Ошибка при регистрации Service Worker:`, e)
    },
  }))
