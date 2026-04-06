import React, { useState } from 'react';

// ==========================================
// 🎓 TEACHER SETTINGS
// ==========================================
const TEST_LEVEL = 'Pre-intermediate';
const TEST_UNIT = '11';

const GOOGLE_WEBHOOK_URL = 'https://script.google.com/macros/s/AKfycbwcWwsVVKGA8m8yRP8HKfVFTjMRwl65Q0864wD0ViGKmxosQUT0iyPHMTnsbQO_hohg/exec';

// ==========================================

interface IconProps { className?: string; }
const IconBookOpen = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>;

const IconCheckCircle = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>;

const IconXCircle = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>;

const IconRotateCcw = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>;

interface Question { id: string; text: string[]; options: string[]; correct: number; explanation: string; }
interface Section { id: string; title: string; instructions: string; questions: Question[]; }

const testData: { sections: Section[] } = {
  sections: [
    {
      id: 'grammar',
      title: 'GRAMMAR',
      instructions: 'Tick (✓) A, B, or C to complete the sentences.',
      questions: [
        { id: 'g1', text: ['1. Take a sandwich because you _____ get hungry.'], options: ['might', 'might not', 'should'], correct: 0, explanation: '"Might" correctly expresses a future possibility. "Might not" would contradict taking a sandwich, and "should" is used for advice, not predicting a possibility.' },
        { id: 'g2', text: ['2. You might _____ like the film. It’s very long.'], options: ['to not', 'not to', 'not'], correct: 2, explanation: '"Might" is a modal verb, so its negative form is simply "might not" followed by the base verb. We do not use "to" with modal verbs.' },
        { id: 'g3', text: ['3. He _____ play football when he was young.'], options: ['used to', 'use to', 'used'], correct: 0, explanation: '"Used to" correctly describes a past habit or state that is no longer true. "Use to" is only correct in questions and negatives with "did".' },
        { id: 'g4', text: ['4. I _____ like public speaking. Now I love it.'], options: ['don’t use to', 'didn’t use to', 'didn’t used to'], correct: 1, explanation: 'The negative form of "used to" is "didn\'t use to". Because "didn\'t" carries the past tense, "use" drops the "d".' },
        { id: 'g5', text: ['5. A I wouldn’t like to be famous.', 'B Neither _____ .'], options: ['do I', 'would I', 'am I'], correct: 1, explanation: 'To agree with a negative statement, we use "Neither + auxiliary + subject". Because the first speaker used "wouldn\'t", the reply must use "would".' },
        { id: 'g6', text: ['6. We _____ buy an electric car. We can’t decide.'], options: ['might', 'aren’t', 'mustn’t'], correct: 0, explanation: '"Might" perfectly captures the uncertainty implied by "We can\'t decide". "Aren\'t" is grammatically incomplete, and "mustn\'t" means forbidden.' },
        { id: 'g7', text: ['7. A I love Indian food.', 'B _____. It’s delicious.'], options: ['So do I', 'So I do', 'Neither do I'], correct: 0, explanation: 'To agree with a positive present simple statement, we use "So do I". "So I do" is the wrong word order, and "Neither" is for negative statements.' },
        { id: 'g8', text: ['8. We aren’t sure, but we _____ go away this weekend.'], options: ['might to', 'will', 'might'], correct: 2, explanation: '"Might" expresses the uncertainty mentioned in "We aren\'t sure". Modal verbs are never followed by "to", and "will" would express certainty.' },
        { id: 'g9', text: ['9. She _____ at home. Her car isn’t there.'], options: ['may not be', 'may not to be', 'might to be'], correct: 0, explanation: '"May not be" correctly expresses a negative deduction or possibility. Modal verbs like "may" and "might" are never followed by "to".' },
        { id: 'g10', text: ['10. A I used to do a lot more exercise when I was younger.', 'B So _____ I.'], options: ['am', 'was', 'did'], correct: 2, explanation: '"Used to" behaves like a past simple verb, so we use the auxiliary "did" to agree with it: "So did I".' },
        { id: 'g11', text: ['11. A I can’t play the piano.', 'B Neither _____ I.'], options: ['do', 'can', 'can’t'], correct: 1, explanation: 'To agree with a negative statement using "can\'t", we use "Neither can I". "Neither" already carries the negative meaning, so we use the positive auxiliary "can".' },
        { id: 'g12', text: ['12. What time do you _____ go to work?'], options: ['usually', 'use to', 'used'], correct: 0, explanation: 'For present habits, we use adverbs of frequency like "usually" + the present simple. "Used to" is only for past habits.' },
        { id: 'g13', text: ['13. Did you use _____ glasses?'], options: ['wore', 'to wear', 'wear'], correct: 1, explanation: 'The structure is "did you use to" + base verb. The "to" is a required part of the "used to" expression.' },
        { id: 'g14', text: ['14. A I don’t like horror films.', 'B _____ do I. They’re awful.'], options: ['Neither', 'So', 'Also'], correct: 0, explanation: '"Neither" is used to agree with a negative statement ("I don\'t like"). "So" is only used to agree with positive statements.' },
        { id: 'g15', text: ['15. A Did they use to be married?', 'B Yes, they _____.'], options: ['are', 'did', 'was'], correct: 1, explanation: 'The question starts with the past auxiliary "Did", so the short answer must match it: "Yes, they did".' },
        { id: 'g16', text: ['16. A I’m looking forward to this.', 'B So _____.'], options: ['do I', 'am I', 'did I'], correct: 1, explanation: 'The first speaker uses the present continuous ("I\'m looking"), which uses the auxiliary verb "am". The agreement must match: "So am I".' },
        { id: 'g17', text: ['17. A I’m not very warm.', 'B Neither _____.'], options: ['I’m', 'am I', 'I am'], correct: 1, explanation: 'To agree with a negative statement using the verb "to be", we use "Neither + am + I". Inversion is required after "Neither".' },
        { id: 'g18', text: ['18. When did you _____ to know Alex?'], options: ['used', 'were', 'use'], correct: 2, explanation: 'In a question, the past tense is carried by the auxiliary "did", so the main verb must be the base form "use to". "Used to" is incorrect here.' },
        { id: 'g19', text: ['19. Janetta isn’t answering her phone. She _____ be busy.'], options: ['can', 'would', 'might'], correct: 2, explanation: '"Might" correctly expresses a logical possibility or deduction based on the evidence. "Can" is not usually used for affirmative deductions.' },
        { id: 'g20', text: ['20. A I’ve seen that film.', 'B So _____ I. I saw it last week.'], options: ['had', 'did', 'have'], correct: 2, explanation: 'The first speaker uses the present perfect ("I\'ve seen" = I have seen). The agreement must use the same auxiliary: "So have I".' }
      ]
    },
    {
      id: 'vocabulary',
      title: 'VOCABULARY',
      instructions: 'a Tick (✓) the correct school subject, A, B, or C.\nb Tick (✓) A, B, or C to form the correct noun.\nc Tick (✓) A, B, or C to complete the sentences.',
      questions: [
        { id: 'v1', text: ['1. Abraham Lincoln was a US president.'], options: ['geography', 'history', 'maths'], correct: 1, explanation: 'Information about past presidents is studied in "history". Geography is about places, and maths is about numbers.' },
        { id: 'v2', text: ['2. The capital of Norway is Oslo.'], options: ['geography', 'history', 'maths'], correct: 0, explanation: 'Information about countries, capital cities, and maps is the focus of "geography".' },
        { id: 'v3', text: ['3. Shakespeare wrote, ‘To be or not to be …’'], options: ['technology', 'science', 'literature'], correct: 2, explanation: 'The study of plays, poems, and famous writers like Shakespeare falls under "literature".' },
        { id: 'v4', text: ['4. 32 – 27 = 5'], options: ['geography', 'history', 'maths'], correct: 2, explanation: 'Calculations and numbers belong to the subject of "maths" (mathematics).' },
        { id: 'v5', text: ['5. There is oxygen and nitrogen in the air.'], options: ['science', 'technology', 'geography'], correct: 0, explanation: 'The study of elements, gases, and the natural world is part of "science" (specifically chemistry/physics).' },
        { id: 'v6', text: ['6. cho_____'], options: ['-se', '-ise', '-ice'], correct: 2, explanation: 'The noun form of the verb "choose" is "choice". The other endings do not create valid English nouns from this root.' },
        { id: 'v7', text: ['7. op_____'], options: ['-sion', '-tion', '-ted'], correct: 1, explanation: 'The noun form relating to options or operating is "option". "Opcion" or "opsion" are not valid spellings.' },
        { id: 'v8', text: ['8. d_____'], options: ['-yed', '-eath', '-ied'], correct: 1, explanation: 'The noun form of the verb "die" is "death". The other endings create verb forms (dyed, died).' },
        { id: 'v9', text: ['9. succ_____'], options: ['-asion', '-essness', '-ess'], correct: 2, explanation: 'The noun form is "success". While "successfulness" exists, "-ess" is the primary noun ending here.' },
        { id: 'v10', text: ['10. organiz_____'], options: ['-asion', '-ation', '-ate'], correct: 1, explanation: 'The noun form of the verb "organize" is "organization". The "-ation" suffix is very common for making nouns from verbs.' },
        { id: 'v11', text: ['11. educ_____'], options: ['-asion', '-ation', '-ate'], correct: 1, explanation: 'The noun form of the verb "educate" is "education", using the standard "-ation" suffix.' },
        { id: 'v12', text: ['12. inform_____'], options: ['-asion', '-ent', '-ation'], correct: 2, explanation: 'The noun form of the verb "inform" is "information".' },
        { id: 'v13', text: ['13. confus_____'], options: ['-ion', '-ement', '-ation'], correct: 0, explanation: 'The noun form of the verb "confuse" is "confusion". We drop the \'e\' and add "-ion".' },
        { id: 'v14', text: ['14. invit_____'], options: ['-esion', '-ation', '-ision'], correct: 1, explanation: 'The noun form of the verb "invite" is "invitation".' },
        { id: 'v15', text: ['15. elect_____'], options: ['-ion', '-ision', '-icion'], correct: 0, explanation: 'The noun form of the verb "elect" is "election".' },
        { id: 'v16', text: ['16. Can you tell the _____ between Moya and Maeve?'], options: ['different', 'difference', 'differently'], correct: 1, explanation: '"Difference" is the noun form required after the article "the". "Different" is an adjective, and "differently" is an adverb.' },
        { id: 'v17', text: ['17. Your bag’s exactly the same _____ mine.'], options: ['as', 'of', 'with'], correct: 0, explanation: 'The fixed phrase for comparing identical things is "the same as". We do not say "the same with" or "the same of".' },
        { id: 'v18', text: ['18. Carol looks _____ her mother. They’re identical.'], options: ['after', 'for', 'like'], correct: 2, explanation: 'The phrase "looks like" means to have a similar physical appearance. "Looks after" means to care for someone.' },
        { id: 'v19', text: ['19. His new film is quite _____ to the last one.'], options: ['the same', 'the similar', 'similar'], correct: 2, explanation: 'The adjective "similar" is followed by the preposition "to". We say "similar to", but "the same as".' },
        { id: 'v20', text: ['20. Martin and John _____ have red hair.'], options: ['neither', 'both', 'all'], correct: 1, explanation: '"Both" refers to exactly two people or things sharing a characteristic. "All" is for three or more, and "neither" would mean they don\'t have red hair.' }
      ]
    },
    {
      id: 'pronunciation',
      title: 'PRONUNCIATION',
      instructions: 'a Which word has a different sound? Tick (✓) A, B, or C.\nb Which word has the correct sound? Tick (✓) A, B, or C.',
      questions: [
        { id: 'p1', text: ['1. Which word has a different sound?'], options: ['n<b>ei</b>ther', 'athl<b>e</b>tics', 'b<b>o</b>th'], correct: 0, explanation: '"Neither" typically uses a long /aɪ/ or /iː/ vowel sound. "Athletics" uses the soft "th" /θ/, and "both" uses the soft "th" /θ/, but "neither" uses the hard, voiced "th" /ð/.' },
        { id: 'p2', text: ['2. Which word has a different sound?'], options: ['<b>s</b>cience', 'phy<b>s</b>ics', '<b>c</b>oincidence'], correct: 1, explanation: '"Physics" uses a /z/ sound for the \'s\'. Both "science" and "coincidence" use the soft /s/ sound.' },
        { id: 'p3', text: ['3. Which word has a different sound?'], options: ['coin<b>c</b>idence', 'li<b>t</b>erature', 'iden<b>t</b>ical'], correct: 1, explanation: 'The \'t\' in "literature" is pronounced with a /tʃ/ (ch) sound. "Coincidence" and "identical" use clean /s/ and /t/ sounds respectively.' },
        { id: 'p4', text: ['4. Which word has a different sound?'], options: ['ma<b>th</b>s', 'bro<b>th</b>er', 'toge<b>th</b>er'], correct: 0, explanation: '"Maths" uses the voiceless /θ/ sound for "th". "Brother" and "together" both use the voiced /ð/ sound.' },
        { id: 'p5', text: ['5. Which word has a different sound?'], options: ['<b>ch</b>aracter', 'te<b>chn</b>ician', 'tea<b>ch</b>er'], correct: 2, explanation: '"Teacher" uses the /tʃ/ (ch) sound. "Character" and "technician" both pronounce the "ch" as a hard /k/.' },
        { id: 'p6', text: ['6. Which word has the sound /ɪə/ (as in "ear")?'], options: ['bear', 'near', 'were'], correct: 1, explanation: '"Near" contains the /ɪə/ diphthong. "Bear" has the /eə/ sound, and "were" has the /ɜː/ sound.' },
        { id: 'p7', text: ['7. Which word has the sound /aɪ/ (as in "eye")?'], options: ['might', 'education', 'meet'], correct: 0, explanation: '"Might" contains the /aɪ/ diphthong. "Education" and "meet" use different vowel sounds.' },
        { id: 'p8', text: ['8. Which word has the sound /eɪ/ (as in "say")?'], options: ['decide', 'afraid', 'car'], correct: 1, explanation: '"Afraid" contains the /eɪ/ diphthong. "Decide" has an /aɪ/ sound, and "car" has an /ɑː/ sound.' },
        { id: 'p9', text: ['9. Which word has the sound /aɪ/ (as in "eye")?'], options: ['idea', 'here', 'hair'], correct: 0, explanation: 'The first syllable of "idea" contains the /aɪ/ diphthong. "Here" has /ɪə/ and "hair" has /eə/.' },
        { id: 'p10', text: ['10. Which word has the sound /eɪ/ (as in "say")?'], options: ['famous', 'sound', 'know'], correct: 0, explanation: 'The first syllable of "famous" contains the /eɪ/ diphthong. "Sound" has /aʊ/ and "know" has /əʊ/.' }
      ]
    }
  ]
};

