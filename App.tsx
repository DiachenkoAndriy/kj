import React, { useState, useRef } from 'react';
import { MapPin, Download, ScrollText, PenTool, Brain, History, BookOpenText, Sparkles } from 'lucide-react';
import Notebook from './components/Notebook';
import Quiz from './components/Quiz';
import FactsSection from './components/FactsSection';
import HistoryChapter from './components/HistoryChapter';
import Timeline from './components/Timeline';
import Glossary from './components/Glossary';
import { 
  HERO_IMAGE, 
  NOTEBOOK_THESES_1, 
  NOTEBOOK_THESES_2, 
  QUIZ_QUESTIONS, 
  ACTIVITIES, 
  TIMELINE_EVENTS,
  GLOSSARY_TERMS,
  TEXT_ORIGINS,
  TEXT_NEGOTIATIONS,
  TEXT_1919_EVENT,
  TEXT_INTERWAR,
  TEXT_CHAIN_1990,
  TEXT_MODERN_WAR,
  IMG_ZUNR_DOC,
  IMG_FASTIV,
  IMG_ACT_1919,
  IMG_KHUST,
  IMG_CHAIN_1990,
  IMG_MODERN_ART
} from './constants';
import { Section } from './types';

function App() {
  const [activeSection, setActiveSection] = useState<Section>(Section.INTRO);
  
  // Refs for scrolling
  const timelineRef = useRef<HTMLDivElement>(null);
  const historyRef = useRef<HTMLDivElement>(null);
  const factsRef = useRef<HTMLDivElement>(null);
  const glossaryRef = useRef<HTMLDivElement>(null);
  const activitiesRef = useRef<HTMLDivElement>(null);
  const quizRef = useRef<HTMLDivElement>(null);

  const scrollToSection = (section: Section, ref: React.RefObject<HTMLDivElement>) => {
    setActiveSection(section);
    ref.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleDownload = () => {
    const content = `
    День Соборності України: Конспект Матеріалів

    === БЛОК 1: ІСТОРИЧНІ ПЕРЕДУМОВИ ===
    ${NOTEBOOK_THESES_1.map((t, i) => `${i+1}. ${t}`).join('\n')}

    === БЛОК 2: СУЧАСНЕ ЗНАЧЕННЯ ===
    ${NOTEBOOK_THESES_2.map((t, i) => `${i+1}. ${t}`).join('\n')}
    
    === ХРОНОЛОГІЯ ===
    ${TIMELINE_EVENTS.map(e => `${e.year}: ${e.title}`).join('\n')}

    === СЛОВНИК ===
    ${GLOSSARY_TERMS.map(g => `${g.term} - ${g.definition}`).join('\n')}

    Створено на платформі "Соборність".
    `;
    
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sobornist_konspekt.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen font-sans bg-ukraine-paper selection:bg-ukraine-yellow selection:text-ukraine-dark">
      
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-ukraine-dark text-white shadow-lg backdrop-blur-md bg-opacity-95 border-b border-ukraine-gold/30">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            <div className="text-xl font-serif font-bold text-ukraine-yellow flex items-center gap-2">
              <div className="bg-ukraine-blue p-1.5 rounded-lg">
                <MapPin className="text-white w-5 h-5" />
              </div>
              <span className="hidden sm:inline">День Соборності</span>
            </div>
            
            <div className="hidden lg:flex space-x-8 text-sm font-medium tracking-wide">
              <button onClick={() => scrollToSection(Section.HISTORY, historyRef)} className="hover:text-ukraine-yellow transition-colors flex items-center gap-1"><ScrollText size={16}/> Історія</button>
              <button onClick={() => scrollToSection(Section.TIMELINE, timelineRef)} className="hover:text-ukraine-yellow transition-colors flex items-center gap-1"><History size={16}/> Хронологія</button>
              <button onClick={() => scrollToSection(Section.FACTS, factsRef)} className="hover:text-ukraine-yellow transition-colors flex items-center gap-1"><Sparkles size={16}/> Факти</button>
              <button onClick={() => scrollToSection(Section.GLOSSARY, glossaryRef)} className="hover:text-ukraine-yellow transition-colors flex items-center gap-1"><BookOpenText size={16}/> Словник</button>
              <button onClick={() => scrollToSection(Section.ACTIVITIES, activitiesRef)} className="hover:text-ukraine-yellow transition-colors flex items-center gap-1"><PenTool size={16}/> Матеріали</button>
              <button onClick={() => scrollToSection(Section.QUIZ, quizRef)} className="hover:text-ukraine-yellow transition-colors flex items-center gap-1"><Brain size={16}/> Тест</button>
            </div>

            <button 
              onClick={handleDownload}
              className="flex items-center gap-2 bg-gradient-to-r from-ukraine-blue to-blue-600 text-white px-5 py-2 rounded-full text-sm hover:shadow-lg transition-all transform hover:-translate-y-0.5 font-bold"
            >
              <Download size={16} />
              <span className="hidden sm:inline">Зберегти</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Header */}
      <header className="relative h-[80vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={HERO_IMAGE} 
            alt="День Соборності" 
            className="w-full h-full object-cover filter brightness-[0.4] grayscale-[30%]"
          />
        </div>
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto animate-fade-in-up">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 text-white px-6 py-2 rounded-full text-sm font-bold mb-8 tracking-widest uppercase">
            <span className="w-2 h-2 rounded-full bg-ukraine-yellow animate-pulse"></span>
            22 Січня
          </div>
          <h1 className="text-6xl md:text-8xl font-serif font-black text-white mb-6 leading-tight drop-shadow-2xl">
            В Єдності — <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-ukraine-yellow to-amber-300">Сила Нації</span>
          </h1>
          <p className="text-xl md:text-3xl text-gray-200 font-serif max-w-3xl mx-auto drop-shadow-lg leading-relaxed">
            Інтерактивний посібник до Дня Соборності України: від мрії 1919 року до реалій сучасності.
          </p>
          
          <div className="mt-12 flex flex-col sm:flex-row justify-center gap-4">
             <button onClick={() => scrollToSection(Section.HISTORY, historyRef)} className="bg-ukraine-yellow text-ukraine-dark px-8 py-4 rounded-lg font-bold hover:bg-yellow-400 transition-colors shadow-lg">
               Розпочати навчання
             </button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-16 space-y-32">
        
        {/* Deep History Narrative Section */}
        <section ref={historyRef} className="scroll-mt-24 max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-ukraine-dark mb-6">
              Велика Історія Єднання
            </h2>
            <div className="w-32 h-1.5 bg-ukraine-gold mx-auto rounded-full"></div>
            <p className="mt-6 text-xl text-gray-600 font-serif">«Здійснились віковічні мрії, якими жили і за які умирали кращі сини України»</p>
          </div>

          <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-gray-100">
            <HistoryChapter 
              title="Частина I. Зародження Ідеї" 
              paragraphs={TEXT_ORIGINS}
              image={IMG_ZUNR_DOC}
              imagePosition="right"
              didYouKnow="Концепцію «Самостійна Україна — від Карпат аж по Кавказ» вперше сформулювали молоді політики Юліан Бачинський та Микола Міхновський на зламі XIX-XX століть."
            />
            
            <HistoryChapter 
              title="Частина II. Шлях до Фастова" 
              paragraphs={TEXT_NEGOTIATIONS}
              image={IMG_FASTIV}
              imagePosition="left"
              didYouKnow="Угода у Фастові була підписана у звичайному вагон-ресторані, що стало символом польових умов, в яких народжувалася українська дипломатія."
            />

            <Notebook title="Для запису: Витоки та Перемовини" theses={NOTEBOOK_THESES_1} />

            <HistoryChapter 
              title="Частина III. Великий День 1919" 
              paragraphs={TEXT_1919_EVENT}
              image={IMG_ACT_1919}
              imagePosition="right"
              didYouKnow="На Софійській площі була зведена тріумфальна арка, прикрашена гербами земель, що об'єднувалися. Цей день став вихідним в УНР."
            />

            <HistoryChapter 
              title="Частина IV. Вогонь у Попелі (1939)" 
              paragraphs={TEXT_INTERWAR}
              image={IMG_KHUST}
              imagePosition="left"
              didYouKnow="У 1939 році Карпатська Україна мала всі атрибути державності: гімн, прапор і навіть маленьку армію «Карпатська Січ», яка боролася проти окупантів."
            />

            <HistoryChapter 
              title="Частина V. Живий Ланцюг (1990)" 
              paragraphs={TEXT_CHAIN_1990}
              image={IMG_CHAIN_1990}
              imagePosition="right"
              didYouKnow="Довжина Живого ланцюга 1990 року перевищувала 770 км. Він увійшов у історію як одна з найбільших мирних акцій світу."
            />

             <HistoryChapter 
              title="Частина VI. Сучасність і Війна" 
              paragraphs={TEXT_MODERN_WAR}
              image={IMG_MODERN_ART}
              imagePosition="left"
              didYouKnow="Захисники Донецького аеропорту, відомі як «Кіборги», стали сучасним символом незламності духу, подібним до героїв Крут."
            />

            <Notebook title="Для запису: Сучасний контекст" theses={NOTEBOOK_THESES_2} />
          </div>
        </section>

        {/* Timeline Section */}
        <section ref={timelineRef} className="scroll-mt-24 bg-slate-50 py-16 -mx-4 px-4">
          <div className="max-w-4xl mx-auto">
             <Timeline events={TIMELINE_EVENTS} />
          </div>
        </section>

        {/* Glossary Section */}
        <section ref={glossaryRef} className="scroll-mt-24 max-w-5xl mx-auto">
          <Glossary terms={GLOSSARY_TERMS} />
        </section>

        {/* Facts Section */}
        <section ref={factsRef} className="scroll-mt-24">
          <div className="container mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-serif font-bold text-ukraine-dark mb-4">
                Цікаві Факти
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto text-lg">
                Деталі, які часто залишаються поза сторінками шкільних підручників.
              </p>
            </div>
            <FactsSection />
          </div>
        </section>

        {/* Educational Activities */}
        <section ref={activitiesRef} className="scroll-mt-24 max-w-6xl mx-auto">
          <div className="text-center mb-16">
             <h2 className="text-4xl font-serif font-bold text-ukraine-dark mb-4 flex items-center justify-center gap-3">
               <PenTool className="text-ukraine-gold w-10 h-10" />
               Методична Скарбничка
             </h2>
             <p className="text-gray-600 text-lg">Готові сценарії для проведення уроків та виховних годин.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {ACTIVITIES.map((activity) => (
              <div key={activity.id} className="bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col h-full border-b-8 border-ukraine-blue transform hover:-translate-y-2 transition-transform duration-300">
                <div className="bg-gradient-to-br from-blue-50 to-white p-8 flex-grow">
                  <div className="flex justify-between items-start mb-6">
                    <div className="bg-ukraine-blue w-14 h-14 rounded-2xl flex items-center justify-center text-white font-bold text-2xl shadow-lg rotate-3">
                      {activity.id}
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold font-serif mb-4 text-ukraine-dark">{activity.title}</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">{activity.description}</p>
                </div>
                <div className="p-8 bg-white border-t border-gray-100">
                  <h4 className="text-sm font-bold uppercase text-ukraine-gold tracking-widest mb-4">Етапи проведення:</h4>
                  <ul className="space-y-3">
                    {activity.steps?.map((step, idx) => (
                      <li key={idx} className="text-gray-700 flex items-start gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-ukraine-blue mt-2 flex-shrink-0"></div>
                        <span className="text-sm font-medium">{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Quiz Section */}
        <section ref={quizRef} className="scroll-mt-24 pb-24">
          <div className="max-w-4xl mx-auto">
             <div className="text-center mb-12">
               <div className="inline-block p-4 rounded-full bg-ukraine-yellow/20 mb-6">
                 <Brain className="text-ukraine-dark w-12 h-12" />
               </div>
               <h2 className="text-4xl font-serif font-bold text-ukraine-dark mb-4">Перевірка Знань</h2>
               <p className="text-gray-600 text-lg">Складіть тест, щоб закріпити вивчений матеріал та отримати сертифікат знавця історії.</p>
             </div>
             
             <Quiz questions={QUIZ_QUESTIONS} />
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="bg-ukraine-dark text-gray-400 py-16 border-t border-gray-800">
        <div className="container mx-auto px-4 text-center">
          <div className="flex justify-center items-center gap-3 mb-8">
             <div className="bg-ukraine-yellow p-2 rounded">
                <MapPin className="text-ukraine-dark w-6 h-6" />
             </div>
             <span className="text-2xl font-serif text-white font-bold">Україна Соборна</span>
          </div>
          <p className="max-w-2xl mx-auto mb-10 text-lg leading-relaxed text-gray-300">
            «Соборна українська є держава — одна на вік, від Сяну по Кавказ!»
          </p>
          <div className="w-24 h-1 bg-ukraine-blue mx-auto mb-10 rounded-full opacity-50"></div>
          <div className="text-sm text-gray-500 font-medium">
            <p className="mb-2">Матеріали адаптовано з відкритих джерел, рекомендацій УІНП та історичних архівів.</p>
            <p>© {new Date().getFullYear()} Освітній проєкт до Дня Соборності.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;