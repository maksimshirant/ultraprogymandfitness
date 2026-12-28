const resolveEndpoint = () =>
  import.meta.env.VITE_CONTACT_FORM_ENDPOINT || import.meta.env.VITE_FORMS_ENDPOINT;

export type ContactFormPayload = {
  name: string;
  phone: string;
  topic: string;
  topicValue: string;
  trainer?: string;
  trainerValue?: string;
  question?: string;
  message: string;
  consentToPrivacy: boolean;
  pageUrl?: string;
  submittedAt: string;
  source: string;
};

type SendFormResult =
  | { ok: true }
  | { ok: false; message: string };

const UNCONFIRMED_MESSAGE = 'Не удалось подтвердить отправку заявки.';
const FAILED_MESSAGE = 'Не удалось отправить заявку. Попробуйте позже.';

const readJsonObject = async (response: Response): Promise<Record<string, unknown> | null> => {
  const contentType = response.headers.get('content-type')?.split(';', 1)[0].trim().toLowerCase();
  if (contentType !== 'application/json' && !contentType?.endsWith('+json')) {
    return null;
  }

  try {
    const data: unknown = await response.json();
    if (data !== null && typeof data === 'object' && !Array.isArray(data)) {
      return data as Record<string, unknown>;
    }
  } catch {
    // A successful HTTP status alone does not confirm acceptance.
  }

  return null;
};

export const sendForm = async (
  payload: ContactFormPayload,
  endpoint = resolveEndpoint()
): Promise<SendFormResult> => {
  if (!endpoint) {
    return { ok: false, message: FAILED_MESSAGE };
  }

  let response: Response;
  try {
    response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    });
  } catch {
    // The request may have reached the server even if its response was lost.
    return { ok: false, message: UNCONFIRMED_MESSAGE };
  }

  if (!response.ok) {
    return { ok: false, message: FAILED_MESSAGE };
  }

  const data = await readJsonObject(response);
  if (data && data.ok !== false && data.success !== false &&
      (data.ok === true || data.success === true)) {
    return { ok: true };
  }

  return { ok: false, message: UNCONFIRMED_MESSAGE };
};
