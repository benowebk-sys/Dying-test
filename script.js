        const beboMessages = {
            intro: ["مرحبا اسمي بيبو جاهز لبدء الاختبار؟"],
            correct: [
                "عاش يا وحش! أداء أسطوري.", "الله ينور عليك، تركيزك في السما!", "ممتاز! كمل يا بطل بنفس الحماس.",
                "وحش! إجابة فنية مية مية.", "رائع، أنت فاهم اللعبة كويس جداً.", "برافو! إجابة أسطورية زي ما توقعت.",
                "عاش يا دحيح، مجهودك جبار.", "تسلم إيدك، إجابة مظبوطة بالملي.", "أحسنت! فخور بيك فعلاً يا وحش."
            ],
            wrong: [
                "غلط تماماً! ركز بقى عشان كدة كتير أوي!",
                "إيه العك ده؟ فوق كدة واقرأ السؤال كويس يا هندسة!",
                "إجابة كارثية! راجع معلوماتك فوراً كدة مينفعش!",
                "غلط! أنت بتهزر ولا إيه؟ ركز بقى شوية!"
            ],
             resultsAdvice: [
                "نتيجتك دى يسطا ولا درجة حرارة.",
                "منتا لو تبص على التلميحات وأنت بتحل مكنتش جبت درجات الحرارة دى.",
                "تعال اشرب شاي يسطا باللي أنت عامله ده.",
                "متزعلش مش مهم درجتك في الامتحان المهم الصحة والستر.",
                "هيجي شخص يحسسك إنك في كفة والكون كله في كفة وبعدين يسقفلك بالكفتين على وشك علشان النتيجة اللي أنت جايبها دى."
            ],
            resultsSuccess: [
                "ما شاء الله عليك يا بطل!",
                "هايل بجد عاش عليك، استمر.",
                "شيء جميل جداً عندك أحسن من كده كمان عاش عليك."
            ]
        };

        const quizData = [
            // --- TRUE / FALSE (1-61) ---
            { type: "TF", question: "The aim of preparatory wet processing is to prepare the fabric, so it can be dyed, printed, or finished without any faults.", translation: "الهدف من المعالجة الرطبة هو تحضير القماش للصباغة دون عيوب.", options: [{en: "True", ar: "صحيح"}, {en: "False", ar: "خطأ"}], correct: 0, hintEn: "Prep for dyeing.", hintAr: "تجهيز للصباغة." },
            { type: "TF", question: "Preparatory wet processing aims only to change the color of the fabric before dyeing.", translation: "تهدف المعالجة التحضيرية فقط لتغيير لون القماش قبل الصباغة.", options: [{en: "True", ar: "صحيح"}, {en: "False", ar: "خطأ"}], correct: 1, hintEn: "It aims to prepare.", hintAr: "تهدف للتجهيز." },
            { type: "TF", question: "Preparatory treatment is done to ensure the material does not get damaged during subsequent processes.", translation: "المعالجة تتم لضمان عدم تلف الخامة لاحقاً.", options: [{en: "True", ar: "صحيح"}, {en: "False", ar: "خطأ"}], correct: 0, hintEn: "Safety first.", hintAr: "الأمان أولاً." },
            { type: "TF", question: "During chemical preparation, the material should have a uniform ability to absorb dyes and chemicals.", translation: "يجب أن يكون للخامة قدرة موحدة على الامتصاص.", options: [{en: "True", ar: "صحيح"}, {en: "False", ar: "خطأ"}], correct: 0, hintEn: "Uniformity.", hintAr: "التجانس." },
            { type: "TF", question: "Complete removal of all impurities, including broken seeds, is not necessary during chemical preparation.", translation: "الإزالة الكاملة للشوائب ليست ضرورية.", options: [{en: "True", ar: "صحيح"}, {en: "False", ar: "خطأ"}], correct: 1, hintEn: "Remove seeds.", hintAr: "أزل البذور." },
            { type: "TF", question: "The prepared material should suffer minimum damage during chemical preparation.", translation: "يجب أن تتعرض الخامة لأقل قدر من التلف.", options: [{en: "True", ar: "صحيح"}, {en: "False", ar: "خطأ"}], correct: 0, hintEn: "Strength.", hintAr: "القوة." },
            { type: "TF", question: "Creases and wrinkles in the prepared materials are acceptable after preparation.", translation: "التجاعيد في الخامات مقبولة بعد التحضير.", options: [{en: "True", ar: "صحيح"}, {en: "False", ar: "خطأ"}], correct: 1, hintEn: "No wrinkles.", hintAr: "لا تجاعيد." },
            { type: "TF", question: "High whiteness value of the prepared materials is one of the goals of chemical preparation.", translation: "ارتفاع قيمة البياض هو أحد أهداف التحضير.", options: [{en: "True", ar: "صحيح"}, {en: "False", ar: "خطأ"}], correct: 0, hintEn: "Whiteness.", hintAr: "البياض." },
            { type: "TF", question: "Textile colouration is a very important operation in textile manufacture.", translation: "تلوين المنسوجات عملية مهمة جداً في التصنيع.", options: [{en: "True", ar: "صحيح"}, {en: "False", ar: "خطأ"}], correct: 0, hintEn: "Decoration.", hintAr: "التزيين." },
            { type: "TF", question: "The word 'printing' is derived from a Latin word meaning 'pressing.'", translation: "كلمة 'طباعة' مشتقة من كلمة تعني 'الضغط'.", options: [{en: "True", ar: "صحيح"}, {en: "False", ar: "خطأ"}], correct: 0, hintEn: "Latin origin.", hintAr: "أصل لاتيني." },
            { type: "TF", question: "The mechanism of printing is completely different from dyeing.", translation: "آلية الطباعة تختلف تماماً عن الصباغة.", options: [{en: "True", ar: "صحيح"}, {en: "False", ar: "خطأ"}], correct: 1, hintEn: "Shared goals.", hintAr: "أهداف مشتركة." },
            { type: "TF", question: "In dyeing, one or more colors are applied in selected parts of the fabric.", translation: "في الصباغة نطبق اللون في أجزاء مختارة.", options: [{en: "True", ar: "صحيح"}, {en: "False", ar: "خطأ"}], correct: 1, hintEn: "Dyeing is uniform.", hintAr: "الصباغة شاملة." },
            { type: "TF", question: "Printing is normally carried out at the fabric stage and sometimes at the garment stage.", translation: "تتم الطباعة في مرحلة القماش أو الملابس.", options: [{en: "True", ar: "صحيح"}, {en: "False", ar: "خطأ"}], correct: 0, hintEn: "Fabric stage.", hintAr: "مرحلة القماش." },
            { type: "TF", question: "In both dyed and printed fabrics, the colorant should be physically or chemically bonded with the textile fiber.", translation: "يجب أن يرتبط اللون بالألياف برباط قوي.", options: [{en: "True", ar: "صحيح"}, {en: "False", ar: "خطأ"}], correct: 0, hintEn: "Bonding.", hintAr: "الارتباط." },
            { type: "TF", question: "If the colorant comes out during washing, the dyed fabric will lose color from all or certain portions, making them lighter.", translation: "إذا خرجت الصبغة أثناء الغسيل سيفقد القماش لونه.", options: [{en: "True", ar: "صحيح"}, {en: "False", ar: "خطأ"}], correct: 0, hintEn: "Fading.", hintAr: "البهتان." },
            { type: "TF", question: "Uniform fading of color from the whole fabric is immediately noticeable to the naked eye.", translation: "البهتان الموحد يلاحظ فوراً بالعين.", options: [{en: "True", ar: "صحيح"}, {en: "False", ar: "خطأ"}], correct: 1, hintEn: "Need comparison.", hintAr: "يحتاج مقارنة." },
            { type: "TF", question: "Loss of color in printed fabrics can cause the design to lose prominence and may result in consumer rejection.", translation: "فقدان لون المطبوعات يفقد التصميم بروزه.", options: [{en: "True", ar: "صحيح"}, {en: "False", ar: "خطأ"}], correct: 0, hintEn: "Prominence.", hintAr: "البروز." },
            { type: "TF", question: "Color fading in printed materials does not affect the ground or non-design portions of the fabric.", translation: "بهتان لون المطبوع لا يؤثر على الأرضية.", options: [{en: "True", ar: "صحيح"}, {en: "False", ar: "خطأ"}], correct: 1, hintEn: "Staining occurs.", hintAr: "يحدث تلطيخ." },
            { type: "TF", question: "Dyeing is carried out by dipping textile materials in a large volume of dilute colorant solution.", translation: "تتم الصباغة بغمر الخامة في محلول مخفف.", options: [{en: "True", ar: "صحيح"}, {en: "False", ar: "خطأ"}], correct: 0, hintEn: "Dipping.", hintAr: "الغمر." },
            { type: "TF", question: "In printing, the flow of coloring liquids is restricted in selected portions by using thickeners like gums or emulsions.", translation: "في الطباعة نقيد تدفق السائل بالمثخنات.", options: [{en: "True", ar: "صحيح"}, {en: "False", ar: "خطأ"}], correct: 0, hintEn: "Thickeners.", hintAr: "المثخنات." },
            { type: "TF", question: "Thickeners are used in dyeing to increase the color penetration uniformly throughout the fabric.", translation: "تستخدم المثخنات في الصباغة لزيادة التغلغل.", options: [{en: "True", ar: "صحيح"}, {en: "False", ar: "خطأ"}], correct: 1, hintEn: "Printing use.", hintAr: "استخدام طباعة." },
            { type: "TF", question: "Colour has a significant influence on the decoration of our environment.", translation: "اللون له تأثير كبير على ديكور بيئتنا.", options: [{en: "True", ar: "صحيح"}, {en: "False", ar: "خطأ"}], correct: 0, hintEn: "Decoration.", hintAr: "الديكور." },
            { type: "TF", question: "Colour does not play a role in attracting potential customers to textile products.", translation: "اللون لا يلعب دوراً في جذب العملاء.", options: [{en: "True", ar: "صحيح"}, {en: "False", ar: "خطأ"}], correct: 1, hintEn: "Marketing.", hintAr: "التسويق." },
            { type: "TF", question: "Colour is an intrinsic property of an object.", translation: "اللون خاصية جوهرية للشيء نفسه.", options: [{en: "True", ar: "صحيح"}, {en: "False", ar: "خطأ"}], correct: 1, hintEn: "Perception.", hintAr: "مجرد إدراك." },
            { type: "TF", question: "Light is radiant energy capable of stimulating the eye and causing the sensation of vision.", translation: "الضوء طاقة تحفز العين وتسبب الرؤية.", options: [{en: "True", ar: "صحيح"}, {en: "False", ar: "خطأ"}], correct: 0, hintEn: "Energy.", hintAr: "طاقة." },
            { type: "TF", question: "Visible light wavelengths range from 380 to 770 nm.", translation: "طول موجة الضوء المرئي 380-770 نانومتر.", options: [{en: "True", ar: "صحيح"}, {en: "False", ar: "خطأ"}], correct: 0, hintEn: "Range.", hintAr: "المدى." },
            { type: "TF", question: "Ultraviolet radiation is immediately above the visible spectrum.", translation: "الأشعة فوق البنفسجية تقع مباشرة فوق الطيف.", options: [{en: "True", ar: "صحيح"}, {en: "False", ar: "خطأ"}], correct: 1, hintEn: "Below range.", hintAr: "تحت المدى." },
            { type: "TF", question: "Colour perception is produced when reflected light reaches the photoreceptive cones in the eye.", translation: "يحدث الإدراك عند وصول الضوء لمخاريط العين.", options: [{en: "True", ar: "صحيح"}, {en: "False", ar: "خطأ"}], correct: 0, hintEn: "Cones.", hintAr: "المخاريط." },
            { type: "TF", question: "Different wavelengths within the visible spectrum produce different colours.", translation: "الموجات المختلفة تنتج ألواناً مختلفة.", options: [{en: "True", ar: "صحيح"}, {en: "False", ar: "خطأ"}], correct: 0, hintEn: "Physics.", hintAr: "فيزياء." },
            { type: "TF", question: "Hue is the attribute of colour used to recognize it as predominantly red, green, blue, etc.", translation: "التدرج هو صفة اللون للتعرف عليه كأحمر أو أزرق.", options: [{en: "True", ar: "صحيح"}, {en: "False", ar: "خطأ"}], correct: 0, hintEn: "Naming.", hintAr: "التسمية." },
            { type: "TF", question: "Brightness is the converse of dullness in colour perception.", translation: "السطوع هو عكس البهتان.", options: [{en: "True", ar: "صحيح"}, {en: "False", ar: "خطأ"}], correct: 0, hintEn: "Opposite.", hintAr: "العكس." },
            { type: "TF", question: "Individual verbal descriptions of colour are precise and consistent among all dyers.", translation: "الأوصاف اللفظية الفردية دقيقة ومتسقة.", options: [{en: "True", ar: "صحيح"}, {en: "False", ar: "خطأ"}], correct: 1, hintEn: "Subjective.", hintAr: "غير موضوعية." },
            { type: "TF", question: "Albert Munsell developed a colour atlas to standardize colour description.", translation: "ألبرت مونسيل طور أطلساً للألوان.", options: [{en: "True", ar: "صحيح"}, {en: "False", ar: "خطأ"}], correct: 0, hintEn: "Atlas.", hintAr: "الأطلس." },
            { type: "TF", question: "The Munsell system defines colour using Hue, Value, and Chroma.", translation: "نظام مونسيل يستخدم التدرج والقيمة والكروما.", options: [{en: "True", ar: "صحيح"}, {en: "False", ar: "خطأ"}], correct: 0, hintEn: "Terms.", hintAr: "المصطلحات." },
            { type: "TF", question: "Pantone colour atlas has gained universal acceptance for colour specification.", translation: "أطلس بانتون نال قبولاً عالمياً.", options: [{en: "True", ar: "صحيح"}, {en: "False", ar: "خطأ"}], correct: 0, hintEn: "Industry.", hintAr: "الصناعة." },
            { type: "TF", question: "Instrumental colour systems were developed to rely on visual assessments only.", translation: "طورت الأنظمة الآلية للاعتماد على البصر فقط.", options: [{en: "True", ar: "صحيح"}, {en: "False", ar: "خطأ"}], correct: 1, hintEn: "Objective.", hintAr: "الموضوعية." },
            { type: "TF", question: "There are ten main classes of dyestuff for different fibre groups.", translation: "يوجد 10 فئات رئيسية للأصباغ.", options: [{en: "True", ar: "صحيح"}, {en: "False", ar: "خطأ"}], correct: 0, hintEn: "Standard classes.", hintAr: "الفئات القياسية." },
            { type: "TF", question: "Visual selection is the preferred method for colour matching over instrumental prediction.", translation: "الاختيار البصري هو الطريقة المفضلة للمطابقة.", options: [{en: "True", ar: "صحيح"}, {en: "False", ar: "خطأ"}], correct: 1, hintEn: "Accuracy.", hintAr: "الدقة." },
            { type: "TF", question: "Dyes within the same class always have identical application properties.", translation: "الأصباغ في نفس الفئة لها نفس الخصائص دائماً.", options: [{en: "True", ar: "صحيح"}, {en: "False", ar: "خطأ"}], correct: 1, hintEn: "Variation.", hintAr: "الاختلاف." },
            { type: "TF", question: "Metamerism occurs when a colour appears different under changes in light source.", translation: "الميتاميرزم هو ظهور اللون مختلفاً مع تغير الضوء.", options: [{en: "True", ar: "صحيح"}, {en: "False", ar: "خطأ"}], correct: 0, hintEn: "Lighting.", hintAr: "الإضاءة." },
            { type: "TF", question: "A colour fastness grade of 1 is excellent.", translation: "درجة ثبات اللون 1 تعتبر ممتازة.", options: [{en: "True", ar: "صحيح"}, {en: "False", ar: "خطأ"}], correct: 1, hintEn: "1 is poor.", hintAr: "1 سيئة." },
            { type: "TF", question: "Cellulosic fibres include cotton, flax, jute, and sisal.", translation: "تشمل ألياف السليلوز القطن، الكتان، الجوت.", options: [{en: "True", ar: "صحيح"}, {en: "False", ar: "خطأ"}], correct: 0, hintEn: "Natural.", hintAr: "طبيعي." },
            { type: "TF", question: "Regenerated fibres like viscose and lyocell have similar dyeing properties to natural cellulose fibres.", translation: "الألياف المتجددة لها خصائص صباغة كالسليلوز.", options: [{en: "True", ar: "صحيح"}, {en: "False", ar: "خطأ"}], correct: 0, hintEn: "Similar.", hintAr: "متشابهة." },
            { type: "TF", question: "Direct dyes are known for their high brightness on cellulosic fibres.", translation: "الأصباغ المباشرة معروفة بسطوعها العالي.", options: [{en: "True", ar: "صحيح"}, {en: "False", ar: "خطأ"}], correct: 1, hintEn: "Low bright.", hintAr: "سطوع منخفض." },
            { type: "TF", question: "Direct dyes generally have poor colour fastness, especially in deeper shades.", translation: "الأصباغ المباشرة لها ثبات لون ضعيف في الألوان العميقة.", options: [{en: "True", ar: "صحيح"}, {en: "False", ar: "خطأ"}], correct: 0, hintEn: "Fastness.", hintAr: "الثبات." },
            { type: "TF", question: "Direct dyes are usually applied at 100°C with electrolytes like sodium chloride or sodium sulphate.", translation: "تطبق المباشرة عند 100 درجة مع الأملاح.", options: [{en: "True", ar: "صحيح"}, {en: "False", ar: "خطأ"}], correct: 0, hintEn: "Application.", hintAr: "التطبيق." },
            { type: "TF", question: "Reactive dyes form chemical bonds with cellulose, giving excellent colour fastness.", translation: "تكون التفاعلية روابط كيميائية مع السليلوز.", options: [{en: "True", ar: "صحيح"}, {en: "False", ar: "خطأ"}], correct: 0, hintEn: "Covalent.", hintAr: "تساهمية." },
            { type: "TF", question: "Reactive dye application has three phases: exhaustion, fixation, and post-dye washing.", translation: "تطبيق التفاعلية له 3 مراحل: امتصاص، تثبيت، غسيل.", options: [{en: "True", ar: "صحيح"}, {en: "False", ar: "خطأ"}], correct: 0, hintEn: "Phases.", hintAr: "المراحل." },
            { type: "TF", question: "During reactive dye fixation, alkalis like sodium carbonate promote hydrolysis of the dye.", translation: "أثناء التثبيت، تعزز القلويات التحلل المائي.", options: [{en: "True", ar: "صحيح"}, {en: "False", ar: "خطأ"}], correct: 0, hintEn: "Alkali.", hintAr: "القلوي." },
            { type: "TF", question: "Post-dye washing in reactive dyes removes hydrolysed and excess dye to improve colour fastness.", translation: "غسيل ما بعد الصباغة يحسن الثبات بإزالة الصبغة الزائدة.", options: [{en: "True", ar: "صحيح"}, {en: "False", ar: "خطأ"}], correct: 0, hintEn: "Washing.", hintAr: "الغسيل." },
            { type: "TF", question: "Vat dyes are inexpensive and easy to apply compared to direct dyes.", translation: "أصباغ القدر رخيصة وسهلة مقارنة بالمباشرة.", options: [{en: "True", ar: "صحيح"}, {en: "False", ar: "خطأ"}], correct: 1, hintEn: "Expensive.", hintAr: "غالية." },
            { type: "TF", question: "Vat dyes tend to dye the surface of fibres, producing effects like denim.", translation: "تميل أصباغ القدر لصبغ السطح كالدنيم.", options: [{en: "True", ar: "صحيح"}, {en: "False", ar: "خطأ"}], correct: 0, hintEn: "Surface.", hintAr: "السطح." },
            { type: "TF", question: "Sulphur dyes are a type of vat dye used for dark shades like black.", translation: "أصباغ الكبريت تستخدم للألوان الداكنة كالأسود.", options: [{en: "True", ar: "صحيح"}, {en: "False", ar: "خطأ"}], correct: 0, hintEn: "Black sulfur.", hintAr: "الكبريت الأسود." },
            { type: "TF", question: "Sulphur dyes have excellent chlorine fastness.", translation: "أصباغ الكبريت لها ثبات كلور ممتاز.", options: [{en: "True", ar: "صحيح"}, {en: "False", ar: "خطأ"}], correct: 1, hintEn: "Poor chlorine.", hintAr: "ثبات كلور سيء." },
            { type: "TF", question: "Vatting for sulphur dyes uses sodium sulphide rather than sodium hydrosulphite.", translation: "عملية القدر لأصباغ الكبريت تستخدم كبريتيد الصوديوم.", options: [{en: "True", ar: "صحيح"}, {en: "False", ar: "خطأ"}], correct: 0, hintEn: "Vatting.", hintAr: "القدر." },
            { type: "TF", question: "Azoic dyes are formed in the fibre by reaction of two water-soluble components.", translation: "تتكون الأصباغ الآزوية داخل الألياف بتفاعل مكونين.", options: [{en: "True", ar: "صحيح"}, {en: "False", ar: "خطأ"}], correct: 0, hintEn: "In-situ.", hintAr: "في الموضع." },
            { type: "TF", question: "Reactive dyes have replaced azoic dyes in all shade areas.", translation: "حلت التفاعلية محل الآزو في كل درجات الألوان.", options: [{en: "True", ar: "صحيح"}, {en: "False", ar: "خطأ"}], correct: 1, hintEn: "Azoic reds.", hintAr: "الآزو الأحمر." },
            { type: "TF", question: "Vat dyes have extremely good fastness properties on cellulose fibres.", translation: "أصباغ القدر لها ثبات ممتاز على ألياف السليلوز.", options: [{en: "True", ar: "صحيح"}, {en: "False", ar: "خطأ"}], correct: 0, hintEn: "Fastness.", hintAr: "الثبات." },
            { type: "TF", question: "Direct dyes are commonly used in the production of expensive luxury goods.", translation: "تستخدم المباشرة في إنتاج السلع الفاخرة الغالية.", options: [{en: "True", ar: "صحيح"}, {en: "False", ar: "خطأ"}], correct: 1, hintEn: "Economy use.", hintAr: "استخدام اقتصادي." },
            { type: "TF", question: "Reactive dyes are known for their wide range of colours and brightness.", translation: "التفاعلية معروفة بمدى الألوان والسطوع.", options: [{en: "True", ar: "صحيح"}, {en: "False", ar: "خطأ"}], correct: 0, hintEn: "Brightness.", hintAr: "السطوع." },
            { type: "TF", question: "Sulphur dyes are inexpensive and have good wet fastness.", translation: "أصباغ الكبريت رخيصة وثباتها الرطب جيد.", options: [{en: "True", ar: "صحيح"}, {en: "False", ar: "خطأ"}], correct: 0, hintEn: "Cost.", hintAr: "التكلفة." },

            // --- MULTIPLE CHOICE (1-57) ---
            { 
                type: "MCQ", question: "What is the main aim of preparatory wet processing?", translation: "ما الهدف الرئيسي من المعالجة الرطبة التحضيرية؟", 
                options: [
                    {en: "Only to change the fabric color", ar: "فقط لتغيير لون القماش"},
                    {en: "To prepare the fabric for dyeing, printing, or finishing without faults", ar: "تجهيز القماش للصباغة أو الطباعة أو التجهيز دون عيوب"},
                    {en: "To reduce the fabric weight", ar: "لتقليل وزن القماش"},
                    {en: "To make the fabric water-resistant", ar: "لجعل القماش مقاوماً للماء"}
                ], correct: 1, hintEn: "Preparation.", hintAr: "التحضير." 
            },
            { 
                type: "MCQ", question: "Preparatory treatment aims to:", translation: "تهدف المعالجة التحضيرية لـ:", 
                options: [
                    {en: "Fix faults after dyeing", ar: "إصلاح العيوب بعد الصباغة"},
                    {en: "Prepare the material to accept dyeing, printing, or finishing", ar: "تحضير الخامة لقبول الصباغة، الطباعة، التجهيز"},
                    {en: "Only increase fabric softness", ar: "زيادة النعومة فقط"},
                    {en: "Protect the fabric from insects", ar: "الحماية من الحشرات"}
                ], correct: 1, hintEn: "Acceptance.", hintAr: "القبول." 
            },
            { 
                type: "MCQ", question: "Which of the following is part of the aim of preparatory wet processing?", translation: "أي مما يلي جزء من هدف المعالجة التحضيرية؟", 
                options: [
                    {en: "Remove impurities from the fabric", ar: "إزالة الشوائب من القماش"},
                    {en: "Increase fabric thickness", ar: "زيادة سمك القماش"},
                    {en: "Change the type of fabric", ar: "تغيير نوع القماش"},
                    {en: "Directly dye the fabric", ar: "صبغ القماش مباشرة"}
                ], correct: 0, hintEn: "Cleaning.", hintAr: "التنظيف." 
            },
            { 
                type: "MCQ", question: "Which of the following is important during chemical preparation of textiles?", translation: "ما المهم أثناء التحضير الكيميائي للمنسوجات؟", 
                options: [
                    {en: "Uneven absorption of dyes", ar: "امتصاص غير متساوٍ للأصباغ"},
                    {en: "Complete removal of impurities", ar: "الإزالة الكاملة للشوائب"},
                    {en: "Maximum damage to fibers", ar: "أقصى قدر من التلف للألياف"},
                    {en: "Allowing wrinkles in the fabric", ar: "السماح بالتجاعيد"}
                ], correct: 1, hintEn: "Zero faults.", hintAr: "صفر عيوب." 
            },
            { 
                type: "MCQ", question: "One of the goals of chemical preparation is:", translation: "أحد أهداف التحضير الكيميائي هو:", 
                options: [
                    {en: "Reduce the whiteness value", ar: "تقليل قيمة البياض"},
                    {en: "Ensure uniform absorption of dyes and chemicals", ar: "ضمان الامتصاص الموحد للأصباغ والكيماويات"},
                    {en: "Introduce broken seeds", ar: "إدخال بذور مكسورة"},
                    {en: "Increase wrinkles", ar: "زيادة التجاعيد"}
                ], correct: 1, hintEn: "Uniformity.", hintAr: "التجانس." 
            },
            { 
                type: "MCQ", question: "Minimum damage of prepared materials means:", translation: "أقل تلف للمواد المحضرة يعني:", 
                options: [
                    {en: "Fibers are weakened", ar: "الألياف تضعف"},
                    {en: "Fabric remains as strong as possible for subsequent processes", ar: "يظل القماش قوياً قدر الإمكان للعمليات اللاحقة"},
                    {en: "Fabric is torn intentionally", ar: "يتم تمزيق القماش"},
                    {en: "Fabric is stained", ar: "تلطيخ القماش"}
                ], correct: 1, hintEn: "Strength.", hintAr: "القوة." 
            },
            { 
                type: "MCQ", question: "High whiteness value in prepared materials is important because:", translation: "قيمة البياض العالية مهمة لأنها:", 
                options: [
                    {en: "It makes dyeing and printing more effective", ar: "تجعل الصباغة والطباعة أكثر فعالية"},
                    {en: "It reduces the absorption of dyes", ar: "تقلل من امتصاص الأصباغ"},
                    {en: "It damages the fibers", ar: "تتلف الألياف"},
                    {en: "It creates creases", ar: "تسبب ثنيات"}
                ], correct: 0, hintEn: "Effectiveness.", hintAr: "الفعالية." 
            },
            { 
                type: "MCQ", question: "What does textile colouration mean?", translation: "ماذا يعني تلوين المنسوجات؟", 
                options: [
                    {en: "Remove color from a substrate", ar: "إزالة اللون من الخامة"},
                    {en: "Add or change color to/of a substrate", ar: "إضافة أو تغيير اللون للخامة"},
                    {en: "Only print patterns on fabric", ar: "طباعة الأنماط فقط"},
                    {en: "Only dye yarn", ar: "صباغة الخيوط فقط"}
                ], correct: 1, hintEn: "General term.", hintAr: "مصطلح عام." 
            },
            { 
                type: "MCQ", question: "The main target in dyeing is:", translation: "الهدف الرئيسي في الصباغة هو:", 
                options: [
                    {en: "Apply colors in selected parts", ar: "تطبيق الألوان في أجزاء مختارة"},
                    {en: "Uniform penetration of a single color in all directions", ar: "تغلغل موحد للون واحد في جميع الاتجاهات"},
                    {en: "Create sharply defined patterns", ar: "إنشاء أنماط محددة بوضوح"},
                    {en: "Print on garments only", ar: "الطباعة على الملابس فقط"}
                ], correct: 1, hintEn: "Uniformity.", hintAr: "التجانس." 
            },
            { 
                type: "MCQ", question: "The printing process implies:", translation: "تتضمن عملية الطباعة:", 
                options: [
                    {en: "A process that uses heat only", ar: "عملية تستخدم الحرارة فقط"},
                    {en: "A process that uses pressure", ar: "عملية تستخدم الضغط"},
                    {en: "A process that dyes the whole fabric uniformly", ar: "عملية تصبغ القماش بالكامل"},
                    {en: "A process that weakens fabric", ar: "عملية تضعف القماش"}
                ], correct: 1, hintEn: "Origin.", hintAr: "الأصل." 
            },
            { 
                type: "MCQ", question: "Printing differs from dyeing because:", translation: "تختلف الطباعة عن الصباغة لأنها:", 
                options: [
                    {en: "It applies color in selected parts with patterns", ar: "تطبق اللون في أجزاء مختارة مع أنماط"},
                    {en: "It always uses a single color in all directions", ar: "تستخدم لوناً واحداً دائماً في كل الاتجاهات"},
                    {en: "It cannot be at fabric stage", ar: "لا يمكن أن تكون في مرحلة القماش"},
                    {en: "It does not involve color", ar: "لا تتضمن ألواناً"}
                ], correct: 0, hintEn: "Patterns.", hintAr: "الأنماط." 
            },
            { 
                type: "MCQ", question: "How should colorants be bonded to textile fibers?", translation: "كيف يجب أن ترتبط الملونات بألياف المنسوجات؟", 
                options: [
                    {en: "Loosely absorbed", ar: "امتصاص ضعيف"},
                    {en: "Physically or chemically bonded", ar: "مرتبطة فيزيائياً أو كيميائياً"},
                    {en: "Only by water", ar: "بالماء فقط"},
                    {en: "Only with heat", ar: "بالحرارة فقط"}
                ], correct: 1, hintEn: "Durability.", hintAr: "المتانة." 
            },
            { 
                type: "MCQ", question: "If color fades uniformly from a dyed fabric:", translation: "إذا بهت اللون بشكل موحد من قماش مصبوغ:", 
                options: [
                    {en: "It is always immediately noticed", ar: "يلاحظ فوراً"},
                    {en: "Fading may not be noticed quickly unless compared with original", ar: "قد لا يلاحظ بسرعة إلا عند المقارنة بالأصلي"},
                    {en: "The fabric is ruined instantly", ar: "يتلف القماش فوراً"},
                    {en: "Only printed fabrics are affected", ar: "تتأثر الأقمشة المطبوعة فقط"}
                ], correct: 1, hintEn: "Subtle change.", hintAr: "تغيير طفيف." 
            },
            { 
                type: "MCQ", question: "In printed fabrics, loss of color can result in:", translation: "فقدان اللون في الأقمشة المطبوعة قد يؤدي لـ:", 
                options: [
                    {en: "Loss of prominence of the design", ar: "فقدان بروز التصميم"},
                    {en: "Staining of non-design areas", ar: "تلطيخ المناطق غير المصممة"},
                    {en: "Quick rejection by consumers", ar: "رفض سريع من المستهلك"},
                    {en: "All of the above", ar: "كل ما سبق"}
                ], correct: 3, hintEn: "Impacts.", hintAr: "التأثيرات." 
            },
            { 
                type: "MCQ", question: "The main purpose of bonding colorants to fibers is to:", translation: "الغرض الرئيسي من ربط الملونات بالألياف هو لـ:", 
                options: [
                    {en: "Make the fabric softer", ar: "تنعيم القماش"},
                    {en: "Ensure color withstands washing and rubbing", ar: "تحمل اللون للغسيل والاحتكاك"},
                    {en: "Reduce fabric weight", ar: "تقليل الوزن"},
                    {en: "Create wrinkles", ar: "إنشاء تجاعيد"}
                ], correct: 1, hintEn: "Fastness.", hintAr: "الثبات." 
            },
            { 
                type: "MCQ", question: "How is dyeing usually carried out?", translation: "كيف تتم الصباغة عادة؟", 
                options: [
                    {en: "By spraying", ar: "بالرش"},
                    {en: "By dipping in a large volume of dilute solution", ar: "بالغمر في حجم كبير من محلول مخفف"},
                    {en: "By applying color to selected portions only", ar: "بالتطبيق على أجزاء مختارة فقط"},
                    {en: "By brushing", ar: "بالدهان بالفرشاة"}
                ], correct: 1, hintEn: "Immersion.", hintAr: "الغمر." 
            },
            { 
                type: "MCQ", question: "How is the flow restricted in printing?", translation: "كيف يتم تقييد التدفق في الطباعة؟", 
                options: [
                    {en: "Using thickeners like gums or emulsions", ar: "باستخدام المثخنات كالصموغ والمستحلبات"},
                    {en: "By using hot water only", ar: "بالماء الساخن فقط"},
                    {en: "By soaking the whole fabric", ar: "بنقع القماش بالكامل"},
                    {en: "By applying pressure only", ar: "بالضغط فقط"}
                ], correct: 0, hintEn: "Viscosity.", hintAr: "اللزوجة." 
            },
            { 
                type: "MCQ", question: "How is colour described in OED?", translation: "كيف يوصف اللون في قاموس أكسفورد؟", 
                options: [
                    {en: "A material property", ar: "خاصية مادية"},
                    {en: "A sensation produced on eye by light", ar: "إحساس ينتجه الضوء على العين"},
                    {en: "A chemical property", ar: "خاصية كيميائية"},
                    {en: "A physical object", ar: "جسم مادي"}
                ], correct: 1, hintEn: "Sensation.", hintAr: "الإحساس." 
            },
            { 
                type: "MCQ", question: "Light is measured in:", translation: "يقاس الضوء بـ:", 
                options: [
                    {en: "Meters", ar: "أمتار"},
                    {en: "Nanometres", ar: "نانومتر"},
                    {en: "Millilitres", ar: "ملليلتر"},
                    {en: "Joules", ar: "جول"}
                ], correct: 1, hintEn: "Units.", hintAr: "الوحدات." 
            },
            { 
                type: "MCQ", question: "What is the range of visible light?", translation: "ما مدى الضوء المرئي؟", 
                options: [
                    {en: "100-300 nm", ar: "100-300 نانومتر"},
                    {en: "380-770 nm", ar: "380-770 نانومتر"},
                    {en: "800-1000 nm", ar: "800-1000 نانومتر"},
                    {en: "0-100 nm", ar: "0-100 نانومتر"}
                ], correct: 1, hintEn: "Spectrum.", hintAr: "الطيف." 
            },
            { 
                type: "MCQ", question: "Which part of eye interprets impulses as colour?", translation: "أي جزء من العين يترجم النبضات كألوان؟", 
                options: [
                    {en: "Retina", ar: "الشبكية"},
                    {en: "Visual cortex of the brain", ar: "القشرة البصرية بالدماغ"},
                    {en: "Cornea", ar: "القرنية"},
                    {en: "Lens", ar: "العدسة"}
                ], correct: 1, hintEn: "Brain.", hintAr: "الدماغ." 
            },
            { 
                type: "MCQ", question: "Hue refers to:", translation: "يشير التدرج (Hue) إلى:", 
                options: [
                    {en: "Brightness", ar: "السطوع"},
                    {en: "Strength", ar: "القوة"},
                    {en: "The actual colour", ar: "اللون الفعلي"},
                    {en: "Lightness or darkness", ar: "الخفة أو القتامة"}
                ], correct: 2, hintEn: "Naming.", hintAr: "التسمية." 
            },
            { 
                type: "MCQ", question: "Chroma represents:", translation: "تمثل الكروما (Chroma):", 
                options: [
                    {en: "Lightness or darkness", ar: "الخفة أو القتامة"},
                    {en: "Strength or weakness of a colour", ar: "قوة أو ضعف اللون"},
                    {en: "Wavelength", ar: "طول الموجة"},
                    {en: "Reflectance", ar: "الانعكاس"}
                ], correct: 1, hintEn: "Intensity.", hintAr: "الشدة." 
            },
            { 
                type: "MCQ", question: "Which system helped standardize description?", translation: "أي نظام ساعد في توحيد الوصف؟", 
                options: [
                    {en: "Pantone", ar: "بانتون"},
                    {en: "Munsell", ar: "مونسيل"},
                    {en: "ISO", ar: "أيزو"},
                    {en: "BSI", ar: "بي إس آي"}
                ], correct: 1, hintEn: "Atlas.", hintAr: "الأطلس." 
            },
            { 
                type: "MCQ", question: "Pantone is widely accepted for:", translation: "بانتون مقبول عالمياً لـ:", 
                options: [
                    {en: "Textile chemical testing", ar: "الاختبار الكيميائي"},
                    {en: "Universal colour specification", ar: "مواصفات الألوان العالمية"},
                    {en: "Dye fastness testing", ar: "اختبار الثبات"},
                    {en: "Fabric strength assessment", ar: "تقييم القوة"}
                ], correct: 1, hintEn: "Industry.", hintAr: "الصناعة." 
            },
            { 
                type: "MCQ", question: "Instrumental matching was developed to:", translation: "طورت المطابقة الآلية لـ:", 
                options: [
                    {en: "Replace visual with objective measurement", ar: "استبدال البصري بقياس موضوعي"},
                    {en: "Increase dyeing time", ar: "زيادة وقت الصباغة"},
                    {en: "Reduce fabric brightness", ar: "تقليل السطوع"},
                    {en: "Change fabric texture", ar: "تغيير ملمس القماش"}
                ], correct: 0, hintEn: "Objectivity.", hintAr: "الموضوعية." 
            },
            { 
                type: "MCQ", question: "How many main classes of dyestuff?", translation: "كم عدد فئات الأصباغ الرئيسية؟", 
                options: [
                    {en: "5", ar: "5"},
                    {en: "10", ar: "10"},
                    {en: "15", ar: "15"},
                    {en: "20", ar: "20"}
                ], correct: 1, hintEn: "Classification.", hintAr: "التصنيف." 
            },
            { 
                type: "MCQ", question: "Colour matching can be achieved by:", translation: "يمكن تحقيق مطابقة الألوان من خلال:", 
                options: [
                    {en: "Visual selection", ar: "الاختيار البصري"},
                    {en: "Instrumental prediction", ar: "التنبؤ الآلي"},
                    {en: "Both a and b", ar: "كل من أ و ب"},
                    {en: "Neither a nor b", ar: "لا شيء مما سبق"}
                ], correct: 2, hintEn: "Methods.", hintAr: "الطرق." 
            },
            { 
                type: "MCQ", question: "Why must dyes in same class be compatible?", translation: "لماذا يجب توافق الأصباغ من نفس الفئة؟", 
                options: [
                    {en: "To ensure uniform application", ar: "ضمان تطبيق موحد"},
                    {en: "To increase fabric thickness", ar: "زيادة سمك القماش"},
                    {en: "To reduce brightness", ar: "تقليل السطوع"},
                    {en: "To avoid using thickeners", ar: "تجنب المثخنات"}
                ], correct: 0, hintEn: "Consistency.", hintAr: "الاتساق." 
            },
            { 
                type: "MCQ", question: "Metamerism is:", translation: "الميتاميرزم هو:", 
                options: [
                    {en: "Difference under same light", ar: "اختلاف تحت نفس الضوء"},
                    {en: "Difference under different sources", ar: "اختلاف تحت مصادر مختلفة"},
                    {en: "Strength of dye", ar: "قوة الصبغة"},
                    {en: "Fabric thickness", ar: "سمك القماش"}
                ], correct: 1, hintEn: "Illumination.", hintAr: "الإضاءة." 
            },
            { 
                type: "MCQ", question: "Fastness requirements depend on:", translation: "تعتمد متطلبات الثبات على:", 
                options: [
                    {en: "End use of fabric", ar: "الاستخدام النهائي للقماش"},
                    {en: "Further processing", ar: "المعالجة اللاحقة"},
                    {en: "Both a and b", ar: "كل من أ و ب"},
                    {en: "Only dye type", ar: "نوع الصبغة فقط"}
                ], correct: 2, hintEn: "End-use.", hintAr: "الاستخدام." 
            },
            { 
                type: "MCQ", question: "Washing fastness is graded on a scale of:", translation: "يقيم ثبات الغسيل بمقياس:", 
                options: [
                    {en: "1-5", ar: "1-5"},
                    {en: "1-8", ar: "1-8"},
                    {en: "1-10", ar: "1-10"},
                    {en: "1-4", ar: "1-4"}
                ], correct: 0, hintEn: "Grey scale.", hintAr: "المقياس الرمادي." 
            },
            { 
                type: "MCQ", question: "Light fastness for apparel requires a minimum grade of:", translation: "ثبات الضوء للملابس يتطلب درجة لا تقل عن:", 
                options: [
                    {en: "1", ar: "1"},
                    {en: "3", ar: "3"},
                    {en: "4-5", ar: "4-5"},
                    {en: "7-8", ar: "7-8"}
                ], correct: 2, hintEn: "Apparel standard.", hintAr: "معيار الملابس." 
            },
            { 
                type: "MCQ", question: "For curtain/automotive, acceptable light fastness is:", translation: "للستائر والسيارات، ثبات الضوء المقبول:", 
                options: [
                    {en: "4-5", ar: "4-5"},
                    {en: "5-6", ar: "5-6"},
                    {en: "7-8", ar: "7-8"},
                    {en: "1-3", ar: "1-3"}
                ], correct: 2, hintEn: "High exposure.", hintAr: "تعرض عالٍ." 
            },
            { 
                type: "MCQ", question: "Fastness grading uses:", translation: "تقييم الثبات يستخدم:", 
                options: [
                    {en: "Visual comparison with grey scales", ar: "مقارنة بصرية بالمقاييس الرمادية"},
                    {en: "Fabric weight measurement", ar: "قياس وزن القماش"},
                    {en: "UV absorption test only", ar: "اختبار امتصاص UV"},
                    {en: "Visual fibre strength", ar: "قوة الألياف البصرية"}
                ], correct: 0, hintEn: "Comparison.", hintAr: "المقارنة." 
            },
            { 
                type: "MCQ", question: "Grade 4 or above in washing is:", translation: "درجة 4 أو أعلى في الغسيل تعتبر:", 
                options: [
                    {en: "Unacceptable", ar: "غير مقبولة"},
                    {en: "Acceptable for commercial use", ar: "مقبولة تجارياً"},
                    {en: "Only for printed fabrics", ar: "فقط للمطبوعات"},
                    {en: "Not measured", ar: "لا تقاس"}
                ], correct: 1, hintEn: "Quality.", hintAr: "الجودة." 
            },
            { 
                type: "MCQ", question: "Understanding physics of colour allows:", translation: "فهم فيزياء الألوان يسمح بـ:", 
                options: [
                    {en: "Subjective measurement", ar: "قياس ذاتي"},
                    {en: "Objective measurement and comparison", ar: "قياس موضوعي ومقارنة"},
                    {en: "Faster dyeing only", ar: "صباغة أسرع"},
                    {en: "Increased thickness", ar: "زيادة السمك"}
                ], correct: 1, hintEn: "Objective science.", hintAr: "علم موضوعي." 
            },
            { 
                type: "MCQ", question: "Which are cellulosic fibres?", translation: "أي مما يلي ألياف سليلوزية؟", 
                options: [
                    {en: "Cotton, flax, jute, sisal", ar: "القطن، الكتان، الجوت، السيزال"},
                    {en: "Polyester, nylon", ar: "البوليستر، النايلون"},
                    {en: "Wool, silk", ar: "الصوف، الحرير"},
                    {en: "Acrylic, spandex", ar: "الأكريليك، السبانديكس"}
                ], correct: 0, hintEn: "Cellulose.", hintAr: "السليلوز." 
            },
            { 
                type: "MCQ", question: "Regenerated fibres include:", translation: "تشمل الألياف المتجددة:", 
                options: [
                    {en: "Polyester and nylon", ar: "البوليستر والنايلون"},
                    {en: "Viscose and lyocell", ar: "الفيسكوز واللايوسيل"},
                    {en: "Wool and alpaca", ar: "الصوف والألباكا"},
                    {en: "Acrylic and spandex", ar: "الأكريليك والسبانديكس"}
                ], correct: 1, hintEn: "Regenerated.", hintAr: "المتجددة." 
            },
            { 
                type: "MCQ", question: "Direct dyes are characterized by:", translation: "تتميز الأصباغ المباشرة بـ:", 
                options: [
                    {en: "Good substantivity and easy application", ar: "قابلية جيدة وسهولة تطبيق"},
                    {en: "Excellent brightness and fastness", ar: "سطوع وثبات ممتاز"},
                    {en: "Insoluble pigments only", ar: "أصباغ غير ذوابة"},
                    {en: "Reactive with wool only", ar: "تتفاعل مع الصوف فقط"}
                ], correct: 0, hintEn: "Directness.", hintAr: "المباشرة." 
            },
            { 
                type: "MCQ", question: "Which is a disadvantage of direct dyes?", translation: "ما هو عيب الأصباغ المباشرة؟", 
                options: [
                    {en: "Poor colour fastness", ar: "ثبات لون ضعيف"},
                    {en: "Limited hue range", ar: "مدى تدرج محدود"},
                    {en: "Cannot dye cotton", ar: "لا تصبغ القطن"},
                    {en: "Requires vatting", ar: "تتطلب عملية قدر"}
                ], correct: 0, hintEn: "Fastness.", hintAr: "الثبات." 
            },
            { 
                type: "MCQ", question: "Direct dyes use an electrolyte to:", translation: "تستخدم المباشرة الأملاح لـ:", 
                options: [
                    {en: "Promote fibre degradation", ar: "يعزز تدهور الألياف"},
                    {en: "Promote dye exhaustion", ar: "يعزز استنفاد الصبغة"},
                    {en: "Increase hydrolysis", ar: "يزيد التحلل"},
                    {en: "Reduce fastness", ar: "يقلل الثبات"}
                ], correct: 1, hintEn: "Absorption.", hintAr: "الامتصاص." 
            },
            { 
                type: "MCQ", question: "Reactive dyes achieve fastness by:", translation: "تحقق التفاعلية الثبات من خلال:", 
                options: [
                    {en: "Physical adsorption only", ar: "الامتزاز الفيزيائي فقط"},
                    {en: "Forming chemical bonds with cellulose", ar: "تكوين روابط كيميائية مع السليلوز"},
                    {en: "Pigment deposition", ar: "ترسيب الأصباغ"},
                    {en: "Heating without alkali", ar: "التسخين بدون قلوي"}
                ], correct: 1, hintEn: "Bonding.", hintAr: "الارتباط." 
            },
            { 
                type: "MCQ", question: "Three phases of reactive dyeing are:", translation: "المراحل الثلاث للصباغة التفاعلية:", 
                options: [
                    {en: "Soaping, steaming, drying", ar: "تصبين، تبخير، تجفيف"},
                    {en: "Exhaustion, fixation, post-dye washing", ar: "امتصاص، تثبيت، غسيل"},
                    {en: "Pre-treatment, printing, finishing", ar: "تحضير، طباعة، تجهيز"},
                    {en: "Vatting, oxidation, rinsing", ar: "قدر، أكسدة، شطف"}
                ], correct: 1, hintEn: "Process.", hintAr: "العملية." 
            },
            { 
                type: "MCQ", question: "Alkali in reactive dyeing promotes:", translation: "القلوي في الصباغة التفاعلية يعزز:", 
                options: [
                    {en: "Fibre degradation", ar: "تدهور الألياف"},
                    {en: "Fixation of dye and hydrolysis", ar: "تثبيت الصبغة والتحلل المائي"},
                    {en: "Fabric softening only", ar: "تنعيم القماش"},
                    {en: "Colour removal", ar: "إزالة اللون"}
                ], correct: 1, hintEn: "Activation.", hintAr: "التنشيط." 
            },
            { 
                type: "MCQ", question: "Vat dyes are limited in use because of:", translation: "تحد استخدامات أصباغ القدر لـ:", 
                options: [
                    {en: "Lack of good reds and high cost", ar: "نقص الأحمر وتكلفة عالية"},
                    {en: "Poor fastness", ar: "ثبات ضعيف"},
                    {en: "Only for wool", ar: "للصوف فقط"},
                    {en: "Low solubility in water", ar: "ذوبان منخفض"}
                ], correct: 0, hintEn: "Limitations.", hintAr: "المحددات." 
            },
            { 
                type: "MCQ", question: "Sulphur dyes are mainly used for:", translation: "تستخدم أصباغ الكبريت بشكل أساسي لـ:", 
                options: [
                    {en: "Light pastels", ar: "ألوان فاتحة"},
                    {en: "Dark shades like black", ar: "ألوان داكنة كالأسود"},
                    {en: "Bright reds", ar: "أحمر ساطع"},
                    {en: "Blue denim only", ar: "الدنيم الأزرق فقط"}
                ], correct: 1, hintEn: "Black sulfur.", hintAr: "الكبريت الأسود." 
            },
            { 
                type: "MCQ", question: "Vatting for vat dyes involves:", translation: "عملية القدر لأصباغ القدر تشمل:", 
                options: [
                    {en: "Oxidation under acidic conditions", ar: "أكسدة في ظروف حمضية"},
                    {en: "Reduction under strong alkaline conditions", ar: "اختزال في ظروف قلوية قوية"},
                    {en: "Heating without chemicals", ar: "تسخين بدون كيماويات"},
                    {en: "Freezing the fibres", ar: "تجميد الألياف"}
                ], correct: 1, hintEn: "Chemistry.", hintAr: "الكيمياء." 
            },
            { 
                type: "MCQ", question: "Which reducing agent is used for sulphur dyes?", translation: "أي عامل مختزل يستخدم لأصباغ الكبريت؟", 
                options: [
                    {en: "Sodium hydroxide", ar: "هيدروكسيد الصوديوم"},
                    {en: "Sodium sulphide", ar: "كبريتيد الصوديوم"},
                    {en: "Sodium carbonate", ar: "كربونات الصوديوم"},
                    {en: "Sodium chloride", ar: "كلوريد الصوديوم"}
                ], correct: 1, hintEn: "Sulphur chemistry.", hintAr: "كيمياء الكبريت." 
            },
            { 
                type: "MCQ", question: "Azoic dyes are:", translation: "الأصباغ الآزوية هي:", 
                options: [
                    {en: "Insoluble pigments formed in fibre", ar: "أصباغ غير ذوابة تتكون في الألياف"},
                    {en: "Direct dyes", ar: "أصباغ مباشرة"},
                    {en: "Vat dyes", ar: "أصباغ قدر"},
                    {en: "Reactive dyes only", ar: "أصباغ تفاعلية فقط"}
                ], correct: 0, hintEn: "In-situ.", hintAr: "في الموضع." 
            },
            { 
                type: "MCQ", question: "Azoic dyes are still important for:", translation: "لا تزال الآزو مهمة لـ:", 
                options: [
                    {en: "Dark blue shades", ar: "أزرق داكن"},
                    {en: "Deep red shades", ar: "أحمر عميق"},
                    {en: "Light yellow shades", ar: "أصفر فاتح"},
                    {en: "Green pastels", ar: "أخضر باهت"}
                ], correct: 1, hintEn: "Deep reds.", hintAr: "الأحمر العميق." 
            },
            { 
                type: "MCQ", question: "Direct dyes are usually applied at what temperature?", translation: "تطبق المباشرة عادة عند حرارة:", 
                options: [
                    {en: "50 C", ar: "50 درجة"},
                    {en: "100 C", ar: "100 درجة"},
                    {en: "150 C", ar: "150 درجة"},
                    {en: "200 C", ar: "200 درجة"}
                ], correct: 1, hintEn: "Boiling.", hintAr: "الغليان." 
            },
            { 
                type: "MCQ", question: "Sodium chloride in direct dyeing:", translation: "كلوريد الصوديوم في الصباغة المباشرة:", 
                options: [
                    {en: "Promote fibre degradation", ar: "يعزز تدهور الألياف"},
                    {en: "Promote dye exhaustion", ar: "يعزز استنفاد الصبغة"},
                    {en: "Increase hydrolysis", ar: "يزيد التحلل"},
                    {en: "Reduce fastness", ar: "يقلل الثبات"}
                ], correct: 1, hintEn: "Absorption.", hintAr: "الامتصاص." 
            },
            { 
                type: "MCQ", question: "Vat dyes tend to:", translation: "أصباغ القدر تميل لـ:", 
                options: [
                    {en: "Penetrate fibres completely", ar: "تغلغل الألياف بالكامل"},
                    {en: "Dye the surface of the fibre", ar: "صباغة سطح الألياف"},
                    {en: "Only dye silk", ar: "صباغة الحرير فقط"},
                    {en: "Only work at room temperature", ar: "تعمل بحرارة الغرفة"}
                ], correct: 1, hintEn: "Surface effect.", hintAr: "تأثير السطح." 
            },
            { 
                type: "MCQ", question: "Reactive dyes are known for:", translation: "تعرف الأصباغ التفاعلية بـ:", 
                options: [
                    {en: "Low colour fastness", ar: "ثبات لون منخفض"},
                    {en: "Wide colour range and brightness", ar: "مدى واسع وسطوع"},
                    {en: "Only dark shades", ar: "ألوان داكنة فقط"},
                    {en: "Only light shades", ar: "ألوان فاتحة فقط"}
                ], correct: 1, hintEn: "Brightness.", hintAr: "السطوع." 
            },
            { 
                type: "MCQ", question: "Sulphur dyes have:", translation: "أصباغ الكبريت لها:", 
                options: [
                    {en: "Excellent chlorine fastness", ar: "ثبات كلور ممتاز"},
                    {en: "Poor chlorine fastness", ar: "ثبات كلور ضعيف"},
                    {en: "Poor wet fastness", ar: "ثبات رطب ضعيف"},
                    {en: "Only applied on wool", ar: "تطبق على الصوف فقط"}
                ], correct: 1, hintEn: "Chlorine issue.", hintAr: "مشكلة الكلور." 
            },
            { 
                type: "MCQ", question: "Azoic dyes are gradually replaced by:", translation: "يستبدل الآزو تدريجياً بـ:", 
                options: [
                    {en: "Vat dyes", ar: "أصباغ قدر"},
                    {en: "Direct dyes", ar: "أصباغ مباشرة"},
                    {en: "Reactive dyes", ar: "أصباغ تفاعلية"},
                    {en: "Sulphur dyes", ar: "أصباغ كبريت"}
                ], correct: 2, hintEn: "Modern reactive.", hintAr: "التفاعلية الحديثة." 
            },
            { type: "TF", question: "Textile printing process flow is only carried out at the garment stage.", translation: "تتم عملية طباعة المنسوجات فقط في مرحلة الملابس الجاهزة.", options: [{en: "True", ar: "صحيح"}, {en: "False", ar: "خطأ"}], correct: 1, hintEn: "Think about where most textile designs are usually added before sewing clothes.", hintAr: "" },
            { type: "TF", question: "The theory of direct printing style is based on chemical destruction of the original dye in the printed area.", translation: "تعتمد نظرية الطباعة المباشرة على التدمير الكيميائي للصبغة الأصلية في منطقة الطباعة.", options: [{en: "True", ar: "صحيح"}, {en: "False", ar: "خطأ"}], correct: 1, hintEn: "One printing style removes color instead of directly adding it.", hintAr: "" },
            { type: "TF", question: "In the resist style of printing, fabric is first printed with resist paste, then dyed.", translation: "في أسلوب الطباعة بالمقاومة يتم أولاً طباعة القماش بعجينة مقاومة ثم صبغه.", options: [{en: "True", ar: "صحيح"}, {en: "False", ar: "خطأ"}], correct: 0, hintEn: "The paste protects some areas from absorbing dye.", hintAr: "" },
            { type: "TF", question: "Stencil Printing is a very simple method for producing limited prints.", translation: "تعتبر الطباعة بالإستنسل طريقة بسيطة جداً لإنتاج عدد محدود من الطبعات.", options: [{en: "True", ar: "صحيح"}, {en: "False", ar: "خطأ"}], correct: 0, hintEn: "This method is commonly used for simple manual designs.", hintAr: "" },
            { type: "TF", question: "Direct style is known as extract printing.", translation: "يُعرف أسلوب الطباعة المباشرة باسم الطباعة الاستخراجية.", options: [{en: "True", ar: "صحيح"}, {en: "False", ar: "خطأ"}], correct: 1, hintEn: "Extracting or removing dye is related to another printing style.", hintAr: "" },
            { type: "TF", question: "Rotary printing machine is an example of digital printing method.", translation: "تُعتبر ماكينة الطباعة الدوارة مثالاً على الطباعة الرقمية.", options: [{en: "True", ar: "صحيح"}, {en: "False", ar: "خطأ"}], correct: 1, hintEn: "Rotary systems use screens and cylinders.", hintAr: "" },
            { type: "TF", question: "Tie & Dye is defined as a resist printing style.", translation: "تُعرف تقنية الربط والصباغة بأنها من أساليب الطباعة بالمقاومة.", options: [{en: "True", ar: "صحيح"}, {en: "False", ar: "خطأ"}], correct: 0, hintEn: "Some parts are tied to stop dye penetration.", hintAr: "" },
            { type: "TF", question: "Digital printing is more efficient than rotary screen printing in mass production.", translation: "الطباعة الرقمية أكثر كفاءة من الطباعة بالشاشة الدوارة في الإنتاج الكمي.", options: [{en: "True", ar: "صحيح"}, {en: "False", ar: "خطأ"}], correct: 1, hintEn: "Factories producing huge quantities prefer faster continuous systems.", hintAr: "" },
            { type: "TF", question: "Printing is called localized dyeing.", translation: "تُسمى الطباعة بالصباغة الموضعية.", options: [{en: "True", ar: "صحيح"}, {en: "False", ar: "خطأ"}], correct: 0, hintEn: "Only specific areas receive color instead of the whole fabric.", hintAr: "" },
            { type: "TF", question: "The most common style of printing textile fabrics is the resist style.", translation: "أكثر أساليب طباعة الأقمشة شيوعاً هو أسلوب المقاومة.", options: [{en: "True", ar: "صحيح"}, {en: "False", ar: "خطأ"}], correct: 1, hintEn: "The simplest and most widely used style usually applies color directly.", hintAr: "" },
            { type: "TF", question: "The Tie & Dye technique on cotton fabrics can be carried out using reactive dyes.", translation: "يمكن تنفيذ تقنية الربط والصباغة على الأقمشة القطنية باستخدام الأصباغ التفاعلية.", options: [{en: "True", ar: "صحيح"}, {en: "False", ar: "خطأ"}], correct: 0, hintEn: "Reactive dyes are commonly used with cotton materials.", hintAr: "" },
            { type: "TF", question: "For discharge printing, the ground of the substrate should be resistant.", translation: "في طباعة الإزالة يجب أن تكون أرضية الخامة مقاومة للإزالة.", options: [{en: "True", ar: "صحيح"}, {en: "False", ar: "خطأ"}], correct: 1, hintEn: "The base color must be removable during the process.", hintAr: "" },
            { type: "TF", question: "Burn out, flock, rubber, and cracking are considered special printing styles.", translation: "تُعتبر الحرق والفلوك والمطاط والتشقق من أساليب الطباعة الخاصة.", options: [{en: "True", ar: "صحيح"}, {en: "False", ar: "خطأ"}], correct: 0, hintEn: "These effects create decorative or textured surfaces.", hintAr: "" },
            { type: "TF", question: "Hand block printing is one of the most commercialized methods in textile printing.", translation: "تُعتبر الطباعة بالقوالب اليدوية من أكثر الطرق التجارية في مجال الطباعة النسيجية.", options: [{en: "True", ar: "صحيح"}, {en: "False", ar: "خطأ"}], correct: 1, hintEn: "This method depends heavily on manual work and craftsmanship.", hintAr: "" },
            { type: "TF", question: "If no colour is added to the discharge print paste, the result is a color discharge.", translation: "إذا لم يتم إضافة لون لعجينة طباعة الإزالة فستكون النتيجة إزالة ملونة.", options: [{en: "True", ar: "صحيح"}, {en: "False", ar: "خطأ"}], correct: 1, hintEn: "Removing color without adding another leaves a blank area.", hintAr: "" },
            { type: "TF", question: "In discharge printing style, the discharging agents used can be oxidizing or reducing agents, acids, alkalis and salts.", translation: "في طباعة الإزالة يمكن استخدام عوامل مؤكسدة أو مختزلة وأحماض وقلويات وأملاح.", options: [{en: "True", ar: "صحيح"}, {en: "False", ar: "خطأ"}], correct: 0, hintEn: "Different chemicals may help remove the original dye.", hintAr: "" },
            { type: "TF", question: "In textile printing discharge style, the dye is directly applied onto white or colored fabric.", translation: "في أسلوب طباعة الإزالة يتم وضع الصبغة مباشرة على القماش الأبيض أو الملون.", options: [{en: "True", ar: "صحيح"}, {en: "False", ar: "خطأ"}], correct: 1, hintEn: "Applying dye directly belongs to the simplest printing category.", hintAr: "" },
            { type: "MCQ", question: "If cost reduction is the main priority in dyeing of blends, the __________ is preferred.", translation: "إذا كان تقليل التكلفة هو الأولوية الرئيسية في صباغة الخلطات فإن __________ هو المفضل.", options: ["printing", "two-bath dyeing method", "one-bath dyeing method", "all of them"], correct: 2, hintEn: "Using fewer processing stages usually lowers production cost.", hintAr: "" },
            { type: "MCQ", question: "In the dyeing process of cotton/PET blend, the __________ dye is used for PET fibers.", translation: "في صباغة خليط القطن والبوليستر يتم استخدام صبغة __________ لألياف البوليستر.", options: ["vat", "basic", "reactive", "disperse"], correct: 3, hintEn: "Polyester fibers commonly require dyes with low water solubility.", hintAr: "" },
            { type: "MCQ", question: "Mordant dyes are applied as __________.", translation: "تُستخدم أصباغ المردنت كأصباغ __________.", options: ["vat", "acid-milling dyes", "pigments", "azoic"], correct: 3, hintEn: "This category often forms color inside the fiber through chemical reaction.", hintAr: "" },
            { type: "MCQ", question: "According to the meta-chrome method, the mordant is applied __________.", translation: "طبقاً لطريقة الميتا كروم يتم إضافة المادة المثبتة __________.", options: ["without dyeing", "after the dye", "before dyeing", "simultaneously with the dye"], correct: 3, hintEn: "Both materials enter the process together.", hintAr: "" },
            { type: "MCQ", question: "Direct dyes are generally applied to the material at __________.", translation: "تُطبق الأصباغ المباشرة عادة على الخامة عند درجة حرارة __________.", options: ["100 °C", "room temperature", "60 °C", "low temperature"], correct: 0, hintEn: "Boiling conditions are commonly required for this application.", hintAr: "" },
            { type: "MCQ", question: "Reactive dyes give __________ colour fastness in dyed materials.", translation: "تعطي الأصباغ التفاعلية ثبات لون __________ في الخامات المصبوغة.", options: ["poor", "low", "excellent", "medium"], correct: 2, hintEn: "These dyes chemically bond with the fiber.", hintAr: "" },
            { type: "MCQ", question: "Fabric printing involves many steps such as __________.", translation: "تشمل طباعة الأقمشة العديد من الخطوات مثل __________.", options: ["printing", "drying", "fixation", "all of them"], correct: 3, hintEn: "The process is completed through several connected stages.", hintAr: "" },
            { type: "MCQ", question: "Tie & Dye is considered as a printing __________.", translation: "تُعتبر تقنية الربط والصباغة نوعاً من طباعة __________.", options: ["direct style", "resist style", "discharge style", "silk screen method"], correct: 1, hintEn: "Some fabric areas are protected from dye penetration.", hintAr: "" },
            { type: "MCQ", question: "The application method for 1:1 metal complex dyes is the same as for __________.", translation: "تشبه طريقة تطبيق أصباغ معقدات المعادن 1:1 طريقة تطبيق أصباغ __________.", options: ["levelling-acid dyes", "milling-acid dyes", "super milling-acid dyes", "1:2 metal complex dyes"], correct: 0, hintEn: "Both categories are applied under similar acidic dyeing conditions.", hintAr: "" },
            { type: "MCQ", question: "The dyeing of blends can be carried out in __________ form.", translation: "يمكن تنفيذ صباغة الخلطات في صورة __________.", options: ["fibre", "yarn", "fabric", "all of them"], correct: 3, hintEn: "The process may happen before or after fabric formation.", hintAr: "" }
        ];

        let currentIdx = 0;
        let score = 0;
        let userAnswers = new Array(quizData.length).fill(null);

        const qContainer = document.getElementById('quiz-container');
        const sContainer = document.getElementById('score-container');
        const pBar = document.getElementById('progress-bar');
        const robot = document.getElementById('bebo-robot');
        const bubble = document.getElementById('bebo-bubble');

        function setBebo(state, category) {
            robot.className = `bebo-robot ${state}`;
            let msgs = beboMessages[category];
            let chosenMsg = msgs[Math.floor(Math.random() * msgs.length)];
            bubble.innerText = chosenMsg;
            bubble.classList.add('active');
            setTimeout(() => { 
                bubble.classList.remove('active');
                if(currentIdx < quizData.length && !userAnswers[currentIdx]) robot.className = 'bebo-robot';
            }, 3000);
        }

        function loadQuestion() {
            if (currentIdx >= quizData.length) { showResults(); return; }
            const q = quizData[currentIdx];
            const isAnswered = userAnswers[currentIdx] !== null;
            pBar.style.width = `${(currentIdx / quizData.length) * 100}%`;

            qContainer.innerHTML = `
                <div class="quiz-card">
                    <div class="question-header">
                        <span class="question-number">Q ${currentIdx + 1}/${quizData.length}</span>
                        <span style="font-size:0.6rem; color:var(--text-secondary)">${q.type}</span>
                    </div>
                    <div class="question-text">${q.question}</div>
                    <div class="question-translation ar">${q.translation}</div>
                    
                    <div class="options-grid" id="options-grid">
                        ${q.options.map((opt, i) => {
                            let cls = "";
                            let icon = "";
                            if (isAnswered) {
                                if (i === q.correct) { cls = "correct"; icon = '<i class="fas fa-check-circle"></i>'; }
                                else if (i === userAnswers[currentIdx]) { cls = "wrong"; icon = '<i class="fas fa-times-circle"></i>'; }
                            }
                            return `
                                <button class="option-btn ${cls}" onclick="handleAnswer(${i})" ${isAnswered ? 'disabled' : ''}>
                                    <div class="option-content">
                                        <span class="option-en">${opt.en}</span>
                                        <span class="option-ar ar">${opt.ar}</span>
                                    </div>
                                    <div class="status-icon" style="font-size: 0.8rem">${icon}</div>
                                </button>
                            `;
                        }).join('')}
                    </div>

                    <div class="quiz-controls">
                        <button class="nav-btn btn-back" onclick="prev()" ${currentIdx === 0 ? 'disabled' : ''}>
                            <i class="fas fa-arrow-left"></i>
                        </button>
                        <button class="nav-btn btn-hint" onclick="toggleHint()">
                            <i class="far fa-lightbulb"></i>
                        </button>
                        <button class="nav-btn btn-next" id="next-btn" onclick="next()" style="display: ${isAnswered ? 'flex' : 'none'}">
                            Next <i class="fas fa-arrow-right"></i>
                        </button>
                        <button class="nav-btn btn-back" id="skip-btn" onclick="next()" style="display: ${isAnswered ? 'none' : 'flex'}">
                            Skip <i class="fas fa-forward"></i>
                        </button>
                    </div>
                    <div id="hint-box" class="hint-box">
                        <div><strong>Hint:</strong> ${q.hintEn}</div>
                        <div class="ar"><strong>تلميح:</strong> ${q.hintAr}</div>
                    </div>
                </div>
            `;
        }

        function handleAnswer(idx) {
            if (userAnswers[currentIdx] !== null) return;
            userAnswers[currentIdx] = idx;
            const q = quizData[currentIdx];
            const isCorrect = idx === q.correct;
            const grid = document.getElementById('options-grid');
            const buttons = grid.querySelectorAll('.option-btn');

            buttons.forEach((btn, i) => {
                btn.disabled = true;
                if (i === q.correct) { 
                    btn.classList.add('correct'); 
                    btn.querySelector('.status-icon').innerHTML = '<i class="fas fa-check-circle"></i>'; 
                }
                else if (i === idx && !isCorrect) { 
                    btn.classList.add('wrong'); 
                    btn.querySelector('.status-icon').innerHTML = '<i class="fas fa-times-circle"></i>'; 
                }
            });

            document.getElementById('next-btn').style.display = 'flex';
            document.getElementById('skip-btn').style.display = 'none';

            if (isCorrect) { score++; setBebo('success', 'correct'); }
            else { setBebo('error', 'wrong'); }
        }

        function next() { currentIdx++; loadQuestion(); }
        function prev() { if (currentIdx > 0) { currentIdx--; loadQuestion(); } }
        function toggleHint() { document.getElementById('hint-box').classList.toggle('visible'); }

        function showResults() {
            qContainer.style.display = 'none';
            sContainer.style.display = 'block';
            pBar.style.width = '100%';
            document.querySelector('.bebo-wrapper').style.display = 'none';
            const percent = Math.round((score / quizData.length) * 100);
            document.getElementById('final-percentage').textContent = `${percent}%`;
            document.getElementById('correct-count').textContent = `Correct: ${score} / ${quizData.length}`;
            const titleEl = document.getElementById('final-bebo-title');
            const feedbackEl = document.getElementById('final-feedback');
            if (percent >= 80) {
                titleEl.innerText = "";
                feedbackEl.innerText = beboMessages.resultsSuccess[Math.floor(Math.random() * beboMessages.resultsSuccess.length)];
            } else {
                titleEl.innerText = "";
                feedbackEl.innerText = beboMessages.resultsAdvice[Math.floor(Math.random() * beboMessages.resultsAdvice.length)];
            }
        }

        function restartQuiz() {
            currentIdx = 0; score = 0;
            userAnswers = new Array(quizData.length).fill(null);
            qContainer.style.display = 'block';
            sContainer.style.display = 'none';
            document.querySelector('.bebo-wrapper').style.display = 'flex';
            loadQuestion();
        }

        window.onload = loadQuestion;