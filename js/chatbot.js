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
      reply: () => "Passport photos: Normal (45x35) is GH₵30, softcopy or hardcopy. American size (50x50) is GH₵60 hardcopy or GH₵40 softcopy. A 3-picture normal shoot (5x7) is GH₵100. See the full list on the Services page."
    },
    {
      keywords: ['photoshoot','outfit','studio shoot'],
      reply: () => "Studio photoshoots: 5 pictures in one outfit is GH₵150, and 10 pictures in two outfits is GH₵300 — both hardcopy or softcopy, in studio."
    },
    {
      keywords: ['family'],
      reply: () => "Family shoots scale with group size: 2 people (3 pics) GH₵200, 3 people (3 pics) GH₵300, 4 people (4 pics) GH₵400, 5 people (5 pics) GH₵500, 6 people (6 pics) GH₵600."
    },
    {
      keywords: ['couple'],
      reply: () => "A couple shoot — 3 pictures in one outfit, hardcopy or softcopy — is GH₵200."
    },
    {
      keywords: ['traditional'],
      reply: () => "A traditional wear shoot (3 pictures, hardcopy or softcopy) is GH₵200."
    },
    {
      keywords: ['graduation','convocation'],
      reply: () => "Graduation shoots are GH₵200 for 3 pictures (digital or printed 5x7). Please book at least 3 days before your shoot."
    },
    {
      keywords: ['frame','framing'],
      reply: () => "Frames range from GH₵250 (6x8) up to GH₵1,000 (24x36). Full sizes and prices are on the Services page under Frames."
    },
    {
      keywords: ['birthday','party'],
      reply: () => "Birthday party shoots: 25 copies is GH₵800 (GH₵1,600 with video), 50 copies is GH₵1,500 (GH₵3,000 with video)."
    },
    {
      keywords: ['outdooring','naming'],
      reply: () => "Outdooring / naming shoots: 25 copies is GH₵800 (GH₵1,600 with video), 50 copies is GH₵1,500 (GH₵3,000 with video)."
    },
    {
      keywords: ['engagement'],
      reply: () => "Engagement / traditional packages: 50 copies is GH₵1,500, or GH₵3,500 with video and a photobook."
    },
    {
      keywords: ['wedding','white wedding'],
      reply: () => "White wedding packages: 180 copies with coverage-only video is GH₵6,500, and 300 copies with trailer + full coverage video is GH₵8,000."
    },
    {
      keywords: ['funeral'],
      reply: () => "Funeral packages (one day): 300 copies with trailer and full coverage video, pendrive or photobook, is GH₵8,000."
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
      reply: () => "Prices depend on the service — passport photos start at GH₵30, studio shoots from GH₵150, and full wedding coverage from GH₵6,500. Check the Services page for the complete list, or tell me which shoot you're after."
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
