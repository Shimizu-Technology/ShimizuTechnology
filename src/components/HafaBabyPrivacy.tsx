import type { ReactNode } from 'react';

/** Håfa Baby's privacy policy. Change the date below whenever the wording changes. */
export default function HafaBabyPrivacy({ contact }: { contact: ReactNode }) {
  return <>
    <p>Last updated: December 27, 2026. Håfa Baby is made by Shimizu Technology in Guam. This policy covers the Håfa Baby app and its web pages. Questions or requests: {contact}.</p>
    <p><strong>The short version:</strong> Your baby’s records are private to you and the people you invite. We don’t show ads, sell your information or track you across other apps and websites. AI features are off until you turn them on.</p>

    <h2>Your account</h2>
    <p>Håfa Baby, Håfa Recipes and Håfa Workouts share one Håfa account. You can sign in with Apple, Google, or an email address and password. Clerk handles sign-in.</p>
    <p>Baby is for adults. A child’s profile is a record in your space, not an account.</p>

    <h2>What we save</h2>
    <p>We save what you enter or add:</p>
    <ul>
      <li>Your name in the app, time zone, units and settings.</li>
      <li>Your child’s profile, such as name, due date or birth date, birth details and doctor.</li>
      <li>Care logs, such as feeds, sleep, diapers, medicine, temperature, growth and milestones, plus visits, checklists and doctor questions.</li>
      <li>Your own pregnancy and recovery logs, if you keep them.</li>
      <li>Journal entries, Birth day notes, photos, videos and papers.</li>
      <li>The people you list to call.</li>
      <li>Links, posts and files you save.</li>
      <li>Your Ask questions and the answers.</li>
    </ul>
    <p>Some of this is sensitive health information about you and your child. We use it to run the app for you and the people you share with.</p>
    <p>We remove the hidden location and camera details from the photos and videos you add. Videos added with a version of the app before 1.2.0 (102) may still carry those details, including where and when they were taken.</p>

    <h2>Who can see it</h2>
    <p>You start with a personal space that only you can see. You can also create a family and invite people to it.</p>
    <ul>
      <li><strong>Parents</strong> in the family can see and change what’s in the family space, and their Ask can read it.</li>
      <li><strong>Caregivers</strong> can log care and see care logs, routines, the calendar and the child’s profile. For a doctor visit, they see its name, time, place and who’s going, but not its notes, results, papers, photos or videos. For other events, they see the notes too. They can’t see saved posts, doctor questions, journal entries, Birth day entries, your list of people to call, or most photos and videos. A parent can choose to show a moment, or a milestone’s photos and videos, to them. Their Ask can’t read family records.</li>
      <li><strong>Only you</strong> can see your Ask chats and anything marked Just me.</li>
    </ul>
    <p>When you’re in a family, a parent’s new entries start out shared. You can mark an entry <strong>Just me</strong>, or change how new entries start in Settings → Sharing. Care logs always follow the baby.</p>
    <p>If you leave a family or are removed, you lose access to it. What you logged there stays with the family.</p>

    <h2>AI features</h2>
    <p>AI is off until you turn it on, and you can turn it off at any time. When it’s on, we send OpenAI only what a feature needs:</p>
    <ul>
      <li><strong>Ask:</strong> your question, recent messages in that chat, and the records needed to answer. For general health questions, we search a fixed list of trusted health sites. We try to remove names, dates and contact details from that search first, but some personal details in your question may remain.</li>
      <li><strong>Saved posts:</strong> the text, pictures, sound or video frames from a post you ask us to organize.</li>
      <li><strong>Voice typing (iPhone):</strong> your recording, to turn it into words.</li>
    </ul>
    <p><strong>About voice typing:</strong> The app records only after you tap the microphone. It sends the recording in parts while you talk. Our server deletes each part as soon as it has been turned into words, and never saves it with your records. It keeps the words in memory for up to 15 minutes in case your connection drops. Your phone deletes the recording once the words are in the box. If something goes wrong, your phone keeps it for up to 7 days so you can try again. Cancel stops anything not sent yet, but can’t take back parts already sent.</p>
    <p>AI can be wrong. It isn’t medical advice or an emergency service.</p>

    <h2>Notifications</h2>
    <p>If you turn on reminders, we save a code that lets us reach your phone. Alerts use general words such as “Feed reminder.” They never include your child’s name, notes or health details. A feeding timer on your Lock Screen shows only the timer: its side, times and whether it’s running.</p>

    <h2>Companies that help us run the app</h2>
    <ul>
      <li><strong>Clerk:</strong> sign-in.</li>
      <li><strong>Render:</strong> runs our server.</li>
      <li><strong>Neon:</strong> stores our database.</li>
      <li><strong>Amazon S3:</strong> stores photos, videos and papers.</li>
      <li><strong>OpenAI:</strong> the AI features above.</li>
      <li><strong>Expo, Apple and Google:</strong> notifications and app updates.</li>
      <li><strong>Netlify:</strong> hosts these web pages.</li>
      <li><strong>Sentry, if we turn it on:</strong> tells us when our server has an error, without your health information.</li>
    </ul>
    <p>When you save a link, our server visits that website to read it, sometimes through a download service.</p>
    <p>These companies have their own rules on how long they keep logs and backups, and we can’t promise an exact date for those copies. The app itself has no ad, analytics or crash-tracking software in it.</p>

    <h2>On your phone</h2>
    <p>The app keeps private drafts and recent records on your phone, encrypted. Signing out removes them, so let any unsynced changes finish first. Copies you share or export are yours to look after.</p>

    <h2 id="deletion" tabIndex={-1}>Deleting your information</h2>
    <p>We keep your information until you delete it.</p>
    <ul>
      <li><strong>One entry, photo, video or paper:</strong> Journal entries, milestones and doctor questions go to Recently Deleted for 30 days, with everything attached to them, then are erased. So does a photo, video or paper you take off any entry. You can erase them sooner with Delete now. Other entries, such as care logs and visits, are erased right away with their videos and PDFs, but their photos, and papers you photographed, stay in Recently Deleted for 30 days. Ask chats are erased right away.</li>
      <li><strong>Your Baby data:</strong> Settings → Privacy &amp; data → Delete my Baby data. If you’re in a family, leave it or delete it first. Your Håfa account, Recipes and Workouts stay.</li>
      <li><strong>Your whole Håfa account:</strong> Settings → Privacy &amp; data → Delete my entire Håfa account. This covers Baby, Recipes and Workouts. What you logged in a family stays with the other parents, without your account attached. If you’re the last parent, the family is erased too.</li>
    </ul>
    <p>After an account is deleted we keep a small record that it was deleted, and AI spending totals that aren’t tied to you.</p>
    <p>You can download your Baby records first with Export my Baby data. Photos, videos and papers aren’t in that file. Deleting the app from your phone doesn’t delete your account.</p>
    <p>If you can’t get into the app, email {contact} from your account email. Tell us whether to delete only your Baby data or your whole Håfa account. Please don’t send passwords or health details.</p>

    <h2>Changes</h2>
    <p>We’ll update this page and its date when this policy changes.</p>
  </>;
}