export default function App() {
  const [view, setView] = useState('start');
  const [student, setStudent] = useState({ name: '', class: '' });
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<string | null>(null);

  const totalQuestions = testData.sections.reduce((acc, s) => acc + s.questions.length, 0);

  const handleStart = (e: React.FormEvent) => {
    e.preventDefault();
    if (student.name.trim()) { setView('test'); window.scrollTo(0, 0); }
  };

  const calculateScore = () => {
    let score = 0;
    testData.sections.forEach(s => s.questions.forEach(q => { if (answers[q.id] === q.correct) score++; }));
    return score;
  };

  const handleFinishTest = async () => {
    const scoreVal = calculateScore();
    const detailsArray = testData.sections.flatMap(section =>
      section.questions.map(q => {
        const studentAns = answers[q.id];
        const choice = studentAns !== undefined ? ['A','B','C'][studentAns] : 'Blank';
        return studentAns === q.correct ? '✓' : `X(${choice})`;
      })
    );

    if (GOOGLE_WEBHOOK_URL) {
      setIsSubmitting(true);
      const formData = new FormData();
      formData.append('name', student.name);
      formData.append('className', student.class || 'N/A');
      formData.append('level', TEST_LEVEL);
      formData.append('unit', TEST_UNIT);
      formData.append('score', String(scoreVal));
      formData.append('total', String(totalQuestions));
      formData.append('percentage', ((scoreVal / totalQuestions) * 100).toFixed(0) + '%');
      formData.append('details', JSON.stringify(detailsArray));

      try {
        await fetch(GOOGLE_WEBHOOK_URL, { method: 'POST', mode: 'no-cors', body: formData });
        setSubmitStatus('success');
      } catch (e) { setSubmitStatus('error'); }
      setIsSubmitting(false);
    }
    setView('results');
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-slate-100 font-sans pb-20 text-slate-800 selection:bg-indigo-200">
      <header className="bg-indigo-700 text-white shadow-md sticky top-0 z-50 p-6">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3 w-full sm:w-auto justify-center sm:justify-start">
            <IconBookOpen className="w-8 h-8 text-indigo-200" />
            <h1 className="text-2xl font-bold tracking-tight">English File <span className="font-light lowercase">{TEST_LEVEL}</span></h1>
          </div>
          {view === 'test' && <div className="bg-indigo-800/50 py-2 px-4 rounded-full text-sm self-center">Progress: {Object.keys(answers).length} / {totalQuestions}</div>}
        </div>
      </header>

      <main className="max-w-3xl mx-auto p-4 mt-12 text-left">
        {view === 'start' && (
          <div className="bg-white p-10 rounded-2xl shadow-xl max-w-md mx-auto border border-slate-200 text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-2xl font-black mb-8 uppercase tracking-tight text-slate-800">QUICK TEST UNIT {TEST_UNIT}</h2>
            <form onSubmit={handleStart} className="space-y-6 text-left">
              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-2 px-1 uppercase tracking-wider">Student Name</label>
                <input placeholder="Enter name" className="w-full p-4 border-2 border-slate-100 rounded-xl focus:border-indigo-500 outline-none transition-all font-medium bg-slate-50" required onChange={e => setStudent({...student, name: e.target.value})} />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-2 px-1 uppercase tracking-wider">Class / Group</label>
                <input placeholder="e.g. Sonaca 3" className="w-full p-4 border-2 border-slate-100 rounded-xl focus:border-indigo-500 outline-none transition-all font-medium bg-slate-50" onChange={e => setStudent({...student, class: e.target.value})} />
              </div>
              <button className="w-full bg-indigo-600 text-white font-bold py-4 rounded-xl hover:bg-indigo-700 shadow-lg uppercase tracking-widest transition-all">Start Test</button>
            </form>
          </div>
        )}

        {view === 'test' && (
          <div className="space-y-6 animate-in fade-in duration-700">
            {testData.sections.map((section) => (
              <div key={section.id} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="bg-slate-50 border-b p-6 text-center border-slate-100">
                  <h3 className="text-xl font-bold text-indigo-950 uppercase tracking-widest">{section.title}</h3>
                  <p className="text-sm text-slate-400 italic mt-1 font-medium whitespace-pre-line">{section.instructions}</p>
                </div>
                <div className="divide-y divide-slate-50">
                  {section.questions.map((q) => (
                    <div key={q.id} className="p-6 hover:bg-slate-50/50 transition-colors">
                      <div className="font-medium text-slate-800 mb-4 text-left text-lg leading-relaxed [&_b]:font-black [&_b]:text-indigo-600">
                        {q.text.map((line, idx) => (
                          <p key={idx} dangerouslySetInnerHTML={{ __html: line }}></p>
                        ))}
                      </div>
                      <div className="space-y-3">
                        {q.options.map((option, optIndex) => (
                          <label key={optIndex} className={`flex items-center p-4 rounded-xl cursor-pointer border-2 transition-all ${answers[q.id] === optIndex ? 'border-indigo-500 bg-indigo-50 font-bold shadow-sm' : 'border-slate-100 hover:bg-slate-50'}`}>
                            <input type="radio" checked={answers[q.id] === optIndex} onChange={() => setAnswers(prev => ({ ...prev, [q.id]: optIndex }))} className="mr-4 w-5 h-5 accent-indigo-600 shadow-none border-0" />
                            <span className="font-semibold text-slate-400 mr-2 uppercase">{['A','B','C'][optIndex]}.</span>
                            <span className="text-slate-700 text-left [&_b]:font-black [&_b]:text-indigo-600" dangerouslySetInnerHTML={{ __html: option }}></span>
                          </label>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
            <button onClick={handleFinishTest} disabled={isSubmitting} className="w-full mt-8 bg-emerald-600 text-white font-black py-6 rounded-2xl shadow-lg hover:bg-emerald-700 uppercase tracking-widest flex justify-center items-center gap-3 transition-all transform active:scale-95 shadow-emerald-200">
              {isSubmitting ? 'Saving Results...' : 'Finish & Submit Test'}
            </button>
          </div>
        )}

        {view === 'results' && (
          <div className="max-w-3xl mx-auto space-y-8 animate-in zoom-in-95 duration-500 pb-20 text-center">
            <div className="bg-white p-12 rounded-[3rem] shadow-2xl border border-slate-100 relative">
              <div className="absolute top-0 left-0 w-full h-3 bg-indigo-600 rounded-t-[3rem]"></div>
              <h2 className="text-slate-400 font-bold uppercase tracking-widest text-xs">Final Result</h2>
              <div className="text-8xl font-black text-indigo-600 my-6 tracking-tighter">{calculateScore()} <span className="text-3xl text-slate-300">/ {totalQuestions}</span></div>
              <p className="text-2xl font-bold text-slate-700 tracking-tight uppercase border-b border-slate-100 pb-4 inline-block">{student.name}</p>
              {submitStatus === 'success' && <div className="mt-8 flex justify-center"><div className="bg-emerald-50 text-emerald-700 px-6 py-3 rounded-full font-bold flex items-center gap-2 border border-emerald-100 uppercase tracking-widest text-xs"><IconCheckCircle className="w-5 h-5" /> Saved to Gradebook</div></div>}
              <button onClick={() => window.location.reload()} className="mt-8 flex items-center gap-2 mx-auto text-indigo-600 font-bold hover:underline uppercase tracking-widest text-sm"><IconRotateCcw className="w-5 h-5" /> Restart Test</button>
            </div>

            <div className="bg-white rounded-3xl shadow-lg p-8 border border-slate-200 text-left">
              <h3 className="text-2xl font-black text-slate-800 border-b border-slate-100 pb-4 mb-8 uppercase text-center sm:text-left tracking-tight">Test Review</h3>
              <div className="space-y-12">
                {testData.sections.map((section) => (
                  <div key={section.id} className="space-y-6">
                    <h4 className="text-xl font-bold text-indigo-950 bg-indigo-50 inline-block px-4 py-1 rounded-lg uppercase tracking-wider">{section.title}</h4>
                    <div className="space-y-6">
                      {section.questions.map((q) => {
                        const studentAnswer = answers[q.id];
                        const isCorrect = studentAnswer === q.correct;
                        return (
                          <div key={q.id} className={`p-6 rounded-2xl border-2 ${isCorrect ? 'border-emerald-100 bg-emerald-50/20' : 'border-red-100 bg-red-50/20'}`}>
                            <div className="font-medium text-slate-800 mb-4 text-left [&_b]:font-black [&_b]:text-indigo-600">
                              {q.text.map((line, idx) => (
                                <p key={idx} dangerouslySetInnerHTML={{ __html: line }}></p>
                              ))}
                            </div>
                            <div className="space-y-2 mb-4">
                              {q.options.map((opt, i) => {
                                const isThisCorrect = i === q.correct;
                                const isThisSelected = i === studentAnswer;
                                let style = 'border-slate-100 text-slate-400 opacity-60';
                                if (isThisCorrect) style = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold shadow-sm scale-[1.02]';
                                else if (isThisSelected) style = 'bg-red-50 border-red-500 text-red-950 font-bold';
                                return (
                                  <div key={i} className={`p-4 rounded-xl border flex justify-between items-center transition-all ${style}`}>
                                    <span>
                                      <span className="mr-2 font-bold uppercase text-slate-400">{['A','B','C'][i]}.</span>
                                      <span className="[&_b]:font-black [&_b]:text-indigo-600" dangerouslySetInnerHTML={{ __html: opt }}></span>
                                    </span>
                                    {isThisCorrect && <IconCheckCircle className="w-6 h-6 text-emerald-600 flex-shrink-0" />}
                                    {isThisSelected && !isThisCorrect && <IconXCircle className="w-6 h-6 text-red-600 flex-shrink-0" />}
                                  </div>
                                );
                              })}
                            </div>
                            <div className="p-4 bg-white rounded-xl border border-slate-100 shadow-sm text-sm text-slate-700">
                              <span className="font-black text-indigo-950 uppercase text-xs tracking-widest border-b border-indigo-100 pb-1 mb-2 inline-block">Explanation:</span>
                              <p className="mt-1 text-slate-600 text-left italic font-medium leading-relaxed">{q.explanation}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}