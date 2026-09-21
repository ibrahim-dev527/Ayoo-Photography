/* ============================================================
   AYOO — Simple FAQ chatbot.
   Answers from a small keyword-matched knowledge base built on
   the studio's real flyer content. Anything it can't confidently
   answer falls back to a WhatsApp handoff to the owner.
   ============================================================ */

(function(){
  const WHATSAPP_NUMBER = '233244060681';

  function waLink(msg){
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  }

  // Each intent: array of trigger keywords + a response builder.
  const INTENTS = [
    {
      keywords: ['hi','hello','hey','good morning','good afternoon','good evening'],
      reply: () => "Hello! I'm Ayoo's assistant. Ask me about passport photos, photoshoots, family or wedding packages, pricing, location or booking — or tap a suggestion below."
    },
    {
      keywords: ['passport'],
      reply: () => "Passport photos come in three packages: Normal (45x35), American size (50x50), and a 3 picture normal shoot (5x7), all softcopy or hardcopy. Backgrounds are available in red, light green or blue, meeting government, university and international standards. See the full list on the Services page, or tap below to get pricing from Ayoo directly.",
      forceHandoff: true
    },
    {
      keywords: ['photoshoot','outfit','studio shoot'],
      reply: () => "Studio photoshoots come as 5 pictures in one outfit, or 10 pictures in two outfits, both hardcopy or softcopy, in studio. See the Services page for details, or message Ayoo for pricing.",
      forceHandoff: true
    },
    {
      keywords: ['family'],
      reply: () => "Family shoots scale with group size, from 2 people up to 6 people, with pictures included matching the group size. See the Services page for details, or message Ayoo for pricing.",
      forceHandoff: true
    },
    {
      keywords: ['couple'],
      reply: () => "A couple shoot includes 3 pictures in one outfit, hardcopy or softcopy. Message Ayoo for pricing and availability.",
      forceHandoff: true
    },
    {
      keywords: ['traditional'],
      reply: () => "A traditional wear shoot includes 3 pictures, hardcopy or softcopy. Message Ayoo for pricing and availability.",
      forceHandoff: true
    },
    {
      keywords: ['graduation','convocation'],
      reply: () => "Graduation shoots include 3 pictures, digital or printed 5x7. Please book at least 3 days before your shoot, and message Ayoo for pricing.",
      forceHandoff: true
    },
    {
      keywords: ['frame','framing'],
      reply: () => "Frames come in 8 sizes, from 6x8 up to 24x36. Full sizes are on the Services page under Frames, or message Ayoo for pricing.",
      forceHandoff: true
    },
    {
      keywords: ['birthday','party'],
      reply: () => "Birthday party shoots come as 25 copies or 50 copies, hardcopy or softcopy, with video coverage also available. Message Ayoo for pricing.",
      forceHandoff: true
    },
    {
      keywords: ['outdooring','naming'],
      reply: () => "Outdooring and naming shoots come as 25 copies or 50 copies, with video coverage also available. Message Ayoo for pricing.",
      forceHandoff: true
    },
    {
      keywords: ['engagement'],
      reply: () => "Engagement and traditional packages come as 50 copies, or with full video and a photobook. Message Ayoo for pricing.",
      forceHandoff: true
    },
    {
      keywords: ['wedding','white wedding'],
      reply: () => "White wedding packages come as 180 copies or 300 copies, both with pendrive or photobook and full video coverage. Message Ayoo for pricing.",
      forceHandoff: true
    },
    {
      keywords: ['funeral'],
      reply: () => "Funeral packages cover a full day with trailer and full coverage video, pendrive or photobook, at 300 copies. Message Ayoo for pricing.",
      forceHandoff: true
    },
    {
      keywords: ['location','address','where','alajo','direction','directions','map'],
      reply: () => "Ayoo Complex Photo Studio is in Alajo, Accra. You can find directions on the Contact page — tap 'Get Directions' to open Google Maps."
    },
    {
      keywords: ['hour','hours','open','opening','time are you'],
      reply: () => "I don't have exact opening hours on hand — the fastest way to check is to message Ayoo directly on WhatsApp.",
      forceHandoff: true
    },
    {
      keywords: ['book','booking','appointment','reserve','schedule'],
      reply: () => "You can book right on the Contact page — fill the short form and it sends your details straight to Ayoo on WhatsApp for confirmation."
    },
    {
      keywords: ['price','cost','how much','pricing'],
      reply: () => "Pricing is shared directly by Ayoo so it stays accurate for your exact request. Tap below to message the studio on WhatsApp, or tell me which shoot you're after and I can point you to the right package.",
      forceHandoff: true
    },
    {
      keywords: ['phone','call','number','contact'],
      reply: () => "You can reach Ayoo Complex Photo Studio on 024 406 0681, by call or WhatsApp."
    },
    {
      keywords: ['thank','thanks'],
      reply: () => "You're welcome! Let me know if there's anything else."
    }
  ];

  function findIntent(text){
    const t = text.toLowerCase();
    for(const intent of INTENTS){
      if(intent.keywords.some(k => t.includes(k))){
        return intent;
      }
    }
    return null;
  }

  function fallbackMessage(){
    return "I'm not able to answer that one for sure. The best next step is chatting directly with the studio owner — tap below to open WhatsApp.";
  }

  document.addEventListener('DOMContentLoaded', () => {
    const fab = document.getElementById('chat-fab');
    const panel = document.getElementById('chat-panel');
    const closeBtn = document.getElementById('chat-close');
    const body = document.getElementById('chat-body');
    const form = document.getElementById('chat-form');
    const input = document.getElementById('chat-input');
    const suggestions = document.getElementById('chat-suggestions');

    if(!fab || !panel) return;

    let opened = false;

    function toggle(){
      opened = !opened;
      panel.classList.toggle('is-open', opened);
      if(opened && body.children.length === 0){
        addBotMessage("Hi! I'm Ayoo's assistant. Ask me about prices, services, location or booking — I'll do my best, and if I can't answer I'll connect you to the owner on WhatsApp.");
      }
      if(opened) input.focus();
    }

    fab.addEventListener('click', toggle);
    closeBtn.addEventListener('click', toggle);

    function scrollToBottom(){
      body.scrollTop = body.scrollHeight;
    }

    function addUserMessage(text){
      const div = document.createElement('div');
      div.className = 'chat-msg user';
      div.textContent = text;
      body.appendChild(div);
      scrollToBottom();
    }

    function addBotMessage(text, withHandoff){
      const div = document.createElement('div');
      div.className = 'chat-msg bot';
      div.textContent = text;
      if(withHandoff){
        const link = document.createElement('a');
        link.className = 'chat-whatsapp-btn';
        link.target = '_blank';
        link.rel = 'noopener';
        link.href = waLink("Hi Ayoo, I chatted with your website assistant and need more help.");
        link.textContent = 'Chat with Ayoo on WhatsApp';
        div.appendChild(document.createElement('br'));
        div.appendChild(link);
      }
      body.appendChild(div);
      scrollToBottom();
    }

    function addTyping(){
      const div = document.createElement('div');
      div.className = 'chat-msg bot';
      div.id = 'typing-indicator';
      div.innerHTML = '<span class="typing-dots"><span></span><span></span><span></span></span>';
      body.appendChild(div);
      scrollToBottom();
      return div;
    }

    function respond(userText){
      addUserMessage(userText);
      const typingEl = addTyping();
      setTimeout(() => {
        typingEl.remove();
        const intent = findIntent(userText);
        if(intent){
          addBotMessage(intent.reply(), !!intent.forceHandoff);
        } else {
          addBotMessage(fallbackMessage(), true);
        }
      }, 550);
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = input.value.trim();
      if(!val) return;
      input.value = '';
      respond(val);
    });

    if(suggestions){
      suggestions.querySelectorAll('button').forEach(btn => {
        btn.addEventListener('click', () => respond(btn.textContent));
      });
    }
  });
})();
