import { useState, type FormEvent } from 'react'
import { signup, type ApiFieldError, type SignupUser } from '../api/auth'

type Field = 'fullName' | 'email' | 'password' | 'passwordConfirmation'
type Values = Record<Field, string>
type Errors = Partial<Record<Field, string>>

// Mismas reglas que backend/app/validators/user.ts (signupValidator)
const EMAIL_MAX = 254
const PASSWORD_MIN = 8
const PASSWORD_MAX = 32
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const FIELDS: Field[] = ['fullName', 'email', 'password', 'passwordConfirmation']

function validate(values: Values): Errors {
  const errors: Errors = {}
  const email = values.email.trim()

  if (!email) {
    errors.email = 'Escribe tu correo electrónico.'
  } else if (email.length > EMAIL_MAX) {
    errors.email = `El correo no puede tener más de ${EMAIL_MAX} caracteres.`
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Escribe un correo válido, por ejemplo nombre@empresa.com.'
  }

  if (!values.password) {
    errors.password = 'Escribe una contraseña.'
  } else if (values.password.length < PASSWORD_MIN) {
    errors.password = `La contraseña debe tener al menos ${PASSWORD_MIN} caracteres.`
  } else if (values.password.length > PASSWORD_MAX) {
    errors.password = `La contraseña no puede tener más de ${PASSWORD_MAX} caracteres.`
  }

  if (!values.passwordConfirmation) {
    errors.passwordConfirmation = 'Repite la contraseña para confirmarla.'
  } else if (values.passwordConfirmation !== values.password) {
    errors.passwordConfirmation = 'Las contraseñas no coinciden. Escribe la misma en ambos campos.'
  }

  return errors
}

function translateApiError(error: ApiFieldError): string {
  switch (error.rule) {
    case 'database.unique':
      return 'Ya existe una cuenta con este correo. Prueba a iniciar sesión o usa otro correo.'
    case 'required':
      return 'Este campo es obligatorio.'
    case 'email':
      return 'Escribe un correo válido, por ejemplo nombre@empresa.com.'
    case 'minLength':
      return `Debe tener al menos ${error.meta?.min ?? PASSWORD_MIN} caracteres.`
    case 'maxLength':
      return `No puede tener más de ${error.meta?.max ?? ''} caracteres.`
    case 'sameAs':
      return 'Las contraseñas no coinciden. Escribe la misma en ambos campos.'
    default:
      return 'Revisa este campo.'
  }
}

type Props = {
  onSuccess: (user: SignupUser) => void
}

export default function SignupForm({ onSuccess }: Props) {
  const [values, setValues] = useState<Values>({
    fullName: '',
    email: '',
    password: '',
    passwordConfirmation: '',
  })
  const [errors, setErrors] = useState<Errors>({})
  const [formError, setFormError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  function handleChange(field: Field, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setFormError(null)

    const clientErrors = validate(values)
    setErrors(clientErrors)
    if (Object.keys(clientErrors).length > 0) return

    setLoading(true)
    const result = await signup({
      fullName: values.fullName.trim() || null,
      email: values.email.trim(),
      password: values.password,
      passwordConfirmation: values.passwordConfirmation,
    })
    setLoading(false)

    if (result.ok) {
      onSuccess(result.user)
      return
    }

    if (result.kind === 'validation') {
      const apiErrors: Errors = {}
      for (const error of result.errors) {
        const field = error.field as Field
        if (FIELDS.includes(field) && !apiErrors[field]) {
          apiErrors[field] = translateApiError(error)
        }
      }
      setErrors(apiErrors)
      if (Object.keys(apiErrors).length === 0) {
        setFormError('Revisa los datos e inténtalo de nuevo.')
      }
      return
    }

    setFormError(
      result.kind === 'network'
        ? 'No pudimos conectar con el servidor. Revisa tu conexión e inténtalo de nuevo.'
        : 'Algo salió mal al crear tu cuenta. Inténtalo de nuevo en unos minutos.',
    )
  }

  function renderField(field: Field, label: string, type: string, autoComplete: string, hint?: string) {
    const errorId = `${field}-error`
    const hintId = `${field}-hint`
    const describedBy = [hint ? hintId : null, errors[field] ? errorId : null].filter(Boolean).join(' ')

    return (
      <div className="field">
        <label htmlFor={field}>{label}</label>
        <input
          id={field}
          name={field}
          type={type}
          autoComplete={autoComplete}
          value={values[field]}
          onChange={(e) => handleChange(field, e.target.value)}
          aria-invalid={errors[field] ? true : undefined}
          aria-describedby={describedBy || undefined}
          disabled={loading}
        />
        {hint && (
          <p id={hintId} className="field-hint">
            {hint}
          </p>
        )}
        {errors[field] && (
          <p id={errorId} className="field-error" role="alert">
            {errors[field]}
          </p>
        )}
      </div>
    )
  }

  return (
    <form className="signup-form" onSubmit={handleSubmit} noValidate>
      <h1>Crea tu cuenta</h1>
      <p className="form-intro">Regístrate para empezar a usar FlowSync.</p>

      {formError && (
        <p className="form-error" role="alert">
          {formError}
        </p>
      )}

      {renderField('fullName', 'Nombre completo (opcional)', 'text', 'name')}
      {renderField('email', 'Correo electrónico', 'email', 'email')}
      {renderField(
        'password',
        'Contraseña',
        'password',
        'new-password',
        `Entre ${PASSWORD_MIN} y ${PASSWORD_MAX} caracteres.`,
      )}
      {renderField('passwordConfirmation', 'Confirmar contraseña', 'password', 'new-password')}

      <button type="submit" disabled={loading}>
        {loading ? 'Creando cuenta…' : 'Crear cuenta'}
      </button>
    </form>
  )
}
