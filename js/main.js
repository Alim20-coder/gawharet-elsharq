(function () {
  var LANG_KEY = 'gawharet_elsharq_lang';

  var articlesData = {
    thai: {
      img: 'css/p (9).jpg',
      layout: 'text-start',
      category: { ar: 'مساج تايلاندي', en: 'Thai Massage' },
      readTime: { ar: '٤ دقائق قراءة', en: '4 min read' },
      date: { ar: 'الرياض • ٢٠٢٦', en: 'Riyadh • 2026' },
      title: {
        ar: 'أسرار المساج التايلاندي الأصيل لإعادة المرونة وتجديد طاقة الجسم',
        en: 'Secrets of Authentic Thai Massage for Flexibility and Renewed Energy'
      },
      paragraphs: {
        ar: [
          'يُعد المساج التايلاندي الملكي أحد أرقى فنون الاستشفاء الشرقية التي تجمع بين تمارين الإطالة الإيقاعية والضغط المدروس على خطوط الطاقة الحيوية في الجسم، مما يمنحك شعوراً فورياً بالخفة والانطلاق.',
          'في جوهرة الشرق بالرياض نُقدّم جلسات مساج تايلاندي منزلية وفندقية على أيدي متخصصين ومتخصصات محترفين يراعون مستوى مرونة كل عميل، لتحقيق أقصى قدر من الراحة دون أي إجهاد للعضلات أو المفاصل.',
          'الجلسة المنتظمة تساعد على تحرير تيبّس أسفل الظهر والرقبة الناتج عن ساعات العمل المكتبي والقيادة الطويلة في الرياض، كما تنشط الدورة الدموية وتُحسّن جودة النوم العميق منذ الليلة الأولى.'
        ],
        en: [
          'Royal Thai Massage is one of the finest Eastern healing arts, uniting rhythmic assisted stretching with mindful pressure along vital energy lines for an immediate sensation of lightness and balance.',
          'At Gawharet Elsharq in Riyadh, we deliver authentic home and hotel Thai massage sessions tailored by certified male and female specialists to match each guest’s exact flexibility and comfort level.',
          'Regular sessions ease lower-back and neck stiffness caused by desk work and long commutes in Riyadh, stimulate circulation, and deeply improve sleep quality from the very first evening.'
        ]
      },
      benefits: {
        ar: [
          'تحرير الشد العضلي المزمن في الرقبة والكتفين وأسفل الظهر.',
          'تحسين مرونة المفاصل وزيادة المدى الحركي بطريقة آمنة وتدريجية.',
          'تنشيط تدفق الدم وتقليل الإرهاق الذهني والتوتر اليومي.',
          'متاح للرجال والنساء داخل المنازل والفنادق في جميع أحياء الرياض.'
        ],
        en: [
          'Releases chronic tension across the neck, shoulders, and lower back.',
          'Enhances joint flexibility and range of motion safely and gradually.',
          'Boosts circulation while melting away mental fatigue and daily stress.',
          'Available for both men and women at homes and hotels across Riyadh.'
        ]
      },
      whatsappText: {
        ar: 'مرحباً جوهرة الشرق، قرأت مقال المساج التايلاندي وأرغب في حجز جلسة في الرياض.',
        en: 'Hello Gawharet Elsharq, I read your Thai Massage article and would like to book a session in Riyadh.'
      }
    },
    moroccan: {
      img: 'css/p (14).jpg',
      layout: 'img-start',
      category: { ar: 'حمام مغربي', en: 'Moroccan Bath' },
      readTime: { ar: '٥ دقائق قراءة', en: '5 min read' },
      date: { ar: 'الرياض • ٢٠٢٦', en: 'Riyadh • 2026' },
      title: {
        ar: 'طقوس الحمام المغربي الملكي: كيف يمنحك البخار والصابون البلدي بشرة متجددة؟',
        en: 'Royal Moroccan Bath Rituals: Steam & Black Soap for Radiant Renewal'
      },
      paragraphs: {
        ar: [
          'الحمام المغربي التقليدي تجربة عناية متكاملة تتجاوز مجرد التنظيف العميق؛ إنه طقس ملكي يبدأ بتهيئة المسام عبر البخار الدافئ ليسمح للبشرة بالتنفس والتخلص من السموم والشوائب المتراكمة.',
          'يعتمد فريق جوهرة الشرق في الرياض على الصابون المغربي الأسود الأصلي الغني بزيت الزيتون، يليه تقشير لطيف وفعّال بالليفة المغربية لإزالة الجلد الميت وتنعيم الملمس وتوحيد لون البشرة بشكل طبيعي.',
          'تكتمل التجربة بقناع الغاسول المغربي والعطور الراقية والزيوت الطبيعية التي تمنحك إحساساً بالنقاء والانتعاش يدوم لأيام، في أجواء خصوصية تامة داخل منزلك أو جناحك الفندقي.'
        ],
        en: [
          'The traditional Moroccan Bath is a complete wellness ritual going far beyond cleansing; warm steam opens pores softly so the skin can release impurities and breathe deeply again.',
          'Gawharet Elsharq specialists in Riyadh use authentic olive-rich Moroccan black soap followed by gentle exfoliation with a kessa glove to lift dead skin cells and reveal silky, even-toned skin.',
          'The ritual concludes with mineral Rhassoul clay and nourishing natural oils leaving a lasting glow and calm freshness inside the total privacy of your home or hotel suite.'
        ]
      },
      benefits: {
        ar: [
          'تنظيف عميق للمسام وإزالة السموم والشوائب المتراكمة من البشرة.',
          'تفتيح طبيعي وتنعيم فائق لملمس الجلد مع تجديد الخلايا.',
          'تحفيز الدورة الدموية واسترخاء عميق للعضلات بعد عناء الأسبوع.',
          'مثالي قبل المناسبات الخاصة مع عناية ملكية وخصوصية كاملة.'
        ],
        en: [
          'Deeply purifies pores and clears accumulated impurities from the skin.',
          'Naturally brightens and softens skin texture by renewing surface cells.',
          'Stimulates blood flow and relaxes tired muscles after a demanding week.',
          'Ideal before special occasions with royal hospitality and full privacy.'
        ]
      },
      whatsappText: {
        ar: 'مرحباً جوهرة الشرق، قرأت مقال الحمام المغربي الملكي وأرغب في حجز جلسة.',
        en: 'Hello Gawharet Elsharq, I read your Moroccan Bath article and would like to book a session.'
      }
    },
    therapy: {
      img: 'css/p (1).jpg',
      layout: 'text-start',
      category: { ar: 'العلاج بالتدليك', en: 'Massage Therapy' },
      readTime: { ar: '٥ دقائق قراءة', en: '5 min read' },
      date: { ar: 'الرياض • ٢٠٢٦', en: 'Riyadh • 2026' },
      title: {
        ar: 'دليلك لاختيار جلسة العلاج بالتدليك الأنسب لآلام الظهر والكتفين',
        en: 'Your Guide to Choosing the Right Massage Therapy for Back & Shoulder Pain'
      },
      paragraphs: {
        ar: [
          'ليست كل أنواع التدليك متشابهة؛ فالمساج السويدي يركز على الانسيابية الهادئة وتهدئة الجهاز العصبي، بينما يستهدف التدليك العميق العُقد العضلية والالتصاقات المتراكمة في الطبقات الأعمق من العضلات.',
          'قبل بدء كل جلسة في جوهرة الشرق، يجري الأخصائي تقييماً سريعاً لمناطق التوتر لديك ودرجة الضغط المفضلة، سواء كنت تعاني من إرهاق رياضي أو تيبّس الرقبة والكتفين بسبب العمل الطويل.',
          'اختيار الأسلوب العلاجي المناسب مع الزيوت الدافئة الطبيعية يضاعف فاعلية الجلسة ويمنحك راحة ملموسة في الحركة وتوازناً نفسياً وجسدياً يستمر طويلاً.'
        ],
        en: [
          'Not all massage styles serve the same purpose; Swedish massage uses flowing strokes to soothe the nervous system, while deep tissue therapy focuses on chronic knots in deeper muscle layers.',
          'Before every session at Gawharet Elsharq, our therapist evaluates your areas of tension and preferred pressure—whether you are recovering from workouts or desk-related stiffness.',
          'Pairing the right therapeutic technique with warm natural oils multiplies session results, restoring effortless mobility and calm balance long after your appointment.'
        ]
      },
      benefits: {
        ar: [
          'تخفيف فعال لآلام أسفل الظهر وتصلب الرقبة والكتفين.',
          'تسريع تعافي العضلات بعد التمارين الرياضية والجهد البدني.',
          'خفض هرمونات التوتر وتحسين المزاج والتركيز اليومي.',
          'خطة ضغط مخصصة لكل عميل على يد خبراء معتمدين.'
        ],
        en: [
          'Effectively eases lower-back aches, neck tightness, and shoulder strain.',
          'Accelerates muscle recovery following workouts or intense physical days.',
          'Lowers stress hormones while uplifting daily mood and mental focus.',
          'Customized pressure plan delivered by certified male and female therapists.'
        ]
      },
      whatsappText: {
        ar: 'مرحباً جوهرة الشرق، قرأت مقال العلاج بالتدليك وأرغب في استشارة أو حجز جلسة.',
        en: 'Hello Gawharet Elsharq, I read your Massage Therapy guide and would like to book a session.'
      }
    },
    hotstone: {
      img: 'css/p (18).jpg',
      layout: 'img-start',
      category: { ar: 'الأحجار الساخنة', en: 'Hot Stone' },
      readTime: { ar: '٤ دقائق قراءة', en: '4 min read' },
      date: { ar: 'الرياض • ٢٠٢٦', en: 'Riyadh • 2026' },
      title: {
        ar: 'سحر مساج الأحجار الساخنة البركانية في إذابة التوتر وتحسين النوم',
        en: 'The Magic of Hot Volcanic Stone Massage for Stress Relief & Sleep'
      },
      paragraphs: {
        ar: [
          'تتميز أحجار البازلت البركانية الملساء بقدرتها الفائقة على الاحتفاظ بحرارة متوازنة ودافئة تتغلغل ببطء داخل الأنسجة العضلية، فتعمل على إرخاء التصلب دون الحاجة إلى ضغط قوي.',
          'عند دمج دفء الأحجار الساخنة مع ضربات التدليك الهادئة والزيوت العطرية الفاخرة في جوهرة الشرق، يشعر الجسم بموجة عميقة من السكينة وتبدأ ضربات القلب والتنفس في التباطؤ الإيجابي.',
          'تُعد هذه الجلسة الخيار المفضل لكل من يبحث عن تجربة استرخاء ملكية فاخرة في الرياض أو يعاني من الأرق والقلق وضغوط السفر والإرهاق المستمر.'
        ],
        en: [
          'Smooth volcanic basalt stones retain gentle, balanced warmth that penetrates deep into muscle tissue, softening stubborn tightness without requiring intense pressure.',
          'When warm stones meet flowing massage strokes and luxury aromatic oils at Gawharet Elsharq, the body enters profound calm as breathing deepens and tension dissolves.',
          'This ritual is the premier choice in Riyadh for guests seeking ultra-luxury relaxation, relief from travel fatigue, or deeply restorative sleep.'
        ]
      },
      benefits: {
        ar: [
          'دفء علاجي يخترق الطبقات العميقة للعضلات ويزيل التصلب.',
          'تحسين جودة النوم العميق ومقاومة الأرق والتوتر الليلي.',
          'تنشيط الدورة الدموية وتعزيز الإحساس بالراحة النفسية.',
          'متوفر بحجز فوري للمنازل والفنادق داخل مدينة الرياض.'
        ],
        en: [
          'Therapeutic warmth melts stiffness deep within tight muscle layers.',
          'Promotes deeper sleep while easing restlessness and nighttime tension.',
          'Stimulates blood circulation and elevates overall emotional calm.',
          'Available for instant booking across homes and hotels in Riyadh.'
        ]
      },
      whatsappText: {
        ar: 'مرحباً جوهرة الشرق، قرأت مقال الأحجار الساخنة وأرغب في حجز جلسة فاخرة.',
        en: 'Hello Gawharet Elsharq, I read your Hot Stone Massage article and would like to book a luxury session.'
      }
    },
    homeVsHotel: {
      img: 'css/p (12).jpg',
      layout: 'text-start',
      category: { ar: 'تجربة جوهرة الشرق', en: 'Gawharet Experience' },
      readTime: { ar: '٣ دقائق قراءة', en: '3 min read' },
      date: { ar: 'الرياض • ٢٠٢٦', en: 'Riyadh • 2026' },
      title: {
        ar: 'لماذا يختار عملاء الرياض المساج المنزلي والفندقي بدلاً من الزحام؟',
        en: 'Why Riyadh Guests Choose Home & Hotel Massage Over City Traffic'
      },
      paragraphs: {
        ar: [
          'تخيل أن تنتهي من جلسة مساج ملكية رائعة وتضطر فوراً للعودة إلى زحام الطرق وقيادة السيارة؛ هنا تفقد نصف متعة الاسترخاء التي اكتسبتها خلال الجلسة.',
          'مع خدمة جوهرة الشرق للمساج المنزلي والفندقي في الرياض، يصلك فريقنا المتخصص بكامل التجهيزات المعقمة والزيوت الفاخرة والمناشف النظيفة إلى باب منزلك أو غرفتك الفندقية أينما كنت.',
          'بذلك تستمتع بالخصوصية المطلقة والهدوء التام، وتنتقل مباشرة بعد انتهاء الجلسة إلى النوم أو الاسترخاء في مكانك المريح دون أي مجهود.'
        ],
        en: [
          'Imagine finishing an extraordinary massage only to step straight back into city traffic and drive home—losing half the tranquility you just gained.',
          'With Gawharet Elsharq’s home and hotel service in Riyadh, our specialists arrive fully equipped with sanitized linens, luxury oils, and complete spa tools right at your door.',
          'Enjoy unmatched privacy and comfort, transitioning straight from your session into peaceful rest without lifting a finger.'
        ]
      },
      benefits: {
        ar: [
          'توفير الوقت والجهد وتجنب ازدحام شوارع الرياض بالكامل.',
          'خصوصية وأمان تام داخل منزلك أو جناحك الفندقي للرجال والنساء.',
          'تعقيم كامل لجميع الأدوات والمفارش والزيوت قبل كل جلسة.',
          'استجابة سريعة وحجز مرن على مدار الأسبوع عبر واتساب.'
        ],
        en: [
          'Saves valuable time and avoids Riyadh traffic completely.',
          'Complete privacy and comfort at home or in your hotel suite for men & women.',
          'Thoroughly sanitized tools, fresh linens, and premium oils every visit.',
          'Fast response and flexible weekly scheduling via WhatsApp.'
        ]
      },
      whatsappText: {
        ar: 'مرحباً جوهرة الشرق، أرغب في حجز جلسة مساج منزلي أو فندقي في الرياض.',
        en: 'Hello Gawharet Elsharq, I would like to book a home or hotel massage in Riyadh.'
      }
    },
    headMassage: {
      img: 'css/p (13).jpg',
      layout: 'img-start',
      category: { ar: 'العناية والاسترخاء', en: 'Relaxation Care' },
      readTime: { ar: '٣ دقائق قراءة', en: '3 min read' },
      date: { ar: 'الرياض • ٢٠٢٦', en: 'Riyadh • 2026' },
      title: {
        ar: 'فوائد مساج الرأس والرقبة في التخلص من الصداع وإجهاد الشاشات',
        en: 'Benefits of Head & Neck Massage for Headaches and Screen Fatigue'
      },
      paragraphs: {
        ar: [
          'العمل المستمر أمام شاشات الكمبيوتر والهواتف يضع عضلات الرقبة وفروة الرأس تحت ضغط متواصل يؤدي إلى الصداع التوتري وثقل العينين وتشتت التركيز.',
          'مساج الرأس والرقبة المتخصص الذي نقدمه في جوهرة الشرق يعمل على تنشيط الدورة الدموية في فروة الرأس وتهدئة نقاط الضغط خلف الأذنين وأعلى الكتفين بلطف واحترافية.',
          'في غضون دقائق قليلة ستشعر بانفراج واضح في الرأس وصفاء ذهني متجدد، مما يجعل هذه الجلسة إضافة مثالية مع أي باقة مساج كاملة أو كجلسة استرخاء سريعة.'
        ],
        en: [
          'Extended hours facing laptops and phones place constant strain on neck and scalp muscles, leading to tension headaches, tired eyes, and reduced focus.',
          'Our specialized head and neck massage gently activates scalp circulation and releases key pressure points behind the ears and along the upper shoulders.',
          'Within minutes you feel clear relief, lighter posture, and renewed mental clarity—making it the ideal standalone refresh or upgrade to any full-body session.'
        ]
      },
      benefits: {
        ar: [
          'تهدئة سريعة للصداع التوتري وإجهاد العينين الناتج عن الشاشات.',
          'تنشيط الدورة الدموية في فروة الرأس وتقوية الإحساس بالانتعاش.',
          'تحرير تشنج الرقبة والكتفين وتحسين وضعية الجلوس.',
          'تجربة هادئة وراقية تناسب الرجال والنساء في كل الأوقات.'
        ],
        en: [
          'Quickly eases tension headaches and digital eye strain.',
          'Boosts scalp circulation for a refreshing, revitalizing lift.',
          'Releases neck and upper-shoulder stiffness for easier posture.',
          'A calm luxury experience suited for both men and women anytime.'
        ]
      },
      whatsappText: {
        ar: 'مرحباً جوهرة الشرق، أرغب في حجز جلسة مساج الرأس والرقبة أو باقة استرخاء كاملة.',
        en: 'Hello Gawharet Elsharq, I would like to book a head & neck massage or full relaxation package.'
      }
    }
  };

  function applyLanguage(lang) {
    var safeLang = lang === 'en' ? 'en' : 'ar';
    var html = document.documentElement;
    html.setAttribute('lang', safeLang);
    html.setAttribute('dir', safeLang === 'ar' ? 'rtl' : 'ltr');
    localStorage.setItem(LANG_KEY, safeLang);

    var transNodes = document.querySelectorAll('[data-ar][data-en]');
    transNodes.forEach(function (el) {
      var val = el.getAttribute('data-' + safeLang);
      if (val !== null) {
        if (el.getAttribute('data-html') === 'true') {
          el.innerHTML = val;
        } else {
          el.textContent = val;
        }
      }
    });

    var phNodes = document.querySelectorAll('[data-ph-ar][data-ph-en]');
    phNodes.forEach(function (el) {
      var ph = el.getAttribute('data-ph-' + safeLang);
      if (ph !== null) {
        el.setAttribute('placeholder', ph);
      }
    });

    var altNodes = document.querySelectorAll('[data-alt-ar][data-alt-en]');
    altNodes.forEach(function (el) {
      var altText = el.getAttribute('data-alt-' + safeLang);
      if (altText !== null) {
        el.setAttribute('alt', altText);
      }
    });

    var titleEl = document.querySelector('title[data-ar][data-en]');
    if (titleEl) {
      document.title = titleEl.getAttribute('data-' + safeLang);
    }

    var toggleBtns = document.querySelectorAll('.lang-toggle-btn');
    toggleBtns.forEach(function (btn) {
      btn.innerHTML = safeLang === 'ar'
        ? '<i class="fa-solid fa-globe"></i> <span>EN</span>'
        : '<i class="fa-solid fa-globe"></i> <span>عربي</span>';
      btn.setAttribute('aria-label', safeLang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية');
    });

    var offcanvasEl = document.getElementById('royalSideNav');
    if (offcanvasEl) {
      if (safeLang === 'ar') {
        offcanvasEl.classList.remove('offcanvas-start');
        offcanvasEl.classList.add('offcanvas-end');
      } else {
        offcanvasEl.classList.remove('offcanvas-end');
        offcanvasEl.classList.add('offcanvas-start');
      }
    }
  }

  function initLanguage() {
    var saved = localStorage.getItem(LANG_KEY) || 'ar';
    applyLanguage(saved);
    document.querySelectorAll('.lang-toggle-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var current = document.documentElement.getAttribute('lang') || 'ar';
        applyLanguage(current === 'ar' ? 'en' : 'ar');
      });
    });
  }

  function initScrollEffects() {
    var header = document.querySelector('.site-header');
    var topBtn = document.querySelector('.scroll-top-btn');

    window.addEventListener('scroll', function () {
      var y = window.scrollY || document.documentElement.scrollTop;
      if (header) {
        header.classList.toggle('scrolled', y > 40);
      }
      if (topBtn) {
        topBtn.classList.toggle('show', y > 320);
      }
    }, { passive: true });

    if (topBtn) {
      topBtn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    var reveals = document.querySelectorAll('.reveal-up');
    if ('IntersectionObserver' in window) {
      var obs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
      reveals.forEach(function (el) { obs.observe(el); });
    } else {
      reveals.forEach(function (el) { el.classList.add('in-view'); });
    }
  }

  function initArticleModal() {
    var modalEl = document.getElementById('articleDetailModal');
    if (!modalEl || typeof bootstrap === 'undefined') {
      return;
    }
    var modalInstance = new bootstrap.Modal(modalEl);

    document.querySelectorAll('[data-article-id]').forEach(function (trigger) {
      trigger.addEventListener('click', function (e) {
        e.preventDefault();
        var id = trigger.getAttribute('data-article-id');
        var data = articlesData[id];
        if (!data) {
          return;
        }
        var lang = document.documentElement.getAttribute('lang') || 'ar';
        var titleNode = modalEl.querySelector('#articleModalLabel');
        var catNode = modalEl.querySelector('#articleModalCategory');
        var metaNode = modalEl.querySelector('#articleModalMeta');
        var bodyCol = modalEl.querySelector('#articleModalTextCol');
        var imgCol = modalEl.querySelector('#articleModalImgCol');
        var paragraphsWrap = modalEl.querySelector('#articleModalParagraphs');
        var benefitsWrap = modalEl.querySelector('#articleModalBenefits');
        var imgNode = modalEl.querySelector('#articleModalImage');
        var waBtn = modalEl.querySelector('#articleModalWhatsapp');

        if (titleNode) {
          titleNode.textContent = data.title[lang];
        }
        if (catNode) {
          catNode.textContent = data.category[lang];
        }
        if (metaNode) {
          metaNode.textContent = data.date[lang] + ' • ' + data.readTime[lang];
        }
        if (imgNode) {
          imgNode.setAttribute('src', data.img);
          imgNode.setAttribute('alt', data.title[lang]);
        }

        if (bodyCol && imgCol) {
          if (data.layout === 'img-start') {
            bodyCol.className = 'col-lg-7 order-2 order-lg-2';
            imgCol.className = 'col-lg-5 order-1 order-lg-1';
          } else {
            bodyCol.className = 'col-lg-7 order-2 order-lg-1';
            imgCol.className = 'col-lg-5 order-1 order-lg-2';
          }
        }

        if (paragraphsWrap) {
          paragraphsWrap.innerHTML = data.paragraphs[lang].map(function (p) {
            return '<p class="mb-3" style="color:#e7dcc7;line-height:1.9;">' + p + '</p>';
          }).join('');
        }

        if (benefitsWrap) {
          benefitsWrap.innerHTML = data.benefits[lang].map(function (b) {
            return '<li><i class="fa-solid fa-crown"></i><span>' + b + '</span></li>';
          }).join('');
        }

        if (waBtn) {
          waBtn.setAttribute('href', 'https://wa.me/966577420105?text=' + encodeURIComponent(data.whatsappText[lang]));
          waBtn.querySelector('span').textContent = lang === 'ar'
            ? 'احجز هذه الجلسة عبر واتساب'
            : 'Book This Session on WhatsApp';
        }

        modalInstance.show();
      });
    });
  }

  function initGalleryModal() {
    var modalEl = document.getElementById('galleryLightboxModal');
    if (!modalEl || typeof bootstrap === 'undefined') {
      return;
    }
    var modalInstance = new bootstrap.Modal(modalEl);
    var imgNode = modalEl.querySelector('#lightboxImg');
    var capNode = modalEl.querySelector('#lightboxCaption');

    document.querySelectorAll('.gallery-frame').forEach(function (frame) {
      frame.addEventListener('click', function () {
        var img = frame.querySelector('img');
        var cap = frame.querySelector('.gallery-caption');
        if (img && imgNode) {
          imgNode.setAttribute('src', img.getAttribute('src'));
          imgNode.setAttribute('alt', img.getAttribute('alt') || '');
        }
        if (capNode) {
          capNode.textContent = cap ? cap.textContent : '';
        }
        modalInstance.show();
      });
    });
  }

  function initBookingForm() {
    var form = document.getElementById('royalBookingForm');
    if (!form) {
      return;
    }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var lang = document.documentElement.getAttribute('lang') || 'ar';
      var name = (form.querySelector('#clientName') || {}).value || '';
      var phone = (form.querySelector('#clientPhone') || {}).value || '';
      var service = (form.querySelector('#clientService') || {}).value || '';
      var place = (form.querySelector('#clientPlace') || {}).value || '';
      var notes = (form.querySelector('#clientNotes') || {}).value || '';

      var message = lang === 'ar'
        ? 'مرحباً جوهرة الشرق (الرياض)، أرغب في حجز جلسة:\n'
          + 'الاسم: ' + name + '\n'
          + 'الجوال: ' + phone + '\n'
          + 'الخدمة: ' + service + '\n'
          + 'الموقع (منزل / فندق / الحي): ' + place + '\n'
          + 'ملاحظات إضافية: ' + notes
        : 'Hello Gawharet Elsharq (Riyadh), I would like to book a session:\n'
          + 'Name: ' + name + '\n'
          + 'Phone: ' + phone + '\n'
          + 'Service: ' + service + '\n'
          + 'Location (Home / Hotel / District): ' + place + '\n'
          + 'Notes: ' + notes;

      window.open('https://wa.me/966577420105?text=' + encodeURIComponent(message), '_blank', 'noopener');
    });
  }

  function markActiveNav() {
    var path = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-link-royal, .offcanvas-nav-link').forEach(function (link) {
      var href = link.getAttribute('href');
      if (href === path || (path === '' && href === 'index.html')) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initLanguage();
    markActiveNav();
    initScrollEffects();
    initArticleModal();
    initGalleryModal();
    initBookingForm();
  });
})();
