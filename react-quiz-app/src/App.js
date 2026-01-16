import React, { useState, useMemo, useEffect } from "react";
import "./App.css"; // styles.css 파일이 같은 폴더에 있어야 합니다.

// --- 데이터 (상수) ---
const QUESTIONS_DB = {
  1: [
    {
      id: 1,
      text: "MMF(Money Market Fund)에 대한 설명으로 가장 옳은 것은?",
      options: [
        "만기 1년 이상의 채권에 투자하는 개방형 펀드이다.",
        "높은 수익성과 안정성을 동시에 추구하는 상품이다.",
        "주로 정기예금, CP, 채권 등 안정적 단기 자산에 투자한다.",
        "환매청구 시 5영업일 이내에 현금을 지급할 의무는 없다.",
      ],
      correct: 2,
      explanation:
        "MMF는 Money Market Fund로서 안정성을 중시하여 1년 이내의 만기를 가진 정기예금, CP(기업어음), 채권 등 단기 자산에 주로 투자한다. 환매청구 시 보통 1~2영업일 내에 현금 지급이 이루어진다.",
      concepts: ["MMF", "금융상품"],
    },
    {
      id: 2,
      text: "ISA(개별종합자산관리계좌)에 대한 설명 중 틀린 것은?",
      options: [
        "ISA 내에서 발생한 이자·배당금·양도차익에 대해 세제 혜택을 제공한다.",
        "ISA 계좌 내 손실과 이익을 상계하여 세금을 절감할 수 있다.",
        "ISA는 무제한 금액을 가입할 수 있는 상품이다.",
        "ISA 운용 수익에 대해 세금을 유예하거나 면제받을 수 있다.",
      ],
      correct: 2,
      explanation:
        "ISA(Individual Savings Account)는 연간 가입 한도가 정해져 있다. 예를 들어 국내 ISA는 연 2,000만 원(종합) 또는 1,000만 원(일반)의 가입 한도가 있다.",
      concepts: ["ISA", "금융상품"],
    },
    {
      id: 3,
      text: "ELS(Equity Linked Securities)에 관한 설명으로 가장 옳은 것은?",
      options: [
        "모든 ELS는 원금을 100% 보장한다.",
        "기초자산이 낙인(Knock-in) 조건을 만족하면 원금 손실이 발생할 수 있다.",
        "ELS는 기초자산의 변동성이 낮을수록 수익이 항상 증가한다.",
        "ELS의 조기 상환 조건은 기초자산 성과와 무관하다.",
      ],
      correct: 1,
      explanation:
        "ELS는 구조화 상품으로 기초자산이 낙인 배리어(예: 현물의 60%)를 건드리면 원금 손실이 발생할 수 있다.",
      concepts: ["ELS", "구조화상품"],
    },
    {
      id: 4,
      text: "CLN(Credit Linked Note)과 CDS의 차이점으로 옳은 것은?",
      options: [
        "CLN은 신용사건 발생 시 쿠폰이 일시 중단되지만 CDS는 즉시 결제된다.",
        "CLN은 채권 형태의 증권이고, CDS는 보험 계약 형태의 신용파생상품이다.",
        "CLN은 기초 자산의 신용위험을 헤지하는 반면 CDS는 수익 창출 목적이다.",
        "CLN과 CDS는 동일한 상품으로 단지 호칭만 다르다.",
      ],
      correct: 1,
      explanation:
        "CLN(Credit Linked Note)은 채권 형태로 발행되어 유통될 수 있으며, CDS(Credit Default Swap)는 신용파생상품으로 보험 계약 형태이다.",
      concepts: ["CLN", "CDS", "신용파생상품"],
    },
    {
      id: 5,
      text: "CPPI(Constant Proportion Portfolio Insurance)의 기본 원리로 옳은 것은?",
      options: [
        "주식/채권의 비중을 항상 일정하게 유지한다.",
        "자산 가치가 감소할 때 주식 비중을 증가시킨다.",
        "보험 몫(Cushion)이 감소하면 리스키 자산 투자 비중을 축소한다.",
        "최소 자산 수준(Floor) 아래로 자산이 내려갈 수 없도록 보장한다.",
      ],
      correct: 2,
      explanation:
        "CPPI는 쿠션 감소 시 주식 비중을 축소하고, 사전에 정해진 최소값(Floor)을 보장한다.",
      concepts: ["CPPI", "포트폴리오보험"],
    },
    {
      id: 6,
      text: "다음 중 납세의무 확정방식에 대한 설명으로 가장 적절하지 않은 것은?",
      options: [
        "소득세와 법인세는 납세의무자가 과세표준과 세액을 정부에 신고함으로써 납세의무가 확정되는 신고확정 방식을 채택한다.",
        "상속세와 증여세는 정부가 과세표준과 세액을 결정함으로써 납세의무가 확정되는 부과확정 방식을 채택한다.",
        "원천징수하는 소득세는 소득금액을 지급하는 때 납세의무가 성립하고 특별한 절차 없이 자동으로 확정된다.",
        "증권거래세는 매매거래가 확정되는 때 납세의무가 성립하고 부과확정 방식으로 납세의무가 확정된다.",
      ],
      correct: 3,
      explanation:
        "증권거래세는 납세의무자가 과세표준과 세액을 정부에 신고함으로써 확정되는 신고확정 방식을 채택한다. 부과확정 방식은 상속세와 증여세에 적용된다.\n\n참고: 신고확정(소득세, 법인세, 부가가치세, 증권거래세, 개별소비세 등), 부과확정(상속세, 증여세), 자동확정(인지세, 원천징수하는 소득세 또는 법인세, 납세조합이 징수하는 소득세, 중간예납하는 법인세)",
      concepts: ["납세의무", "세법", "증권거래세"],
    },
    {
      id: 7,
      text: "국세부과의 제척기간과 관련된 설명으로 옳은 것을 모두 고른 것은?\n\n<보기> ㉠ 일반조세의 경우 법정신고기한까지 과세표준 신고서를 제출하지 않은 경우 제척기간은 7년이다. ㉡ 상속·증여세의 경우 법정신고기한까지 과세표준 신고서를 제출했으나 허위·누락 신고한 경우 제척기간은 10년이다. ㉢ 국제거래가 수반되는 부정행위의 경우 일반조세와 상속·증여세 모두 제척기간은 15년이다. ㉣ 사기 등 부정행위로 국세를 포탈한 경우 일반조세의 제척기간은 10년이다.",
      options: [
        "㉠, ㉡",
        "㉠, ㉢",
        "㉡, ㉢",
        "㉢, ㉣",
      ],
      correct: 1,
      explanation:
        "㉠ (○) 일반조세의 경우 무신고 시 제척기간은 7년이다 (역외거래는 10년).\n㉡ (×) 상속·증여세의 경우 허위·누락 신고 시 제척기간은 15년이다.\n㉢ (○) 국제거래가 수반되는 부정행위의 경우 일반조세와 상속·증여세 모두 제척기간은 15년이다.\n㉣ (×) 일반조세의 사기 등 부정행위 시 제척기간은 10년이다.\n\n참고: 국세부과의 제척기간이란 국가가 납세의무자에게 국세를 부과할 수 있는 법정기간으로, 그 기간이 끝난 날 후에는 국세 부과권이 소멸하여 납세의무도 소멸한다.",
      concepts: ["제척기간", "세법", "국세"],
    },
    {
      id: 8,
      text: "금융소득 원천징수세율에 대한 설명으로 옳지 않은 것은?",
      options: [
        "거주자로 보는 단체의 금융소득은 14%의 원천징수세율이 적용된다.",
        "비영업대금의 이익은 25%의 원천징수세율이 적용된다.",
        "법원에 납부한 경매보증금 및 경락대금에서 발생하는 이자소득은 14%의 원천징수세율이 적용되며 무조건 분리과세된다.",
        "직장공제회 초과반환금은 25%의 원천징수세율이 적용된다.",
      ],
      correct: 3,
      explanation:
        "직장공제회 초과반환금은 기본세율로 분리과세된다. 기본세율은 과세표준 구간별로 6%에서 45%까지 차등 적용되는 누진세율을 의미한다.\n\n원천징수세율 정리:\n- 비영업대금의 이익: 25%\n- 출자공동사업자의 배당소득: 25%\n- 법원보관금 이자: 14% (무조건 분리과세)\n- 직장공제회 초과반환금: 기본세율 (분리과세)\n- 분리과세 신청 장기채권 이자: 30%",
      concepts: ["원천징수", "금융소득", "세법"],
    },
    {
      id: 9,
      text: "금융소득 종합과세 제도에 대한 설명으로 틀린 것은?",
      options: [
        "금융소득이 연간 2천만 원을 초과하는 경우 그 전체 금액을 종합소득에 합산하여 과세한다.",
        "금융소득 2천만 원까지는 14%의 세율로 원천징수되어 납세의무가 종결되는 완납적 원천징수가 적용된다.",
        "우리나라는 부부별산제를 채택하므로 부부 각각의 금융소득을 기준으로 종합과세 대상 여부를 판단한다.",
        "무조건 분리과세 대상 금융소득은 종합과세 기준금액 2천만 원 판정 시 포함된다.",
      ],
      correct: 3,
      explanation:
        "무조건 분리과세 대상 금융소득(예: 법원보관금 이자, 직장공제회 초과반환금 등)은 종합과세 기준금액 2천만 원 판정 시 제외된다. 무조건 분리과세는 원천징수로써 납세의무가 완결되므로 종합소득 계산에 포함되지 않는다.\n\n참고: 2002년 8월 29일 부부합산제의 위헌 판정 이후 부부별산제가 적용되어, 부부 각각의 금융소득을 기준으로 종합과세 대상 여부를 판단한다.",
      concepts: ["금융소득", "종합과세", "세법"],
    },
    {
      id: 10,
      text: "증권거래세에 대한 설명으로 옳은 것은?",
      options: [
        "코넥스시장에서 거래되는 주권에 대해서는 증권거래세가 부과되지 않는다.",
        "외국법인이 발행한 주권이 국내 증권시장에 상장된 경우에도 증권거래세 과세대상에서 제외된다.",
        "주권의 소비대차나 매출의 경우 주권의 유상양도로 보아 증권거래세가 부과된다.",
        "예탁결제원을 통한 거래징수의 경우 매도 다음 달 10일까지 증권거래세를 신고·납부해야 한다.",
      ],
      correct: 3,
      explanation:
        "① (×) 코넥스시장에서 거래 시 매도금액의 0.10%에 해당하는 증권거래세가 부과된다.\n② (×) 외국법인이 발행한 주권이라도 자본시장법에 의한 거래소의 증권시장(유가증권·코스닥·코넥스시장)에 상장된 것은 증권거래세 과세대상에 해당한다.\n③ (×) 주권의 소비대차나 매출은 주권의 유상양도로 보지 않으므로 증권거래세가 부과되지 않는다.\n④ (○) 거래징수(예탁결제원 또는 금융투자회사)의 경우 다음 달 10일까지 관할세무서에 신고·납부한다.\n\n증권거래세 세율: 유가증권시장 0.08% (농특세 0.15% 별도), 코스닥시장 0.23%, 코넥스시장 0.10%",
      concepts: ["증권거래세", "세법", "주식"],
    },
    {
      id: 11,
      text: "양도소득세 과세대상에 대한 설명으로 틀린 것은?",
      options: [
        "부동산을 취득할 수 있는 권리인 아파트 분양권도 양도소득세 과세대상에 포함된다.",
        "부동산 임차권은 등기된 것에 한하여 양도소득세 과세대상이 된다.",
        "사업용 고정자산과 분리하여 양도하는 영업권은 양도소득세 과세대상이 아니다.",
        "주권상장법인의 주식은 대주주가 양도하는 것과 장외거래에 한하여 양도소득세가 과세된다.",
      ],
      correct: 2,
      explanation:
        "사업용 고정자산과 함께 양도하는 영업권은 양도소득세 과세대상이다. 분리하여 양도하는 영업권은 과세대상이 아니다.\n\n양도소득세 과세대상 (열거주의):\n- 부동산 (토지, 건물)\n- 부동산에 관한 권리 (지상권, 전세권, 등기된 부동산임차권 등)\n- 주식 및 출자지분\n- 사업용 고정자산과 함께 양도하는 영업권\n- 특정시설물 이용권 (회원권)\n- 파생상품 (코스피200 기초 선물, 옵션, ELW만 과세)\n\n참고: 2025년 1월 1일부터 금융투자소득세가 시행될 예정이었으나, 현재까지 시행이 유예되고 있다.",
      concepts: ["양도소득세", "세법", "부동산"],
    },
    {
      id: 12,
      text: "다음 중 소득세법상 이자소득에 해당하는 것을 모두 고른 것은?\n\n<보기> ㉠ 환매조건부채권(RP)의 매매차익 ㉡ 저축성보험의 보험차익 ㉢ 직장공제회 초과반환금 ㉣ 출자공동사업자의 손익분배금",
      options: [
        "㉠, ㉡",
        "㉠, ㉡, ㉢",
        "㉡, ㉢, ㉣",
        "㉠, ㉡, ㉢, ㉣",
      ],
      correct: 1,
      explanation:
        "㉠ (○) 환매조건부채권의 매매차익은 이자소득이다.\n㉡ (○) 저축성보험의 보험차익은 이자소득이다.\n㉢ (○) 직장공제회 초과반환금은 이자소득이다.\n㉣ (×) 출자공동사업자의 손익분배금은 배당소득이다. (일반 공동사업자의 손익분배금은 사업소득)\n\n이자소득과 배당소득 구분:\n- 이자소득: 채권이자, 예금이자, RP 매매차익, 저축성보험 차익, 직장공제회 초과반환금, 비영업대금의 이익 등\n- 배당소득: 주식배당, 집합투자기구 이익, 파생결합증권 이익, 출자공동사업자 분배금, 법인세법상 인정배당 등",
      concepts: ["이자소득", "배당소득", "세법"],
    },
    {
      id: 13,
      text: "빈칸에 들어갈 내용이 적절하게 연결된 것은?\n\n양도가액에서 ( 가 )를 빼면 양도차익이 되고, 양도차익에서 ( 나 )를 빼면 양도소득금액이 되며, 양도소득금액에서 ( 다 )를 빼면 양도소득 과세표준이 된다.",
      options: [
        "가: 필요경비, 나: 양도소득기본공제, 다: 장기보유특별공제",
        "가: 필요경비, 나: 장기보유특별공제, 다: 양도소득기본공제",
        "가: 장기보유특별공제, 나: 필요경비, 다: 양도소득기본공제",
        "가: 양도소득기본공제, 나: 필요경비, 다: 장기보유특별공제",
      ],
      correct: 1,
      explanation:
        "양도소득세 계산 구조는 다음과 같다:\n- 양도가액 - 필요경비 = 양도차익\n- 양도차익 - 장기보유특별공제 = 양도소득금액\n- 양도소득금액 - 양도소득기본공제 = 양도소득 과세표준\n\n참고:\n- 필요경비: 취득가액, 자본적 지출액, 양도비용 등\n- 장기보유특별공제: 3년 이상 보유한 토지·건물 (미등기자산, 비사업용토지 제외), 1세대 1주택에 대해서만 적용\n- 양도소득기본공제: 부동산, 주식, 파생상품별로 각각 연 250만 원",
      concepts: ["양도소득세", "세법", "과세표준"],
    },
    {
      id: 14,
      text: "비거주자의 국내원천소득 과세에 대한 설명으로 옳은 것은?",
      options: [
        "조세조약이 체결되지 않은 국가의 비거주자는 국내원천소득에 대해 모두 종합과세한다.",
        "국내사업장이 있는 비거주자의 경우 금융소득이 2천만 원 이하라도 무조건 종합과세한다.",
        "비거주자가 유가증권 양도로 얻은 소득은 양도가액의 10%와 양도차익의 20% 중 큰 금액으로 과세한다.",
        "비거주자의 장내파생상품 소득은 국내원천소득으로 보지 않는다.",
      ],
      correct: 3,
      explanation:
        "① (×) 조세조약이 체결되지 않은 국가의 비거주자는 국내원천소득에 대해 분리과세한다.\n② (×) 국내사업장이 있는 비거주자라도 금융소득이 국내사업장과 관련이 없으면 분리과세한다.\n③ (×) 양도가액의 10%와 양도차익의 20% 중 적은 금액으로 과세한다 (취득가액과 양도비용이 확인되는 경우).\n④ (○) 비거주자의 장내파생상품 소득과 위험회피목적 장외파생상품 소득은 국내원천소득으로 보지 않으므로 비과세된다.",
      concepts: ["비거주자", "세법", "국내원천소득"],
    },
    {
      id: 15,
      text: "다음 중 예금자보호법에 의한 예금자보호 대상이 아닌 것은?",
      options: [
        "보통예금",
        "정기예금",
        "환매조건부채권(RP)",
        "저축성보험",
      ],
      correct: 2,
      explanation:
        "환매조건부채권(RP)과 양도성예금증서(CD)는 2001년부터 예금자보호 대상에서 제외되었다. 단, 안전성이 높은 상품으로 국공채를 대상으로 하므로 실질적 안전성은 높다.\n\n예금자보호 대상 (1인당 원리금 합계 5천만 원 한도):\n- 예금 (보통예금, 정기예금, 저축예금 등)\n- 적금 (정기적금, 자유적립식 등)\n- 부금\n- 예금성 금전신탁\n- 저축성보험 (단, 만기 10년 이상 저축성보험의 경우 가입금액 전액 보호)\n\n예금자보호 비대상:\n- CD (양도성예금증서)\n- RP (환매조건부채권)\n- 기업어음 (CP)\n- 선물·옵션거래예수금\n- 발행어음, 표지어음\n- 종금형 CMA, 위탁자예수금",
      concepts: ["예금자보호", "금융상품", "RP"],
    },
  ],
  2: [
    {
      id: 51,
      text: "EVA(Economic Value Added)에 대한 설명으로 가장 옳은 것은?",
      options: [
        "EVA = 세후 순이익 - (투자자본 × WACC)",
        "EVA > 0이면 기업이 투자자본에 대해 초과수익을 창출했다는 의미이다.",
        "EVA는 회계이익과 항상 같다.",
        "EVA를 높이려면 수익 증가 또는 자본 증가가 필수이다.",
      ],
      correct: 1,
      explanation:
        "EVA = NOPAT(세후 영업이익) - (투자자본 × WACC). EVA > 0은 초과 수익 창출을 의미한다.",
      concepts: ["EVA", "기업가치"],
    },
    {
      id: 52,
      text: "VaR(Value at Risk)에 대한 설명으로 가장 옳은 것은?",
      options: [
        "VaR는 최악의 손실 가능성을 의미한다.",
        "VaR(95%)는 95% 확률로 손실이 VaR 값을 초과하지 않는다.",
        "VaR는 극단적 손실을 항상 포착한다.",
        "VaR는 정규분포를 가정한다.",
      ],
      correct: 1,
      explanation:
        "VaR(95%) = 95% 신뢰도에서 최대 손실액. VaR는 일정 확률 범위 내에서만 손실을 포착한다.",
      concepts: ["VaR", "위험측정"],
    },
  ],
  3: [
    {
      id: 101,
      text: "CAPM(Capital Asset Pricing Model)의 기본 공식으로 옳은 것은?",
      options: [
        "E(Ri) = Rf + βi(E(Rm) - Rf)",
        "E(Ri) = Rf + σi(E(Rm) - Rf)",
        "E(Ri) = Rf + βi × σm",
        "E(Ri) = Rm + βi × (Rm - Rf)",
      ],
      correct: 0,
      explanation:
        "E(Ri) = 기대 수익률, Rf = 무위험률, βi = 베타, (E(Rm) - Rf) = 시장 위험 프리미엄",
      concepts: ["CAPM", "자본시장이론"],
    },
    {
      id: 102,
      text: "IS-LM 모형의 IS 곡선의 의미로 옳은 것은?",
      options: [
        "금리와 소득의 조합에서 화폐 시장이 균형을 이루는 점들의 집합.",
        "금리와 소득의 조합에서 재정 시장이 균형을 이루는 점들의 집합.",
        "금리 상승은 IS 곡선 상에서 좌측 이동을 의미한다.",
        "금리 상승은 소득 증가를 의미한다.",
      ],
      correct: 1,
      explanation:
        "IS: Investment = Savings 균형. 금리 ↑ → 투자 ↓ → 소득 ↓ (음의 관계)",
      concepts: ["IS-LM", "거시경제"],
    },
  ],
};

