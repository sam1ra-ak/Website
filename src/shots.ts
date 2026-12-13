import seDark from "./assets/shots/se-dashboard-dark.jpg";
import seLight from "./assets/shots/se-dashboard-light.jpg";
import seExam from "./assets/shots/se-exam.jpg";
import seLogin from "./assets/shots/se-login.jpg";
import ctfBoard from "./assets/shots/ctf-board.jpg";
import ctfInstructor from "./assets/shots/ctf-instructor.jpg";
import ctfLeaderboard from "./assets/shots/ctf-leaderboard.jpg";
import ctfSignin from "./assets/shots/ctf-signin.jpg";

export type Shot = { src: string; caption: string };

/** Screenshots of each project, by write-up key. The first one is the card cover. */
export const shots: Record<string, Shot[]> = {
  "secure-exam": [
    { src: seDark, caption: "Security dashboard (dark theme)" },
    { src: seLight, caption: "Security dashboard (light theme)" },
    { src: seExam, caption: "Exam page, locked to one session" },
    { src: seLogin, caption: "Sign-in page" },
  ],
  "ctf-dashboard": [
    { src: ctfBoard, caption: "Challenge board with scores and progress" },
    { src: ctfInstructor, caption: "Instructor view (demo players)" },
    { src: ctfLeaderboard, caption: "Leaderboard (demo players)" },
    { src: ctfSignin, caption: "Sign-in screen" },
  ],
};
