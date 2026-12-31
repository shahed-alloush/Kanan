// ======بيانات المطعم :: start======
// هون بس بتتعدّل الأكلات والأسعار، وكل الصفحات بتتحدّث لحالها
//
// price:  السعر كرقم، مثال: price: 35        (null = بيظهر "اسأل عن السعر")
// sizes:  أحجام الأكلة وسعر كل حجم          (أول حجم سعره هو price)
// extras: إضافات وسعر كل وحدة
// img:    رقم الصورة على Unsplash، و crop مكان القص
// src:    رابط أو ملف صورة جاهز             (بدون img و src بيظهر مكان الصورة شعار المطعم)
// zoom:   تقريب الصورة على جزء منها، و pos مكان التقريب

var CURRENCY = '₪';

var CATS = [
    { id: 'breakfast', name: 'الفطور' },
    { id: 'lunch', name: 'الغدا' },
    { id: 'side', name: 'جنب الأكل' },
    { id: 'sweet', name: 'الحلو' },
    { id: 'drink', name: 'المشروبات' }
];

// مكان كل مدينة على رسمة الخريطة (map.html)
var CITIES = {
    acre:      { name: 'عكا',     x: 214, y: 108, side: 'l', text: 'بلد السور والميناء. صحن الحمص فيها فطور كامل.' },
    jenin:     { name: 'جنين',    x: 261, y: 225, side: 'l', text: 'زيتون وسمّاق وطابون، يعني كل اللي بيلزم المسخّن.' },
    nablus:    { name: 'نابلس',   x: 254, y: 285, side: 'l', text: 'بلد الجبنة النابلسية، ومنها طلعت الكنافة.' },
    jaffa:     { name: 'يافا',    x: 145, y: 327, side: 'l', text: 'عروس البحر. رز الصيّادين بياخد لونه من البصل المحمّر.' },
    jerusalem: { name: 'القدس',   x: 248, y: 396, side: 'l', text: 'الكعك بالسمسم سخن من الفرن، وصرّة الزعتر معه.' },
    hebron:    { name: 'الخليل',  x: 219, y: 457, side: 'l', text: 'القدرة بتنطبخ بالفخّار، وبتنفتح قدام اللمّة.' },
    gaza:      { name: 'غزة',     x: 84,  y: 465, side: 'l', text: 'بحر وفلفل وفخّار. أكلها حار وإله طعم لحاله.' }
};


