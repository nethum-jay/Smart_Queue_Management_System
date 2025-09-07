import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Users,
  HelpCircle,
  Building,
  Navigation
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { contactApi, ContactSubmission } from '../services/api';

interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  category: 'general' | 'technical' | 'feedback' | 'other';
  message: string;
}

const ContactPage: React.FC = () => {
  const { t } = useTranslation();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<ContactFormData>();

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    try {
      const submissionData: ContactSubmission = {
        name: data.name,
        email: data.email,
        phone: data.phone,
        subject: data.subject,
        category: data.category, // aligned with admin categories
        message: data.message
      };
      await contactApi.submit(submissionData);
      toast.success(t('contact.toasts.success'));
      reset();
    } catch (error: any) {
      console.error('Contact form error:', error);
      toast.error(error?.response?.data?.message || t('contact.toasts.error'));
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: Mail,
      title: t('contact.cards.email.title'),
      details: 'info@smartqueue.gov.lk',
      description: t('contact.cards.email.desc'),
      color: 'text-primary-600 bg-primary-100'
    },
    {
      icon: Phone,
      title: t('contact.cards.phone.title'),
      details: '+94 11 234 5678',
      description: t('contact.cards.phone.desc'),
      color: 'text-secondary-600 bg-secondary-100'
    },
    {
      icon: MapPin,
      title: t('contact.cards.colombo.title'),
      details: '123 Galle Road, Colombo 03',
      description: t('contact.cards.colombo.desc'),
      color: 'text-accent-600 bg-accent-100'
    },
    {
      icon: MapPin,
      title: t('contact.cards.jaffna.title'),
      details: '456 Temple Road, Jaffna',
      description: t('contact.cards.jaffna.desc'),
      color: 'text-success-600 bg-success-100'
    }
  ];

  const departments = [
    {
      icon: Users,
      title: t('contact.depts.support.title'),
      description: t('contact.depts.support.desc'),
      email: 'support@smartqueue.gov.lk'
    },
    {
      icon: Building,
      title: t('contact.depts.offices.title'),
      description: t('contact.depts.offices.desc'),
      email: 'offices@smartqueue.gov.lk'
    },
    {
      icon: HelpCircle,
      title: t('contact.depts.tech.title'),
      description: t('contact.depts.tech.desc'),
      email: 'tech@smartqueue.gov.lk'
    }
  ];

  const faqs = [
    { q: t('contact.faqs.q1.q'), a: t('contact.faqs.q1.a') },
    { q: t('contact.faqs.q2.q'), a: t('contact.faqs.q2.a') },
    { q: t('contact.faqs.q3.q'), a: t('contact.faqs.q3.a') },
    { q: t('contact.faqs.q4.q'), a: t('contact.faqs.q4.a') }
  ];

  return (
    <div className="animate-fade-in pt-4">
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-600 via-primary-700 to-secondary-600 text-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              {t('contact.hero.title')}
            </h1>
            <p className="text-lg md:text-xl lg:text-2xl text-primary-100 max-w-3xl mx-auto leading-relaxed">
              {t('contact.hero.subtitle')}
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info, index) => {
              const Icon = info.icon;
              return (
                <div key={index} className="text-center">
                  <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm hover:shadow-md transition-shadow border border-gray-100 h-full flex flex-col">
                    <div className={`inline-flex items-center justify-center w-12 h-12 md:w-16 md:h-16 rounded-lg mb-4 md:mb-6 mx-auto ${info.color}`} aria-hidden="true">
                      <Icon className="h-6 w-6 md:h-8 md:w-8" />
                    </div>
                    <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-2">
                      {info.title}
                    </h3>
                    <p className="text-base md:text-lg font-medium text-gray-900 mb-1">
                      {info.details}
                    </p>
                    <p className="text-gray-600 text-sm md:text-base mt-auto">
                      {info.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Form & Departments */}
      <section className="py-16 md:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Form */}
            <div>
              <div className="bg-white rounded-xl p-6 md:p-8 shadow-sm border border-gray-100">
                <div className="mb-6 md:mb-8">
                  <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-4">
                    {t('contact.form.title')}
                  </h2>
                  <p className="text-gray-600">{t('contact.form.subtitle')}</p>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 md:space-y-6" noValidate>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                        {t('contact.form.name')} *
                      </label>
                      <input
                        id="name"
                        type="text"
                        autoComplete="name"
                        aria-invalid={!!errors.name || undefined}
                        aria-describedby={errors.name ? 'name-error' : undefined}
                        className="w-full px-3 py-2 md:px-4 md:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition"
                        {...register('name', { required: t('validations.nameRequired') as string })}
                      />
                      {errors.name && (
                        <p id="name-error" className="mt-1 text-sm text-red-600">{errors.name.message}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                        {t('contact.form.email')} *
                      </label>
                      <input
                        id="email"
                        type="email"
                        autoComplete="email"
                        inputMode="email"
                        aria-invalid={!!errors.email || undefined}
                        aria-describedby={errors.email ? 'email-error' : undefined}
                        className="w-full px-3 py-2 md:px-4 md:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition"
                        {...register('email', {
                          required: t('validations.emailRequired') as string,
                          pattern: { value: /^\S+@\S+$/i, message: t('validations.emailInvalid') as string }
                        })}
                      />
                      {errors.email && (
                        <p id="email-error" className="mt-1 text-sm text-red-600">{errors.email.message}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                        {t('contact.form.phone')}
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        autoComplete="tel"
                        inputMode="tel"
                        className="w-full px-3 py-2 md:px-4 md:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition"
                        {...register('phone')}
                      />
                    </div>

                    <div>
                      <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">
                        {t('contact.form.category')} *
                      </label>
                      <select
                        id="category"
                        aria-invalid={!!errors.category || undefined}
                        aria-describedby={errors.category ? 'category-error' : undefined}
                        className="w-full px-3 py-2 md:px-4 md:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition"
                        {...register('category', { required: t('validations.categoryRequired') as string })}
                      >
                        <option value="">{t('contact.form.categoryPlaceholder')}</option>
                        <option value="general">{t('messages.category.general')}</option>
                        <option value="technical">{t('messages.category.technical')}</option>
                        <option value="feedback">{t('messages.category.feedback')}</option>
                        <option value="other">{t('messages.category.other')}</option>
                      </select>
                      {errors.category && (
                        <p id="category-error" className="mt-1 text-sm text-red-600">{errors.category.message}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                      {t('contact.form.subject')} *
                    </label>
                    <input
                      id="subject"
                      type="text"
                      aria-invalid={!!errors.subject || undefined}
                      aria-describedby={errors.subject ? 'subject-error' : undefined}
                      className="w-full px-3 py-2 md:px-4 md:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition"
                      {...register('subject', { required: t('validations.subjectRequired') as string })}
                    />
                    {errors.subject && (
                      <p id="subject-error" className="mt-1 text-sm text-red-600">{errors.subject.message}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                      {t('contact.form.message')} *
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      aria-invalid={!!errors.message || undefined}
                      aria-describedby={errors.message ? 'message-error' : undefined}
                      className="w-full px-3 py-2 md:px-4 md:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition"
                      placeholder={t('contact.form.messagePlaceholder') || ''}
                      {...register('message', {
                        required: t('validations.messageRequired') as string,
                        minLength: { value: 10, message: t('validations.messageMin') as string }
                      })}
                    />
                    {errors.message && (
                      <p id="message-error" className="mt-1 text-sm text-red-600">{errors.message.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-primary-600 text-white py-2 md:py-3 px-4 md:px-6 rounded-lg font-medium hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    aria-busy={isSubmitting}
                  >
                    {isSubmitting ? (
                      <span className="flex items-center justify-center">
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                        {t('contact.form.sending')}
                      </span>
                    ) : (
                      <span className="flex items-center justify-center">
                        <Send className="h-4 w-4 mr-2" />
                        {t('contact.form.send')}
                      </span>
                    )}
                  </button>
                </form>
              </div>
            </div>

            {/* Departments & FAQ */}
            <div className="space-y-6 md:space-y-8">
              {/* Departments */}
              <div className="bg-white rounded-xl p-6 md:p-8 shadow-sm border border-gray-100">
                <h3 className="text-xl font-bold text-gray-900 mb-4 md:mb-6">
                  {t('contact.depts.title')}
                </h3>
                <div className="space-y-4 md:space-y-6">
                  {departments.map((dept, index) => {
                    const Icon = dept.icon;
                    return (
                      <div key={index} className="flex items-start">
                        <div className="bg-primary-100 p-2 md:p-3 rounded-lg mr-3 md:mr-4 flex-shrink-0" aria-hidden="true">
                          <Icon className="h-5 w-5 md:h-6 md:w-6 text-primary-600" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-1">{dept.title}</h4>
                          <p className="text-gray-600 text-sm mb-2">{dept.description}</p>
                          <a
                            href={`mailto:${dept.email}`}
                            className="text-primary-600 hover:text-primary-700 text-sm font-medium"
                          >
                            {dept.email}
                          </a>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* FAQ */}
              <div className="bg-white rounded-xl p-6 md:p-8 shadow-sm border border-gray-100">
                <h3 className="text-xl font-bold text-gray-900 mb-4 md:mb-6">
                  {t('contact.faqs.title')}
                </h3>
                <div className="space-y-4 md:space-y-6">
                  {faqs.map((f, i) => (
                    <div key={i}>
                      <h4 className="font-semibold text-gray-900 mb-2">{f.q}</h4>
                      <p className="text-gray-600 text-sm leading-relaxed">{f.a}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map / Offices */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              {t('contact.map.title')}
            </h2>
            <p className="text-lg md:text-xl text-gray-600">
              {t('contact.map.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8">
            {/* Colombo */}
            <div className="bg-gray-100 rounded-xl overflow-hidden shadow-md h-80">
              <div className="h-full flex flex-col">
                <div className="h-48 bg-gray-300 flex items-center justify-center">
                  <div className="text-center p-4">
                    <MapPin className="h-12 w-12 text-gray-500 mx-auto mb-2" aria-hidden="true" />
                    <h3 className="font-semibold text-gray-700">{t('contact.cards.colombo.title')}</h3>
                    <p className="text-gray-600 text-sm">123 Galle Road, Colombo 03</p>
                  </div>
                </div>
                <div className="p-4 flex-grow flex flex-col justify-between">
                  <p className="text-gray-600 mb-4">
                    {t('contact.map.colomboDesc')}
                  </p>
                  <a
                    href="https://maps.google.com/?q=123+Galle+Road,Colombo+03,Sri+Lanka"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-primary-600 hover:text-primary-700 text-sm font-medium"
                  >
                    <Navigation className="h-4 w-4 mr-1" />
                    {t('contact.map.directions')}
                  </a>
                </div>
              </div>
            </div>

            {/* Jaffna */}
            <div className="bg-gray-100 rounded-xl overflow-hidden shadow-md h-80">
              <div className="h-full flex flex-col">
                <div className="h-48 bg-gray-300 flex items-center justify-center">
                  <div className="text-center p-4">
                    <MapPin className="h-12 w-12 text-gray-500 mx-auto mb-2" aria-hidden="true" />
                    <h3 className="font-semibold text-gray-700">{t('contact.cards.jaffna.title')}</h3>
                    <p className="text-gray-600 text-sm">456 Temple Road, Jaffna</p>
                  </div>
                </div>
                <div className="p-4 flex-grow flex flex-col justify-between">
                  <p className="text-gray-600 mb-4">
                    {t('contact.map.jaffnaDesc')}
                  </p>
                  <a
                    href="https://maps.google.com/?q=456+Temple+Road,Jaffna,Sri+Lanka"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-primary-600 hover:text-primary-700 text-sm font-medium"
                  >
                    <Navigation className="h-4 w-4 mr-1" />
                    {t('contact.map.directions')}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency */}
      <section className="py-12 md:py-16 bg-red-50 border-t border-red-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="bg-red-100 rounded-full w-12 h-12 md:w-16 md:h-16 flex items-center justify-center mx-auto mb-4" aria-hidden="true">
              <Phone className="h-6 w-6 md:h-8 md:w-8 text-red-600" />
            </div>
            <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2">
              {t('contact.emergency.title')}
            </h3>
            <p className="text-gray-600 mb-4">{t('contact.emergency.subtitle')}</p>
            <a
              href="tel:+94112345678"
              className="inline-flex items-center bg-red-600 text-white px-4 py-2 md:px-6 md:py-3 rounded-lg font-medium hover:bg-red-700 transition-colors"
            >
              <Phone className="h-4 w-4 mr-2" />
              +94 11 234 5678
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
