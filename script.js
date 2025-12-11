// --- 1. قاعدة البيانات (Articles Database) ---
const articlesDB = [
    {
        id: 1, 
        title: "كلمة البداية: بداية جديدة", 
        category: "general", 
        catName: "مقالات", 
        date: "1 يناير 2024", 
        author: "رئيس التحرير", 
        image: "https://images.unsplash.com/photo-1506784365847-bbad939e9335?w=600", 
        desc: "مع كل بداية جديدة في قصة مختلفة بتتولد، وبمناسبة السنة الجديدة قررنا نبدأ معاكوا...",
        content: `مع كل بداية جديدة في قصة مختلفة بتتولد، وبمناسبة السنة الجديدة قررنا نبدأ معاكوا بأول جريدة للكلية.
        وفي اول مقالات الجريدة ، وبمناسبة البدايات، حبيت نتكلم عن ازاي احنا كمان نبدأ من جديد.
        سنة جديدة يعني فرصة تانية ربنا ادهالنا، فرصة نصلح بيها اللي فات ونكمل صح في اللي جي، والفرص مابتجيش كتير يا تستغلها ياتستني فرصة تانية ممكن ماتجيش.
        لسة عندك وقت، شوف عايز تبدأ ازاي، تبدأ زي اللي قبلها بدون اي تغيير؟
        ولا تتغير بجد وتكون بداية حقيقية لتغيير جذري لكل حاجة وحشة في حياتك؟
        <strong>الفرصة قدامك والقرار قرارك.</strong>`
    },
    {
        id: 2, 
        title: "لماذا اصبح السفر حلم طلاب الجامعة؟", 
        category: "general", 
        catName: "مقالات", 
        date: "10 يناير 2024", 
        author: "أسرة التحرير", 
        image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=600",
        desc: "في السنوات الأخيرة اصبح السفر جزءا من حياة الطلاب الجامعية...",
        content: `في السنوات الأخيرة، اصبح السفر جزءا من حياة الطلاب الجامعية ليس باعتباره رفاهية، بل كوسيلة لاكتشاف الذات وتعلم مهارات جديدة.
        يبحث طلاب الجامعة اليوم عن تجربة مختلفة عن روتين المحاضرات والامتحانات، والسفر يمنحهم فرصة التعرف على ثقافات جديدة.
        <strong>الخاتمة:</strong> تظهر تجارب طلاب كثيرة مدى تأثير السفر في حياتهم وتغير نظراتهم للحياة.`
    },
    {
        id: 3, 
        title: "عرض مسرحي: نداء رقم ٤... لم ينتهي بعد", 
        category: "art", 
        catName: "أخبار فنية", 
        date: "أمس", 
        author: "اللجنة الفنية", 
        image: "image/fn5.jpg", // هنا تم تحديث الصورة للخبر الفني
        desc: "استمراراً لفعاليات مهرجان المسرح الجامعي للعروض القصيرة، قدمت الكلية عرضاً مميزاً...",
        content: `استمراراً لفعاليات مهرجان المسرح الجامعي للعروض القصيرة، قدمت كلية التربية للطفولة المبكرة عرضها المسرحي (نداء رقم ٤ ... لم ينتهي بعد) بمسرح المدينة.
        تحت رعاية الأستاذ الدكتور محمد سامي عبد الصادق (رئيس الجامعة).
        <strong>فريق العمل:</strong> تأليف: نيل غايمان، إخراج: آلاء مجدي.
        قدم الطلاب عرضاً فنياً راقياً ومتميزاً. خالص الشكر والتقدير للجنة الفنية وإدارة رعاية الشباب.`
    },
    {
        id: 4, 
        title: "ختام مسابقة أفضل وسيلة تعليمية", 
        category: "science", 
        catName: "أخبار علمية", 
        date: "أمس", 
        author: "لجنة الدعم الطلابي", 
        image: "image/anshta1.jpeg",
        desc: "أقامت لجنة الدعم الطلابي حفل تكريم الطلاب المشاركين في المسابقة السنوية...",
        content: `في إطار تشجيع الابتكار، نظمت لجنة الدعم الطلابي المسابقة السنوية لاختيار "أفضل وسيلة تعليمية".
        تهدف المسابقة إلى تطوير مهارات الطالبات في إنتاج وسائل تعليمية مبتكرة تخدم الطفل في مرحلة الروضة.
        مع أطيب تمنياتنا لجميع الطلاب بالتفوق والنجاح دائماً.`
    },
    {
        id: 5, 
        title: "إنجاز رياضي: نور عادل إلى بطولة الجمهورية", 
        category: "sports", 
        catName: "أخبار رياضية", 
        date: "اليوم", 
        author: "اللجنة الرياضية", 
        image: "image/sports.jpg", // استخدام الصورة المحلية
        desc: "تهنئ الكلية الطالبة نور عادل لصعودها لبطولة الجمهورية للكاراتيه...",
        content: `تهنئ كلية التربية للطفولة المبكرة جامعة القاهرة الطالبة/ <strong>نور عادل احمد</strong> (الفرقة الثالثة - قسم تربية خاصة) لصعودها لبطولة الجمهورية للكاراتيه للجامعات، واختيارها رسمياً في منتخب الجامعة.
        هذا الإنجاز يعكس دعم الكلية المستمر للمواهب الرياضية.
        <strong>مع تحيات:</strong> د. نوال حمدى، أ. وجيدة صلاح، أ. سالي محمد.`
    }
];

