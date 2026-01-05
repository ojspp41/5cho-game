export interface Question {
    id: string;
    text: string;
    category: string;
  }
  
  export const questions: Question[] = [
    // ==========================================
    // 1. 음식/브랜드 (가장 반응이 좋은 주제)
    // ==========================================
    { id: "1", text: "라면 이름 3개", category: "음식" },
    { id: "2", text: "치킨 브랜드 3개", category: "브랜드" },
    { id: "3", text: "피자 브랜드 3개", category: "브랜드" },
    { id: "4", text: "아이스크림 이름 3개", category: "음식" },
    { id: "5", text: "편의점 이름 3개", category: "브랜드" },
    { id: "6", text: "햄버거 브랜드 3개", category: "브랜드" },
    { id: "7", text: "커피 프랜차이즈 3개", category: "브랜드" },
    { id: "8", text: "탄산음료 종류 3개", category: "음식" },
    { id: "9", text: "소주/맥주 브랜드 3개", category: "브랜드" },
    { id: "10", text: "과자(스낵) 이름 3개", category: "음식" },
    { id: "11", text: "빨간색 과일 3개", category: "음식" },
    { id: "12", text: "노란색 과일 3개", category: "음식" },
    { id: "13", text: "분식 메뉴 3가지", category: "음식" },
    { id: "14", text: "중국집 메뉴 3가지", category: "음식" },
    { id: "15", text: "배달 앱 이름 3개", category: "브랜드" },
    { id: "16", text: "우유 브랜드 3개", category: "브랜드" },
    { id: "17", text: "초콜릿 들어간 음식 3개", category: "음식" },
    { id: "18", text: "매운 음식 3가지", category: "음식" },
    { id: "19", text: "비 오는 날 먹는 음식 3개", category: "음식" },
    { id: "20", text: "계란으로 만든 요리 3개", category: "음식" },
  
    // ==========================================
    // 2. 인물/캐릭터 (순발력 테스트)
    // ==========================================
    { id: "21", text: "남자 아이돌 그룹 3팀", category: "인물" },
    { id: "22", text: "여자 아이돌 그룹 3팀", category: "인물" },
    { id: "23", text: "유재석 별명 3개", category: "인물" },
    { id: "24", text: "안경 쓴 연예인 3명", category: "인물" },
    { id: "25", text: "성이 '김'씨인 연예인 3명", category: "인물" },
    { id: "26", text: "축구 선수 3명", category: "인물" },
    { id: "27", text: "마블 히어로 3명", category: "캐릭터" },
    { id: "28", text: "디즈니 공주 이름 3명", category: "캐릭터" },
    { id: "29", text: "짱구에 나오는 캐릭터 3명", category: "캐릭터" },
    { id: "30", text: "카카오프렌즈 캐릭터 3명", category: "캐릭터" },
    { id: "31", text: "역대 대한민국 대통령 3명", category: "인물" },
    { id: "32", text: "조선시대 왕 이름 3명", category: "인물" },
    { id: "33", text: "유명한 개그맨 3명", category: "인물" },
    { id: "34", text: "천만 영화 주연 배우 3명", category: "인물" },
    { id: "35", text: "지금 생각나는 친구 3명", category: "인물" },
    { id: "36", text: "뽀로로 친구들 이름 3명", category: "캐릭터" },
    { id: "37", text: "지브리 애니메이션 제목 3개", category: "미디어" },
    { id: "38", text: "유명한 외국 배우 3명", category: "인물" },
    { id: "39", text: "부부 연예인 쌍 3커플", category: "인물" },
    { id: "40", text: "솔로 남자가수 3명", category: "인물" },
  
    // ==========================================
    // 3. 상식/지리/장소
    // ==========================================
    { id: "41", text: "광역시 이름 3개", category: "장소" },
    { id: "42", text: "서울의 '구' 이름 3개", category: "장소" },
    { id: "43", text: "경기도 도시 이름 3개", category: "장소" },
    { id: "44", text: "유럽 국가 3개", category: "장소" },
    { id: "45", text: "아시아 국가 3개", category: "장소" },
    { id: "46", text: "지하철 2호선 역 이름 3개", category: "장소" },
    { id: "47", text: "제주도 관광지 3곳", category: "장소" },
    { id: "48", text: "놀이공원 이름 3개", category: "장소" },
    { id: "49", text: "대학교 이름 3개 (서울)", category: "장소" },
    { id: "50", text: "영화관 브랜드 3개", category: "장소" },
    { id: "51", text: "미국 도시 이름 3개", category: "장소" },
    { id: "52", text: "바다 이름 3개 (동해 등)", category: "장소" },
    { id: "53", text: "산 이름 3개", category: "장소" },
    { id: "54", text: "다리(대교) 이름 3개", category: "장소" },
    { id: "55", text: "백화점 브랜드 3개", category: "장소" },
  
    // ==========================================
    // 4. 생활/사물 (주변 둘러보기)
    // ==========================================
    { id: "56", text: "가방 안에 있는 물건 3개", category: "생활" },
    { id: "57", text: "화장실에 있는 물건 3개", category: "생활" },
    { id: "58", text: "냉장고에 있는 것 3개", category: "생활" },
    { id: "59", text: "빨간색 물건 3개", category: "생활" },
    { id: "60", text: "동그라미 모양 물건 3개", category: "생활" },
    { id: "61", text: "네모난 물건 3개", category: "생활" },
    { id: "62", text: "책상 위에 있는 것 3개", category: "생활" },
    { id: "63", text: "신발 브랜드 3개", category: "브랜드" },
    { id: "64", text: "화장품 브랜드 3개", category: "브랜드" },
    { id: "65", text: "자동차 브랜드 3개", category: "브랜드" },
    { id: "66", text: "가전제품 종류 3개", category: "생활" },
    { id: "67", text: "필기구 종류 3개", category: "생활" },
    { id: "68", text: "여름 필수템 3개", category: "생활" },
    { id: "69", text: "겨울 필수템 3개", category: "생활" },
    { id: "70", text: "치약 브랜드 3개", category: "브랜드" },
  
    // ==========================================
    // 5. 엔터테인먼트/문화
    // ==========================================
    { id: "71", text: "천만 관객 영화 3개", category: "미디어" },
    { id: "72", text: "웹툰 제목 3개", category: "미디어" },
    { id: "73", text: "넷플릭스 드라마 3개", category: "미디어" },
    { id: "74", text: "예능 프로그램 이름 3개", category: "미디어" },
    { id: "75", text: "노래방 애창곡 3곡", category: "미디어" },
    { id: "76", text: "제목이 두 글자인 노래 3곡", category: "미디어" },
    { id: "77", text: "공포 영화 제목 3개", category: "미디어" },
    { id: "78", text: "스포츠 종목 3가지", category: "문화" },
    { id: "79", text: "취미 활동 3가지", category: "문화" },
    { id: "80", text: "스마트폰 앱 이름 3개", category: "문화" },
    { id: "81", text: "유튜브 채널 이름 3개", category: "미디어" },
    { id: "82", text: "보드게임 이름 3개", category: "문화" },
    { id: "83", text: "악기 이름 3개", category: "문화" },
    { id: "84", text: "꽃 이름 3개", category: "자연" },
    { id: "85", text: "나무 이름 3개", category: "자연" },
  
    // ==========================================
    // 6. 넌센스/기타/난이도 상
    // ==========================================
    { id: "86", text: "네 글자 동물 3마리", category: "동물" },
    { id: "87", text: "날 수 있는 동물 3마리", category: "동물" },
    { id: "88", text: "물 속에 사는 동물 3마리", category: "동물" },
    { id: "89", text: "강아지 품종 3개", category: "동물" },
    { id: "90", text: "영어로 된 색깔 3개", category: "기타" },
    { id: "91", text: "지각 핑계 3가지", category: "상황" },
    { id: "92", text: "로또 당첨되면 할 일 3가지", category: "상황" },
    { id: "93", text: "무인도에 가져갈 3가지", category: "상황" },
    { id: "94", text: "편의점에서 살 수 있는 것 3개", category: "장소" },
    { id: "95", text: "노래 제목에 '사랑'이 들어간 곡 3개", category: "미디어" },
    { id: "96", text: "'가'로 시작하는 단어 3개", category: "단어" },
    { id: "97", text: "세 글자 단어 3개", category: "단어" },
    { id: "98", text: "은행 이름 3개", category: "브랜드" },
    { id: "99", text: "통신사 이름 3개", category: "브랜드" },
    { id: "100", text: "지금 먹고 싶은 것 3개", category: "음식" },
  ];
  
  // 중복 없이 랜덤 문제를 뽑는 함수
  export const getRandomQuestion = (usedIds: string[] = []): Question | null => {
    // 사용되지 않은 문제만 필터링
    const availableQuestions = questions.filter(q => !usedIds.includes(q.id));
    
    // 모든 문제가 사용되었다면 null 반환 (게임 종료 또는 리셋 필요)
    if (availableQuestions.length === 0) return null;
    
    const randomIndex = Math.floor(Math.random() * availableQuestions.length);
    return availableQuestions[randomIndex];
  };