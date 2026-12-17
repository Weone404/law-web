// Interface words for English and Hindi pages.
export const UI = {
  en: {
    home: 'Home', lastUpdated: 'Last updated', reviewedBy: 'Reviewed by', byFirm: 'By Legal Justice Group',
    inShort: 'In short', onThisPage: 'On this page', sources: 'Sources', freeTool: 'Free tool',
    who: 'Who is this for?', process: 'How does the process work?', scope: 'What is included, and what is not?',
    handles: 'Your advocate handles', included: 'Included', outside: 'Outside this matter', notIncluded: 'Not included',
    time: 'How long does it take?', documents: 'Which documents should you keep ready?', faq: 'Questions people ask',
    judgments: 'Key judgments', related: 'Related reading', guide: 'Guide', keyProvisions: 'Key provisions',
    section: 'Section', covers: 'What it covers', statute: 'Statute text on India Code (Legislative Department, Government of India)',
    advocateFor: 'Advocate for this matter', ctaTitle: 'Need an advocate to read your papers?',
    ctaText: 'Share your documents. An advocate reviews them and replies with your options, the likely timeline and fees. No obligation.',
    ctaBtn: 'Request a review',
    toc: [['who', 'Who this is for'], ['law', 'What the law says'], ['process', 'How it works'], ['scope', 'What is included'], ['time', 'How long it takes'], ['documents', 'Documents to keep ready'], ['faq', 'Questions']],
    assure: [['Confidential', 'What you share stays between you and the advocate.'], ['Options in writing', 'Your choices, the likely timeline and fees, set out clearly.'], ['No obligation', 'You decide whether to go ahead.']],
    howWeWork: 'How we work', switchTo: 'हिंदी में पढ़ें',
  },
  hi: {
    home: 'होम', lastUpdated: 'अंतिम अपडेट', reviewedBy: 'समीक्षा', byFirm: 'लीगल जस्टिस ग्रुप द्वारा',
    inShort: 'संक्षेप में', onThisPage: 'इस पेज पर', sources: 'स्रोत', freeTool: 'मुफ़्त टूल',
    who: 'यह किनके लिए है?', process: 'प्रक्रिया कैसे चलती है?', scope: 'इसमें क्या शामिल है, और क्या नहीं?',
    handles: 'आपके वकील संभालते हैं', included: 'शामिल', outside: 'इस मामले से बाहर', notIncluded: 'शामिल नहीं',
    time: 'इसमें कितना समय लगता है?', documents: 'कौन-से दस्तावेज़ तैयार रखें?', faq: 'लोग अक्सर पूछते हैं',
    judgments: 'अहम फ़ैसले', related: 'और पढ़ें', guide: 'गाइड', keyProvisions: 'मुख्य प्रावधान',
    section: 'धारा', covers: 'किस बारे में', statute: 'India Code पर क़ानून का मूल पाठ (विधायी विभाग, भारत सरकार)',
    advocateFor: 'इस मामले के वकील', ctaTitle: 'क्या कोई वकील आपके कागज़ देखे?',
    ctaText: 'अपने दस्तावेज़ भेजें। वकील उन्हें पढ़कर आपके विकल्प, संभावित समय और फ़ीस लिखकर बताएँगे। कोई बाध्यता नहीं।',
    ctaBtn: 'समीक्षा का अनुरोध करें',
    toc: [['who', 'यह किनके लिए है'], ['law', 'क़ानून क्या कहता है'], ['process', 'प्रक्रिया'], ['scope', 'क्या शामिल है'], ['time', 'कितना समय'], ['documents', 'ज़रूरी दस्तावेज़'], ['faq', 'सवाल-जवाब']],
    assure: [['गोपनीय', 'आप जो बताते हैं, वह आपके और वकील के बीच रहता है।'], ['विकल्प लिखित में', 'आपके विकल्प, संभावित समय और फ़ीस साफ़-साफ़ लिखकर।'], ['कोई बाध्यता नहीं', 'आगे बढ़ना है या नहीं, यह आप तय करते हैं।']],
    howWeWork: 'हम कैसे काम करते हैं', switchTo: 'Read in English',
  },
};
export const HI_ADVOCATES = {
  'rajbir-singh-rana': 'वरिष्ठ अधिवक्ता राजबीर सिंह राणा', 'ravinder-tomar': 'वरिष्ठ अधिवक्ता रविंदर तोमर', 'nitin-rana': 'अधिवक्ता नितिन राणा',
  'rakesh-kumar': 'अधिवक्ता राकेश कुमार', 'nikhil-tomar': 'अधिवक्ता निखिल तोमर', 'meenu-kumari': 'अधिवक्ता मीनू कुमारी',
};
export const formatDateHi = (d) => new Date(`${d}T00:00:00+05:30`).toLocaleDateString('hi-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata' });