// --- 2. إدارة العرض والتاريخ (DOM & Routing) ---
const gridView = document.getElementById('grid-view');
const articleView = document.getElementById('article-view');
const galleryView = document.getElementById('gallery-view');
const contactView = document.getElementById('contact-view');
const container = document.getElementById('cards-container');

// التعامل مع زر الرجوع في المتصفح
window.onpopstate = function(event) {
    if (event.state) {
        if (event.state.page === 'article') {
            openArticle(event.state.id, false);
        } else {
            filterContent(event.state.category, false);
        }
    } else {
        filterContent('all', false); // الوضع الافتراضي
    }
};

function updateView(category) {
    filterContent(category, true);
}

function filterContent(category, pushHistory = true) {
    // إخفاء الكل
    galleryView.style.display = 'none';
    articleView.style.display = 'none';
    contactView.style.display = 'none';
    
    // إظهار القسم المطلوب
    if(category === 'gallery') {
        galleryView.style.display = 'block';
        gridView.style.display = 'none';
    } else if (category === 'contact') {
        contactView.style.display = 'block';
        gridView.style.display = 'none';
    } else {
        gridView.style.display = 'block';
        renderCards(category);
    }

    updateActiveLink(category);
    updatePageTitle(category);

    if (pushHistory) {
        history.pushState({ page: 'grid', category: category }, "", "#" + category);
    }
    window.scrollTo({top:0, behavior:'smooth'});
}

function renderCards(category) {
    container.innerHTML = '';
    const filteredData = category === 'all' ? articlesDB : articlesDB.filter(item => item.category === category);
    
    filteredData.forEach(item => {
        const card = `
            <div class="news-card" onclick="openArticle(${item.id})">
                <img src="${item.image}" class="card-img" onerror="this.src='https://via.placeholder.com/600'">
                <div class="card-content">
                    <span class="card-cat">${item.catName}</span>
                    <h3 class="card-title">${item.title}</h3>
                    <p class="card-desc">${item.desc}</p>
                    <div class="card-footer">
                        <span><i class="far fa-user"></i> ${item.author}</span>
                        <span><i class="far fa-clock"></i> ${item.date}</span>
                    </div>
                </div>
            </div>
        `;
        container.innerHTML += card;
    });
}

