// تعريف مزوّدي الذكاء الاصطناعي، واختبار المفتاح بنداء حقيقي صغير.
// كل المفاتيح تتحفظ في IndexedDB على جهاز المستخدم فقط، ولا تدخل المستودع أبدًا.

export const SETTINGS_KEY = 'aiSettings'

export const PROVIDERS = [
  {
    id: 'gemini',
    name: 'Google Gemini',
    keyUrl: 'https://aistudio.google.com/apikey',
    keyHint: 'مفتاح يبدأ بحروف مثل AIza... من Google AI Studio',
    models: ['gemini-2.0-flash', 'gemini-1.5-flash', 'gemini-1.5-pro'],
    async test(cfg) {
      const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(cfg.key)}`)
      const j = await r.json().catch(() => ({}))
      if (r.ok) {
        const names = (j.models || []).map((m) => String(m.name || '').replace('models/', '')).filter(Boolean)
        return { ok: true, message: `المفتاح شغال. ${names.length} موديل متاح.`, models: names.slice(0, 40) }
      }
      return { ok: false, message: j?.error?.message || `فشل بسرعة ${r.status}` }
    },
  },
  {
    id: 'openrouter',
    name: 'OpenRouter',
    keyUrl: 'https://openrouter.ai/keys',
    keyHint: 'مفتاح يبدأ بـ sk-or-...',
    models: ['openai/gpt-4o-mini', 'google/gemini-2.0-flash-001', 'meta-llama/llama-3.1-8b-instruct'],
    async test(cfg) {
      const r = await fetch('https://openrouter.ai/api/v1/key', { headers: { Authorization: `Bearer ${cfg.key}` } })
      const j = await r.json().catch(() => ({}))
      if (r.ok) return { ok: true, message: `المفتاح شغال. ${j?.data?.label ? 'الاسم: ' + j.data.label : ''}` }
      return { ok: false, message: j?.error?.message || `فشل بسرعة ${r.status}` }
    },
  },
  {
    id: 'groq',
    name: 'Groq',
    keyUrl: 'https://console.groq.com/keys',
    keyHint: 'مفتاح يبدأ بـ gsk_...',
    models: ['llama-3.1-8b-instant', 'llama-3.3-70b-versatile', 'mixtral-8x7b-32768'],
    async test(cfg) {
      const r = await fetch('https://api.groq.com/openai/v1/models', { headers: { Authorization: `Bearer ${cfg.key}` } })
      const j = await r.json().catch(() => ({}))
      if (r.ok) {
        const ids = (j.data || []).map((m) => m.id)
        return { ok: true, message: `المفتاح شغال. ${ids.length} موديل متاح.`, models: ids }
      }
      return { ok: false, message: j?.error?.message || `فشل بسرعة ${r.status}` }
    },
  },
  {
    id: 'mistral',
    name: 'Mistral',
    keyUrl: 'https://console.mistral.ai/api-keys/',
    keyHint: 'مفتاح من لوحة Mistral',
    models: ['mistral-small-latest', 'open-mistral-nemo', 'mistral-large-latest'],
    async test(cfg) {
      const r = await fetch('https://api.mistral.ai/v1/models', { headers: { Authorization: `Bearer ${cfg.key}` } })
      const j = await r.json().catch(() => ({}))
      if (r.ok) {
        const ids = (j.data || []).map((m) => m.id)
        return { ok: true, message: `المفتاح شغال. ${ids.length} موديل متاح.`, models: ids }
      }
      return { ok: false, message: j?.detail || j?.message || `فشل بسرعة ${r.status}` }
    },
  },
  {
    id: 'huggingface',
    name: 'Hugging Face',
    keyUrl: 'https://huggingface.co/settings/tokens',
    keyHint: 'توكن يبدأ بـ hf_... بصلاحية Inference',
    models: ['meta-llama/Llama-3.1-8B-Instruct', 'mistralai/Mistral-7B-Instruct-v0.3'],
    async test(cfg) {
      const r = await fetch('https://router.huggingface.co/v1/models', { headers: { Authorization: `Bearer ${cfg.key}` } })
      if (r.ok) {
        const j = await r.json().catch(() => ({}))
        const ids = (j.data || []).map((m) => m.id)
        return { ok: true, message: `التوكن شغال. ${ids.length} موديل متاح.`, models: ids.slice(0, 40) }
      }
      const j = await r.json().catch(() => ({}))
      return { ok: false, message: j?.error?.message || j?.error || `فشل بسرعة ${r.status}` }
    },
  },
  {
    id: 'ollama',
    name: 'Ollama (على جهازك)',
    keyUrl: 'https://ollama.com/download',
    keyHint: 'مفيش مفتاح: Ollama بيشتغل محليًا',
    needsKey: false,
    hasBaseUrl: true,
    defaultBaseUrl: 'http://localhost:11434',
    models: ['llama3.1', 'qwen2.5', 'mistral'],
    async test(cfg) {
      const base = (cfg.baseUrl || 'http://localhost:11434').replace(/\/$/, '')
      const r = await fetch(`${base}/api/tags`)
      const j = await r.json().catch(() => ({}))
      if (r.ok) {
        const names = (j.models || []).map((m) => m.name)
        return { ok: true, message: `Ollama شغال. ${names.length} موديل عندك.`, models: names }
      }
      return { ok: false, message: `Ollama رد بسرعة ${r.status}` }
    },
  },
  {
    id: 'cloudflare',
    name: 'Cloudflare Workers AI',
    keyUrl: 'https://dash.cloudflare.com/',
    keyHint: 'محتاج Account ID وتوكن، والاستدعاء من المتصفح محجوب',
    hasAccountId: true,
    hasBaseUrl: true,
    defaultBaseUrl: '',
    browserBlocked: true,
    models: ['@cf/meta/llama-3-8b-instruct'],
    async test(cfg) {
      // لو فيه رابط Worker، الاختبار بيروح للـWorker الوسيط
      if (cfg.baseUrl) {
        try {
          const r = await fetch(cfg.baseUrl.replace(/\/$/, ''), {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ prompt: 'قل مرحبا في كلمة واحدة' }),
          })
          const txt = await r.text()
          if (r.ok) return { ok: true, message: 'الـWorker رد بنجاح. التوصيل تمام.' }
          return { ok: false, message: `الـWorker رد بسرعة ${r.status}. ${txt.slice(0, 120)}` }
        } catch (e) {
          return { ok: false, message: 'مش قادر أوصل للـWorker. راجع الرابط وإنه منشور (Deploy).' }
        }
      }
      const account = cfg.accountId || 'account'
      try {
        await fetch(`https://api.cloudflare.com/client/v4/accounts/${account}/ai/run/@cf/meta/llama-3-8b-instruct`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${cfg.key}` },
          body: JSON.stringify({ prompt: 'hi' }),
        })
        return { ok: true, message: 'الطلب عدى. لو المفتاح غلط هتشوف رسالة الخطأ من Cloudflare.' }
      } catch (e) {
        return {
          ok: false,
          cors: true,
          message: 'المتصفح منع الطلب: Cloudflare مش بيبعت هيادر CORS. حط رابط الـWorker الوسيط في خانة العنوان فوق، أو اتبع درس الدليل.',
        }
      }
    },
  },
]

export function providerById(id) {
  return PROVIDERS.find((p) => p.id === id) || null
}

// نص خطأ مفهوم من استجابة فاشلة
export function explainFailure(e) {
  if (e && e.name === 'TypeError') {
    return 'المتصفح منع الطلب (CORS) أو العنوان غلط. اتأكد من العنوان ومن إن الخدمة شغالة.'
  }
  return String(e?.message || e)
}
