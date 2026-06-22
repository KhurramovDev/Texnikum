import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronRight, CheckCircle, FileText, Calendar, AlertCircle,
  UploadCloud, Info, ArrowRight, UserCheck, ShieldCheck, MapPin
} from 'lucide-react';
import api, { uploadFile } from '../../api/client';
import { useTheme } from '../../context/ThemeContext';

const admissionTr = {
  uz: {
    home: "Bosh sahifa", page: "Qabul bo'limi",
    heroTitle: "Talabaga ", heroAccent: "aylaning",
    heroDesc: "2024–2025 o'quv yili uchun qabul jarayonlari boshlandi. Hujjatlarni onlayn topshiring va vaqtingizni tejang.",
    infoTitle: "Muhim ma'lumot",
    dateLabel: "Muddat", dateValue: "20-avgustgacha",
    quotaLabel: "Kvota", quotaValue: "Har bir yo'nalishga 30ta",
    docsRequiredTitle: "Talab etiladigan hujjatlar:",
    docsRequiredList: [
      "9-sinf attestati (asl nusxasi)",
      "Pasport yoki ID karta",
      "Ota-ona pasport nusxalari",
      "086-U tibbiy ma'lumotnoma",
      "3.5x4.5 rasm (6 dona)"
    ],
    stepsTitle: "Ro'yxatdan o'tish tartibi",
    steps: [
      { t: "Ma'lumotlarni kiritish", d: "Shaxsiy va ta'lim ma'lumotlari" },
      { t: "Hujjatlarni yuklash", d: "Skaner qilingan nusxalar" },
      { t: "Tasdiqlash", d: "SMS orqali xabarnoma" }
    ],
    successTitle: "Arizangiz qabul qilindi!",
    successDesc: "Hujjatlaringiz muvaffaqiyatli yuborildi. Mas'ul xodimlarimiz 24 soat ichida ma'lumotlarni tekshirib, ko'rsatilgan telefon raqamingizga qo'ng'iroq qilishadi.",
    homeBtn: "Bosh sahifaga qaytish",
    newAppBtn: "Yangi ariza",
    badge: "Onlayn Ariza",
    formTitle: "Anketani to'ldiring",
    formDesc: "Iltimos, barcha maydonlarni diqqat bilan to'ldiring",
    errorRequired: "Iltimos, barcha majburiy ma'lumotlarni to'ldiring.",
    errorDocs: "Iltimos, barcha kerakli hujjatlarni yuklang.",
    errorSubmit: "Arizani yuborishda xatolik yuz berdi. Qaytadan urinib ko'ring.",
    fullNameLabel: "F.I.SH (To'liq)", fullNamePlaceholder: "Familiya Ism Sharif",
    phoneLabel: "Telefon raqam",
    genderLabel: "Jinsingiz (Gender)", selectPlaceholder: "— Tanlang —",
    genderMale: "Erkak", genderFemale: "Ayol",
    programLabel: "Tanlangan yo'nalish", programPlaceholder: "— Yo'nalishni tanlang —",
    regionLabel: "Viloyat", districtLabel: "Tuman / Shahar",
    schoolLabel: "Maktab raqami yoki nomi", schoolPlaceholder: "Masalan: 32-maktab yoki IDUM",
    nextBtn: "Hujjatlarni yuklashga o'tish",
    fileAttestat: "9-sinf Attestati", fileStudentId: "O'quvchi ID kartasi",
    fileFatherPassport: "Otangiz pasporti", fileMotherPassport: "Onangiz pasporti",
    fileTip: "Hujjatlaringizning har ikki tomoni bitta faylda bo'lishi tavsiya etiladi. Fayl hajmi 5MB dan oshmasligi kerak.",
    backBtn: "Orqaga", loadingText: "Yuklanmoqda...", submitBtn: "Arizani tasdiqlash",
    consentText: '"Hujjatlarni yuborish" tugmasini bosish orqali siz shaxsiy ma\'lumotlaringizni qayta ishlashga rozilik bildirasiz.',
    faqTitle: "Ko'p beriladigan savollar",
    faqs: [
      { q: "Hujjat topshirish mutlaqo bepulmi?", a: "Ha, texnikumga onlayn ariza topshirish va ro'yxatdan o'tish mutlaqo bepul." },
      { q: "Yotoqxona bilan ta'minlanadimi?", a: "Ha, uzoq tumanlardan kelgan talabalar uchun zamonaviy yotoqxona mavjud." },
      { q: "O'qishga kirish imtihonlari qachon?", a: "Saralash imtihonlari avgust oyining oxirgi o'n kunligida bo'lib o'tadi." }
    ],
    fileFormat: "PDF, JPG yoki PNG formatda",
    fileUpdate: "Faylni yangilash",
    fileUpload: "Yuklash",
    programs: [
      "Axborot texnologiyalari", "Iqtisodiyot va buxgalteriya", "Qurilish va arxitektura",
      "Elektr texnikasi", "Avtomobilsozlik", "Tibbiyot texnologiyalari",
      "Turizm va mehmonxona biznesi", "Pazandachilik va oziq-ovqat"
    ],
    regions: {
      "Surxondaryo": [
        "Angor tumani", "Bandixon tumani", "Boysun tumani", "Denov tumani",
        "Jarqo'rg'on tumani", "Muzrabot tumani", "Oltinsoy tumani", "Qiziriq tumani",
        "Qumqo'rg'on tumani", "Sariosiyo tumani", "Sherobod tumani", "Sho'rchi tumani",
        "Termiz tumani", "Termiz shahri", "Uzun tumani"
      ],
      "Qashqadaryo": ["Qarshi shahri", "Kitob tumani", "Shahrisabz tumani", "Yakkabog' tumani"],
      "Samarqand": ["Samarqand shahri", "Urgut tumani", "Pastdarg'om tumani"],
      "Toshkent shahri": ["Chilonzor tumani", "Yunusobod tumani", "Mirzo Ulug'bek tumani"]
    }
  },
  ru: {
    home: "Главная", page: "Приемная комиссия",
    heroTitle: "Станьте ", heroAccent: "студентом",
    heroDesc: "Начался процесс приема на 2024–2025 учебный год. Подавайте документы онлайн и экономьте свое время.",
    infoTitle: "Важная информация",
    dateLabel: "Срок", dateValue: "до 20 августа",
    quotaLabel: "Квота", quotaValue: "30 человек на каждое направление",
    docsRequiredTitle: "Требуемые документы:",
    docsRequiredList: [
      "Аттестат за 9 класс (оригинал)",
      "Паспорт или ID-карта",
      "Копии паспортов родителей",
      "Медицинская справка 086-У",
      "Фото 3.5х4.5 (6 штук)"
    ],
    stepsTitle: "Порядок регистрации",
    steps: [
      { t: "Ввод данных", d: "Личные и образовательные данные" },
      { t: "Загрузка документов", d: "Сканированные копии" },
      { t: "Подтверждение", d: "СМС-уведомление" }
    ],
    successTitle: "Ваша заявка принята!",
    successDesc: "Ваши документы успешно отправлены. Наши сотрудники проверят информацию в течение 24 часов и свяжутся с вами по указанному телефону.",
    homeBtn: "На главную",
    newAppBtn: "Новая заявка",
    badge: "Онлайн-заявка",
    formTitle: "Заполните анкету",
    formDesc: "Пожалуйста, внимательно заполните все поля",
    errorRequired: "Пожалуйста, заполните все обязательные поля.",
    errorDocs: "Пожалуйста, загрузите все необходимые документы.",
    errorSubmit: "Произошла ошибка при отправке заявки. Пожалуйста, попробуйте еще раз.",
    fullNameLabel: "Ф.И.О. (Полностью)", fullNamePlaceholder: "Фамилия Имя Отчество",
    phoneLabel: "Номер телефона",
    genderLabel: "Пол (Гендер)", selectPlaceholder: "— Выберите —",
    genderMale: "Мужской", genderFemale: "Женский",
    programLabel: "Выбранное направление", programPlaceholder: "— Выберите направление —",
    regionLabel: "Область", districtLabel: "Район / Город",
    schoolLabel: "Номер или название школы", schoolPlaceholder: "Например: школа №32 или спец. школа",
    nextBtn: "Перейти к загрузке документов",
    fileAttestat: "Аттестат за 9 класс", fileStudentId: "ID-карта учащегося",
    fileFatherPassport: "Паспорт отца", fileMotherPassport: "Паспорт матери",
    fileTip: "Рекомендуется загружать обе стороны документа в одном файле. Размер файла не должен превышать 5 МБ.",
    backBtn: "Назад", loadingText: "Загрузка...", submitBtn: "Подтвердить заявку",
    consentText: 'Нажимая кнопку "Отправить документы", вы даете согласие на обработку персональных данных.',
    faqTitle: "Часто задаваемые вопросы",
    faqs: [
      { q: "Подача документов бесплатная?", a: "Да, подача онлайн-заявки и регистрация в техникум абсолютно бесплатны." },
      { q: "Предоставляется ли общежитие?", a: "Да, для студентов из отдаленных районов имеется современное общежитие." },
      { q: "Когда проходят вступительные экзамены?", a: "Отборочные экзамены проводятся в последней декаде августа." }
    ],
    fileFormat: "В формате PDF, JPG или PNG",
    fileUpdate: "Обновить файл",
    fileUpload: "Загрузить",
    programs: [
      "Информационные технологии", "Экономика и бухгалтерия", "Строительство и архитектура",
      "Электротехника", "Автомобилестроение", "Медицинские технологии",
      "Туризм и гостиничный бизнес", "Кулинария и питание"
    ],
    regions: {
      "Сурхандарья": [
        "Ангорский район", "Бандиханский район", "Байсунский район", "Денауский район",
        "Джаркурганский район", "Музрабатский район", "Алтынсайский район", "Кизирикский район",
        "Кумкурганский район", "Сариасийский район", "Шерабадский район", "Шурчинский район",
        "Термезский район", "город Термез", "Узунский район"
      ],
      "Кашкадарья": ["город Карши", "Китабский район", "Шахрисабзский район", "Яккабагский район"],
      "Самарканд": ["город Самарканд", "Ургутский район", "Пастдаргомский район"],
      "город Ташкент": ["Чиланзарский район", "Юнусабадский район", "Мирзо-Улугбекский район"]
    }
  },
  en: {
    home: "Home", page: "Admissions",
    heroTitle: "Become a ", heroAccent: "student",
    heroDesc: "Admission process for the 2024–2025 academic year has started. Submit your documents online and save your time.",
    infoTitle: "Important Information",
    dateLabel: "Deadline", dateValue: "until August 20",
    quotaLabel: "Quota", quotaValue: "30 students per program",
    docsRequiredTitle: "Required documents:",
    docsRequiredList: [
      "9th grade school certificate (original)",
      "Passport or ID card",
      "Parents' passport copies",
      "Medical certificate (086-U)",
      "Photo 3.5x4.5 (6 copies)"
    ],
    stepsTitle: "Registration Procedure",
    steps: [
      { t: "Enter Information", d: "Personal & educational details" },
      { t: "Upload Documents", d: "Scanned copies" },
      { t: "Confirmation", d: "Notification via SMS" }
    ],
    successTitle: "Your application is accepted!",
    successDesc: "Your documents have been successfully sent. Our staff will verify the details within 24 hours and call you on the provided phone number.",
    homeBtn: "Back to Home",
    newAppBtn: "New Application",
    badge: "Online Application",
    formTitle: "Fill out the Application Form",
    formDesc: "Please fill out all fields carefully",
    errorRequired: "Please fill out all required fields.",
    errorDocs: "Please upload all required documents.",
    errorSubmit: "An error occurred while submitting the application. Please try again.",
    fullNameLabel: "Full Name", fullNamePlaceholder: "Last name First name Middle name",
    phoneLabel: "Phone Number",
    genderLabel: "Gender", selectPlaceholder: "— Select —",
    genderMale: "Male", genderFemale: "Female",
    programLabel: "Selected Program", programPlaceholder: "— Select Program —",
    regionLabel: "Region", districtLabel: "District / City",
    schoolLabel: "School Number or Name", schoolPlaceholder: "For example: School No. 32 or Special School",
    nextBtn: "Proceed to Upload Documents",
    fileAttestat: "9th Grade Certificate", fileStudentId: "Student ID Card",
    fileFatherPassport: "Father's Passport", fileMotherPassport: "Mother's Passport",
    fileTip: "It is recommended to upload both sides of documents in one file. File size should not exceed 5MB.",
    backBtn: "Back", loadingText: "Uploading...", submitBtn: "Confirm Application",
    consentText: 'By clicking the "Confirm Application" button, you consent to the processing of personal data.',
    faqTitle: "Frequently Asked Questions",
    faqs: [
      { q: "Is the application submission completely free?", a: "Yes, submitting an online application and registering at the technicum is completely free." },
      { q: "Is dormitory accommodation provided?", a: "Yes, there is a modern dormitory available for students from remote districts." },
      { q: "When are the entrance exams?", a: "Selection exams will take place in the last ten days of August." }
    ],
    fileFormat: "In PDF, JPG or PNG format",
    fileUpdate: "Update file",
    fileUpload: "Upload",
    programs: [
      "Information Technology", "Economics & Accounting", "Construction & Architecture",
      "Electrical Engineering", "Automotive Engineering", "Medical Technologies",
      "Tourism & Hospitality", "Culinary Arts & Food"
    ],
    regions: {
      "Surxondaryo": [
        "Angor district", "Bandixon district", "Boysun district", "Denov district",
        "Jarqo'rg'on district", "Muzrabot district", "Oltinsoy district", "Qiziriq district",
        "Qumqo'rg'on district", "Sariosiyo district", "Sherobod district", "Sho'rchi district",
        "Termiz district", "Termiz city", "Uzun district"
      ],
      "Qashqadaryo": ["Qarshi city", "Kitob district", "Shahrisabz district", "Yakkabog' district"],
      "Samarqand": ["Samarqand city", "Urgut district", "Pastdarg'om district"],
      "Toshkent city": ["Chilonzor district", "Yunusobod district", "Mirzo Ulug'bek district"]
    }
  }
};

