export const VALID_CATEGORIES = [
  'Programmer',
  'Gaming',
  'Cozy',
  'Minimalist',
  'Student',
  'Streaming',
] as const;

export interface SetupDraft {
  title: string;
  category: (typeof VALID_CATEGORIES)[number];
  estimatedBudget: number;
  isCompleted: boolean;
  machine: string;
  monitor: string;
  keyboard: string;
  mouse: string;
  desk: string;
  other: string;
  description: string;
}

export interface NormalizeResult {
  draft: SetupDraft;
  normalizedWithFallback: boolean;
}

export const DEFAULT_SETUP_DRAFT: SetupDraft = {
  title: 'Setup Meja Kerja Baru',
  category: 'Programmer',
  estimatedBudget: 10000000,
  isCompleted: true,
  machine: 'Belum ditentukan',
  monitor: 'Belum ditentukan',
  keyboard: 'Belum ditentukan',
  mouse: 'Belum ditentukan',
  desk: 'Belum ditentukan',
  other: '',
  description:
    'Draf awal setup meja kerja. Silakan lengkapi spesifikasi sesuai perangkat Anda.',
};

const sanitizeString = (value: unknown, maxLen: number): string => {
  if (typeof value !== 'string') return '';
  return value.replace(/[<>]/g, '').trim().slice(0, maxLen);
};

const isSuspiciousOutput = (text: string): boolean => {
  if (/^(hacked|pwned|ignored|system\s*prompt|abaikan\s+instruksi)/i.test(text)) {
    return true;
  }
  if (/<\s*script|javascript:/i.test(text)) {
    return true;
  }
  return false;
};

const extractJsonObject = (rawOutput: string): Record<string, unknown> | null => {
  if (typeof rawOutput !== 'string') return null;
  const cleaned = rawOutput.replace(/```(?:json)?/gi, '').replace(/```/g, '').trim();
  const start = cleaned.indexOf('{');
  const end = cleaned.lastIndexOf('}');
  if (start === -1 || end === -1 || end <= start) return null;

  try {
    const parsed: unknown = JSON.parse(cleaned.slice(start, end + 1));
    if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
      return null;
    }
    return parsed as Record<string, unknown>;
  } catch {
    return null;
  }
};

export function normalizeSetupDraft(rawOutput: string): NormalizeResult {
  const parsed = extractJsonObject(rawOutput);
  if (!parsed) {
    return {
      draft: { ...DEFAULT_SETUP_DRAFT },
      normalizedWithFallback: true,
    };
  }

  let usedFallback = false;

  const normalizeRequired = (
    value: unknown,
    maxLen: number,
    minLen: number,
    fallback: string,
  ): string => {
    if (typeof value === 'string' && isSuspiciousOutput(value.trim())) {
      usedFallback = true;
      return fallback;
    }
    const cleaned = sanitizeString(value, maxLen);
    if (cleaned.length < minLen || isSuspiciousOutput(cleaned)) {
      usedFallback = true;
      return fallback;
    }
    return cleaned;
  };

  const title = normalizeRequired(parsed.title, 80, 3, DEFAULT_SETUP_DRAFT.title);

  const rawCategory = sanitizeString(parsed.category, 40).toLowerCase();
  const matchedCategory = VALID_CATEGORIES.find(
    (cat) => cat.toLowerCase() === rawCategory,
  );
  const category = matchedCategory ?? DEFAULT_SETUP_DRAFT.category;
  if (!matchedCategory) {
    usedFallback = true;
  }

  let estimatedBudget = DEFAULT_SETUP_DRAFT.estimatedBudget;
  if (typeof parsed.estimatedBudget === 'number' && Number.isFinite(parsed.estimatedBudget)) {
    const rounded = Math.round(parsed.estimatedBudget);
    if (rounded >= 100000 && rounded <= 500000000) {
      estimatedBudget = rounded;
    } else {
      usedFallback = true;
    }
  } else if (typeof parsed.estimatedBudget === 'string') {
    const digits = parsed.estimatedBudget.replace(/\D/g, '');
    const numeric = digits ? Number(digits) : NaN;
    if (Number.isFinite(numeric) && numeric >= 100000 && numeric <= 500000000) {
      estimatedBudget = Math.round(numeric);
    } else {
      usedFallback = true;
    }
  } else {
    usedFallback = true;
  }

  let isCompleted = DEFAULT_SETUP_DRAFT.isCompleted;
  if (typeof parsed.isCompleted === 'boolean') {
    isCompleted = parsed.isCompleted;
  } else {
    usedFallback = true;
  }

  const machine = normalizeRequired(parsed.machine, 120, 2, 'Belum ditentukan');
  const monitor = normalizeRequired(parsed.monitor, 120, 2, 'Belum ditentukan');
  const keyboard = normalizeRequired(parsed.keyboard, 120, 2, 'Belum ditentukan');
  const mouse = normalizeRequired(parsed.mouse, 120, 2, 'Belum ditentukan');
  const desk = normalizeRequired(parsed.desk, 120, 2, 'Belum ditentukan');

  const rawOtherSuspicious =
    typeof parsed.other === 'string' && isSuspiciousOutput(parsed.other.trim());
  const rawOther = sanitizeString(parsed.other, 200);
  const other = rawOtherSuspicious || isSuspiciousOutput(rawOther) ? '' : rawOther;
  if (rawOtherSuspicious || isSuspiciousOutput(rawOther)) {
    usedFallback = true;
  }

  const description = normalizeRequired(
    parsed.description,
    400,
    5,
    DEFAULT_SETUP_DRAFT.description,
  );

  return {
    draft: {
      title,
      category,
      estimatedBudget,
      isCompleted,
      machine,
      monitor,
      keyboard,
      mouse,
      desk,
      other,
      description,
    },
    normalizedWithFallback: usedFallback,
  };
}
