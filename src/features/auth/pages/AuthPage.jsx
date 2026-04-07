import { useState } from "react"
import { LoginFrom } from "../components/LoginFrom"
import { ForgotPasswordForm } from "../components/ForgotPasswordForm"

export const AuthPage = () => {

    const [isForgot, SetIsForgot] = useState(false);

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
            <div className="w-full max-w-xl bg-white rounded-xl shadow-lg border border-gray-200 p-6">
                <div className="flex justify-center mb-6">
                    <img src="/src/assets/img/Kinal_sports.png"
                        alt="Logo"
                        className="h-20 w-auto" />
                </div>
                <div className="text-center mb-6">
                    <h1 className="txt-2x1 lg:text-3x1 font-bold text-gray-900 mb-2">
                        {isForgot ? "Recuperar Contraseña" : "Bienvenido de Nuevo"}
                    </h1>
                    <p className="text-gray-600 text-base max-w-md mx-auto">
                        {isForgot
                            ? "Ingresa tu cuenta para recuperar contraseña"
                            : "Ingresa tus credenciales para acceder al sistema"
                        }
                    </p>
                </div>
                {isForgot ? (
                    <ForgotPasswordForm 
                        onSwitch={() => {
                            SetIsForgot(false)
                        }}
                    />
                ) : (
                    <LoginFrom onForgot={() => SetIsForgot(true)} />
                )}

            </div>
        </div>
    )
}
