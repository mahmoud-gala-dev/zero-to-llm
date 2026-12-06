// استدعاء مزوّد الذكاء الاصطناعي اللي المستخدم ظبّطه في صفحة الإعدادات.
// المفتاح بيتقري من IndexedDB وقت الاستخدام بس، ومش بيتخزن في أي مكان تاني.

import { db } from './db.js'
import { SETTINGS_KEY, providerById } from './aiProviders.js'

// ترتيب الأفضلية لو المستخدم ظبّط أكتر من مزوّد
export const AI_ORDER = ['gemini', 'groq', 'openrouter', 'mistral', 'huggingface', 'cloudflare', 'ollama']

const OPENAI_BASE = {
  groq: 'https://api.groq.com/openai/v1',
  openrouter: 'https://openrouter.ai/api/v1',
  mistral: 'https://api.mistral.ai/v1',
  huggingface: 'https://router.huggingface.co/v1',
}

export async function loadSettings() {
  const v = await db.getKV(SETTINGS_KEY, {})
  return v || {}
}

// بيرجع أول مزوّد جاهز للاستخدام، أو null لو مفيش ولا واحد
export function activeProvider(settings) {
  for (const id of AI_ORDER) {
    const cfg = settings?.[id]
    if (!cfg) continue
    const p = providerById(id)
    if (!p) continue
    if (p.needsKey === false) {
      if (cfg.baseUrl) return { id, cfg, name: p.name, model: cfg.model || p.models[0] }
      continue
    }
    if (cfg.key) return { id, cfg, name: p.name, model: cfg.model || p.models[0] }
  }
  return null
}

export class AINotConfigured extends Error {
  constructor() {
    super('مفيش مزوّد متظبط')
    this.name = 'AINotConfigured'
  }
}

function flatten(messages) {
  return messages.map((m) => (m.role === 'system' ? `تعليمات: ${m.content}` : m.content)).join('\n\n')
}

async function postJSON(url, { headers = {}, body, timeout = 60000 }) {
  const ctl = new AbortController()
  const timer = setTimeout(() => ctl.abort(), timeout)
  try {
    return await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...headers },
      body: JSON.stringify(body),
      signal: ctl.signal,
    })
  } finally {
    clearTimeout(timer)
  }
}

// رسالة عربية مفهومة من كود حالة الـ HTTP
function statusMessage(status, providerName, raw) {
  if (status === 401 || status === 403) return `${providerName} رفض المفتاح (${status}). راجع المفتاح في صفحة الإعدادات.`
  if (status === 429) return `${providerName} بيقول إنك عدّيت حد الاستخدام (429). استنى شوية أو جرّب مزوّد تاني.`
  if (status === 400) return `${providerName} رفض الطلب (400): ${raw}`
  if (status === 404) return `${providerName} مش لاقي الموديل (404). جرّب تختار موديل تاني من الإعدادات.`
  return `${providerName} رد بسرعة ${status}: ${raw}`
}

function pick(obj, paths) {
  for (const p of paths) {
    const v = p.split('.').reduce((a, k) => (a == null ? a : a[k]), obj)
    if (typeof v === 'string' && v.trim()) return v
  }
  return ''
}