const FileInput = ({ label, fieldName, files, handleFileChange, tr }) => (
  <div className={`relative border-2 border-dashed rounded-3xl p-6 text-center transition-all ${
    files[fieldName]
    ? 'border-green-500 bg-green-50'
    : 'border-gray-200 hover:border-accent hover:bg-gray-50'
  }`}>
    <label className="cursor-pointer block">
      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-3 transition-colors ${
        files[fieldName] ? 'bg-green-500 text-white' : 'bg-accent/10 text-accent'
      }`}>
        {files[fieldName] ? <CheckCircle size={24} /> : <UploadCloud size={24} />}
      </div>
      <span className="text-sm font-bold text-gray-800 block mb-1">{label}</span>
      <p className="text-[10px] text-gray-400 font-medium truncate px-2">
        {files[fieldName] ? files[fieldName].name : tr.fileFormat}
      </p>
      <input 
        type="file" 
        className="hidden" 
        accept=".pdf,image/*"
        onChange={(e) => handleFileChange(e, fieldName)}
      />
      <div className={`mt-4 inline-block px-4 py-2 text-xs rounded-xl font-bold transition-all ${
        files[fieldName]
        ? 'bg-green-100 text-green-700'
        : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-100'
      }`}>
        {files[fieldName] ? tr.fileUpdate : tr.fileUpload}
      </div>
    </label>
  </div>
);

export default function AdmissionPage() {
  const { lang } = useTheme();
  const tr = admissionTr[lang] || admissionTr.uz;

  const [form, setForm] = useState({
    region: '', district: '', school: '',
    fullName: '', phone: '', additionalPhone: '', program: '',
    gender: '',
    attestatUrl: '', fatherPassportUrl: '', motherPassportUrl: '', studentIdUrl: ''
  });
  
  const [files, setFiles] = useState({
    attestat: null,
    fatherPassport: null,
    motherPassport: null,
    studentId: null
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [activeStep, setActiveStep] = useState(1);

  const handleFileChange = (e, fieldName) => {
    const file = e.target.files[0];
    if (file) {
      setFiles(prev => ({ ...prev, [fieldName]: file }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (!form.region || !form.district || !form.school || !form.fullName || !form.phone || !form.program || !form.gender) {
      setError(tr.errorRequired); 
      setActiveStep(1);
      return;
    }

    if (!files.attestat || !files.fatherPassport || !files.motherPassport || !files.studentId) {
      setError(tr.errorDocs);
      setActiveStep(2);
      return;
    }

    setLoading(true);
    try {
      const attestatUrlRes = await uploadFile(files.attestat);
      const fatherPassportUrlRes = await uploadFile(files.fatherPassport);
      const motherPassportUrlRes = await uploadFile(files.motherPassport);
      const studentIdUrlRes = await uploadFile(files.studentId);

      const applicationData = {
        ...form,
        attestatUrl: attestatUrlRes,
        fatherPassportUrl: fatherPassportUrlRes,
        motherPassportUrl: motherPassportUrlRes,
        studentIdUrl: studentIdUrlRes
      };

      await api.post('/admissions', applicationData);
      setSubmitted(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      console.error(err);
      setError(tr.errorSubmit);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Modern Hero Section */}
      <section className="bg-primary-900 text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent rounded-full -mr-48 -mt-48 blur-3xl"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center md:text-left">
          <nav className="flex items-center justify-center md:justify-start gap-2 text-sm text-blue-300 mb-6">
            <Link to="/" className="hover:text-white transition-colors">{tr.home}</Link>
            <ChevronRight size={14} />
            <span className="text-white font-medium">{tr.page}</span>
          </nav>
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6">
            {tr.heroTitle}<span className="text-accent">{tr.heroAccent}</span>
          </h1>
          <p className="text-blue-100 text-lg md:text-xl max-w-2xl leading-relaxed mx-auto md:mx-0">
            {tr.heroDesc}
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 pb-20 relative z-20">
        <div className="grid lg:grid-cols-3 gap-8">

          {/* Sidebar: Info & Steps */}
          <div className="lg:col-span-1 space-y-6">
            {/* Status Card */}
            <div className="bg-white rounded-[2.5rem] p-8 shadow-xl border border-gray-100 overflow-hidden relative">
              <div className="absolute top-0 right-0 w-24 h-24 bg-accent/5 rounded-bl-full"></div>
              <h2 className="text-xl font-bold text-primary-900 mb-6 flex items-center gap-2">
                <Info className="text-accent" /> {tr.infoTitle}
              </h2>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-green-50 text-green-600 flex items-center justify-center flex-shrink-0">
                    <Calendar size={20} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">{tr.dateLabel}</p>
                    <p className="text-sm font-bold text-gray-800">{tr.dateValue}</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0">
                    <UserCheck size={20} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">{tr.quotaLabel}</p>
                    <p className="text-sm font-bold text-gray-800">{tr.quotaValue}</p>
                  </div>
                </div>
              </div>
              <div className="mt-8 pt-8 border-t border-gray-50">
                <h3 className="font-bold text-gray-800 text-sm mb-4">{tr.docsRequiredTitle}</h3>
                <ul className="space-y-3">
                  {tr.docsRequiredList.map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-xs text-gray-500 font-medium">
                      <CheckCircle size={14} className="text-accent" /> {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Steps Visualizer */}
            <div className="bg-primary-900 rounded-[2.5rem] p-8 shadow-xl text-white">
              <h3 className="font-bold mb-6">{tr.stepsTitle}</h3>
              <div className="space-y-6">
                {tr.steps.map((s, idx) => {
                  const stepNum = idx + 1;
                  return (
                    <div key={stepNum} className={`flex gap-4 transition-opacity ${activeStep === stepNum ? 'opacity-100' : 'opacity-40'}`}>
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${activeStep === stepNum ? 'bg-accent text-white' : 'bg-white/10 text-white'}`}>
                        {stepNum}
                      </div>
                      <div>
                        <p className="text-sm font-bold">{s.t}</p>
                        <p className="text-[10px] text-blue-300">{s.d}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Main Application Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-[3rem] p-8 md:p-12 shadow-2xl border border-gray-100 min-h-[600px] flex flex-col">
              {submitted ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center py-10">
                  <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-8 animate-bounce">
                    <ShieldCheck size={48} className="text-green-500" />
                  </div>
                  <h2 className="text-3xl font-extrabold text-gray-800 mb-4">{tr.successTitle}</h2>
                  <p className="text-gray-500 max-w-md mx-auto mb-10 leading-relaxed">
                    {tr.successDesc}
                  </p>
                  <div className="flex flex-wrap justify-center gap-4">
                    <Link to="/" className="bg-primary-900 text-white px-10 py-4 rounded-2xl font-bold shadow-lg active:scale-95 transition-all">
                      {tr.homeBtn}
                    </Link>
                    <button
                      onClick={() => {
                        setSubmitted(false);
                        setActiveStep(1);
                        setForm({ region: '', district: '', school: '', fullName: '', phone: '', additionalPhone: '', program: '', gender: '', attestatUrl: '', fatherPassportUrl: '', motherPassportUrl: '', studentIdUrl: '' });
                        setFiles({ attestat: null, fatherPassport: null, motherPassport: null, studentId: null });
                      }}
                      className="bg-gray-100 text-gray-700 px-10 py-4 rounded-2xl font-bold hover:bg-gray-200 transition-all active:scale-95"
                    >
                      {tr.newAppBtn}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col h-full">
                  <div className="mb-10">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="bg-accent/10 text-accent-dark px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-widest">{tr.badge}</span>
                    </div>
                    <h2 className="text-3xl font-extrabold text-primary-900">{tr.formTitle}</h2>
                    <p className="text-gray-400 text-sm mt-2">{tr.formDesc}</p>
                  </div>

                  {error && (
                    <div className="flex items-center gap-3 bg-red-50 border border-red-100 text-red-600 rounded-2xl px-6 py-4 mb-8 text-sm font-bold animate-shake">
                      <AlertCircle size={20} /> {error}
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="flex-1 flex flex-col">
                    
                    {/* Step 1: Personal & School */}
                    {activeStep === 1 && (
                      <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-300">
                        <div className="grid md:grid-cols-2 gap-6">
                          <div className="md:col-span-2">
                            <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">{tr.fullNameLabel} <span className="text-accent">*</span></label>
                            <input
                              type="text"
                              placeholder={tr.fullNamePlaceholder}
                              value={form.fullName}
                              onChange={e => setForm({ ...form, fullName: e.target.value })}
                              className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-accent outline-none font-medium text-gray-800 transition-all"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">{tr.phoneLabel} <span className="text-accent">*</span></label>
                            <input
                              type="tel"
                              placeholder="+998"
                              value={form.phone}
                              onChange={e => setForm({ ...form, phone: e.target.value })}
                              className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-accent outline-none font-medium text-gray-800 transition-all"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">{tr.genderLabel} <span className="text-accent">*</span></label>
                            <select
                              value={form.gender}
                              onChange={e => setForm({ ...form, gender: e.target.value })}
                              className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-accent outline-none font-medium text-gray-800 transition-all appearance-none cursor-pointer"
                            >
                              <option value="">{tr.selectPlaceholder}</option>
                              <option value="Erkak">{tr.genderMale}</option>
                              <option value="Ayol">{tr.genderFemale}</option>
                            </select>
                          </div>
                          <div className="md:col-span-2">
                            <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">{tr.programLabel} <span className="text-accent">*</span></label>
                            <select
                              value={form.program}
                              onChange={e => setForm({ ...form, program: e.target.value })}
                              className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-accent outline-none font-medium text-gray-800 transition-all appearance-none cursor-pointer"
                            >
                              <option value="">{tr.programPlaceholder}</option>
                              {tr.programs.map(p => <option key={p} value={p}>{p}</option>)}
                            </select>
                          </div>
                          <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">{tr.regionLabel} <span className="text-accent">*</span></label>
                            <select
                              className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-accent outline-none font-medium text-gray-800 transition-all cursor-pointer"
                              value={form.region}
                              onChange={e => setForm({ ...form, region: e.target.value, district: '' })}
                            >
                              <option value="">{tr.selectPlaceholder}</option>
                              {Object.keys(tr.regions).map(region => (
                                <option key={region} value={region}>{region}</option>
                              ))}
                            </select>
                          </div>
                          <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">{tr.districtLabel} <span className="text-accent">*</span></label>
                            <select
                              className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-accent outline-none font-medium text-gray-800 transition-all cursor-pointer"
                              value={form.district}
                              onChange={e => setForm({ ...form, district: e.target.value })}
                              disabled={!form.region}
                            >
                              <option value="">{tr.selectPlaceholder}</option>
                              {form.region && tr.regions[form.region]?.map(district => (
                                <option key={district} value={district}>{district}</option>
                              ))}
                            </select>
                          </div>
                          <div className="md:col-span-2">
                            <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">{tr.schoolLabel} <span className="text-accent">*</span></label>
                            <div className="relative">
                              <MapPin className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                              <input
                                type="text"
                                placeholder={tr.schoolPlaceholder}
                                value={form.school}
                                onChange={e => setForm({ ...form, school: e.target.value })}
                                className="w-full pl-14 pr-6 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-accent outline-none font-medium text-gray-800 transition-all"
                              />
                            </div>
                          </div>
                        </div>
                        <div className="pt-6">
                          <button
                            type="button"
                            onClick={() => setActiveStep(2)}
                            className="w-full bg-primary-900 text-white py-5 rounded-[2rem] font-bold shadow-xl flex items-center justify-center gap-3 hover:bg-primary-800 transition-all active:scale-95"
                          >
                            {tr.nextBtn} <ArrowRight size={20} />
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Step 2: Documents */}
                    {activeStep === 2 && (
                      <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-300">
                        <div className="grid sm:grid-cols-2 gap-4">
                           <FileInput label={tr.fileAttestat} fieldName="attestat" files={files} handleFileChange={handleFileChange} tr={tr} />
                           <FileInput label={tr.fileStudentId} fieldName="studentId" files={files} handleFileChange={handleFileChange} tr={tr} />
                           <FileInput label={tr.fileFatherPassport} fieldName="fatherPassport" files={files} handleFileChange={handleFileChange} tr={tr} />
                           <FileInput label={tr.fileMotherPassport} fieldName="motherPassport" files={files} handleFileChange={handleFileChange} tr={tr} />
                        </div>

                        <div className="bg-amber-50 p-6 rounded-[2rem] border border-amber-100 flex gap-4">
                          <AlertCircle className="text-amber-500 shrink-0" size={24} />
                          <p className="text-xs text-amber-800 leading-relaxed font-medium">
                            {tr.fileTip}
                          </p>
                        </div>

                        <div className="pt-6 grid grid-cols-2 gap-4">
                          <button
                            type="button"
                            onClick={() => setActiveStep(1)}
                            className="bg-gray-100 text-gray-700 py-5 rounded-[2rem] font-bold hover:bg-gray-200 transition-all active:scale-95"
                          >
                            {tr.backBtn}
                          </button>
                          <button
                            type="submit"
                            disabled={loading}
                            className="bg-accent text-white py-5 rounded-[2rem] font-bold shadow-xl shadow-accent/20 flex items-center justify-center gap-3 hover:bg-accent-dark transition-all disabled:opacity-50 active:scale-95"
                          >
                            {loading ? (
                              <>{tr.loadingText}</>
                            ) : (
                              <>{tr.submitBtn} <CheckCircle size={20} /></>
                            )}
                          </button>
                        </div>
                      </div>
                    )}

                    <div className="mt-8 text-center">
                      <p className="text-[10px] text-gray-400 font-medium">
                        {tr.consentText}
                      </p>
                    </div>
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Snippet for Admission */}
      <section className="bg-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-primary-900">{tr.faqTitle}</h2>
          </div>
          <div className="space-y-4">
            {tr.faqs.map((item, i) => (
              <div key={i} className="bg-gray-50 p-6 rounded-[2rem] border border-gray-100">
                <h4 className="font-bold text-gray-800 mb-2 flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-accent"></div> {item.q}
                </h4>
                <p className="text-sm text-gray-500 leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
