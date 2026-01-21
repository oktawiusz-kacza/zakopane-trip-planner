import React from 'react';
import { PlanData } from './types';
import { MapPin, Clock } from 'lucide-react';

// Helper for external links
const Link = ({ href, children }: { href: string; children?: React.ReactNode }) => (
  <a 
    href={href} 
    target="_blank" 
    rel="noopener noreferrer" 
    className="text-blue-600 font-bold underline decoration-blue-300 hover:text-blue-800 transition-colors"
  >
    {children}
  </a>
);

// Helper for Timeline Item to fix layout issues
const TimelineItem = ({ time, title, children }: { time: string, title: React.ReactNode, children?: React.ReactNode }) => (
  <li className="flex gap-4 pb-8 last:pb-0 relative">
    {/* Time Column */}
    <div className="flex flex-col items-center shrink-0 w-14 pt-1">
      <span className="bg-amber-100 text-amber-800 font-bold text-xs px-2 py-1 rounded-md border border-amber-200 w-full text-center whitespace-nowrap">
        {time}
      </span>
      <div className="w-px h-full bg-blue-100 mt-2"></div>
    </div>
    
    {/* Content Column */}
    <div className="grow pb-2">
      <strong className="block text-slate-900 text-lg mb-2 font-bold leading-tight">{title}</strong>
      <div className="text-slate-600 leading-relaxed text-sm md:text-base">
        {children}
      </div>
    </div>
  </li>
);

const INTRO_CONTENT = (
  <div className="space-y-6">
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-blue-100 grid grid-cols-1 md:grid-cols-2 gap-6">
       <div>
          <span className="text-xs uppercase tracking-wider text-slate-400 font-semibold">Cel podróży</span>
          <p className="text-xl font-bold text-slate-900 flex items-center mt-1">
             <MapPin size={20} className="text-blue-500 mr-2" /> Zakopane
          </p>
       </div>
       <div>
          <span className="text-xs uppercase tracking-wider text-slate-400 font-semibold">Zakwaterowanie</span>
          <p className="text-xl font-bold text-slate-900 mt-1">
             <Link href="https://slowtatry.pl/">Slow Tatry Boutique Resort</Link>
          </p>
       </div>
       <div>
          <span className="text-xs uppercase tracking-wider text-slate-400 font-semibold">Data</span>
          <p className="text-lg font-medium text-slate-700 mt-1">
             7 – 9 marca (Piątek - Niedziela)
          </p>
       </div>
       <div>
          <span className="text-xs uppercase tracking-wider text-slate-400 font-semibold">Uczestniczki</span>
          <p className="text-lg font-medium text-slate-700 mt-1">
             Gawło, Bea, Agata
          </p>
       </div>
    </div>
    
    <p className="text-slate-600 leading-relaxed">
       Przygotowany plan na wyjątkowy, urodzinowy weekend. Skupiamy się na komforcie, pięknych widokach bez ekstremalnego wysiłku i celebracji w najlepszym stylu.
    </p>
  </div>
);