var DISHES = {
    // ---------- الفطور ----------
    hummus: {
        name: 'صحن حمص', cat: 'breakfast', city: 'acre', price: 10, sizes: [{ name: 'صحن وسط' }, { name: 'صحن كبير', price: 15 }],
        short: 'طحينة وليمون وزيت زيتون',
        src: 'image/hummus.jpg', alt: 'صحن حمص بزيت الزيتون والبقدونس',
        ingredients: ['حمص', 'طحينة', 'ليمون', 'ثوم', 'زيت زيتون', 'بقدونس'],
        extras: [{ name: 'حبّ حمص زيادة', price: 3 }, { name: 'صنوبر', price: 5 }, { name: 'خبز زيادة', price: 2 }],
        story: 'سرّه بالصبر: الحمص بينتقع من الليل، وبينسلق لحد ما يذوب بين الأصابع. بعدها طحينة وليمون، وبركة زيت زيتون بالنص.',
        with: ['falafel', 'foul', 'minttea']
    },
    foul: {
        name: 'فول مدمّس', cat: 'breakfast', price: 10, sizes: [{ name: 'صحن وسط' }, { name: 'صحن كبير', price: 15 }], hot: true,
        short: 'فول مهروس بليمون وثوم وفلفل',
        src: 'https://upload.wikimedia.org/wikipedia/commons/3/34/Foul_Medamas.jpg', pos: '45% 50%', alt: 'فول مدمّس بصحن فخّار مع زيت زيتون وبقدونس',
        ingredients: ['فول', 'ليمون', 'ثوم', 'فلفل أخضر', 'كمون', 'زيت زيتون'],
        extras: [{ name: 'طحينة', price: 2 }, { name: 'شطة', price: 1 }, { name: 'خبز زيادة', price: 2 }],
        story: 'بيندقّ بالمدقّة قدامك، مش بالخلّاط. الليمون والفلفل الأخضر بيصحّوك قبل القهوة.',
        with: ['falafel', 'hummus', 'minttea']
    },
    falafel: {
        name: 'فلافل', cat: 'breakfast', price: 5, sizes: [{ name: '6 حبات' }, { name: '12 حبة', price: 10 }], hot: true,
        short: 'مقرمشة من برّا وخضرا من جوّا',
        img: '1593001872095-7d5b3868fb1d', alt: 'حبات فلافل مقرمشة، ووحدة مفتوحة خضرا من جوّا',
        ingredients: ['حمص', 'بقدونس', 'كزبرة', 'بصل', 'ثوم', 'كمون', 'سمسم'],
        extras: [{ name: 'طحينة', price: 2 }, { name: 'مخلل', price: 2 }, { name: 'خبز زيادة', price: 2 }],
        story: 'لونها الأخضر من البقدونس والكزبرة. بتنقلى وقت الطلب، عشان توصلك بتقرمش.',
        with: ['hummus', 'foul', 'kaak']
    },
    kaak: {
        name: 'كعك القدس', cat: 'breakfast', city: 'jerusalem', price: 8,
        short: 'كعك بالسمسم مع بيض وفلافل وزعتر',
        img: '1785398606165-4b8f011d70d0', alt: 'كعك بالسمسم',
        ingredients: ['طحين', 'سمسم', 'خميرة', 'زعتر', 'بيض', 'فلافل'],
        extras: [{ name: 'جبنة بيضا', price: 4 }, { name: 'بيضة زيادة', price: 2 }, { name: 'زعتر زيادة', price: 1 }],
        story: 'كعكة طويلة مليانة سمسم، بتنشق بالإيد وبتتغمّس بالزعتر. فطور بيمشي معك بالطريق.',
        with: ['falafel', 'minttea', 'hummus']
    },
    // ---------- الغدا ----------
    musakhan: {
        name: 'مسخّن', cat: 'lunch', city: 'jenin', price: 35, sizes: [{ name: 'لشخص' }, { name: 'لشخصين', price: 65 }, { name: 'سدر للعيلة', price: 170 }], hot: true,
        short: 'خبز طابون وبصل بالسمّاق ودجاج محمّر',
        src: 'image/musakhan.jpg', alt: 'مسخّن: خبز وبصل بالسمّاق ودجاج محمّر ولوز',
        ingredients: ['خبز طابون', 'دجاج', 'بصل', 'سمّاق', 'زيت زيتون', 'لوز'],
        extras: [{ name: 'رغيف طابون زيادة', price: 6 }, { name: 'لوز زيادة', price: 5 }, { name: 'لبن', price: 4 }],
        story: 'أكلة موسم الزيت: أول عصرة زيتون بتنزل على رغيف الطابون، وفوقها البصل والسمّاق. وبتنأكل بالإيد.',
        with: ['lentil', 'salad', 'lemonade']
    },
    maqluba: {
        name: 'مقلوبة', cat: 'lunch', price: 35, sizes: [{ name: 'لشخص' }, { name: 'لشخصين', price: 65 }, { name: 'سدر للعيلة', price: 160 }], hot: true,
        short: 'رز وباذنجان ودجاج، وبتنقلب قدامك',
        img: '1603496987674-79600a000f55', alt: 'مقلوبة: دجاج محمّر على رز',
        ingredients: ['رز', 'دجاج', 'باذنجان', 'زهرة', 'بهارات', 'لوز'],
        extras: [{ name: 'لبن', price: 4 }, { name: 'باذنجان زيادة', price: 5 }, { name: 'لوز زيادة', price: 5 }],
        story: 'بتنرصّ بالطنجرة طبقة طبقة، وآخر إشي بتنقلب على السدر. لحظة رفع الطنجرة الكل بيسكت.',
        with: ['salad', 'lentil', 'knafeh']
    },
    qidreh: {
        name: 'قدرة خليلية', cat: 'lunch', city: 'hebron', price: 45, sizes: [{ name: 'لشخص' }, { name: 'لشخصين', price: 85 }, { name: 'سدر للعيلة', price: 220 }], hot: true,
        short: 'رز ولحمة وحمص وثوم بقدرة فخّار',
        img: '1634324092526-91f5e878b72f', alt: 'رز ولحمة وحمص وثوم',
        ingredients: ['رز', 'لحمة', 'حمص', 'رؤوس ثوم', 'سمنة بلدية', 'بهارات'],
        extras: [{ name: 'لحمة زيادة', price: 18 }, { name: 'لبن', price: 4 }, { name: 'صنوبر', price: 6 }],
        story: 'اسمها من القدرة، جرّة الفخّار اللي بتنطبخ فيها بالفرن. رؤوس الثوم بتستوي كاملة وبتصير زي الزبدة.',
        with: ['salad', 'lemonade', 'knafeh']
    },
    sayadieh: {
        name: 'صيّادية', cat: 'lunch', city: 'jaffa', price: 45, sizes: [{ name: 'لشخص' }, { name: 'لشخصين', price: 85 }, { name: 'سدر للعيلة', price: 210 }], hot: true,
        short: 'سمك ورز وبصل محمّر',
        img: '1661081090288-fd8ffc486dd7', alt: 'سمكة كاملة على رز مع ليمون',
        ingredients: ['سمك', 'رز', 'بصل محمّر', 'كمون', 'ليمون', 'صنوبر'],
        extras: [{ name: 'طحينة', price: 3 }, { name: 'صنوبر زيادة', price: 6 }, { name: 'ليمون زيادة', price: 1 }],
        story: 'أكلة الصيّادين، ومن هون اسمها. لون الرز الأسمر من البصل، بيتحمّر عالهادي لحد ما يصير بلون الخشب.',
        with: ['salad', 'lemonade', 'lentil']
    },
    zibdiyeh: {
        name: 'زبدية جمبري', cat: 'lunch', city: 'gaza', price: 50, hot: true,
        short: 'جمبري وبندورة وفلفل بزبدية فخّار',
        img: '1677497121406-c8590012c485', crop: '&crop=focalpoint&fp-x=0.49&fp-y=0.55&fp-z=1.5&bri=12', alt: 'جمبري بزبدية فخّار',
        ingredients: ['جمبري', 'بندورة', 'فلفل حار', 'ثوم', 'شبت', 'صنوبر'],
        extras: [{ name: 'حار زيادة', price: 1 }, { name: 'خبز زيادة', price: 2 }],
        story: 'الزبدية هي صحن الفخّار نفسه: بتندقّ فيه البهارات، وبيفوت على الفرن، وبيوصل السفرة بيغلي.',
        with: ['salad', 'lemonade', 'sumaqiyya']
    },
    sumaqiyya: {
        name: 'سمّاقية', cat: 'lunch', city: 'gaza', price: 25, sizes: [{ name: 'صحن وسط' }, { name: 'صحن كبير', price: 40 }],
        short: 'سمّاق ولحمة وسلق وحمص',
        img: '1659603646708-2e6db467b5e4', alt: 'يخنة سلق وبقول بصحن فخّار',
        ingredients: ['سمّاق', 'لحمة', 'سلق', 'حمص', 'طحينة حمرا', 'عين جرادة'],
        extras: [{ name: 'خبز زيادة', price: 2 }, { name: 'شطة غزاوية', price: 1 }],
        story: 'أكلة الأفراح والعيد بغزة. بتنسكب بالصحون وبتنأكل باردة، وصحونها بتلفّ على الجيران.',
        with: ['zibdiyeh', 'salad', 'harisa']
    },
    // ---------- جنب الأكل ----------
    warak: {
        name: 'ورق عنب', cat: 'side', price: 20, sizes: [{ name: 'صحن وسط' }, { name: 'صحن كبير', price: 35 }],
        short: 'محشي رز، ومطبوخ بالليمون',
        img: '1786174045070-be6a0da3a39d', alt: 'ورق عنب محشي مع ليمون وخس',
        ingredients: ['ورق عنب', 'رز', 'بندورة', 'بقدونس', 'ليمون', 'زيت زيتون'],
        extras: [{ name: 'لبن', price: 4 }, { name: 'ليمون زيادة', price: 1 }],
        story: 'لفّته قد الإصبع، وكل حبة ملفوفة بالإيد. لمّة اللفّ لحالها نص المتعة.',
        with: ['lentil', 'salad', 'musakhan']
    },
    lentil: {
        name: 'شوربة عدس', cat: 'side', price: 10, hot: true,
        short: 'عدس وكمون وعصرة ليمون',
        img: '1605909388460-74ec8b204127', alt: 'صحن شوربة برتقالية على طاولة خشب',
        ingredients: ['عدس', 'بصل', 'جزر', 'كمون', 'ليمون'],
        extras: [{ name: 'خبز محمّص', price: 2 }, { name: 'ليمون زيادة', price: 1 }],
        story: 'أول صحن على السفرة بالشتا. بسيطة ودافية، وعصرة الليمون آخر إشي.',
        with: ['musakhan', 'warak', 'salad']
    },
    salad: {
        name: 'سلطة عربية', cat: 'side', price: 8,
        short: 'بندورة وخيار وبصل، مفرومة ناعم',
        img: '1746274394124-141a1d1c5af3', crop: '&crop=focalpoint&fp-x=0.62&fp-y=0.47&fp-z=2.1', alt: 'صحن سلطة بندورة وخيار وبصل',
        ingredients: ['بندورة', 'خيار', 'بصل', 'بقدونس', 'ليمون', 'زيت زيتون'],
        extras: [{ name: 'طحينة', price: 2 }, { name: 'فلفل حار', price: 1 }],
        story: 'كل ما كان الفرم أنعم، كانت أطيب. بتنعمل وقت الطلب عشان تضلها تقرمش.',
        with: ['maqluba', 'qidreh', 'sayadieh']
    },
    // ---------- الحلو ----------
    knafeh: {
        name: 'كنافة نابلسية', cat: 'sweet', city: 'nablus', price: 10, sizes: [{ name: 'قطعة' }, { name: 'صينية للعيلة', price: 80 }], hot: true,
        short: 'جبنة نابلسية وقطر وفستق',
        src: 'https://upload.wikimedia.org/wikipedia/commons/2/24/Cheese_Soft_Konafah.jpg', pos: '96% 50%', alt: 'كنافة نابلسية بالجبنة والفستق',
        ingredients: ['عجينة كنافة', 'جبنة نابلسية', 'سمنة', 'قطر', 'فستق'],
        extras: [{ name: 'قطر زيادة', price: 1 }, { name: 'فستق زيادة', price: 3 }],
        story: 'لازم تنأكل سخنة، والجبنة لسا بتمطّ. ومن نابلس طلعت، وأهلها ما بيقبلوا نقاش بالموضوع.',
        with: ['coffee', 'minttea', 'harisa']
    },
    harisa: {
        name: 'هريسة', cat: 'sweet', price: 6, sizes: [{ name: 'قطعة' }, { name: 'صينية للعيلة', price: 50 }],
        short: 'سميد وقطر ولوز',
        img: '1772469625117-412cb49042e6', alt: 'قطع حلو بالسميد مغطاة باللوز',
        ingredients: ['سميد', 'سمنة', 'لبن', 'قطر', 'لوز'],
        extras: [{ name: 'لوز زيادة', price: 2 }, { name: 'قشطة', price: 4 }],
        story: 'الصينية بتطلع من الفرن وبيندلق عليها القطر وهي بتغلي. اسمع الصوت.',
        with: ['coffee', 'minttea', 'knafeh']
    },
    qatayef: {
        name: 'قطايف', cat: 'sweet', price: 12, sizes: [{ name: '4 حبات' }, { name: '8 حبات', price: 22 }],
        short: 'عصافيري محشية قشطة، وعليها فستق',
        src: 'https://images.pexels.com/photos/36355419/pexels-photo-36355419.jpeg?auto=compress&cs=tinysrgb&w=1100', zoom: 1.5, pos: '45% 100%', alt: 'قطايف عصافيري محشية قشطة وعليها فستق',
        ingredients: ['عجينة قطايف', 'قشطة', 'فستق', 'ماء زهر', 'قطر'],
        extras: [{ name: 'قطر زيادة', price: 2 }, { name: 'فستق زيادة', price: 3 }],
        story: 'ريحة رمضان. بتنخبز على وجه واحد، وبتنطوى نص طيّة على القشطة، وبيندلق عليها القطر آخر إشي.',
        with: ['minttea', 'coffee', 'knafeh']
    },
    // ---------- المشروبات ----------
    minttea: {
        name: 'شاي بالنعنع', cat: 'drink', price: 3, sizes: [{ name: 'كاسة' }, { name: 'إبريق', price: 12 }], hot: true,
        short: 'نعنع أخضر من القوّار للكاسة',
        img: '1567708415681-d1d249e182eb', alt: 'كاسات فيها نعنع أخضر',
        ingredients: ['شاي', 'نعنع أخضر', 'سكر'],
        extras: [{ name: 'مرمية بدل النعنع', price: 0 }, { name: 'بدون سكر', price: 0 }],
        story: 'ما بتنتهي قعدة بدونه. وإذا انعرض عليك كاسة تانية، يعني القعدة لسا بأولها.',
        with: ['knafeh', 'harisa', 'kaak']
    },
    coffee: {
        name: 'قهوة', cat: 'drink', price: 5, sizes: [{ name: 'فنجان' }, { name: 'دلّة', price: 20 }], hot: true,
        short: 'مغلية على مهل، مع هيل',
        img: '1661685249316-a06e692e1cb2', crop: '&crop=focalpoint&fp-x=0.5&fp-y=0.62&fp-z=1.5', alt: 'فنجان قهوة على مفرش مطرّز أحمر',
        ingredients: ['قهوة', 'هيل'],
        extras: [{ name: 'سادة', price: 0 }, { name: 'وسط', price: 0 }],
        story: 'أول إشي بينعرض على الضيف. احكيلنا كيف سكّرها، والباقي علينا.',
        with: ['knafeh', 'harisa', 'qatayef']
    },
    lemonade: {
        name: 'ليمون بالنعنع', cat: 'drink', price: 10, sizes: [{ name: 'كاسة' }, { name: 'جاط', price: 30 }],
        short: 'ليمون طازة ونعنع وثلج',
        img: '1555949366-819808d99159', alt: 'كاسة ليمون بالنعنع والثلج',
        ingredients: ['ليمون', 'نعنع', 'سكر', 'ثلج'],
        extras: [{ name: 'نعنع زيادة', price: 0 }, { name: 'بدون سكر', price: 0 }],
        story: 'حامض وبارد، وبيمشي مع كل إشي فيه رز أو سمك.',
        with: ['sayadieh', 'musakhan', 'zibdiyeh']
    }
};

