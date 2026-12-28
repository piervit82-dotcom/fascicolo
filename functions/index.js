// EssereInRegola — mail di benvenuto alla prima iscrizione.
// Parte da sola quando nasce un account nuovo (Google o email e password).
// Una volta sola per account: prima di spedire segna benvenuti/{uid}; se il segno c'è già, non rispedisce.
// Se la posta non risponde, l'iscrizione è già fatta lo stesso e Firebase riprova da solo.
// La password della casella non sta qui: è in Secret Manager col nome SMTP_PASSWORD.
const functions = require('firebase-functions/v1');
const { defineSecret } = require('firebase-functions/params');
const admin = require('firebase-admin');
const nodemailer = require('nodemailer');
const { mailBenvenuto } = require('./benvenuto');

admin.initializeApp();
const SMTP_PASSWORD = defineSecret('SMTP_PASSWORD');
const MITTENTE = 'info@essereinregola.it';
const RISPOSTE = 'assistenza@essereinregola.it';

exports.benvenuto = functions
  .region('europe-west1')
  .runWith({ secrets: [SMTP_PASSWORD], failurePolicy: true, timeoutSeconds: 60, memory: '256MB' })
  .auth.user().onCreate(async (user) => {
    if (!user.email) return null;
    const segno = admin.firestore().collection('benvenuti').doc(user.uid);
    const fatto = await segno.get();
    if (fatto.exists && fatto.data().spedita) return null;
    const { oggetto, testo, html } = mailBenvenuto(user.displayName);
    const posta = nodemailer.createTransport({
      host: 'smtp.ionos.it', port: 465, secure: true,
      auth: { user: MITTENTE, pass: SMTP_PASSWORD.value() }
    });
    await posta.sendMail({
      from: { name: 'EssereInRegola', address: MITTENTE },
      replyTo: RISPOSTE,
      to: user.email,
      subject: oggetto,
      text: testo,
      html
    });
    await segno.set({ spedita: true, quando: admin.firestore.FieldValue.serverTimestamp() });
    functions.logger.info('Benvenuto spedito', { account: user.uid.slice(0, 6) + '…' });
    return null;
  });