// بيرجع نص الرد. بيرمي Error برسالة عربية مفهومة لو فشل.
export async function chat({ system, messages, maxTokens = 900, temperature = 0.4, settings }) {
  const all = settings || (await loadSettings())
  const active = activeProvider(all)
  if (!active) throw new AINotConfigured()
  const { id, cfg, name } = active
  const model = cfg.model || providerById(id)?.models?.[0] || ''
  const sys = system || ''

  try {
    if (id === 'gemini') {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(cfg.key)}`
      const r = await postJSON(url, {
        body: {
          systemInstruction: sys ? { parts: [{ text: sys }] } : undefined,
          contents: messages.map((m) => ({ role: m.role === 'assistant' ? 'model' : 'user', parts: [{ text: m.content }] })),
          generationConfig: { temperature, maxOutputTokens: maxTokens },
        },
      })
      const j = await r.json().catch(() => ({}))
      if (!r.ok) throw new Error(statusMessage(r.status, 'Gemini', j?.error?.message || ''))
      const text = (j.candidates?.[0]?.content?.parts || []).map((p) => p.text || '').join('').trim()
      if (!text) throw new Error('Gemini رد فاضي (يمكن المحتوى اتحجب).')
      return { text, provider: name }
    }

    if (id === 'cloudflare') {
      if (!cfg.baseUrl) {
        throw new Error('Cloudflare محتاج Worker وسيط. حط رابط الـWorker في صفحة الإعدادات، أو اتبع درس الدليل.')
      }
      const r = await postJSON(cfg.baseUrl.replace(/\/$/, ''), {
        body: { model, prompt: sys ? `${sys}\n\n${flatten(messages)}` : flatten(messages) },
      })
      const raw = await r.text()
      if (!r.ok) throw new Error(statusMessage(r.status, 'الـWorker', raw.slice(0, 140)))
      let text = raw
      try {
        const j = JSON.parse(raw)
        text = pick(j, ['response', 'result.response', 'text', 'output_text', 'choices.0.message.content']) || raw
      } catch {}
      text = String(text).trim()
      if (!text) throw new Error('الـWorker رجّع رد فاضي.')
      return { text, provider: 'Cloudflare Workers AI (Worker)' }
    }

    if (id === 'ollama') {
      const base = (cfg.baseUrl || 'http://localhost:11434').replace(/\/$/, '')
      const body = { model, messages: [...(sys ? [{ role: 'system', content: sys }] : []), ...messages], temperature, stream: false }
      let r = await postJSON(`${base}/v1/chat/completions`, { body: { ...body, max_tokens: maxTokens } })
      if (r.status === 404) {
        r = await postJSON(`${base}/api/chat`, { body })
        const j = await r.json().catch(() => ({}))
        if (!r.ok) throw new Error(statusMessage(r.status, 'Ollama', j?.error || ''))
        const text = String(j?.message?.content || '').trim()
        if (!text) throw new Error('Ollama رد فاضي.')
        return { text, provider: 'Ollama' }
      }
      const j = await r.json().catch(() => ({}))
      if (!r.ok) throw new Error(statusMessage(r.status, 'Ollama', j?.error?.message || ''))
      const text = String(j?.choices?.[0]?.message?.content || '').trim()
      if (!text) throw new Error('Ollama رد فاضي.')
      return { text, provider: 'Ollama' }
    }

    const base = OPENAI_BASE[id]
    if (!base) throw new Error(`مزوّد غير معروف: ${id}`)
    const headers = { Authorization: `Bearer ${cfg.key}` }
    if (id === 'openrouter') {
      headers['HTTP-Referer'] = 'https://mahmoud-gala-dev.github.io/zero-to-llm/'
      headers['X-Title'] = 'ZERO TO LLM'
    }
    const r = await postJSON(`${base}/chat/completions`, {
      headers,
      body: {
        model,
        messages: [...(sys ? [{ role: 'system', content: sys }] : []), ...messages],
        temperature,
        max_tokens: maxTokens,
      },
    })
    const j = await r.json().catch(() => ({}))
    if (!r.ok) throw new Error(statusMessage(r.status, name, j?.error?.message || j?.error || ''))
    const text = String(j?.choices?.[0]?.message?.content || '').trim()
    if (!text) throw new Error(`${name} رد فاضي.`)
    return { text, provider: name }
  } catch (e) {
    if (e?.name === 'AbortError') throw new Error('الطلب خد وقت أطول من دقيقة واتلغى. جرّب تاني أو اختار موديل أسرع.')
    if (e?.name === 'TypeError') {
      throw new Error('المتصفح منع الطلب (CORS) أو العنوان غلط. راجع صفحة الإعدادات واختبار المفتاح.')
    }
    throw e
  }
}

// تقطيع رد JSON من الموديل: بيشيل أسوار الكود وبياخد أول كائن/مصفوفة كاملة
export function parseJSONLoose(text) {
  const s = String(text || '')
  const fenced = s.match(/```(?:json)?\s*([\s\S]*?)```/i)
  const body = fenced ? fenced[1] : s
  try {
    return JSON.parse(body)
  } catch {}
  const start = body.search(/[[{]/)
  if (start === -1) return null
  for (let end = body.length; end > start; end -= 1) {
    const chunk = body.slice(start, end)
    try {
      return JSON.parse(chunk)
    } catch {}
  }
  return null
}
