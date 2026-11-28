import type { LoveShowcaseData, MemoryItem, ShowcaseRealm } from '../types/showcase';

import { publicAssetUrl } from '../services/publicAssetUrl';

const img = (name: string) => publicAssetUrl(`assets/images/${name}`);

export const REALM_MEMORIES: Record<ShowcaseRealm, MemoryItem[]> = {
  heart: [
    {
      id: 'mem-heart-1',
      title: 'Ảnh mở đầu',
      date: '2026-11-23',
      message: 'Chúc mừng sinh nhật chị Thảo! Chúc chị hôm nay ăn ngon, đi chơi vui và chụp được nhiều ảnh đẹp.',
      imageUrl: img('1795440826714_255325728555809316_5800590543145803216_1c2bbf2039a005f9e523c2666c0ea381.jpg'),
    },
    {
      id: 'mem-heart-2',
      title: 'Một tấm em thích',
      date: '2026-11-23',
      message: 'Chúc chị tuổi mới luôn khỏe, ngủ ngon và có nhiều thời gian nghỉ ngơi.',
      imageUrl: img('1795440826743_255325728555809316_5800590543145803216_c6719ed289b4551b83e1fba8573a0f26.jpg'),
    },
    {
      id: 'mem-heart-3',
      title: 'Chúc chị khỏe',
      date: '2026-11-23',
      message: 'Chúc công việc của chị năm nay thuận lợi, gặp đồng nghiệp dễ thương và ít hôm phải làm muộn.',
      imageUrl: img('1795440826762_255325728555809316_5800590543145803216_8d905977f55c2db89d3e9f0b3941965d.jpg'),
    },
    {
      id: 'mem-heart-4',
      title: 'Một tấm chân dung',
      date: '2026-11-23',
      message: 'Chúc chị dành dụm đủ để mua món mình thích từ lâu.',
      imageUrl: img('1795440826780_255325728555809316_5800590543145803216_1d0331e38583c730743e147d4a772063.jpg'),
    },
    {
      id: 'mem-heart-5',
      title: 'Sinh nhật vui vẻ',
      date: '2026-11-23',
      message: 'Chúc chị có thêm nhiều chuyến đi vui cùng những người chị quý.',
      imageUrl: img('1795440826794_255325728555809316_5800590543145803216_bb1f8a56723356ec598f07b543cb960d.jpg'),
    },
  ],
  sky: [
    {
      id: 'mem-sky-1',
      title: 'Ở cảnh bầu trời',
      date: '2026-11-23',
      message: 'Chúc chị năm nay thử được một điều mới mà chị vẫn muốn thử.',
      imageUrl: img('1795440826809_255325728555809316_5800590543145803216_778805b5fd30e7b68fcec915b393bbf6.jpg'),
    },
    {
      id: 'mem-sky-2',
      title: 'Một tấm ảnh đẹp',
      date: '2026-11-23',
      message: 'Chúc chị gặp nhiều may mắn, nhất là lúc đang cần một chút may mắn nhất.',
      imageUrl: img('1795440826822_255325728555809316_5800590543145803216_d042f22d860ccb5a6345d107c2e90236.jpg'),
    },
    {
      id: 'mem-sky-3',
      title: 'Ảnh kỷ niệm',
      date: '2026-11-23',
      message: 'Chúc chị có nhiều buổi cuối tuần rảnh để làm những gì mình thích.',
      imageUrl: img('1795440826835_255325728555809316_5800590543145803216_f7b636d10c996e02246825c0e61f3677.jpg'),
    },
    {
      id: 'mem-sky-4',
      title: 'Gửi chị Thảo',
      date: '2026-11-23',
      message: 'Chúc những kế hoạch chị đang ấp ủ sớm thành hiện thực.',
      imageUrl: img('1795440826846_255325728555809316_5800590543145803216_5666fcf7b9e790c629a8d54b24eec850.jpg'),
    },
    {
      id: 'mem-sky-5',
      title: 'Một lời chúc',
      date: '2026-11-23',
      message: 'Chúc chị lúc cần giúp đỡ luôn có người sẵn lòng giúp một tay.',
      imageUrl: img('1795440826857_255325728555809316_5800590543145803216_480eef4b0dadca245fae5be951fadcdb.jpg'),
    },
  ],
  underwater: [
    {
      id: 'mem-water-1',
      title: 'Ảnh đi chơi',
      date: '2026-11-23',
      message: 'Chúc chị tìm được thêm nhiều quán ngon để rủ mọi người đi ăn cùng.',
      imageUrl: img('1795440826867_255325728555809316_5800590543145803216_05555569d1324e238ef15fc9115ac101.jpg'),
    },
    {
      id: 'mem-water-2',
      title: 'Ảnh ngoài trời',
      date: '2026-11-23',
      message: 'Chúc chị có thêm nhiều dịp về nhà ăn cơm và nói chuyện với cả nhà.',
      imageUrl: img('1795440826877_255325728555809316_5800590543145803216_798442bc39d64221d8d47eb7c8759607.jpg'),
    },
    {
      id: 'mem-water-3',
      title: 'Một tấm nữa',
      date: '2026-11-23',
      message: 'Chúc chị năm nay gặp được nhiều người bạn hợp tính.',
      imageUrl: img('1795440826887_255325728555809316_5800590543145803216_19c30b3917b42fcd18a5039592657006.jpg'),
    },
    {
      id: 'mem-water-4',
      title: 'Ảnh ở quán',
      date: '2026-11-23',
      message: 'Chúc chị có đủ thời gian cho sở thích của mình, kể cả những tuần bận rộn.',
      imageUrl: img('1795440826897_255325728555809316_5800590543145803216_b8e8a285a668d016005b9c68aa1b6b9a.jpg'),
    },
    {
      id: 'mem-water-5',
      title: 'Chúc chị vui',
      date: '2026-11-23',
      message: 'Chúc chị tự tin với những quyết định của mình và thấy vui với lựa chọn đó.',
      imageUrl: img('1795440826907_255325728555809316_5800590543145803216_9979f2f722219deb26707b1fddcc8719.jpg'),
    },
  ],
  'cat-island': [
    {
      id: 'mem-cat-1',
      title: 'Ảnh ở Đảo Mèo',
      date: '2026-11-23',
      message: 'Chúc những ngày bận của chị trôi qua nhẹ nhàng, về đến nhà là được thảnh thơi.',
      imageUrl: img('1795440826917_255325728555809316_5800590543145803216_4a8fec60c64583d3e11ebedfbb8c8b48.jpg'),
    },
    {
      id: 'mem-cat-2',
      title: 'Một góc chụp khác',
      date: '2026-11-23',
      message: 'Chúc chị sớm hoàn thành việc chị đã bỏ công làm bấy lâu.',
      imageUrl: img('1795440826927_255325728555809316_5800590543145803216_07387a360ae87b40ccfc41ca31ef17ca.jpg'),
    },
    {
      id: 'mem-cat-3',
      title: 'Ảnh chân dung',
      date: '2026-11-23',
      message: 'Chúc chị có thêm nhiều kỷ niệm vui để sau này mở ảnh ra xem lại.',
      imageUrl: img('1795440826937_255325728555809316_5800590543145803216_dccb5e758a602a4e7c43d6d4286ba936.jpg'),
    },
    {
      id: 'mem-cat-4',
      title: 'Thêm một tấm đi chơi',
      date: '2026-11-23',
      message: 'Chúc tuổi mới của chị có nhiều tin vui bất ngờ.',
      imageUrl: img('1795440826948_255325728555809316_5800590543145803216_00c98a063f29c7ba9f91cdc69daf5311.jpg'),
    },
    {
      id: 'mem-cat-5',
      title: 'Tấm cuối',
      date: '2026-11-23',
      message: 'Chúc chị Thảo có một năm bình an và thêm nhiều lý do để cười. Sinh nhật vui vẻ nhé chị!',
      imageUrl: img('1795440826957_255325728555809316_5800590543145803216_04f6452a3bdff609b5b9c9ef570a1a35.jpg'),
    },
  ],
};

