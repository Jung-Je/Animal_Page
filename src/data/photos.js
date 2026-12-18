import hero from "../assets/photos/hero.jpg";
import shelter from "../assets/photos/shelter.jpg";
import adopt from "../assets/photos/adopt.jpg";

// Unsplash License 사진. 촬영자와 원본 페이지를 푸터에 표기한다.
export const PHOTOS = {
  hero: {
    src: hero,
    width: 1200,
    height: 800,
    alt: "풀밭에 나란히 누워 있는 고양이와 강아지",
    credit: { name: "Andrew S", id: "ouo1hbizWwo" },
  },
  shelter: {
    src: shelter,
    width: 900,
    height: 600,
    alt: "철창 안에서 바깥을 바라보는 개 두 마리",
    credit: { name: "Sasha Sashina", id: "Xcscr_sNSEY" },
  },
  adopt: {
    src: adopt,
    width: 900,
    height: 600,
    alt: "사람의 손길에 턱을 기대고 있는 강아지",
    credit: { name: "Madeline Bowen", id: "O3L9n7_QI70" },
  },
};
