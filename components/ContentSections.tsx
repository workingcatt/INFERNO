import React, { useState } from 'react';
import { CharacterProfile, WebtoonEpisode } from '../types';
import { ArrowLeft, Radar, Shield, Zap, Activity, Scan, Flag, Target, Map as MapIcon, BookOpen, ExternalLink, Calendar, Smile, MessageCircle, HelpCircle, AlertCircle, Frown, Flame, Swords, Crosshair, ChevronRight, User } from 'lucide-react';

/* --- HELPER: STAGE DISPLAY PARSER --- */
const getStageDisplay = (stageStr: string) => {
    if (stageStr.includes('ACCESS DENIED')) {
       return { num: 'X', label: '접근 제한', color: 'text-zinc-600', borderColor: 'border-zinc-800', bgBorder: 'bg-zinc-600' };
    }
    const match = stageStr.match(/STAGE\s+(\d+|[?])(?::\s+(.+))?/);
    // Handle specific "?" case or regex match
    if (stageStr.includes('STAGE ?') || stageStr.includes('STAGE ?')) {
        return { num: '?', label: '미확인 (UNIDENTIFIED)', color: 'text-zinc-100', borderColor: 'border-white', bgBorder: 'bg-white' };
    }

    if (match) {
        const num = match[1];
        // If label is not explicitly provided in string, infer it
        let displayLabel = match[2] || "UNKNOWN";
        
        let color = 'text-white';
        let borderColor = 'border-zinc-600';
        let bgBorder = 'bg-zinc-600';

        if (num === '0') {
             color = 'text-zinc-500'; borderColor = 'border-zinc-700'; bgBorder = 'bg-zinc-700';
             displayLabel = "무능력자 (NON-POWERED)";
        }
        else if (num === '1') { 
            color = 'text-yellow-400'; borderColor = 'border-yellow-400'; bgBorder = 'bg-yellow-400'; 
            displayLabel = "조작 (MANIPULATION)";
        }
        else if (num === '2') { 
            color = 'text-sky-400'; borderColor = 'border-sky-400'; bgBorder = 'bg-sky-400'; 
            displayLabel = "구현 (MATERIALIZATION)";
        }
        else if (num === '3') { 
            color = 'text-orange-500'; borderColor = 'border-orange-500'; bgBorder = 'bg-orange-500'; 
            displayLabel = "신체 강화 (SOMATIC)";
        }
        else if (num === '4') { 
            color = 'text-red-600'; borderColor = 'border-red-600'; bgBorder = 'bg-red-600'; 
            displayLabel = "복합 (HYBRID)";
        }
        else if (num === '5') { 
            color = 'text-purple-500'; borderColor = 'border-purple-500'; bgBorder = 'bg-purple-500'; 
            displayLabel = "특이점 (SINGULARITY)";
        }
        else if (num === '6') { 
            color = 'text-white'; borderColor = 'border-white'; bgBorder = 'bg-white'; 
            displayLabel = "신화 (MYTHIC)";
        }
        else if (num === '?') {
            color = 'text-zinc-100'; borderColor = 'border-white'; bgBorder = 'bg-white'; 
            displayLabel = "미확인 (UNIDENTIFIED)";
        }
        
        return { num, label: displayLabel, color, borderColor, bgBorder };
    }
    // Fallback parsing
    if (stageStr.includes('0')) return { num: '0', label: '무능력자 (NON-POWERED)', color: 'text-zinc-500', borderColor: 'border-zinc-700', bgBorder: 'bg-zinc-700' };
    if (stageStr.includes('1')) return { num: '1', label: '조작 (MANIPULATION)', color: 'text-yellow-400', borderColor: 'border-yellow-400', bgBorder: 'bg-yellow-400' };
    if (stageStr.includes('2')) return { num: '2', label: '구현 (MATERIALIZATION)', color: 'text-sky-400', borderColor: 'border-sky-400', bgBorder: 'bg-sky-400' };
    if (stageStr.includes('3')) return { num: '3', label: '신체 강화 (SOMATIC)', color: 'text-orange-500', borderColor: 'border-orange-500', bgBorder: 'bg-orange-500' };
    if (stageStr.includes('4')) return { num: '4', label: '복합 (HYBRID)', color: 'text-red-600', borderColor: 'border-red-600', bgBorder: 'bg-red-600' };
    if (stageStr.includes('5')) return { num: '5', label: '특이점 (SINGULARITY)', color: 'text-purple-500', borderColor: 'border-purple-500', bgBorder: 'bg-purple-500' };
    
    return { num: '?', label: stageStr, color: 'text-zinc-400', borderColor: 'border-zinc-700', bgBorder: 'bg-zinc-700' };
};

/* --- WORLD CONTENT --- */
export const WorldContent: React.FC = () => {
  const sections = [
    {
      id: '01',
      title: 'THE CATASTROPHE (재앙의 날)',
      content: (
        <>
          원인 불명의 <strong className="text-white">['청색 발화 현상']</strong>으로 전 세계 동시다발적 화재가 발생했다.<br />
          지구 표면의 70%가 소실되었고, 바다는 증발했으며, 하늘은 영원히 잿빛으로 물들었다. 
          기존의 국가 시스템은 완전히 붕괴되었고, 인류 역사상 가장 길고 뜨거운 밤으로 기록된 그 날 이후, 살아남은 소수의 인류만이 새로운 질서를 세웠다.
        </>
      )
    },
    {
      id: '02',
      title: 'NEO-BABEL (네오 바벨)',
      content: (
        <>
           <strong className="text-white">"재로 뒤덮인 세상에 세워진 마지막 성역."</strong><br /><br />
           생존자들이 결집하여 건설한 인류 최후의 거대 방벽 도시다. 
           높이 600m에 달하는 초거대 방벽 <span className="text-neon-blue">'아이기스(Aegis)'</span>가 도시를 감싸고 있어 외부의 <strong className="text-red-500">애쉬 랜드(Ash Land)</strong>로부터 오는 열기와 침입을 막아낸다.<br />
           도시는 철저한 계급 사회로, <span className="text-zinc-300">상층(Upper)</span>은 선택받은 시민들이 거주하며 풍요를 누리지만, <span className="text-zinc-500">하층(Lower)</span>은 빈민들이 거주하며 가혹한 노동과 통제 속에 살아간다.
        </>
      )
    },
    {
      id: '03',
      title: 'IGNITERS (이그니터)',
      content: (
        <>
          화재 속에서 인간성을 잃고 불꽃 그 자체가 되어버린 슬픈 변종 인류다.<br />
          그들은 파괴를 원해서가 아니라, 타오르는 갈증을 해소하기 위해 열원을 찾아 도시를 배회한다.
          일반적인 물리 공격은 통하지 않으며, 오직 <span className="text-primary-orange">불꽃(Flame)</span> 혹은 <span className="text-white">특수 무장</span>으로만 이들을 제압하거나 처치할 수 있다.
        </>
      )
    },
    {
      id: '04',
      title: 'AGNIRION (아그니리온)',
      content: (
        <>
          <strong className="text-white">"불꽃을 짊어지고, 생명을 구한다."</strong><br /><br />
          이그니터의 코어(핵)를 이식받아 화염을 제어하는 <strong className="text-white">'강화 소방관'</strong> 부대다.<br />
          이들은 괴물을 죽이는 사냥꾼이 아니라, 화염에 고통받는 이들을 <span className="text-primary-orange">안식(Rest)</span>으로 인도하는 구원자들이다.
          총 4개의 지부로 나뉘어 운영되며, 각 지부는 독자적인 성향과 역할을 수행한다.

          <div className="mt-6 space-y-4">
            <div className="border-l-2 border-yellow-500 pl-4 bg-yellow-500/5 py-3">
                <strong className="text-yellow-500 block text-lg font-teko tracking-wide mb-1">DIVISION 1: NOBLESSE (제1지부)</strong>
                <span className="text-sm text-zinc-300 block leading-relaxed">
                    귀족과 상류층 주류로 구성된 엘리트 부대다. 규율과 규칙을 생명처럼 여기며, 거대한 성(Castle) 형태의 기지와 최신식 장비를 보유하고 있다. 하층민 출신 대원들을 배척하는 경향이 있다.
                </span>
            </div>
            <div className="border-l-2 border-zinc-400 pl-4 bg-zinc-800/30 py-3">
                <strong className="text-zinc-400 block text-lg font-teko tracking-wide mb-1">DIVISION 2: ASCENDANT (제2지부)</strong>
                <span className="text-sm text-zinc-300 block leading-relaxed">
                    자유분방한 자치 기구 성격의 부대다. 유일한 5단계 능력자(대장)를 보유하여 단일 부대 중 최강의 전력을 자랑한다. 호수가 있는 평화로운 동양풍 기지를 사용한다.
                </span>
            </div>
            <div className="border-l-2 border-orange-500 pl-4 bg-orange-500/5 py-3">
                <strong className="text-orange-500 block text-lg font-teko tracking-wide mb-1">DIVISION 3: GUARDIAN (제3지부)</strong>
                <span className="text-sm text-zinc-300 block leading-relaxed">
                    가장 보편적이고 서민적인 부대다. 장비와 시설은 낡았지만 '인명 구조'를 최우선 가치로 삼는다. 시민들에게 가장 친숙하고 신뢰받는 방패와 같은 존재다.
                </span>
            </div>
            <div className="border-l-2 border-purple-500 pl-4 bg-purple-900/10 py-3">
                <strong className="text-purple-500 block text-lg font-teko tracking-wide mb-1">DIVISION 4: SHADOW (제4지부)</strong>
                <span className="text-sm text-zinc-300 block leading-relaxed">
                    도시의 그림자. 더러운 일과 비밀 임무를 전담하는 암부(Black Ops)다. 기지 위치는 도시 외곽에 위장되어 있으며, 존재 자체가 기밀에 부쳐진 의문의 부대다.
                </span>
            </div>
          </div>
        </>
      )
    },
    {
      id: '05',
      title: 'IGNITION STAGES (발화 단계)',
      content: (
        <div className="space-y-4 mt-2">
          <div className="border-l-2 border-zinc-700 pl-4">
            <strong className="text-zinc-500 block mb-1">STAGE 0: NON-POWERED (무능력자)</strong>
            <span className="text-sm">화염 능력이 없는 일반인. 하지만 극한의 신체 능력이나 지능으로 활약하는 경우도 있다.</span>
          </div>
          <div className="border-l-2 border-zinc-700 pl-4">
            <strong className="text-yellow-400 block mb-1">STAGE 1: MANIPULATION (제어)</strong>
            <span className="text-sm">스스로 불꽃을 생성할 수 없으나, 주변에 존재하는 화염이나 열기를 자유자재로 조종한다.</span>
          </div>
          <div className="border-l-2 border-zinc-700 pl-4">
            <strong className="text-sky-400 block mb-1">STAGE 2: MATERIALIZATION (구현)</strong>
            <span className="text-sm">자신의 화염을 고밀도로 압축하여 물리적인 형체(무기, 방벽 등)를 만들어낸다.</span>
          </div>
          <div className="border-l-2 border-zinc-700 pl-4">
            <strong className="text-orange-500 block mb-1">STAGE 3: SOMATIC (신체 강화)</strong>
            <span className="text-sm">불꽃을 외부로 방출하지 않고 체내에서 연소시켜 폭발적인 신체 능력(재생, 괴력, 가속)을 얻는다.</span>
          </div>
          <div className="border-l-2 border-zinc-700 pl-4">
            <strong className="text-red-600 block mb-1">STAGE 4: HYBRID (복합)</strong>
            <span className="text-sm">2단계(구현)와 3단계(신체 강화)의 특성이 혼합된 희귀 케이스. 유연한 전투 스타일을 가진다.</span>
          </div>
          <div className="border-l-2 border-purple-500 pl-4 bg-purple-500/5 py-2">
            <strong className="text-purple-500 block mb-1">STAGE 5: SINGULARITY (특이점)</strong>
            <span className="text-sm">개념 부여 단계. 물리 법칙을 무시하고 현상을 덮어쓰는 신의 영역. 현재 확인된 개체는 극소수다.</span>
          </div>
          <div className="border-l-2 border-white pl-4 bg-white/5 py-2">
            <strong className="text-white block mb-1">STAGE 6: UNIDENTIFIED (미확인)</strong>
            <span className="text-sm">이론상으로만 존재하는 단계. 측정 불가.</span>
          </div>
        </div>
      )
    }
  ];

  return (
    <div className="bg-black/40 border border-zinc-800 p-4 md:p-10 relative w-full overflow-hidden">
      <div className="absolute top-0 right-0 bg-zinc-800 text-zinc-400 px-3 py-1 font-orbitron text-[10px] md:text-xs">
        CONFIDENTIAL
      </div>
      {sections.map((section, idx) => (
        <div 
          key={section.id} 
          className={`mb-10 pb-8 ${idx !== sections.length - 1 ? 'border-b border-zinc-800' : ''}`}
        >
          <div className="font-teko text-2xl md:text-3xl text-gray-200 mb-4 flex items-center flex-wrap">
            <span className="text-primary-orange text-4xl mr-4 shrink-0">{section.id}</span>
            <span className="break-words whitespace-normal">{section.title}</span>
          </div>
          <div className="text-base md:text-lg leading-relaxed text-gray-400 font-noto break-words whitespace-normal">
            {section.content}
          </div>
        </div>
      ))}
    </div>
  );
};

