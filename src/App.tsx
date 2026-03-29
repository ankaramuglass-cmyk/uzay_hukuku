import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { 
  Shield, 
  Satellite, 
  Cpu, 
  Scale, 
  Zap, 
  Globe, 
  Trash2, 
  TrendingUp, 
  Radar, 
  AlertTriangle, 
  Lock, 
  Network,
  Rocket,
  ChevronDown
} from "lucide-react";

const SectionTitle = ({ children, subtitle }: { children: React.ReactNode; subtitle?: string }) => (
  <div className="mb-12 text-center">
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-4xl md:text-5xl font-display font-bold tracking-tight mb-4 neon-text"
    >
      {children}
    </motion.h2>
    {subtitle && (
      <motion.p 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="text-gray-400 max-w-2xl mx-auto"
      >
        {subtitle}
      </motion.p>
    )}
  </div>
);

const Card = ({ title, description, icon: Icon, delay = 0 }: { title: string; description: string; icon: any; delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay, duration: 0.5 }}
    whileHover={{ scale: 1.02, translateY: -5 }}
    className="glass p-8 rounded-2xl relative overflow-hidden group"
  >
    <div className="absolute top-0 left-0 w-1 h-full bg-neon-cyan opacity-0 group-hover:opacity-100 transition-opacity" />
    <div className="mb-6 p-3 bg-neon-cyan/10 rounded-xl w-fit">
      <Icon className="w-8 h-8 text-neon-cyan" />
    </div>
    <h3 className="text-xl font-bold mb-3 font-display">{title}</h3>
    <p className="text-gray-400 leading-relaxed">{description}</p>
  </motion.div>
);

