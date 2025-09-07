import React from 'react';
import { useTranslation } from 'react-i18next';
import {
  Clock,
  Users,
  Brain,
  Shield,
  Award,
  Target,
  Heart,
  Lightbulb,
  CheckCircle
} from 'lucide-react';

const AboutPage: React.FC = () => {
  const { t, i18n } = useTranslation();
  const locale = i18n.language || (typeof navigator !== 'undefined' ? navigator.language : 'en');

  const values = [
    { icon: Heart,  title: t('about.values.userCentric.title'),    desc: t('about.values.userCentric.desc') },
    { icon: Brain,  title: t('about.values.innovation.title'),     desc: t('about.values.innovation.desc') },
    { icon: Shield, title: t('about.values.trustSecurity.title'),  desc: t('about.values.trustSecurity.desc') },
    { icon: Target, title: t('about.values.efficiency.title'),     desc: t('about.values.efficiency.desc') }
  ];

  const team = [
    {
      name: 'Piratheepan',
      role: t('about.team.roles.cto'),
      bio: t('about.team.members.piratheepan.bio'),
      image: 'https://images.pexels.com/photos/3760263/pexels-photo-3760263.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop'
    },
    {
      name: 'Luxi',
      role: t('about.team.roles.headProduct'),
      bio: t('about.team.members.luxi.bio'),
      image: 'https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop'
    },
    {
      name: 'Ainkaran',
      role: t('about.team.roles.uxDirector'),
      bio: t('about.team.members.ainkaran.bio'),
      image: 'https://images.pexels.com/photos/3760067/pexels-photo-3760067.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop'
    }
  ];

  const achievements = [
    { number: '50,000+', label: t('about.impact.metrics.citizensServed') },
    { number: '95%',     label: t('about.impact.metrics.satisfactionRate') },
    { number: '30min',   label: t('about.impact.metrics.avgTimeSaved') },
    { number: '24/7',    label: t('about.impact.metrics.uptime') }
  ];

  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-600 via-primary-700 to-secondary-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">
            {t('about.hero.title')}
          </h1>
          <p className="text-xl lg:text-2xl text-primary-100 max-w-3xl mx-auto leading-relaxed">
            {t('about.hero.subtitle')}
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
              {t('about.mission.title')}
            </h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">{t('about.mission.p1')}</p>
            <p className="text-lg text-gray-600 leading-relaxed">{t('about.mission.p2')}</p>
          </div>

          <div className="relative">
            <div className="bg-gradient-to-br from-primary-100 to-secondary-100 rounded-2xl p-8">
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <Clock className="h-12 w-12 text-primary-600 mx-auto mb-4" aria-hidden="true" />
                  <h3 className="font-semibold text-gray-900">{t('about.mission.cards.time.title')}</h3>
                  <p className="text-sm text-gray-600 mt-2">{t('about.mission.cards.time.desc')}</p>
                </div>
                <div className="text-center">
                  <Users className="h-12 w-12 text-secondary-600 mx-auto mb-4" aria-hidden="true" />
                  <h3 className="font-semibold text-gray-900">{t('about.mission.cards.experience.title')}</h3>
                  <p className="text-sm text-gray-600 mt-2">{t('about.mission.cards.experience.desc')}</p>
                </div>
                <div className="text-center">
                  <Brain className="h-12 w-12 text-accent-600 mx-auto mb-4" aria-hidden="true" />
                  <h3 className="font-semibold text-gray-900">{t('about.mission.cards.ai.title')}</h3>
                  <p className="text-sm text-gray-600 mt-2">{t('about.mission.cards.ai.desc')}</p>
                </div>
                <div className="text-center">
                  <Shield className="h-12 w-12 text-success-600 mx-auto mb-4" aria-hidden="true" />
                  <h3 className="font-semibold text-gray-900">{t('about.mission.cards.security.title')}</h3>
                  <p className="text-sm text-gray-600 mt-2">{t('about.mission.cards.security.desc')}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">{t('about.values.title')}</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">{t('about.values.subtitle')}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <div key={i} className="text-center">
                  <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow border border-gray-100">
                    <div className="bg-primary-100 rounded-lg w-16 h-16 flex items-center justify-center mx-auto mb-6">
                      <Icon className="h-8 w-8 text-primary-600" aria-hidden="true" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">{v.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{v.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <img
              src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop"
              alt={t('about.story.imageAlt') || 'Queue in an office'}
              className="rounded-2xl shadow-lg"
              loading="lazy"
            />
          </div>
          <div className="order-1 lg:order-2">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">{t('about.story.title')}</h2>
            <div className="space-y-4 text-lg text-gray-600 leading-relaxed">
              <p>{t('about.story.p1')}</p>
              <p>{t('about.story.p2')}</p>
              <p>{t('about.story.p3')}</p>
            </div>
            <div className="mt-8 flex items-center">
              <Award className="h-6 w-6 text-primary-600 mr-3" aria-hidden="true" />
              <span className="text-gray-900 font-medium">
                {t('about.story.award')}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">{t('about.team.title')}</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">{t('about.team.subtitle')}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((m, i) => (
              <div key={i} className="bg-white rounded-xl p-8 shadow-sm border border-gray-100 text-center">
                <img
                  src={m.image}
                  alt={m.name}
                  className="w-24 h-24 rounded-full mx-auto mb-6 object-cover"
                  loading="lazy"
                />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{m.name}</h3>
                <p className="text-primary-600 font-medium mb-4">{m.role}</p>
                <p className="text-gray-600 leading-relaxed">{m.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact */}
      <section className="py-20 bg-primary-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">{t('about.impact.title')}</h2>
            <p className="text-xl text-primary-100 max-w-3xl mx-auto">{t('about.impact.subtitle')}</p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((a, i) => (
              <div key={i} className="text-center">
                <div className="text-4xl lg:text-5xl font-bold mb-2">{a.number}</div>
                <div className="text-primary-200">{a.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Future */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Lightbulb className="h-16 w-16 text-primary-600 mx-auto mb-6" aria-hidden="true" />
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">{t('about.future.title')}</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">{t('about.future.subtitle')}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              {['nationwide','advancedAI','mobileFirst'].map((k) => (
                <div key={k} className="flex items-start">
                  <CheckCircle className="h-6 w-6 text-success-600 mt-1 mr-4 flex-shrink-0" aria-hidden="true" />
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">{t(`about.future.items.${k}.title`)}</h3>
                    <p className="text-gray-600">{t(`about.future.items.${k}.desc`)}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-6">
              {['integrations','accessibility','international'].map((k) => (
                <div key={k} className="flex items-start">
                  <CheckCircle className="h-6 w-6 text-success-600 mt-1 mr-4 flex-shrink-0" aria-hidden="true" />
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">{t(`about.future.items.${k}.title`)}</h3>
                    <p className="text-gray-600">{t(`about.future.items.${k}.desc`)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