/* --- CHARACTER CONTENT --- */
export const CharacterContent: React.FC = () => {
  const [selectedChar, setSelectedChar] = useState<CharacterProfile | null>(null);
  const [viewEmotion, setViewEmotion] = useState<number>(1); // Default emotion 1

  // Sorted by Leader -> Vice -> Member based on user data
  const characterData: CharacterProfile[] = [
    // --- AGNIRION: DIVISION 3 (GUARDIAN) ---
    // Leader
    { 
      id: 'agn3-05', name: '셰아', codeName: 'E', role: '제3지부 대장', roleColor: 'text-orange-500', 
      faction: 'AGNIRION: 제3지부', stage: 'STAGE 4', emotionId: 6,
      description: '제3지부 대장(24세). 작은 키에 콤플렉스가 있어 꼬마라 부르면 분노한다. 성격은 털털하고 유능하며 현실적이고 아저씨 같다. 네츄럴.\n\n[외형] 밝은 자주색 단발(짧은 포니테일), 자주색 눈. 기본복장에 검은색 자켓과 완장, 검은색 모자.\n[기술] 푸른색의 혜성같이 빠른 화염.',
      stats: { strength: 80, agility: 100, syncRate: 95, intelligence: 90 }
    },
    // Vice
    { 
      id: 'agn3-06', name: '해시', codeName: 'F', role: '제3지부 부대장', roleColor: 'text-orange-500', 
      faction: 'AGNIRION: 제3지부', stage: 'STAGE 2', emotionId: 1,
      description: '제3지부 부대장(24세). 내향적이고 친절하며 덤덤하고 부지런하다. 화가 나면 지부에서 가장 무서운 존재다.\n\n[외형] 갈색 중단발, 붉은색 눈. 기본복장에 검은색 자켓.\n[기술] 불꽃으로 밧줄을 생성하여 포박 및 이동.',
      stats: { strength: 75, agility: 60, syncRate: 80, intelligence: 85 }
    },
    // Members
    { 
      id: 'agn3-01', name: '레아', codeName: 'A', role: '제3지부 대원', roleColor: 'text-orange-500', 
      faction: 'AGNIRION: 제3지부', stage: 'STAGE 3', emotionId: 2,
      description: '제3지부 대원(20세). 과거 소방대원에게 구해져 소방대를 동경하게 된 열혈 대원이다. 사람을 구하는 데 진심이다. 외향적이고 털털하며 가끔 바보 같지만 정의롭다. 네츄럴.\n\n[외형] 빨간색 짧은 포니테일(중단발), 푸른색 눈. 기본복장에 회색 후드티, 주황색 머리띠 착용.\n[기술] 몸 모든 곳에서 불꽃 방출.',
      stats: { strength: 85, agility: 75, syncRate: 90, intelligence: 40 }
    },
    { 
      id: 'agn3-02', name: '세린', codeName: 'B', role: '제3지부 대원', roleColor: 'text-orange-500', 
      faction: 'AGNIRION: 제3지부', stage: 'STAGE 3', emotionId: 1,
      description: '제3지부 대원(20세). 레아의 소꿉친구로, 항상 바보 같은 레아를 챙겨주는 든든한 동료다. 내향적이고 상냥하며 발랄하고 차분하다.\n\n[외형] 분홍색 낮은 트윈테일, 주황색 눈. 기본복장 착용.\n[기술] 몸에서 나오는 불꽃으로 자신 주변 베리어 생성.',
      stats: { strength: 60, agility: 70, syncRate: 88, intelligence: 85 }
    },
    { 
      id: 'agn3-03', name: '미야', codeName: 'D', role: '제3지부 대원', roleColor: 'text-orange-500', 
      faction: 'AGNIRION: 제3지부', stage: 'STAGE 1', emotionId: 4,
      description: '제3지부 대원(18세). 지부의 가장 막내로 고양이 같은 성격의 소유자다. 외향적이고 거만하며 츤데레 기질이 있다.\n\n[외형] 연보라색 단발(앞머리 정리), 분홍색 눈. 기본복장에 지퍼를 끝까지 올림.\n[기술] 불꽃을 생물처럼 조련할 수 있다.',
      stats: { strength: 40, agility: 90, syncRate: 75, intelligence: 65 }
    },
    { 
      id: 'agn3-04', name: '펜닐', codeName: 'C', role: '제3지부 대원', roleColor: 'text-orange-500', 
      faction: 'AGNIRION: 제3지부', stage: 'STAGE 2', emotionId: 3,
      description: '제3지부 대원(21세). 내향적이고 조용하며 쿨하다. 어딘가 나사가 빠져 있고 우유부단하지만 원거리 조종 능력은 탁월하다.\n\n[외형] 은청색 장발, 초록색 눈. 기본복장 착용.\n[기술] 불꽃을 원격으로 정밀하게 조종 가능하다.',
      stats: { strength: 50, agility: 65, syncRate: 82, intelligence: 70 }
    },

    // --- AGNIRION: DIVISION 1 (NOBLESSE) ---
    // Leader
    { 
      id: 'agn1-01', name: '아이리스', codeName: 'G', role: '제1지부 대장', roleColor: 'text-zinc-100', 
      faction: 'AGNIRION: 제1지부', stage: 'STAGE 2', emotionId: 1,
      description: '제1지부 대장(25세). 고위 계층 출신으로 규율을 중시하는 원칙주의자다. 내향적이며 냉정하고 철저하며 세련된 효율성을 추구한다. 네츄럴.\n\n[외형] 은발 장발, 청금색 눈. 하얀색 기본복장에 검은색 머리띠와 완장.\n[기술] 푸른색 고열의 츠바이핸더(대검) 형성.',
      stats: { strength: 90, agility: 80, syncRate: 92, intelligence: 95 }
    },
    // Vice
    { 
      id: 'agn1-04', name: '에리', codeName: 'J', role: '제1지부 부대장', roleColor: 'text-zinc-100', 
      faction: 'AGNIRION: 제1지부', stage: 'STAGE 4', emotionId: 2,
      description: '제1지부 부대장(22세). 하층 출신으로 부대장까지 오른 실력자다. 외향적이고 명랑하며 활발하고 능글맞은 성격이다. 네츄럴.\n\n[외형] 백금발 장발 포니테일, 분홍색 눈. 하얀색 기본복장.\n[기술] 먼지처럼 미세한 불꽃을 넓게 퍼트려 조작한다.',
      stats: { strength: 80, agility: 98, syncRate: 96, intelligence: 90 }
    },
    // Members
    { 
      id: 'agn1-02', name: '엘레브', codeName: 'H', role: '제1지부 대원', roleColor: 'text-zinc-100', 
      faction: 'AGNIRION: 제1지부', stage: 'STAGE 3', emotionId: 6,
      description: '제1지부 대원(23세). 고위 계층 출신이다. 외형적이며 자존심이 매우 높고 까칠하며 표독스럽지만, 츤데레 같은 면모도 있다.\n\n[외형] 금발 장발(드릴 옆머리), 초록색 눈. 하얀색 기본복장.\n[기술] 장비를 이용해 번개와 상호작용하는 불꽃을 발생시킨다.',
      stats: { strength: 70, agility: 85, syncRate: 88, intelligence: 75 }
    },
    { 
      id: 'agn1-03', name: '미루', codeName: 'I', role: '제1지부 대원', roleColor: 'text-zinc-100', 
      faction: 'AGNIRION: 제1지부', stage: 'STAGE 1', emotionId: 1,
      description: '제1지부 대원(23세). 하층 출신임에도 1지부에 들어온 대원이다. 내향적이고 덤덤하며 현실적인 성격이다.\n\n[외형] 연두색 단발, 노란색 눈. 하얀색 기본복장에 헬멧과 가방 착용.\n[기술] 타인을 치유하는 희귀한 초록 불꽃.',
      stats: { strength: 50, agility: 70, syncRate: 95, intelligence: 80 }
    },
    { 
      id: 'agn1-05', name: '에이라', codeName: 'K', role: '제1지부 대원', roleColor: 'text-zinc-100', 
      faction: 'AGNIRION: 제1지부', stage: 'STAGE 1', emotionId: 3,
      description: '제1지부 대원(25세). 아이리스의 전속 메이드다. 내향적이고 친절하며 허당이고 근면 성실하다.\n\n[외형] 물청색 웨이브 장발, 보라색 눈. 하얀색 기본복장에 메이드 카츄사.\n[기술] 건틀렛의 부스터 출력을 상승시킨다.',
      stats: { strength: 85, agility: 60, syncRate: 85, intelligence: 70 }
    },

    // --- AGNIRION: DIVISION 2 (ASCENDANT) ---
    // Leader
    { 
      id: 'agn2-04', name: '샤를', codeName: 'N', role: '제2지부 대장', roleColor: 'text-zinc-400', 
      faction: 'AGNIRION: 제2지부', stage: 'STAGE 5', emotionId: 3,
      description: '제2지부 대장(24세). 아그니리온 최강의 소방대원이다. 내향적이고 맹하며 나른하고 우유부단하다. 네츄럴.\n\n[외형] 회색은발 중단발, 은색 눈. 남색 기본복장.\n[기술] 불꽃에 극냉기 개념을 부여한다.',
      stats: { strength: 99, agility: 95, syncRate: 100, intelligence: 60 }
    },
    // Vice
    { 
      id: 'agn2-01', name: '타로', codeName: 'L', role: '제2지부 부대장', roleColor: 'text-zinc-400', 
      faction: 'AGNIRION: 제2지부', stage: 'STAGE 2', emotionId: 2,
      description: '제2지부 부대장(24세). 샤를의 소꿉친구이며 키가 작다. 외향적이고 긍정적이며 정직하고 장난스러운 성격이다.\n\n[외형] 은회색 장발(리본 머리), 노란색 눈. 남색 기본복장에 하얀색 머리띠.\n[기술] 폭죽 불꽃을 생성한다.',
      stats: { strength: 65, agility: 88, syncRate: 85, intelligence: 80 }
    },
    // Members
    { 
      id: 'agn2-02', name: '루', codeName: 'M', role: '제2지부 대원', roleColor: 'text-zinc-400', 
      faction: 'AGNIRION: 제2지부', stage: 'STAGE 3', emotionId: 1,
      description: '제2지부 대원(15세). 사고로 고아가 되어 2지부에서 보호 중인 현역 여중생이다. 로의 쌍둥이 언니로 내향적이고 조용하며 과묵하고 겸손하다. 네츄럴.\n\n[외형] 주황색 중단발(긴 앞머리), 초록색 눈. 남색 기본복장에 고양이 후드와 세라복.\n[기술] 로와 서로의 위치를 바꿀 수 있다.',
      stats: { strength: 40, agility: 95, syncRate: 98, intelligence: 75 }
    },
    { 
      id: 'agn2-03', name: '로', codeName: 'O', role: '제2지부 대원', roleColor: 'text-zinc-400', 
      faction: 'AGNIRION: 제2지부', stage: 'STAGE 3', emotionId: 2,
      description: '제2지부 대원(14세). 루의 쌍둥이 동생이다. 사고로 고아가 되어 2지부에서 보호 중인 현역 여중생이다. 외향적이고 명랑하며 장난기 많은 사고뭉치다. 네츄럴.\n\n[외형] 주황색 장발(긴 앞머리), 초록색 눈. 남색 기본복장에 세라복.\n[기술] 루와 동일하다.',
      stats: { strength: 45, agility: 95, syncRate: 98, intelligence: 70 }
    },

    // --- AGNIRION: DIVISION 4 (SHADOW) ---
    // Leader
    { 
      id: 'agn4-01', name: '이그닐', codeName: 'P', role: '제4지부 대장', roleColor: 'text-purple-400', 
      faction: 'AGNIRION: 제4지부', stage: 'STAGE 3', emotionId: 1,
      description: '제4지부 대장(24세). 베테랑 대원으로 내향적이고 철저하며 체계적이고 직관적이며 현실적이다. 네츄럴.\n\n[외형] 흑발 장발, 주황색 눈. 검은색 기본복장에 한쪽 안대 착용.\n[기술] 강력한 열기를 방출한다.',
      stats: { strength: 90, agility: 70, syncRate: 88, intelligence: 92 }
    },
    // Vice
    { 
      id: 'agn4-02', name: '네일', codeName: 'Q', role: '제4지부 부대장', roleColor: 'text-purple-400', 
      faction: 'AGNIRION: 제4지부', stage: 'STAGE 1', emotionId: 2,
      description: '제4지부 부대장(24세). 외향적이고 교활하며 고혹적이고 유혹적인 성격이다.\n\n[외형] 초록색 단발, 붉은색 눈. 검은색 기본복장에 모자.\n[기술] 불꽃 클론을 생성한다.',
      stats: { strength: 50, agility: 85, syncRate: 90, intelligence: 95 }
    },
    // Members
    { 
      id: 'agn4-03', name: '메이', codeName: 'R', role: '제4지부 대원', roleColor: 'text-purple-400', 
      faction: 'AGNIRION: 제4지부', stage: 'STAGE 3', emotionId: 3,
      description: '제4지부 대원(23세). 기술 분야 담당이다. 내향적이고 낙관적이며 귀찮아하고 덤덤하다.\n\n[외형] 보라색 아래로 묶은 머리, 회색 눈. 검은색 기본복장.\n[기술] 불꽃의 약점을 스캔한다.',
      stats: { strength: 40, agility: 60, syncRate: 95, intelligence: 100 }
    },
    { 
      id: 'agn4-04', name: '에이프', codeName: 'S', role: '제4지부 대원', roleColor: 'text-purple-400', 
      faction: 'AGNIRION: 제4지부', stage: 'STAGE 2', emotionId: 6,
      description: '제4지부 대원(21세). 외향적이고 활발하며 냉소적이고 거칠며 교묘하다.\n\n[외형] 남색 낮은 트윈테일, 분홍색 눈. 검은색 기본복장.\n[기술] 불꽃 단검들을 투척한다.',
      stats: { strength: 75, agility: 90, syncRate: 80, intelligence: 85 }
    },

    // --- THE CORE (코어) ---
    // Leader
    { 
      id: 'core-01', name: '안즈', codeName: 'X', role: '코어 수장', roleColor: 'text-red-500', 
      faction: 'THE CORE', stage: 'STAGE 5', emotionId: 1,
      description: '코어의 수장(24세). 필요악을 자처한다. 내향적이고 냉철하며 단호하고 계획적이며 효율적이다. 네츄럴.\n\n[외형] 붉은색 장발, 검은색 눈. 검은색 양복, 하얀색 셔츠, 검은색 모자.\n[기술] 불꽃 영역 안에 규율을 적용한다.',
      stats: { strength: 85, agility: 85, syncRate: 100, intelligence: 100 }
    },
    // Agents
    { 
      id: 'core-02', name: '블레인', codeName: 'Y', role: '특수 요원', roleColor: 'text-red-500', 
      faction: 'THE CORE', stage: 'STAGE 3', emotionId: 2,
      description: '코어의 특수 요원이자 안즈의 친구(24세). 외향적이고 소탈하며 능글맞고 장난기가 있다.\n\n[외형] 청색 울프컷, 푸른색 눈. 하얀색 자켓, 검은색 어깨 걸친 자켓, 선글라스, 하네스.\n[기술] 트랩형 불꽃을 사용한다.',
      stats: { strength: 80, agility: 90, syncRate: 88, intelligence: 95 }
    },
    { 
      id: 'core-05', name: '파테스', codeName: 'BC', role: '최강 요원', roleColor: 'text-red-500', 
      faction: 'THE CORE', stage: 'STAGE 4', emotionId: 1,
      description: '코어의 최강 요원(24세). 먹보이며 괴짜다. 내향적이고 덤덤하며 우유부단하다. 네츄럴.\n\n[외형] 보라색 포니테일, 백색 눈. 검은색 양복, 등에 무기 케이스, 검은색 눈가리개.\n[기술] 손에 닿은 물체를 불꽃으로 복제한다.',
      stats: { strength: 100, agility: 90, syncRate: 95, intelligence: 60 }
    },
    { 
      id: 'core-03', name: '라피스', codeName: 'Z', role: '특수 요원', roleColor: 'text-red-500', 
      faction: 'THE CORE', stage: 'STAGE 0', emotionId: 4,
      description: '코어의 특수 요원이다. 무능력자지만 뛰어난 전투 능력과 신체 능력을 가졌다. 내향적이고 소심하며 겁쟁이고 겸손하다.\n\n[외형] 갈색 장발(긴 앞머리), 회색 눈. 하얀색 셔츠, 검은 양복, 하네스.\n[기술] 나이프 파이팅 및 격투술.',
      stats: { strength: 95, agility: 95, syncRate: 0, intelligence: 70 }
    },
    { 
      id: 'core-04', name: '에르멘', codeName: 'AB', role: '연구실장', roleColor: 'text-red-500', 
      faction: 'THE CORE', stage: 'STAGE 0', emotionId: 3,
      description: '코어의 연구실장(23세). 무능력자지만 뛰어난 지능을 가졌다. 내향적이고 냉소적이며 오만하고 거만하고 박식하다. 키가 작다.\n\n[외형] 회색 단발, 은색 눈. 검은색 코트, 검은색 양복.\n[기술] 뛰어난 지능.',
      stats: { strength: 20, agility: 40, syncRate: 0, intelligence: 100 }
    },

    // --- ETERNAL FLAME (영원의 불꽃 교단) ---
    // Leader
    { 
      id: 'cult-01', name: '프레이', codeName: 'T', role: '교단 성녀', roleColor: 'text-cyan-400', 
      faction: 'ETERNAL FLAME', stage: 'STAGE 5', emotionId: 2,
      description: '교단의 성녀(20세). 실눈 캐릭터다. 내향적이고 온화하며 상냥하고 소녀끼가 있으며 자상하고 순수하다. 네츄럴.\n\n[외형] 백발 장발, 하얀색 눈. 하얀색 베일과 성녀복.\n[기술] 정화의 개념 불꽃.',
      stats: { strength: 20, agility: 50, syncRate: 100, intelligence: 95 }
    },
    // Mother Superior
    { 
      id: 'cult-04', name: '세인', codeName: 'W', role: '수녀원장', roleColor: 'text-cyan-400', 
      faction: 'ETERNAL FLAME', stage: 'STAGE 4', emotionId: 1,
      description: '수녀원장(24세). 내향적이고 상냥하며 계획적이고 꼼꼼하다. 네츄럴.\n\n[외형] 푸른색 뒤로 땋은 머리, 자주색 눈. 수녀복 착용.\n[기술] 일정 범위를 가두는 영역.',
      stats: { strength: 60, agility: 70, syncRate: 95, intelligence: 95 }
    },
    // Members
    { 
      id: 'cult-02', name: '클로나', codeName: 'U', role: '이단심문관', roleColor: 'text-cyan-400', 
      faction: 'ETERNAL FLAME', stage: 'STAGE 2', emotionId: 7,
      description: '교단의 이단심문관이자 성녀의 호위(22세). 성녀 오타쿠다. 내향적이고 과묵하며 냉철하고 현실적이다.\n\n[외형] 흑발 단발, 푸른색 눈. 검은색 수녀복.\n[기술] 십자가 형태의 푸른 불꽃.',
      stats: { strength: 90, agility: 85, syncRate: 88, intelligence: 80 }
    },
    { 
      id: 'cult-03', name: '루미', codeName: 'V', role: '수녀', roleColor: 'text-cyan-400', 
      faction: 'ETERNAL FLAME', stage: 'STAGE 3', emotionId: 2,
      description: '교단의 수녀(21세). 외향적이고 메스가키 기질이 있으며 장난기가 많고 활발하다.\n\n[외형] 분홍색 낮은 트윈테일, 초록색 눈. 수녀복 착용.\n[기술] 최면 불꽃.',
      stats: { strength: 40, agility: 90, syncRate: 92, intelligence: 85 }
    },

    // --- ASH BORN (탄생의 재) ---
    // Leader
    { 
      id: 'ash-01', name: '애쉬', codeName: 'CD', role: '교단 성녀', roleColor: 'text-rose-600', 
      faction: 'ASH BORN', stage: 'STAGE 5', emotionId: 5,
      description: '탄생의 재 교단의 성녀(22세). 내향적이고 조용하며 부정적이고 과묵하고 복잡하다. 네츄럴.\n\n[외형] 흑발 장발, 붉은색 눈. 검은색 드레스, 검은색 베일, 붉은 나비.\n[기술] 모든 걸 오염시키는 불꽃.',
      stats: { strength: 60, agility: 70, syncRate: 100, intelligence: 90 }
    },
    // Key Member
    { 
      id: 'ash-02', name: '카멘', codeName: 'DE', role: '광견', roleColor: 'text-rose-600', 
      faction: 'ASH BORN', stage: 'STAGE 3', emotionId: 7,
      description: '탄생의 재의 미친개(20세). 외향적이고 활발하며 사이코 기질이 있고 얀데레며 광기가 있고 충동적이다. 네츄럴.\n\n[외형] 회색 단발, 호박색 눈. 회색 오프숄더 자켓, 검은색 탱크탑, 붉은 초커, 사슬 목줄.\n[기술] 자가 회복 불꽃.',
      stats: { strength: 95, agility: 100, syncRate: 85, intelligence: 40 }
    },
    // Members
    { 
      id: 'ash-04', name: '스칼렛', codeName: 'FG', role: '수녀', roleColor: 'text-rose-600', 
      faction: 'ASH BORN', stage: 'STAGE 2', emotionId: 6,
      description: '탄생의 재의 수녀(22세). 외향적이고 까칠하며 표독하고 냉소적이다. 네츄럴.\n\n[외형] 연두색 단발(뒤로 땋은 머리), 노란색 눈. 검은색 수녀복, 검은색 머리띠.\n[기술] 폭발하는 불꽃.',
      stats: { strength: 80, agility: 80, syncRate: 85, intelligence: 75 }
    },
    { 
      id: 'ash-03', name: '헬마', codeName: 'EF', role: '수녀', roleColor: 'text-rose-600', 
      faction: 'ASH BORN', stage: 'STAGE 1', emotionId: 1,
      description: '탄생의 재의 수녀(23세). 카멘을 돌보며 사육 중이다. 실눈 캐릭터다. 내향적이고 고요하며 복잡하고 친절(?)하다. 네츄럴.\n\n[외형] 보라색 단발(땋은 머리), 실눈. 검은색 수녀복.\n[기술] 주변 유독 가스를 더욱 빠르게 퍼지게 함.',
      stats: { strength: 50, agility: 60, syncRate: 80, intelligence: 95 }
    },

    // --- RESISTANCE (레지스탕스) ---
    // Leader
    { 
      id: 'res-01', name: '플룻', codeName: 'GH', role: '리더', roleColor: 'text-amber-600', 
      faction: 'RESISTANCE', stage: 'STAGE 5', emotionId: 2,
      description: '레지스탕스 리더(23세). 외향적이고 리더십이 있으며 능글맞고 착하고 유연하다. 네츄럴.\n\n[외형] 흑발 장발 묶은 머리, 하얀색 눈. 하네스, 회색 셔츠, 갈색 목도리, 갈색 망토.\n[기술] 주변에 불꽃을 깔아 시간을 멈춤.',
      stats: { strength: 85, agility: 90, syncRate: 98, intelligence: 95 }
    },
    // Captain
    { 
      id: 'res-03', name: '소피아', codeName: 'IJ', role: '공격대장', roleColor: 'text-amber-600', 
      faction: 'RESISTANCE', stage: 'STAGE 4', emotionId: 6,
      description: '레지스탕스 공격대장(20세). 내향적이고 무뚝뚝하며 까칠하고 싸가지가 없다. 네츄럴.\n\n[외형] 남색 장발(땋은 머리, 검은색 꽃장식), 검은색 눈. 갈색 망토, 갈색 목도리, 하네스, 회색 셔츠.\n[기술] 몸의 열을 이용해 갑옷 또는 무기를 만듬.',
      stats: { strength: 95, agility: 80, syncRate: 90, intelligence: 70 }
    },
    // Members
    { 
      id: 'res-02', name: '멜핀', codeName: 'HI', role: '정보 담당', roleColor: 'text-amber-600', 
      faction: 'RESISTANCE', stage: 'STAGE 3', emotionId: 2,
      description: '레지스탕스 정보 담당(21세). 외향적이고 장난기가 있으며 명랑하다. 네츄럴.\n\n[외형] 노란색 단발 웨이브, 갈색 눈. 회색 셔츠, 갈색 망토, 하네스, 갈색 목도리, 고글.\n[기술] 모든 흔적을 태움.',
      stats: { strength: 60, agility: 95, syncRate: 85, intelligence: 90 }
    },
    { 
      id: 'res-04', name: '줄렛', codeName: 'JK', role: '책사', roleColor: 'text-amber-600', 
      faction: 'RESISTANCE', stage: 'STAGE 0', emotionId: 3,
      description: '레지스탕스 책사(23세). 무능력자다. 내향적이고 피곤해하며 나른하고 박식하다. 네츄럴.\n\n[외형] 초록색 중단발, 보라색 눈. 갈색 후드티, 하얀색 셔츠, 수면 안대.\n[기술] 박식한 두뇌.',
      stats: { strength: 30, agility: 40, syncRate: 0, intelligence: 100 }
    },

    // --- INDEPENDENT (무소속) ---
    { 
      id: 'ind-01', name: '인피', codeName: 'KL', role: '의문의 소녀', roleColor: 'text-white', 
      faction: 'INDEPENDENT', stage: 'STAGE ?', emotionId: 1,
      description: '애쉬랜드에 살고 있다(???세). 의문의 소녀이자 로리며 키가 작다. 내향적이고 덤덤하며 털털하고 현명하다.\n\n[외형] 하얀색 장발, 불꽃 같은 주황색 눈. 갈색 망토, 검은색 머리띠.\n[기술] 최초의 불꽃.',
      stats: { strength: 100, agility: 100, syncRate: 100, intelligence: 100 }
    }
  ];

  // Group characters by Main Faction -> Sub Faction
  const getGroupedCharacters = () => {
      const groups: Record<string, Record<string, CharacterProfile[]>> = {};

      characterData.forEach(char => {
          let mainFaction = '';
          let subFaction = '';

          // Determine groupings
          if (char.faction.startsWith('AGNIRION')) {
              mainFaction = 'AGNIRION'; // Main Header
              subFaction = char.faction.replace('AGNIRION: ', ''); // Sub Header (제1소대 ...)
          } else {
              // For others, keep full name to match factionOrder
              mainFaction = char.faction; 
              subFaction = 'GENERAL';
          }

          if (!groups[mainFaction]) groups[mainFaction] = {};
          if (!groups[mainFaction][subFaction]) groups[mainFaction][subFaction] = [];
          
          groups[mainFaction][subFaction].push(char);
      });

      return groups;
  };

  const groupedCharacters = getGroupedCharacters();
  // Define order for display
  const factionOrder = ['AGNIRION', 'THE CORE', 'ETERNAL FLAME', 'ASH BORN', 'RESISTANCE', 'INDEPENDENT'];

  // Faction Descriptions - Tone Updated to '다/이다'
  const factionDescriptions: Record<string, string> = {
      'AGNIRION': '대(對) 이그니터 특수 소방대다. "구호"와 "안식"을 목적으로 이그니터 코어를 이식받아 싸우는 강화 인간들이다. 상류층 위주의 제1지부, 최강 전력의 제2지부, 인명을 중시하는 제3지부, 암부 조직인 제4지부로 나뉜다.',
      'THE CORE': '네오 바벨의 중앙 관리 기관이자 치안 유지군이다. 상층 중앙에 위치하며 도시의 엄격한 규율과 규칙을 수호한다. 효율과 질서를 위해 감정을 배제하며, 체제에 반하는 자들을 가혹하게 처벌한다.',
      'ETERNAL FLAME': '어느 세력에도 속하지 않는 중립 종교 집단이다. 상층과 하층의 경계인 "영원의 성당"에 머물며, 푸른 불꽃의 힘으로 다친 자들을 치유한다. 고대의 성소를 지키는 수호자들이다.',
      'ASH BORN': '대재앙을 신의 심판으로 여기는 광신도 집단이다. 지하 "재의 성소"에 숨어 있으며, 세상을 불태워 정화하려 한다. 인간을 강제로 이그니터로 개조하는 금기를 범하고 있다.',
      'RESISTANCE': '네오 바벨의 억압적인 통제에 저항하는 하층민 연합이다. 하층의 낡은 지하 시설을 거점으로 삼으며, 상층의 독점과 코어의 폭력에 맞서 자유를 쟁취하려 한다.',
      'INDEPENDENT': '어디에도 속하지 않고 독자적으로 행동하는 인물들이다.'
  };

  // Handle Selection
  const handleSelect = (char: CharacterProfile) => {
    if (char.isLocked) return; // Add visual feedback for locked later
    setSelectedChar(char);
    // Reset view emotion to the character's default or 1
    setViewEmotion(char.emotionId || 1);
  };
  
  // Handle Emotion Click
  const handleEmotionClick = (id: number) => {
      setViewEmotion(id);
  }

  // Define emotions list for gallery
  const emotionsList = [
      { id: 1, label: '대화', icon: <MessageCircle size={14}/> },
      { id: 2, label: '웃음', icon: <Smile size={14}/> },
      { id: 3, label: '의문', icon: <HelpCircle size={14}/> },
      { id: 4, label: '부끄러움', icon: <AlertCircle size={14}/> },
      { id: 5, label: '슬픔', icon: <Frown size={14}/> },
      { id: 6, label: '분노', icon: <Flame size={14}/> },
      { id: 7, label: '전투', icon: <Swords size={14}/> },
  ];

  // --- DETAIL VIEW ---
  if (selectedChar) {
    const stageDisplay = getStageDisplay(selectedChar.stage);
    const imageUrl = `https://itimg.kr/809/INFERNO/${selectedChar.codeName}/${viewEmotion}.png`;

    return (
      <div className="relative animate-[fadeIn_0.3s_ease-out]">
        <button 
          onClick={() => setSelectedChar(null)}
          className="mb-6 flex items-center gap-2 text-zinc-300 hover:text-white transition-colors font-noto font-bold text-sm uppercase tracking-widest group border border-zinc-700 bg-zinc-900/50 px-4 py-2 hover:bg-zinc-800 hover:border-primary-orange sticky top-0 z-20"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          목록으로 복귀
        </button>

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
          {/* Left: Visual & Identity */}
          <div className="lg:w-1/3 flex flex-col items-center lg:items-start">
            {/* Centered and max-width restricted image for mobile */}
            <div className="w-full max-w-[240px] lg:max-w-none aspect-square lg:aspect-[3/4] bg-zinc-900 border-2 border-primary-orange/30 relative overflow-hidden group shadow-[0_0_30px_rgba(0,0,0,0.5)]">
              {/* IMAGE DISPLAY */}
              <div className="absolute inset-0 flex items-center justify-center bg-zinc-900">
                 {/* Fallback Text */}
                 <div className="font-black-ops text-8xl text-zinc-800 select-none absolute z-0">
                    IMG
                 </div>
                 {/* Actual Image */}
                 <img 
                    key={imageUrl}
                    src={imageUrl} 
                    alt={selectedChar.name}
                    className="w-full h-full object-cover relative z-10 transition-transform duration-500"
                    onError={(e) => {
                        e.currentTarget.style.display = 'none';
                    }}
                 />
              </div>

              {/* Bottom Info Overlay */}
              <div className="absolute bottom-0 w-full bg-gradient-to-t from-black/90 via-black/80 to-transparent p-6 pt-12 z-20">
                <h2 className="text-4xl md:text-5xl font-teko text-white mb-0 leading-none drop-shadow-md">{selectedChar.name}</h2>
                <div className={`font-orbitron text-sm ${selectedChar.roleColor} tracking-widest flex items-center gap-2`}>
                  <div className={`w-2 h-2 rounded-sm ${selectedChar.roleColor.replace('text-', 'bg-')}`}></div>
                  {selectedChar.codeName}
                </div>
              </div>
              
              {/* Scanline effect */}
              <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.5)_50%)] bg-[length:100%_4px] pointer-events-none opacity-20 z-30"></div>
            </div>
            
            {/* Emotion Gallery Selector */}
            <div className="w-full max-w-[240px] lg:max-w-none mt-4 grid grid-cols-7 gap-1 md:gap-2">
                {emotionsList.map((emo) => (
                    <button
                        key={emo.id}
                        onClick={() => handleEmotionClick(emo.id)}
                        title={emo.label}
                        className={`
                            aspect-square flex items-center justify-center border transition-all duration-200
                            ${viewEmotion === emo.id 
                                ? 'bg-primary-orange border-primary-orange text-black' 
                                : 'bg-zinc-900 border-zinc-700 text-zinc-500 hover:border-zinc-500 hover:text-zinc-300'
                            }
                        `}
                    >
                        {emo.icon}
                    </button>
                ))}
            </div>
            
            <div className="mt-4 space-y-4 w-full max-w-[240px] lg:max-w-none">
                <div className="p-3 bg-zinc-900/50 border border-zinc-700 font-noto text-xs text-zinc-400 flex justify-between items-center">
                    <span>소속</span>
                    <span className="text-white bg-zinc-800 px-2 py-1 rounded-sm text-right">{selectedChar.faction}</span>
                </div>
            </div>
          </div>

          {/* Right: Data & Stats */}
          <div className="lg:w-2/3 flex flex-col justify-between">
            <div>
              <div className="mb-8">
                <h3 className="text-xl font-black-ops text-primary-orange mb-4 flex items-center gap-2">
                  <Activity size={20} />
                  AGENT PROFILE
                </h3>
                <p className="text-gray-300 font-noto leading-loose text-sm md:text-lg border-l-2 border-zinc-700 pl-4 break-keep whitespace-pre-wrap">
                  {selectedChar.description}
                </p>
              </div>

              {selectedChar.stats && (
                <div className="bg-black/40 p-6 border border-zinc-800">
                  <h3 className="text-lg font-orbitron text-white mb-6 border-b border-zinc-800 pb-2">COMBAT PARAMETERS</h3>
                  
                  <div className="space-y-5 font-noto font-bold text-sm">
                      {/* Strength */}
                      <div>
                        <div className="flex justify-between mb-1 text-zinc-400">
                          <span className="flex items-center gap-2"><Shield size={14}/> 근력 (STRENGTH)</span>
                          <span className="font-orbitron">{selectedChar.stats.strength}%</span>
                        </div>
                        <div className="w-full h-2 bg-zinc-800">
                          <div 
                            className="h-full bg-red-600 shadow-[0_0_10px_rgba(220,38,38,0.5)] transition-all duration-1000 ease-out" 
                            style={{ width: `${selectedChar.stats.strength}%` }}
                          ></div>
                        </div>
                      </div>

                      {/* Agility */}
                      <div>
                        <div className="flex justify-between mb-1 text-zinc-400">
                          <span className="flex items-center gap-2"><Radar size={14}/> 민첩 (AGILITY)</span>
                          <span className="font-orbitron">{selectedChar.stats.agility}%</span>
                        </div>
                        <div className="w-full h-2 bg-zinc-800">
                          <div 
                            className="h-full bg-neon-blue shadow-[0_0_10px_rgba(0,243,255,0.5)] transition-all duration-1000 ease-out delay-100" 
                            style={{ width: `${selectedChar.stats.agility}%` }}
                          ></div>
                        </div>
                      </div>

                      {/* Sync Rate */}
                      <div>
                        <div className="flex justify-between mb-1 text-zinc-400">
                          <span className="flex items-center gap-2"><Zap size={14}/> 코어 동기화 (SYNC RATE)</span>
                          <span className="font-orbitron">{selectedChar.stats.syncRate}%</span>
                        </div>
                        <div className="w-full h-2 bg-zinc-800">
                          <div 
                            className="h-full bg-primary-orange shadow-[0_0_10px_rgba(255,69,0,0.5)] transition-all duration-1000 ease-out delay-200" 
                            style={{ width: `${selectedChar.stats.syncRate}%` }}
                          ></div>
                        </div>
                      </div>

                      {/* Intelligence */}
                       <div>
                        <div className="flex justify-between mb-1 text-zinc-400">
                          <span className="flex items-center gap-2"><Scan size={14}/> 지능/전술 (INTEL)</span>
                          <span className="font-orbitron">{selectedChar.stats.intelligence}%</span>
                        </div>
                        <div className="w-full h-2 bg-zinc-800">
                          <div 
                            className="h-full bg-purple-500 shadow-[0_0_10px_rgba(168,85,247,0.5)] transition-all duration-1000 ease-out delay-300" 
                            style={{ width: `${selectedChar.stats.intelligence}%` }}
                          ></div>
                        </div>
                      </div>
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Back Button */}
            <div className="mt-12 flex justify-center md:justify-end">
                <button 
                  onClick={() => setSelectedChar(null)}
                  className="
                    group relative px-8 py-3 bg-zinc-900 border border-zinc-600 
                    text-zinc-200 font-noto font-bold tracking-widest uppercase
                    hover:text-black hover:border-primary-orange transition-all duration-300
                    overflow-hidden w-full md:w-auto
                  "
                >
                  <span className="relative z-10 flex items-center justify-center gap-3">
                    <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
                    목록으로
                  </span>
                  <div className="absolute inset-0 bg-primary-orange transform translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-0"></div>
                </button>
            </div>

          </div>
        </div>
      </div>
    );
  }

  // --- LIST VIEW ---
  return (
    <div className="space-y-16 animate-[fadeIn_0.5s_ease-out]">
      {factionOrder.map((mainFaction) => {
        const subGroups = groupedCharacters[mainFaction];
        if (!subGroups) return null;
        
        // Sorting keys so Divisions are in order if possible (DIV 01, DIV 02...)
        const sortedSubKeys = Object.keys(subGroups).sort();

        return (
          <div key={mainFaction} className="relative">
             {/* Main Faction Header */}
             <div className="flex flex-col md:flex-row md:items-end gap-2 md:gap-4 mb-4 border-b-2 border-zinc-800 pb-2">
                 <h2 className="font-black-ops text-4xl md:text-6xl text-white tracking-tight leading-none">
                     {mainFaction}
                 </h2>
                 <span className="font-orbitron text-xs text-zinc-500 mb-2 tracking-[0.2em] hidden md:block">
                     [ CLASSIFIED PERSONNEL ]
                 </span>
             </div>

             {/* Faction Description */}
             {factionDescriptions[mainFaction] && (
                 <p className="font-noto text-zinc-400 text-sm md:text-base mb-8 max-w-3xl leading-relaxed border-l-2 border-zinc-700 pl-4">
                     {factionDescriptions[mainFaction]}
                 </p>
             )}

             {/* Render Sub Groups */}
             <div className="space-y-12">
                 {sortedSubKeys.map(subKey => (
                     <div key={subKey}>
                         {/* Sub Header - Only if not GENERAL */}
                         {subKey !== 'GENERAL' && (
                             <div className="mb-6 flex items-center">
                                <div className="w-1 h-6 bg-primary-orange mr-3"></div>
                                <h3 className="font-noto font-bold text-xl md:text-2xl text-zinc-300 tracking-wide uppercase">
                                    {subKey}
                                </h3>
                                <div className="h-[1px] bg-zinc-800 flex-1 ml-4"></div>
                             </div>
                         )}

                         {/* Character Grid */}
                         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {subGroups[subKey].map((char) => {
                                const stageInfo = getStageDisplay(char.stage);
                                const isStage5 = stageInfo.num === '5' || stageInfo.num === '?' || stageInfo.num === '6';
                                const listImageUrl = `https://itimg.kr/809/INFERNO/${char.codeName}/${char.emotionId || 1}.png`;

                                return (
                                    <div 
                                    key={char.id} 
                                    onClick={() => handleSelect(char)}
                                    className={`
                                        bg-[#111] border border-zinc-800 p-4 transition-all duration-300 group relative overflow-hidden
                                        ${char.isLocked 
                                        ? 'opacity-50 border-dashed cursor-not-allowed' 
                                        : 'cursor-pointer hover:-translate-y-2 hover:border-primary-orange hover:shadow-[0_0_15px_rgba(255,69,0,0.2)]'
                                        }
                                    `}
                                    >
                                        {/* Image Placeholder */}
                                        <div className="h-40 bg-[#1a1a1a] mb-4 relative overflow-hidden flex items-center justify-center">
                                            {/* List Image */}
                                            <img 
                                                src={listImageUrl}
                                                alt={char.name}
                                                className="w-full h-full object-cover object-top opacity-60 group-hover:opacity-100 transition-all duration-500 group-hover:scale-105"
                                                onError={(e) => {
                                                    e.currentTarget.style.display = 'none';
                                                }}
                                            />
                                            {/* Text Fallback behind image */}
                                            <div className="absolute inset-0 flex items-center justify-center text-zinc-800 font-black-ops text-3xl -z-10">
                                                {char.codeName}
                                            </div>

                                            {char.isLocked && <div className="absolute inset-0 flex items-center justify-center bg-black/60 text-red-500 font-orbitron text-lg font-bold tracking-widest border-2 border-red-900/50 z-20">LOCKED</div>}
                                            
                                            {/* Enhanced Stage Indicator in List View */}
                                            {!char.isLocked && char.stage && (
                                                <div className="absolute top-0 right-0 p-2 z-10">
                                                    <div className={`
                                                        flex items-center gap-2 bg-black/80 backdrop-blur-sm 
                                                        border-l-2 ${stageInfo.borderColor} border-b border-zinc-800 
                                                        px-2 py-1 shadow-[0_4px_10px_rgba(0,0,0,0.8)]
                                                        group-hover:bg-zinc-900 transition-colors
                                                    `}>
                                                        <div className={`w-1.5 h-1.5 rounded-full ${stageInfo.bgBorder} ${isStage5 ? 'animate-pulse' : ''}`}></div>
                                                        <span className={`font-black-ops text-sm ${stageInfo.color} leading-none mt-[2px]`}>
                                                            ST.{stageInfo.num}
                                                        </span>
                                                    </div>
                                                </div>
                                            )}
                                        </div>

                                        <div className="relative z-10">
                                            <div className="flex justify-between items-end mb-1">
                                                <h3 className="text-white font-noto font-bold text-2xl md:text-3xl leading-none">
                                                    {char.name}
                                                </h3>
                                                <span className="font-orbitron text-sm text-zinc-600 mb-[2px]">
                                                    {char.codeName}
                                                </span>
                                            </div>
                                            <div className="flex justify-between items-center">
                                                {char.role && (
                                                    <p className={`font-noto text-xs font-bold ${char.roleColor} tracking-wider truncate max-w-[200px]`}>
                                                    {char.role}
                                                    </p>
                                                )}
                                                {!char.isLocked && <span className="text-[10px] font-noto text-zinc-500 opacity-0 group-hover:opacity-100 transition-opacity">열람 &gt;</span>}
                                            </div>
                                        </div>
                                        
                                        {/* Hover decorative effect */}
                                        {!char.isLocked && (
                                            <div className="absolute bottom-0 right-0 w-8 h-8 bg-primary-orange/10 rounded-tl-full transform translate-y-full translate-x-full group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-300"></div>
                                        )}
                                    </div>
                                );
                            })}
                         </div>
                     </div>
                 ))}
             </div>
          </div>
        );
      })}
    </div>
  );
};

