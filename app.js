(() => {
  const app = document.getElementById("app");
  const state = {
    db: null,
    config: null,
    session: null,
    user: null,
    profile: null,
    sidebarCollapsed: localStorage.getItem("bt-sidebar-collapsed") === "1",
    category: "All",
    loading: false,
    unreadNotifications: 0
  };

  const categories = ["All", "Gaming", "Music", "Entertainment", "People & Blogs", "Education", "Science & Technology", "Sports", "Comedy", "Film & Animation"];

  const paths = {
    menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
    search: '<circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.5 4.5"/>',
    home: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    shorts: '<path d="m16.5 3.2 3.2 1.9a3 3 0 0 1 0 5.2l-3.2 1.9-2.8-1.6 3.6-2.1-3.6-2.1zM7.5 20.8l-3.2-1.9a3 3 0 0 1 0-5.2l3.2-1.9 2.8 1.6-3.6 2.1 3.6 2.1zM7.5 3.2l9 5.2M16.5 20.8l-9-5.2"/>',
    subs: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m10 9 5 3-5 3z" fill="currentColor" stroke="none"/>',
    you: '<circle cx="12" cy="8" r="3.5"/><path d="M5 21a7 7 0 0 1 14 0"/>',
    history: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5m4-1v5l3 2"/>',
    video: '<path d="M21,3H3a2,2 0,0 0,-2 2v14a2,2 0,0 0,2 2h18a2,2 0,0 0,2 -2V5a2,2 0,0 0,-2 -2ZM9.5,16V8l6.5,4 -6.5,4Z" fill="currentColor" stroke="none"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    like: '<path d="M7 10v11H4a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1zm0 0 5-7a3 3 0 0 1 2 3l-1 4h6a2 2 0 0 1 2 2l-1.5 8a2 2 0 0 1-2 1H7"/>',
    dislike: '<path d="M7 14V3H4a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1zm0 0 5 7a3 3 0 0 0 2-3l-1-4h6a2 2 0 0 0 2-2l-1.5-8a2 2 0 0 0-2-1H7"/>',
    comment: '<path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5 9 9 0 0 1-4-.9L3 21l1.9-4.4a8.5 8.5 0 1 1 16.1-5.1Z"/>',
    volumeOff: '<path d="M11 5 6 9H3v6h3l5 4V5Zm5 4 5 6m0-6-5 6"/>',
    volume: '<path d="M11.485,2.143 L3.913,6.687A6,6 0,0 0,1 11.832v0.338a6,6 0,0 0,2.913 5.144l7.572,4.543A1,1 0,0 0,13 21L13,3a1.001,1.001 0,0 0,-1.515 -0.857ZM18.365,4.222a1,1 0,0 0,-0.001 1.414,9 9,0 0,1 0,12.728 1,1 0,0 0,1.414 1.414,11 11,0 0,0 0,-15.556 1,1 0,0 0,-1.413 0ZM15.535,7.05a1,1 0,0 0,0 1.415,5 5,0 0,1 0,7.07 1,1 0,0 0,1.415 1.415,6.999 6.999,0 0,0 0,-9.9 1,1 0,0 0,-1.415 0Z" fill="currentColor" stroke="none"/>',
    upload: '<path d="M12 16V4m-5 5 5-5 5 5M4 17v3h16v-3"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    bell: '<path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/>',
    more: '<circle cx="5" cy="12" r="1.5" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none"/><circle cx="19" cy="12" r="1.5" fill="currentColor" stroke="none"/>',
    share: '<path d="M12 16V4m-5 5 5-5 5 5M5 13v7h14v-7"/>',
    save: '<path d="M6 3h12v18l-6-4-6 4z"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    play: '<path d="m8 5 11 7-11 7z" fill="currentColor" stroke="none"/>',
    pause: '<path d="M7 5h4v14H7zM15 5h4v14h-4z" fill="currentColor" stroke="none"/>',
    fullscreen: '<path d="M8 3H3v5M16 3h5v5M3 16v5h5M21 16v5h-5"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    chevron: '<path d="m9 18 6-6-6-6"/>',
    dashboard: '<rect x="3" y="3" width="8" height="8" rx="1"/><rect x="13" y="3" width="8" height="5" rx="1"/><rect x="13" y="10" width="8" height="11" rx="1"/><rect x="3" y="13" width="8" height="8" rx="1"/>',
    analytics: '<path d="M3 3v18h18"/><path d="m7 14 4-4 3 2 6-7"/>',
    earn: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5c-.7-.7-1.6-1-3-1-1.7 0-2.8.8-2.8 2s1 1.8 2.8 2.2 2.8 1 2.8 2.3-1.1 2.2-3 2.2c-1.3 0-2.4-.4-3.3-1.2M12 5.5v13"/>',
    edit: '<path d="M5,0a5,5 0,0 1,-5 5,5 5,0 0,1 5,5 5,5 0,0 1,5 -5,5 5,0 0,1 -5,-5ZM15.463,3.123 L4.963,13.623a2,2 0,0 0,-0.488 0.795L2.62,20.121l-0.61,1.868 1.87,-0.608 5.701,-1.856c0.3,-0.097 0.573,-0.264 0.796,-0.487l9.33,-9.33 1.17,-1.171a3.83,3.83 0,0 0,-5.414 -5.414ZM19.463,4.537a1.83,1.83 0,0 1,0 2.586L19,7.587l-2.587,-2.586 0.464,-0.464a1.83,1.83 0,0 1,2.586 0ZM6.377,15.038l8.622,-8.623 2.586,2.586 -8.622,8.623 -3.834,1.247 1.248,-3.833Z" fill="currentColor" stroke="none"/>',
    chevronDown: '<path d="M7 10l5 5 5-5z" fill="currentColor" stroke="none"/>',
    chevronUp: '<path d="M2.647,7.603a0.5,0.5 0,0 0,0.629 0.065l0.078,-0.065L6,4.957l2.647,2.646a0.5,0.5 0,1 0,0.707 -0.707L6,3.543 2.647,6.896l-0.065,0.078a0.5,0.5 0,0 0,0.065 0.629Z" fill="currentColor" stroke="none"/>',
    grid: '<path d="M1,5a2,2 0,0 1,2 -2h6a2,2 0,0 1,2 2v4a2,2 0,0 1,-2 2L3,11a2,2 0,0 1,-2 -2L1,5ZM15,3h6a2,2 0,0 1,2 2v4a2,2 0,0 1,-2 2h-6a2,2 0,0 1,-2 -2L13,5a2,2 0,0 1,2 -2ZM3,5v4h6L9,5L3,5ZM21,5h-6v4h6L21,5ZM1,15a2,2 0,0 1,2 -2h6a2,2 0,0 1,2 2v4a2,2 0,0 1,-2 2L3,21a2,2 0,0 1,-2 -2v-4ZM13,15a2,2 0,0 1,2 -2h6a2,2 0,0 1,2 2v4a2,2 0,0 1,-2 2h-6a2,2 0,0 1,-2 -2v-4ZM3,15v4h6v-4L3,15ZM15,15v4h6v-4h-6Z" fill="currentColor" stroke="none"/>',
    settings: '<path d="M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z"/><path d="m19.4 15 .1.1-1.5 2.6-.2-.1a2 2 0 0 0-2 .2l-.2.1h-3l-.1-.2a2 2 0 0 0-1.8-1l-.2.1-2.6-1.5.1-.2a2 2 0 0 0-.2-2l-.1-.2v-3l.2-.1a2 2 0 0 0 1-1.8l-.1-.2 1.5-2.6.2.1a2 2 0 0 0 2-.2l.2-.1h3l.1.2a2 2 0 0 0 1.8 1l.2-.1 2.6 1.5-.1.2a2 2 0 0 0 .2 2l.1.2v3z"/>'
  };

  const rasterIcons = {
    search: "search.png",
    you: "profile.png",
    bell: "bell.png",
    more: "more.png",
    share: "share.png",
    upload: "upload.png",
    plus: "plus.png",
    pause: "pause.png",
    check: "check.png",
    info: "info.png",
    volumeOff: "volume-off.png",
    volume: "volume-on.png",
    download: "download.png",
    timer: "timer.png",
    scissors: "scissors.png",
    microphone: "microphone.png",
    moon: "moon.png",
    globe: "globe.png",
    location: "location.png",
    notificationsActive: "notifications-active.png"
  };

  const vectorIcons = {
    chevronDown: "chevron-down.svg",
    chevronUp: "chevron-up.svg",
    edit: "edit.svg",
    grid: "grid.svg",
    video: "video.svg",
    volumeVector: "volume.svg"
  };

  function icon(name, size = 22) {
    const raster = rasterIcons[name];
    if (raster) {
      return '<img class="yt-raster-icon" src="/assets/icons-raster/' + raster + '" width="' + size + '" height="' + size + '" alt="" aria-hidden="true">';
    }
    const vector = vectorIcons[name];
    if (vector) {
      return '<img class="yt-vector-icon" src="/assets/icons/' + vector + '" width="' + size + '" height="' + size + '" alt="" aria-hidden="true">';
    }
    return '<svg class="yt-inline-icon" width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (paths[name] || paths.more) + '</svg>';
  }

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (ch) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch];
    });
  }

  function initials(value) {
    return String(value || "B").trim().split(/\s+/).slice(0, 2).map(function (part) { return part[0] || ""; }).join("").toUpperCase();
  }

  function avatar(profile, sizeClass) {
    const name = profile && (profile.display_name || profile.username) || "Bingus Tube user";
    const image = profile && profile.avatar_url;
    return '<div class="avatar ' + (sizeClass || "") + '">' + (image ? '<img src="' + esc(image) + '" alt="">' : esc(initials(name))) + '</div>';
  }

  function brand() {
    return '<a class="brand" href="/" data-link><span class="brand-mark"><img src="/assets/icons-raster/youtube-mark.png" width="36" height="36" alt="" aria-hidden="true"></span><span>Bingus Tube</span></a>';
  }

  function navItem(path, label, name, active) {
    return '<a class="sidebar-link ' + (active ? "active" : "") + '" href="' + path + '" data-link>' + icon(name) + '<span>' + label + '</span></a>';
  }

  function header() {
    const profile = state.profile;
    const user = state.user;
    const userName = profile ? (profile.display_name || profile.username) : (user ? user.email : "");
    const userAvatar = profile && profile.avatar_url
      ? '<img src="' + esc(profile.avatar_url) + '" alt="">'
      : esc(initials(userName));
    return '<header class="app-header">' +
      '<div class="header-left"><button class="icon-button" data-action="sidebar-toggle" aria-label="Toggle menu">' + icon("menu") + '</button>' +
      brand() + '</div>' +
      '<form class="search-wrap" data-form="search"><input class="search-box" type="search" name="q" placeholder="Search" aria-label="Search" value="' + esc(new URLSearchParams(location.search).get("search_query") || "") + '">' +
      '<button class="search-submit" type="submit" aria-label="Search">' + icon("search", 21) + '</button></form>' +
      '<div class="header-right">' +
      (user ? '<a href="/upload" data-link class="create-button">' + icon("upload", 18) + '<span>Create</span></a><div class="notification-menu"><button class="icon-button notification-button" data-action="notifications-toggle" aria-label="Notifications">' + icon("bell") + '<span id="notification-count" class="notification-count"' + (state.unreadNotifications ? '' : ' hidden') + '>' + (state.unreadNotifications > 9 ? '9+' : state.unreadNotifications) + '</span></button><div class="notification-popover" id="notification-popover"></div></div>' +
        '<div class="profile-menu" id="profile-menu"><button class="header-avatar" data-action="profile-toggle" aria-label="Account">' + userAvatar + '</button>' +
        '<div class="profile-popover"><div class="popover-user">' + avatar(profile) + '<div><strong>' + esc(userName || "Your account") + '</strong><small>@' + esc(profile ? profile.username : "") + '</small></div></div>' +
        '<a class="menu-item" href="/studio" data-link>' + icon("video", 19) + ' Bingus Tube Studio</a>' +
        '<a class="menu-item" href="/@' + esc(profile ? profile.username : "") + '" data-link>' + icon("you", 19) + ' Your channel</a>' +
        '<button class="menu-item" data-action="install-app">' + icon("upload", 19) + ' Install app</button>' +
        '<button class="menu-item" data-action="logout">' + icon("close", 19) + ' Sign out</button></div></div>'
        : '<a class="signin-button" href="/signin" data-link>' + icon("you", 19) + ' Sign in</a>') +
      '</div></header>';
  }

  function sidebar() {
    const path = location.pathname;
    const homeActive = path === "/";
    return '<aside class="sidebar">' +
      '<section class="sidebar-section">' +
      navItem("/", "Home", "home", homeActive) +
      navItem("/shorts", "Shorts", "shorts", path === "/shorts") +
      navItem("/feed/subscriptions", "Subscriptions", "subs", path === "/feed/subscriptions") +
      '</section><section class="sidebar-section">' +
      '<div class="sidebar-label">You ' + icon("chevron", 16) + '</div>' +
      navItem("/feed/history", "History", "history", path === "/feed/history") +
      navItem("/studio", "Your videos", "video", path === "/studio") +
      navItem("/feed/watch-later", "Watch later", "clock", path === "/feed/watch-later") +
      navItem("/feed/liked", "Liked videos", "like", path === "/feed/liked") +
      navItem("/feed/playlists", "Playlists", "video", path === "/feed/playlists") +
      '</section><section class="sidebar-section extra">' +
      '<div class="sidebar-label">Explore</div>' +
      navItem("/results?search_query=gaming", "Gaming", "video", false) +
      navItem("/results?search_query=music", "Music", "subs", false) +
      '</section><div class="sidebar-note">Sign in to like videos, comment, subscribe, and upload your own videos.</div>' +
      '<div class="sidebar-foot">About &nbsp; Press &nbsp; Copyright<br>Contact us &nbsp; Creators<br><br>© 2026 Bingus Tube</div>' +
      '</aside>';
  }

  function mobileBottomBar() {
    const path = location.pathname;
    if (path === "/studio") {
      const current = new URLSearchParams(location.search).get("tab") || "dashboard";
      const items = [
        ["dashboard", "Dashboard", "dashboard"],
        ["content", "Content", "video"],
        ["analytics", "Analytics", "analytics"],
        ["community", "Community", "comment"],
        ["earn", "Earn", "earn"]
      ];
      return '<nav class="studio-mobile-nav" aria-label="Studio navigation">' + items.map(function (item) {
        return '<a class="studio-mobile-item ' + (current === item[0] ? "active" : "") + '" href="/studio?tab=' + item[0] + '" data-link>' + icon(item[2], 22) + '<span>' + item[1] + '</span></a>';
      }).join("") + '</nav>';
    }
    const profileHref = state.profile && state.profile.username ? "/@" + state.profile.username : "/signin";
    const profileLabel = state.profile && state.profile.username ? "You" : "Profile";
    const profileIcon = state.profile && state.profile.avatar_url
      ? '<img src="' + esc(state.profile.avatar_url) + '" alt="">'
      : icon("you", 23);
    return '<nav class="mobile-bottom-bar" aria-label="Mobile navigation">' +
      '<a class="mobile-nav-item ' + (path === "/" ? "active" : "") + '" href="/" data-link>' + icon("home", 23) + '<span>Home</span></a>' +
      '<a class="mobile-nav-item ' + (path === "/shorts" ? "active" : "") + '" href="/shorts" data-link>' + icon("shorts", 23) + '<span>Shorts</span></a>' +
      '<a class="mobile-create" href="/upload" data-link aria-label="Create"><span>' + icon("plus", 25) + '</span></a>' +
      
      '<a class="mobile-nav-item ' + (path.startsWith("/@") ? "active" : "") + '" href="' + profileHref + '" data-link>' + (state.profile && state.profile.avatar_url ? '<span class="mobile-nav-avatar">' + profileIcon + '</span>' : profileIcon) + '<span>' + profileLabel + '</span></a>' +
      '</nav>';
  }

  function shell(content, className) {
    app.innerHTML = '<div id="shell" class="app-shell ' + (state.sidebarCollapsed ? "collapsed " : "") + (className || "") + '">' +
      header() + sidebar() + '<main class="main-content">' + content + '</main>' + mobileBottomBar() + '<div id="toast-slot"></div></div>';
  }

  function toast(message) {
    const slot = document.getElementById("toast-slot") || app;
    const node = document.createElement("div");
    node.className = "toast";
    node.textContent = message;
    slot.appendChild(node);
    setTimeout(function () { node.remove(); }, 3200);
  }

  function formatViews(count) {
    const n = Number(count || 0);
    if (n >= 1000000) return (n / 1000000).toFixed(n >= 10000000 ? 0 : 1) + "M views";
    if (n >= 1000) return (n / 1000).toFixed(n >= 100000 ? 0 : 1) + "K views";
    return n + (n === 1 ? " view" : " views");
  }

  function timeAgo(value) {
    if (!value) return "";
    const seconds = Math.max(0, Math.floor((Date.now() - new Date(value).getTime()) / 1000));
    if (seconds < 60) return "just now";
    if (seconds < 3600) return Math.floor(seconds / 60) + " minutes ago";
    if (seconds < 86400) return Math.floor(seconds / 3600) + " hours ago";
    if (seconds < 2592000) return Math.floor(seconds / 86400) + " days ago";
    if (seconds < 31536000) return Math.floor(seconds / 2592000) + " months ago";
    return Math.floor(seconds / 31536000) + " years ago";
  }

  function durationText(value) {
    const total = Math.max(0, Math.floor(Number(value || 0)));
    const h = Math.floor(total / 3600);
    const m = Math.floor((total % 3600) / 60);
    const s = total % 60;
    if (h) return h + ":" + String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
    return m + ":" + String(s).padStart(2, "0");
  }

  function thumbnailUrl(video) {
    if (!video.thumbnail_path) return "";
    return state.db.storage.from("video-thumbnails").getPublicUrl(video.thumbnail_path).data.publicUrl;
  }

  function thumb(video, compact) {
    const url = thumbnailUrl(video);
    return '<div class="video-thumb">' +
      (url ? '<img loading="lazy" src="' + esc(url) + '" alt="">' : '<div class="video-thumb-placeholder">' + icon("play", compact ? 26 : 34) + '</div>') +
      (video.duration ? '<span class="duration">' + durationText(video.duration) + '</span>' : '') +
      '</div>';
  }

  function videoCard(video) {
    const profile = video.profiles || {};
    const handle = profile.username || "channel";
    const title = esc(video.title);
    return '<a class="video-card" href="/watch?v=' + encodeURIComponent(video.id) + '" data-link>' +
      thumb(video, false) +
      '<div class="video-meta">' + avatar(profile) + '<div class="video-copy">' +
      '<h3 class="video-title">' + title + '</h3>' +
      '<div class="video-channel">' + esc(profile.display_name || handle) + '</div>' +
      '<div class="video-stats">' + formatViews(video.view_count) + ' · ' + timeAgo(video.published_at || video.created_at) + '</div>' +
      '</div></div></a>';
  }

  function compactCard(video) {
    const profile = video.profiles || {};
    return '<a class="compact-card" href="/watch?v=' + encodeURIComponent(video.id) + '" data-link>' +
      thumb(video, true) + '<div class="video-copy"><h3 class="video-title">' + esc(video.title) + '</h3>' +
      '<div class="video-channel">' + esc(profile.display_name || profile.username || "Bingus Tube") + '</div>' +
      '<div class="video-stats">' + formatViews(video.view_count) + '</div></div></a>';
  }

  function emptyState(title, message, button) {
    return '<div class="empty-state">' + icon("video", 48) + '<h2>' + title + '</h2><p>' + message + '</p>' + (button || "") + '</div>';
  }

  async function fetchFeed(options) {
    let query = state.db.from("videos")
      .select("id,user_id,title,description,video_path,thumbnail_path,duration,category,visibility,status,view_count,created_at,published_at,profiles!videos_user_id_fkey(username,display_name,avatar_url)")
      .eq("status", "published")
      .eq("visibility", "public")
      .order("published_at", { ascending: false })
      .limit((options && options.limit) || 32);

    if (options && options.userId) query = query.eq("user_id", options.userId);
    if (options && options.category && options.category !== "All") query = query.eq("category", options.category);
    if (options && options.search) query = query.ilike("title", "%" + options.search.replace(/[%_]/g, "") + "%");
    if (options && options.ids) query = query.in("id", options.ids);
    const result = await query;
    if (result.error) throw result.error;
    return result.data || [];
  }

  async function renderHome() {
    const params = new URLSearchParams(location.search);
    const chosen = params.get("category") || "All";
    let videos = [];
    let error = null;
    try { videos = await fetchFeed({ category: chosen }); } catch (e) { error = e; }
    const chips = '<div class="chip-row"><a class="chip feed-chip" href="/feed/subscriptions" data-link>Subscriptions</a>' + categories.map(function (item) {
      return '<a class="chip ' + (chosen === item ? "active" : "") + '" href="' + (item === "All" ? "/" : "/?category=" + encodeURIComponent(item)) + '" data-link>' + esc(item) + '</a>';
    }).join("") + '</div>';
    let body;
    if (error) body = emptyState("Couldn't load videos", esc(error.message || "Check your Supabase setup and RLS policies."));
    else if (!videos.length) body = emptyState("Your feed is empty", "Videos uploaded to Bingus Tube will show up here. Sign in and upload the first one.", '<a class="primary-button" href="/upload" data-link>Upload a video</a>');
    else body = '<div class="video-grid">' + videos.map(videoCard).join("") + '</div>';
    shell(chips + body);
  }

  async function renderSearch() {
    const params = new URLSearchParams(location.search);
    const term = params.get("search_query") || "";
    let videos = [];
    let error = null;
    try { videos = term ? await fetchFeed({ search: term, limit: 50 }) : []; } catch (e) { error = e; }
    const content = '<div class="page-heading"><h1>Search results</h1></div>' +
      (error ? emptyState("Search failed", esc(error.message)) :
        (videos.length ? '<div class="video-grid">' + videos.map(videoCard).join("") + '</div>' :
          emptyState(term ? "No videos found" : "Search Bingus Tube", term ? 'No public videos matched "' + esc(term) + '".' : "Enter a search term above.")));
    shell(content);
  }

  function initWatchPlayer() {
    const frame = document.getElementById("yt-player");
    const video = document.getElementById("yt-video");
    if (!frame || !video) return;
    const playButton = document.getElementById("yt-play");
    const bigPlay = frame.querySelector(".yt-big-play");
    const progress = document.getElementById("yt-progress");
    const current = document.getElementById("yt-current");
    const duration = document.getElementById("yt-duration");
    const volume = document.getElementById("yt-volume");
    const mute = document.getElementById("yt-mute");
    const buffer = document.getElementById("yt-buffer");
    const time = function (value) {
      if (!Number.isFinite(value)) return "0:00";
      const s = Math.floor(value);
      const h = Math.floor(s / 3600);
      const m = Math.floor((s % 3600) / 60);
      return h ? h + ":" + String(m).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0") : m + ":" + String(s % 60).padStart(2, "0");
    };
    const syncPlay = function () {
      const playing = !video.paused && !video.ended;
      frame.classList.toggle("is-playing", playing);
      playButton.innerHTML = icon(playing ? "pause" : "play", 22);
      playButton.setAttribute("aria-label", playing ? "Pause video" : "Play video");
      bigPlay.innerHTML = icon("play", 42);
      bigPlay.setAttribute("aria-label", playing ? "Pause video" : "Play video");
    };
    const syncMute = function () {
      mute.innerHTML = icon(video.muted || video.volume === 0 ? "volumeOff" : "volume", 22);
      mute.setAttribute("aria-label", video.muted ? "Unmute" : "Mute");
      volume.value = video.muted ? "0" : String(video.volume);
    };
    const toggle = function () {
      if (video.paused) video.play().catch(function () { toast("Tap play to start this video."); });
      else video.pause();
    };
    playButton.addEventListener("click", toggle);
    bigPlay.addEventListener("click", toggle);
    video.addEventListener("click", toggle);
    video.addEventListener("play", syncPlay);
    video.addEventListener("pause", syncPlay);
    video.addEventListener("ended", syncPlay);
    video.addEventListener("loadedmetadata", function () {
      duration.textContent = time(video.duration);
      progress.max = "1000";
    });
    video.addEventListener("timeupdate", function () {
      current.textContent = time(video.currentTime);
      if (Number.isFinite(video.duration) && video.duration > 0 && !progress.matches(":active")) {
        progress.value = String(Math.round(video.currentTime / video.duration * 1000));
      }
    });
    video.addEventListener("progress", function () {
      if (video.buffered.length && Number.isFinite(video.duration) && video.duration > 0) {
        buffer.style.width = (video.buffered.end(video.buffered.length - 1) / video.duration * 100) + "%";
      }
    });
    progress.addEventListener("input", function () {
      if (Number.isFinite(video.duration)) {
        video.currentTime = Number(progress.value) / 1000 * video.duration;
        current.textContent = time(video.currentTime);
      }
    });
    volume.addEventListener("input", function () {
      video.volume = Number(volume.value);
      video.muted = video.volume === 0;
      syncMute();
    });
    document.getElementById("yt-speed").addEventListener("change", function (event) {
      video.playbackRate = Number(event.target.value);
    });
    syncPlay();
    syncMute();
    frame.addEventListener("keydown", function (event) {
      if (event.target.matches("input,select,button")) return;
      if (event.code === "Space" || event.code === "KeyK") { event.preventDefault(); toggle(); }
      else if (event.code === "ArrowRight") video.currentTime = Math.min(video.duration || Infinity, video.currentTime + 5);
      else if (event.code === "ArrowLeft") video.currentTime = Math.max(0, video.currentTime - 5);
      else if (event.code === "ArrowUp") { event.preventDefault(); video.volume = Math.min(1, video.volume + .05); video.muted = false; syncMute(); }
      else if (event.code === "ArrowDown") { event.preventDefault(); video.volume = Math.max(0, video.volume - .05); syncMute(); }
      else if (event.code === "KeyM") { video.muted = !video.muted; syncMute(); }
      else if (event.code === "KeyF") toggleFullscreen();
      else if (event.code === "KeyT") { const layout = document.querySelector(".watch-layout"); if (layout) layout.classList.toggle("theater-mode"); }
    });
    function toggleFullscreen() {
      if (document.fullscreenElement) document.exitFullscreen();
      else if (frame.requestFullscreen) frame.requestFullscreen();
      else if (video.webkitEnterFullscreen) video.webkitEnterFullscreen();
    }
    frame._toggleFullscreen = toggleFullscreen;
    frame._video = video;
  }

  async function renderWatch() {
    const id = new URLSearchParams(location.search).get("v");
    if (!id) { shell(emptyState("Video not found", "This watch link is missing a video ID.")); return; }
    const result = await state.db.from("videos")
      .select("id,user_id,title,description,video_path,thumbnail_path,duration,category,visibility,status,view_count,created_at,published_at,profiles!videos_user_id_fkey(id,username,display_name,avatar_url)")
      .eq("id", id).maybeSingle();
    if (result.error || !result.data) {
      shell(emptyState("This video isn't available", "It may have been removed, made private, or the link may be incorrect."));
      return;
    }
    const video = result.data;
    const signed = await state.db.storage.from("videos").createSignedUrl(video.video_path, 86400);
    if (signed.error || !signed.data) {
      shell(emptyState("Video playback is unavailable", "Storage access was denied. Check the videos bucket policies in Supabase."));
      return;
    }

    if (video.visibility !== "private") {
      const view = await state.db.rpc("increment_video_views", { p_video_id: id });
      if (!view.error && view.data != null) video.view_count = view.data;
    }

    const profile = video.profiles || {};
    const canInteract = !!state.user;
    let likeCount = 0;
    let liked = false;
    let subscribed = false;
    let subscriberCount = 0;
    try {
      const likes = await state.db.from("likes").select("user_id", { count: "exact", head: true }).eq("video_id", id);
      likeCount = likes.count || 0;
      if (state.user) {
        const mine = await state.db.from("likes").select("video_id").eq("video_id", id).eq("user_id", state.user.id).maybeSingle();
        liked = !!mine.data;
      }
      if (profile.id) {
        const count = await state.db.from("subscriptions").select("subscriber_id", { count: "exact", head: true }).eq("channel_id", profile.id);
        subscriberCount = count.count || 0;
        if (state.user) {
          const sub = await state.db.from("subscriptions").select("channel_id").eq("channel_id", profile.id).eq("subscriber_id", state.user.id).maybeSingle();
          subscribed = !!sub.data;
        }
      }
    } catch (e) { console.warn("Could not load engagement counts", e); }

    const captionsResult = await state.db.from("video_captions").select("language,label,vtt").eq("video_id", id).order("language");
    const captionTracks = captionsResult.error ? [] : (captionsResult.data || []);
    const commentsResult = await state.db.from("comments")
      .select("id,content,created_at,user_id,profiles(username,display_name,avatar_url)", { count: "exact" })
      .eq("video_id", id).order("created_at", { ascending: false }).limit(80);
    const comments = commentsResult.data || [];
    let next = await fetchFeed({ category: video.category, limit: 12 }).catch(function () { return []; });
    if (!next.length) next = await fetchFeed({ limit: 12 }).catch(function () { return []; });
    const commentList = comments.length ? comments.map(function (comment) {
      return '<div class="comment">' + avatar(comment.profiles) + '<div class="comment-body"><strong>' + esc((comment.profiles && (comment.profiles.display_name || comment.profiles.username)) || "Bingus Tube user") + '</strong><span class="comment-time">' + timeAgo(comment.created_at) + '</span><p>' + esc(comment.content) + '</p></div></div>';
    }).join("") : '<p class="video-channel">No comments yet.</p>';

    const content = '<div class="watch-layout"><section>' +
      '<div class="yt-player" id="yt-player" tabindex="0" aria-label="Video player">' +
      '<video class="yt-video" id="yt-video" autoplay playsinline preload="metadata" poster="' + esc(thumbnailUrl(video)) + '" src="' + esc(signed.data.signedUrl) + '"></video>' +
      '<button class="yt-big-play" data-action="player-toggle" aria-label="Play video">' + icon("play", 42) + '</button>' +
      '<div class="yt-controls" id="yt-controls">' +
        '<div class="yt-progress-wrap"><input class="yt-progress" id="yt-progress" type="range" min="0" max="1000" value="0" step="1" aria-label="Seek video"><div class="yt-progress-buffer" id="yt-buffer"></div></div>' +
        '<div class="yt-control-row">' +
          '<button class="yt-control" data-action="player-toggle" aria-label="Play or pause" id="yt-play">' + icon("play", 22) + '</button>' +
          '<button class="yt-control" data-action="player-mute" aria-label="Mute" id="yt-mute">' + icon("volume", 22) + '</button>' +
          '<input class="yt-volume" id="yt-volume" type="range" min="0" max="1" step="0.05" value="1" aria-label="Volume">' +
          '<span class="yt-time"><span id="yt-current">0:00</span> / <span id="yt-duration">0:00</span></span>' +
          '<span class="yt-spacer"></span>' +
          '<select class="yt-speed" id="yt-speed" aria-label="Playback speed"><option value="0.25">0.25×</option><option value="0.5">0.5×</option><option value="0.75">0.75×</option><option value="1" selected>Normal</option><option value="1.25">1.25×</option><option value="1.5">1.5×</option><option value="1.75">1.75×</option><option value="2">2×</option></select>' +
          '<button class="yt-control yt-cc" data-action="player-captions" aria-label="Toggle captions">CC</button>' +
          '<button class="yt-control" data-action="player-theater" aria-label="Theater mode">▭</button>' +
          '<button class="yt-control" data-action="player-pip" aria-label="Picture in picture">' + icon("video", 20) + '</button>' +
          '<button class="yt-control" data-action="player-fullscreen" aria-label="Full screen">' + icon("fullscreen", 21) + '</button>' +
        '</div>' +
      '</div></div>' +
      '<h1 class="watch-title">' + esc(video.title) + '</h1>' +
      '<div class="watch-toolbar"><div class="channel-inline">' + avatar(profile) +
      '<div><strong>' + esc(profile.display_name || profile.username || "Bingus Tube channel") + '</strong><small>' + subscriberCount.toLocaleString() + ' subscribers</small></div>' +
      (state.user && state.user.id !== video.user_id ? '<button class="subscribe-button ' + (subscribed ? "subscribed" : "") + '" data-action="subscribe" data-channel="' + esc(profile.id) + '">' + (subscribed ? "Subscribed" : "Subscribe") + '</button>' : '') +
      '</div><div class="action-pills"><button class="action-pill ' + (liked ? "selected" : "") + '" data-action="like" data-video="' + esc(id) + '">' + icon("like", 18) + ' ' + likeCount.toLocaleString() + '</button>' +
      '<button class="action-pill" data-action="share" data-url="' + esc(location.href) + '">' + icon("share", 18) + ' Share</button>' +
      '<button class="action-pill" data-action="watch-later" data-video="' + esc(id) + '">' + icon("clock", 18) + ' Save</button>' +
      '<button class="action-pill" data-action="playlist-open" data-video="' + esc(id) + '">' + icon("video", 18) + ' Save to playlist</button></div></div>' +
      '<div class="description-box"><strong>' + formatViews(video.view_count) + ' · ' + timeAgo(video.published_at || video.created_at) + '</strong><br>' + esc(video.description || "No description added.") + '</div>' +
      '<h2 class="comment-heading">' + Number(commentsResult.count == null ? comments.length : commentsResult.count).toLocaleString() + ' Comments</h2>' +
      (canInteract ? '<form class="comment-form" data-form="comment"><input type="hidden" name="video_id" value="' + esc(id) + '"><input id="comment-field" name="content" maxlength="5000" placeholder="Add a comment…" required><button class="primary-button" type="submit">Comment</button></form>' :
        '<p class="video-channel"><a href="/signin" data-link>Sign in</a> to leave a comment.</p>') +
      '<div class="comments-list">' + commentList + '</div>' +
      '</section><aside class="watch-next">' + (next.filter(function (item) { return item.id !== video.id; }).map(compactCard).join("") || '') + '</aside></div>';
    shell(content);
    initWatchPlayer();
    const captionVideo = document.getElementById("yt-video");
    if (captionVideo && captionTracks.length) {
      captionTracks.forEach(function (caption, index) {
        const track = document.createElement("track");
        track.kind = "captions";
        track.label = caption.label || caption.language;
        track.srclang = caption.language;
        track.src = URL.createObjectURL(new Blob([caption.vtt], { type: "text/vtt" }));
        if (index === 0) track.default = true;
        captionVideo.appendChild(track);
      });
    }
    try {
      const ids = JSON.parse(localStorage.getItem("bt-history") || "[]").filter(function (x) { return x !== id; });
      ids.unshift(id);
      localStorage.setItem("bt-history", JSON.stringify(ids.slice(0, 80)));
    } catch (e) { /* private browsing storage may be disabled */ }
  }

  async function renderChannel() {
    const handle = decodeURIComponent(location.pathname.slice(2)).toLowerCase();
    const tab = new URLSearchParams(location.search).get("tab") || "videos";
    const profileResult = await state.db.from("profiles").select("*").eq("username", handle).maybeSingle();
    if (profileResult.error || !profileResult.data) { shell(emptyState("Channel not found", "There is no Bingus Tube channel with that handle.")); return; }
    const profile = profileResult.data;
    const videosResult = await state.db.from("videos")
      .select("id,user_id,title,description,thumbnail_path,duration,view_count,created_at,published_at,profiles!videos_user_id_fkey(username,display_name,avatar_url)")
      .eq("user_id", profile.id).eq("visibility", "public").eq("status", "published")
      .order("published_at", { ascending: false });
    const videos = videosResult.data || [];
    const countResult = await state.db.from("subscriptions").select("subscriber_id", { count: "exact", head: true }).eq("channel_id", profile.id);
    const subscribers = countResult.count || 0;
    let subscribed = false;
    if (state.user && state.user.id !== profile.id) {
      const sub = await state.db.from("subscriptions").select("channel_id").eq("subscriber_id", state.user.id).eq("channel_id", profile.id).maybeSingle();
      subscribed = !!sub.data;
    }
    const aboutText = profile.description || profile.about || profile.bio || "";
    const tabs = '<nav class="channel-tabs" aria-label="Channel navigation">' +
      '<a class="channel-tab ' + (tab !== "about" ? "active" : "") + '" href="/@' + encodeURIComponent(handle) + '?tab=videos" data-link>Videos</a>' +
      '<a class="channel-tab ' + (tab === "about" ? "active" : "") + '" href="/@' + encodeURIComponent(handle) + '?tab=about" data-link>About</a></nav>';
    const heading = '<div class="channel-banner"' + (profile.banner_url ? ' style="background-image:url(\'' + esc(profile.banner_url) + '\')"' : '') + '></div><div class="channel-identity">' + avatar(profile) +
      '<div class="channel-details"><h1>' + esc(profile.display_name || profile.username) + '</h1><p>@' + esc(profile.username) + ' · ' + subscribers.toLocaleString() + ' subscribers · ' + videos.length + ' videos</p></div>' +
      (state.user && state.user.id !== profile.id ? '<button class="subscribe-button ' + (subscribed ? "subscribed" : "") + '" data-action="subscribe" data-channel="' + esc(profile.id) + '">' + (subscribed ? "Subscribed" : "Subscribe") + '</button>' : '') +
      '</div>';
    const body = tab === "about"
      ? '<section class="channel-about"><h2>About</h2><p>' + esc(aboutText || "This channel hasn\'t added a description yet.") + '</p><div class="channel-about-stat">' + icon("video", 18) + ' ' + videos.length + ' public videos</div><div class="channel-about-stat">' + icon("you", 18) + ' ' + subscribers.toLocaleString() + ' subscribers</div></section>'
      : (videos.length ? '<div class="video-grid">' + videos.map(videoCard).join("") + '</div>' : emptyState("No videos yet", "This channel hasn\'t published any public videos."));
    shell('<div class="channel-page">' + heading + tabs + body + '</div>');
  }

  function studioFrame(tab, content) {
    const links = [
      ["dashboard","Dashboard"],["content","Content"],["analytics","Analytics"],["community","Community"],
      ["subtitles","Subtitles"],["copyright","Copyright"],["earn","Earn"],["customization","Customization"],
      ["settings","Settings"],["audio","Audio library"]
    ];
    const nav = links.map(function (item) {
      return '<a class="studio-nav-link ' + (tab === item[0] ? "active" : "") + '" href="/studio?tab=' + item[0] + '" data-link>' + item[1] + '</a>';
    }).join("");
    return '<div class="studio-shell"><aside class="studio-nav"><div class="studio-nav-title">Channel dashboard</div>' + nav +
      '<a class="studio-nav-back" href="/" data-link>Return to Bingus Tube</a></aside><section class="studio-main">' + content + '</section></div>';
  }

  function studioHeading(title, subtitle, extra) {
    return '<div class="studio-page-heading"><div><h1>' + title + '</h1>' +
      (subtitle ? '<p>' + subtitle + '</p>' : '') + '</div>' + (extra || '') + '</div>';
  }

  async function renderStudioVideo(video) {
    const content = studioHeading("Video details", "Edit the information and publishing settings for this upload.",
      '<a class="secondary-button" href="/studio?tab=content" data-link>Back to content</a>') +
      '<form class="studio-edit-form" data-form="studio-video" data-video="' + esc(video.id) + '">' +
      '<div class="studio-edit-preview">' + (video.thumbnail_path ? '<img src="' + esc(thumbnailUrl(video)) + '" alt="">' : '<div class="video-thumb-placeholder">' + icon("play",32) + '</div>') +
      '<div><strong>' + esc(video.title) + '</strong><a href="/watch?v=' + encodeURIComponent(video.id) + '" data-link>Open watch page</a></div></div>' +
      '<div class="field"><label>Title</label><input name="title" maxlength="100" required value="' + esc(video.title) + '"></div>' +
      '<div class="field"><label>Description</label><textarea name="description" maxlength="5000">' + esc(video.description || "") + '</textarea></div>' +
      '<div class="studio-edit-grid"><div class="field"><label>Visibility</label><select name="visibility">' +
      ["public","unlisted","private"].map(function (v) { return '<option value="' + v + '"' + (video.visibility === v ? " selected" : "") + '>' + v[0].toUpperCase() + v.slice(1) + '</option>'; }).join("") +
      '</select></div><div class="field"><label>Category</label><select name="category">' +
      categories.filter(function (c) { return c !== "All"; }).map(function (c) { return '<option' + (video.category === c ? " selected" : "") + '>' + esc(c) + '</option>'; }).join("") +
      '</select></div><div class="field"><label>Publish state</label><select name="status"><option value="published"' + (video.status === "published" ? " selected" : "") + '>Published</option><option value="draft"' + (video.status === "draft" ? " selected" : "") + '>Draft</option></select></div></div>' +
      '<div class="field"><label>Replace thumbnail</label><input type="file" name="thumbnail" accept="image/png,image/jpeg,image/webp"></div>' +
      '<div class="studio-form-actions"><button class="primary-button" type="submit">Save changes</button><button class="secondary-button" type="button" data-action="delete-video" data-video="' + esc(video.id) + '">Delete video</button></div><div class="studio-form-message" aria-live="polite"></div></form>';
    shell(studioFrame("content", content), "studio-shell-page");
  }

  async function renderStudio() {
    if (!state.user) { navigate("/signin"); return; }
    const params = new URLSearchParams(location.search);
    const tab = params.get("tab") || "dashboard";
    const videoId = params.get("video");
    if (videoId) {
      const found = await state.db.from("videos").select("*").eq("id", videoId).eq("user_id", state.user.id).maybeSingle();
      if (found.error || !found.data) { shell(emptyState("Video not found", "This upload is not available in your Studio.")); return; }
      return renderStudioVideo(found.data);
    }

    const result = await state.db.from("videos")
      .select("id,title,description,thumbnail_path,visibility,status,view_count,created_at,published_at,duration,is_short,category")
      .eq("user_id", state.user.id).order("created_at", { ascending: false });
    if (result.error) {
      shell(emptyState("Couldn't load Studio", esc(result.error.message)));
      return;
    }
    const videos = result.data || [];
    const ids = videos.map(function (v) { return v.id; });
    const totalViews = videos.reduce(function (sum, v) { return sum + Number(v.view_count || 0); }, 0);
    const publicCount = videos.filter(function (v) { return v.visibility === "public" && v.status === "published"; }).length;
    const commentCount = ids.length ? await state.db.from("comments").select("id", { count: "exact", head: true }).in("video_id", ids) : { count: 0 };
    const subscriberCount = await state.db.from("subscriptions").select("subscriber_id", { count: "exact", head: true }).eq("channel_id", state.user.id);
    let content = "";

    if (tab === "dashboard") {
      const recent = videos.slice(0, 5);
      const activity = ids.length ? await state.db.from("comments").select("id,content,created_at,profiles(username,display_name,avatar_url)").in("video_id", ids).order("created_at", { ascending: false }).limit(5) : { data: [] };
      content = studioHeading("Channel dashboard", "Your channel at a glance.", '<a class="primary-button" href="/upload" data-link>Upload videos</a>') +
        '<div class="studio-stats"><div class="stat-box"><span>Channel views</span><strong>' + totalViews.toLocaleString() + '</strong></div>' +
        '<div class="stat-box"><span>Subscribers</span><strong>' + Number(subscriberCount.count || 0).toLocaleString() + '</strong></div>' +
        '<div class="stat-box"><span>Videos</span><strong>' + videos.length.toLocaleString() + '</strong></div>' +
        '<div class="stat-box"><span>Comments</span><strong>' + Number(commentCount.count || 0).toLocaleString() + '</strong></div></div>' +
        '<div class="studio-dashboard-grid"><section class="studio-card"><div class="studio-card-heading"><h2>Recent content</h2><a href="/studio?tab=content" data-link>See all</a></div>' +
        (recent.length ? '<div class="studio-recent-list">' + recent.map(function (v) {
          return '<a href="/studio?video=' + encodeURIComponent(v.id) + '" data-link>' + (v.thumbnail_path ? '<img src="' + esc(thumbnailUrl(v)) + '" alt="">' : '<span class="studio-mini-thumb">' + icon("video",18) + '</span>') +
            '<span><strong>' + esc(v.title) + '</strong><small>' + formatViews(v.view_count) + ' · ' + esc(v.visibility) + '</small></span></a>';
        }).join("") + '</div>' : '<p class="studio-muted">Upload your first video to start building your channel.</p>') + '</section>' +
        '<section class="studio-card"><div class="studio-card-heading"><h2>Recent comments</h2><a href="/studio?tab=community" data-link>Open community</a></div>' +
        ((activity.data || []).length ? (activity.data || []).map(function (c) {
          return '<div class="studio-comment-preview">' + avatar(c.profiles) + '<div><strong>' + esc(c.profiles && (c.profiles.display_name || c.profiles.username) || "Viewer") + '</strong><p>' + esc(c.content) + '</p><small>' + timeAgo(c.created_at) + '</small></div></div>';
        }).join("") : '<p class="studio-muted">No comments yet.</p>') + '</section></div>';
    } else if (tab === "content") {
      const term = (params.get("q") || "").trim().toLowerCase();
      const kind = params.get("kind") || "all";
      const filtered = videos.filter(function (v) {
        return (!term || v.title.toLowerCase().includes(term)) && (kind === "all" || (kind === "shorts" ? v.is_short : !v.is_short));
      });
      const rows = filtered.map(function (v) {
        const image = v.thumbnail_path ? '<img src="' + esc(thumbnailUrl(v)) + '" alt="">' : '<div class="video-thumb-placeholder">' + icon("play",20) + '</div>';
        return '<tr><td><a class="studio-video" href="/studio?video=' + encodeURIComponent(v.id) + '" data-link>' + image + '<span><strong>' + esc(v.title) + '</strong><small>' + timeAgo(v.created_at) + (v.is_short ? ' · Short' : '') + '</small></span></a></td>' +
          '<td><span class="badge">' + esc(v.status) + '</span></td><td><span class="badge">' + esc(v.visibility) + '</span></td><td>' + formatViews(v.view_count) + '</td>' +
          '<td><a class="secondary-button studio-row-edit" href="/studio?video=' + encodeURIComponent(v.id) + '" data-link>Edit</a></td></tr>';
      }).join("");
      content = studioHeading("Channel content", "Manage videos and Shorts, edit their details, and control visibility.", '<a class="primary-button" href="/upload" data-link>Upload</a>') +
        '<form class="studio-content-filters" method="get" action="/studio"><input type="hidden" name="tab" value="content"><input name="q" value="' + esc(term) + '" placeholder="Search your videos"><select name="kind"><option value="all"' + (kind === "all" ? " selected" : "") + '>All content</option><option value="videos"' + (kind === "videos" ? " selected" : "") + '>Videos</option><option value="shorts"' + (kind === "shorts" ? " selected" : "") + '>Shorts</option></select><button class="secondary-button" type="submit">Filter</button></form>' +
        (filtered.length ? '<div class="studio-table-wrap"><table class="studio-table"><thead><tr><th>Video</th><th>Status</th><th>Visibility</th><th>Views</th><th></th></tr></thead><tbody>' + rows + '</tbody></table></div>' :
          emptyState("No matching content", "Try a different search or upload a new video."));
    } else if (tab === "analytics") {
      const since = new Date(Date.now() - 29 * 86400000).toISOString();
      const events = await state.db.from("analytics_events").select("video_id,created_at").eq("channel_id", state.user.id).gte("created_at", since).order("created_at", { ascending: true }).limit(10000);
      const byDay = new Map();
      for (let i = 29; i >= 0; i--) {
        const d = new Date(); d.setHours(0,0,0,0); d.setDate(d.getDate() - i);
        byDay.set(d.toISOString().slice(0,10), 0);
      }
      (events.data || []).forEach(function (e) {
        const key = new Date(e.created_at).toISOString().slice(0,10);
        if (byDay.has(key)) byDay.set(key, byDay.get(key) + 1);
      });
      const max = Math.max(1, ...Array.from(byDay.values()));
      const chart = Array.from(byDay.entries()).map(function (entry) {
        return '<div class="studio-bar-column" title="' + entry[0] + ': ' + entry[1] + ' views"><div class="studio-bar" style="height:' + Math.max(2, entry[1] / max * 100) + '%"></div><span>' + entry[0].slice(5) + '</span></div>';
      }).join("");
      const top = videos.slice().sort(function (a,b) { return Number(b.view_count || 0) - Number(a.view_count || 0); }).slice(0,8);
      content = studioHeading("Channel analytics", "Views recorded by Bingus Tube. Historical daily data begins after the Creator Suite migration is installed.") +
        '<div class="studio-stats"><div class="stat-box"><span>Lifetime views</span><strong>' + totalViews.toLocaleString() + '</strong></div><div class="stat-box"><span>Subscribers</span><strong>' + Number(subscriberCount.count || 0).toLocaleString() + '</strong></div><div class="stat-box"><span>Published videos</span><strong>' + publicCount.toLocaleString() + '</strong></div><div class="stat-box"><span>Likes</span><strong>—</strong><small>Per-video like counts are available on content pages.</small></div></div>' +
        '<section class="studio-card"><div class="studio-card-heading"><h2>Views · last 30 days</h2><span class="studio-muted">' + (events.error ? 'Install creator-suite-migration.sql to enable daily history.' : 'Daily view events') + '</span></div>' +
        (events.error ? '<p class="studio-muted">Daily analytics are not enabled in the database yet. Lifetime counts remain available.</p>' : '<div class="studio-chart">' + chart + '</div>') + '</section>' +
        '<section class="studio-card"><div class="studio-card-heading"><h2>Top content</h2><a href="/studio?tab=content" data-link>Manage videos</a></div>' +
        (top.length ? '<div class="studio-recent-list">' + top.map(function (v) { return '<a href="/studio?video=' + encodeURIComponent(v.id) + '" data-link">' + (v.thumbnail_path ? '<img src="' + esc(thumbnailUrl(v)) + '" alt="">' : '<span class="studio-mini-thumb">' + icon("video",18) + '</span>') + '<span><strong>' + esc(v.title) + '</strong><small>' + formatViews(v.view_count) + '</small></span></a>'; }).join("") + '</div>' : '<p class="studio-muted">No published content yet.</p>') + '</section>';
    } else if (tab === "community") {
      let comments = [];
      if (ids.length) {
        const c = await state.db.from("comments").select("id,video_id,user_id,content,created_at,profiles(username,display_name,avatar_url)").in("video_id", ids).order("created_at", { ascending: false }).limit(200);
        comments = c.data || [];
      }
      const titleMap = new Map(videos.map(function (v) { return [v.id, v.title]; }));
      content = studioHeading("Community", "Review and remove comments on your videos.") +
        '<div class="studio-community-list">' + (comments.length ? comments.map(function (c) {
          return '<article class="studio-community-item">' + avatar(c.profiles) + '<div class="studio-community-body"><div><strong>' + esc(c.profiles && (c.profiles.display_name || c.profiles.username) || "Viewer") + '</strong><small>' + timeAgo(c.created_at) + ' · on ' + esc(titleMap.get(c.video_id) || "your video") + '</small></div><p>' + esc(c.content) + '</p><div class="studio-community-actions"><a href="/watch?v=' + encodeURIComponent(c.video_id) + '" data-link>View video</a><button class="text-button danger" data-action="studio-delete-comment" data-comment="' + esc(c.id) + '">Remove</button></div></div></article>';
        }).join("") : '<p class="studio-muted">Comments from your videos will appear here.</p>') + '</div>';
    } else if (tab === "subtitles") {
      const chosenId = params.get("video") || (videos[0] && videos[0].id) || "";
      const captions = chosenId ? await state.db.from("video_captions").select("*").eq("video_id", chosenId).eq("user_id", state.user.id).order("language") : { data: [], error: null };
      const selectedCaption = params.get("caption");
      const currentCaption = (captions.data || []).find(function (c) { return c.id === selectedCaption; }) || (captions.data || [])[0];
      content = studioHeading("Subtitles", "Add and maintain WebVTT caption tracks for your videos.") +
        '<form class="studio-caption-picker" method="get" action="/studio"><input type="hidden" name="tab" value="subtitles"><select name="video">' + videos.map(function (v) { return '<option value="' + esc(v.id) + '"' + (chosenId === v.id ? " selected" : "") + '>' + esc(v.title) + '</option>'; }).join("") + '</select><button class="secondary-button" type="submit">Select video</button></form>' +
        (chosenId ? '<div class="studio-card"><div class="studio-card-heading"><h2>Caption tracks</h2><span class="studio-muted">' + (captions.data || []).length + ' languages</span></div>' +
        '<div class="studio-caption-list">' + (captions.data || []).map(function (c) { return '<a class="chip ' + (currentCaption && currentCaption.id === c.id ? "active" : "") + '" href="/studio?tab=subtitles&video=' + encodeURIComponent(chosenId) + '&caption=' + encodeURIComponent(c.id) + '" data-link>' + esc(c.label) + ' · ' + esc(c.language) + '</a>'; }).join("") + '</div>' +
        '<form class="studio-caption-form" data-form="studio-caption"><input type="hidden" name="video_id" value="' + esc(chosenId) + '">' +
        '<div class="studio-edit-grid"><div class="field"><label>Language code</label><input name="language" maxlength="12" value="' + esc(currentCaption ? currentCaption.language : "en") + '" required></div><div class="field"><label>Track name</label><input name="label" maxlength="50" value="' + esc(currentCaption ? currentCaption.label : "English") + '" required></div></div>' +
        '<div class="field"><label>WebVTT captions</label><textarea name="vtt" class="vtt-editor" spellcheck="false" required>' + esc(currentCaption ? currentCaption.vtt : "WEBVTT\n\n00:00:00.000 --> 00:00:03.000\nAdd your first caption here.") + '</textarea></div>' +
        '<button class="primary-button" type="submit">Save subtitle track</button><div class="studio-form-message" aria-live="polite"></div></form></div>' :
        emptyState("No videos to caption", "Upload a video first, then add a WebVTT subtitle track.")) +
        '<div class="notice">Bingus Tube supports creator-provided WebVTT captions. Automatic speech recognition and machine translation are not connected.</div>';
    } else if (tab === "customization") {
      const p = state.profile || {};
      content = studioHeading("Channel customization", "Manage the public information shown on your channel.") +
        '<form class="studio-edit-form" data-form="studio-profile"><div class="field"><label>Channel name</label><input name="display_name" maxlength="40" value="' + esc(p.display_name || "") + '" required></div>' +
        '<div class="field"><label>Channel description</label><textarea name="description" maxlength="2000">' + esc(p.description || "") + '</textarea></div>' +
        '<div class="field"><label>Profile image URL</label><input name="avatar_url" type="url" value="' + esc(p.avatar_url || "") + '" placeholder="https://..."></div>' +
        '<div class="field"><label>Banner image URL</label><input name="banner_url" type="url" value="' + esc(p.banner_url || "") + '" placeholder="https://..."></div>' +
        '<button class="primary-button" type="submit">Publish channel changes</button><div class="studio-form-message" aria-live="polite"></div></form>';
    } else if (tab === "settings") {
      let defaults = {};
      try { defaults = JSON.parse(localStorage.getItem("bt-upload-defaults") || "{}"); } catch (e) { defaults = {}; }
      content = studioHeading("Channel settings", "Set defaults for your next upload on this device.") +
        '<form class="studio-edit-form" data-form="studio-settings"><div class="field"><label>Default visibility</label><select name="visibility"><option value="public"' + (defaults.visibility === "public" ? " selected" : "") + '>Public</option><option value="unlisted"' + (defaults.visibility === "unlisted" ? " selected" : "") + '>Unlisted</option><option value="private"' + (defaults.visibility === "private" ? " selected" : "") + '>Private</option></select></div>' +
        '<div class="field"><label>Default category</label><select name="category">' + categories.filter(function (c) { return c !== "All"; }).map(function (c) { return '<option' + (defaults.category === c ? " selected" : "") + '>' + esc(c) + '</option>'; }).join("") + '</select></div>' +
        '<button class="primary-button" type="submit">Save upload defaults</button><div class="studio-form-message" aria-live="polite"></div></form>' +
        '<div class="studio-card"><h2>Account</h2><p class="studio-muted">' + esc(state.user.email || "") + '</p><a class="secondary-button" href="/reset-password" data-link>Change password</a></div>';
    } else if (tab === "earn") {
      content = studioHeading("Earn", "Monetization status for this channel.") +
        '<div class="studio-card"><div class="studio-status-large">' + icon("video",34) + '<h2>Monetization is not connected</h2></div><p class="studio-muted">Bingus Tube does not currently process advertising, memberships, donations, or creator payouts. No revenue or eligibility figures are being estimated.</p></div>';
    } else if (tab === "copyright") {
      content = studioHeading("Copyright", "Content protection and rights information.") +
        '<div class="studio-card"><h2>Copyright tools are not connected</h2><p class="studio-muted">Bingus Tube does not currently run audio/video matching, copyright claim reviews, or formal takedown workflows. Only upload content you own or have permission to use.</p></div>';
    } else if (tab === "audio") {
      content = studioHeading("Audio library", "Music and sound effects for your videos.") +
        '<div class="studio-card"><h2>No licensed tracks are available yet</h2><p class="studio-muted">A rights-cleared music library has not been configured. This section will not offer unlicensed tracks.</p></div>';
    } else {
      content = studioHeading("Channel dashboard", "Choose a Studio section.") + '<p class="studio-muted">Select a section from the Studio navigation.</p>';
    }
    shell(studioFrame(tab, content), "studio-shell-page");
  }

  async function renderPlaylists() {
    if (!state.user) { navigate("/signin"); return; }
    const result = await state.db.from("playlists").select("*").eq("user_id", state.user.id).order("updated_at", { ascending: false });
    if (result.error) {
      shell(emptyState("Playlists unavailable", esc(result.error.message) + " Run the Creator Suite database migration to enable playlists."));
      return;
    }
    const lists = await Promise.all((result.data || []).map(async function (playlist) {
      const items = await state.db.from("playlist_videos").select("video_id", { count: "exact", head: true }).eq("playlist_id", playlist.id);
      return '<a class="playlist-card" href="/playlist?id=' + encodeURIComponent(playlist.id) + '" data-link><span class="playlist-art">' + icon("play",32) + '<small>' + Number(items.count || 0) + ' videos</small></span><span><strong>' + esc(playlist.title) + '</strong><small>' + esc(playlist.visibility) + ' · Updated ' + timeAgo(playlist.updated_at) + '</small></span></a>';
    }));
    const content = '<div class="page-heading"><h1>Playlists</h1></div><form class="playlist-create-form" data-form="create-playlist"><input name="title" maxlength="150" placeholder="New playlist name" required><select name="visibility"><option value="public">Public</option><option value="unlisted">Unlisted</option><option value="private">Private</option></select><button class="primary-button" type="submit">Create playlist</button></form>' +
      (lists.length ? '<div class="playlist-grid">' + lists.join("") + '</div>' : emptyState("Create your first playlist", "Collect videos into playlists and share them with viewers."));
    shell(content);
  }

  async function renderPlaylist() {
    const id = new URLSearchParams(location.search).get("id");
    if (!id) { shell(emptyState("Playlist not found", "This playlist link is missing an ID.")); return; }
    const result = await state.db.from("playlists").select("*").eq("id", id).maybeSingle();
    if (result.error || !result.data) { shell(emptyState("Playlist unavailable", "It may be private or have been removed.")); return; }
    const playlist = result.data;
    const owner = !!state.user && state.user.id === playlist.user_id;
    const entries = await state.db.from("playlist_videos").select("video_id,added_at").eq("playlist_id", id).order("added_at", { ascending: true });
    const ids = (entries.data || []).map(function (entry) { return entry.video_id; });
    let videos = [];
    if (ids.length) {
      const fetched = await state.db.from("videos").select("id,user_id,title,description,thumbnail_path,duration,view_count,created_at,published_at,profiles!videos_user_id_fkey(username,display_name,avatar_url)").in("id", ids).eq("status", "published");
      const map = new Map((fetched.data || []).map(function (video) { return [video.id, video]; }));
      videos = ids.map(function (videoId) { return map.get(videoId); }).filter(Boolean);
    }
    const rows = videos.map(function (video) {
      return '<div class="playlist-video-row">' + videoCard(video) + (owner ? '<button class="text-button danger" data-action="playlist-remove-video" data-playlist="' + esc(id) + '" data-video="' + esc(video.id) + '">Remove</button>' : '') + '</div>';
    }).join("");
    shell('<div class="playlist-page"><div class="playlist-hero"><span class="playlist-art">' + icon("play",42) + '<small>' + videos.length + ' videos</small></span><div><h1>' + esc(playlist.title) + '</h1><p>' + esc(playlist.description || "Playlist") + ' · ' + esc(playlist.visibility) + '</p></div></div>' +
      (owner ? '<div class="playlist-owner-actions"><button class="secondary-button" data-action="playlist-delete" data-playlist="' + esc(id) + '">Delete playlist</button></div>' : '') +
      (rows || emptyState("This playlist is empty", "Add videos using Save to playlist on a watch page.")) + '</div>');
  }

  async function openPlaylistDialog(videoId) {
    if (!state.user) { navigate("/signin"); return; }
    const result = await state.db.from("playlists").select("id,title").eq("user_id", state.user.id).order("title");
    if (result.error) { toast("Playlists are unavailable. Run the Creator Suite database migration."); return; }
    if (!result.data || !result.data.length) {
      toast("Create a playlist first from You → Playlists.");
      navigate("/feed/playlists");
      return;
    }
    const existing = await state.db.from("playlist_videos").select("playlist_id").eq("video_id", videoId);
    const selected = new Set((existing.data || []).map(function (item) { return item.playlist_id; }));
    const modal = document.createElement("div");
    modal.className = "modal-backdrop";
    modal.id = "playlist-modal";
    modal.innerHTML = '<form class="modal-card" data-form="playlist-save"><div class="modal-heading"><h2>Save to playlist</h2><button class="icon-button" type="button" data-action="playlist-modal-close" aria-label="Close">' + icon("close",20) + '</button></div>' +
      '<input type="hidden" name="video_id" value="' + esc(videoId) + '">' +
      result.data.map(function (p) { return '<label class="playlist-check"><input type="checkbox" name="playlist_id" value="' + esc(p.id) + '"' + (selected.has(p.id) ? " checked" : "") + '><span>' + esc(p.title) + '</span></label>'; }).join("") +
      '<div class="modal-actions"><a href="/feed/playlists" data-link>Manage playlists</a><button type="submit" class="primary-button">Done</button></div></form>';
    document.body.appendChild(modal);
  }

  async function updateNotificationCount() {
    if (!state.user) { state.unreadNotifications = 0; return; }
    const result = await state.db.from("notifications").select("id", { count: "exact", head: true }).eq("recipient_id", state.user.id).is("read_at", null);
    state.unreadNotifications = result.error ? 0 : Number(result.count || 0);
  }

  async function showNotifications() {
    const pop = document.getElementById("notification-popover");
    if (!pop) return;
    if (pop.classList.contains("open")) { pop.classList.remove("open"); return; }
    pop.innerHTML = '<div class="notification-heading"><strong>Notifications</strong><button class="text-button" data-action="notification-mark-all">Mark all as read</button></div><p class="studio-muted">Loading…</p>';
    pop.classList.add("open");
    const result = await state.db.from("notifications").select("id,message,read_at,created_at,video_id,type").eq("recipient_id", state.user.id).order("created_at", { ascending: false }).limit(25);
    if (result.error) {
      pop.innerHTML = '<div class="notification-heading"><strong>Notifications</strong></div><p class="studio-muted">Run the Creator Suite database migration to enable notifications.</p>';
      return;
    }
    pop.innerHTML = '<div class="notification-heading"><strong>Notifications</strong><button class="text-button" data-action="notification-mark-all">Mark all as read</button></div>' +
      ((result.data || []).length ? result.data.map(function (n) {
        return '<div class="notification-row ' + (n.read_at ? "" : "unread") + '"><a href="' + (n.video_id ? '/watch?v=' + encodeURIComponent(n.video_id) : '/') + '" data-link>' +
          '<strong>' + esc(n.message || "New activity") + '</strong><small>' + timeAgo(n.created_at) + '</small></a>' +
          (!n.read_at ? '<button class="notification-read" data-action="notification-read" data-notification="' + esc(n.id) + '" aria-label="Mark as read">✓</button>' : '') + '</div>';
      }).join("") : '<p class="studio-muted">You are all caught up.</p>');
    await updateNotificationCount();
    const badge = document.getElementById("notification-count");
    if (badge) { badge.textContent = state.unreadNotifications > 9 ? "9+" : String(state.unreadNotifications); badge.hidden = !state.unreadNotifications; }
  }

  async function renderLibrary() {
    const path = location.pathname;
    let videos = [];
    let title = "Your videos";
    let ids = [];
    if (!state.user && path === "/feed/subscriptions") { navigate("/signin"); return; }
    if (path === "/feed/playlists") { await renderPlaylists(); return; }
    if (path === "/feed/history") {
      title = "Watch history";
      try { ids = JSON.parse(localStorage.getItem("bt-history") || "[]"); } catch (e) { ids = []; }
    } else if (path === "/feed/watch-later") {
      title = "Watch later";
      try { ids = JSON.parse(localStorage.getItem("bt-watch-later") || "[]"); } catch (e) { ids = []; }
    } else if (path === "/feed/liked") {
      title = "Liked videos";
      if (!state.user) { navigate("/signin"); return; }
      const likes = await state.db.from("likes").select("video_id").eq("user_id", state.user.id).order("created_at", { ascending: false });
      ids = (likes.data || []).map(function (x) { return x.video_id; });
    } else if (path === "/feed/subscriptions") {
      title = "Subscriptions";
      const subs = await state.db.from("subscriptions").select("channel_id").eq("subscriber_id", state.user.id);
      const channels = (subs.data || []).map(function (x) { return x.channel_id; });
      if (channels.length) {
        const res = await state.db.from("videos").select("id,user_id,title,description,thumbnail_path,duration,view_count,created_at,published_at,profiles!videos_user_id_fkey(username,display_name,avatar_url)")
          .eq("status", "published").eq("visibility", "public").in("user_id", channels).order("published_at", { ascending: false }).limit(50);
        videos = res.data || [];
      }
      shell('<div class="page-heading"><h1>' + title + '</h1></div>' + (videos.length ? '<div class="video-grid">' + videos.map(videoCard).join("") + '</div>' : emptyState("No subscription videos", "New videos from channels you subscribe to will appear here.")));
      return;
    }
    if (ids.length) {
      const res = await state.db.from("videos").select("id,user_id,title,description,thumbnail_path,duration,view_count,created_at,published_at,profiles!videos_user_id_fkey(username,display_name,avatar_url)")
        .in("id", ids).eq("status", "published").order("published_at", { ascending: false });
      videos = res.data || [];
      const map = new Map(videos.map(function (v) { return [v.id, v]; }));
      videos = ids.map(function (id) { return map.get(id); }).filter(Boolean);
    }
    shell('<div class="page-heading"><h1>' + title + '</h1></div>' + (videos.length ? '<div class="video-grid">' + videos.map(videoCard).join("") + '</div>' : emptyState("Nothing here yet", "Videos you watch or save will show up here.")));
  }

  async function renderAuth() {
    const signup = location.pathname === "/signup";
    const content = '<div class="auth-page">' + brand() +
      '<h1>' + (signup ? "Create your account" : "Sign in") + '</h1>' +
      '<p>' + (signup ? "Join Bingus Tube to upload videos, subscribe to channels, and join the conversation." : "Use your Bingus Tube account to continue.") + '</p>' +
      '<form data-form="auth" data-mode="' + (signup ? "signup" : "signin") + '">' +
      (signup ? '<div class="field"><label for="auth-display">Display name</label><input id="auth-display" name="display_name" maxlength="40" required></div><div class="field"><label for="auth-username">Username</label><input id="auth-username" name="username" minlength="3" maxlength="24" pattern="[A-Za-z0-9_]+" required></div>' : '') +
      '<div class="field"><label for="auth-email">Email</label><input id="auth-email" name="email" type="email" autocomplete="email" required></div>' +
      '<div class="field"><label for="auth-password">Password</label><input id="auth-password" name="password" type="password" minlength="6" autocomplete="' + (signup ? "new-password" : "current-password") + '" required></div>' +
      '<div id="auth-message" aria-live="polite"></div><button class="primary-button" type="submit" style="width:100%;margin-top:8px">' + (signup ? "Create account" : "Sign in") + '</button>' +
      (!signup ? '<button class="secondary-button" type="button" data-action="forgot-password" style="width:100%;margin-top:10px">Forgot password?</button>' : '') + '</form>' +
      '<p style="margin-top:22px">' + (signup ? 'Already have an account? <a href="/signin" data-link style="color:#3ea6ff">Sign in</a>' : 'New to Bingus Tube? <a href="/signup" data-link style="color:#3ea6ff">Create an account</a>') + '</p></div>';
    shell(content);
  }

  async function renderPasswordReset() {
    const content = '<div class="auth-page">' + brand() +
      '<h1>Choose a new password</h1>' +
      '<p>Enter a new password for your Bingus Tube account.</p>' +
      '<form data-form="password-reset">' +
      '<div class="field"><label for="reset-password">New password</label><input id="reset-password" name="password" type="password" minlength="6" autocomplete="new-password" required></div>' +
      '<div id="auth-message" aria-live="polite"></div>' +
      '<button class="primary-button" type="submit" style="width:100%">Save new password</button>' +
      '</form></div>';
    shell(content);
  }

  async function renderUpload() {
    if (!state.user) { navigate("/signin"); return; }
    let defaults = {};
    try { defaults = JSON.parse(localStorage.getItem("bt-upload-defaults") || "{}"); } catch (e) { defaults = {}; }
    const categoryOptions = categories.filter(function (c) { return c !== "All"; }).map(function (c) {
      return '<option' + (defaults.category === c ? " selected" : "") + '>' + esc(c) + '</option>';
    }).join("");
    const content = '<div class="upload-page"><div class="page-heading"><h1>Upload videos</h1></div>' +
      '<form data-form="upload" id="upload-form">' +
      '<div class="upload-drop" id="upload-drop"><div>' + icon("upload", 38) +
      '<h2>Drag and drop video files to upload</h2><p>Your videos will be uploaded directly to Supabase Storage.</p>' +
      '<button type="button" class="secondary-button" data-action="pick-video">Select files</button><div class="file-name" id="video-file-name">No video selected</div>' +
      '<input class="hidden" type="file" name="video" id="video-file" accept="video/*" required></div></div>' +
      '<div class="field"><label for="upload-title">Title (required)</label><input id="upload-title" name="title" maxlength="100" required placeholder="Add a title that describes your video"></div>' +
      '<div class="field"><label for="upload-description">Description</label><textarea id="upload-description" name="description" maxlength="5000" placeholder="Tell viewers about your video"></textarea></div>' +
      '<div class="field"><label for="upload-thumbnail">Thumbnail (optional)</label><input id="upload-thumbnail" name="thumbnail" type="file" accept="image/png,image/jpeg,image/webp"></div>' +
      '<div class="field"><label for="upload-type">Video format</label><select id="upload-type" name="video_type"><option value="regular">Regular video</option><option value="short">Short (vertical, up to 3 minutes)</option></select></div>' +
      '<div class="field"><label for="upload-category">Category</label><select id="upload-category" name="category">' + categoryOptions + '</select></div>' +
      '<div class="field"><label for="upload-visibility">Visibility</label><select id="upload-visibility" name="visibility">' +
      '<option value="public"' + (defaults.visibility === "public" || !defaults.visibility ? " selected" : "") + '>Public</option>' +
      '<option value="unlisted"' + (defaults.visibility === "unlisted" ? " selected" : "") + '>Unlisted</option>' +
      '<option value="private"' + (defaults.visibility === "private" ? " selected" : "") + '>Private</option></select></div>' +
      '<div class="field"><label for="upload-publish">Publishing</label><select id="upload-publish" name="status"><option value="published">Publish now</option><option value="draft">Save as draft</option></select></div>' +
      '<div class="notice">Large videos use resumable uploads. Upload limits still depend on the maximum file size configured in your Supabase project.</div>' +
      '<div id="upload-status" class="video-channel" aria-live="polite"></div><div class="progress-track"><div id="upload-progress" class="progress-fill"></div></div>' +
      '<button class="primary-button" id="upload-submit" type="submit">Upload</button></form></div>';
    shell(content);
  }

  async function renderShorts() {
    let shorts = [];
    let rpcError = null;
    const result = await state.db.rpc("get_public_shorts");
    if (!result.error && Array.isArray(result.data)) {
      shorts = result.data;
    } else {
      rpcError = result.error;
      // The direct query avoids a stale/missing PostgREST RPC cache.
      // It relies on the videos table's is_short column and normal RLS rules.
      const direct = await state.db.from("videos")
        .select("id,user_id,title,description,video_path,thumbnail_path,duration,view_count,created_at,published_at,profiles!videos_user_id_fkey(username,display_name,avatar_url)")
        .eq("is_short", true)
        .eq("status", "published")
        .eq("visibility", "public")
        .order("published_at", { ascending: false })
        .limit(60);
      if (direct.error) {
        shell(emptyState("Couldn't load Shorts", esc(direct.error.message || (rpcError && rpcError.message) || "Shorts are unavailable.")));
        return;
      }
      shorts = direct.data || [];
    }

    const memoryHint = Number(navigator.deviceMemory || 4);
    const maxShorts = memoryHint <= 4 ? 8 : (window.innerWidth <= 700 ? 12 : 20);
    shorts = shorts.slice(0, maxShorts);
    if (!shorts.length) {
      shell(emptyState("No Shorts yet", "Vertical videos uploaded as Shorts will appear here.", state.user ? '<a class="primary-button" href="/upload" data-link>Upload a Short</a>' : ''));
      return;
    }
    const cards = await Promise.all(shorts.map(async function (short) {
      const signed = await state.db.storage.from("videos").createSignedUrl(short.video_path, 86400);
      if (signed.error || !signed.data) return "";
      const profile = short.profiles || {};
      const likes = await state.db.from("likes").select("user_id", { count: "exact", head: true }).eq("video_id", short.id);
      let liked = false;
      if (state.user) {
        const mine = await state.db.from("likes").select("video_id").eq("video_id", short.id).eq("user_id", state.user.id).maybeSingle();
        liked = !!mine.data;
      }
      const creator = profile.display_name || profile.username || "Bingus Tube";
      return '<article class="short-item" data-short-id="' + esc(short.id) + '">' +
        '<video class="short-player" src="' + esc(signed.data.signedUrl) + '" playsinline loop muted preload="none" aria-label="' + esc(short.title) + '"></video>' +
        '<div class="short-gradient"></div>' +
        '<div class="short-copy">' +
          '<a class="short-creator" href="/@' + esc(profile.username || "") + '" data-link>' + avatar(profile, "short-avatar") + '<span>@' + esc(profile.username || creator) + '</span></a>' +
          '<h2>' + esc(short.title) + '</h2>' +
          (short.description ? '<p>' + esc(short.description) + '</p>' : '') +
          '<span class="short-audio">♪ Original audio · ' + esc(creator) + '</span>' +
        '</div>' +
        '<div class="short-actions">' +
          '<button class="short-action ' + (liked ? "selected" : "") + '" data-action="like" data-video="' + esc(short.id) + '" aria-label="Like Short">' + icon("like", 27) + '<span>' + Number(likes.count || 0).toLocaleString() + '</span></button>' +
          '<a class="short-action" href="/watch?v=' + encodeURIComponent(short.id) + '#comments" data-link aria-label="Comments">' + icon("comment", 27) + '<span>Comments</span></a>' +
          '<button class="short-action" data-action="share" data-url="' + esc(location.origin + "/watch?v=" + encodeURIComponent(short.id)) + '" aria-label="Share Short">' + icon("share", 27) + '<span>Share</span></button>' +
          '<button class="short-action" data-action="watch-later" data-video="' + esc(short.id) + '" aria-label="Save Short">' + icon("clock", 25) + '<span>Save</span></button>' +
          '<button class="short-action short-mute" data-action="short-mute" aria-label="Unmute video">' + icon("volumeOff", 25) + '<span>Sound</span></button>' +
          '<a class="short-channel-avatar" href="/@' + esc(profile.username || "") + '" data-link aria-label="Open channel">' + avatar(profile) + '</a>' +
        '</div></article>';
    }));
    shell('<div class="shorts-page"><div class="shorts-feed" aria-label="Shorts feed">' + cards.filter(Boolean).join("") + '</div></div>', "shorts-shell");
    const feed = document.querySelector(".shorts-feed");
    const players = Array.from(document.querySelectorAll(".short-player"));
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          const player = entry.target;
          if (entry.isIntersecting && entry.intersectionRatio >= 0.72) {
            players.forEach(function (other) { if (other !== player) other.pause(); });
            player.preload = "metadata";
            player.play().catch(function () {});
          } else player.pause();
        });
      }, { root: feed, threshold: [0, 0.35, 0.72, 1] });
      players.forEach(function (player) { observer.observe(player); });
    }
    players.forEach(function (player) {
      player.addEventListener("click", function () {
        if (player.paused) player.play().catch(function () {});
        else player.pause();
      });
    });
  }

  async function render() {
    if (!state.db) return;
    const path = location.pathname;
    try {
      if (path === "/watch") return await renderWatch();
      if (path === "/playlist") return await renderPlaylist();
      if (path === "/feed/playlists") return await renderPlaylists();
      if (path.startsWith("/@")) return await renderChannel();
      if (path === "/results") return await renderSearch();
      if (path === "/signin" || path === "/signup") return await renderAuth();
      if (path === "/reset-password") return await renderPasswordReset();
      if (path === "/upload") return await renderUpload();
      if (path === "/studio") return await renderStudio();
      if (path === "/shorts") return await renderShorts();
      if (path.startsWith("/feed/")) return await renderLibrary();
      return await renderHome();
    } catch (error) {
      console.error("Page render failed", error);
      shell(emptyState("Something went wrong", esc(error.message || "Please refresh and try again.")));
    }
  }

  function navigate(url) {
    history.pushState({}, "", url);
    window.scrollTo(0, 0);
    render();
  }

  async function uploadTus(file, path, onProgress) {
    if (!window.tus || !window.tus.Upload) throw new Error("The resumable upload library did not load. Refresh the page and try again.");
    const sessionResult = await state.db.auth.getSession();
    const session = sessionResult.data.session;
    if (!session) throw new Error("Your session expired. Sign in again before uploading.");
    let projectId = "";
    try { projectId = new URL(state.config.url).hostname.split(".")[0]; } catch (e) { /* checked below */ }
    const endpoint = state.config.storageHost
      ? state.config.storageHost.replace(/\/$/, "") + "/storage/v1/upload/resumable"
      : "https://" + projectId + ".storage.supabase.co/storage/v1/upload/resumable";
    if (!projectId && !state.config.storageHost) throw new Error("Couldn't determine the Supabase Storage upload host from SUPABASE_URL.");

    return new Promise(function (resolve, reject) {
      const upload = new window.tus.Upload(file, {
        endpoint: endpoint,
        retryDelays: [0, 3000, 5000, 10000, 20000],
        headers: {
          authorization: "Bearer " + session.access_token,
          apikey: state.config.anonKey,
          "x-upsert": "false"
        },
        metadata: {
          bucketName: "videos",
          objectName: path,
          contentType: file.type || "application/octet-stream",
          cacheControl: "3600"
        },
        chunkSize: 6 * 1024 * 1024,
        uploadDataDuringCreation: true,
        removeFingerprintOnSuccess: true,
        onError: function (error) { reject(error); },
        onProgress: function (uploaded, total) {
          if (onProgress) onProgress(total ? Math.round((uploaded / total) * 100) : 0);
        },
        onSuccess: function () { if (onProgress) onProgress(100); resolve(); }
      });
      upload.findPreviousUploads().then(function (previous) {
        if (previous.length) upload.resumeFromPreviousUpload(previous[0]);
        upload.start();
      }).catch(reject);
    });
  }

  function videoMetadata(file) {
    return new Promise(function (resolve) {
      const url = URL.createObjectURL(file);
      const probe = document.createElement("video");
      probe.preload = "metadata";
      probe.onloadedmetadata = function () {
        const metadata = {
          duration: Number.isFinite(probe.duration) ? probe.duration : 0,
          width: probe.videoWidth || 0,
          height: probe.videoHeight || 0
        };
        URL.revokeObjectURL(url);
        resolve(metadata);
      };
      probe.onerror = function () { URL.revokeObjectURL(url); resolve({ duration: 0, width: 0, height: 0 }); };
      probe.src = url;
    });
  }

  async function handleUpload(form) {
    if (!state.user) { navigate("/signin"); return; }
    const file = form.elements.video.files[0];
    const title = form.elements.title.value.trim();
    if (!file) { toast("Choose a video file first."); return; }
    if (!file.type.startsWith("video/")) { toast("Choose a supported video file."); return; }
    if (!title) { toast("Add a video title."); return; }

    const isShort = form.elements.video_type && form.elements.video_type.value === "short";
    const button = document.getElementById("upload-submit");
    const status = document.getElementById("upload-status");
    const progress = document.getElementById("upload-progress");
    button.disabled = true;
    button.textContent = "Uploading…";
    status.textContent = "Preparing your upload…";
    const userId = state.user.id;
    const extension = (file.name.split(".").pop() || "mp4").toLowerCase().replace(/[^a-z0-9]/g, "") || "mp4";
    const resumeKey = "bt-upload-path:" + userId + ":" + file.name + ":" + file.size + ":" + file.lastModified;
    let videoPath = localStorage.getItem(resumeKey);
    if (!videoPath) {
      videoPath = userId + "/" + crypto.randomUUID() + "." + extension;
      localStorage.setItem(resumeKey, videoPath);
    }
    const thumbFile = form.elements.thumbnail.files[0];
    let thumbPath = null;
    let videoUploaded = false;
    try {
      if (thumbFile) {
        const thumbExt = (thumbFile.type.split("/")[1] || "jpg").replace("jpeg", "jpg");
        thumbPath = userId + "/" + crypto.randomUUID() + "." + thumbExt;
        const thumbResult = await state.db.storage.from("video-thumbnails").upload(thumbPath, thumbFile, {
          cacheControl: "3600",
          upsert: false,
          contentType: thumbFile.type
        });
        if (thumbResult.error) throw thumbResult.error;
      }
      const metadata = await videoMetadata(file);
      const duration = metadata.duration;
      if (isShort && (!metadata.width || !metadata.height || metadata.height <= metadata.width)) {
        throw new Error("Shorts must be vertical videos (height greater than width).");
      }
      if (isShort && duration > 180) {
        throw new Error("Shorts must be 3 minutes or shorter.");
      }
      status.textContent = "Uploading video… 0%";
      await uploadTus(file, videoPath, function (percent) {
        if (progress) progress.style.width = percent + "%";
        if (status) status.textContent = "Uploading video… " + percent + "%";
      });
      videoUploaded = true;
      status.textContent = "Saving video details…";
      const insert = await state.db.from("videos").insert({
        user_id: userId,
        title: title,
        description: form.elements.description.value.trim(),
        video_path: videoPath,
        thumbnail_path: thumbPath,
        duration: duration,
        is_short: isShort,
        category: form.elements.category.value,
        visibility: form.elements.visibility.value,
        status: form.elements.status ? form.elements.status.value : "published"
      }).select("id").single();
      if (insert.error) throw insert.error;
      localStorage.removeItem(resumeKey);
      toast(form.elements.status && form.elements.status.value === "draft" ? "Draft saved." : "Your video was uploaded.");
      navigate(form.elements.status && form.elements.status.value === "draft" ? "/studio?tab=content" : "/watch?v=" + encodeURIComponent(insert.data.id));
    } catch (error) {
      console.error("Upload failed", error);
      status.textContent = error.message || "Upload failed. Your resumable upload can be retried with the same file.";
      status.className = "form-error";
      button.disabled = false;
      button.textContent = "Retry upload";
      if (videoUploaded) {
        const cleanup = await state.db.storage.from("videos").remove([videoPath]);
        if (!cleanup.error) localStorage.removeItem(resumeKey);
      }
      if (thumbPath) await state.db.storage.from("video-thumbnails").remove([thumbPath]).catch(function () {});
      throw error;
    }
  }

  async function handleStudioVideoSave(form) {
    const id = form.dataset.video;
    const patch = {
      title: form.elements.title.value.trim(),
      description: form.elements.description.value.trim(),
      visibility: form.elements.visibility.value,
      category: form.elements.category.value,
      status: form.elements.status.value
    };
    if (!patch.title) { toast("A title is required."); return; }
    const file = form.elements.thumbnail.files[0];
    if (file) {
      if (!/^image\/(png|jpeg|webp)$/.test(file.type)) { toast("Use a PNG, JPEG, or WebP thumbnail."); return; }
      const ext = file.type.split("/")[1].replace("jpeg","jpg");
      const path = state.user.id + "/" + crypto.randomUUID() + "." + ext;
      const uploaded = await state.db.storage.from("video-thumbnails").upload(path, file, { upsert: false, contentType: file.type });
      if (uploaded.error) { toast(uploaded.error.message); return; }
      patch.thumbnail_path = path;
    }
    const result = await state.db.from("videos").update(patch).eq("id", id).eq("user_id", state.user.id);
    if (result.error) { toast(result.error.message); return; }
    toast("Video details saved.");
    navigate("/studio?tab=content");
  }

  async function handleStudioProfile(form) {
    const patch = {
      display_name: form.elements.display_name.value.trim(),
      description: form.elements.description.value.trim(),
      avatar_url: form.elements.avatar_url.value.trim() || null,
      banner_url: form.elements.banner_url.value.trim() || null
    };
    if (!patch.display_name) { toast("Enter a channel name."); return; }
    const result = await state.db.from("profiles").update(patch).eq("id", state.user.id);
    if (result.error) { toast(result.error.message); return; }
    await loadOwnProfile();
    toast("Channel customization published.");
    render();
  }

  async function handleStudioCaption(form) {
    const vtt = form.elements.vtt.value.trim();
    const language = form.elements.language.value.trim();
    if (!/^WEBVTT(?:\s|$)/.test(vtt)) { toast("Caption text must begin with WEBVTT."); return; }
    const payload = {
      video_id: form.elements.video_id.value,
      user_id: state.user.id,
      language: language,
      label: form.elements.label.value.trim() || language,
      vtt: vtt,
      updated_at: new Date().toISOString()
    };
    const result = await state.db.from("video_captions").upsert(payload, { onConflict: "video_id,language" });
    if (result.error) { toast(result.error.message); return; }
    toast("Subtitle track saved.");
    navigate("/studio?tab=subtitles&video=" + encodeURIComponent(payload.video_id));
  }

  async function handleStudioSettings(form) {
    localStorage.setItem("bt-upload-defaults", JSON.stringify({
      visibility: form.elements.visibility.value,
      category: form.elements.category.value
    }));
    toast("Upload defaults saved on this device.");
  }

  async function handleCreatePlaylist(form) {
    const title = form.elements.title.value.trim();
    if (!title) return;
    const result = await state.db.from("playlists").insert({
      user_id: state.user.id,
      title: title,
      visibility: form.elements.visibility.value
    }).select("id").single();
    if (result.error) { toast(result.error.message); return; }
    toast("Playlist created.");
    navigate("/playlist?id=" + encodeURIComponent(result.data.id));
  }

  async function handlePlaylistSave(form) {
    const videoId = form.elements.video_id.value;
    const ids = Array.from(form.querySelectorAll('input[name="playlist_id"]:checked')).map(function (input) { return input.value; });
    const owned = await state.db.from("playlists").select("id").eq("user_id", state.user.id);
    const allowed = new Set((owned.data || []).map(function (p) { return p.id; }));
    const current = await state.db.from("playlist_videos").select("playlist_id").eq("video_id", videoId);
    const previous = (current.data || []).map(function (p) { return p.playlist_id; }).filter(function (id) { return allowed.has(id); });
    const removeIds = previous.filter(function (id) { return !ids.includes(id); });
    const addIds = ids.filter(function (id) { return allowed.has(id) && !previous.includes(id); });
    if (removeIds.length) await state.db.from("playlist_videos").delete().eq("video_id", videoId).in("playlist_id", removeIds);
    if (addIds.length) {
      const added = await state.db.from("playlist_videos").insert(addIds.map(function (playlistId) { return { playlist_id: playlistId, video_id: videoId }; }));
      if (added.error) { toast(added.error.message); return; }
    }
    const modal = document.getElementById("playlist-modal");
    if (modal) modal.remove();
    toast("Playlist selection saved.");
  }

  async function handleAuth(form) {
    const mode = form.dataset.mode;
    const message = document.getElementById("auth-message");
    const data = new FormData(form);
    const email = String(data.get("email") || "").trim().toLowerCase();
    const password = String(data.get("password") || "");
    message.className = "";
    message.textContent = "Please wait…";
    const submit = form.querySelector('button[type="submit"]');
    submit.disabled = true;
    try {
      let result;
      if (mode === "signup") {
        const username = String(data.get("username") || "").toLowerCase().trim();
        if (!/^[a-z0-9_]{3,24}$/.test(username)) throw new Error("Username must be 3–24 letters, numbers, or underscores.");
        result = await state.db.auth.signUp({
          email: email,
          password: password,
          options: {
            data: { username: username, display_name: String(data.get("display_name") || username).trim() }
          }
        });
        if (result.error) throw result.error;
        if (!result.data.session) {
          message.className = "form-success";
          message.textContent = "Account created. You can sign in once new accounts are enabled and email confirmation is disabled in Supabase.";
          submit.disabled = false;
          return;
        }
      } else {
        result = await state.db.auth.signInWithPassword({ email: email, password: password });
        if (result.error) throw result.error;
      }
      state.session = result.data.session;
      state.user = result.data.user;
      await loadOwnProfile();
      await updateNotificationCount();
      navigate("/");
    } catch (error) {
      message.className = "form-error";
      message.textContent = error.message === "Invalid login credentials"
        ? "Email or password is incorrect. Check that you registered this email, or use Forgot password? to set a new password."
        : (error.message || "Could not sign in.");
      submit.disabled = false;
    }
  }

  async function handlePasswordReset(form) {
    const message = document.getElementById("auth-message");
    const submit = form.querySelector('button[type="submit"]');
    const password = form.elements.password.value;
    if (password.length < 6) {
      message.className = "form-error";
      message.textContent = "Use a password with at least 6 characters.";
      return;
    }
    submit.disabled = true;
    message.className = "";
    message.textContent = "Updating password…";
    const result = await state.db.auth.updateUser({ password: password });
    if (result.error) {
      message.className = "form-error";
      message.textContent = result.error.message;
      submit.disabled = false;
      return;
    }
    message.className = "form-success";
    message.textContent = "Password updated. You are now signed in.";
    setTimeout(function () { navigate("/"); }, 900);
  }

  async function handleComment(form) {
    if (!state.user) { navigate("/signin"); return; }
    const content = form.elements.content.value.trim();
    const videoId = form.elements.video_id.value;
    if (!content) return;
    const result = await state.db.from("comments").insert({
      video_id: videoId,
      user_id: state.user.id,
      content: content
    });
    if (result.error) { toast(result.error.message); return; }
    render();
  }

  async function toggleLike(videoId, button) {
    if (!state.user) { navigate("/signin"); return; }
    const existing = await state.db.from("likes").select("video_id").eq("video_id", videoId).eq("user_id", state.user.id).maybeSingle();
    let result;
    if (existing.data) {
      result = await state.db.from("likes").delete().eq("video_id", videoId).eq("user_id", state.user.id);
    } else {
      result = await state.db.from("likes").insert({ video_id: videoId, user_id: state.user.id });
    }
    if (result && result.error) { toast(result.error.message); return; }
    if (location.pathname === "/shorts" && button) {
      const count = button.querySelector("span");
      const current = parseInt((count && count.textContent || "0").replaceAll(",", ""), 10) || 0;
      if (count) count.textContent = (existing.data ? Math.max(0, current - 1) : current + 1).toLocaleString();
      button.classList.toggle("selected", !existing.data);
    } else {
      render();
    }
  }

  async function toggleSubscription(channelId) {
    if (!state.user) { navigate("/signin"); return; }
    if (!channelId || channelId === state.user.id) return;
    const existing = await state.db.from("subscriptions").select("channel_id").eq("subscriber_id", state.user.id).eq("channel_id", channelId).maybeSingle();
    const result = existing.data
      ? await state.db.from("subscriptions").delete().eq("subscriber_id", state.user.id).eq("channel_id", channelId)
      : await state.db.from("subscriptions").insert({ subscriber_id: state.user.id, channel_id: channelId });
    if (result.error) toast(result.error.message);
    render();
  }

  async function deleteVideo(id) {
    if (!state.user || !confirm("Delete this video? This cannot be undone.")) return;
    const found = await state.db.from("videos").select("video_path,thumbnail_path").eq("id", id).eq("user_id", state.user.id).maybeSingle();
    if (found.error || !found.data) { toast("Couldn't find that video."); return; }
    const removals = [state.db.storage.from("videos").remove([found.data.video_path])];
    if (found.data.thumbnail_path) removals.push(state.db.storage.from("video-thumbnails").remove([found.data.thumbnail_path]));
    await Promise.all(removals);
    const removed = await state.db.from("videos").delete().eq("id", id).eq("user_id", state.user.id);
    if (removed.error) { toast(removed.error.message); return; }
    toast("Video deleted.");
    renderStudio();
  }

  function addToList(key, id) {
    let values = [];
    try { values = JSON.parse(localStorage.getItem(key) || "[]"); } catch (e) { values = []; }
    values = values.filter(function (value) { return value !== id; });
    values.unshift(id);
    localStorage.setItem(key, JSON.stringify(values.slice(0, 100)));
  }

  async function loadOwnProfile() {
    state.profile = null;
    if (!state.user || !state.db) return;
    const result = await state.db.from("profiles").select("*").eq("id", state.user.id).maybeSingle();
    if (result.data) state.profile = result.data;
    await updateNotificationCount();
  }

  async function boot() {
    try {
      const response = await fetch("/api/config", { cache: "no-store" });
      const config = await response.json();
      if (!response.ok || !config.configured) {
        app.innerHTML = '<div class="auth-page"><div class="brand-mark"><span></span></div><h1>Bingus Tube needs Supabase configuration</h1><p>Add <code>SUPABASE_URL</code> and <code>SUPABASE_PUBLISHABLE_KEY</code> in Cloudflare Pages → Settings → Variables and Secrets, then redeploy.</p></div>';
        return;
      }
      if (!window.supabase || !window.supabase.createClient) throw new Error("Supabase JS did not load. Check your connection and refresh.");
      state.config = config;
      state.db = window.supabase.createClient(config.url, config.anonKey, {
        auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
      });
      const current = await state.db.auth.getSession();
      state.session = current.data.session;
      state.user = state.session ? state.session.user : null;
      await loadOwnProfile();
      await updateNotificationCount();
      state.db.auth.onAuthStateChange(function (event, session) {
        state.session = session;
        state.user = session ? session.user : null;
        setTimeout(async function () {
          await loadOwnProfile();
          if (event === "PASSWORD_RECOVERY") {
            navigate("/reset-password");
          } else {
            await render();
          }
        }, 0);
      });
      await render();
    } catch (error) {
      console.error(error);
      app.innerHTML = '<div class="auth-page"><div class="brand-mark"><span></span></div><h1>Could not start Bingus Tube</h1><p>' + esc(error.message || "Unknown configuration error") + '</p><button class="primary-button" onclick="location.reload()">Try again</button></div>';
    }
  }

  document.addEventListener("click", async function (event) {
    const link = event.target.closest("a[data-link]");
    if (link) {
      event.preventDefault();
      navigate(link.getAttribute("href"));
      return;
    }
    const button = event.target.closest("[data-action]");
    if (!button) return;
    const action = button.dataset.action;
    if (action === "notifications-toggle") {
      await showNotifications();
    } else if (action === "notification-read") {
      await state.db.from("notifications").update({ read_at: new Date().toISOString() }).eq("id", button.dataset.notification).eq("recipient_id", state.user.id);
      const pop = document.getElementById("notification-popover"); if (pop) pop.classList.remove("open");
      await updateNotificationCount(); await showNotifications();
    } else if (action === "notification-mark-all") {
      await state.db.from("notifications").update({ read_at: new Date().toISOString() }).eq("recipient_id", state.user.id).is("read_at", null);
      const pop = document.getElementById("notification-popover"); if (pop) pop.classList.remove("open");
      await updateNotificationCount(); await showNotifications();
    } else if (action === "playlist-open") {
      await openPlaylistDialog(button.dataset.video);
    } else if (action === "playlist-modal-close") {
      const modal = document.getElementById("playlist-modal"); if (modal) modal.remove();
    } else if (action === "playlist-remove-video") {
      const removed = await state.db.from("playlist_videos").delete().eq("playlist_id", button.dataset.playlist).eq("video_id", button.dataset.video);
      if (removed.error) toast(removed.error.message); else renderPlaylist();
    } else if (action === "playlist-delete") {
      if (confirm("Delete this playlist?")) {
        const deleted = await state.db.from("playlists").delete().eq("id", button.dataset.playlist).eq("user_id", state.user.id);
        if (deleted.error) toast(deleted.error.message); else navigate("/feed/playlists");
      }
    } else if (action === "studio-delete-comment") {
      if (confirm("Remove this comment from your video?")) {
        const deleted = await state.db.from("comments").delete().eq("id", button.dataset.comment);
        if (deleted.error) toast(deleted.error.message); else { toast("Comment removed."); renderStudio(); }
      }
    } else if (action === "player-theater") {
      const layout = document.querySelector(".watch-layout");
      if (layout) { layout.classList.toggle("theater-mode"); button.classList.toggle("selected", layout.classList.contains("theater-mode")); }
    } else if (action === "player-captions") {
      const player = document.getElementById("yt-video");
      if (player && player.textTracks.length) {
        const enabled = Array.from(player.textTracks).some(function (track) { return track.mode === "showing"; });
        Array.from(player.textTracks).forEach(function (track) { track.mode = enabled ? "disabled" : "showing"; });
        button.classList.toggle("selected", !enabled);
      } else toast("No subtitle tracks are available for this video.");
    } else if (action === "sidebar-toggle") {
      const shellNode = document.getElementById("shell");
      if (window.innerWidth <= 600) shellNode.classList.toggle("mobile-nav-open");
      else {
        state.sidebarCollapsed = !state.sidebarCollapsed;
        localStorage.setItem("bt-sidebar-collapsed", state.sidebarCollapsed ? "1" : "0");
        shellNode.classList.toggle("collapsed", state.sidebarCollapsed);
      }
    } else if (action === "install-app") {
      if (window.__btInstallPrompt) {
        const promptEvent = window.__btInstallPrompt;
        window.__btInstallPrompt = null;
        promptEvent.prompt();
        await promptEvent.userChoice;
      } else {
        toast("Use your browser menu and choose Install app or Add to Home Screen.");
      }
    } else if (action === "profile-toggle") {
      document.getElementById("profile-menu").classList.toggle("open");
    } else if (action === "logout") {
      await state.db.auth.signOut();
      state.session = null; state.user = null; state.profile = null;
      navigate("/");
    } else if (action === "forgot-password") {
      const emailField = document.getElementById("auth-email");
      const email = emailField ? emailField.value.trim() : "";
      const message = document.getElementById("auth-message");
      if (!email) {
        if (message) {
          message.className = "form-error";
          message.textContent = "Enter your email address first.";
        }
        return;
      }
      button.disabled = true;
      button.textContent = "Sending…";
      const result = await state.db.auth.resetPasswordForEmail(email, {
        redirectTo: new URL("/reset-password", window.location.href).toString()
      });
      if (result.error) {
        if (message) {
          message.className = "form-error";
          message.textContent = result.error.message;
        }
        button.disabled = false;
        button.textContent = "Forgot password?";
      } else if (message) {
        message.className = "form-success";
        message.textContent = "Password reset email sent. Open the link in your email to choose a new password.";
        button.disabled = false;
        button.textContent = "Forgot password?";
      }
    } else if (action === "pick-video") {
      document.getElementById("video-file").click();
    } else if (action === "like") {
      await toggleLike(button.dataset.video, button);
    } else if (action === "subscribe") {
      await toggleSubscription(button.dataset.channel);
    } else if (action === "watch-later") {
      addToList("bt-watch-later", button.dataset.video);
      toast("Saved to Watch later.");
    } else if (action === "share") {
      const url = button.dataset.url || location.href;
      try {
        if (navigator.share) await navigator.share({ title: document.title, url: url });
        else { await navigator.clipboard.writeText(url); toast("Link copied."); }
      } catch (e) { if (e.name !== "AbortError") toast("Couldn't share this link."); }
    } else if (action === "player-toggle") {
      const player = document.getElementById("yt-video");
      if (player) {
        if (player.paused) player.play().catch(function () {});
        else player.pause();
      }
    } else if (action === "player-mute") {
      const player = document.getElementById("yt-video");
      if (player) {
        player.muted = !player.muted;
        if (!player.muted && player.volume === 0) player.volume = 0.7;
        const volume = document.getElementById("yt-volume");
        button.innerHTML = icon(player.muted ? "volumeOff" : "volume", 22);
        button.setAttribute("aria-label", player.muted ? "Unmute" : "Mute");
        if (volume) volume.value = player.muted ? "0" : String(player.volume);
      }
    } else if (action === "player-fullscreen") {
      const frame = document.getElementById("yt-player");
      if (frame && frame._toggleFullscreen) frame._toggleFullscreen();
    } else if (action === "player-pip") {
      const player = document.getElementById("yt-video");
      if (player && document.pictureInPictureEnabled) {
        if (document.pictureInPictureElement) document.exitPictureInPicture().catch(function () {});
        else player.requestPictureInPicture().catch(function () { toast("Picture-in-picture isn't available for this video."); });
      } else toast("Picture-in-picture isn't supported here.");
    } else if (action === "short-mute") {
      const item = button.closest(".short-item");
      const player = item && item.querySelector(".short-player");
      if (player) {
        player.muted = !player.muted;
        button.innerHTML = icon(player.muted ? "volumeOff" : "volume", 25) + '<span>Sound</span>';
        button.setAttribute("aria-label", player.muted ? "Unmute video" : "Mute video");
      }
    } else if (action === "delete-video") {
      await deleteVideo(button.dataset.video);
    }
  });

  document.addEventListener("submit", async function (event) {
    const form = event.target.closest("form[data-form]");
    if (!form) return;
    event.preventDefault();
    if (form.dataset.form === "search") {
      const term = form.elements.q.value.trim();
      navigate("/results?search_query=" + encodeURIComponent(term));
    } else if (form.dataset.form === "auth") {
      await handleAuth(form);
    } else if (form.dataset.form === "comment") {
      await handleComment(form);
    } else if (form.dataset.form === "password-reset") {
      await handlePasswordReset(form);
    } else if (form.dataset.form === "upload") {
      await handleUpload(form).catch(function () {});
    } else if (form.dataset.form === "studio-video") {
      await handleStudioVideoSave(form);
    } else if (form.dataset.form === "studio-profile") {
      await handleStudioProfile(form);
    } else if (form.dataset.form === "studio-caption") {
      await handleStudioCaption(form);
    } else if (form.dataset.form === "studio-settings") {
      await handleStudioSettings(form);
    } else if (form.dataset.form === "create-playlist") {
      await handleCreatePlaylist(form);
    } else if (form.dataset.form === "playlist-save") {
      await handlePlaylistSave(form);
    }
  });

  document.addEventListener("change", function (event) {
    if (event.target && event.target.id === "video-file") {
      const file = event.target.files[0];
      const name = document.getElementById("video-file-name");
      const title = document.getElementById("upload-title");
      if (name) name.textContent = file ? file.name + " · " + (file.size / (1024 * 1024)).toFixed(1) + " MB" : "No video selected";
      if (file && title && !title.value) title.value = file.name.replace(/\.[^.]+$/, "");
    }
  });

  document.addEventListener("dragover", function (event) {
    const drop = event.target.closest("#upload-drop");
    if (drop) { event.preventDefault(); drop.classList.add("dragging"); }
  });
  document.addEventListener("dragleave", function (event) {
    const drop = event.target.closest("#upload-drop");
    if (drop) drop.classList.remove("dragging");
  });
  document.addEventListener("drop", function (event) {
    const drop = event.target.closest("#upload-drop");
    if (!drop) return;
    event.preventDefault();
    drop.classList.remove("dragging");
    const file = Array.from(event.dataTransfer.files || []).find(function (f) { return f.type.startsWith("video/"); });
    if (!file) { toast("Drop a video file."); return; }
    const input = document.getElementById("video-file");
    const transfer = new DataTransfer();
    transfer.items.add(file);
    input.files = transfer.files;
    input.dispatchEvent(new Event("change", { bubbles: true }));
  });

  window.addEventListener("popstate", render);
  boot();
})();