// عروض سفرة العيلة (index.html)
var OFFERS = {
    friday:  { name: 'لمّة الجمعة (4 أشخاص)', price: 140 },
    sidr:    { name: 'سدر مسخّن (6 أشخاص)', price: 200 },
    azoomeh: { name: 'العزومة الكبيرة (10 أشخاص)', price: 420 }
};
// ======بيانات المطعم :: end======


// ======أدوات مشتركة :: start======
// كل سطر بالسلة إله مفتاح: الأكلة|الحجم|الإضافات   مثال: musakhan|1|0,2
function makeKey(id, size, extras) {
    var ex = (extras || []).join(',');
    return size || ex ? id + '|' + (size || 0) + '|' + ex : id;
}
function readKey(key) {
    var p = String(key).split('|');
    var item = Object.prototype.hasOwnProperty.call(DISHES, p[0]) ? DISHES[p[0]] : Object.prototype.hasOwnProperty.call(OFFERS, p[0]) ? OFFERS[p[0]] : null;
    if (!item) return null;
    var size = item.sizes ? item.sizes[Number(p[1]) || 0] : null;
    var extras = (p[2] ? p[2].split(',') : []).map(function (i) { return (item.extras || [])[i]; }).filter(Boolean);
    // السعر = سعر الحجم + الإضافات، وإذا في رقم ناقص بيرجع null
    var parts = [size && Number(p[1]) ? size.price : item.price].concat(extras.map(function (x) { return x.price; }));
    var price = parts.every(function (n) { return typeof n === 'number'; }) ? parts.reduce(function (a, b) { return a + b; }, 0) : null;
    var note = [size && size.name].concat(extras.map(function (x) { return x.name; })).filter(Boolean).join('، ');
    return { id: p[0], item: item, name: item.name, note: note, price: price };
}
function money(n) { return typeof n === 'number' ? n + ' ' + CURRENCY : 'اسأل عن السعر'; }

