import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  ChevronDown,
  Clock3,
  Heart,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { services } from './data/services';

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:4000/api';

const membershipSchema = z.object({
  fullName: z.string().min(3, 'اكتب الاسم الثلاثي'),
  age: z.coerce.number().int().min(45, 'العمر يجب أن يكون 45 سنة أو أكثر').max(120, 'تحقق من العمر'),
  residence: z.string().min(2, 'اكتب مكان السكن'),
  phone: z.string().regex(/^(\+218|0)?9[1-6][0-9]{7}$/, 'اكتب رقم هاتف ليبي صحيح'),
  bankName: z.string().min(2, 'اكتب اسم المصرف'),
  nationality: z.string().min(2, 'اكتب الجنسية'),
  notes: z.string().max(500, 'الملاحظات طويلة جدًا').optional(),
  consent: z.literal(true, { errorMap: () => ({ message: 'يلزم الموافقة على التواصل بخصوص الطلب' }) }),
});

type MembershipForm = z.infer<typeof membershipSchema>;

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showAllServices, setShowAllServices] = useState(false);
  const [submissionState, setSubmissionState] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const visibleServices = useMemo(
    () => (showAllServices ? services : services.slice(0, 6)),
    [showAllServices],
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<MembershipForm>({
    resolver: zodResolver(membershipSchema),
    defaultValues: { consent: true },
  });

  const submitMembership = async (data: MembershipForm) => {
    setSubmissionState('loading');
    try {
      const response = await fetch(`${API_URL}/memberships`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (!response.ok) throw new Error('Request failed');
      setSubmissionState('success');
      reset({ consent: true });
    } catch {
      setSubmissionState('error');
    }
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-sand-50" dir="rtl">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-olive-900/90 text-white backdrop-blur-xl">
        <div className="section-shell flex h-20 items-center justify-between gap-4">
          <a href="#home" className="flex items-center gap-3" aria-label="العودة إلى الرئيسية">
            <div className="grid h-11 w-11 place-items-center rounded-2xl bg-sand-300 text-olive-900 shadow-lg">
              <Heart className="h-6 w-6" fill="currentColor" />
            </div>
            <div>
              <p className="text-lg font-extrabold leading-none">نادي عين زارة للمتقاعدين</p>
              <p className="mt-1 text-xs font-medium text-white/65">رعاية • مجتمع • حياة أجمل</p>
            </div>
          </a>

          <nav className="hidden items-center gap-7 text-sm font-bold lg:flex" aria-label="التنقل الرئيسي">
            <a className="transition hover:text-sand-300" href="#about">من نحن</a>
            <a className="transition hover:text-sand-300" href="#services">خدماتنا</a>
            <a className="transition hover:text-sand-300" href="#club">النادي</a>
            <a className="transition hover:text-sand-300" href="#membership">التسجيل</a>
          </nav>

          <div className="hidden items-center gap-3 sm:flex">
            <a href="#membership" className="rounded-xl bg-sand-300 px-5 py-3 text-sm font-extrabold text-olive-900 transition hover:bg-sand-200">
              سجل اهتمامك
            </a>
          </div>

          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-xl border border-white/15 lg:hidden"
            onClick={() => setMenuOpen((value) => !value)}
            aria-label="فتح القائمة"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
        {menuOpen && (
          <nav className="section-shell grid gap-2 border-t border-white/10 py-4 lg:hidden">
            {[
              ['من نحن', '#about'],
              ['خدماتنا', '#services'],
              ['النادي', '#club'],
              ['التسجيل', '#membership'],
            ].map(([label, href]) => (
              <a key={href} href={href} onClick={() => setMenuOpen(false)} className="rounded-xl px-4 py-3 font-bold hover:bg-white/10">
                {label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main>
        <section id="home" className="relative min-h-[820px] overflow-hidden pt-20 lg:min-h-[760px]">
          <img
            src="/images/club-house.jpeg"
            alt="مقر ونادي عين زارة للمتقاعدين"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-olive-950/40 backdrop-blur-md" />
          <div className="absolute inset-0 bg-gradient-to-l from-olive-950/95 via-olive-950/73 to-olive-950/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-olive-950/85 via-transparent to-transparent" />

          <div className="section-shell relative z-10 flex min-h-[740px] items-center py-16 text-white lg:min-h-[680px]">
            <div className="max-w-3xl">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-bold backdrop-blur">
                <Sparkles className="h-4 w-4 text-sand-300" />
                رعاية تليق بمن أعطوا سنواتهم للوطن والأسرة
              </div>
              <h1 className="text-4xl font-extrabold leading-[1.25] sm:text-5xl lg:text-7xl">
                حياة أهدأ، صحبة أجمل،
                <span className="block text-sand-300">ورعاية أقرب.</span>
              </h1>
              <p className="mt-7 max-w-2xl text-lg font-medium leading-9 text-white/80 sm:text-xl">
                منظومة ليبية لخدمة المتقاعدين وكبار السن، تجمع الرعاية المنزلية والمرافقة والخدمات الاجتماعية والنادي والبرامج اليومية في مكان واحد، باحترام واهتمام وخصوصية.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a href="#membership" className="inline-flex items-center justify-center gap-2 rounded-2xl bg-sand-300 px-6 py-4 text-base font-extrabold text-olive-900 shadow-xl transition hover:-translate-y-0.5 hover:bg-sand-200">
                  سجل اهتمامك الآن
                  <ArrowLeft className="h-5 w-5" />
                </a>
                <a href="#services" className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/25 bg-white/10 px-6 py-4 text-base font-bold backdrop-blur transition hover:bg-white/15">
                  اكتشف الخدمات
                  <ChevronDown className="h-5 w-5" />
                </a>
              </div>
              <div className="mt-12 flex flex-wrap gap-x-7 gap-y-4 text-sm font-semibold text-white/75">
                <span className="flex items-center gap-2"><ShieldCheck className="h-5 w-5 text-sand-300" /> خصوصية واحترام</span>
                <span className="flex items-center gap-2"><Clock3 className="h-5 w-5 text-sand-300" /> متابعة منظمة</span>
                <span className="flex items-center gap-2"><Users className="h-5 w-5 text-sand-300" /> خدمات للأسرة والمتقاعد</span>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="relative py-20 lg:py-28">
          <div className="section-shell grid items-center gap-12 lg:grid-cols-[1.05fr_.95fr]">
            <div>
              <span className="eyebrow">من نحن</span>
              <h2 className="mt-5 text-3xl font-extrabold leading-tight text-olive-900 sm:text-4xl lg:text-5xl">
                مش مجرد خدمة… مجتمع كامل يحافظ على الاستقلال والراحة والكرامة.
              </h2>
              <p className="mt-6 max-w-2xl text-lg leading-9 text-stone-600">
                صُممت الفكرة لتقريب الخدمات التي يحتاجها المتقاعد وكبير السن إلى حياته اليومية: في المنزل، أثناء المراجعات والمشاوير، داخل النادي، وفي الأنشطة الاجتماعية والترفيهية. هدفنا أن يشعر العضو بأنه بين ناس يعرفوه ويهتموا به.
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {[
                  ['خدمة إنسانية أولاً', 'التعامل باحترام ووضوح ومراعاة احتياجات كل عضو.'],
                  ['العائلة شريك', 'إبقاء الأسرة على اطلاع بالخدمات والمتابعة عند الحاجة.'],
                  ['نشاط وحياة اجتماعية', 'برامج يومية خفيفة تمنح الوقت قيمة وصحبة.'],
                  ['حلول عملية', 'مرافقة وإجراءات وخدمات تساعد في تفاصيل الحياة اليومية.'],
                ].map(([title, description]) => (
                  <div key={title} className="rounded-2xl border border-olive-100 bg-white p-5 shadow-sm">
                    <CheckCircle2 className="h-6 w-6 text-olive-600" />
                    <h3 className="mt-3 font-extrabold text-olive-900">{title}</h3>
                    <p className="mt-2 text-sm leading-7 text-stone-500">{description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="overflow-hidden rounded-[2rem] shadow-soft">
                <img src="/images/garden-firepit.jpeg" alt="جلسة خارجية في النادي" className="aspect-[4/5] w-full object-cover" />
              </div>
              <div className="absolute -bottom-5 -left-3 max-w-[240px] rounded-2xl border border-white/60 bg-white/95 p-5 shadow-xl backdrop-blur sm:-left-7">
                <p className="text-sm font-bold text-stone-500">بيئة هادئة ومريحة</p>
                <p className="mt-1 text-xl font-extrabold text-olive-900">للجلسات، الصحبة والأنشطة اليومية.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="bg-olive-900 py-20 text-white lg:py-28">
          <div className="section-shell">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-3xl">
                <span className="inline-flex rounded-full bg-white/10 px-3 py-1.5 text-sm font-bold text-sand-300">خدمات مصممة للحياة اليومية</span>
                <h2 className="mt-5 text-3xl font-extrabold sm:text-4xl lg:text-5xl">كل اللي تحتاجه… أقرب، أوضح، وأسهل.</h2>
                <p className="mt-5 text-lg leading-8 text-white/65">
                  مجموعة خدمات يمكن تشغيلها تدريجيًا بحسب التراخيص والكوادر المتاحة، مع إبقاء تجربة العضو بسيطة وواضحة.
                </p>
              </div>
              <a href="#membership" className="inline-flex items-center gap-2 font-extrabold text-sand-300 hover:text-sand-200">
                اطلب تواصل معنا <ArrowLeft className="h-5 w-5" />
              </a>
            </div>

            <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {visibleServices.map(({ title, description, icon: Icon }) => (
                <article key={title} className="group rounded-[1.7rem] border border-white/10 bg-white/[0.06] p-6 transition hover:-translate-y-1 hover:bg-white/[0.09]">
                  <div className="grid h-12 w-12 place-items-center rounded-2xl bg-sand-300 text-olive-950">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-xl font-extrabold">{title}</h3>
                  <p className="mt-3 leading-7 text-white/60">{description}</p>
                </article>
              ))}
            </div>

            <div className="mt-8 flex justify-center">
              <button type="button" onClick={() => setShowAllServices((value) => !value)} className="rounded-xl border border-white/15 bg-white/10 px-5 py-3 font-bold transition hover:bg-white/15">
                {showAllServices ? 'عرض الخدمات الأساسية فقط' : 'عرض كل الخدمات المقترحة'}
              </button>
            </div>
          </div>
        </section>

        <section id="club" className="py-20 lg:py-28">
          <div className="section-shell">
            <div className="mx-auto max-w-3xl text-center">
              <span className="eyebrow">النادي والمساحات الاجتماعية</span>
              <h2 className="mt-5 text-3xl font-extrabold text-olive-900 sm:text-4xl lg:text-5xl">مكان تحس فيه إن اليوم عنده معنى.</h2>
              <p className="mt-5 text-lg leading-8 text-stone-600">
                جلسات خارجية، مساحات هادئة، لقاءات وقراءة وأنشطة خفيفة، مع بيئة مناسبة للزيارات والبرامج الاجتماعية.
              </p>
            </div>

            <div className="mt-12 grid gap-5 lg:grid-cols-5">
              <div className="overflow-hidden rounded-[2rem] lg:col-span-3">
                <img src="/images/club-house.jpeg" alt="واجهة النادي والساحة" className="h-full min-h-[430px] w-full object-cover" />
              </div>
              <div className="overflow-hidden rounded-[2rem] lg:col-span-2">
                <img src="/images/garden-firepit.jpeg" alt="جلسة النار الخارجية في النادي" className="h-full min-h-[430px] w-full object-cover" />
              </div>
            </div>
          </div>
        </section>

        <section className="bg-sand-100 py-20 lg:py-24">
          <div className="section-shell">
            <div className="grid gap-5 md:grid-cols-3">
              {[
                ['01', 'سجّل اهتمامك', 'اكتب بياناتك الأساسية ونوع الخدمة اللي تحتاجها أنت أو أحد أفراد الأسرة.'],
                ['02', 'نتواصل معك', 'فريق المتابعة يراجع الطلب ويتواصل معك لفهم الاحتياج بشكل أوضح.'],
                ['03', 'نرتب الخدمة', 'نحدد الخطوة المناسبة والموعد والخدمة المتاحة بحسب الحالة والمنطقة.'],
              ].map(([number, title, text]) => (
                <div key={number} className="rounded-[1.7rem] bg-white p-7 shadow-sm">
                  <div className="text-4xl font-extrabold text-sand-500">{number}</div>
                  <h3 className="mt-5 text-xl font-extrabold text-olive-900">{title}</h3>
                  <p className="mt-3 leading-7 text-stone-500">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="membership" className="py-20 lg:py-28">
          <div className="section-shell grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-start">
            <div className="lg:sticky lg:top-28">
              <span className="eyebrow">نموذج العضوية والاهتمام</span>
              <h2 className="mt-5 text-3xl font-extrabold leading-tight text-olive-900 sm:text-4xl">ابدأ بخطوة بسيطة، وخلي الباقي علينا.</h2>
              <p className="mt-5 text-lg leading-8 text-stone-600">
                ارسل بياناتك الأساسية، ويتواصل معك فريق الخدمة لاستكمال التفاصيل. لا تكتب أي بيانات صحية حساسة في هذا النموذج العام.
              </p>
              <div className="mt-8 space-y-4 rounded-[1.7rem] bg-olive-900 p-6 text-white">
                <div className="flex items-center gap-3"><Phone className="h-5 w-5 text-sand-300" /><span>رقم التواصل يضاف عند اعتماد الهوية</span></div>
                <div className="flex items-center gap-3"><MapPin className="h-5 w-5 text-sand-300" /><span>الخدمة تبدأ داخل ليبيا</span></div>
                <div className="flex items-center gap-3"><MessageCircle className="h-5 w-5 text-sand-300" /><span>يمكن إضافة واتساب وخدمة رسائل لاحقًا</span></div>
              </div>
            </div>

            <form onSubmit={handleSubmit(submitMembership)} className="rounded-[2rem] border border-olive-100 bg-white p-6 shadow-soft sm:p-8" noValidate>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="الاسم بالكامل" error={errors.fullName?.message}>
                  <input {...register('fullName')} className="form-input" placeholder="مثال: محمد علي السنوسي" />
                </Field>
                <Field label="العمر" error={errors.age?.message}>
                  <input {...register('age')} className="form-input" type="number" min="45" max="120" placeholder="مثال: 67" />
                </Field>
                <Field label="مكان السكن" error={errors.residence?.message}>
                  <input {...register('residence')} className="form-input" placeholder="المدينة / المنطقة" />
                </Field>
                <Field label="رقم الهاتف" error={errors.phone?.message}>
                  <input {...register('phone')} className="form-input text-left" dir="ltr" inputMode="tel" placeholder="0910000000" />
                </Field>
                <Field label="اسم المصرف" error={errors.bankName?.message}>
                  <input {...register('bankName')} className="form-input" placeholder="مثال: مصرف الجمهورية" />
                </Field>
                <Field label="الجنسية" error={errors.nationality?.message}>
                  <input {...register('nationality')} className="form-input" placeholder="مثال: ليبي" />
                </Field>
                <div className="sm:col-span-2">
                  <Field label="ملاحظات اختيارية" error={errors.notes?.message}>
                    <textarea {...register('notes')} className="form-input min-h-28 resize-y" placeholder="مثلاً: مهتم بالنادي والرحلات أو أحتاج خدمة مرافقة..." />
                  </Field>
                </div>
              </div>

              <label className="mt-5 flex cursor-pointer items-start gap-3 rounded-xl bg-sand-50 p-4 text-sm leading-6 text-stone-600">
                <input {...register('consent')} type="checkbox" className="mt-1 h-4 w-4 accent-olive-700" />
                <span>أوافق على استخدام هذه البيانات للتواصل معي بخصوص طلب العضوية أو الخدمات.</span>
              </label>
              {errors.consent?.message && <p className="mt-2 text-sm font-bold text-red-600">{errors.consent.message}</p>}

              {submissionState === 'success' && (
                <div className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-bold text-emerald-800">
                  تم استلام طلبك بنجاح. سيتواصل معك الفريق عند بدء المتابعة.
                </div>
              )}
              {submissionState === 'error' && (
                <div className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-bold text-red-700">
                  تعذر إرسال الطلب الآن. تأكد من تشغيل الخادم الخلفي وحاول مرة أخرى.
                </div>
              )}

              <button
                type="submit"
                disabled={submissionState === 'loading'}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-olive-800 px-6 py-4 font-extrabold text-white transition hover:bg-olive-900 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submissionState === 'loading' ? 'جاري الإرسال...' : 'إرسال طلب الاهتمام'}
                <ArrowLeft className="h-5 w-5" />
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="bg-olive-950 py-10 text-white">
        <div className="section-shell flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-lg font-extrabold">نادي عين زارة للمتقاعدين وكبار السن</p>
            <p className="mt-2 text-sm text-white/55">تصور رقمي أولي لمنصة رعاية وخدمات اجتماعية في ليبيا.</p>
          </div>
          <p className="text-sm text-white/45">© {new Date().getFullYear()} جميع الحقوق محفوظة</p>
        </div>
      </footer>

      <a href="#membership" className="fixed bottom-4 left-4 z-40 inline-flex items-center gap-2 rounded-full bg-sand-300 px-4 py-3 text-sm font-extrabold text-olive-950 shadow-xl sm:hidden">
        سجل الآن
        <ArrowLeft className="h-4 w-4" />
      </a>
    </div>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-extrabold text-olive-900">{label}</span>
      {children}
      {error && <span className="mt-2 block text-sm font-bold text-red-600">{error}</span>}
    </label>
  );
}

export default App;