export default function App() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  return (
    <div ref={containerRef} className="relative min-h-screen overflow-x-hidden">
      {/* Animated Background */}
      <motion.div 
        style={{ y: backgroundY }}
        className="fixed inset-0 z-[-1] opacity-40 pointer-events-none"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--color-neon-blue)_0%,_transparent_70%)] opacity-20" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-cyan/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-blue/10 rounded-full blur-[120px] animate-pulse delay-1000" />
      </motion.div>

      {/* Hero Section */}
      <header className="relative h-screen flex flex-col items-center justify-center px-6 text-center overflow-hidden">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="absolute inset-0 z-0"
        >
          <img 
            src="https://picsum.photos/seed/space-defense/1920/1080?blur=2" 
            alt="Space Background" 
            className="w-full h-full object-cover opacity-20"
            referrerPolicy="no-referrer"
          />
        </motion.div>

        <div className="relative z-10 max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block px-4 py-1 rounded-full border border-neon-cyan/30 bg-neon-cyan/5 text-neon-cyan text-sm font-mono mb-6"
          >
            STRATEJİK VİZYON 2026
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-5xl md:text-8xl font-display font-bold tracking-tighter mb-8 bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-500"
          >
            UZAYDA MİLLİ <br />
            <span className="text-neon-cyan neon-text">HAKLARIMIZ</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto mb-12 leading-relaxed"
          >
            Uzay artık sadece bilim insanlarının hayal dünyası değil; askeri, ekonomik ve stratejik rekabetin en sıcak sahnesi. Milli egemenliğimizi yıldızlara taşımak için bütüncül bir yol haritası.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <button className="px-8 py-4 bg-neon-cyan text-space-black font-bold rounded-full hover:bg-white transition-colors neon-glow">
              Raporu İncele
            </button>
            <button className="px-8 py-4 glass text-white font-bold rounded-full hover:bg-white/10 transition-colors">
              Teknik Detaylar
            </button>
          </motion.div>
        </div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-neon-cyan/50"
        >
          <ChevronDown className="w-8 h-8" />
        </motion.div>
      </header>

      {/* Section 2: Sorunun Kökleri */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <SectionTitle subtitle="Neden endişelenmeliyiz? Mevcut sistemin yetersizlikleri ve yükselen tehditler.">
          Sorunun Kökleri
        </SectionTitle>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card 
            icon={Scale}
            title="Hukuki Boşluklar"
            description="Uzaydaki mülkiyet ve kaynak kullanımında belirsizlik hâkim. Kuralları ihlal edenleri cezalandıracak bağlayıcı mekanizmalar yetersiz."
            delay={0.1}
          />
          <Card 
            icon={AlertTriangle}
            title="Güvenlik Tehditleri"
            description="Anti-uydu silah testleri, siber saldırılar ve zincirleme enkaz riski (Kessler Sendromu) gerçek birer tehdit haline geldi."
            delay={0.2}
          />
          <Card 
            icon={TrendingUp}
            title="Stratejik Dengesizlik"
            description="Gelişmiş ülkeler uzayda tekelleşme eğilimindeyken, gelişmekte olan ülkelerin erişimi giderek kısıtlanıyor."
            delay={0.3}
          />
        </div>
      </section>

      {/* Section 3: Çözüm Yolları */}
      <section className="py-24 px-6 bg-white/5">
        <div className="max-w-7xl mx-auto">
          <SectionTitle subtitle="Tek bir sihirli değnek yok; ancak katmanlı bir savunma sistemi işe yarar.">
            Çok Katmanlı Yaklaşım
          </SectionTitle>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card icon={Lock} title="Hukuki Reformlar" description="BM çatısı altında 'Bağlayıcı Uzay Güvenlik Sözleşmesi' acilen oluşturulmalı." />
            <Card icon={Satellite} title="Milli Altyapı" description="Kendi uydu takımyıldızımızı ve yedek sistemlerimizi kurmalıyız." />
            <Card icon={Cpu} title="AI Destekli İzleme" description="SSA sistemlerini yapay zeka ile güçlendirerek tehdit analizini otomatize etmeliyiz." />
            <Card icon={Shield} title="Caydırıcılık" description="Manevra kabiliyeti yüksek uydular ve elektronik koruma sistemleri geliştirmeliyiz." />
            <Card icon={Network} title="Diplomasi" description="Ortak veri paylaşım platformları ve kriz anları için 'hotline' hatları kurulmalı." />
            <Card icon={Rocket} title="Yerli Teknoloji" description="Fırlatma sistemlerinden uydu üretimine kadar her adımda milli teknoloji." />
            <Card icon={Trash2} title="Uzay Çöpleri" description="Aktif enkaz temizleme teknolojileri ve uluslararası temizlik fonu." />
            <Card icon={Globe} title="Ekonomik Strateji" description="Uzay ekonomisine yatırım yaparak milli veri egemenliğini sağlamak." />
          </div>
        </div>
      </section>

      {/* Section 4: Teknik Vizyon (EUGS) */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="glass rounded-3xl p-8 md:p-16 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/2 h-full opacity-20 pointer-events-none">
            <Radar className="w-full h-full text-neon-cyan animate-pulse" />
          </div>
          
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-display font-bold mb-6 neon-text">
                Entegre Uzay Güvenlik Sistemi (EUGS)
              </h2>
              <p className="text-gray-400 mb-8 leading-relaxed">
                Bu sistemin kalbi; gözlem uyduları, yer radarları, veri merkezleri ve yapay zeka analiz modüllerinden oluşur. Veriyi toplar, gerçek zamanlı analiz eder ve riskleri sınıflandırır.
              </p>
              
              <ul className="space-y-4">
                {[
                  "Gözlem Uyduları & Sensör Ağı",
                  "Yüksek Hassasiyetli Yer Radarları",
                  "Büyük Veri İşleme Merkezleri",
                  "AI Destekli Otomatik Müdahale"
                ].map((item, i) => (
                  <motion.li 
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-3 text-neon-cyan"
                  >
                    <Zap className="w-5 h-5" />
                    <span className="text-white font-medium">{item}</span>
                  </motion.li>
                ))}
              </ul>
            </div>

            <div className="relative aspect-square flex items-center justify-center">
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 border-2 border-dashed border-neon-cyan/20 rounded-full"
              />
              <motion.div 
                animate={{ rotate: -360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                className="absolute inset-12 border border-neon-blue/20 rounded-full"
              />
              <div className="w-32 h-32 bg-neon-cyan/20 rounded-full flex items-center justify-center neon-glow">
                <Globe className="w-16 h-16 text-neon-cyan" />
              </div>
              
              {/* Floating "Satellites" */}
              {[0, 90, 180, 270].map((angle, i) => (
                <motion.div
                  key={i}
                  animate={{ 
                    rotate: [angle, angle + 360],
                  }}
                  transition={{ duration: 15 + i * 2, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 flex items-center justify-center pointer-events-none"
                >
                  <div className="w-full h-full relative">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 glass rounded-lg flex items-center justify-center">
                      <Satellite className="w-4 h-4 text-neon-cyan" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Sonuç */}
      <section className="py-24 px-6 text-center max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="p-12 rounded-3xl bg-gradient-to-b from-neon-blue/20 to-transparent border border-neon-blue/30"
        >
          <h2 className="text-4xl font-display font-bold mb-6">Sonuçta Ne Kazanacağız?</h2>
          <p className="text-xl text-gray-300 mb-8 leading-relaxed">
            Uzayda milli egemenliğimiz pekişir, kritik altyapılarımız korunur, uluslararası rekabette avantaj elde eder ve teknolojik bağımsızlığımıza kavuşuruz.
          </p>
          <div className="h-px w-24 bg-neon-cyan mx-auto mb-8" />
          <p className="text-gray-400 italic">
            "Uzay, geleceğin jeopolitik savaş alanı olacak. Milli haklarımızı teknoloji, strateji ve diplomasi ile koruyacağız."
          </p>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/10 text-center text-gray-500 font-mono text-sm">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-neon-cyan rounded flex items-center justify-center">
              <Rocket className="w-5 h-5 text-space-black" />
            </div>
            <span className="text-white font-bold tracking-widest">UZAY SAVUNMA VİZYONU</span>
          </div>
          <p>© 2026 Milli Uzay Stratejisi. Tüm Hakları Saklıdır.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-neon-cyan transition-colors">HUKUK</a>
            <a href="#" className="hover:text-neon-cyan transition-colors">TEKNOLOJİ</a>
            <a href="#" className="hover:text-neon-cyan transition-colors">STRATEJİ</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
