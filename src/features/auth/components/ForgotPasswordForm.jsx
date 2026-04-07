export const ForgotPasswordForm = ({onSwitch}) => {
  return (
    <form className="space-y-5">
      <div>
        <label className="block text-sm font-medium text-gray-800 mb-1.5">
          Correo Electrónico
        </label>
        <input
          type="email"
          placeholder="correo@ejemplo.com"
          className="w-full px-3 py-2 border rounded-lg"
          />
      </div>
      <button
        type="submit"
        className="w-full bg-main-blue text-white py-2 rounded-lg disabled:opacity-50 hover:opacity-90"
      >
        Enviar Correo
      </button>
      <p className="text-center text-sm text-gray-600">
        ¿Recordaste tu contraseña? {" "}
        <button
          type="button"
          className="text-main-blue hover:underline"
          onClick={onSwitch}
          >
          Iniciar Sesión
        </button>
      </p>
    </form>
  )
}