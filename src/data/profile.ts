import type { StaticImageData } from "next/image";
import profileImage from "./profile.png";

export type Link = {
  id: string;
  title: string;
  url: string;
};

export type Profile = {
  name: string;
  bio: string[];
  image: StaticImageData;
  links: Link[];
};

// 프로필과 링크 목록은 여기에서 수정합니다.
export const profile: Profile = {
  name: "강개발",
  // 한 줄 소개는 배열 항목 하나가 화면의 한 줄입니다.
  bio: ["AI 서비스 기획 및 개발 전문가", "요즘 AI 개발에 관심이 많아요."],
  image: profileImage,
  links: [
    { id: "github", title: "GitHub", url: "https://github.com/kyuhyunkang" },
    { id: "blog", title: "블로그", url: "https://selfcompass.kr/" },
    { id: "instagram", title: "Instagram", url: "https://instagram.com" },
    { id: "youtube", title: "YouTube", url: "https://youtube.com" },
  ],
};
