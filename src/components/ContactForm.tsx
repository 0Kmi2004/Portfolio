import React, { useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  Send,
} from 'lucide-react';
import {
  CONTACT_CONFIG,
  isContactProviderConfigured,
} from '../config/contactConfig';
import { PROFILE_INFO } from '../data/portfolioData';

const INQUIRY_TYPES = [
  'Proyecto para mi negocio',
  'Entrevista / Posición IT',
  'Consultoría UX/UI o SaaS',
] as const;

type InquiryType = (typeof INQUIRY_TYPES)[number];

interface FormValues {
  name: string;
  email: string;
  inquiryType: InquiryType;
  message: string;
  botcheck: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

type TouchedFields = {
  name: boolean;
  email: boolean;
  message: boolean;
};

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateField(
  field: keyof FormErrors,
  values: FormValues
): string | undefined {
  if (field === 'name') {
    const trimmed = values.name.trim();
    if (!trimmed) return 'Ingresá tu nombre, negocio o empresa.';
    if (trimmed.length < 2) return 'El nombre debe tener al menos 2 caracteres.';
    if (trimmed.length > 100) return 'El nombre no puede superar los 100 caracteres.';
  }

  if (field === 'email') {
    const trimmed = values.email.trim();
    if (!trimmed) return 'Ingresá un correo electrónico de contacto.';
    if (!EMAIL_REGEX.test(trimmed)) {
      return 'Ingresá un formato de email válido (ej: nombre@dominio.com).';
    }
  }

  if (field === 'message') {
    const trimmed = values.message.trim();
    if (!trimmed) return 'Contame brevemente qué necesitás o sobre la propuesta.';
    if (trimmed.length < 10) {
      return 'Escribí al menos 10 caracteres para que pueda entender tu consulta.';
    }
    if (trimmed.length > 2000) {
      return 'El mensaje no puede superar los 2000 caracteres.';
    }
  }

  return undefined;
}

function validateAll(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  const nameErr = validateField('name', values);
  const emailErr = validateField('email', values);
  const messageErr = validateField('message', values);

  if (nameErr) errors.name = nameErr;
  if (emailErr) errors.email = emailErr;
  if (messageErr) errors.message = messageErr;
  return errors;
}

export const ContactForm: React.FC = () => {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    inquiryType: 'Proyecto para mi negocio',
    message: '',
    botcheck: '',
  });

  const [touched, setTouched] = useState<TouchedFields>({
    name: false,
    email: false,
    message: false,
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [serverError, setServerError] = useState<string | null>(null);
  const [lastSubmittedSummary, setLastSubmittedSummary] = useState<{
    name: string;
    email: string;
    inquiryType: InquiryType;
  } | null>(null);
  const [copiedFallback, setCopiedFallback] = useState(false);

  const handleFieldChange = (
    field: keyof FormValues,
    value: string
  ) => {
    const nextValues = { ...values, [field]: value };
    setValues(nextValues);

    if (field === 'name' || field === 'email' || field === 'message') {
      if (touched[field]) {
        const err = validateField(field, nextValues);
        setErrors((prev) => ({ ...prev, [field]: err }));
      }
    }

    if (status === 'error') {
      setStatus('idle');
      setServerError(null);
    }
  };

  const handleFieldBlur = (field: keyof TouchedFields) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const err = validateField(field, values);
    setErrors((prev) => ({ ...prev, [field]: err }));
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `[Portfolio] ${values.inquiryType}${values.name.trim() ? ` — ${values.name.trim()}` : ''}`
    );
    const body = encodeURIComponent(
      `${values.message.trim() || `Hola Camilo, te escribo por: ${values.inquiryType}.`}\n\nNombre: ${
        values.name.trim() || 'Sin especificar'
      }\nEmail: ${values.email.trim() || 'Sin especificar'}`
    );
    return `mailto:${PROFILE_INFO.email}?subject=${subject}&body=${body}`;
  };

  const handleCopyMessage = async () => {
    const formatted = `Motivo: ${values.inquiryType}\nNombre: ${values.name.trim()}\nEmail: ${values.email.trim()}\n\n${values.message.trim()}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopiedFallback(true);
      setTimeout(() => setCopiedFallback(false), 2400);
    } catch {
      // Fallback available via mailto link
    }
  };

  const handleReset = () => {
    setValues({
      name: '',
      email: '',
      inquiryType: 'Proyecto para mi negocio',
      message: '',
      botcheck: '',
    });
    setTouched({ name: false, email: false, message: false });
    setErrors({});
    setServerError(null);
    setStatus('idle');
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // Anti-spam honeypot check
    if (values.botcheck.trim() !== '') {
      return;
    }

    setTouched({ name: true, email: true, message: true });
    const validationErrors = validateAll(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    if (!isContactProviderConfigured()) {
      setStatus('error');
      setServerError(
        'Falta configurar tu endpoint de Formspree o Access Key de Web3Forms en src/config/contactConfig.ts. Mientras tanto, podés enviar tu consulta por email directo.'
      );
      return;
    }

    setStatus('submitting');
    setServerError(null);

    const trimmedName = values.name.trim();
    const trimmedEmail = values.email.trim();
    const trimmedMessage = values.message.trim();
    const subjectLine = `[Portfolio] ${values.inquiryType} — ${trimmedName}`;

    try {
      const isFormspree = CONTACT_CONFIG.provider === 'formspree';
      const url = isFormspree
        ? CONTACT_CONFIG.formspreeEndpoint
        : CONTACT_CONFIG.web3formsEndpoint;

      const payload = isFormspree
        ? {
            name: trimmedName,
            email: trimmedEmail,
            inquiryType: values.inquiryType,
            message: trimmedMessage,
            _subject: subjectLine,
          }
        : {
            access_key: CONTACT_CONFIG.web3formsAccessKey,
            name: trimmedName,
            email: trimmedEmail,
            inquiry_type: values.inquiryType,
            subject: subjectLine,
            message: trimmedMessage,
          };

      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      let data: {
        ok?: boolean;
        success?: boolean;
        message?: string;
        error?: string;
        errors?: Array<{ message?: string; field?: string }>;
      } = {};

      try {
        data = await response.json();
      } catch {
        // Response had no JSON body
      }

      if (!response.ok || (CONTACT_CONFIG.provider === 'web3forms' && data.success === false)) {
        const apiMessage =
          data.errors?.map((e) => e.message).filter(Boolean).join('. ') ||
          data.message ||
          data.error ||
          `El servidor respondió con estado ${response.status}.`;
        throw new Error(apiMessage);
      }

      setLastSubmittedSummary({
        name: trimmedName,
        email: trimmedEmail,
        inquiryType: values.inquiryType,
      });
      setStatus('success');
    } catch (error) {
      const errorMessage =
        error instanceof Error && error.message
          ? error.message
          : 'No pudimos conectar con el servicio de envíos. Verificá tu conexión e intentá nuevamente.';
      setServerError(errorMessage);
      setStatus('error');
    }
  };

  if (status === 'success' && lastSubmittedSummary) {
    return (
      <div
        className="lg:col-span-7 bg-white border border-[#F2DEC8] rounded-2xl p-6 md:p-8 shadow-xs flex flex-col justify-between"
        role="status"
        aria-live="polite"
      >
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-mono-tech font-semibold text-[#0F766E]">
            <CheckCircle2 className="w-4 h-4 text-[#0D9488]" />
            <span>Envío confirmado</span>
          </div>

          <h3 className="mt-3 text-2xl font-bold tracking-tight text-[#14213D]">
            ¡Mensaje enviado con éxito!
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-[#334E68]">
            Gracias, <strong className="text-[#14213D]">{lastSubmittedSummary.name}</strong>. Tu
            consulta sobre <strong className="text-[#14213D]">{lastSubmittedSummary.inquiryType}</strong>{' '}
            fue enviada directamente a mi correo y te responderé a{' '}
            <strong className="text-[#14213D]">{lastSubmittedSummary.email}</strong> a la brevedad.
          </p>

          <div className="mt-6 rounded-xl bg-[#F0FDFA] border border-teal-200 p-4 text-xs text-[#0F766E]">
            Si necesitás sumar documentación adicional o un enlace de repositorio, también podés
            escribirme directo a {PROFILE_INFO.email}.
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-[#F2DEC8] flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-semibold bg-[#D94E1F] text-white rounded-lg hover:bg-[#B83E14] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D94E1F]"
          >
            <span>Enviar otro mensaje</span>
          </button>
        </div>
      </div>
    );
  }

  const isSubmitting = status === 'submitting';

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="lg:col-span-7 bg-white border border-[#F2DEC8] rounded-2xl p-6 md:p-8 shadow-xs"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <h3 className="text-lg font-semibold text-[#14213D]">Escribime directamente</h3>
          <p className="mt-1 text-xs text-[#52667A]">
            Completá el formulario y tu mensaje llega directo a mi correo sin intermediarios.
          </p>
        </div>
        <span className="text-[11px] font-mono-tech text-[#52667A] whitespace-nowrap shrink-0">
          Respuesta por email
        </span>
      </div>

      {/* Honeypot anti-spam field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-botcheck">No completar este campo</label>
        <input
          id="contact-botcheck"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.botcheck}
          onChange={(e) => handleFieldChange('botcheck', e.target.value)}
        />
      </div>

      <div className="mt-6">
        <div className="text-xs font-medium text-[#334E68] mb-2">Motivo de contacto</div>
        <div className="flex flex-wrap gap-2">
          {INQUIRY_TYPES.map((type) => {
            const active = values.inquiryType === type;
            return (
              <button
                key={type}
                type="button"
                disabled={isSubmitting}
                onClick={() => handleFieldChange('inquiryType', type)}
                className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D94E1F] disabled:opacity-60 ${
                  active
                    ? 'bg-[#FFF5EB] border-[#D94E1F] text-[#C2410C] font-semibold'
                    : 'bg-[#FFFDF9] border-[#E5D3BE] text-[#52667A] hover:text-[#14213D]'
                }`}
              >
                {type}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-xs font-medium text-[#334E68] mb-1.5"
          >
            Nombre o empresa <span className="text-[#BE123C]">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            disabled={isSubmitting}
            value={values.name}
            onChange={(e) => handleFieldChange('name', e.target.value)}
            onBlur={() => handleFieldBlur('name')}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'contact-name-error' : undefined}
            placeholder="Ej: Laura Pérez — Comercio Local"
            className={`w-full px-4 py-2.5 text-sm rounded-lg text-[#14213D] placeholder:text-[#94A3B8] focus:outline-none focus:bg-white transition-colors disabled:opacity-60 ${
              errors.name
                ? 'bg-[#FFF1F2] border border-[#BE123C] focus:border-[#BE123C]'
                : 'bg-[#FFFDF9] border border-[#E5D3BE] focus:border-[#D94E1F]'
            }`}
          />
          {errors.name && (
            <p
              id="contact-name-error"
              className="mt-1.5 flex items-center gap-1.5 text-xs text-[#BE123C]"
              role="alert"
            >
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.name}</span>
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs font-medium text-[#334E68] mb-1.5"
          >
            Tu email <span className="text-[#BE123C]">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            disabled={isSubmitting}
            value={values.email}
            onChange={(e) => handleFieldChange('email', e.target.value)}
            onBlur={() => handleFieldBlur('email')}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'contact-email-error' : undefined}
            placeholder="nombre@empresa.com"
            className={`w-full px-4 py-2.5 text-sm rounded-lg text-[#14213D] placeholder:text-[#94A3B8] focus:outline-none focus:bg-white transition-colors disabled:opacity-60 ${
              errors.email
                ? 'bg-[#FFF1F2] border border-[#BE123C] focus:border-[#BE123C]'
                : 'bg-[#FFFDF9] border border-[#E5D3BE] focus:border-[#D94E1F]'
            }`}
          />
          {errors.email && (
            <p
              id="contact-email-error"
              className="mt-1.5 flex items-center gap-1.5 text-xs text-[#BE123C]"
              role="alert"
            >
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.email}</span>
            </p>
          )}
        </div>
      </div>

      <div className="mt-4">
        <div className="flex items-center justify-between mb-1.5">
          <label
            htmlFor="contact-message"
            className="block text-xs font-medium text-[#334E68]"
          >
            Mensaje <span className="text-[#BE123C]">*</span>
          </label>
          <span className="text-[11px] font-mono-tech text-[#52667A]">
            {values.message.trim().length} / 2000
          </span>
        </div>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          required
          disabled={isSubmitting}
          value={values.message}
          onChange={(e) => handleFieldChange('message', e.target.value)}
          onBlur={() => handleFieldBlur('message')}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'contact-message-error' : undefined}
          placeholder="Contame qué necesita tu comercio, el alcance del proyecto o sobre la posición en tu equipo..."
          className={`w-full px-4 py-2.5 text-sm rounded-lg text-[#14213D] placeholder:text-[#94A3B8] focus:outline-none focus:bg-white resize-none transition-colors disabled:opacity-60 ${
            errors.message
              ? 'bg-[#FFF1F2] border border-[#BE123C] focus:border-[#BE123C]'
              : 'bg-[#FFFDF9] border border-[#E5D3BE] focus:border-[#D94E1F]'
          }`}
        />
        {errors.message && (
          <p
            id="contact-message-error"
            className="mt-1.5 flex items-center gap-1.5 text-xs text-[#BE123C]"
            role="alert"
          >
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            <span>{errors.message}</span>
          </p>
        )}
      </div>

      {status === 'error' && serverError && (
        <div
          className="mt-4 rounded-xl bg-[#FFF1F2] border border-rose-200 p-4 text-xs text-[#9F1239] space-y-3"
          role="alert"
        >
          <div className="flex items-start gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#BE123C]" />
            <div>
              <div className="font-semibold">No se pudo completar el envío automático</div>
              <p className="mt-1 leading-relaxed">{serverError}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <a
              href={buildMailtoHref()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-white border border-rose-300 text-[#9F1239] rounded-lg hover:bg-rose-50 transition-colors whitespace-nowrap"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Abrir en mi correo</span>
            </a>
            <button
              type="button"
              onClick={handleCopyMessage}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-white border border-rose-200 text-[#9F1239] rounded-lg hover:bg-rose-50 transition-colors whitespace-nowrap"
            >
              {copiedFallback ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#0D9488]" />
                  <span>Mensaje copiado</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copiar texto</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center gap-2 px-6 py-2.5 text-xs font-semibold bg-[#D94E1F] text-white rounded-lg hover:bg-[#B83E14] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D94E1F] disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              <span>Enviando mensaje...</span>
            </>
          ) : (
            <>
              <Send className="w-3.5 h-3.5" />
              <span>Enviar consulta</span>
            </>
          )}
        </button>

        <a
          href={buildMailtoHref()}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#52667A] hover:text-[#D94E1F] transition-colors whitespace-nowrap"
        >
          <Mail className="w-3.5 h-3.5" />
          <span>O escribir por cliente de correo</span>
        </a>
      </div>
    </form>
  );
};
