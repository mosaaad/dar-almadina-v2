import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Building, MapPin, Key, TrendingUp, Phone, Mail, Instagram, Twitter, Linkedin, ChevronLeft } from "lucide-react";

// Animation Variants
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden font-sans">
      <Navbar />
      <HeroSection />
      <PhilosophySection />
      <FeaturedProperties />
      <ServicesSection />
      <StatsSection />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
    </div>
  );
}

function Navbar() {
  return (
    <motion.nav 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border/50"
    >
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        <div className="text-2xl font-bold tracking-tight text-primary flex items-center gap-2">
          <Building className="h-6 w-6 text-secondary" />
          دار المدينة
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          <a href="#properties" className="hover:text-secondary transition-colors duration-300">العقارات</a>
          <a href="#philosophy" className="hover:text-secondary transition-colors duration-300">فلسفتنا</a>
          <a href="#services" className="hover:text-secondary transition-colors duration-300">الخدمات</a>
          <Button variant="default" className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-none px-6">
            اتصل بنا
          </Button>
        </div>
      </div>
    </motion.nav>
  );
}

function HeroSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <section ref={ref} className="relative h-screen flex items-center justify-center overflow-hidden">
      <motion.div style={{ y, opacity }} className="absolute inset-0 z-0">
        <img src="/hero-skyline.png" alt="City Skyline" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/20" />
      </motion.div>

      <div className="container relative z-10 mx-auto px-6 text-center mt-20">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="max-w-4xl mx-auto"
        >
          <motion.span variants={fadeInUp} className="inline-block mb-4 text-secondary font-medium tracking-widest uppercase text-sm">
            التميز في كل تفصيل
          </motion.span>
          <motion.h1 variants={fadeInUp} className="text-5xl md:text-7xl font-bold text-foreground leading-tight mb-6">
            اكتشف الفخامة في <br /> <span className="text-secondary">قلب المدينة</span>
          </motion.h1>
          <motion.p variants={fadeInUp} className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
            دار المدينة للعقارات تقدم لك أرقى المنازل والاستثمارات، حيث نجمع بين التصميم العصري والأصالة لنمنحك أسلوب حياة استثنائي.
          </motion.p>
          <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="w-full sm:w-auto bg-secondary text-secondary-foreground hover:bg-secondary/90 rounded-none h-14 px-8 text-base">
              استعرض العقارات
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto rounded-none h-14 px-8 text-base border-primary/20 hover:bg-primary/5">
              تحدث مع خبير
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function PhilosophySection() {
  return (
    <section id="philosophy" className="py-24 md:py-32 bg-card">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-foreground">
              رؤيتنا تتجاوز <br /> مجرد جدران
            </h2>
            <div className="w-20 h-1 bg-secondary mb-8" />
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              في دار المدينة، نؤمن بأن المنزل ليس مجرد مساحة للعيش، بل هو انعكاس لشخصيتك وتطلعاتك. نحن ننتقي بعناية كل عقار لنضمن أنه يلبي أعلى معايير الجودة والرفاهية.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              منذ تأسيسنا، التزمنا بالشفافية والاحترافية، مما جعلنا الخيار الأول للباحثين عن التميز والاستثمارات المضمونة في أرقى أحياء المدينة.
            </p>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] relative overflow-hidden">
              <img src="/elegant-estate.png" alt="Elegant Estate" className="object-cover w-full h-full" />
              <div className="absolute inset-0 border-2 border-secondary/50 m-4 pointer-events-none" />
            </div>
            <div className="absolute -bottom-8 -left-8 bg-background p-8 border border-border shadow-xl">
              <p className="text-4xl font-bold text-secondary mb-2">15+</p>
              <p className="text-sm font-medium text-foreground">عاماً من الخبرة</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function FeaturedProperties() {
  const properties = [
    {
      id: 1,
      image: "/villa-exterior.png",
      title: "فيلا الياقوت",
      location: "تلال المدينة",
      price: "15,000,000 د.إ",
      specs: "5 غرف • 6 حمامات • مسبح خاص"
    },
    {
      id: 2,
      image: "/penthouse-interior.png",
      title: "بنتهاوس الأفق",
      location: "برج الماسة",
      price: "8,500,000 د.إ",
      specs: "4 غرف • إطلالة بانورامية • مفروش بالكامل"
    },
    {
      id: 3,
      image: "/hero-skyline.png",
      title: "شقق السحاب",
      location: "المركز المالي",
      price: "4,200,000 د.إ",
      specs: "3 غرف • خدمات فندقية • تصميم عصري"
    }
  ];

  return (
    <section id="properties" className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="text-center mb-16"
        >
          <span className="text-secondary font-medium tracking-widest uppercase text-sm mb-2 block">حصرياً لدينا</span>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground">عقارات مختارة</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {properties.map((prop, i) => (
            <motion.div
              key={prop.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className="group cursor-pointer bg-card border border-border overflow-hidden"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-500 z-10" />
                <img 
                  src={prop.image} 
                  alt={prop.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent z-20 text-white">
                  <p className="text-secondary font-bold text-xl mb-1">{prop.price}</p>
                  <h3 className="text-2xl font-bold mb-2">{prop.title}</h3>
                  <div className="flex items-center text-white/80 text-sm gap-2">
                    <MapPin className="w-4 h-4" />
                    <span>{prop.location}</span>
                  </div>
                </div>
              </div>
              <div className="p-6 bg-card">
                <p className="text-muted-foreground">{prop.specs}</p>
                <div className="mt-6 flex items-center text-primary font-medium group-hover:text-secondary transition-colors">
                  <span>التفاصيل</span>
                  <ChevronLeft className="w-4 h-4 mr-2" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServicesSection() {
  const services = [
    {
      icon: <Key className="w-8 h-8" />,
      title: "الوساطة الفاخرة",
      desc: "نساعدك في العثور على العقار الذي يعكس أسلوب حياتك من خلال شبكة واسعة من العقارات الحصرية."
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "إدارة الاستثمارات",
      desc: "نقدم استشارات استراتيجية لتعظيم عوائدك العقارية في الأسواق الأكثر نمواً."
    },
    {
      icon: <Building className="w-8 h-8" />,
      title: "إدارة الأملاك",
      desc: "خدمات شاملة لإدارة عقارك بأعلى معايير الجودة لضمان راحة بالك."
    }
  ];

  return (
    <section id="services" className="py-24 md:py-32 bg-primary text-primary-foreground relative overflow-hidden">
      <div className="absolute inset-0 opacity-5 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white to-transparent" />
      <div className="container relative z-10 mx-auto px-6">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-6">خدماتنا المتميزة</h2>
          <div className="w-20 h-1 bg-secondary mx-auto" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {services.map((svc, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className="p-8 border border-white/10 hover:border-secondary/50 transition-colors duration-300 bg-white/5 backdrop-blur-sm"
            >
              <div className="text-secondary mb-6">{svc.icon}</div>
              <h3 className="text-2xl font-bold mb-4">{svc.title}</h3>
              <p className="text-primary-foreground/70 leading-relaxed">
                {svc.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function StatsSection() {
  return (
    <section className="py-20 border-b border-border bg-background">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
            <p className="text-4xl md:text-5xl font-bold text-secondary mb-2">500+</p>
            <p className="text-sm text-muted-foreground uppercase tracking-wider">عقار مباع</p>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
            <p className="text-4xl md:text-5xl font-bold text-secondary mb-2">2.5B</p>
            <p className="text-sm text-muted-foreground uppercase tracking-wider">حجم المبيعات (درهم)</p>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 }}>
            <p className="text-4xl md:text-5xl font-bold text-secondary mb-2">98%</p>
            <p className="text-sm text-muted-foreground uppercase tracking-wider">رضا العملاء</p>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.4 }}>
            <p className="text-4xl md:text-5xl font-bold text-secondary mb-2">12</p>
            <p className="text-sm text-muted-foreground uppercase tracking-wider">جائزة تميز</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  return (
    <section className="py-24 md:py-32 bg-card">
      <div className="container mx-auto px-6 text-center">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
        >
          <span className="text-2xl text-secondary mb-6 block">"</span>
          <p className="text-2xl md:text-4xl font-medium leading-relaxed max-w-4xl mx-auto mb-10 text-foreground">
            تجربتي مع دار المدينة كانت استثنائية. احترافية عالية، شفافية مطلقة، وفهم عميق لاحتياجاتي. لقد ساعدوني في العثور على منزل أحلامي بكل سهولة ويسر.
          </p>
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 bg-primary rounded-full mb-4 flex items-center justify-center text-primary-foreground font-bold text-xl">
              ع.م
            </div>
            <p className="font-bold text-lg">عبدالله المري</p>
            <p className="text-muted-foreground">رجل أعمال</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section className="py-24 md:py-32 bg-background relative">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto bg-card border border-border p-8 md:p-16 grid grid-cols-1 md:grid-cols-2 gap-16">
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl font-bold mb-6">حدد موعداً خاصاً</h2>
            <p className="text-muted-foreground mb-10">
              مستشارونا العقاريون متاحون لمناقشة متطلباتك وتقديم خيارات تتناسب مع ذوقك الرفيع.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-secondary/10 flex items-center justify-center text-secondary">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">اتصل بنا</p>
                  <p className="font-bold dir-ltr text-left">+971 50 123 4567</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-secondary/10 flex items-center justify-center text-secondary">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">البريد الإلكتروني</p>
                  <p className="font-bold">vip@daralmadina.com</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.form 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
            onSubmit={(e) => e.preventDefault()}
          >
            <div>
              <Input placeholder="الاسم الكامل" className="rounded-none h-14 bg-background border-border focus-visible:ring-secondary" />
            </div>
            <div>
              <Input type="email" placeholder="البريد الإلكتروني" className="rounded-none h-14 bg-background border-border focus-visible:ring-secondary" />
            </div>
            <div>
              <Input type="tel" placeholder="رقم الهاتف" className="rounded-none h-14 bg-background border-border focus-visible:ring-secondary" />
            </div>
            <div>
              <Textarea placeholder="كيف يمكننا مساعدتك؟" className="rounded-none min-h-[120px] bg-background border-border focus-visible:ring-secondary" />
            </div>
            <Button className="w-full h-14 rounded-none bg-primary text-primary-foreground hover:bg-primary/90 text-lg">
              إرسال الطلب
            </Button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-16 border-t border-white/10">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-2">
          <div className="text-2xl font-bold tracking-tight text-white flex items-center gap-2 mb-6">
            <Building className="h-6 w-6 text-secondary" />
            دار المدينة
          </div>
          <p className="text-primary-foreground/70 max-w-sm mb-8 leading-relaxed">
            الوجهة الأولى للعقارات الفاخرة والاستثمارات المضمونة. نقدم خدمة استثنائية لعملاء استثنائيين.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 border border-white/20 flex items-center justify-center hover:bg-secondary hover:border-secondary transition-colors text-white">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="#" className="w-10 h-10 border border-white/20 flex items-center justify-center hover:bg-secondary hover:border-secondary transition-colors text-white">
              <Twitter className="w-4 h-4" />
            </a>
            <a href="#" className="w-10 h-10 border border-white/20 flex items-center justify-center hover:bg-secondary hover:border-secondary transition-colors text-white">
              <Linkedin className="w-4 h-4" />
            </a>
          </div>
        </div>
        
        <div>
          <h4 className="font-bold text-lg mb-6 text-white">روابط سريعة</h4>
          <ul className="space-y-4 text-primary-foreground/70">
            <li><a href="#" className="hover:text-secondary transition-colors">عن الشركة</a></li>
            <li><a href="#" className="hover:text-secondary transition-colors">العقارات الحصرية</a></li>
            <li><a href="#" className="hover:text-secondary transition-colors">المبيعات</a></li>
            <li><a href="#" className="hover:text-secondary transition-colors">المقالات والأخبار</a></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-bold text-lg mb-6 text-white">المكاتب</h4>
          <ul className="space-y-4 text-primary-foreground/70">
            <li>برج الماسة، الطابق 45</li>
            <li>المركز المالي، دبي</li>
            <li>الإمارات العربية المتحدة</li>
          </ul>
        </div>
      </div>
      <div className="container mx-auto px-6 mt-16 pt-8 border-t border-white/10 text-center text-primary-foreground/50 text-sm">
        جميع الحقوق محفوظة © {new Date().getFullYear()} دار المدينة للعقارات.
      </div>
    </footer>
  );
}
