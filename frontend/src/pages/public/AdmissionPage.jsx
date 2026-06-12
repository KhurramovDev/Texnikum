import { useState } from 'react';
import { Link, ChevronRight, CheckCircle, FileText, Calendar, AlertCircle, UploadCloud } from 'lucide-react';
import api, { uploadFile } from '../../api/client';

const programOptions = [
  "Axborot texnologiyalari",
  "Iqtisodiyot va buxgalteriya",
  "Qurilish va arxitektura",
  "Elektr texnikasi",
  "Avtomobilsozlik",
  "Tibbiyot texnologiyalari",
  "Turizm va mehmonxona biznesi",
  "Pazandachilik va oziq-ovqat",
];

const regionsData = {
  "Surxondaryo": [
    "Angor tumani", "Bandixon tumani", "Boysun tumani", "Denov tumani",
    "Jarqo'rg'on tumani", "Muzrabot tumani", "Oltinsoy tumani", "Qiziriq tumani",
    "Qumqo'rg'on tumani", "Sariosiyo tumani", "Sherobod tumani", "Sho'rchi tumani",
    "Termiz tumani", "Termiz shahri", "Uzun tumani"
  ],
  "Qashqadaryo": ["Qarshi shahri", "Kitob tumani", "Shahrisabz tumani", "Yakkabog' tumani"],
  "Samarqand": ["Samarqand shahri", "Urgut tumani", "Pastdarg'om tumani"],
  "Toshkent shahri": ["Chilonzor tumani", "Yunusobod tumani", "Mirzo Ulug'bek tumani"],
};

