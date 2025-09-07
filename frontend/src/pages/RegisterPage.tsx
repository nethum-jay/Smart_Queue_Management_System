import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { Clock, Eye, EyeOff, User, Shield, Phone } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface RegisterForm {
  email: string;
  username: string;
  first_name: string;
  last_name: string;
  phone: string;
  password: string;
  password_confirm: string;
}

const RegisterPage: React.FC = () => {
  const { t } = useTranslation();
  const { register: registerUser } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<RegisterForm>();
  const password = watch('password');

  const onSubmit = async (data: RegisterForm) => {
    setIsLoading(true);
    try {
      await registerUser(data);
      toast.success(t('auth.registerSuccess'));
    } catch (error: any) {
      toast.error(error?.message || t('auth.registerFailed'));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Left Side - Decorative Panel */}
      <div className="hidden md:flex md:w-1/2 bg-gradient-to-br from-primary-700 to-primary-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-pattern opacity-10" />
        <div className="relative z-10 flex flex-col justify-center items-center text-white p-12 w-full">
          <div className="max-w-md w-full space-y-8 text-center">
            <div className="flex justify-center mb-6">
              <Clock className="h-16 w-16 text-white" aria-hidden="true" />
            </div>
            <h1 className="text-4xl font-serif font-bold mb-4">SmartQueue</h1>
            <p className="text-xl text-blue-100 font-light">
              {t('app.subtitle')}
            </p>
          </div>
        </div>
        <div className="absolute top-0 left-0 w-72 h-72 bg-blue-500 rounded-full -translate-x-1/2 -translate-y-1/2 opacity-20" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-500 rounded-full translate-x-1/3 translate-y-1/3 opacity-20" />
      </div>

      {/* Right Side - Form */}
      <div className="flex w-full md:w-1/2 items-center justify-center p-6 sm:p-8 md:p-12">
        <div className="max-w-md w-full space-y-8">
          {/* Mobile Logo */}
          <div className="md:hidden flex justify-center mb-8">
            <div className="relative" aria-hidden="true">
              <Clock className="h-12 w-12 text-primary-600" />
              <div className="absolute -top-1 -right-1 h-3 w-3 bg-green-500 rounded-full animate-pulse" />
            </div>
          </div>

          {/* Form Container */}
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100 space-y-6">
            <div className="text-center mb-6">
              <h2 className="text-3xl font-bold text-gray-800 font-serif">
                {t('auth.registerTitle')}
              </h2>
              <p className="mt-2 text-gray-600">{t('auth.registerSubtitle')}</p>
            </div>

            <form className="space-y-5" onSubmit={handleSubmit(onSubmit)} noValidate>
              {/* Name Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2" htmlFor="first_name">
                    {t('auth.firstName')}
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <User className="h-5 w-5 text-gray-400" aria-hidden="true" />
                    </div>
                    <input
                      id="first_name"
                      type="text"
                      autoComplete="given-name"
                      className="pl-10 form-input mt-1 w-full rounded-lg py-3 border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition"
                      {...register('first_name', { required: t('validations.firstNameRequired') as string })}
                      placeholder={t('auth.firstName') || 'First Name'}
                    />
                  </div>
                  {errors.first_name && <p className="mt-1 text-xs text-red-600">{errors.first_name.message}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2" htmlFor="last_name">
                    {t('auth.lastName')}
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <User className="h-5 w-5 text-gray-400" aria-hidden="true" />
                    </div>
                    <input
                      id="last_name"
                      type="text"
                      autoComplete="family-name"
                      className="pl-10 form-input mt-1 w-full rounded-lg py-3 border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition"
                      {...register('last_name', { required: t('validations.lastNameRequired') as string })}
                      placeholder={t('auth.lastName') || 'Last Name'}
                    />
                  </div>
                  {errors.last_name && <p className="mt-1 text-xs text-red-600">{errors.last_name.message}</p>}
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2" htmlFor="email">
                  {t('auth.email')}
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <User className="h-5 w-5 text-gray-400" aria-hidden="true" />
                  </div>
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    className="pl-10 form-input mt-1 w-full rounded-lg py-3 border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition"
                    {...register('email', {
                      required: t('validations.emailRequired') as string,
                      pattern: { value: /^\S+@\S+$/i, message: t('validations.emailInvalid') as string },
                    })}
                    placeholder={t('auth.email') || 'Email'}
                  />
                </div>
                {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>}
              </div>

              {/* Username */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2" htmlFor="username">
                  {t('auth.username')}
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <User className="h-5 w-5 text-gray-400" aria-hidden="true" />
                  </div>
                  <input
                    id="username"
                    type="text"
                    autoComplete="username"
                    className="pl-10 form-input mt-1 w-full rounded-lg py-3 border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition"
                    {...register('username', {
                      required: t('validations.usernameRequired') as string,
                      minLength: { value: 3, message: t('validations.usernameMin') as string },
                    })}
                    placeholder={t('auth.username') || 'Username'}
                  />
                </div>
                {errors.username && <p className="mt-1 text-xs text-red-600">{errors.username.message}</p>}
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2" htmlFor="phone">
                  {t('auth.phone')}
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Phone className="h-5 w-5 text-gray-400" aria-hidden="true" />
                  </div>
                  <input
                    id="phone"
                    type="tel"
                    autoComplete="tel"
                    inputMode="tel"
                    className="pl-10 form-input mt-1 w-full rounded-lg py-3 border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition"
                    {...register('phone', {
                      pattern: {
                        // Simple E.164 or local 9–10 digits; adjust if needed
                        value: /^(\+?\d{9,15}|\d{9,10})$/,
                        message: t('validations.phoneInvalid') as string,
                      },
                    })}
                    placeholder={t('auth.phone') || 'Phone Number'}
                  />
                </div>
                {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone.message}</p>}
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2" htmlFor="password">
                  {t('auth.password')}
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Shield className="h-5 w-5 text-gray-400" aria-hidden="true" />
                  </div>
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    className="pl-10 pr-10 form-input mt-1 w-full rounded-lg py-3 border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition"
                    {...register('password', {
                      required: t('validations.passwordRequired') as string,
                      minLength: { value: 8, message: t('validations.passwordMin') as string },
                    })}
                    placeholder={t('auth.password') || 'Password'}
                  />
                  <button
                    type="button"
                    aria-label={showPassword ? t('aria.hidePassword') : t('aria.showPassword')}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center"
                    onClick={() => setShowPassword((s) => !s)}
                  >
                    {showPassword ? (
                      <EyeOff className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                    ) : (
                      <Eye className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                    )}
                  </button>
                </div>
                {errors.password && <p className="mt-1 text-xs text-red-600">{errors.password.message}</p>}
              </div>

              {/* Confirm Password */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2" htmlFor="password_confirm">
                  {t('auth.confirmPassword')}
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Shield className="h-5 w-5 text-gray-400" aria-hidden="true" />
                  </div>
                  <input
                    id="password_confirm"
                    type={showConfirmPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    className="pl-10 pr-10 form-input mt-1 w-full rounded-lg py-3 border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition"
                    {...register('password_confirm', {
                      required: t('validations.confirmPasswordRequired') as string,
                      validate: (value) => value === password || (t('validations.passwordsMismatch') as string),
                    })}
                    placeholder={t('auth.confirmPassword') || 'Confirm Password'}
                  />
                  <button
                    type="button"
                    aria-label={showConfirmPassword ? t('aria.hidePassword') : t('aria.showPassword')}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center"
                    onClick={() => setShowConfirmPassword((s) => !s)}
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                    ) : (
                      <Eye className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                    )}
                  </button>
                </div>
                {errors.password_confirm && (
                  <p className="mt-1 text-xs text-red-600">{errors.password_confirm.message}</p>
                )}
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-all duration-300 disabled:opacity-70"
              >
                {isLoading ? (
                  <span className="flex items-center">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                    {t('common.loading')}
                  </span>
                ) : (
                  t('auth.signUp')
                )}
              </button>
            </form>

            <div className="mt-6 text-center text-sm text-gray-600">
              {t('auth.alreadyHaveAccount')}{' '}
              <Link to="/login" className="font-medium text-primary-600 hover:text-primary-500">
                {t('auth.signIn')}
              </Link>
            </div>
          </div>

          {/* Footer */}
          <div className="text-center text-xs text-gray-500 mt-8">
            <p>© {new Date().getFullYear()} SmartQueue. {t('common.allRightsReserved')}</p>
            <div className="mt-1 space-x-4">
              <a href="#" className="hover:text-primary-600 transition">{t('common.privacyPolicy')}</a>
              <a href="#" className="hover:text-primary-600 transition">{t('common.termsOfService')}</a>
              <a href="#" className="hover:text-primary-600 transition">{t('common.support')}</a>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .bg-pattern {
          background-image: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
        }
        .form-input { transition: all .3s ease; }
        .form-input:focus { box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.1); }
      `}</style>
    </div>
  );
};

export default RegisterPage;