export const DEFAULT_SHOWCASE_DATA: LoveShowcaseData = {
  partnerA: 'Em',
  partnerB: 'Nguyễn Thạch Thảo',
  headline: '🎂 Happy Birthday Chị Thạch Thảo 🎂',
  startDate: '2026-11-23',
  letterHeader: 'Happy Birthday',
  letterTitle: 'Gửi chị Thạch Thảo yêu quý nhất,',
  letterBody: `Hôm nay là ngày đặc biệt nhất — ngày sinh nhật của chị yêu! Em muốn dành trang này để nói với chị rằng: Cảm ơn chị vì luôn là người tuyệt vời nhất!

Chị là người luôn mạnh mẽ, dịu dàng và đầy yêu thương. Chị luôn biết cách khiến mọi người xung quanh cảm thấy được quan tâm và trân trọng. Với em, chị không chỉ là chị gái — chị là người bạn thân, là chỗ dựa, là nguồn cảm hứng vô tận.

Mỗi khung ảnh đang xoay quanh đây là một lời chúc em gửi đến chị — chúc chị luôn xinh đẹp, luôn hạnh phúc, luôn tỏa sáng rực rỡ như ánh hoàng hôn tím hồng. Chúc chị tuổi mới thêm nhiều niềm vui, thêm nhiều thành công, và mãi mãi rạng ngời!

Em yêu chị nhiều lắm! Happy Birthday chị Thạch Thảo! 🎉🎂💕`,
  letterSignature: 'Yêu chị mãi mãi, em của chị. 💖',
  letterFontSize: 15,
  memories: REALM_MEMORIES.heart,
  realmMemories: structuredClone(REALM_MEMORIES),
  milestones: [
    {
      id: 'ms-1',
      date: '2026-11-23',
      title: '🎂 Ngày Sinh Nhật Chị Thạch Thảo',
      description: 'Ngày đặc biệt nhất trong năm — ngày chị yêu tràn ngập tiếng cười và lời chúc tốt đẹp!',
    },
    {
      id: 'ms-2',
      date: '2026-11-23',
      title: '🎁 Thổi Nến & Ước Nguyện',
      description: 'Chị hãy nhắm mắt, ước một điều thật đẹp rồi thổi tắt nến nhé! Chúc mọi điều ước của chị đều thành hiện thực.',
    },
    {
      id: 'ms-3',
      date: '2026-11-23',
      title: '📸 Kỷ Niệm Đẹp Nhất',
      description: 'Lưu giữ những khoảnh khắc tuyệt vời nhất trong ngày sinh nhật chị — những nụ cười, những cái ôm, và tình yêu thương.',
    },
    {
      id: 'ms-4',
      date: '2026-11-23',
      title: '💫 Tuổi Mới, Hành Trình Mới',
      description: 'Chúc chị bước sang tuổi mới với thật nhiều may mắn, sức khỏe và hạnh phúc. Chị xứng đáng với những điều tốt đẹp nhất!',
    },
  ],
  music: {
    source: 'sunset-box',
    customTrackName: null,
    customTrackSize: null,
    volume: 0.65,
    loop: true,
    heartChimeEnabled: true,
  },
};