// صورة الأكلة بالمقاس المطلوب، أو الشعار إذا ما في صورة
function photo(d, w, h, lazy) {
    if (!d.img && !d.src) {
        return '<span class="nophoto"><img src="image/logo-mark.svg" alt=""><b>الصورة قريباً</b></span>';
    }
    var src = d.src || 'https://images.unsplash.com/photo-' + d.img + '?q=85&fm=jpg&fit=crop&w=' + w + '&h=' + h + (d.crop || '');
    var css = (d.pos ? 'object-position: ' + d.pos + ';' : '') + (d.zoom ? 'transform: scale(' + d.zoom + '); transform-origin: ' + (d.pos || 'center') : '');
    var img = '<img src="' + src.replace(/&/g, '&amp;') + '" alt="' + d.alt + '"' + (lazy ? ' loading="lazy"' : '') + (css ? ' style="' + css + '"' : '') + '>';
    return d.zoom ? '<span class="crop">' + img + '</span>' : img;
}

// كرت الأكلة (المنيو، و"بيمشي معها" بصفحة الأكلة)
function dishCard(id) {
    var d = DISHES[id];
    return '<article class="dish" data-id="' + id + '">' +
        '<a class="a1" href="dish.html?id=' + id + '" tabindex="-1" aria-hidden="true">' + photo(d, 640, 760, true) + '</a>' +
        '<div class="a2">' +
            '<h3 class="p1"><a href="dish.html?id=' + id + '">' + d.name + '</a></h3>' +
            '<p class="p2">' + d.short + '</p>' +
            '<div class="d1">' +
                '<p class="s1">' + money(d.price) + '</p>' +
                '<button type="button" class="s2" data-add="' + id + '" aria-label="أضف ' + d.name + ' للطلب">+</button>' +
            '</div>' +
        '</div>' +
    '</article>';
}
// ======أدوات مشتركة :: end======
