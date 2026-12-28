import { useState } from 'react';
import { Key } from '../Key';

/** Taken word for word from marianasopen.com's own language files. */
const languages = [
  ['en', 'English', 'Guam’s Premier Jiu-Jitsu Event', 'Register Now'],
  ['ja', '日本語', 'グアム最高峰の柔術大会', '今すぐ登録'],
  ['ko', '한국어', '괌을 대표하는 주짓수 대회', '지금 등록하기'],
  ['zh-Hans', '简体中文', '关岛顶尖柔术赛事', '立即报名'],
  ['zh-Hant', '繁體中文', '關島頂級巴西柔術賽事', '立即報名'],
  ['tl', 'Tagalog', 'Nangungunang Jiu-Jitsu Event sa Guam', 'Magparehistro Ngayon'],
  ['pt', 'Português', 'O principal evento de jiu-jítsu de Guam', 'Registre-se agora'],
] as const;

export default function Languages({ start = 1 }: { start?: number }) {
  const [at, setAt] = useState(start);
  const [lang, , title, action] = languages[at];
  return (
    <div className="tongues">
      <div role="status"><p key={lang} lang={lang}>{title} <small>{action}</small></p></div>
      <div className="tongue-keys" role="group" aria-label="Language">
        {languages.map(([code, name], index) => (
          <Key key={code} lang={code} aria-pressed={index === at} onClick={() => setAt(index)}>{name}</Key>
        ))}
      </div>
    </div>
  );
}
