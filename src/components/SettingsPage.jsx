import React from 'react'
import { Link } from 'react-router-dom'
import { db } from '../lib/db.js'
import { PROVIDERS, SETTINGS_KEY, explainFailure } from '../lib/aiProviders.js'
import { IconSettings, IconCheck, IconClose } from '../art/icons.jsx'

function ProviderCard({ p, saved, onChange, onDelete }) {
  const [cfg, setCfg] = React.useState(saved || { key: '', model: p.models[0], baseUrl: p.defaultBaseUrl || '', accountId: '' })
  const [show, setShow] = React.useState(false)
  const [busy, setBusy] = React.useState(false)
  const [result, setResult] = React.useState(null)
  const [models, setModels] = React.useState(p.models)

  React.useEffect(() => {
    setCfg(saved || { key: '', model: p.models[0], baseUrl: p.defaultBaseUrl || '', accountId: '' })
  }, [saved, p])

  const set = (patch) => setCfg((c) => ({ ...c, ...patch }))

  async function runTest() {
    setBusy(true)
    setResult(null)
    try {
      const r = await p.test(cfg)
      if (r.models && r.models.length) setModels(r.models)
      setResult(r)
    } catch (e) {
      setResult({ ok: false, message: explainFailure(e) })
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className={`prov ${saved ? 'saved' : ''}`}>
      <div className="prov-head">
        <div>
          <div className="prov-name">{p.name}</div>
          <a className="prov-doc" href={p.keyUrl} target="_blank" rel="noreferrer">من فين أجيب المفتاح؟</a>
        </div>
        <span className={`prov-pill ${saved ? 'on' : ''}`}>{saved ? 'محفوظ على جهازك' : 'مش متظبط'}</span>
      </div>

      {p.browserBlocked ? (
        <p className="prov-warn">الاستدعاء المباشر من المتصفح محجوب عند Cloudflare. الاختبار تحت هيوري لك ده بالظبط، والحل Worker وسيط.</p>
      ) : null}

      {p.hasAccountId ? (
        <label className="prov-field">
          <span>Account ID</span>
          <input value={cfg.accountId || ''} onChange={(e) => set({ accountId: e.target.value.trim() })} placeholder="من لوحة Cloudflare" />
        </label>
      ) : null}

      {p.needsKey === false ? null : (
        <label className="prov-field">
          <span>المفتاح</span>
          <div className="prov-key">
            <input
              type={show ? 'text' : 'password'}
              value={cfg.key || ''}
              onChange={(e) => set({ key: e.target.value.trim() })}
              placeholder={p.keyHint}
              autoComplete="off"
              spellCheck="false"
            />
            <button type="button" className="prov-mini" onClick={() => setShow((s) => !s)}>{show ? 'إخفاء' : 'إظهار'}</button>
          </div>
        </label>
      )}

      {p.hasBaseUrl ? (
        <label className="prov-field">
          <span>العنوان (Base URL)</span>
          <input value={cfg.baseUrl || ''} onChange={(e) => set({ baseUrl: e.target.value.trim() })} placeholder={p.defaultBaseUrl} />
        </label>
      ) : null}

      <label className="prov-field">
        <span>الموديل</span>
        <input list={`models-${p.id}`} value={cfg.model || ''} onChange={(e) => set({ model: e.target.value })} />
        <datalist id={`models-${p.id}`}>
          {models.map((m) => <option key={m} value={m} />)}
        </datalist>
      </label>

      <div className="prov-actions">
        <button type="button" className="prov-btn" onClick={runTest} disabled={busy || (p.needsKey !== false && !cfg.key)}>
          {busy ? 'بختبر...' : 'اختبر المفتاح'}
        </button>
        <button type="button" className="prov-btn primary" onClick={() => onChange(p.id, cfg)} disabled={p.needsKey !== false && !cfg.key}>حفظ</button>
        {saved ? <button type="button" className="prov-btn ghost" onClick={() => onDelete(p.id)}>حذف</button> : null}
      </div>

      {result ? (
        <div className={`prov-result ${result.ok ? 'ok' : 'bad'}`}>
          {result.ok ? <IconCheck size={14} /> : <IconClose size={14} />}
          <span>{result.message}</span>
        </div>
      ) : null}
    </div>
  )
}

export default function SettingsPage() {
  const [all, setAll] = React.useState(null)

  React.useEffect(() => {
    db.getKV(SETTINGS_KEY, {}).then((v) => setAll(v || {}))
  }, [])

  async function save(id, cfg) {
    const next = { ...(all || {}), [id]: { ...cfg, savedAt: Date.now() } }
    setAll(next)
    await db.setKV(SETTINGS_KEY, next)
  }

  async function remove(id) {
    const next = { ...(all || {}) }
    delete next[id]
    setAll(next)
    await db.setKV(SETTINGS_KEY, next)
  }

  async function removeAll() {
    if (!window.confirm('هيتم حذف كل المفاتيح المحفوظة من هذا المتصفح. متأكد؟')) return
    setAll({})
    await db.setKV(SETTINGS_KEY, {})
  }

  return (
    <div className="wrap settings-page">
      <div className="lesson-head">
        <div className="lesson-meta">
          <span className="pill"><IconSettings size={13} /> إعدادات الذكاء الاصطناعي</span>
        </div>
        <h1>مفاتيح الذكاء الاصطناعي</h1>
        <p className="lesson-tagline">تحط مفتاحك، تختبره بنداء حقيقي صغير، وتحفظه على جهازك.</p>
      </div>

      <div className="prov-note">
        <strong>المفاتيح بتتحفظ في متصفحك بس (IndexedDB)، على جهازك.</strong> مش بتتبعت لأي سيرفر بتاعنا، ومش موجودة في الكود ولا في المستودع.
        أي حد يستخدم الجهاز ده أو المتصفح ده يقدر يوصل لها، فلو الجهاز مشترك امسحها بعد الاستخدام.
      </div>

      {all === null ? (
        <div className="prov-note">بجيب الإعدادات المحفوظة...</div>
      ) : (
        <>
          <div className="prov-grid">
            {PROVIDERS.map((p) => (
              <ProviderCard key={p.id} p={p} saved={all[p.id]} onChange={save} onDelete={remove} />
            ))}
          </div>
          <div className="prov-foot">
            <button type="button" className="prov-btn ghost" onClick={removeAll}>حذف كل المفاتيح</button>
            <Link className="prov-guide" to="/lesson/268">درس توثيق التشغيل</Link>
          </div>
        </>
      )}
    </div>
  )
}