export const PLAN_1: PlanData = {
  id: 'plan1',
  name: 'Górski wypad z Gawło - wersja 1',
  shortName: 'Górski wypad z Gawło - wersja 1',
  welcome: {
    title: 'Górski wypad z Gawło - wersja 1',
    imageUrl: 'https://peakvisor.com/photo/HD/Tatra-National-Park-winter-dawn-mountains-beautiful-landscape-mountain-1256240272.jpg',
    description: INTRO_CONTENT,
    bullets: (
      <div className="mt-6 bg-blue-50 p-5 rounded-xl border border-blue-100">
        <h3 className="font-bold text-blue-900 mb-3 text-lg">✨ Wyróżniki tej wersji</h3>
        <ul className="space-y-3 text-slate-700 list-disc pl-5">
          <li><strong>Mniej jazdy, więcej bycia:</strong> Spacer na Rusinową Polanę to najlepszy stosunek wysiłku do widoków w Tatrach.</li>
          <li><strong>Kulinaria:</strong> Nacisk na nowoczesną kuchnię regionalną (7 Kotów, Drukarnia Smaku).</li>
        </ul>
      </div>
    )
  },
  days: [
    {
      date: 'Sobota, 7 marca',
      title: 'Szczyty i celebracja',
      locations: [
        { name: 'Slow Tatry Boutique Resort' },
        { name: 'Wierch Poroniec' },
        { name: 'Rusinowa Polana' },
        { name: 'Restauracja 7 Kotów' },
        { name: 'Drukarnia Smaku Cristina' }
      ],
      activities: (
        <ul className="mt-2">
          <TimelineItem time="08:30" title="Start z Krakowa">
            <p>Wyjazd o tej porze pozwoli Wam ominąć największy poranny szczyt. Trasa przez Myślenice i Chabówkę zajmie ok. 2h.</p>
          </TimelineItem>
          
          <TimelineItem time="10:30" title="Kawa powitalna na Cyrhli">
            <p>Przyjazd do <Link href="https://slowtatry.pl/">Slow Tatry Boutique Resort</Link>. To najwyżej położona dzielnica Zakopanego. Zanim wejdziecie do pokoi, wypijcie kawę na tarasie – widok na całą panoramę Tatr z tej perspektywy jest obłędny.</p>
          </TimelineItem>

          <TimelineItem time="11:30" title="Spacer na Rusinową Polanę (Złoty Standard)">
            <p>Przejazd 10 minut na <Link href="https://maps.app.goo.gl/v6Yk7mK6uS8V2R7r8">parking Wierch Poroniec</Link>. To idealna trasa dla przyjaciółek – szeroka, łagodna, a oferuje widoki godne wysokogórskich wypraw.</p>
            <p className="text-sm text-slate-500 mt-2 font-medium bg-slate-100 inline-block px-2 py-1 rounded">Czas: ok. 2,5h w obie strony.</p>
          </TimelineItem>

          <TimelineItem time="14:30" title="Późny lunch u podnóża gór">
            <p>Powrót na Cyrhlę do restauracji <Link href="http://7kotow.pl/">7 Kotów</Link>. To miejsce z tradycją w nowoczesnym wydaniu. Idealne na rozgrzewającą kwaśnicę.</p>
          </TimelineItem>

          <TimelineItem time="16:30" title="Relaks & SPA Session">
            <p>Powrót do hotelu. Czas na basen, saunę i wspólną strefę wellness.</p>
            <p className="text-sm text-slate-500 mt-1 italic">Rekomendacja: Masaż relaksacyjny dla jubilatki.</p>
          </TimelineItem>

          <TimelineItem time="20:00" title="Urodzinowa Gala Dinner">
             <p>Przejazd taksówką do centrum na wieczór dedykowany jubilatce w <Link href="https://drukarniasmaku.pl/">Drukarni Smaku</Link>.</p>
          </TimelineItem>
        </ul>
      )
    },
    {
      date: 'Niedziela, 8 marca',
      title: 'Dzień Kobiet w rytmie Slow',
      locations: [
        { name: 'Slow Tatry Boutique Resort' },
        { name: 'Kaplica na Jaszczurówce' },
        { name: 'Ścieżka pod Reglami' },
        { name: 'STRH Bistro Art' }
      ],
      activities: (
        <ul className="mt-2">
          <TimelineItem time="09:30" title="Leniwe Śniadanie">
            <p>Celebrujcie poranek. Slow Tatry słynie z lokalnych serów, konfitur i świetnej kawy.</p>
          </TimelineItem>

          <TimelineItem time="11:30" title="Kulturalny spacer przez Jaszczurówkę">
            <p>Zjazd w stronę centrum z przystankiem przy <Link href="https://maps.app.goo.gl/YyKq7Z6Yx8nL6K6Z8">Kaplicy na Jaszczurówce</Link>. Następnie krótki spacer ścieżką pod Reglami.</p>
          </TimelineItem>

          <TimelineItem time="13:30" title="Podwieczorek z widokiem i powolny lunch">
            <p>Wizyta w kawiarni <Link href="https://strh.pl/">STRH Bistro Art</Link> z panoramą na Giewont. Czas na prezenty i babskie pogaduchy przy deserze.</p>
          </TimelineItem>

          <TimelineItem time="16:00" title="Powrót do Krakowa">
            <p>Wyjazd przed wieczornym szczytem powrotów narciarzy (powrót ok. 18:30).</p>
          </TimelineItem>
        </ul>
      )
    }
  ],
  food: {
    title: 'Jedzenie i picie – rekomendacje "The Best Of"',
    content: (
      <div className="space-y-8">
        <div>
          <h3 className="text-xl font-bold text-blue-900 mb-3 border-b border-blue-100 pb-2">Miejsce na Urodzinową Kolację (Sobota wieczór)</h3>
          <ol className="space-y-4 list-decimal pl-5 marker:text-blue-500 marker:font-bold">
            <li className="pl-2">
              <strong className="text-slate-900 text-lg block"><Link href="https://drukarniasmakucristina.pl/">Drukarnia Smaku Modern Food</Link></strong>
              <p className="text-slate-600">Absolutny top. Kuchnia polska w wydaniu fine-dining, stylowe wnętrze, doskonała karta win.</p>
              <ul className="list-disc pl-5 mt-1 text-sm text-slate-500">
                <li><em>Co zjeść:</em> Stek z jelenia lub pierogi premium.</li>
              </ul>
            </li>
            <li className="pl-2">
              <strong className="text-slate-900 text-lg block"><Link href="https://goralskatradycja.pl/">Góralska Tradycja</Link></strong>
              <p className="text-slate-600">Elegancja w stylu zakopiańskim (rodzina Bachledów). Bardzo uroczysta atmosfera.</p>
            </li>
          </ol>
        </div>

        <div>
          <h3 className="text-xl font-bold text-blue-900 mb-3 border-b border-blue-100 pb-2">Miejsce na Lunch/Brunch (Niedziela)</h3>
          <ul className="space-y-4 list-disc pl-5 marker:text-blue-500">
            <li className="pl-2">
              <strong className="text-slate-900 text-lg block"><Link href="https://strh.pl/">STRH Bistro Art</Link></strong>
              <p className="text-slate-600">Poddasze przy Krupówkach. Artystyczne, nowoczesne miejsce z tarasem widokowym.</p>
            </li>
          </ul>
        </div>

        <div>
           <h3 className="text-xl font-bold text-blue-900 mb-3 border-b border-blue-100 pb-2">Lokalna autentyczność</h3>
           <ul className="space-y-4 list-disc pl-5 marker:text-blue-500">
             <li className="pl-2">
               <strong className="text-slate-900 text-lg block"><Link href="http://7kotow.pl/">Restauracja 7 Kotów</Link></strong>
               <p className="text-slate-600">Kuchnia domowa podana z klasą na Cyrhli.</p>
             </li>
           </ul>
        </div>
      </div>
    )
  },
  secrets: {
    title: 'Hidden gems i lokalne sekrety',
    content: (
      <ul className="space-y-4">
        <li className="bg-white p-5 rounded-2xl shadow-sm border border-blue-50 hover:border-blue-200 transition-colors">
          <strong className="text-lg text-blue-800 block mb-2"><Link href="https://maps.app.goo.gl/35FwR7L8M98m7Q97A">Antałówka</Link> o zachodzie słońca</strong>
          <p className="text-slate-600">Zamiast Gubałówki – tu lokalsi oglądają panoramę Tatr. Cicho, romantycznie i fotogenicznie.</p>
        </li>
        <li className="bg-white p-5 rounded-2xl shadow-sm border border-blue-50 hover:border-blue-200 transition-colors">
          <strong className="text-lg text-blue-800 block mb-2"><Link href="https://muzeumtatrzanskie.pl/filie/galeria-sztuki-xx-wieku-w-willi-oksza/">Willa Oksza (Galeria Sztuki)</Link></strong>
          <p className="text-slate-600">Jedno z najpiękniejszych wnętrz w stylu zakopiańskim. Idealne na 30-minutowy spacer w ciszy.</p>
        </li>
        <li className="bg-white p-5 rounded-2xl shadow-sm border border-blue-50 hover:border-blue-200 transition-colors">
          <strong className="text-lg text-blue-800 block mb-2">Oscypki od "Bacy" na Cyrhli</strong>
          <p className="text-slate-600">Nie kupujcie serów na Krupówkach. Zapytajcie w hotelu o najbliższą bacówkę na Cyrhli.</p>
        </li>
      </ul>
    )
  }
};