/* --- WEBTOON CONTENT --- */
export const WebtoonContent: React.FC = () => {
  const images = [
    "https://itimg.kr/809/웹툰모음/INFERNO/1.png?_t=1768301819",
    "https://itimg.kr/809/웹툰모음/INFERNO/2.png?_t=1768301819",
    "https://itimg.kr/809/웹툰모음/INFERNO/3.png?_t=1768301819",
    "https://itimg.kr/809/웹툰모음/INFERNO/4.png?_t=1768301819",
    "https://itimg.kr/809/웹툰모음/INFERNO/5.png?_t=1768301819",
    "https://itimg.kr/809/웹툰모음/INFERNO/6.png?_t=1768301819"
  ];

  return (
    <div className="w-full flex flex-col items-center animate-[fadeIn_0.5s_ease-out] pb-20">
        <div className="w-full max-w-4xl flex flex-col shadow-2xl">
            {images.map((src, index) => (
                <img 
                    key={index}
                    src={src}
                    alt={`Webtoon Page ${index + 1}`}
                    className="w-full h-auto block"
                />
            ))}
        </div>
        
        <div className="mt-8 text-center opacity-50">
            <p className="font-black-ops text-primary-orange text-xl mb-2">TO BE CONTINUED</p>
            <p className="font-orbitron text-xs text-zinc-500 tracking-widest">NEXT UPDATE: UNKNOWN</p>
        </div>
    </div>
  );
};