function openArticle(id, pushHistory = true) {
    const item = articlesDB.find(a => a.id === id);
    if (!item) return;

    gridView.style.display = 'none';
    galleryView.style.display = 'none';
    contactView.style.display = 'none';
    articleView.style.display = 'block';

    // استرجاع البيانات المحفوظة (Likes & Comments)
    const savedLikes = localStorage.getItem(`likes_${id}`) || 0;
    const savedComments = JSON.parse(localStorage.getItem(`comments_${id}`)) || [];

    let commentsHTML = '';
    savedComments.forEach(c => commentsHTML += `<div class="comment-item"><strong>زائر:</strong> ${c}</div>`);

    const html = `
        <div class="article-header"><h1>${item.title}</h1></div>
        <img src="${item.image}" class="article-img-full" onerror="this.src='https://via.placeholder.com/800'">
        <div class="article-text">${item.content}</div>
        <div class="interaction-area">
            <button class="like-btn ${savedLikes > 0 ? 'liked' : ''}" onclick="toggleLike(this, ${id})">
                <i class="${savedLikes > 0 ? 'fas' : 'far'} fa-heart"></i> إعجاب <span class="count">${savedLikes}</span>
            </button>
            <div style="margin-top: 20px;">
                <h4>التعليقات:</h4>
                <div class="comments-list" id="comments-${id}">${commentsHTML}</div>
                <div style="display:flex; gap:10px; margin-top:10px;">
                    <input type="text" id="input-${id}" placeholder="اكتب تعليقك..." style="flex:1; padding:10px; border:1px solid #ddd; border-radius:5px;">
                    <button onclick="addComment(${id})" style="background:var(--primary); color:white; border:none; padding:0 20px; border-radius:5px;">نشر</button>
                </div>
            </div>
        </div>
    `;
    document.getElementById('article-content-placeholder').innerHTML = html;

    if (pushHistory) {
        history.pushState({ page: 'article', id: id }, "", "#article-" + id);
    }
    window.scrollTo({top:0, behavior:'smooth'});
}

function backToGrid() {
    history.back(); // العودة باستخدام المتصفح
}

// --- 3. التفاعل وحفظ البيانات (LocalStorage) ---
function toggleLike(btn, id) {
    btn.classList.toggle('liked');
    const icon = btn.querySelector('i');
    const countSpan = btn.querySelector('.count');
    let count = parseInt(countSpan.innerText);
    
    if (btn.classList.contains('liked')) {
        icon.className = 'fas fa-heart'; count++;
    } else {
        icon.className = 'far fa-heart'; count--;
    }
    countSpan.innerText = count;
    
    // حفظ اللايك
    localStorage.setItem(`likes_${id}`, count);
}

function addComment(id) {
    const input = document.getElementById(`input-${id}`);
    const text = input.value.trim();
    if(!text) return;
    
    const list = document.getElementById(`comments-${id}`);
    const div = document.createElement('div');
    div.className = 'comment-item';
    div.innerHTML = `<strong>زائر:</strong> ${text}`;
    list.appendChild(div);
    
    // حفظ التعليق
    const existingComments = JSON.parse(localStorage.getItem(`comments_${id}`)) || [];
    existingComments.push(text);
    localStorage.setItem(`comments_${id}`, JSON.stringify(existingComments));
    
    input.value = "";
}

// دوال مساعدة
function updateActiveLink(category) {
    document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
    const btnId = `btn-${category === 'all' ? 'all' : category}`;
    const btn = document.getElementById(btnId);
    if(btn) btn.classList.add('active');
}

function updatePageTitle(category) {
    let titleText = "أحدث الموضوعات";
    if(category === 'general') titleText = "المقالات";
    if(category === 'college') titleText = "أخبار الكلية";
    if(category === 'sports') titleText = "أخبار الرياضة";
    if(category === 'art') titleText = "أخبار الفن والمسرح";
    if(category === 'science') titleText = "أخبار علمية";
    if(category === 'gallery') titleText = "معرض الصور";
    if(category === 'contact') titleText = "اتصل بنا";
    
    const pageTitle = document.getElementById('page-title');
    if(pageTitle) pageTitle.innerHTML = `<i class="fas fa-newspaper"></i> ${titleText}`;
}

function toggleMenu() { document.getElementById('navLinks').classList.toggle('active'); }

// التشغيل المبدئي
filterContent('all', false);