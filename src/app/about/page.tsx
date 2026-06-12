"use client";

import { useRouter } from "next/navigation";

export default function AboutPage() {
  const router = useRouter();

  return (
    <main className="min-h-screen bg-[#030712] text-white">
      <section className="max-w-7xl mx-auto px-6 py-20">

        <button
          onClick={() => router.back()}
          className="mb-10 px-5 py-3 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition"
        >
          ← Back
        </button>

        {/* HERO */}
        <div className="text-center">
          <h1 className="text-6xl font-black">
            About QalaJob AI
          </h1>

          <p className="mt-6 text-xl text-white/60 max-w-3xl mx-auto">
            AI-платформа, которая соединяет студентов с
            стажировками, удалённой работой и начальными
            вакансиями по всему Казахстану.
          </p>
        </div>

        {/* MISSION */}
        <div className="mt-24 rounded-3xl bg-white/5 border border-white/10 p-10">
          <h2 className="text-3xl font-bold">
            🚀 Наша миссия
          </h2>

          <p className="mt-5 text-white/70 leading-8">
            Мы считаем, что каждый студент заслуживает доступ к реальным карьерным возможностям.
            QalaJob AI помогает находить стажировки, фриланс и первые рабочие места с помощью
            интеллектуального сопоставления вакансий и профилей.
          </p>
        </div>

        {/* WHY QALAJOB AI */}
        <div className="mt-12 rounded-3xl bg-white/5 border border-white/10 p-10">
          <h2 className="text-3xl font-bold">
            Почему QalaJob AI
          </h2>
          <p className="mt-4 text-white/70 leading-7 max-w-3xl">
            Мы объединяем знание локального рынка с автоматизированным подбором, чтобы студенты
            быстрее находили релевантные возможности и работодатели — подходящих кандидатов.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mt-6">
            <div className="rounded-2xl bg-white/5 border border-white/10 p-6">
              <h4 className="font-bold text-xl">Локальная экспертиза</h4>
              <p className="mt-2 text-white/60">Учитываем язык, учебную программу и особенности рынка Казахстана.</p>
            </div>

            <div className="rounded-2xl bg-white/5 border border-white/10 p-6">
              <h4 className="font-bold text-xl">AI-подбор</h4>
              <p className="mt-2 text-white/60">Рекомендации основаны на навыках, опыте и карьерных целях студента.</p>
            </div>

            <div className="rounded-2xl bg-white/5 border border-white/10 p-6">
              <h4 className="font-bold text-xl">Поддержка студентов</h4>
              <p className="mt-2 text-white/60">Руководства, помощь с резюме и отбор курируемых возможностей.</p>
            </div>
          </div>
        </div>

        {/* FEATURES */}
        <div className="grid md:grid-cols-3 gap-6 mt-16">
          <div className="rounded-3xl bg-white/5 border border-white/10 p-8">
            <h3 className="text-2xl font-bold">
              🤖 AI Matching
            </h3>

            <p className="mt-3 text-white/60">
              Интеллектуальные рекомендации вакансий по навыкам и профилю.
            </p>
          </div>

          <div className="rounded-3xl bg-white/5 border border-white/10 p-8">
            <h3 className="text-2xl font-bold">
              🎓 Студенты
            </h3>

            <p className="mt-3 text-white/60">
              Поиск стажировок, удалённых и начальных позиций.
            </p>
          </div>

          <div className="rounded-3xl bg-white/5 border border-white/10 p-8">
            <h3 className="text-2xl font-bold">
              🏢 Работодатели
            </h3>

            <p className="mt-3 text-white/60">
              Быстрый найм талантливых студентов с помощью AI.
            </p>
          </div>
        </div>

        {/* STATISTICS */}
        <div className="grid md:grid-cols-4 gap-6 mt-20">
          <div className="rounded-3xl bg-cyan-500/10 border border-cyan-500/20 p-8 text-center">
            <h3 className="text-4xl font-black text-cyan-400">
              100+
            </h3>
            <p className="mt-2 text-white/60">
              Студентов
            </p>
          </div>

          <div className="rounded-3xl bg-cyan-500/10 border border-cyan-500/20 p-8 text-center">
            <h3 className="text-4xl font-black text-cyan-400">
              50+
            </h3>
            <p className="mt-2 text-white/60">
              Вакансий
            </p>
          </div>

          <div className="rounded-3xl bg-cyan-500/10 border border-cyan-500/20 p-8 text-center">
            <h3 className="text-4xl font-black text-cyan-400">
              20+
            </h3>
            <p className="mt-2 text-white/60">
              Компаний
            </p>
          </div>

          <div className="rounded-3xl bg-cyan-500/10 border border-cyan-500/20 p-8 text-center">
            <h3 className="text-4xl font-black text-cyan-400">
              AI
            </h3>
            <p className="mt-2 text-white/60">
              Powered
            </p>
          </div>
        </div>

        {/* HOW IT WORKS */}
        <div className="mt-24">
          <h2 className="text-4xl font-bold text-center">
            Как это работает
          </h2>

          <div className="grid md:grid-cols-3 gap-6 mt-10">
            <div className="rounded-3xl bg-white/5 border border-white/10 p-8">
              <h3 className="font-bold text-xl">1. Создайте профиль</h3>
              <p className="mt-3 text-white/60">Зарегистрируйтесь и заполните профиль.</p>
            </div>

            <div className="rounded-3xl bg-white/5 border border-white/10 p-8">
              <h3 className="font-bold text-xl">2. AI анализ</h3>
              <p className="mt-3 text-white/60">Модель анализирует навыки и интересы.</p>
            </div>

            <div className="rounded-3xl bg-white/5 border border-white/10 p-8">
              <h3 className="font-bold text-xl">3. Получите оффер</h3>
              <p className="mt-3 text-white/60">Отправляйте заявки и связывайтесь с работодателями.</p>
            </div>
          </div>
        </div>

        {/* TEAM / FOUNDER */}
        <div className="mt-24 rounded-3xl bg-white/5 border border-white/10 p-10">
          <h2 className="text-3xl font-bold text-center">Команда и основатель</h2>

          <div className="mt-8 grid md:grid-cols-3 gap-6 items-center">
            <div className="md:col-span-1 text-center">
              <img src="/file.svg" alt="Founder" className="mx-auto w-28 h-28 rounded-full bg-white/5 p-3" />
              <h3 className="mt-4 font-bold">Rashitov Nurzhigit & Adil Madi</h3>
              <p className="text-white/60 mt-1">Founder & CEO</p>
            </div>

            <div className="md:col-span-2">
              <p className="text-white/70 leading-7">
                Rashitov Nurzhigit & Adil Madi основали QalaJob, чтобы сократить разрыв между обучением и реальной работой.
                Наша команда объединяет инженеров AI, карьерных наставников и партнёров-работодателей.
              </p>

              <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="rounded-2xl bg-white/5 border border-white/10 p-4 text-center">
                  <p className="font-bold">AI Engineer</p>
                  <p className="text-white/60 text-sm mt-1">Разрабатывает модели</p>
                </div>
                <div className="rounded-2xl bg-white/5 border border-white/10 p-4 text-center">
                  <p className="font-bold">Product</p>
                  <p className="text-white/60 text-sm mt-1">Формирует опыт</p>
                </div>
                <div className="rounded-2xl bg-white/5 border border-white/10 p-4 text-center">
                  <p className="font-bold">Partnerships</p>
                  <p className="text-white/60 text-sm mt-1">Работает с работодателями</p>
                </div>
                <div className="rounded-2xl bg-white/5 border border-white/10 p-4 text-center">
                  <p className="font-bold">Support</p>
                  <p className="text-white/60 text-sm mt-1">Успех студентов</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-24 text-center rounded-3xl bg-cyan-500/10 border border-cyan-500/20 p-14">
          <h2 className="text-4xl font-black">
            Начни карьеру сегодня
          </h2>

          <p className="mt-4 text-white/60">
            Присоединяйтесь к QalaJob AI и найдите подходящие возможности.
          </p>

          <div className="mt-8 flex justify-center gap-4">
            <button
              onClick={() => router.push("/register")}
              className="px-8 py-4 rounded-2xl bg-cyan-500 text-black font-bold hover:bg-cyan-400 transition"
            >
              Начать
            </button>

            <button
              onClick={() => router.push("/contact")}
              className="px-8 py-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition"
            >
              Связаться с нами
            </button>
          </div>
        </div>

      </section>
    </main>
  );
}