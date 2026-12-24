const clubs = [
  { icon: "🤖", name: "Arduino ба STEM технологи", role: "Мэдээлэл зүйн багш", about: "Хэлхээ угсарч, код бичин, технологийн санаагаа бодит бүтээл болгоно.", category: "Технологи, математик", photo: "images/esp32-sensor-prototype.jpg", photoFit: "contain", photoHeight: 190, color: "#5878d8" },
  { icon: "🎨", name: "Дүрслэх урлаг, зураг", role: "Дүрслэх урлагийн багш", about: "Өнгө, дүрс, олон төрлийн арга барилаар өөрийн санааг бүтээл болгон илэрхийлнэ.", category: "Урлаг", photo: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1000&q=80", color: "#df805b" },
  { icon: "📖", name: "Орос хэл, шүлэг", role: "Орос хэлний багш", about: "Орос хэлээр шүлэг уншиж, дуудлага, үгийн сан болон уран зохиолын мэдрэмжээ хөгжүүлнэ.", category: "Хэл", photo: "https://www.moscowbooks.ru/image/book/816/orig/i816939.jpg?cu=20240731110503", photoLabel: "РУССКАЯ ПОЭЗИЯ · ПУШКИН", photoFit: "contain", color: "#51a28b" },
  { icon: "✍️", name: "Англи хэлээр эсээ бичих", role: "Англи хэлний багш", about: "Санаагаа цэгцэлж, англи хэлээр ойлгомжтой, өөрийн өнгө аястай бичиж сурна.", category: "Хэл", photo: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1000&q=80", color: "#9374cf" },
  { icon: "📐", name: "Бага ангийн математик", role: "Бага ангийн багш", about: "Сэтгэн бодох чадвараа хөгжүүлж, математикийн сонирхолтой бодлого, даалгаврыг хамтдаа бодно.", category: "Технологи, математик", photo: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=1000&q=80", color: "#4195a2" },
  { icon: "🎸", name: "Укүлэлэ", role: "Хөгжмийн багш", about: "Укүлэлэгийн үндсэн аккорд, хэмнэл сурч, дуртай аялгуугаа тоглож эхэлнэ.", category: "Урлаг", photo: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&w=1000&q=80", color: "#d39a4b" },
  { icon: "🌸", name: "Бүжиг, Япон ятга хөгжим", role: "Хөгжмийн багш", about: "Бүжгийн хөдөлгөөн, Япон ятгын аялгуугаар дамжуулан урлаг, соёлтой танилцана.", category: "Урлаг", photos: ["https://souke-kagetsu.sakura.ne.jp/img/DSCN2.JPG", "https://static.wixstatic.com/media/8593e7_3e1dea064c37436cbdcc85a5bbdf7a69~mv2.jpg/v1/fill/w_1620%2Ch_1080%2Cal_c/8593e7_3e1dea064c37436cbdcc85a5bbdf7a69~mv2.jpg"], color: "#cf6f91" },
  { icon: "🎤", name: "Дуулах урлаг", role: "Дууны багш", about: "Дуу хоолойн техник, зөв амьсгалд суралцаж, дуугаар өөрийгөө илэрхийлнэ.", category: "Урлаг", photo: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=1000&q=80", color: "#b070a2" }
];

// Багш бүрийн нэр, зэрэг дэв, амжилтыг энд тус тусад нь бичнэ.
const teachers = [
  { photo: "01.jpg", name: "Нэрээ энд бичнэ үү", rank: "Зэрэг дэв", achievements: "Гаргасан амжилт" },
  { photo: "02.jpg", name: "Нэрээ энд бичнэ үү", rank: "Зэрэг дэв", achievements: "Гаргасан амжилт" },
  { photo: "03.jpg", name: "Нэрээ энд бичнэ үү", rank: "Зэрэг дэв", achievements: "Гаргасан амжилт" },
  { photo: "04.jpg", name: "Нэрээ энд бичнэ үү", rank: "Зэрэг дэв", achievements: "Гаргасан амжилт" },
  { photo: "05.jpg", name: "Нэрээ энд бичнэ үү", rank: "Зэрэг дэв", achievements: "Гаргасан амжилт" },
  { photo: "06.jpg", name: "Нэрээ энд бичнэ үү", rank: "Зэрэг дэв", achievements: "Гаргасан амжилт" },
  { photo: "07.jpg", name: "Нэрээ энд бичнэ үү", rank: "Зэрэг дэв", achievements: "Гаргасан амжилт" },
  { photo: "08.jpg", name: "Нэрээ энд бичнэ үү", rank: "Зэрэг дэв", achievements: "Гаргасан амжилт" },
  { photo: "09.jpg", name: "Нэрээ энд бичнэ үү", rank: "Зэрэг дэв", achievements: "Гаргасан амжилт" }
];
const achievementsStorageKey = "avyas-student-achievements";
const supabaseConfig = window.AVYAS_SUPABASE || {};
const sharedMode = Boolean(window.supabase && supabaseConfig.url && supabaseConfig.publishableKey);
const supabaseClient = sharedMode ? window.supabase.createClient(supabaseConfig.url, supabaseConfig.publishableKey) : null;
let studentAchievements = [];
if (!sharedMode) {
  try { studentAchievements = JSON.parse(localStorage.getItem(achievementsStorageKey) || "[]"); }
  catch { localStorage.removeItem(achievementsStorageKey); }
}
const teacherGrid = document.querySelector(".teacher-grid");
teachers.forEach((teacher, index) => {
  const card = document.createElement("figure");
  card.className = "teacher-card";
  const image = document.createElement("img");
  image.src = `images/teachers/${teacher.photo}`;
  image.alt = `${teacher.name} багшийн зураг`;
  image.loading = "lazy";
  image.onerror = () => {
    image.remove();
    const placeholder = document.createElement("div");
    placeholder.className = "teacher-placeholder";
    placeholder.textContent = "Зураг нэмнэ";
    card.insertBefore(placeholder, caption);
  };
  const caption = document.createElement("figcaption");
  const teacherName = document.createElement("b");
  teacherName.textContent = teacher.name || `Багш ${String(index + 1).padStart(2, "0")}`;
  const teacherRank = document.createElement("small");
  teacherRank.textContent = teacher.rank;
  const teacherAchievements = document.createElement("small");
  teacherAchievements.className = "teacher-achievements";
  teacherAchievements.textContent = teacher.achievements;
  caption.append(teacherName, teacherRank, teacherAchievements);
  card.append(image, caption);
  teacherGrid.append(card);
});

const achievementGrid = document.querySelector(".achievement-grid");
const achievementEmpty = document.querySelector(".achievement-empty");
const achievementForm = document.querySelector(".achievement-form");
const achievementStatus = document.querySelector(".achievement-status");
const achievementPhoto = achievementForm.elements.photo;
const achievementPreview = document.querySelector(".achievement-preview");
const achievementPreviewImage = achievementPreview.querySelector("img");
const achievementManager = document.querySelector(".achievement-manager");
const teacherAccess = document.querySelector("#teacher-access");
const teacherLogin = document.querySelector("#teacher-login");
const teacherLogout = document.querySelector("#teacher-logout");
const teacherAuthStatus = document.querySelector("#teacher-auth-status");
const localStorageNote = document.querySelector(".achievement-local-note");
let currentTeacherSession = null;
clubs.forEach(club => {
  const option = document.createElement("option");
  option.value = club.name;
  option.textContent = club.name;
  achievementForm.elements.club.append(option);
});

function renderAchievements() {
  achievementGrid.replaceChildren();
  achievementEmpty.hidden = studentAchievements.length > 0;
  studentAchievements.forEach(achievement => {
    const card = document.createElement("article");
    card.className = "achievement-card";
    if (achievement.photo) {
      const photo = document.createElement("img");
      photo.className = "achievement-photo";
      photo.src = achievement.photo;
      photo.alt = `${achievement.student} сурагчийн зураг`;
      photo.loading = "lazy";
      photo.onerror = () => photo.remove();
      card.append(photo);
    }
    const badge = document.createElement("span");
    badge.className = "achievement-badge";
    badge.setAttribute("aria-hidden", "true");
    badge.textContent = "🏅";
    const title = document.createElement("h3");
    title.textContent = achievement.title;
    const student = document.createElement("p");
    student.className = "achievement-student";
    student.textContent = achievement.student;
    const context = document.createElement("p");
    context.className = "achievement-context";
    context.textContent = [achievement.club, achievement.teacher].filter(Boolean).join(" · ");
    const event = document.createElement("p");
    event.className = "achievement-event";
    event.textContent = [achievement.event, achievement.year].filter(Boolean).join(" · ");
    card.append(badge, title, student);
    if (context.textContent) card.append(context);
    if (event.textContent) card.append(event);
    if (achievement.detail) {
      const detail = document.createElement("p");
      detail.className = "achievement-detail";
      detail.textContent = achievement.detail;
      card.append(detail);
    }
    const signedInEmail = currentTeacherSession?.user?.email?.trim().toLowerCase();
    const canDeleteAchievement = !sharedMode || signedInEmail === "sundui920@gmail.com" || (currentTeacherSession && (achievement.createdBy === currentTeacherSession.user.id || (!achievement.createdBy && achievement.teacher?.trim().toLowerCase() === signedInEmail)));
    if (canDeleteAchievement) {
      const removeButton = document.createElement("button");
      removeButton.type = "button";
      removeButton.className = "achievement-delete";
      removeButton.textContent = "Устгах";
      removeButton.setAttribute("aria-label", `${achievement.student} сурагчийн амжилтыг устгах`);
      removeButton.addEventListener("click", async event => {
        event.stopPropagation();
        if (!window.confirm(`“${achievement.title}” амжилтыг устгах уу?`)) return;
        removeButton.disabled = true;
        removeButton.textContent = "Устгаж байна…";
        try {
          if (sharedMode) {
            const { error } = await supabaseClient.from("student_achievements").delete().eq("id", achievement.id);
            if (error) throw error;
            studentAchievements = studentAchievements.filter(item => item.id !== achievement.id);
            renderAchievements();
            const { error: storageError } = await supabaseClient.storage.from("student-achievements").remove([achievement.photoPath]);
            if (storageError) window.alert("Амжилт устсан боловч зургийн файлыг устгахад алдаа гарлаа.");
          } else {
            studentAchievements = studentAchievements.filter(item => item !== achievement);
            localStorage.setItem(achievementsStorageKey, JSON.stringify(studentAchievements));
            renderAchievements();
          }
        } catch (error) {
          removeButton.disabled = false;
          removeButton.textContent = "Устгах";
          window.alert(`Устгаж чадсангүй: ${error?.message || "Тодорхойгүй алдаа"}`);
        }
      });
      card.append(removeButton);
    }    achievementGrid.append(card);
  });
}

function compressAchievementPhoto(file) {
  return new Promise((resolve, reject) => {
    const source = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      const scale = Math.min(1, 900 / Math.max(image.naturalWidth, image.naturalHeight));
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(image.naturalWidth * scale);
      canvas.height = Math.round(image.naturalHeight * scale);
      const context = canvas.getContext("2d");
      context.fillStyle = "#fff";
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(source);
      resolve(canvas.toDataURL("image/jpeg", 0.78));
    };
    image.onerror = () => { URL.revokeObjectURL(source); reject(new Error("Зургийг уншиж чадсангүй.")); };
    image.src = source;
  });
}

achievementPhoto.addEventListener("change", () => {
  const file = achievementPhoto.files[0];
  if (!file) return;
  if (!["image/jpeg", "image/png", "image/webp"].includes(file.type) || file.size > 10 * 1024 * 1024) {
    achievementPhoto.value = "";
    achievementStatus.textContent = "JPG, PNG эсвэл WebP зураг 10 MB-аас бага байх ёстой.";
    achievementStatus.classList.add("error");
    return;
  }
  achievementPreviewImage.src = URL.createObjectURL(file);
  achievementPreview.hidden = false;
  achievementPreview.querySelector("span").textContent = file.name;
  achievementStatus.textContent = "";
  achievementStatus.classList.remove("error");
});

async function loadSharedAchievements() {
  const { data, error } = await supabaseClient.from("student_achievements")
    .select("id,student_name,club,teacher_name,title,event,year,detail,photo_path,created_by,created_at")
    .order("created_at", { ascending: false });
  if (error) throw error;
  studentAchievements = data.map(row => ({
    id: row.id,
    photoPath: row.photo_path,
    createdBy: row.created_by,
    photo: supabaseClient.storage.from("student-achievements").getPublicUrl(row.photo_path).data.publicUrl,
    student: row.student_name,
    club: row.club,
    teacher: row.teacher_name,
    title: row.title,
    event: row.event,
    year: row.year,
    detail: row.detail
  }));
  renderAchievements();
}

if (sharedMode) {
  teacherAccess.hidden = false;
  achievementManager.hidden = true;
  localStorageNote.hidden = true;
  teacherLogin.addEventListener("submit", async event => {
    event.preventDefault();
    teacherAuthStatus.textContent = "Нэвтэрч байна…";
    const { error } = await supabaseClient.auth.signInWithPassword({
      email: teacherLogin.elements.email.value.trim(),
      password: teacherLogin.elements.password.value
    });
    teacherAuthStatus.textContent = error ? "Нэвтрэх мэдээлэл буруу байна." : "Амжилттай нэвтэрлээ.";
  });
  teacherLogout.addEventListener("click", () => supabaseClient.auth.signOut());
  const updateTeacherAccess = session => {
    currentTeacherSession = session;
    renderAchievements();
    teacherLogin.hidden = Boolean(session);
    teacherLogout.hidden = !session;
    achievementManager.hidden = !session;
    teacherAuthStatus.textContent = session ? "Багшийн эрхээр нэвтэрсэн байна." : "Амжилт оруулахын тулд багш нэвтэрнэ үү.";
    loadClubProjectFeed();
    if (session && activeClub) {
      const workSection = dialog.querySelector(".club-work-section");
      if (workSection) loadClubProjects(activeClub, workSection);
    }
  };
  supabaseClient.auth.onAuthStateChange((_event, session) => updateTeacherAccess(session));
  supabaseClient.auth.getSession().then(({ data }) => updateTeacherAccess(data.session));
  loadSharedAchievements().catch(() => {
    achievementEmpty.hidden = false;
    achievementEmpty.textContent = "Өгөгдлийн сангийн тохиргоо дуусаагүй байна.";
  });
} else {
  teacherAccess.hidden = true;
  achievementManager.hidden = false;
  localStorageNote.hidden = false;
  renderAchievements();
}

achievementForm.addEventListener("submit", async event => {
  event.preventDefault();
  const submit = achievementForm.querySelector(".achievement-save");
  const file = achievementPhoto.files[0];
  if (!file) return;
  if (sharedMode && !currentTeacherSession) {
    achievementStatus.textContent = "Амжилт оруулахын тулд багшийн эрхээр нэвтэрнэ үү.";
    achievementStatus.classList.add("error");
    return;
  }
  submit.disabled = true;
  achievementStatus.textContent = "Зургийг хадгалж байна…";
  achievementStatus.classList.remove("error");
  try {
    const compressedPhoto = await compressAchievementPhoto(file);
    const record = {
      photo: compressedPhoto,
      student: achievementForm.elements.student.value.trim(),
      club: achievementForm.elements.club.value,
      teacher: achievementForm.elements.teacher.value.trim(),
      title: achievementForm.elements.title.value.trim(),
      event: achievementForm.elements.event.value.trim(),
      year: achievementForm.elements.year.value,
      detail: achievementForm.elements.detail.value.trim()
    };
    if (sharedMode) {
      const imageBlob = await (await fetch(compressedPhoto)).blob();
      const photoPath = `${Date.now()}-${Math.random().toString(36).slice(2)}.jpg`;
      const { error: uploadError } = await supabaseClient.storage.from("student-achievements").upload(photoPath, imageBlob, { contentType: "image/jpeg", upsert: false });
      if (uploadError) throw uploadError;
      const { error: insertError } = await supabaseClient.from("student_achievements").insert({
        student_name: record.student, club: record.club, teacher_name: record.teacher,
        title: record.title, event: record.event, year: record.year, detail: record.detail, photo_path: photoPath, created_by: currentTeacherSession.user.id
      });
      if (insertError) throw insertError;
      await loadSharedAchievements();
      achievementStatus.textContent = "Амжилт нийтлэгдлээ. Бусад хүн сайтаа шинэчлэхэд харна.";
    } else {
      studentAchievements = [record, ...studentAchievements];
      localStorage.setItem(achievementsStorageKey, JSON.stringify(studentAchievements));
      renderAchievements();
      achievementStatus.textContent = "Амжилт энэ браузерт хадгалагдлаа. Бусдад харагдуулахын тулд сервер холбоно.";
    }
    achievementForm.reset();
    achievementPreview.hidden = true;
    achievementPreviewImage.removeAttribute("src");
  } catch {
    achievementStatus.textContent = "Хадгалж чадсангүй. Серверийн тохиргоо болон зурагны хэмжээг шалгана уу.";
    achievementStatus.classList.add("error");
  } finally {
    submit.disabled = false;
  }
});const grid = document.querySelector(".grid");
const nav = document.querySelector(".filters");
const dialog = document.querySelector('dialog[aria-labelledby="dialog-title"]');
const emptyState = document.querySelector(".empty-state");
const categories = ["Бүгд", ...new Set(clubs.map(club => club.category))];
clubs.forEach((club, index) => { club.id = `club-${index}`; });
function createClubPhotoElement(club, className) {
  const sources = club.photos || (club.photo ? [club.photo] : []);
  const compact = window.matchMedia("(max-width: 620px)").matches;
  const cardImageHeight = club.photoHeight ? (compact ? Math.round(club.photoHeight * 0.8) : club.photoHeight) : (compact ? 112 : 140);
  if (!sources.length) return null;
  const frame = document.createElement("div");
  frame.className = `${className}${sources.length > 1 ? " club-photo-pair" : ""}`;
  if (className === "card-photo") {
    const compact = window.matchMedia("(max-width: 620px)").matches;
    const height = club.photoHeight ? (compact ? Math.round(club.photoHeight * 0.8) : club.photoHeight) : (compact ? 112 : 140);
    const horizontalInset = compact ? 15 : 20;
    frame.style.cssText = `position:relative;display:grid;grid-template-columns:${sources.length > 1 ? "1fr 1fr" : "1fr"};gap:3px;align-self:stretch;flex:0 0 ${height}px;width:calc(100% + ${horizontalInset * 2}px);height:${height}px;min-height:${height}px;max-height:${height}px;margin:-${horizontalInset}px -${horizontalInset}px ${compact ? 12 : 15}px;overflow:hidden;background:#eef0f5`;
  }
  sources.forEach((source, index) => {
    const image = document.createElement("img");
    image.src = source;
    image.alt = sources.length > 1
      ? `${club.name} — ${index === 0 ? "бүжиг" : "Япон ятга"}`
      : `${club.name} дугуйлангийн бодит үйл ажиллагааны зураг`;
    image.loading = "lazy";
    image.style.cssText = `display:block;width:100%;height:${className === "card-photo" ? cardImageHeight : "100%"};max-height:${className === "card-photo" ? cardImageHeight : "none"};min-width:0;object-fit:${club.photoFit || "cover"};object-position:center;background:#eef0f5`;
    image.onerror = () => { image.remove(); if (!frame.querySelector("img")) frame.remove(); };
    frame.append(image);
  });
  if (club.photoLabel) {
    const label = document.createElement("span");
    label.className = "club-photo-label";
    label.lang = "ru";
    label.textContent = club.photoLabel;
    label.style.cssText = "position:absolute;left:10px;bottom:10px;z-index:2;padding:5px 8px;border-radius:4px;background:#172033d9;color:#fff;font-size:10px;font-weight:800;letter-spacing:.06em";
    frame.append(label);
  }
  return frame;
}
// Дугуйлан бүрийн хийж хэрэгжүүлж буй ажлыг энд зурагтай нь нэмнэ.
const clubProjectsCache = new Map();
let activeClub = null;

function renderClubWorkSection(club, workSection) {
  workSection.replaceChildren();
  const heading = document.createElement("h4");
  heading.textContent = "Хийж хэрэгжүүлж буй ажил";
  workSection.append(heading);
  const projects = clubProjectsCache.get(club.id) || [];
  if (projects.length) {
    const workGrid = document.createElement("div");
    workGrid.className = "club-work-grid";
    projects.forEach(project => {
      const workCard = document.createElement("article");
      workCard.className = "club-work-card";
      if (project.mediaType?.startsWith("video/")) {
        const video = document.createElement("video");
        video.className = "club-work-media";
        video.controls = true;
        video.preload = "metadata";
        video.playsInline = true;
        video.src = project.url;
        workCard.append(video);
      } else if (project.url) {
        const photo = document.createElement("img");
        photo.className = "club-work-media";
        photo.src = project.url;
        photo.alt = `${project.title || club.name} ажлын зураг`;
        photo.loading = "lazy";
        photo.onerror = () => photo.remove();
        workCard.append(photo);
      }
      const title = document.createElement("h5");
      title.textContent = project.title || "Ажлын нэр";
      const date = document.createElement("p");
      date.className = "club-work-date";
      date.textContent = [project.createdAt, project.teacher].filter(Boolean).join(" · ");
      const description = document.createElement("p");
      description.className = "club-work-description";
      description.textContent = project.description || "";
      workCard.append(title);
      if (date.textContent) workCard.append(date);
      if (description.textContent) workCard.append(description);
      if (canDeleteClubProject(project)) {
        workCard.append(createDeleteButton(project, club, workSection));
      }
      workGrid.append(workCard);
    });
    workSection.append(workGrid);
  } else {
    const empty = document.createElement("p");
    empty.className = "club-work-empty";
    empty.textContent = "Энэ дугуйлангийн хийж хэрэгжүүлж буй ажил, зураг мэдээлэл удахгүй нэмэгдэнэ.";
    workSection.append(empty);
  }

  if (!sharedMode) {
    const note = document.createElement("p");
    note.className = "club-work-note";
    note.textContent = "Багш зураг, бичлэг оруулахын тулд серверийн тохиргоог эхлээд холбоно.";
    workSection.append(note);
    return;
  }
  if (!currentTeacherSession) {
    const note = document.createElement("p");
    note.className = "club-work-note";
    note.textContent = "Багшийн эрхээр нэвтэрсний дараа зураг, бичлэг нэмэх боломжтой.";
    const loginLink = document.createElement("a");
    loginLink.href = "#teacher-access";
    loginLink.textContent = "Багшаар нэвтрэх";
    loginLink.addEventListener("click", () => dialog.close());
    workSection.append(note, loginLink);
    return;
  }

  const form = document.createElement("form");
  form.className = "club-work-form";
  form.innerHTML = `<label>Ажлын нэр<input name="title" type="text" required placeholder="Жишээ: Роботын төсөл"></label>
    <label>Зураг эсвэл бичлэг<input name="media" type="file" accept="image/jpeg,image/png,image/webp,video/mp4,video/webm,video/quicktime" required><small>Зураг эсвэл MP4/WebM бичлэг · 40 MB хүртэл</small></label>
    <label class="club-work-description-field">Тайлбар<textarea name="description" rows="3" required placeholder="Хийсэн ажил, зорилго, үр дүнгээ бичнэ үү"></textarea></label>
    <div class="club-work-upload-preview" hidden></div>
    <button class="club-work-submit" type="submit">Ажил нэмэх <span aria-hidden="true">→</span></button>
    <p class="club-work-status" role="status" aria-live="polite"></p>`;
  form.elements.media.addEventListener("change", () => {
    const file = form.elements.media.files[0];
    const preview = form.querySelector(".club-work-upload-preview");
    preview.replaceChildren();
    if (!file) { preview.hidden = true; return; }
    const url = URL.createObjectURL(file);
    const media = document.createElement(file.type.startsWith("video/") ? "video" : "img");
    media.src = url;
    if (media.tagName === "VIDEO") { media.controls = true; media.muted = true; }
    else media.alt = "Ажлын зургийн урьдчилан харах";
    const fileName = document.createElement("span");
    fileName.textContent = file.name;
    preview.append(media, fileName);
    preview.hidden = false;
  });
  form.addEventListener("submit", event => submitClubWork(event, club, form));
  workSection.append(form);
}

function openClub(club) {
  activeClub = club;
  const content = dialog.querySelector(".dialog-content");
  content.style.setProperty("--card-accent", club.color);
  content.replaceChildren();
  const icon = document.createElement("div");
  icon.className = "dialog-icon";
  icon.textContent = club.icon;
  const clubPhoto = createClubPhotoElement(club, "club-dialog-photo");
  const title = document.createElement("h3");
  title.id = "dialog-title";
  title.textContent = club.name;
  const role = document.createElement("p");
  role.className = "role";
  role.textContent = club.role;
  const about = document.createElement("p");
  about.className = "club-about";
  about.textContent = club.about;
  const details = document.createElement("dl");
  [["Чиглэл", club.category], ["Багш", club.role]].forEach(([label, value]) => {
    const item = document.createElement("div");
    const term = document.createElement("dt");
    term.textContent = label;
    const description = document.createElement("dd");
    description.textContent = value;
    item.append(term, description);
    details.append(item);
  });
  const workSection = document.createElement("section");
  workSection.className = "club-work-section";
  content.append(clubPhoto || icon, title, role, about, details, workSection);
  renderClubWorkSection(club, workSection);
  dialog.showModal();
  if (sharedMode) loadClubProjects(club, workSection);
}

async function loadClubProjects(club, workSection) {
  const { data, error } = await supabaseClient.from("club_projects")
    .select("id,club_id,title,description,media_path,media_type,teacher_name,created_at,created_by")
    .eq("club_id", club.id)
    .order("created_at", { ascending: false });
  if (error) {
    const note = document.createElement("p");
    note.className = "club-work-note error";
    note.textContent = "Ажлын мэдээллийн сан тохируулаагүй байна.";
    workSection.append(note);
    return;
  }
  clubProjectsCache.set(club.id, data.map(row => ({
    id: row.id,
    createdBy: row.created_by,
    mediaPath: row.media_path,
    url: supabaseClient.storage.from("club-projects").getPublicUrl(row.media_path).data.publicUrl,
    mediaType: row.media_type,
    title: row.title,
    description: row.description,
    teacher: row.teacher_name,
    createdAt: new Date(row.created_at).toLocaleDateString("mn-MN")
  })));
  if (activeClub?.id === club.id && workSection.isConnected) renderClubWorkSection(club, workSection);
}

function canDeleteClubProject(project) {
  const user = currentTeacherSession?.user;
  return Boolean(user && (project.createdBy === user.id || (!project.createdBy && project.teacher === user.email)));
}

function createDeleteButton(project, club, workSection) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "club-project-delete";
  button.textContent = "Ажлыг устгах";
  button.addEventListener("click", async event => {
    event.stopPropagation();
    const userId = currentTeacherSession?.user?.id;
    if (!userId || !canDeleteClubProject(project)) return;
    if (!window.confirm(`"${project.title}" ажлыг устгах уу?`)) return;
    button.disabled = true;
    button.textContent = "Устгаж байна…";
    try {
      const { error } = await supabaseClient.from("club_projects").delete()
        .eq("id", project.id);
      if (error) throw error;
      const { error: storageError } = await supabaseClient.storage.from("club-projects").remove([project.mediaPath]);
      if (club && workSection) await loadClubProjects(club, workSection);
      await loadClubProjectFeed();
      if (storageError) window.alert("Ажил нийтлэлээс устлаа. Зургийн файлыг хадгалах сангаас устгахад алдаа гарлаа.");
    } catch (error) {
      button.disabled = false;
      button.textContent = "Ажлыг устгах";
      window.alert(`Устгаж чадсангүй: ${error?.message || "Тодорхойгүй алдаа"}`);
    }
  });
  return button;
}
function uploadClubMedia(file, club, status) {
  return new Promise(async (resolve, reject) => {
    if (!window.tus?.Upload) return reject(new Error("Upload сан ачаалагдсангүй."));
    const { data: { session }, error } = await supabaseClient.auth.getSession();
    if (error || !session) return reject(error || new Error("Багш нэвтрээгүй байна."));
    const projectRef = new URL(supabaseConfig.url).hostname.split(".")[0];
    const extension = ({ "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "video/mp4": "mp4", "video/webm": "webm", "video/quicktime": "mov" })[file.type];
    const objectName = `${club.id}/${Date.now()}-${Math.random().toString(36).slice(2)}.${extension}`;
    const upload = new window.tus.Upload(file, {
      endpoint: `https://${projectRef}.storage.supabase.co/storage/v1/upload/resumable`,
      retryDelays: [0, 3000, 5000, 10000, 20000],
      headers: { authorization: `Bearer ${session.access_token}`, apikey: supabaseConfig.publishableKey },
      metadata: { bucketName: "club-projects", objectName, contentType: file.type, cacheControl: "3600", upsert: "false" },
      chunkSize: 6 * 1024 * 1024,
      onError: reject,
      onProgress: (uploaded, total) => { status.textContent = `Байршуулж байна… ${Math.round(uploaded / total * 100)}%`; },
      onSuccess: () => resolve(objectName)
    });
    upload.start();
  });
}

async function submitClubWork(event, club, form) {
  event.preventDefault();
  const file = form.elements.media.files[0];
  const status = form.querySelector(".club-work-status");
  const submit = form.querySelector(".club-work-submit");
  const allowedTypes = ["image/jpeg", "image/png", "image/webp", "video/mp4", "video/webm", "video/quicktime"];
  if (!file || !allowedTypes.includes(file.type) || file.size > 40 * 1024 * 1024) {
    status.textContent = "Зөвшөөрсөн зураг/бичлэг сонгоно уу. Файл 40 MB-аас бага байх ёстой.";
    status.classList.add("error");
    return;
  }
  submit.disabled = true;
  status.classList.remove("error");
  try {
    const mediaPath = await uploadClubMedia(file, club, status);
    const { error } = await supabaseClient.from("club_projects").insert({
      club_id: club.id,
      club_name: club.name,
      title: form.elements.title.value.trim(),
      description: form.elements.description.value.trim(),
      media_path: mediaPath,
      media_type: file.type,
      teacher_name: currentTeacherSession.user?.email || "Багш",
      created_by: currentTeacherSession.user.id
    });
    if (error) throw error;
    await loadClubProjects(club, document.querySelector(".club-work-section"));
    await loadClubProjectFeed();
  } catch (error) {
    const detail = error?.message || error?.originalResponse?.getBody?.() || error?.statusText || "Тодорхойгүй алдаа";
    status.textContent = `Хадгалж чадсангүй: ${String(detail).slice(0, 240)}`;
    status.classList.add("error");
  } finally {
    if (submit.isConnected) submit.disabled = false;
  }
}

function openClubProjectDetails(project) {
  const content = dialog.querySelector(".dialog-content");
  content.replaceChildren();
  const media = document.createElement(project.media_type.startsWith("video/") ? "video" : "img");
  media.className = "project-detail-media";
  media.src = supabaseClient.storage.from("club-projects").getPublicUrl(project.media_path).data.publicUrl;
  if (media.tagName === "VIDEO") {
    media.controls = true;
    media.preload = "metadata";
    media.playsInline = true;
  } else {
    media.alt = project.title;
  }
  const meta = document.createElement("p");
  meta.className = "project-detail-meta";
  meta.textContent = `${project.club_name} · ${new Date(project.created_at).toLocaleDateString("mn-MN")}`;
  const title = document.createElement("h3");
  title.id = "dialog-title";
  title.textContent = project.title;
  const description = document.createElement("p");
  description.className = "project-detail-description";
  description.textContent = project.description;
  const teacher = document.createElement("small");
  teacher.className = "project-detail-teacher";
  teacher.textContent = project.teacher_name;
  content.append(media, meta, title, description, teacher);
  dialog.showModal();
}
let clubFeedRequestId = 0;

async function loadClubProjectFeed() {
  const requestId = ++clubFeedRequestId;
  const feed = document.querySelector(".club-project-feed");
  const empty = document.querySelector(".club-feed-empty");
  feed.replaceChildren();
  if (!sharedMode) {
    empty.hidden = false;
    empty.textContent = "Серверийг холбоход багш нарын оруулсан ажлууд энд харагдана.";
    return;
  }
  try {
    const { data, error } = await supabaseClient.from("club_projects")
      .select("id,club_id,club_name,title,description,media_path,media_type,teacher_name,created_at,created_by")
      .order("created_at", { ascending: false });
    if (error) throw error;
    if (requestId !== clubFeedRequestId) return;
    const projects = [...new Map(data.map(project => [project.id, project])).values()];
    empty.hidden = projects.length > 0;
    if (!projects.length) {
      empty.textContent = "Одоогоор дугуйлангийн ажил нэмээгүй байна.";
      return;
    }
    projects.forEach(project => {
      const card = document.createElement("article");
      card.className = "club-feed-card";
      card.tabIndex = 0;
      card.setAttribute("role", "button");
      card.setAttribute("aria-label", `${project.title} — дэлгэрэнгүй харах`);
      card.addEventListener("click", () => openClubProjectDetails(project));
      card.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openClubProjectDetails(project);
        }
      });
      const mediaUrl = supabaseClient.storage.from("club-projects").getPublicUrl(project.media_path).data.publicUrl;
      const media = document.createElement(project.media_type.startsWith("video/") ? "video" : "img");
      media.className = "club-feed-media";
      media.src = mediaUrl;
      if (media.tagName === "VIDEO") {
        media.controls = true;
        media.preload = "metadata";
        media.playsInline = true;
        media.addEventListener("click", event => event.stopPropagation());
      }
      else { media.alt = `${project.title} — ${project.club_name}`; media.loading = "lazy"; }
      const body = document.createElement("div");
      body.className = "club-feed-body";
      const clubLabel = document.createElement("p");
      clubLabel.className = "club-feed-meta";
      clubLabel.textContent = `${project.club_name} · ${new Date(project.created_at).toLocaleDateString("mn-MN")}`;
      const title = document.createElement("h3");
      title.textContent = project.title;
      const description = document.createElement("p");
      description.className = "club-feed-description";
      description.textContent = project.description;
      const teacher = document.createElement("small");
      teacher.textContent = project.teacher_name;
      body.append(clubLabel, title, description, teacher);
      if (canDeleteClubProject({ createdBy: project.created_by, teacher: project.teacher_name })) {
        const deleteProject = { id: project.id, createdBy: project.created_by, mediaPath: project.media_path, title: project.title, teacher: project.teacher_name };
        body.append(createDeleteButton(deleteProject, null, null));
      }
      card.append(media, body);
      feed.append(card);
    });
  } catch {
    if (requestId !== clubFeedRequestId) return;
    empty.hidden = false;
    empty.textContent = "Дугуйлангийн ажлын мэдээллийг ачаалж чадсангүй.";
  }
}
function render(filter = "Бүгд") {
  grid.replaceChildren();
  const visibleClubs = clubs.filter(club => filter === "Бүгд" || club.category === filter);
  emptyState.hidden = visibleClubs.length > 0;
  visibleClubs.forEach(club => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "card";
    card.style.setProperty("--card-accent", club.color);
    card.setAttribute("aria-label", `${club.name} — дэлгэрэнгүй мэдээлэл`);

    const icon = document.createElement("span");
    icon.className = "card-icon";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = club.icon;
    const title = document.createElement("b");
    title.textContent = club.name;
    const role = document.createElement("small");
    role.textContent = club.role;
    const arrow = document.createElement("span");
    arrow.className = "arrow";
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "↗";

    const photo = createClubPhotoElement(club, "card-photo");
    if (photo) {
      photo.querySelectorAll("img").forEach(image => {
        image.addEventListener("error", () => {
          image.remove();
          if (!photo.querySelector("img")) {
            photo.remove();
            if (!icon.isConnected) card.insertBefore(icon, title);
          }
        }, { once: true });
      });
      card.append(photo, title, role, arrow);
    } else {
      card.append(icon, title, role, arrow);
    }
    card.addEventListener("click", () => openClub(club));
    grid.append(card);
  });
  nav.querySelectorAll("button").forEach(button => button.setAttribute("aria-pressed", String(button.textContent === filter)));
}
categories.forEach(category => {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = category;
  button.setAttribute("aria-pressed", "false");
  button.addEventListener("click", () => render(category));
  nav.append(button);
});
dialog.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
document.addEventListener("keydown", event => { if (event.key === "Escape" && dialog.open) dialog.close(); });
document.querySelector("#year").textContent = new Date().getFullYear();
const initialClubFilter = () => nav.querySelector('button[aria-pressed="true"]')?.textContent || "Бүгд";
render("Бүгд");
document.addEventListener("DOMContentLoaded", () => render(initialClubFilter()), { once: true });
window.addEventListener("pageshow", () => {
  if (!grid.children.length) render(initialClubFilter());
});
loadClubProjectFeed();

// Shared PowerPoint library
const presentationGrid = document.querySelector("#presentation-grid");
const presentationEmpty = document.querySelector("#presentation-empty");
const presentationManager = document.querySelector("#presentation-manager");
const presentationLoginNote = document.querySelector("#presentation-login-note");
const presentationForm = document.querySelector("#presentation-form");
const presentationDialog = document.querySelector(".presentation-dialog");
const presentationFrame = presentationDialog.querySelector("iframe");
const presentationStage = presentationDialog.querySelector(".presentation-stage-inner");
const presentationZoom = presentationDialog.querySelector('input[type="range"]');
const presentationZoomValue = presentationDialog.querySelector(".presentation-zoom-value");
let presentationItems = [];
let presentationRequest = 0;

function setPresentationScale(value) {
  const scale = Math.max(0.5, Math.min(1.5, Number(value) / 100));
  presentationZoom.value = String(Math.round(scale * 100));
  presentationZoomValue.textContent = `${Math.round(scale * 100)}%`;
  presentationStage.style.width = `${100 / scale}%`;
  presentationStage.style.height = `${100 / scale}%`;
  presentationStage.style.transform = `scale(${scale})`;
}

function openPresentation(item) {
  const url = supabaseClient.storage.from("presentations").getPublicUrl(item.file_path).data.publicUrl;
  const officeUrl = `https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(url)}`;
  presentationDialog.querySelector(".presentation-view-title").textContent = item.title;
  presentationDialog.querySelector(".presentation-download").href = url;
  presentationDialog.querySelector(".presentation-view-status").textContent = "PPT харагчийг ачаалж байна…";
  presentationFrame.src = officeUrl;
  setPresentationScale(100);
  presentationDialog.showModal();
}

async function loadPresentations() {
  if (!sharedMode) {
    presentationEmpty.hidden = false;
    presentationEmpty.textContent = "PPT санг ашиглахын тулд Supabase тохиргоог холбоно уу.";
    return;
  }
  const request = ++presentationRequest;
  const { data, error } = await supabaseClient.from("presentations")
    .select("id,title,file_path,file_name,created_at,created_by")
    .order("created_at", { ascending: false });
  if (request !== presentationRequest) return;
  if (error) {
    presentationEmpty.hidden = false;
    presentationEmpty.textContent = "PPT жагсаалтыг ачаалж чадсангүй. Supabase-ийн шинэ setup.sql-ийг ажиллуулна уу.";
    return;
  }
  presentationItems = data || [];
  presentationGrid.replaceChildren();
  presentationEmpty.hidden = presentationItems.length > 0;
  presentationItems.forEach(item => {
    const card = document.createElement("article");
    card.className = "presentation-card";
    const cover = document.createElement("div");
    cover.className = "presentation-card-cover";
    cover.setAttribute("aria-hidden", "true");
    cover.textContent = "▤";
    const body = document.createElement("div");
    body.className = "presentation-card-body";
    const title = document.createElement("h3");
    title.textContent = item.title;
    const date = document.createElement("small");
    date.textContent = `${item.file_name} · ${new Date(item.created_at).toLocaleDateString("mn-MN")}`;
    const actions = document.createElement("div");
    actions.className = "presentation-card-actions";
    const open = document.createElement("button");
    open.type = "button";
    open.className = "presentation-open";
    open.textContent = "Томоор үзэх";
    open.addEventListener("click", () => openPresentation(item));
    actions.append(open);
    if (currentTeacherSession) {
      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "presentation-delete";
      remove.textContent = "Устгах";
      remove.addEventListener("click", async () => {
        if (!window.confirm(`“${item.title}” PPT файлыг устгах уу?`)) return;
        remove.disabled = true;
        remove.textContent = "Устгаж байна…";
        try {
          const { error: rowError } = await supabaseClient.from("presentations").delete().eq("id", item.id);
          if (rowError) throw rowError;
          const { error: fileError } = await supabaseClient.storage.from("presentations").remove([item.file_path]);
          if (fileError) window.alert("PPT жагсаалтаас устсан ч файл хадгалах сангаас устсангүй.");
          await loadPresentations();
        } catch (error) {
          remove.disabled = false;
          remove.textContent = "Устгах";
          window.alert(`Устгаж чадсангүй: ${error?.message || "Тодорхойгүй алдаа"}`);
        }
      });
      actions.append(remove);
    }
    body.append(title, date, actions);
    card.append(cover, body);
    presentationGrid.append(card);
  });
}

function updatePresentationAccess(session) {
  presentationManager.hidden = !session;
  presentationLoginNote.hidden = Boolean(session);
}

if (sharedMode) {
  updatePresentationAccess(currentTeacherSession);
  loadPresentations();
  supabaseClient.auth.onAuthStateChange((_event, session) => {
    updatePresentationAccess(session);
    loadPresentations();
  });
} else {
  updatePresentationAccess(null);
}

presentationForm.addEventListener("submit", async event => {
  event.preventDefault();
  const status = presentationForm.querySelector(".presentation-status");
  const submit = presentationForm.querySelector(".presentation-submit");
  const file = presentationForm.elements.file.files[0];
  const title = presentationForm.elements.title.value.trim();
  const validExtension = file && /\.(ppt|pptx)$/i.test(file.name);
  if (!currentTeacherSession || !sharedMode) {
    status.textContent = "PPT оруулахын тулд багшийн эрхээр нэвтэрнэ үү.";
    status.classList.add("error");
    return;
  }
  if (!file || !validExtension || file.size > 50 * 1024 * 1024) {
    status.textContent = "PPT эсвэл PPTX файл сонгоно уу. Файл 50 MB-аас бага байх ёстой.";
    status.classList.add("error");
    return;
  }
  submit.disabled = true;
  status.classList.remove("error");
  status.textContent = "PPT файлыг байршуулж байна…";
  try {
    const { data: { session }, error: sessionError } = await supabaseClient.auth.getSession();
    if (sessionError || !session) throw sessionError || new Error("Нэвтрэх хугацаа дууссан байна.");
    const extension = file.name.toLowerCase().endsWith(".pptx") ? "pptx" : "ppt";
    const filePath = `${Date.now()}-${Math.random().toString(36).slice(2)}.${extension}`;
    const projectRef = new URL(supabaseConfig.url).hostname.split(".")[0];
    const mimeType = extension === "pptx" ? "application/vnd.openxmlformats-officedocument.presentationml.presentation" : "application/vnd.ms-powerpoint";
    if (!window.tus?.Upload) throw new Error("Файл байршуулах сан ачаалагдсангүй.");
    await new Promise((resolve, reject) => {
      const upload = new window.tus.Upload(file, {
        endpoint: `https://${projectRef}.storage.supabase.co/storage/v1/upload/resumable`,
        retryDelays: [0, 3000, 5000, 10000, 20000],
        headers: { authorization: `Bearer ${session.access_token}`, apikey: supabaseConfig.publishableKey },
        metadata: { bucketName: "presentations", objectName: filePath, contentType: mimeType, cacheControl: "3600", upsert: "false" },
        chunkSize: 6 * 1024 * 1024,
        onError: reject,
        onProgress: (uploaded, total) => { status.textContent = `Байршуулж байна… ${Math.round(uploaded / total * 100)}%`; },
        onSuccess: resolve
      });
      upload.start();
    });
    const { error } = await supabaseClient.from("presentations").insert({ title, file_path: filePath, file_name: file.name, created_by: currentTeacherSession.user.id });
    if (error) {
      await supabaseClient.storage.from("presentations").remove([filePath]);
      throw error;
    }
    presentationForm.reset();
    status.textContent = "PPT амжилттай нэмэгдлээ.";
    await loadPresentations();
  } catch (error) {
    status.textContent = `Байршуулж чадсангүй: ${error?.message || "Supabase тохиргоог шалгана уу."}`;
    status.classList.add("error");
  } finally {
    submit.disabled = false;
  }
});

presentationZoom.addEventListener("input", () => setPresentationScale(presentationZoom.value));
presentationDialog.querySelector('[data-zoom="out"]').addEventListener("click", () => setPresentationScale(Number(presentationZoom.value) - 10));
presentationDialog.querySelector('[data-zoom="in"]').addEventListener("click", () => setPresentationScale(Number(presentationZoom.value) + 10));
presentationDialog.querySelector(".presentation-view-close").addEventListener("click", () => presentationDialog.close());
const presentationFullscreenTarget = presentationDialog.querySelector(".presentation-viewport");
const presentationFullscreenButton = presentationDialog.querySelector("[data-fullscreen]");
presentationFullscreenButton.addEventListener("click", async () => {
  try {
    if (document.fullscreenElement === presentationFullscreenTarget) await document.exitFullscreen();
    else await presentationFullscreenTarget.requestFullscreen();
  } catch {
    presentationDialog.querySelector(".presentation-view-status").textContent = "Бүтэн дэлгэц дэмжигдэхгүй байна. PPT харагч бүтэн цонхоор нээлттэй байна.";
  }
});
document.addEventListener("fullscreenchange", () => {
  presentationFullscreenButton.textContent = document.fullscreenElement === presentationFullscreenTarget ? "Дэлгэцээс гарах" : "Дэлгэц дүүргэх";
});
presentationFrame.addEventListener("load", () => {
  presentationDialog.querySelector(".presentation-view-status").textContent = "";
});
presentationDialog.addEventListener("close", () => { presentationFrame.src = "about:blank"; });
presentationDialog.addEventListener("click", event => { if (event.target === presentationDialog) presentationDialog.close(); });