const CONCEPT_GUIDES = {
  MMF: "MMF(Money Market Fund)는 단기 금융상품입니다.\n\n주요 특징:\n- 1년 이내 만기 자산 투자\n- 정기예금, CP, 채권 등\n- 높은 유동성과 안정성\n- 환매청구 시 1~2영업일 지급\n\n유사상품: MMDA는 계좌형태, MMF는 펀드형태",
  EVA: "EVA(Economic Value Added)는 경제적 부가가치입니다.\n\n계산식:\nEVA = NOPAT - (투자자본 × WACC)\n\nWACC = 가중평균자본비용\n\nEVA > 0: 초과수익 창출\nEVA = 0: 정상수익\nEVA < 0: 손실",
  CAPM: "CAPM(자본자산가격결정모형)\n\n기본공식:\nE(Ri) = Rf + βi(E(Rm) - Rf)\n\n- Rf: 무위험률\n- βi: 개별자산의 베타\n- E(Rm) - Rf: 시장위험프리미엄\n- E(Ri): 기대수익률",
  ISA: "ISA(개별종합자산관리계좌)\n\n세제 혜택:\n- 이자·배당금·양도차익 세제 우대\n- 손실과 이익 상계 가능\n\n가입 한도:\n- 종합: 연 2,000만원\n- 일반: 연 1,000만원\n\n(한도는 변동될 수 있음)",
  VaR: "VaR(Value at Risk)\n\nVaR(95%) = 95% 신뢰도에서 최대 손실액\n\n계산:\nVaR = 포트폴리오값 × 표준편차 × Z값\n\n예: 100억 × 1% × 1.645 = 1.645억\n\n한계:\n- 극단적 손실 미포착\n- 분포 가정 필요",
  납세의무: "납세의무 확정방식\n\n1. 신고확정: 납세자가 신고\n- 소득세, 법인세, 부가가치세\n- 증권거래세, 개별소비세\n\n2. 부과확정: 정부가 결정\n- 상속세, 증여세\n\n3. 자동확정: 절차 없이 자동\n- 인지세, 원천징수 소득세/법인세\n- 납세조합 징수 소득세\n- 중간예납 법인세",
  제척기간: "국세부과 제척기간\n\n일반조세:\n- 정상신고: 5년\n- 무신고: 7년\n- 부정행위: 10년\n- 국제거래 부정: 15년\n\n상속·증여세:\n- 정상신고: 10년\n- 허위·누락: 15년\n- 국제거래 부정: 15년\n\n※ 제척기간 경과 시 부과권 소멸",
  원천징수: "원천징수 세율\n\n금융소득:\n- 기본: 14% (지방소득세 1.4%)\n- 비영업대금 이익: 25%\n- 출자공동사업자 배당: 25%\n- 법원보관금 이자: 14% (분리과세)\n- 직장공제회 초과반환금: 기본세율\n- 장기채권 이자(분리과세): 30%",
  종합과세: "금융소득 종합과세\n\n기준: 연 2천만 원 초과\n\n적용방법:\n- 2천만 원 이하: 14% 원천징수로 종결\n- 2천만 원 초과: 전체 종합과세\n\n제외대상:\n- 무조건 분리과세 금융소득\n- 비과세·감면 소득\n\n※ 부부별산제 적용",
  양도소득세: "양도소득세\n\n과세대상 (열거주의):\n- 부동산 (토지, 건물)\n- 부동산 권리 (지상권, 전세권 등)\n- 등기된 임차권\n- 주식·출자지분\n- 사업용 고정자산과 함께 양도하는 영업권\n- 특정시설물 이용권\n- 일부 파생상품",
  이자소득: "이자소득\n\n주요 항목:\n- 예금·적금 이자\n- 채권 이자\n- RP 매매차익\n- 저축성보험 차익\n- 직장공제회 초과반환금\n- 비영업대금의 이익\n\n※ 배당소득과 구분 필요",
  배당소득: "배당소득\n\n주요 항목:\n- 주식 배당\n- 집합투자기구 이익\n- 파생결합증권 이익\n- 출자공동사업자 분배금\n- 의제배당\n\n※ 이자소득과 구분 필요",
  비거주자: "비거주자 과세\n\n기본원칙:\n- 국내원천소득만 과세\n- 원칙: 분리과세\n- 예외: 국내사업장 관련소득 종합과세\n\n비과세:\n- 장내파생상품 소득\n- 위험회피 장외파생상품\n\n조세조약 우선 적용",
  예금자보호: "예금자보호제도\n\n보호한도: 1인당 5천만 원\n(만기 10년 이상 저축성보험은 전액)\n\n보호대상:\n- 예금, 적금, 부금\n- 예금성 금전신탁\n- 저축성보험\n\n비보호:\n- CD, RP, CP\n- 선물·옵션 예수금\n- 종금형 CMA",
};

