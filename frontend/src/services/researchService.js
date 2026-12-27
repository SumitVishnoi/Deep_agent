const STORAGE_KEY = 'scout.research.v1'
const API_BASE = (import.meta.env.VITE_API_BASE_URL || '/api').replace(/\/+$/, '')

const starterReports = [
  {
    id: 'starter-circular-fashion',
    title: 'The rise of circular fashion',
    category: 'Sustainability',
    createdAt: '2026-12-24T10:30:00.000Z',
    saved: true,
    status: 'ready',
    summary: 'A preview of how resale, repair and material innovation are reshaping the fashion industry.',
    sections: [
      { title: 'A shift in how we value clothing', body: 'Circular fashion looks beyond the traditional take-make-waste model. It puts longer product lifetimes, reuse and thoughtful design at the center of the conversation.' },
      { title: 'New models are gaining attention', body: 'Resale, rental, repair services and take-back programs offer different ways to keep garments in use. Each model brings its own opportunities and practical challenges.' },
      { title: 'Design matters from the start', body: 'Durable construction, simpler material blends and clear care guidance can make garments easier to maintain and recover at the end of their first life.' },
    ],
  },
  {
    id: 'starter-ai-healthcare',
    title: 'AI and the future of healthcare',
    category: 'Technology',
    createdAt: '2026-12-22T14:15:00.000Z',
    saved: false,
    status: 'ready',
    summary: 'An introductory look at how artificial intelligence could support clinicians and patients.',
    sections: [
      { title: 'Supporting clinical workflows', body: 'AI tools may help teams organize information and reduce repetitive administrative work, leaving more room for patient-facing care.' },
      { title: 'People and oversight stay central', body: 'Healthcare decisions require context and accountability. Practical systems need clear human oversight, careful evaluation and thoughtful integration into existing workflows.' },
      { title: 'Trust depends on responsible design', body: 'Privacy, representative data and transparent limitations are important considerations when evaluating tools for sensitive health settings.' },
    ],
  },
  {
    id: 'starter-urban-gardens',
    title: 'Urban gardens, growing communities',
    category: 'Cities & culture',
    createdAt: '2026-12-19T09:00:00.000Z',
    saved: false,
    status: 'ready',
    summary: 'A short preview of the social and environmental promise of community growing spaces.',
    sections: [
      { title: 'Making room for nature', body: 'Community gardens bring green space into the everyday life of a neighborhood, with benefits that extend beyond the plants themselves.' },
      { title: 'Growing connections', body: 'Shared spaces can create welcoming opportunities for people to exchange knowledge, spend time outdoors and build local relationships.' },
      { title: 'Local context shapes success', body: 'Land access, long-term stewardship and inclusive planning all influence whether a garden can flourish over time.' },
    ],
  },
]

function readStoredReports() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (!stored) return starterReports
    const parsed = JSON.parse(stored)
    return Array.isArray(parsed) ? parsed : starterReports
  } catch (error) {
    console.warn('Could not read saved research previews.', error)
    return starterReports
  }
}

function persistReports(items) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  } catch (error) {
    console.warn('Could not save research previews in this browser.', error)
  }
}

function categoryFor(topic) {
  const topicText = topic.toLowerCase()
  if (/health|medical|wellness|care/.test(topicText)) return 'Health & wellness'
  if (/climate|environment|energy|sustain|nature/.test(topicText)) return 'Environment'
  if (/city|urban|community|culture/.test(topicText)) return 'Cities & culture'
  if (/business|econom|finance|work/.test(topicText)) return 'Business'
  return 'Technology & ideas'
}

function reportSections(report) {
  const sections = []
  let current = null
  for (const line of report.replace(/\r/g, '').split('\n')) {
    const heading = line.match(/^\s{0,3}#{1,6}\s+(.+?)\s*#*\s*$|^\s*(Introduction|Key Findings|Conclusion|Sources)\s*:?\s*$/i)
    if (heading) {
      current = { title: (heading[1] || heading[2]).trim(), body: '' }
      sections.push(current)
    } else if (current) {
      current.body += `${current.body ? '\n' : ''}${line}`
    } else if (line.trim()) {
      current = { title: 'Research report', body: line }
      sections.push(current)
    }
  }
  return sections.filter((section) => section.body.trim())
}

export const researchService = {
  getItems() {
    return readStoredReports()
  },
  async checkConnection() {
    const controller = new AbortController()
    const timer = window.setTimeout(() => controller.abort(), 2500)
    try {
      const response = await fetch(`${API_BASE}/health`, { signal: controller.signal })
      if (!response.ok) return 'offline'
      const health = await response.json()
      return health.providers_configured ? 'online' : 'setup'
    } catch {
      return 'offline'
    } finally {
      window.clearTimeout(timer)
    }
  },
  
async createResearch(topic) {
  const controller = new AbortController();

  // Prevent the frontend from waiting indefinitely.
  const timeout = window.setTimeout(() => {
    controller.abort();
  }, 180000); // 3 minutes

  try {
    const response = await fetch(`${API_BASE}/research`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ topic }),
      signal: controller.signal,
    });

    let data;

    try {
      data = await response.json();
    } catch {
      throw new Error(
        'The research service returned an unreadable response.'
      );
    }

    if (!response.ok) {
      const error = new Error(
        data.detail ||
        `Research failed (${response.status}).`
      );

      error.status = response.status;
      throw error;
    }

    const sections = reportSections(data.report);

    const item = {
      id: `live-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      title: data.topic,
      category: categoryFor(data.topic),
      createdAt: new Date().toISOString(),
      saved: false,
      status: 'ready',
      mode: 'live',
      summary:
        sections[0]?.body.replace(/\s+/g, ' ').slice(0, 190) ||
        'A source-backed research report.',
      sections: sections.length
        ? sections
        : [{ title: 'Research report', body: data.report }],
      report: data.report,
      feedback: data.feedback,
      sources: data.sources || [],
    };

    const items = [item, ...readStoredReports()];
    persistReports(items);

    return item;

  } catch (error) {
    if (error.name === 'AbortError') {
      throw new Error(
        'Research is taking too long. Please check your backend and try again.'
      );
    }

    throw error;

  } finally {
    window.clearTimeout(timeout);
  }
},
  toggleSaved(id) {
    const items = readStoredReports().map((item) => item.id === id ? { ...item, saved: !item.saved } : item)
    persistReports(items)
    return items
  },
  remove(id) {
    const items = readStoredReports().filter((item) => item.id !== id)
    persistReports(items)
    return items
  },
}
