const reels = [
  {
    username: "codewithayush",
    likeCount: 14820,
    isLiked: false,
    commentCount: 423,
    shareCount: 92,
    isFollowed: false,
    caption: "Dark mode > light mode. Change my mind.",
    video: "./videos/video1.mp4",
    userprofile:
      "https://images.unsplash.com/photo-1613915617430-8ab0fd7c6baf?q=80&w=930&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    username: "designbysan",
    likeCount: 9820,
    isLiked: true,
    commentCount: 184,
    shareCount: 41,
    isFollowed: false,
    caption: "UI tip: Padding is personality. Give your elements some space.",
    video: "./videos/video2.mp4",

    userprofile: "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79",
  },
  {
    username: "frontend.ninja",
    likeCount: 22150,
    isLiked: false,
    commentCount: 612,
    shareCount: 138,
    isFollowed: true,
    caption: "When flexbox finally aligns the way you wanted 😭🔥",
    video: "./videos/video3.mp4",

    userprofile: "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126",
  },
  {
    username: "daily.dev.quotes",
    likeCount: 3120,
    isLiked: true,
    commentCount: 102,
    shareCount: 55,
    isFollowed: true,
    caption: "Code. Sleep. Repeat. That’s the cycle.",
    video: "./videos/video5.mp4",

    userprofile: "https://images.unsplash.com/photo-1599566150163-29194dcaad36",
  },
  {
    username: "fitnessbymegha",
    likeCount: 27450,
    isLiked: false,
    commentCount: 540,
    shareCount: 87,
    isFollowed: true,
    caption: "No gym? No problem. Do this 12-min workout at home.",
    video: "./videos/video6.mp4",

    userprofile: "https://images.unsplash.com/photo-1595152772835-219674b2a8a6",
  },
  {
    username: "streetfoodlover",
    likeCount: 68000,
    isLiked: true,
    commentCount: 1304,
    shareCount: 412,
    isFollowed: false,
    caption: "You won’t believe this burger exists 🤯🍔",
    video: "./videos/video1.mp4",

    userprofile: "https://images.unsplash.com/photo-1552058544-f2b08422138a",
  },
  {
    username: "musicbytara",
    likeCount: 14500,
    isLiked: false,
    commentCount: 267,
    shareCount: 73,
    isFollowed: true,
    caption: "Late night vibes // piano version 🎹✨",
    video: "./videos/video2.mp4",

    userprofile: "https://images.unsplash.com/photo-1502685104226-ee32379fefbe",
  },
  {
    username: "techreviews101",
    likeCount: 23180,
    isLiked: true,
    commentCount: 481,
    shareCount: 120,
    isFollowed: false,
    caption: "The most underrated smartphone of 2024 📱",
    video: "./videos/video3.mp4",

    userprofile: "https://images.unsplash.com/photo-1511367461989-f85a21fda167",
  },
  {
    username: "learnanimations",
    likeCount: 18740,
    isLiked: false,
    commentCount: 350,
    shareCount: 92,
    isFollowed: true,
    caption: "GSAP can literally change your career. Start today.",
    video: "./videos/video4.mp4",

    userprofile: "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
  },
];

let sum = "";
allReels = document.querySelector(".allReels");

reels.forEach(function (elem) {
  sum =
    sum +
    `<div class="reel">
          <video
            muted
            autoplay
            loop
            src="${elem.video}"
          ></video>
          <div class="bottom">
            <div class="user">
              <img
                src="${elem.userprofile}"
                alt=""
              />
              <h4>${elem.username}</h4>
              <button>${elem.isFollowed ? "Unfollow" : "follow"}</button>
            </div>
            <h3>
              ${elem.caption}
            </h3>
          </div>
          <div class="right">
            <div class="like">
              ${elem.isLiked ? '<i class="ri-heart-3-line"></i>' : '<i class="ri-heart-3-fill liked"></i>'}
              <h4>${elem.likeCount}</h4>
            </div>
            <div class="comment">
              <i class="ri-chat-3-line"></i>
              <h4>${elem.commentCount}</h4>
            </div>
            <div class="share">
              <i class="ri-share-forward-line"></i>
            </div>
            <div class="menu">
              <i class="ri-more-2-fill"></i>
            </div>
          </div>
        </div>`;
});

allReels.innerHTML = sum;