export default function AdmissionPage() {
  const [form, setForm] = useState({
    region: '', district: '', school: '',
    fullName: '', phone: '', additionalPhone: '', program: '',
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

  const handleFileChange = (e, fieldName) => {
    const file = e.target.files[0];
    if (file) {
      setFiles(prev => ({ ...prev, [fieldName]: file }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (!form.region || !form.district || !form.school || !form.fullName || !form.phone || !form.program) {
      setError('Iltimos, barcha majburiy ma\'lumotlarni to\'ldiring.'); 
      return;
    }

    if (!files.attestat || !files.fatherPassport || !files.motherPassport || !files.studentId) {
      setError('Iltimos, barcha kerakli hujjatlarni yuklang (jumladan ota va ona pasportlarini).');
      return;
    }

    setLoading(true);
    try {
      // 1. Fayllarni navbatma-navbat yuklaymiz
      const attestatUrlRes = await uploadFile(files.attestat);
      const fatherPassportUrlRes = await uploadFile(files.fatherPassport);
      const motherPassportUrlRes = await uploadFile(files.motherPassport);
      const studentIdUrlRes = await uploadFile(files.studentId);

      // 2. Asosiy arizani yuboramiz
      const applicationData = {
        ...form,
        attestatUrl: attestatUrlRes,
        fatherPassportUrl: fatherPassportUrlRes,
        motherPassportUrl: motherPassportUrlRes,
        studentIdUrl: studentIdUrlRes
      };

      await api.post('/admissions', applicationData);
      setSubmitted(true);
    } catch (err) {
      console.error(err);
      setError('Arizani yuborishda xatolik yuz berdi. Qaytadan urinib ko\'ring.');
    } finally {
      setLoading(false);
    }
  };

  const FileInput = ({ label, fieldName }) => (
    <div className="border border-dashed border-gray-300 rounded-xl p-4 text-center hover:bg-gray-50 transition-colors">
      <label className="cursor-pointer block">
        <UploadCloud size={24} className="mx-auto text-primary-500 mb-2" />
        <span className="text-sm font-medium text-gray-700 block mb-1">{label}</span>
        <span className="text-xs text-gray-400 block mb-3">
          {files[fieldName] ? files[fieldName].name : "Faylni tanlang (PDF, JPG, PNG)"}
        </span>
        <input 
          type="file" 
          className="hidden" 
          accept=".pdf,image/*"
          onChange={(e) => handleFileChange(e, fieldName)}
        />
        <div className="inline-block px-4 py-1.5 bg-white border border-gray-200 text-gray-700 text-xs rounded-lg font-medium hover:bg-gray-100">
          {files[fieldName] ? "Boshqa fayl tanlash" : "Fayl yuklash"}
        </div>
      </label>
    </div>
  );

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-900 to-blue-800 text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-sm text-blue-300 mb-5">
            <Link to="/" className="hover:text-white">Bosh sahifa</Link>
            <ChevronRight size={14} />
            <span className="text-white">Qabul</span>
          </nav>
          <h1 className="text-3xl md:text-5xl font-bold mb-3">Qabul 2024–2025</h1>
          <p className="text-blue-200 text-lg max-w-xl">
            Bizning texnikumga hujjat topshiring va kasbiy ta'lim yo'lingizni boshlang.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left: Info */}
          <div className="lg:col-span-1 space-y-6">
            <div className="card p-6 border border-primary-100 bg-primary-50">
              <h2 className="font-bold text-primary-900 mb-2">Muhim Eslatma</h2>
              <p className="text-sm text-primary-800">
                Arizangiz qabul qilinishi uchun barcha hujjatlarni sifatli skaner qilib yoki rasmga olib yuklashingiz shart. 
                Noto'g'ri hujjat yuklansa arizangiz rad etiladi.
              </p>
            </div>
            {/* Rules */}
            <div className="card p-6">
              <h2 className="font-bold text-gray-800 mb-3">Qabul qoidalari</h2>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• O'rta ta'lim bitiruvchilari qabul qilinadi</li>
                <li>• Yoshi 16 dan 35 gacha</li>
                <li>• Testlar o'zbek tilida o'tkaziladi</li>
                <li>• Davlat granti va to'lov kontrakt bor</li>
                <li>• Yotoqxona imkoniyati mavjud</li>
              </ul>
            </div>
          </div>

          {/* Right: Form */}
          <div className="lg:col-span-2" id="form">
            <div className="card p-8">
              {submitted ? (
                <div className="py-12 text-center">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5">
                    <CheckCircle size={40} className="text-green-500" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800 mb-2">Ariza yuborildi!</h2>
                  <p className="text-gray-500 mb-6">
                    Hujjatlaringiz qabul qilindi. Tez orada ma'lumotlarni tekshirib chiqamiz va siz bilan bog'lanamiz.
                  </p>
                  <button
                    onClick={() => { 
                      setSubmitted(false); 
                      setForm({ region: '', district: '', school: '', fullName: '', phone: '', additionalPhone: '', program: '', attestatUrl: '', fatherPassportUrl: '', motherPassportUrl: '', studentIdUrl: '' });
                      setFiles({ attestat: null, fatherPassport: null, motherPassport: null, studentId: null });
                    }}
                    className="btn-outline"
                  >
                    Yangi ariza topshirish
                  </button>
                </div>
              ) : (
                <>
                  <h2 className="text-xl font-bold text-gray-800 mb-1">Onlayn ariza topshirish</h2>
                  <p className="text-gray-500 text-sm mb-6">Barcha bosqichlarni to'ldiring va hujjatlarni yuklang</p>

                  {error && (
                    <div className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-700 rounded-lg px-4 py-3 mb-5 text-sm font-medium">
                      <AlertCircle size={15} /> {error}
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-6">
                    
                    {/* Bosqich 1: Hudud */}
                    <div className="bg-gray-50 p-5 rounded-xl border border-gray-100">
                      <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
                        <span className="w-6 h-6 rounded-full bg-primary-100 text-primary-800 flex items-center justify-center text-xs">1</span> 
                        Hudud va Maktab
                      </h3>
                      <div className="grid sm:grid-cols-2 gap-4 mb-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1.5">Viloyat <span className="text-red-500">*</span></label>
                          <select 
                            className="input-field bg-white"
                            value={form.region}
                            onChange={e => setForm({ ...form, region: e.target.value, district: '' })}
                          >
                            <option value="">— viloyatni tanlang —</option>
                            {Object.keys(regionsData).map(region => (
                              <option key={region} value={region}>{region}</option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1.5">Tuman / Shahar <span className="text-red-500">*</span></label>
                          <select 
                            className="input-field bg-white"
                            value={form.district}
                            onChange={e => setForm({ ...form, district: e.target.value })}
                            disabled={!form.region}
                          >
                            <option value="">— tumanni tanlang —</option>
                            {form.region && regionsData[form.region]?.map(district => (
                              <option key={district} value={district}>{district}</option>
                            ))}
                          </select>
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Maktab (raqami yoki nomi) <span className="text-red-500">*</span></label>
                        <input
                          type="text"
                          placeholder="Masalan: 32-IDUM"
                          value={form.school}
                          onChange={e => setForm({ ...form, school: e.target.value })}
                          className="input-field bg-white"
                        />
                      </div>
                    </div>

                    {/* Bosqich 2: Shaxsiy */}
                    <div className="bg-gray-50 p-5 rounded-xl border border-gray-100">
                      <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
                        <span className="w-6 h-6 rounded-full bg-primary-100 text-primary-800 flex items-center justify-center text-xs">2</span> 
                        Shaxsiy Ma'lumotlar
                      </h3>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1.5">
                            O'quvchining to'liq ismi (F.I.SH) <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="text"
                            placeholder="Familiya Ism Otasining ismi"
                            value={form.fullName}
                            onChange={e => setForm({ ...form, fullName: e.target.value })}
                            className="input-field bg-white"
                          />
                        </div>
                        <div className="grid sm:grid-cols-3 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">Asosiy Telefon <span className="text-red-500">*</span></label>
                            <input
                              type="tel"
                              placeholder="+998 90 000 00 00"
                              value={form.phone}
                              onChange={e => setForm({ ...form, phone: e.target.value })}
                              className="input-field bg-white"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">Qo'shimcha Telefon</label>
                            <input
                              type="tel"
                              placeholder="+998 90 000 00 00"
                              value={form.additionalPhone}
                              onChange={e => setForm({ ...form, additionalPhone: e.target.value })}
                              className="input-field bg-white"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">Tanlangan Yo'nalish <span className="text-red-500">*</span></label>
                            <select
                              value={form.program}
                              onChange={e => setForm({ ...form, program: e.target.value })}
                              className="input-field bg-white"
                            >
                              <option value="">— tanlang —</option>
                              {programOptions.map(p => <option key={p} value={p}>{p}</option>)}
                            </select>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Bosqich 3: Hujjatlar */}
                    <div className="bg-gray-50 p-5 rounded-xl border border-gray-100">
                      <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
                        <span className="w-6 h-6 rounded-full bg-primary-100 text-primary-800 flex items-center justify-center text-xs">3</span> 
                        Kerakli Hujjatlar yuklash
                      </h3>
                      <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
                         <FileInput label="9-sinf Attestati" fieldName="attestat" />
                         <FileInput label="O'quvchi Guvohnomasi / ID" fieldName="studentId" />
                         <FileInput label="Ota Pasporti" fieldName="fatherPassport" />
                         <FileInput label="Ona Pasporti" fieldName="motherPassport" />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="btn-primary w-full py-3 text-base disabled:opacity-60"
                    >
                      {loading ? 'Fayllar yuklanib ariza yuborilmoqda...' : 'Hujjatlarni Yuborish'}
                    </button>
                    <p className="text-gray-400 text-xs text-center">
                      * bilan belgilangan qismlarni to'ldirish majburiy
                    </p>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