export const PLAN_2: PlanData = {
  id: 'plan2',
  name: 'Górski wypad z Gawło - wersja 2',
  shortName: 'Górski wypad z Gawło - wersja 2',
  welcome: {
    title: 'Górski wypad z Gawło - wersja 2',
    imageUrl: 'https://static.wixstatic.com/media/b9ecac_bbd2f27aeb2f4dd389b39f512c898a6e~mv2.jpg/v1/fill/w_1480,h_986,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/b9ecac_bbd2f27aeb2f4dd389b39f512c898a6e~mv2.jpg',
    description: INTRO_CONTENT,
    bullets: (
      <div className="mt-6 bg-blue-50 p-5 rounded-xl border border-blue-100">
        <h3 className="font-bold text-blue-900 mb-3 text-lg">✨ Wyróżniki tej wersji</h3>
        <ul className="space-y-3 text-slate-700 list-disc pl-5">
          <li><strong>Maksymalny relaks:</strong> Dłuższe bloki w SPA, mniej przemieszczania się samochodem.</li>
          <li><strong>Blisko natury:</strong> Spacer Doliną Olczyską to zanurzenie w lesie tuż obok hotelu.</li>
        </ul>
      </div>
    )
  },
  days: [
    {
      date: 'Sobota, 7 marca',
      title: 'Dzień 1: Reset',
      locations: [
        { name: 'STRH Bistro Art Cafe' },
        { name: 'Cukiernia Samanta' },
        { name: 'Kaplica w Jaszczurówce' },
        { name: 'SLOW TATRY Boutique Resort & SPA' },
        { name: 'Drukarnia Smaku Cristina' }
      ],
      activities: (
        <ul className="mt-2">
          <TimelineItem time="09:00" title="Przejazd Kraków → Zakopane">
            <p>Wyjazd o 9:00 działa jak “miękkie wejście” w weekend. Bez postojów, prosto do celu.</p>
          </TimelineItem>

          <TimelineItem time="12:00" title="Lunch na start">
             <p className="mb-2">Po dojeździe zjedzcie od razu, by ustawić humor na resztę dnia.</p>
             <ul className="list-disc pl-4 text-sm text-slate-500 space-y-1">
                <li><Link href="https://strh.pl/">STRH Bistro Art Cafe</Link> — świetne na “pierwszy posiłek”.</li>
                <li><Link href="https://www.cukierniasamanta.pl/sklep/">Cukiernia Samanta</Link> — jeśli wolicie słodki start.</li>
             </ul>
          </TimelineItem>

          <TimelineItem time="13:45" title="Mini-“wow”: Jaszczurówka">
             <p>Wizyta w <Link href="https://www.jaszczurowka.org/">Kaplicy w Jaszczurówce</Link>. Krótko, pięknie i bardzo “tu i teraz”. Blisko Waszej bazy.</p>
          </TimelineItem>

          <TimelineItem time="15:15" title="Check-in w bazie">
             <p>Przyjazd do <Link href="https://www.slowtatry.pl/en">SLOW TATRY Boutique Resort</Link>. Cisza, las i butikowy klimat.</p>
          </TimelineItem>

          <TimelineItem time="15:45" title="Urodzinowy “moment w pokoju”">
             <p>Czas na szybką niespodziankę w pokoju: prezenty, toast i playlista na wejście.</p>
          </TimelineItem>

          <TimelineItem time="16:15" title="Leśne SPA">
             <p>Długi blok relaksu: jacuzzi zewnętrzne, sauna z widokiem na las. Totalny reset.</p>
          </TimelineItem>

          <TimelineItem time="19:15" title="Elegancka kolacja urodzinowa">
             <p>Wieczór w <Link href="https://www.drukarniasmakucristina.pl/">Drukarni Smaku Cristina</Link>. Rezerwacja obowiązkowa.</p>
          </TimelineItem>

          <TimelineItem time="22:00" title="Słodka kropka nad i">
             <p>Powrót do hotelu, ewentualnie deser w <Link href="https://kawiarniakmicic.pl/">Kawiarni Kmicic</Link> po drodze.</p>
          </TimelineItem>
        </ul>
      )
    },
    {
        date: 'Niedziela, 8 marca',
        title: 'Dzień 2: Góry',
        locations: [
          { name: 'Dolina Olczyska' },
          { name: 'Polana Kopieniec' },
          { name: 'Wielki Kopieniec' },
          { name: 'Restauracja HALKA' }
        ],
        activities: (
          <ul className="mt-2">
            <TimelineItem time="08:00" title="Śniadanie i spokojny start">
               <p>Dzień “na czysto”. Termos herbaty do plecaka i ruszacie na szlak prosto z okolicy hotelu.</p>
            </TimelineItem>

            <TimelineItem time="09:30" title="Spacer: Dolina Olczyska + Kopieniec">
               <p>Pętla idealna: las, polana, widok z Wielkiego Kopieńca. Blisko, pięknie, bez tłumów.</p>
               <div className="bg-amber-50 p-3 rounded mt-2 text-sm text-amber-900 border border-amber-100">
                  Wskazówka: Weźcie raczki, w lesie może być ślisko!
               </div>
            </TimelineItem>

            <TimelineItem time="13:15" title="Lunch po spacerze">
               <p>Nagroda za aktywność w <Link href="https://www.halkazakopane.com/">Restauracji HALKA</Link> lub ponownie w STRH na kawie.</p>
            </TimelineItem>

            <TimelineItem time="15:15" title="Ostatni blok SPA">
               <p>Domknięcie weekendu w saunie i jacuzzi przed powrotem.</p>
            </TimelineItem>

            <TimelineItem time="16:30" title="Powrót do Krakowa">
               <p>Powrót do domu z naładowanymi bateriami.</p>
            </TimelineItem>
          </ul>
        )
      }
  ],
  food: {
    title: 'Jedzenie i picie – najlepsze miejsca',
    content: (
        <div className="space-y-8">
            <div>
                <h3 className="text-xl font-bold text-blue-900 mb-3 border-b border-blue-100 pb-2">Elegancka kolacja urodzinowa (TOP)</h3>
                <ol className="space-y-4 list-decimal pl-5 marker:text-blue-500">
                    <li className="pl-2">
                        <strong className="text-slate-900 text-lg block"><Link href="https://www.drukarniasmakucristina.pl/">Drukarnia Smaku Cristina</Link></strong>
                        <p className="text-slate-600">Celebracja z klasą. Konieczna rezerwacja.</p>
                    </li>
                    <li className="pl-2">
                        <strong className="text-slate-900 text-lg block"><Link href="https://www.halkazakopane.com/">Restauracja HALKA</Link></strong>
                        <p className="text-slate-600">Alternatywa: elegancko, jakościowo, “wieczór w dobrym stylu”.</p>
                    </li>
                </ol>
            </div>
            <div>
                <h3 className="text-xl font-bold text-blue-900 mb-3 border-b border-blue-100 pb-2">Najlepsze na lunch / brunch</h3>
                <ul className="space-y-4 list-disc pl-5 marker:text-blue-500">
                    <li className="pl-2">
                        <strong className="text-slate-900 text-lg block"><Link href="https://strh.pl/">STRH Bistro Art Cafe</Link></strong>
                        <p className="text-slate-600">Bardzo dobry wybór na lunch: dobra kawa, fajne wnętrze.</p>
                    </li>
                </ul>
            </div>
        </div>
    )
  },
  secrets: {
    title: 'Hidden gems',
    content: (
        <ol className="space-y-4 list-decimal pl-5 marker:text-blue-500 marker:font-bold">
            <li className="bg-white p-5 rounded-2xl shadow-sm border border-blue-50">
                <strong className="text-lg text-blue-800 block mb-2">Jaszczurówka</strong>
                <p className="text-slate-600">20 minut w drewnie i ciszy. <Link href="https://www.jaszczurowka.org/">Kaplica Jaszczurówka</Link></p>
            </li>
            <li className="bg-white p-5 rounded-2xl shadow-sm border border-blue-50">
                <strong className="text-lg text-blue-800 block mb-2">Kopieniec</strong>
                <p className="text-slate-600">Idealna panorama bez wspinaczki życia. <Link href="https://www.zakopane.pl/strefa-turystyczna/turystyka/wycieczki-gorskie-latem/szlaki-lato/dolina-olczyska-kopieniec">Opis trasy</Link></p>
            </li>
             <li className="bg-white p-5 rounded-2xl shadow-sm border border-blue-50">
                <strong className="text-lg text-blue-800 block mb-2">Wieczór “pod gwiazdami”</strong>
                <p className="text-slate-600">Nocne SPA w <Link href="https://www.slowtatry.pl/en/lesne-spa/o-lesnym-spa">Slow Tatry</Link>.</p>
            </li>
        </ol>
    )
  }
}