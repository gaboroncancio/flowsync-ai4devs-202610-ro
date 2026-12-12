import type { SignupUser } from '../api/auth'

type Props = {
  user: SignupUser
}

export default function SignupSuccess({ user }: Props) {
  const name = user.fullName?.trim()

  return (
    <section className="signup-success" role="status">
      <h1>¡Cuenta creada!</h1>
      <p>
        {name ? `${name}, tu` : 'Tu'} cuenta de FlowSync se ha creado correctamente con el correo{' '}
        <strong>{user.email}</strong>.
      </p>
      <p>Ya puedes acceder a la aplicación.</p>
    </section>
  )
}
