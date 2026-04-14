import { useState } from 'react';
import { useNavigate, useLocation, Navigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useAuth } from '@/contexts/AuthContext';
import { mockStore } from '@/mocks/store';

const schema = z.object({
  email: z.string().email('E-mail inválido'),
  password: z.string().min(6, 'Mínimo 6 caracteres'),
});

type FormData = z.infer<typeof schema>;

export default function AdminLoginPage() {
  const { login, user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [serverError, setServerError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const from = (location.state as { from?: { pathname: string } })?.from?.pathname || '/admin';

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  if (user) return <Navigate to="/admin" replace />;

  const onSubmit = async (data: FormData) => {
    setServerError('');
    try {
      await login(data.email, data.password);
      navigate(from, { replace: true });
    } catch (err: unknown) {
      setServerError(err instanceof Error ? err.message : 'Erro ao fazer login.');
    }
  };

  return (
    <div className="min-h-screen flex font-dm" style={{ backgroundColor: '#F8F8F6' }}>
      {/* Left panel — branding */}
      <div
        className="hidden lg:flex lg:w-1/2 flex-col justify-between p-12 relative overflow-hidden"
        style={{ backgroundColor: mockStore.secondary_color }}
      >
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute -top-32 -left-32 w-96 h-96 rounded-full"
            style={{ backgroundColor: mockStore.primary_color }}
          />
          <div
            className="absolute bottom-0 right-0 w-80 h-80 rounded-full"
            style={{ backgroundColor: mockStore.primary_color }}
          />
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full border-4"
            style={{ borderColor: mockStore.primary_color }}
          />
        </div>

        {/* Logo */}
        <div className="relative z-10">
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ backgroundColor: mockStore.primary_color }}
            >
              <i className="ri-car-fill text-white text-xl"></i>
            </div>
            <span className="font-syne font-bold text-white text-xl">{mockStore.name}</span>
          </div>
        </div>

        {/* Center content */}
        <div className="relative z-10">
          <h1 className="font-syne font-bold text-white text-4xl leading-tight mb-4">
            Painel de<br />
            <span style={{ color: mockStore.primary_color }}>Gestão</span>
          </h1>
          <p className="text-white/70 text-base leading-relaxed max-w-xs">
            Gerencie seu catálogo de veículos, acompanhe métricas e configure a identidade da sua loja em um só lugar.
          </p>

          {/* Feature list */}
          <div className="mt-8 flex flex-col gap-4">
            {[
              { icon: 'ri-car-line', text: 'Gestão completa de veículos' },
              { icon: 'ri-bar-chart-2-line', text: 'Métricas e visualizações' },
              { icon: 'ri-palette-line', text: 'Identidade visual configurável' },
              { icon: 'ri-whatsapp-line', text: 'Integração direta com WhatsApp' },
            ].map((item) => (
              <div key={item.text} className="flex items-center gap-3">
                <div
                  className="w-8 h-8 flex items-center justify-center rounded-lg"
                  style={{ backgroundColor: 'rgba(255,255,255,0.1)' }}
                >
                  <i className={`${item.icon} text-white text-sm`}></i>
                </div>
                <span className="text-white/80 text-sm">{item.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="relative z-10">
          <p className="text-white/40 text-xs">
            Plataforma white-label para concessionárias
          </p>
        </div>
      </div>

      {/* Right panel — form */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12">
        {/* Mobile logo */}
        <div className="lg:hidden flex items-center gap-3 mb-10">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ backgroundColor: mockStore.primary_color }}
          >
            <i className="ri-car-fill text-white text-xl"></i>
          </div>
          <span className="font-syne font-bold text-gray-900 text-xl">{mockStore.name}</span>
        </div>

        <div className="w-full max-w-sm">
          <div className="mb-8">
            <h2 className="font-syne font-bold text-gray-900 text-3xl mb-2">Bem-vindo de volta</h2>
            <p className="text-gray-500 text-sm">Entre com suas credenciais para acessar o painel</p>
          </div>

          {/* Demo credentials hint */}
          <div className="mb-6 p-3 rounded-xl border border-dashed border-gray-200 bg-white">
            <p className="text-xs text-gray-400 font-medium mb-1">Credenciais de demonstração:</p>
            <p className="text-xs text-gray-500">admin@autoprime.com / admin123</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                E-mail
              </label>
              <div className="relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 flex items-center justify-center">
                  <i className="ri-mail-line text-gray-400 text-base"></i>
                </div>
                <input
                  {...register('email')}
                  type="email"
                  placeholder="seu@email.com"
                  autoComplete="email"
                  className={`w-full pl-10 pr-4 py-3 rounded-xl border text-sm bg-white outline-none transition-all
                    ${errors.email
                      ? 'border-red-400 focus:border-red-400'
                      : 'border-gray-200 focus:border-gray-400'
                    }`}
                />
              </div>
              {errors.email && (
                <p className="mt-1.5 text-xs text-red-500 flex items-center gap-1">
                  <i className="ri-error-warning-line"></i>
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Senha
              </label>
              <div className="relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 flex items-center justify-center">
                  <i className="ri-lock-line text-gray-400 text-base"></i>
                </div>
                <input
                  {...register('password')}
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  autoComplete="current-password"
                  className={`w-full pl-10 pr-12 py-3 rounded-xl border text-sm bg-white outline-none transition-all
                    ${errors.password
                      ? 'border-red-400 focus:border-red-400'
                      : 'border-gray-200 focus:border-gray-400'
                    }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((p) => !p)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-6 h-6 flex items-center justify-center cursor-pointer text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <i className={showPassword ? 'ri-eye-off-line' : 'ri-eye-line'}></i>
                </button>
              </div>
              {errors.password && (
                <p className="mt-1.5 text-xs text-red-500 flex items-center gap-1">
                  <i className="ri-error-warning-line"></i>
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* Server error */}
            {serverError && (
              <div className="flex items-center gap-2 p-3 rounded-xl bg-red-50 border border-red-100">
                <i className="ri-error-warning-fill text-red-500 text-base"></i>
                <p className="text-sm text-red-600">{serverError}</p>
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 rounded-xl text-white font-semibold text-sm transition-all cursor-pointer whitespace-nowrap disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              style={{ backgroundColor: mockStore.primary_color }}
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                  Entrando...
                </>
              ) : (
                <>
                  <i className="ri-login-box-line"></i>
                  Entrar no painel
                </>
              )}
            </button>
          </form>

          <p className="mt-8 text-center text-xs text-gray-400">
            Problemas para acessar?{' '}
            <a
              href={`https://wa.me/${mockStore.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="underline cursor-pointer"
              style={{ color: mockStore.primary_color }}
            >
              Fale com o suporte
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