/* --- MAP CONTENT --- */
interface MapLocation {
    id: string;
    name: string;
    codeName: string;
    range: number[]; // [start, end]
    x: number; // Percentage
    y: number; // Percentage
    color: string;
    desc: string;
}

export const MapContent: React.FC = () => {
    const [selectedLoc, setSelectedLoc] = useState<MapLocation | null>(null);
    const [viewIndex, setViewIndex] = useState(0);

    const locations: MapLocation[] = [
        { id: 'div1', name: '아그니리온 제1지부 (NOBLESSE)', codeName: 'LM', range: [1, 3], x: 50, y: 25, color: 'bg-yellow-500', desc: '상류층 구역에 위치한 제1지부 본부. 거대한 성(Castle) 형태의 기지로, 귀족과 상류층 출신 대원들이 주둔하고 있다.' },
        { id: 'div2', name: '아그니리온 제2지부 (ASCENDANT)', codeName: 'LM', range: [4, 6], x: 80, y: 40, color: 'bg-zinc-500', desc: '자유분방한 자치 기구 성격의 제2지부. 호수가 있는 평화로운 동양풍 기지로, 최강의 전력을 보유하고 있다.' },
        { id: 'div3', name: '아그니리온 제3지부 (GUARDIAN)', codeName: 'LM', range: [7, 9], x: 20, y: 70, color: 'bg-orange-500', desc: '서민 거주구에 위치한 제3지부. 가장 보편적이고 친숙한 소방대 기지로, 인명 구조를 최우선으로 한다.' },
        { id: 'div4', name: '아그니리온 제4지부 (SHADOW)', codeName: 'LM', range: [10, 12], x: 85, y: 85, color: 'bg-purple-600', desc: '도시 외곽에 위장된 제4지부 기지. 지도에 표시되지 않는 암부 조직의 은신처.' },
        { id: 'cath', name: '영원의 성당 (ETERNAL CATHEDRAL)', codeName: 'LM', range: [13, 15], x: 50, y: 65, color: 'bg-cyan-400', desc: '상층과 하층의 경계에 위치한 중립 종교 집단의 성소. 고대의 신비를 간직하고 있다.' },
        { id: 'ash_s', name: '재의 성소 (SANCTUARY OF ASHES)', codeName: 'LM', range: [16, 18], x: 60, y: 90, color: 'bg-rose-900', desc: '지하 깊은 곳에 숨겨진 광신도들의 근거지. 접근이 엄격히 통제된 위험 구역.' },
        { id: 'core', name: '코어 기지 (CORE BASE)', codeName: 'LM', range: [19, 21], x: 50, y: 50, color: 'bg-red-600', desc: '상층 중앙에 위치한 네오 바벨의 치안 유지군 본부. 도시의 질서를 수호하는 심장부.' },
        { id: 'base', name: '비밀 기지 (SECRET BASE)', codeName: 'LM', range: [22, 24], x: 30, y: 80, color: 'bg-amber-700', desc: '하층의 낡은 지하 시설을 개조한 레지스탕스의 거점. 정부의 감시를 피해 자유를 갈망하는 이들이 모인다.' },
        { id: 'city', name: '네오 바벨 (NEO BABEL)', codeName: 'LM', range: [25, 27], x: 20, y: 30, color: 'bg-zinc-200', desc: '인류 최후의 거대 방벽 도시. 상층의 번영과 하층의 빈곤이 공존하는 거대한 탑.' },
        { id: 'ash_l', name: '애쉬 랜드 (ASH LAND)', codeName: 'LM', range: [28, 30], x: 90, y: 10, color: 'bg-zinc-600', desc: '방벽 밖, 멸망한 세상. 끝없는 화염과 재로 뒤덮인 죽음의 땅.' },
    ];

    // Decorative static structures to fill the void
    const structures = [
        { t: '15%', l: '15%', w: '8%', h: '8%', r: '45deg' },
        { t: '20%', l: '80%', w: '6%', h: '12%', r: '-15deg' },
        { t: '75%', l: '10%', w: '10%', h: '5%', r: '0deg' },
        { t: '85%', l: '75%', w: '8%', h: '8%', r: '30deg' },
        { t: '40%', l: '85%', w: '5%', h: '15%', r: '10deg' },
        { t: '10%', l: '50%', w: '12%', h: '4%', r: '0deg' },
    ];

    const handleLocClick = (loc: MapLocation) => {
        setSelectedLoc(loc);
        setViewIndex(0); // Reset to first image in range
    };

    return (
        <div className="flex flex-col lg:flex-row gap-8 w-full min-h-[600px] animate-[fadeIn_0.5s_ease-out]">
            {/* Map Area */}
            <div className="lg:w-1/2 aspect-square lg:aspect-auto bg-zinc-950 border border-zinc-800 relative overflow-hidden group shadow-[0_0_50px_rgba(0,0,0,0.5)]">
                {/* Background Grid */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(30,30,30,1)_1px,transparent_1px),linear-gradient(90deg,rgba(30,30,30,1)_1px,transparent_1px)] bg-[size:40px_40px] opacity-20 pointer-events-none"></div>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.8)_120%)] pointer-events-none"></div>
                
                {/* --- NEW: The Wall (Aegis) --- */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[75%] h-[75%] border-2 border-dashed border-neon-blue/20 rounded-full pointer-events-none"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[72%] h-[72%] border border-neon-blue/10 rounded-full pointer-events-none animate-[spin_60s_linear_infinite_reverse]"></div>
                
                {/* --- NEW: Central Core Structure --- */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[12%] h-[12%] border border-zinc-700 bg-zinc-900/80 rotate-45 pointer-events-none flex items-center justify-center">
                    <div className="w-[60%] h-[60%] bg-zinc-800/50 border border-zinc-600"></div>
                </div>

                {/* --- NEW: Sector Division Lines --- */}
                <div className="absolute top-0 left-1/2 h-full w-[1px] bg-zinc-800/30 -translate-x-1/2 pointer-events-none"></div>
                <div className="absolute top-1/2 left-0 w-full h-[1px] bg-zinc-800/30 -translate-y-1/2 pointer-events-none"></div>
                <div className="absolute top-1/2 left-1/2 w-[140%] h-[1px] bg-zinc-800/20 -translate-x-1/2 -translate-y-1/2 rotate-45 pointer-events-none"></div>
                <div className="absolute top-1/2 left-1/2 w-[140%] h-[1px] bg-zinc-800/20 -translate-x-1/2 -translate-y-1/2 -rotate-45 pointer-events-none"></div>

                {/* --- NEW: Abstract Buildings / Density --- */}
                {structures.map((s, i) => (
                    <div 
                        key={i}
                        className="absolute border border-zinc-800 bg-zinc-900/30 pointer-events-none backdrop-blur-[1px]"
                        style={{ top: s.t, left: s.l, width: s.w, height: s.h, transform: `rotate(${s.r})` }}
                    ></div>
                ))}

                {/* Radar Sweep Effect */}
                <div className="absolute inset-0 rounded-full bg-[conic-gradient(from_0deg_at_50%_50%,transparent_0deg,rgba(255,69,0,0.1)_60deg,transparent_60deg)] animate-[spin_4s_linear_infinite] pointer-events-none opacity-30"></div>
                
                {/* Concentric Circles */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[85%] h-[85%] border border-zinc-800 rounded-full opacity-30 pointer-events-none"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[50%] h-[50%] border border-zinc-800 rounded-full opacity-30 pointer-events-none"></div>
                
                {/* Markers */}
                {locations.map((loc) => (
                    <button
                        key={loc.id}
                        onClick={() => handleLocClick(loc)}
                        className={`absolute -translate-x-1/2 -translate-y-1/2 group/marker transition-all duration-300 z-10`}
                        style={{ left: `${loc.x}%`, top: `${loc.y}%` }}
                    >
                        {/* Enhanced Marker Design */}
                        <div className="relative flex items-center justify-center w-8 h-8">
                            {/* Pulsing Ring */}
                            <div className={`absolute inset-0 border rounded-full animate-ping opacity-75 duration-1000 ${selectedLoc?.id === loc.id ? 'border-white' : loc.color.replace('bg-', 'border-')}`}></div>
                            
                            {/* Static Ring */}
                            <div className={`absolute inset-1 border rounded-full opacity-50 ${selectedLoc?.id === loc.id ? 'border-white' : loc.color.replace('bg-', 'border-')}`}></div>
                            
                            {/* Core Dot */}
                            <div className={`
                                w-2 h-2 rotate-45 transform transition-all duration-300
                                ${selectedLoc?.id === loc.id 
                                    ? 'bg-white scale-150 shadow-[0_0_10px_white]' 
                                    : `${loc.color} group-hover/marker:scale-125`}
                            `}></div>
                        </div>
                        
                        {/* Label Tooltip */}
                        <div className={`
                            absolute top-full left-1/2 -translate-x-1/2 mt-1 w-max px-2 py-1 
                            bg-black/90 border border-zinc-700 text-[10px] font-orbitron text-zinc-300
                            opacity-0 group-hover/marker:opacity-100 transition-opacity pointer-events-none z-20 shadow-lg
                            ${selectedLoc?.id === loc.id ? 'opacity-100 border-primary-orange text-primary-orange' : ''}
                        `}>
                            {loc.name.split(' (')[0]}
                        </div>
                    </button>
                ))}

                {/* Scan Line */}
                <div className="absolute top-0 left-0 w-full h-[2px] bg-primary-orange/50 shadow-[0_0_10px_#ff4500] animate-[scan_3s_linear_infinite] pointer-events-none"></div>
                
                <div className="absolute bottom-4 left-4 font-mono text-xs text-zinc-500 pointer-events-none">
                    SECTOR SCAN: ACTIVE<br/>
                    COORDS: 34.221, 128.550
                </div>
            </div>

            {/* Details Panel */}
            <div className="lg:w-1/2 flex flex-col">
                {selectedLoc ? (
                    <div className="h-full flex flex-col animate-[fadeIn_0.3s_ease-out]">
                        {/* Header */}
                        <div className="mb-6 border-l-4 border-primary-orange pl-4">
                            <h2 className="font-black-ops text-3xl md:text-4xl text-white mb-1 uppercase leading-none">
                                {selectedLoc.name.split(' (')[0]}
                            </h2>
                            <span className="font-noto font-bold text-zinc-500 text-sm tracking-widest uppercase">
                                {selectedLoc.name.split(' (')[1]?.replace(')', '') || 'UNKNOWN SECTOR'}
                            </span>
                        </div>

                        {/* Image Viewer */}
                        <div className="bg-zinc-900 border border-zinc-800 p-1 mb-6 relative group">
                            <div className="aspect-video bg-black relative overflow-hidden">
                                <img 
                                    key={`${selectedLoc.id}-${viewIndex}`} // Force re-render for animation
                                    src={`https://itimg.kr/809/INFERNO/${selectedLoc.codeName}/${selectedLoc.range[0] + viewIndex}.png`} 
                                    alt={selectedLoc.name}
                                    className="w-full h-full object-cover animate-[fadeIn_0.5s_ease-out]"
                                    onError={(e) => {
                                        e.currentTarget.style.display = 'none';
                                        e.currentTarget.parentElement?.classList.add('bg-[url("https://www.transparenttextures.com/patterns/diagmonds-light.png")]');
                                    }}
                                />
                                <div className="absolute inset-0 flex items-center justify-center text-zinc-700 font-black-ops text-6xl -z-10 select-none">
                                    NO SIGNAL
                                </div>
                                {/* CRT Effect Overlay */}
                                <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,3px_100%] pointer-events-none z-10"></div>
                            </div>

                            {/* View Selectors */}
                            <div className="absolute bottom-4 right-4 flex gap-2 z-20">
                                {Array.from({ length: (selectedLoc.range[1] - selectedLoc.range[0] + 1) }).map((_, idx) => (
                                    <button
                                        key={idx}
                                        onClick={() => setViewIndex(idx)}
                                        className={`
                                            w-8 h-8 flex items-center justify-center border text-xs font-orbitron transition-all
                                            ${viewIndex === idx 
                                                ? 'bg-primary-orange border-primary-orange text-black font-bold' 
                                                : 'bg-black/80 border-zinc-600 text-zinc-400 hover:border-white hover:text-white'}
                                        `}
                                    >
                                        {idx + 1}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Description */}
                        <div className="bg-black/40 border border-zinc-800 p-6 flex-1">
                            <div className="flex items-center gap-2 mb-4 text-primary-orange font-orbitron text-xs tracking-widest">
                                <Activity size={14} /> 
                                TACTICAL INTEL
                            </div>
                            <p className="font-noto text-zinc-300 leading-relaxed text-sm md:text-base">
                                {selectedLoc.desc}
                            </p>
                            
                            <div className="mt-8 pt-6 border-t border-zinc-800 grid grid-cols-2 gap-4">
                                <div>
                                    <div className="text-zinc-500 text-[10px] font-orbitron mb-1">THREAT LEVEL</div>
                                    <div className="flex gap-1">
                                        {[1,2,3,4,5].map(i => (
                                            <div key={i} className={`h-1 flex-1 ${i <= 3 ? 'bg-red-600' : 'bg-zinc-800'}`}></div>
                                        ))}
                                    </div>
                                </div>
                                <div>
                                    <div className="text-zinc-500 text-[10px] font-orbitron mb-1">POPULATION DENSITY</div>
                                    <div className="flex gap-1">
                                        {[1,2,3,4,5].map(i => (
                                            <div key={i} className={`h-1 flex-1 ${i <= 2 ? 'bg-emerald-500' : 'bg-zinc-800'}`}></div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="h-full flex flex-col items-center justify-center text-zinc-600 border border-zinc-800 border-dashed bg-black/20 p-12 text-center">
                        <Crosshair size={48} className="mb-4 opacity-50 animate-[spin_10s_linear_infinite]" />
                        <h3 className="font-black-ops text-2xl mb-2">AWAITING INPUT</h3>
                        <p className="font-noto text-sm">작전 구역을 선택하여 상세 정보를 확인하십시오.</p>
                    </div>
                )}
            </div>
        </div>
    );
};