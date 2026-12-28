/* The report page: a mistake in one of the game's translations, sent to a private Google Sheet (tools/report-sheet.gs).
   The game opens it as report.html?lang=ru&v=1.1. */
(function () {
  'use strict';
  const SHEET = 'https://script.google.com/macros/s/AKfycby-U88LXb8SZXcjbwBv65ApkyaLizsIhMN67yrwYBrBTCLLB0EMaBuhAAYT21peRswGqA/exec';   // the script's address: https://script.google.com/macros/s/…/exec
  const T = {
    en: { title: 'Report a translation mistake', h1: 'Found a mistake in the translation?', lede: 'The translations are a beta, and you know your language better than we do. Tell us what is wrong and we can mend it in an update.',
      lang: 'Language', pick: 'Choose a language', now: 'What does it say now?', nowTip: 'Copy it, or write it as you remember it', better: 'What should it say?', where: 'Where did you see it?', whereTip: 'For example: the Politics panel', opt: 'optional',
      send: 'Send', sending: 'Sending…', thanks: 'Thank you!', got: 'Your report has arrived.', again: 'Report another one', fail: 'That didn’t go through. Please try again in a moment.', empty: 'First tell us what it says now.', noLang: 'First choose the language.',
      priv: 'We don’t ask who you are. What you write is kept in a private sheet at Google.', home: 'About the game' },
    es: { title: 'Avisar de un error de traducción', h1: '¿Has visto un error en la traducción?', lede: 'Las traducciones están en beta, y tú conoces tu idioma mejor que nosotros. Cuéntanos qué está mal y podremos corregirlo en una actualización.',
      lang: 'Idioma', pick: 'Elige un idioma', now: '¿Qué dice ahora?', nowTip: 'Cópialo o escríbelo como lo recuerdes', better: '¿Qué debería decir?', where: '¿Dónde lo has visto?', whereTip: 'Por ejemplo: en Política', opt: 'opcional',
      send: 'Enviar', sending: 'Enviando…', thanks: '¡Gracias!', got: 'Tu aviso ha llegado.', again: 'Avisar de otro error', fail: 'No se ha podido enviar. Inténtalo de nuevo en un momento.', empty: 'Primero cuéntanos qué dice ahora.', noLang: 'Primero elige el idioma.',
      priv: 'No te preguntamos quién eres. Lo que escribes se guarda en una hoja privada de Google.', home: 'Sobre el juego' },
    pt: { title: 'Avisar sobre um erro de tradução', h1: 'Encontrou um erro na tradução?', lede: 'As traduções estão em beta, e você conhece seu idioma melhor do que nós. Conte o que está errado, e poderemos corrigir em uma atualização.',
      lang: 'Idioma', pick: 'Escolha um idioma', now: 'O que está escrito agora?', nowTip: 'Copie ou escreva como você se lembra', better: 'O que deveria estar escrito?', where: 'Onde você viu?', whereTip: 'Por exemplo: em Política', opt: 'opcional',
      send: 'Enviar', sending: 'Enviando…', thanks: 'Obrigado!', got: 'Seu aviso chegou.', again: 'Avisar sobre outro erro', fail: 'Não foi possível enviar. Tente de novo daqui a pouco.', empty: 'Primeiro conte o que está escrito agora.', noLang: 'Primeiro escolha o idioma.',
      priv: 'Não perguntamos quem você é. O que você escreve fica em uma planilha privada do Google.', home: 'Sobre o jogo' },
    fr: { title: 'Signaler une erreur de traduction', h1: 'Une erreur dans la traduction ?', lede: 'Les traductions sont en bêta, et vous connaissez votre langue mieux que nous. Dites-nous ce qui ne va pas : nous pourrons le corriger dans une mise à jour.',
      lang: 'Langue', pick: 'Choisissez une langue', now: 'Que dit le texte actuel ?', nowTip: 'Copiez-le, ou écrivez-le de mémoire', better: 'Que devrait-il dire ?', where: 'Où l’avez-vous vu ?', whereTip: 'Par exemple : dans Politique', opt: 'facultatif',
      send: 'Envoyer', sending: 'Envoi…', thanks: 'Merci !', got: 'Votre message est bien arrivé.', again: 'Signaler une autre erreur', fail: 'L’envoi n’a pas abouti. Réessayez dans un instant.', empty: 'Dites-nous d’abord ce que dit le texte actuel.', noLang: 'Choisissez d’abord la langue.',
      priv: 'Nous ne vous demandons pas qui vous êtes. Ce que vous écrivez est conservé dans une feuille Google privée.', home: 'À propos du jeu' },
    de: { title: 'Übersetzungsfehler melden', h1: 'Einen Fehler in der Übersetzung gefunden?', lede: 'Die Übersetzungen sind noch in der Beta, und du kennst deine Sprache besser als wir. Sag uns, was nicht stimmt, dann können wir es in einem Update beheben.',
      lang: 'Sprache', pick: 'Wähle eine Sprache', now: 'Was steht jetzt da?', nowTip: 'Kopiere es oder schreib es aus dem Gedächtnis', better: 'Was sollte da stehen?', where: 'Wo hast du es gesehen?', whereTip: 'Zum Beispiel: bei Politik', opt: 'freiwillig',
      send: 'Senden', sending: 'Wird gesendet …', thanks: 'Danke!', got: 'Deine Meldung ist angekommen.', again: 'Noch einen Fehler melden', fail: 'Das hat nicht geklappt. Bitte versuch es gleich noch einmal.', empty: 'Sag uns zuerst, was jetzt dasteht.', noLang: 'Wähle zuerst die Sprache.',
      priv: 'Wir fragen nicht, wer du bist. Was du schreibst, liegt in einer privaten Google-Tabelle.', home: 'Über das Spiel' },
    ru: { title: 'Сообщить об ошибке в переводе', h1: 'Нашли ошибку в переводе?', lede: 'Переводы пока в бета-версии, а свой язык вы знаете лучше нас. Напишите, что не так, и мы сможем исправить это в обновлении.',
      lang: 'Язык', pick: 'Выберите язык', now: 'Что написано сейчас?', nowTip: 'Скопируйте или напишите по памяти', better: 'Как должно быть?', where: 'Где вы это увидели?', whereTip: 'Например: в «Политике»', opt: 'необязательно',
      send: 'Отправить', sending: 'Отправляем…', thanks: 'Спасибо!', got: 'Ваше сообщение получено.', again: 'Сообщить о другой ошибке', fail: 'Не удалось отправить. Попробуйте ещё раз чуть позже.', empty: 'Сначала напишите, что там сейчас.', noLang: 'Сначала выберите язык.',
      priv: 'Мы не спрашиваем, кто вы. Ваше сообщение хранится в закрытой таблице Google.', home: 'Об игре' },
    id: { title: 'Laporkan kesalahan terjemahan', h1: 'Menemukan kesalahan terjemahan?', lede: 'Terjemahan ini masih beta, dan Anda lebih mengenal bahasa Anda daripada kami. Beri tahu kami apa yang keliru agar dapat kami perbaiki dalam pembaruan.',
      lang: 'Bahasa', pick: 'Pilih bahasa', now: 'Apa yang tertulis sekarang?', nowTip: 'Salin, atau tulis seingat Anda', better: 'Seharusnya bagaimana?', where: 'Di mana Anda melihatnya?', whereTip: 'Misalnya: di Politik', opt: 'opsional',
      send: 'Kirim', sending: 'Mengirim…', thanks: 'Terima kasih!', got: 'Laporan Anda sudah kami terima.', again: 'Laporkan kesalahan lain', fail: 'Laporan belum terkirim. Coba lagi sebentar lagi.', empty: 'Tuliskan dahulu apa yang tertulis sekarang.', noLang: 'Pilih bahasanya dahulu.',
      priv: 'Kami tidak menanyakan siapa Anda. Tulisan Anda disimpan di lembar Google pribadi.', home: 'Tentang game ini' },
  };
  const $ = s => document.querySelector(s), form = $('#report'), done = $('#sent'), note = $('#note'), button = $('#send'), box = form.elements;
  const asked = new URLSearchParams(location.search), version = (asked.get('v') || '').replace(/[^\w.-]/g, '').slice(0, 12);
  const known = l => Object.prototype.hasOwnProperty.call(T, l);
  let lang = (asked.get('lang') || navigator.language || 'en').slice(0, 2).toLowerCase(), said = '';
  if (!known(lang)) lang = 'en';

  function draw() {
    const t = T[lang];
    document.documentElement.lang = lang;
    document.title = t.title + ' | SedIsa Studios';
    document.querySelectorAll('[data-t]').forEach(e => { e.textContent = t[e.dataset.t]; });
    document.querySelectorAll('[data-tip]').forEach(e => { e.placeholder = t[e.dataset.tip]; });
    note.textContent = said ? t[said] : '';
  }
  const say = key => { said = key; note.textContent = key ? T[lang][key] : ''; };

  box.lang.value = lang === 'en' ? '' : lang;
  box.lang.addEventListener('change', () => { if (box.lang.value) lang = box.lang.value; say(''); draw(); });
  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (button.disabled) return;
    if (!box.lang.value) { say('noLang'); box.lang.focus(); return; }
    if (!box.now.value.trim()) { say('empty'); box.now.focus(); return; }
    button.disabled = true;
    button.textContent = T[lang].sending;
    say('');
    let ok = false;
    try {
      const stop = new AbortController(), late = setTimeout(() => stop.abort(), 25000);
      // (sent as plain text: Google's scripts take no other kind from another site)
      const r = await fetch(SHEET, { method: 'POST', signal: stop.signal, headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ lang: box.lang.value, now: box.now.value, better: box.better.value, where: box.where.value, website: box.website.value, version }) });
      ok = (await r.json()).ok === true;
      clearTimeout(late);
    } catch (err) { /* no connection, or no answer: said below, and what was written stays */ }
    button.disabled = false;
    button.textContent = T[lang].send;
    if (!ok) { say('fail'); return; }
    form.hidden = true;
    done.hidden = false;
    $('#again').focus();
  });
  $('#again').addEventListener('click', () => {
    box.now.value = box.better.value = '';               // (the place stays: the next one is often beside it)
    done.hidden = true;
    form.hidden = false;
    box.now.focus();
  });
  draw();
})();