// --- 메인 컴포넌트 ---
export default function App() {
  const [currentSubject, setCurrentSubject] = useState(1); // 1, 2, 3, or 'wrong'
  const [userAnswers, setUserAnswers] = useState({}); // { [questionId]: optionIndex }
  const [submittedQuestions, setSubmittedQuestions] = useState({}); // { [questionId]: boolean }
  const [wrongAnswers, setWrongAnswers] = useState([]); // Array of question objects
  const [modalData, setModalData] = useState(null); // { title, text, relatedItems } or null

  // 전체 문제 리스트 (통계 계산용)
  const allQuestions = useMemo(() => {
    return [...QUESTIONS_DB[1], ...QUESTIONS_DB[2], ...QUESTIONS_DB[3]];
  }, []);

  // 통계 계산
  const stats = useMemo(() => {
    const solved = Object.keys(userAnswers).length;
    const correct = Object.entries(userAnswers).filter(([qId, ans]) => {
      const q = allQuestions.find((x) => x.id === parseInt(qId, 10));
      return q && ans === q.correct;
    }).length;

    const accuracy = solved > 0 ? Math.round((correct / solved) * 100) : 0;
    const progress = (solved / allQuestions.length) * 100;

    return { solved, correct, accuracy, progress, total: allQuestions.length };
  }, [userAnswers, allQuestions]);

  // 핸들러: 과목 변경
  const handleSwitchSubject = (subject) => {
    setCurrentSubject(subject);
  };

  // 핸들러: 답안 선택
  const handleSelectAnswer = (qId, optionIdx) => {
    // 이미 제출된 문제는 수정 불가 (옵션)
    if (submittedQuestions[qId]) return;

    setUserAnswers((prev) => ({
      ...prev,
      [qId]: optionIdx,
    }));
  };

  // 핸들러: 정답 확인 (제출)
  const handleSubmit = (qId) => {
    const selected = userAnswers[qId];
    if (selected === undefined) {
      alert("먼저 답을 선택하세요.");
      return;
    }

    const question = allQuestions.find((q) => q.id === qId);
    const isCorrect = selected === question.correct;

    setSubmittedQuestions((prev) => ({
      ...prev,
      [qId]: true,
    }));

    // 오답일 경우 오답 노트에 추가
    if (!isCorrect) {
      setWrongAnswers((prev) => {
        if (prev.find((x) => x.id === qId)) return prev;
        return [
          ...prev,
          {
            ...question,
            selectedOption: selected,
            subject:
              currentSubject === "wrong" ? question.subject : currentSubject,
          },
        ];
      });
    }
  };

  // 핸들러: 초기화
  const handleReset = (qId) => {
    setUserAnswers((prev) => {
      const next = { ...prev };
      delete next[qId];
      return next;
    });
    setSubmittedQuestions((prev) => {
      const next = { ...prev };
      delete next[qId];
      return next;
    });
    setWrongAnswers((prev) => prev.filter((x) => x.id !== qId));
  };

  // 핸들러: 문제로 이동 (스크롤)
  const handleGoToQuestion = (qId) => {
    // 해당 문제가 속한 과목 찾기
    let targetSubject = 1;
    if (qId >= 51 && qId < 100) targetSubject = 2;
    if (qId >= 101) targetSubject = 3;

    setCurrentSubject(targetSubject);

    // 렌더링 후 스크롤 이동을 위해 setTimeout 사용
    setTimeout(() => {
      const element = document.getElementById(`q${qId}`);
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "center" });
        // 강조 효과
        element.style.animation = "flash 1s";
      }
    }, 100);
  };

  // 핸들러: 개념 모달 열기
  const handleOpenConcept = (concept, relatedItems) => {
    setModalData({
      title: concept,
      text: CONCEPT_GUIDES[concept] || "복습 자료를 준비중입니다.",
      relatedItems: relatedItems || [],
    });
  };

  // 오답 노트 렌더링 준비
  const groupedWrongAnswers = useMemo(() => {
    const map = {};
    wrongAnswers.forEach((wa) => {
      wa.concepts.forEach((concept) => {
        if (!map[concept]) map[concept] = [];
        map[concept].push(wa);
      });
    });
    return map;
  }, [wrongAnswers]);

  return (
    <div className="App">
      <header>
        <div className="container">
          <h1>📊 투자자산운용사 모의고사</h1>
          <p>300문제 - 온라인 채점형 모의고사 | 실시간 오답 분석</p>
        </div>
      </header>

      <div className="container">
        {/* 통계 카드 */}
        <div className="stats">
          <div className="stat-card">
            <div className="stat-value">{stats.total}</div>
            <div className="stat-label">전체 문제</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{stats.solved}</div>
            <div className="stat-label">풀이 완료</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{stats.correct}</div>
            <div className="stat-label">정답</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{stats.accuracy}%</div>
            <div className="stat-label">정답률</div>
          </div>
        </div>

        {/* 진행률 바 */}
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${stats.progress}%` }}
          ></div>
        </div>

        {/* 탭 메뉴 */}
        <div className="tabs">
          {[1, 2, 3].map((num) => (
            <button
              key={num}
              className={`tab-btn ${currentSubject === num ? "active" : ""}`}
              onClick={() => handleSwitchSubject(num)}
            >
              {num === 1
                ? "1과목: 투자운용 및 전략"
                : num === 2
                ? "2과목: 분석 및 위험관리"
                : "3과목: 경제/기타"}
            </button>
          ))}
          <button
            className={`tab-btn ${currentSubject === "wrong" ? "active" : ""}`}
            onClick={() => handleSwitchSubject("wrong")}
          >
            ❌ 오답 복습
          </button>
        </div>

        {/* 문제 리스트 영역 */}
        <div className="content active">
          {currentSubject !== "wrong" ? (
            QUESTIONS_DB[currentSubject].map((q) => (
              <QuestionItem
                key={q.id}
                q={q}
                userAnswer={userAnswers[q.id]}
                isSubmitted={submittedQuestions[q.id]}
                onSelect={handleSelectAnswer}
                onSubmit={handleSubmit}
                onReset={handleReset}
              />
            ))
          ) : (
            // 오답 노트 뷰
            <WrongAnswerView
              wrongAnswers={wrongAnswers}
              groupedWrongAnswers={groupedWrongAnswers}
              onGoToQuestion={handleGoToQuestion}
              onOpenConcept={handleOpenConcept}
            />
          )}
        </div>
      </div>

      {/* 모달 */}
      {modalData && (
        <div className="modal show" onClick={() => setModalData(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setModalData(null)}>
              &times;
            </button>
            <h2>📌 {modalData.title} - 복습 자료</h2>
            <div className="modal-text">{modalData.text}</div>
            <div className="related-problems">
              <h3>관련 문제</h3>
              {modalData.relatedItems.map((item) => (
                <span
                  key={item.id}
                  className="related-link"
                  onClick={() => {
                    handleGoToQuestion(item.id);
                    setModalData(null);
                  }}
                >
                  Q{item.id}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// --- 하위 컴포넌트: 개별 문제 ---
function QuestionItem({
  q,
  userAnswer,
  isSubmitted,
  onSelect,
  onSubmit,
  onReset,
}) {
  const isCorrect = userAnswer === q.correct;

  return (
    <div className="question-section" id={`q${q.id}`}>
      <div className="question-number">문제 {q.id}</div>
      <div className="question-text">{q.text}</div>

      <div className="options">
        {q.options.map((opt, idx) => {
          let optionClass = "option";
          if (isSubmitted) {
            if (idx === q.correct) optionClass += " correct";
            if (idx === userAnswer && !isCorrect) optionClass += " incorrect";
          }

          return (
            <label key={idx} className={optionClass}>
              <input
                type="radio"
                name={`q${q.id}`}
                value={idx}
                checked={userAnswer === idx}
                onChange={() => onSelect(q.id, idx)}
                disabled={isSubmitted}
              />
              <span className="option-letter">
                {String.fromCharCode(65 + idx)}
              </span>
              <span>{opt}</span>
            </label>
          );
        })}
      </div>

      <div className="button-group">
        <button className="btn btn-primary" onClick={() => onSubmit(q.id)}>
          답 확인
        </button>
        <button className="btn btn-secondary" onClick={() => onReset(q.id)}>
          초기화
        </button>
      </div>

      {isSubmitted && (
        <>
          <div
            className={`feedback show ${isCorrect ? "correct" : "incorrect"}`}
          >
            {isCorrect
              ? "✓ 정답입니다!"
              : `✗ 오답입니다. 정답은 ${String.fromCharCode(
                  65 + q.correct
                )}번입니다.`}
          </div>
          <div className="explanation show">
            <div className="explanation-title">📖 해설</div>
            {q.explanation}
          </div>
        </>
      )}
    </div>
  );
}

// --- 하위 컴포넌트: 오답 노트 뷰 ---
function WrongAnswerView({
  wrongAnswers,
  groupedWrongAnswers,
  onGoToQuestion,
  onOpenConcept,
}) {
  if (wrongAnswers.length === 0) {
    return (
      <div className="question-section">
        오답이 없습니다. 계속 도전하세요! 💪
      </div>
    );
  }

  return (
    <div className="wrong-list">
      <h2 style={{ marginBottom: "20px", color: "var(--color-error)" }}>
        ❌ 오답 복습 ({wrongAnswers.length}개)
      </h2>

      <div style={{ marginBottom: "30px" }}>
        <h3 style={{ color: "var(--color-primary)", marginBottom: "15px" }}>
          📚 개념별 복습
        </h3>
        {Object.entries(groupedWrongAnswers).map(([concept, items]) => (
          <div
            key={concept}
            style={{
              marginBottom: "20px",
              padding: "15px",
              background: "rgba(33, 128, 160, 0.05)",
              borderRadius: "6px",
            }}
          >
            <h4
              style={{
                color: "var(--color-primary)",
                marginBottom: "10px",
                cursor: "pointer",
                textDecoration: "underline",
              }}
              onClick={() => onOpenConcept(concept, items)}
            >
              📌 {concept} (클릭하여 개념 보기)
            </h4>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              {items.map((wa) => (
                <span
                  key={wa.id}
                  className="related-link"
                  onClick={() => onGoToQuestion(wa.id)}
                >
                  문제 {wa.id}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <h3 style={{ color: "var(--color-primary)", marginBottom: "15px" }}>
        📋 전체 오답
      </h3>
      <div>
        {wrongAnswers.map((wa) => (
          <div
            key={wa.id}
            className="wrong-item"
            onClick={() => onGoToQuestion(wa.id)}
          >
            <span className="wrong-number">문제 {wa.id}</span>
            <span>{wa.text.substring(0, 50)}...</span>
            <div className="wrong-concept">개념: {wa.concepts.join(", ")}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
