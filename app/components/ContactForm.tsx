'use client';

import { useState } from 'react';
import { Send, LoaderCircle, CheckCircle2 } from 'lucide-react';

/**
 * Formulaire de contact. Poste sur /api/contact, qui enregistre le message
 * puis notifie par email.
 *
 * Le meme composant sert sur salorie.com : la prop `site` indique d'ou vient
 * le message, et `action` permet d'y viser l'API de salistar (les deux sites
 * partagent un seul tableau de bord — un seul endroit a consulter).
 */
export function ContactForm({
  site = 'salistar.com',
  action = '/api/contact',
  langue = 'fr',
}: {
  site?: string;
  action?: string;
  langue?: 'fr' | 'en' | 'ar';
}) {
  const [envoi, setEnvoi] = useState(false);
  const [envoye, setEnvoye] = useState(false);
  const [erreur, setErreur] = useState('');

  const t = {
    fr: { nom: 'Nom', email: 'E-mail', sujet: 'Sujet', message: 'Message', envoyer: 'Envoyer le message', envoiEnCours: 'Envoi…', merci: 'Message envoyé. Je réponds en général sous 24 heures.', autre: 'Envoyer un autre message', echec: 'Le message n’est pas parti. Réessayez dans un instant.', hors: 'Le serveur ne répond pas. Écrivez-moi par e-mail.' },
    en: { nom: 'Name', email: 'Email', sujet: 'Subject', message: 'Message', envoyer: 'Send message', envoiEnCours: 'Sending…', merci: 'Message sent. I usually reply within 24 hours.', autre: 'Send another message', echec: 'The message was not sent. Please try again in a moment.', hors: 'The server is not responding. Please email me instead.' },
    ar: { nom: 'الاسم', email: 'البريد الإلكتروني', sujet: 'الموضوع', message: 'الرسالة', envoyer: 'إرسال الرسالة', envoiEnCours: 'جارٍ الإرسال…', merci: 'تم إرسال الرسالة. أرد عادة خلال 24 ساعة.', autre: 'إرسال رسالة أخرى', echec: 'لم تُرسل الرسالة. حاول مرة أخرى بعد قليل.', hors: 'الخادم لا يستجيب. راسلني عبر البريد الإلكتروني.' },
  }[langue];

  async function soumettre(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErreur('');
    setEnvoi(true);

    const donnees = new FormData(e.currentTarget);
    try {
      const r = await fetch(action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: donnees.get('name'),
          email: donnees.get('email'),
          subject: donnees.get('subject'),
          message: donnees.get('message'),
          website: donnees.get('website'), // piege a robots
          site,
        }),
      });
      const data = await r.json().catch(() => ({}));
      if (!r.ok || !data.ok) {
        setErreur((langue === 'fr' && data.error) || t.echec);
        return;
      }
      setEnvoye(true);
    } catch {
      setErreur(t.hors);
    } finally {
      setEnvoi(false);
    }
  }

  if (envoye) {
    return (
      <div className="merci" role="status">
        <CheckCircle2 size={30} style={{ color: 'var(--or)', marginBlockEnd: 12 }} />
        <p>{t.merci}</p>
        <button type="button" className="btn vide" style={{ marginBlockStart: '1.25rem' }} onClick={() => setEnvoye(false)}>{t.autre}</button>
      </div>
    );
  }

  return (
    <form onSubmit={soumettre} className="formulaire">
      {/* Champ piège : caché aux humains, rempli par les robots. */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="sr" />
      <div className="paire">
        <label>{t.nom}<input name="name" autoComplete="name" maxLength={120} /></label>
        <label>{t.email}<input name="email" type="email" required autoComplete="email" /></label>
      </div>
      <label>{t.sujet}<input name="subject" maxLength={200} /></label>
      <label>{t.message}<textarea name="message" required rows={5} minLength={10} /></label>
      {erreur && <p className="erreur" role="alert">{erreur}</p>}
      <button type="submit" disabled={envoi} className="btn plein">
        {envoi ? <LoaderCircle size={18} className="animate-spin" /> : <Send size={18} />}
        {envoi ? t.envoiEnCours : t.envoyer}
      </button>
    </form>
  );
}