export function calculateDaysTogether(startDateIso: string): {
  totalDays: number;
  years: number;
  months: number;
  days: number;
} {
  const parsed = new Date(`${startDateIso}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) {
    return { totalDays: 0, years: 0, months: 0, days: 0 };
  }
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const start = new Date(parsed.getFullYear(), parsed.getMonth(), parsed.getDate());
  const diffMs = today.getTime() - start.getTime();
  const totalDays = Math.max(0, Math.floor(diffMs / (1000 * 60 * 60 * 24)));

  let years = today.getFullYear() - start.getFullYear();
  let months = today.getMonth() - start.getMonth();
  let days = today.getDate() - start.getDate();

  if (days < 0) {
    const prevMonthLastDay = new Date(today.getFullYear(), today.getMonth(), 0).getDate();
    days += prevMonthLastDay;
    months -= 1;
  }
  if (months < 0) {
    months += 12;
    years -= 1;
  }
  if (years < 0) {
    return { totalDays: 0, years: 0, months: 0, days: 0 };
  }

  return { totalDays, years, months, days };
}

export function formatVietnameseDate(isoDate: string): string {
  if (!isoDate) return '';
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  const [y, m, d] = parts;
  return `${d}/${m}/${y}`;
}

export function formatFileSize(bytes: number | null): string {
  if (!bytes || bytes <= 0) return '';
  if (bytes < 1024 * 1024) {
    return `${Math.round(bytes / 1024)} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
