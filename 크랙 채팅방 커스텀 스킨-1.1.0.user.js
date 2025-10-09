// ==UserScript==
// @name         크랙 채팅방 커스텀 스킨
// @version      1.1.0
// @description  Adds customization for the chat input area, buttons, fonts, and scrollbars. Now with Dark Mode and Novel UI support.
// @match        https://crack.wrtn.ai/*
// @grant        none
// @author       뤼튼갤러리 (Updated by AI)
// ==/UserScript==

(function () {
    'use strict';

    // --- 설정 키 정의 ---
    const styleId = 'custom-chat-skin-style-v4.8.0';

    // --- 페이지 경로 확인 함수 ---
    const isChatPage = () => location.pathname.startsWith('/stories/');

    const slotsKey = 'customChatSkinSlots_v4.8';
    const bgImageUrlKey = 'bgImageUrl';
    const bgImageEnabledKey = 'bgImageEnabled';
    const bgSizeKey = 'bgImageSize';
    const bgPositionKey = 'bgImagePosition';
    const bgRepeatKey = 'bgImageRepeat';
    const bgImageCustomSizeKey = 'bgImageCustomSize';
    const chatFontEnabledKey = 'chatFontEnabled';
    const chatFontCustomCssKey = 'chatFontCustomCss';
    const chatFontFamilyNameKey = 'chatFontFamilyName';
    const novelUiModeEnabledKey = 'novelUiModeEnabled_v4.8';
    const removeBottomUiBgKey = 'removeBottomUiBg_v4.8';


    // 장식 이미지 관련 키 생성 (z-index 키 제거)
    const decoImageKeys = [];
    for (let i = 1; i <= 3; i++) {
        decoImageKeys.push(
            `decoImage${i}_enabled`, `decoImage${i}_url`, `decoImage${i}_size`,
            `decoImage${i}_posX`, `decoImage${i}_posY`
        );
    }

    // --- 프리셋 테마 정의 ---
    const presets = {
        sandstone: { // 베이지-브라운 내추럴
            myBg: '#F7F1E8', myText: '#3D342B', myItalic: '#8B7964',
            otherBg: '#EEE3D3', otherText: '#3D342B', otherItalic: '#9C8972',
            codeHeaderBg: '#2A211B', codeHeaderText: '#9E8F80', codeBg: '#332821', codeText: '#EDE4DA',
            uiBg: '#FDFBF7', uiTextPrimary: '#3D342B', uiTextSecondary: '#8B7964',
            uiHighlightBg: '#F5EFE6', uiBorder: '#EAE0D3',
            inputBg: '#FDFBF7', inputText: '#3D342B', inputBorder: '#EAE0D3', inputButtonBg: '#F5EFE6',
            chatBgColor: '#FDFBF7', scrollbarThumb: '#8B7964'
        },
        sakura: { // 벚꽃 느낌
            myBg: '#FFF7F9', myText: '#3D2C2C', myItalic: '#A6787C',
            otherBg: '#FFEFF3', otherText: '#4A3A3A', otherItalic: '#B88A95',
            codeHeaderBg: '#4B2E3D', codeHeaderText: '#EFBBCF', codeBg: '#5C3B47', codeText: '#FCE7EF',
            uiBg: '#FFF9FB', uiTextPrimary: '#4A3A3A', uiTextSecondary: '#A6787C',
            uiHighlightBg: '#FDEFF2', uiBorder: '#FADDE3',
            inputBg: '#FFF9FB', inputText: '#4A3A3A', inputBorder: '#FADDE3', inputButtonBg: '#FDEFF2',
            chatBgColor: '#FFF9FB', scrollbarThumb: '#A6787C'
        },
        indigoDusk: { // 인디고 석양 라이트
            myBg: '#ECEEFF', myText: '#23243A', myItalic: '#666A8B',
            otherBg: '#E2E6FF', otherText: '#242748', otherItalic: '#6E7399',
            codeHeaderBg: '#111230', codeHeaderText: '#7D81B0', codeBg: '#17183A', codeText: '#D7D9F5',
            uiBg: '#F2F3FF', uiTextPrimary: '#23243A', uiTextSecondary: '#666A8B',
            uiHighlightBg: '#E2E5F5', uiBorder: '#D8DCF5',
            inputBg: '#F2F3FF', inputText: '#23243A', inputBorder: '#D8DCF5', inputButtonBg: '#E2E5F5',
            chatBgColor: '#F2F3FF', scrollbarThumb: '#666A8B'
        },
        crimsonNight: { // 크림슨 나이트 (검붉은)
            myBg: '#2B2B2B', myText: '#FFFFFF', myItalic: '#FF6B6B',
            otherBg: '#212121', otherText: '#F0F0F0', otherItalic: '#FF8787',
            codeHeaderBg: '#400000', codeHeaderText: '#FFC1C1', codeBg: '#101010', codeText: '#FFD1D1',
            uiBg: '#1A1A1A', uiTextPrimary: '#E0E0E0', uiTextSecondary: '#888888',
            uiHighlightBg: '#330000', uiBorder: '#440000',
            inputBg: '#1F1F1F', inputText: '#E0E0E0', inputBorder: '#500000', inputButtonBg: '#400000',
            chatBgColor: '#1A1A1A', scrollbarThumb: '#888888'
        },
        cyberpunk: { // 사이버펑크
            myBg: '#1A0A38', myText: '#E8E0FF', myItalic: '#F857A6',
            otherBg: '#24124F', otherText: '#E8E0FF', otherItalic: '#5EE2F0',
            codeHeaderBg: '#000000', codeHeaderText: '#5EE2F0', codeBg: '#11052C', codeText: '#C0B4F8',
            uiBg: '#0D0221', uiTextPrimary: '#C0B4F8', uiTextSecondary: '#7E60CC',
            uiHighlightBg: '#2A1B57', uiBorder: '#4A3099',
            inputBg: '#1A0A38', inputText: '#C0B4F8', inputBorder: '#4A3099', inputButtonBg: '#2A1B57',
            chatBgColor: '#0D0221', scrollbarThumb: '#7E60CC'
        },
        forest: { // 포레스트
            myBg: '#EBF0EA', myText: '#293630', myItalic: '#5C8271',
            otherBg: '#DEE5E0', otherText: '#33423B', otherItalic: '#789487',
            codeHeaderBg: '#293630', codeHeaderText: '#A3B5AC', codeBg: '#3C4F46', codeText: '#EBF0EA',
            uiBg: '#F4F6F2', uiTextPrimary: '#33423B', uiTextSecondary: '#6A7B72',
            uiHighlightBg: '#E4EAE6', uiBorder: '#D4DCD7',
            inputBg: '#F4F6F2', inputText: '#33423B', inputBorder: '#D4DCD7', inputButtonBg: '#E4EAE6',
            chatBgColor: '#F4F6F2', scrollbarThumb: '#6A7B72'
        },
        midnightOcean: { // 미드나잇 오션
            myBg: '#1D3B61', myText: '#E6F1FF', myItalic: '#63A5E6',
            otherBg: '#112240', otherText: '#CCD6F6', otherItalic: '#4AB9D9',
            codeHeaderBg: '#020C1B', codeHeaderText: '#8892B0', codeBg: '#0A192F', codeText: '#E6F1FF',
            uiBg: '#0A192F', uiTextPrimary: '#CCD6F6', uiTextSecondary: '#8892B0',
            uiHighlightBg: '#172A45', uiBorder: '#233554',
            inputBg: '#0E1F3A', inputText: '#E6F1FF', inputBorder: '#233554', inputButtonBg: '#172A45',
            chatBgColor: '#0A192F', scrollbarThumb: '#8892B0'
        },
        pastelDream: { // 파스텔 드림
            myBg: '#FFE8F0', myText: '#5E4A66', myItalic: '#D989B5',
            otherBg: '#F0E8FF', otherText: '#5E4A66', otherItalic: '#B589D9',
            codeHeaderBg: '#4D3E57', codeHeaderText: '#D0C1DD', codeBg: '#5A4A66', codeText: '#F0E8FF',
            uiBg: '#FDF8FF', uiTextPrimary: '#5E4A66', uiTextSecondary: '#A18DAE',
            uiHighlightBg: '#F7F0FA', uiBorder: '#E8DDEE',
            inputBg: '#FDF8FF', inputText: '#5E4A66', inputBorder: '#E8DDEE', inputButtonBg: '#F7F0FA',
            chatBgColor: '#FDF8FF', scrollbarThumb: '#A18DAE'
        },
        obsidianSlate: { // 옵시디언 슬레이트
            myBg: '#2B313A', myText: '#F0F6FC', myItalic: '#FDB863',
            otherBg: '#21262D', otherText: '#C9D1D9', otherItalic: '#A371F7',
            codeHeaderBg: '#010409', codeHeaderText: '#8B949E', codeBg: '#0D1117', codeText: '#F0F6FC',
            uiBg: '#161B22', uiTextPrimary: '#C9D1D9', uiTextSecondary: '#8B949E',
            uiHighlightBg: '#2A3039', uiBorder: '#30363D',
            inputBg: '#1A2027', inputText: '#C9D1D9', inputBorder: '#30363D', inputButtonBg: '#2A3039',
            chatBgColor: '#161B22', scrollbarThumb: '#8B949E'
        }
    };

    const defaultColors = presets.sandstone;

    // --- 설정 관련 키 목록 ---
    const allSettingKeys = [
        ...Object.keys(defaultColors),
        bgImageEnabledKey,
        bgImageUrlKey,
        bgSizeKey, bgPositionKey, bgRepeatKey, bgImageCustomSizeKey,
        ...decoImageKeys,
        chatFontEnabledKey,
        chatFontCustomCssKey,
        chatFontFamilyNameKey,
        novelUiModeEnabledKey,
        removeBottomUiBgKey
    ];

    const injectStyle = () => {
        const existing = document.getElementById(styleId);
        if (existing) existing.remove();

        // 채팅 페이지가 아니면 스타일을 적용하지 않음
        if (!isChatPage()) {
            return;
        }

        const sizeMode = localStorage.getItem(bgSizeKey) || 'cover';
        let finalBgSize;
        if (sizeMode === 'custom') {
            const customSize = localStorage.getItem(bgImageCustomSizeKey) || '100';
            finalBgSize = `${customSize}%`;
        } else {
            finalBgSize = sizeMode;
        }
        const getColor = (key) => localStorage.getItem(key) || defaultColors[key];
        const isNovelMode = localStorage.getItem(novelUiModeEnabledKey) === 'true';
        const removeBottomBg = localStorage.getItem(removeBottomUiBgKey) !== 'false';
        const isBgEnabled = localStorage.getItem(bgImageEnabledKey) === 'true';

        // Font selection logic
        const isFontEnabled = localStorage.getItem(chatFontEnabledKey) === 'true';
        const customFontCSS = isFontEnabled ? (localStorage.getItem(chatFontCustomCssKey) || '') : '';
        const chatFontFamily = isFontEnabled ? (localStorage.getItem(chatFontFamilyNameKey) || "'Noto Sans KR', sans-serif") : "'Noto Sans KR', sans-serif";


        const style = document.createElement('style');
        style.id = styleId;

        let baseCss = `
          /* --- Web Font Imports --- */
          ${customFontCSS}

          /* --- UI 레이아웃 스타일 --- */
          /* 전체 UI 배경 */
          .css-dipbff, .css-1sfdc06, .css-swctim, .css-1wa3r62, .css-1cobm11, .css-114eyt3, .css-c82bbp,
          .css-t8oi9s, .css-17jcfrp, .css-cla8j8, .css-wcaza0, .css-kvsjdq, .css-77lu4g, .css-1p0uugi,
          .css-lgk7oi, .css-1uu055k, .css-j7r7ds, .css-j7qwjs, .css-uxwch2, .css-5btvps, .css-1xbuxr, .css-125gkk {
            background-color: ${getColor('uiBg')} !important;
          }

          /* 헤더 및 구분선 */
          .css-cla8j8, .css-77lu4g, .css-1eiyjs7, .css-1uu055k, .css-j7r7ds {
            border-bottom: 1px solid ${getColor('uiBorder')} !important;
          }
          .css-3vigoi, .css-f1h5a8 { border-right: 1px solid ${getColor('uiBorder')} !important; }
          .css-wcaza0, .css-c82bbp, .css-114eyt3, .css-1p0uugi { border-left: 1px solid ${getColor('uiBorder')} !important; }
          .css-5btvps, .css-15117co, .css-1g0iek9 { border-color: ${getColor('uiBorder')} !important; }

          /* 주요 텍스트 */
          .css-19mt9db, .css-1jungj0, .css-1rquphe, .css-18p8jr5,
          .css-53a49m, .css-yl04aa, .css-5mnuhq, .css-1d974c8, .css-1mybz7d, .css-1xke5yy, .css-tze43,
          .css-1rt32jj::placeholder, .css-1rt32jj, .css-jpau2x::placeholder, .css-jpau2x, .css-dcwfab, .css-bz0cqo {
             color: ${getColor('uiTextPrimary')} !important;
          }

          /* 보조 텍스트 */
          .css-1otg8m0, .css-1licuol,
          .css-197uqqg, .css-1x0y203, .css-29jwvc, .css-3b6k6q {
             color: ${getColor('uiTextSecondary')} !important;
          }

          /* 아이콘 색상 동기화 */
          .css-t8oi9s svg, .css-17jcfrp svg, .css-cla8j8 svg, .css-wcaza0 svg, .css-77lu4g svg, .css-1l3ns80 svg, .css-c82bbp .css-1glt0ku svg, .css-c82bbp .css-101spbs svg, #skinToggleBtnContainer svg, .css-j7qwjs .css-1m463z5 svg {
             fill: ${getColor('uiTextSecondary')} !important;
          }
           .css-1pxs45l svg { fill: ${getColor('uiTextPrimary')} !important; }
           /* 요구.1: 특정 이모티콘 아이콘 색상 변경 */
           div:has(svg > path[d^="M11 11h2v2h-2z"]) svg { fill: ${getColor('uiTextPrimary')} !important; }
          .css-5q07im:not(:has(path[fill="#FFA600"])) svg, .css-19fu3mx svg, .css-1t6pu7w svg, .css-1koqd2i svg, .css-1umq2i4 svg {
             fill: ${getColor('uiTextPrimary')} !important;
          }
          path[id^="toggle_"] { fill: ${getColor('uiTextSecondary')} !important; }

          /* 선택/호버 배경 */
          .css-pg9jnx,
          .css-cvkytm, .css-1g8iahk, .css-16q3jhz:hover, .css-z9mmuv, .css-1m463z5:hover, .css-1koqd2i, .css-1umq2i4, .css-1glt0ku:hover, .css-101spbs, .css-j5c9qq:hover, .css-5q07im:hover, .css-1t6pu7w:hover, .css-ys7d5b:hover, .css-1k2kbiy:hover, .css-13vdi4i:hover, .css-19fu3mx:hover,
          .css-wqwnd3:hover, .css-v18us5:hover, .css-hkqfy8:hover, .css-6j9xew:hover, .css-2m8q44:hover, .css-1819ywe:hover, .css-1769qya:hover, .css-vimass:hover, .css-jp6x85:hover, .css-jrse2u:hover, .css-6889ag:hover, .css-c77qkq:hover, .css-g4r78j:hover,
          .css-1m1p16g:hover, .css-1ixlydv:hover, .css-1nh1kik:hover, .css-1rqy7in:hover {
            background-color: ${getColor('uiHighlightBg')} !important;
          }

          /* 버튼 */
          .css-1p1myal, .css-1l3ns80 { background-color: transparent !important; }
          .css-1p1myal:hover, .css-1l3ns80:hover { background-color: ${getColor('uiHighlightBg')} !important; }
          .css-1usypn7, .css-1vg4sw3 { /* 버너, 편집 버튼 */
            background-color: ${getColor('uiHighlightBg')} !important;
            border: 1px solid ${getColor('uiBorder')} !important;
            border-radius: 6px !important;
          }
          .css-1usypn7, .css-1vg4sw3 { color: ${getColor('uiTextPrimary')} !important; }

          .css-1g61ryd, .css-1vhnd39, .css-1ewjjog, .css-az0xk3 {
            background-color: ${getColor('inputBg')} !important;
            border: 1px solid ${getColor('uiTextSecondary')} !important;
          }

          /* 인풋 및 기타 UI */
          .css-1pzc723, .css-pbmzuh { /* 검색창 */
            background-color: ${getColor('uiHighlightBg')} !important;
            border: 1px solid ${getColor('uiBorder')} !important;
            border-radius: 8px;
          }
          .css-1rt32jj, .css-jpau2x { background-color: transparent !important; border: none !important; }
          .css-j7qwjs:not(:first-child) > .css-29jwvc {
              padding-top: 10px;
              border-top: 1px solid ${getColor('uiBorder')} !important;
          }
          .css-z9mmuv, .css-1m463z5, .css-1glt0ku, .css-101spbs { border-radius: 4px; }
          .css-101spbs { border-bottom: 1px solid ${getColor('uiBorder')} !important; }

          /* 말풍선 기본 스타일 */
          .css-tkwxit, .css-1bq21n8, .css-q0zyfg, .css-1rle9zq, .css-6y8sqo,
          .css-7pjgmm, .css-8x0zpk, .css-bxkiop, .css-1bfpql8, .css-lhv157, .css-1ov8zhw, .css-x30wsv, .css-2yjt39, .css-1ela3dd, .css-1pzkpa8, .css-sp3z85, .css-lwakx8,
          .css-1tj26a6, .css-9al5sj, .css-1clxb0g, .css-1wjc1q5, .css-1js6o0y, .css-1dfojlr,
          .css-m73w13, .css-ur0om, .css-3w6c0p, .css-mws3b, .css-lrc9ve, .css-1bzk29w,
          .css-1xdhyk6,
          .css-wg2go, .css-1c2ebhd, .css-14bee66, .css-2km2ik, .css-y3e0wi, .css-1f0gipd,
          .css-1k43rk8 {
            border-radius: 12px !important;
            font-family: ${chatFontFamily} !important;
            line-height: 1.6;
          }
          .css-tkwxit *, .css-1bq21n8 *, .css-q0zyfg *, .css-1rle9zq *, .css-6y8sqo *,
          .css-7pjgmm *, .css-8x0zpk *, .css-bxkiop *, .css-1bfpql8 *, .css-lhv157 *, .css-1ov8zhw *, .css-x30wsv *, .css-2yjt39 *, .css-1ela3dd *, .css-1pzkpa8 *, .css-sp3z85 *, .css-lwakx8 *,
          .css-1tj26a6 *, .css-9al5sj *, .css-1clxb0g *, .css-1wjc1q5 *, .css-1js6o0y *, .css-1dfojlr *,
          .css-m73w13 *, .css-ur0om *, .css-3w6c0p *, .css-mws3b *, .css-lrc9ve *, .css-1bzk29w *,
          .css-1xdhyk6 *,
          .css-wg2go *, .css-1c2ebhd *, .css-14bee66 *, .css-2km2ik *, .css-y3e0wi *, .css-1f0gipd *,
          .css-1k43rk8 * { font-family: inherit !important; line-height: inherit !important; }

          /* 내 말풍선 (User) - 내부 */
          .css-8x0zpk > div[class^="css-"] { background-color: ${getColor('myBg')} !important; }
          .css-8x0zpk .css-192kozn, .css-8x0zpk strong, .css-8x0zpk h1, .css-8x0zpk h2, .css-8x0zpk h3, .css-8x0zpk h4, .css-8x0zpk h5, .css-8x0zpk h6, .css-8x0zpk li, .css-8x0zpk blockquote, .css-8x0zpk th, .css-8x0zpk td,
          .css-8x0zpk .css-1h8duwb, .css-8x0zpk .css-5trjfj, .css-8x0zpk .css-cn7ky9, .css-8x0zpk .css-1lh19mh, .css-8x0zpk .css-148q9x1, .css-8x0zpk .css-acy8vr, .css-8x0zpk .css-13l2d2g, .css-8x0zpk .css-16ze58g { color: ${getColor('myText')} !important; }
          .css-8x0zpk em, .css-8x0zpk .css-gnn4eq { color: ${getColor('myItalic')} !important; }

          /* 답변 제안 말풍선 */
          .css-2yjt39, .css-1ela3dd, .css-1pzkpa8, .css-sp3z85, .css-lwakx8, /* old */
          .css-gfgq6, /* new */
          .css-1gu1erv, .css-1ft8rcs {
            background-color: ${getColor('myBg')} !important;
            border: none !important;
            text-align: left !important;
            border-radius: 12px !important;
          }
          .css-2yjt39 p, .css-1ela3dd p, .css-1pzkpa8 p, .css-sp3z85 p, .css-lwakx8 p, /* old */
          .css-gfgq6 p, /* new */
          .css-1gu1erv p, .css-1ft8rcs p {
            color: ${getColor('myText')} !important;
          }
          .css-2yjt39 em, .css-1ela3dd em, .css-1pzkpa8 em, .css-sp3z85 em, .css-lwakx8 em, /* old */
          .css-gfgq6 em, /* new */
          .css-1gu1erv em, .css-1ft8rcs em {
            color: ${getColor('myItalic')} !important;
          }

          /* 상대 말풍선 (AI) - 내부 & 입력 중 스타일 포함 */
          .css-tkwxit, .css-1bq21n8, .css-q0zyfg, .css-1rle9zq, .css-6y8sqo,
          .css-7pjgmm > div[class^="css-"], .css-bxkiop, .css-1bfpql8, .css-lhv157, .css-1ov8zhw, .css-x30wsv,
          .css-1tj26a6, .css-9al5sj, .css-1clxb0g, .css-1wjc1q5, .css-1js6o0y, .css-1dfojlr,
          .css-m73w13, .css-ur0om, .css-3w6c0p, .css-mws3b, .css-lrc9ve, .css-1bzk29w,
          .css-1xdhyk6, .css-wg2go, .css-1c2ebhd, .css-14bee66, .css-2km2ik, .css-y3e0wi, .css-1f0gipd, .css-1kwtyux,
          .css-10wg4a3, .css-1v41lk, .css-bogjai, .css-id9dcy, .css-12v7dm5, .css-1851axq, .css-12ju2tb, .css-f5t16p, .css-kp3p7u { background-color: ${getColor('otherBg')} !important; }

          /* 상대 말풍선 텍스트 (Wildcard for broader compatibility) */
          .css-tkwxit *, .css-1bq21n8 *, .css-q0zyfg *, .css-1rle9zq *, .css-6y8sqo *,
          .css-1tj26a6 *, .css-9al5sj *, .css-1clxb0g *, .css-1wjc1q5 *, .css-1js6o0y *, .css-1dfojlr, .css-1dfojlr *,
          .css-m73w13, .css-m73w13 *, .css-ur0om, .css-ur0om *, .css-3w6c0p, .css-3w6c0p *, .css-mws3b, .css-mws3b *, .css-lrc9ve, .css-lrc9ve *, .css-1bzk29w, .css-1bzk29w *,
          .css-1xdhyk6 *, .css-wg2go *, .css-1c2ebhd *, .css-14bee66 *, .css-2km2ik *, .css-y3e0wi *, .css-1f0gipd *,
          .css-cs56r6, .css-12fcrln, .css-8zxnm5 { color: ${getColor('otherText')} !important; }
          /* Italic override */
          .css-tkwxit em, .css-1bq21n8 em, .css-q0zyfg em, .css-1rle9zq em, .css-6y8sqo em,
          .css-7pjgmm em, .css-bxkiop em, .css-1bfpql8 em, .css-lhv157 em, .css-1ov8zhw em, .css-x30wsv em,
          .css-1tj26a6 em, .css-9al5sj em, .css-1clxb0g em, .css-1wjc1q5 em, .css-1js6o0y em, .css-1dfojlr em,
          .css-m73w13 em, .css-ur0om em, .css-3w6c0p em, .css-mws3b em, .css-lrc9ve em, .css-1bzk29w em, .css-11d6mw8,
          .css-wg2go em, .css-1c2ebhd em, .css-14bee66 em, .css-2km2ik em, .css-y3e0wi em, .css-1f0gipd em { color: ${getColor('otherItalic')} !important; }

          /* 코드 블록 (공통) */
          .css-8x0zpk .css-dx1266, .css-oeax4s,
          .css-10wg4a3 .css-dx1266, .css-1v41lk .css-dx1266, .css-bogjai .css-dx1266, .css-id9dcy .css-dx1266, .css-12v7dm5 .css-dx1266, .css-1851axq .css-dx1266, .css-12ju2tb .css-dx1266, .css-f5t16p .css-dx1266, .css-kp3p7u .css-dx1266 { background-color: ${getColor('codeHeaderBg')} !important; }
          .css-8x0zpk .css-1whcozy, .css-oeax4s .css-1whcozy,
          .css-10wg4a3 .css-1whcozy, .css-1v41lk .css-1whcozy, .css-bogjai .css-1whcozy, .css-id9dcy .css-1whcozy, .css-12v7dm5 .css-1whcozy, .css-1851axq .css-1whcozy, .css-12ju2tb .css-1whcozy, .css-f5t16p .css-1whcozy, .css-kp3p7u .css-1whcozy { color: ${getColor('codeHeaderText')} !important; }
          .css-8x0zpk pre[highlighter="hljs"], .css-13nczxs pre[highlighter="hljs"],
          .css-10wg4a3 pre[highlighter="hljs"], .css-1v41lk pre[highlighter="hljs"], .css-bogjai pre[highlighter="hljs"], .css-id9dcy pre[highlighter="hljs"], .css-12v7dm5 pre[highlighter="hljs"], .css-1851axq pre[highlighter="hljs"], .css-12ju2tb pre[highlighter="hljs"], .css-f5t16p pre[highlighter="hljs"], .css-kp3p7u pre[highlighter="hljs"],
          pre[highlighter="hljs"] { background-color: ${getColor('codeBg')} !important; color: ${getColor('codeText')} !important; }
          .css-8x0zpk pre[highlighter="hljs"] *, .css-13nczxs pre[highlighter="hljs"] *,
          .css-10wg4a3 pre[highlighter="hljs"] *, .css-1v41lk pre[highlighter="hljs"] *, .css-bogjai pre[highlighter="hljs"] *, .css-id9dcy pre[highlighter="hljs"] *, .css-12v7dm5 pre[highlighter="hljs"] *, .css-1851axq pre[highlighter="hljs"] *, .css-12ju2tb pre[highlighter="hljs"] *, .css-f5t16p pre[highlighter="hljs"] *, .css-kp3p7u pre[highlighter="hljs"] *,
          pre[highlighter="hljs"] * { color: inherit !important; }

          /* 전체 배경 이미지 */
          body { background-color: transparent !important; }
          div.css-q11j3t {
            background-image: ${isBgEnabled ? `url('${localStorage.getItem(bgImageUrlKey) || ''}')` : 'none'};
            background-color: ${getColor('chatBgColor')} !important;
            background-size: ${finalBgSize};
            background-position: ${localStorage.getItem(bgPositionKey) || '50% 50%'};
            background-repeat: ${localStorage.getItem(bgRepeatKey) || 'no-repeat'};
            background-attachment: fixed;
          }

          /* 하단 입력창 & 버튼 */
          ${removeBottomBg
            ? `.css-vvz1w5, .css-s274ud { background: none !important; } /* 하단 UI 배경 제거 */`
            : `.css-vvz1w5, .css-s274ud { background-color: ${getColor('chatBgColor')} !important; }`
          }
          .css-svyuiq, .css-q7kfeh, .css-h60a3h { /* 입력창 전체 컨테이너 */
            background-color: ${getColor('inputBg')} !important;
            border: 1px solid ${getColor('inputBorder')} !important;
            border-radius: 12px !important;
          }
          .css-8ynz7c, .css-1te6nqi, .css-15jl1ij, .css-uiz218, .css-bmvscz, .css-119a4dj, .css-fhxiwe { /* 입력창 내부 요소 컨테이너 */
            background-color: transparent !important;
            border: none !important;
          }
          .css-bkb91x, .css-y0el2s, .css-y3lcqc, .css-ky2bjx, .css-11537ou { /* 텍스트 입력창 */
            color: ${getColor('inputText')} !important;
            background-color: transparent !important;
            font-family: ${chatFontFamily} !important;
          }
          .css-bkb91x::placeholder, .css-y0el2s::placeholder, .css-y3lcqc::placeholder, .css-ky2bjx::placeholder, .css-11537ou::placeholder {
             color: ${getColor('inputText')} !important;
             opacity: 0.6;
          }
          .css-1di2bjq { /* 비활성 입력창 플레이스홀더 */
             color: ${getColor('inputText')} !important;
             opacity: 0.6;
          }
          .css-1cxd7n9, .css-bbfpjw,
          .css-1glfv55, .css-1sw6ylk { /* 상황 추가 / 추천답변 버튼 */
             background-color: ${getColor('inputButtonBg')} !important;
             border-radius: 6px !important;
             padding: 6px 12px;
          }
          .css-18p8jr5, .css-1cz5aa2,
          .css-1fqbubi, .css-1sw6ylk p, .css-64o4kh { /* 텍스트 */
             color: ${getColor('inputText')} !important;
          }
           .css-1cxd7n9 svg, .css-bbfpjw svg,
           .css-1glfv55 svg, .css-1sw6ylk svg { /* 아이콘 */
             fill: ${getColor('inputText')} !important;
           }
          .css-vwtcui, .css-8oz482,
          .css-i1hx4p, .css-1dr7myp, .css-8xk5x8, .css-1wvd7da, .css-1o0t8pv, .css-1m1p16g, .css-1ixlydv, .css-1nh1kik, .css-1rqy7in { /* 전송 및 기타 버튼 */
             background-color: ${getColor('inputButtonBg')} !important;
          }
          .css-vwtcui svg, .css-8oz482 svg,
          .css-i1hx4p svg, .css-1dr7myp svg, .css-8xk5x8 svg, .css-1wvd7da svg, .css-1o0t8pv svg {
             fill: ${getColor('inputText')} !important;
          }
          /* 요청: 원형 버튼 배경 투명화 */
          .css-ys7d5b, .css-1k2kbiy {
            background-color: transparent !important;
          }
          div.css-4g6ai3 { /* 아래로 스크롤 버튼 */
            background-color: ${getColor('inputBg')} !important;
            border-radius: 50% !important;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
          }
          div.css-4g6ai3 svg {
             fill: ${getColor('inputText')} !important;
          }

          .css-h4o86p, .css-1jq8y3o { background: none !important; border: none !important; box-shadow: none !important; }
          .css-1slrwv6, .css-17o8y6z { display: none !important; }

          /* --- 스크롤바 스타일 --- */
          .css-q11j3t > div:first-child > div:first-child, /* Main chat view */
          .css-uxwch2, /* Right sidebar */
          .css-kvsjdq, .css-kvsjdq > div, /* Left sidebar & inner */
          #skinColorPanel /* Settings panel */
          {
              scrollbar-width: thin;
              scrollbar-color: ${getColor('scrollbarThumb')} transparent;
          }
          .css-q11j3t > div:first-child > div:first-child::-webkit-scrollbar,
          .css-uxwch2::-webkit-scrollbar,
          .css-kvsjdq::-webkit-scrollbar, .css-kvsjdq > div::-webkit-scrollbar,
          #skinColorPanel::-webkit-scrollbar
          {
              width: 8px;
          }
          .css-q11j3t > div:first-child > div:first-child::-webkit-scrollbar-track,
          .css-uxwch2::-webkit-scrollbar-track,
          .css-kvsjdq::-webkit-scrollbar-track, .css-kvsjdq > div::-webkit-scrollbar-track,
          #skinColorPanel::-webkit-scrollbar-track
          {
              background: transparent;
          }
          .css-q11j3t > div:first-child > div:first-child::-webkit-scrollbar-thumb,
          .css-uxwch2::-webkit-scrollbar-thumb,
          .css-kvsjdq::-webkit-scrollbar-thumb, .css-kvsjdq > div::-webkit-scrollbar-thumb,
          #skinColorPanel::-webkit-scrollbar-thumb
          {
              background-color: ${getColor('scrollbarThumb')};
              border-radius: 4px;
          }
        `;

        let novelCssOverrides = '';
        if (isNovelMode) {
            novelCssOverrides = `
              /* --- 소설형 UI 모드 오버라이드 --- */

              /* 상대 말풍선 (AI) 배경 제거 */
              .css-1xdhyk6 {
                  background: none !important;
                  padding: 2px 0 !important;
              }
              .css-1xdhyk6 > div, .css-1xdhyk6 ol, .css-1xdhyk6 li, .css-1xdhyk6 .css-1dfojlr {
                  background: transparent !important;
              }
              /* AI 텍스트 색상 (기존 와일드카드 선택자가 커버 못할 경우 대비) */
              .css-1xdhyk6, .css-1xdhyk6 *, .css-1xdhyk6 li {
                  color: ${getColor('otherText')} !important;
              }
              .css-1xdhyk6 em, .css-1xdhyk6 .css-11d6mw8 {
                  color: ${getColor('otherItalic')} !important;
              }

              /* 내 말풍선 (User) 단일 배경으로 정리 */
              .css-1k43rk8 {
                  background-color: ${getColor('myBg')} !important;
              }
              /* 내부 요소 배경 투명화 */
              .css-1k43rk8 .css-1dfojlr {
                  background-color: transparent !important;
              }
              /* User 텍스트 색상 */
              .css-1k43rk8 .css-1dfojlr, .css-1k43rk8 .css-1dfojlr * {
                  color: ${getColor('myText')} !important;
              }
              .css-1k43rk8 em, .css-1k43rk8 .css-gnn4eq {
                  color: ${getColor('otherItalic')} !important;
              }
            `;
        }

        style.textContent = baseCss + novelCssOverrides;
        document.head.appendChild(style);
    };

    const injectDecoImages = () => {
        for (let i = 1; i <= 3; i++) {
            if (!document.getElementById(`deco-image-${i}`)) {
                const decoDiv = document.createElement('div');
                decoDiv.id = `deco-image-${i}`;
                Object.assign(decoDiv.style, {
                    position: 'fixed', top: '0', left: '0',
                    width: '100vw', height: '100vh',
                    pointerEvents: 'none', backgroundRepeat: 'no-repeat',
                    display: 'none'
                });
                document.body.appendChild(decoDiv);
            }
        }
    };

    const updateDecoImagesStyle = () => {
        const shouldShow = isChatPage(); // 페이지 경로 확인
        for (let i = 1; i <= 3; i++) {
            const decoDiv = document.getElementById(`deco-image-${i}`);
            if (!decoDiv) continue;
            const enabled = localStorage.getItem(`decoImage${i}_enabled`) === 'true';
            const url = localStorage.getItem(`decoImage${i}_url`) || '';
            const size = localStorage.getItem(`decoImage${i}_size`) || '100';
            const posX = localStorage.getItem(`decoImage${i}_posX`) || '50';
            const posY = localStorage.getItem(`decoImage${i}_posY`) || '50';
            const zIndex = '998';

            if (shouldShow && enabled && url) { // shouldShow 조건 추가
                Object.assign(decoDiv.style, {
                    display: 'block',
                    backgroundImage: `url('${url}')`,
                    backgroundSize: `${size}%`,
                    backgroundPosition: `${posX}% ${posY}%`,
                    zIndex: zIndex
                });
            } else {
                decoDiv.style.display = 'none';
            }
        }
    };

    const createSettingsPanel = () => {
        if (document.querySelector('#skinColorPanel')) return;
        const panel = document.createElement('div');
        panel.id = 'skinColorPanel';
        Object.assign(panel.style, {
            position: 'fixed', top: '80px', right: '20px', zIndex: '9999',
            background: '#fff', border: '1px solid #ccc', padding: '15px',
            borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
            display: 'none', fontFamily: 'sans-serif', fontSize: '14px', width: '380px',
            maxHeight: 'calc(100vh - 100px)', overflowY: 'auto'
        });

        const createColorInputHTML = (id, label) => `
            <label>
                <span>${label}</span>
                <div class="color-input-wrapper">
                    <input type="color" id="${id}" class="color-picker">
                    <input type="text" id="${id}Hex" class="color-hex-input" maxlength="7" spellcheck="false">
                </div>
            </label>`;

        panel.innerHTML = `
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
            <strong style="font-size: 16px;">🎨 스킨 설정</strong>
            <button id="closeSkinPanel" style="border:none; background:transparent; font-size:16px; cursor:pointer; padding:0;">❌</button>
          </div>
          <details>
            <summary class="summary-header">프리셋 테마</summary>
            <fieldset class="setting-group" style="border: none; padding: 10px 0 0 0;">
              <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 4px;">
                <button class="preset-btn" data-preset="sandstone">샌드스톤</button>
                <button class="preset-btn" data-preset="sakura">사쿠라</button>
                <button class="preset-btn" data-preset="indigoDusk">인디고</button>
                <button class="preset-btn" data-preset="crimsonNight">크림슨나이트</button>
                <button class="preset-btn" data-preset="cyberpunk">사이버펑크</button>
                <button class="preset-btn" data-preset="forest">포레스트</button>
                <button class="preset-btn" data-preset="midnightOcean">미드나잇오션</button>
                <button class="preset-btn" data-preset="pastelDream">파스텔드림</button>
                <button class="preset-btn" data-preset="obsidianSlate">옵시디언</button>
              </div>
            </fieldset>
          </details>
          <fieldset class="setting-group"><legend>커스텀 슬롯</legend>
            ${[1, 2, 3].map(i => `<div class="slot-row"><input type="text" class="slot-name-input" data-slot="${i}" placeholder="슬롯 ${i} 이름"><button class="slot-load" data-slot="${i}">불러오기</button><button class="slot-save" data-slot="${i}">저장</button></div>`).join('')}
          </fieldset>

          <details open><summary class="summary-header">UI 및 입력창</summary>
            <fieldset class="setting-group" style="border: none; padding: 10px 0 0 0;">
                ${createColorInputHTML('uiBg', 'UI 배경')}
                ${createColorInputHTML('uiTextPrimary', '주요 텍스트/아이콘')}
                ${createColorInputHTML('uiTextSecondary', '보조 텍스트/아이콘')}
                ${createColorInputHTML('uiHighlightBg', '선택/호버 배경')}
                ${createColorInputHTML('uiBorder', '구분선')}
                ${createColorInputHTML('scrollbarThumb', '스크롤바')}
            </fieldset>
            <fieldset class="setting-group" style="border: none; padding: 10px 0 0 0;">
                <legend style="padding-left:0; font-size:13px; color:#555;">입력창</legend>
                ${createColorInputHTML('inputBg', '입력창 배경')}
                ${createColorInputHTML('inputText', '입력창 텍스트')}
                ${createColorInputHTML('inputBorder', '입력창 테두리')}
                ${createColorInputHTML('inputButtonBg', '버튼 배경')}
             </fieldset>
          </details>

          <details><summary class="summary-header">폰트 설정</summary>
            <fieldset class="setting-group" style="border: none; padding: 10px 0 0 0;">
                <label class="input-row">
                    <span>커스텀 폰트 사용</span>
                    <input type="checkbox" id="${chatFontEnabledKey}">
                </label>
                <div id="custom-font-options" style="display: none; margin-top: 10px; padding-top: 10px; border-top: 1px solid #eee;">
                    <label class="input-row" style="flex-direction: column; align-items: flex-start;">
                        <span style="margin-bottom: 5px;">웹폰트 CSS (@import, @font-face 등)</span>
                        <textarea id="${chatFontCustomCssKey}" placeholder="@import url('...css');\n\n@font-face {\n  font-family: 'MyFont';\n  src: url(...);\n}" class="css-input"></textarea>
                    </label>
                    <label class="input-row" style="margin-top: 10px;">
                        <span>font-family 이름</span>
                        <input type="text" id="${chatFontFamilyNameKey}" placeholder="'MyFont', sans-serif" class="url-input">
                    </label>
                    <p style="font-size: 11px; color: #666; margin: 5px 0 0 10px; white-space: normal; text-align: left; max-width: 95%;">
                        위 칸에 폰트 CSS를 붙여넣고, 아래 칸에 채팅에 적용할 font-family 이름을 정확히 입력하세요.
                    </p>
                </div>
            </fieldset>
          </details>

          <details><summary class="summary-header">채팅 말풍선</summary>
            <fieldset class="setting-group" style="border: none; padding: 10px 0; margin-bottom: 10px; border-bottom: 1px solid #eee;">
                <label class="input-row">
                    <span>소설형 UI 모드</span>
                    <input type="checkbox" id="${novelUiModeEnabledKey}">
                </label>
                <p style="font-size: 11px; color: #666; margin: 5px 0 0 10px; white-space: normal; text-align: left; max-width: 95%;">
                    채팅이 소설처럼 표시되는 UI에 최적화된 스타일을 적용합니다. (말풍선 배경 제거 등)
                </p>
            </fieldset>
            <fieldset class="color-group"><legend>내 말풍선</legend>${createColorInputHTML('myBg', '배경')}${createColorInputHTML('myText', '텍스트')}${createColorInputHTML('myItalic', '이탤릭체')}</fieldset>
            <fieldset class="color-group"><legend>상대 말풍선</legend>${createColorInputHTML('otherBg', '배경')}${createColorInputHTML('otherText', '텍스트')}${createColorInputHTML('otherItalic', '이탤릭체')}</fieldset>
            <fieldset class="color-group"><legend>코드 블록</legend>${createColorInputHTML('codeHeaderBg', '헤더 배경')}${createColorInputHTML('codeHeaderText', '헤더 글씨')}${createColorInputHTML('codeBg', '본문 배경')}${createColorInputHTML('codeText', '본문 글씨')}</fieldset>
          </details>

          <details><summary class="summary-header">배경 및 장식</summary>
            <fieldset class="setting-group" style="border: none; padding: 10px 0 0 0;">
              <legend style="padding-left:0; font-size:13px; color:#555;">전체 배경</legend>
              ${createColorInputHTML('chatBgColor', '배경 색상')}
               <label class="input-row">
                <span>하단 UI 배경 제거</span>
                <input type="checkbox" id="${removeBottomUiBgKey}">
              </label>
              <label class="input-row">
                <span>배경 이미지 사용</span>
                <input type="checkbox" id="${bgImageEnabledKey}">
              </label>
              <label class="input-row"><span>배경 이미지 URL</span><input type="text" id="${bgImageUrlKey}" placeholder="이미지 URL" class="url-input"></label>
              <div id="bg-details-group">
                  <label class="input-row"><span>배경 크기</span>
                      <select id="bgSizeSelect" class="select-input">
                          <option value="cover">화면 채우기</option><option value="contain">이미지 전체 보기</option><option value="custom">사용자 지정 (%)</option><option value="auto">원래 크기</option><option value="100% 100%">화면에 맞게 늘리기</option>
                      </select>
                  </label>
                  <div id="bg-size-slider-container" class="input-row" style="display: none; margin-top: 5px;">
                      <span></span>
                      <div style="display: flex; align-items: center; width: 220px;"><input type="range" id="bgSizeSlider" min="10" max="200" style="width: 160px; margin: 0;"><span id="bgSizeValue" style="margin-left: 8px; font-weight: bold; width: 40px;">100%</span></div>
                  </div>
                  <div class="input-row" style="align-items: flex-start; margin-top: 8px;">
                      <span style="padding-top: 20px;">배경 위치</span>
                      <div style="display: flex; flex-direction: column; align-items: flex-end;">
                        <div id="bgPosPad" class="pos-pad" style="width: 100px; height: 60px; border: 1px solid #999; cursor: crosshair; position: relative; background-color: #f0f0f0; border-radius: 4px; overflow: hidden;"><div id="bgPosIndicator" class="pos-indicator" style="position: absolute; width: 6px; height: 6px; background: red; border-radius: 50%; transform: translate(-50%, -50%); pointer-events: none;"></div></div>
                        <div style="display: flex; align-items: center; gap: 4px; margin-top: 4px;">
                          <input type="number" id="bgPosXInput" min="0" max="100" class="pos-input"><span>%</span>
                          <input type="number" id="bgPosYInput" min="0" max="100" class="pos-input"><span>%</span>
                        </div>
                        <span id="bgPosValue" class="pos-value" style="font-size: 11px; color: #555; margin-top: 2px;"></span>
                      </div>
                  </div>
                  <label class="input-row"><span>배경 반복</span>
                      <select id="bgRepeatSelect" class="select-input">
                          <option value="no-repeat">반복 안 함</option><option value="repeat">전체 반복</option><option value="repeat-x">가로 반복</option><option value="repeat-y">세로 반복</option>
                      </select>
                  </label>
              </div>
            </fieldset>
            <legend style="padding-left:0; font-size:13px; color:#555; margin: 15px 0 5px 10px; font-weight: bold;">장식 이미지</legend>
            ${[1,2,3].map(i => `
            <details class="deco-image-group" style="margin-top: 5px;">
                <summary style="font-size: 13px; font-weight: normal;">장식 이미지 ${i}</summary>
                <div class="setting-group" style="padding: 10px 5px 5px 5px;">
                  <label class="input-row"><span>사용</span><input type="checkbox" id="decoImage${i}_enabled"></label>
                  <label class="input-row"><span>이미지 URL</span><input type="text" id="decoImage${i}_url" placeholder="이미지 URL" class="url-input"></label>
                  <div class="input-row">
                      <span>크기</span>
                      <div style="display: flex; align-items: center; width: 220px;"><input type="range" id="decoImage${i}_size" min="10" max="300" style="width: 160px; margin: 0;"><span id="decoImage${i}_sizeValue" style="margin-left: 8px; font-weight: bold; width: 40px;">100%</span></div>
                  </div>
                  <div class="input-row" style="align-items: flex-start; margin-top: 8px;">
                      <span style="padding-top: 20px;">위치</span>
                      <div style="display: flex; flex-direction: column; align-items: flex-end;">
                        <div id="decoImage${i}_posPad" class="pos-pad" data-index="${i}" style="width: 100px; height: 60px; border: 1px solid #999; cursor: crosshair; position: relative; background-color: #f0f0f0; border-radius: 4px; overflow: hidden;"><div id="decoImage${i}_posIndicator" class="pos-indicator" style="position: absolute; width: 6px; height: 6px; background: blue; border-radius: 50%; transform: translate(-50%, -50%); pointer-events: none;"></div></div>
                        <span id="decoImage${i}_posValue" class="pos-value" style="font-size: 11px; color: #555; margin-top: 2px;"></span>
                      </div>
                  </div>
                </div>
            </details>
            `).join('')}
          </details>
          <button id="resetAllSettings" style="width: 100%; margin-top: 15px; background-color: #f8d7da; color: #721c24;">🚨 모든 설정 초기화</button>
          <style>
            #skinColorPanel .setting-group, #skinColorPanel details { border:1px solid #ddd; padding:10px; border-radius:4px; margin-bottom:10px; }
            #skinColorPanel legend { font-weight:bold; padding:0 5px; }
            #skinColorPanel .summary-header, #skinColorPanel .deco-image-group summary { font-weight:bold; cursor:pointer; }
            #skinColorPanel .input-row, #skinColorPanel label, #skinColorPanel .slot-row { display:flex; justify-content:space-between; align-items:center; margin-bottom:4px; font-size: 13px; }
            #skinColorPanel .slot-name-input { flex-grow: 1; margin-right: 5px; border: 1px solid #ccc; padding: 4px; border-radius: 4px; font-size: 13px; }
            #skinColorPanel input[type=checkbox] { margin-left: 10px; transform: scale(1.2); }
            #skinColorPanel .url-input, #skinColorPanel .select-input { width: 220px; border: 1px solid #ccc; padding: 4px; border-radius: 4px; }
            #skinColorPanel .css-input { width: 100%; box-sizing: border-box; height: 100px; border: 1px solid #ccc; padding: 8px; border-radius: 4px; font-family: monospace; resize: vertical; font-size: 12px; }
            #skinColorPanel button { padding: 6px 12px; border-radius:4px; border:1px solid #ccc; background:#f0f0f0; cursor:pointer; font-size:13px; }
            #skinColorPanel .preset-btn { flex:1; margin: 0; }
            #skinColorPanel #bg-details-group, .deco-image-group .setting-group { margin-top: 10px; padding-top: 10px; border-top: 1px solid #eee; }
            #skinColorPanel .color-group { border:none; padding:5px 0; }
            #skinColorPanel .color-group legend { font-size:13px; color:#555; }
            .color-input-wrapper { display: flex; align-items: center; }
            .color-picker { width: 30px; height: 24px; padding: 0; border: 1px solid #ccc; border-radius: 4px 0 0 4px; cursor: pointer; background: none; }
            .color-hex-input { width: 70px; height: 22px; border: 1px solid #ccc; border-left: none; padding-left: 5px; font-family: monospace; font-size: 13px; text-transform: uppercase; border-radius: 0 4px 4px 0; outline: none; }
            .color-hex-input:focus { border-color: #007bff; }
            #skinColorPanel .pos-input { width: 45px; border: 1px solid #ccc; padding: 2px 4px; border-radius: 3px; text-align: right; }
            #skinColorPanel .pos-input { -moz-appearance: textfield; }
            #skinColorPanel .pos-input::-webkit-outer-spin-button, #skinColorPanel .pos-input::-webkit-inner-spin-button { -webkit-appearance: none; margin: 0; }
          </style>
        `;
        document.body.appendChild(panel);

        const setupColorSync = () => {
            Object.keys(defaultColors).forEach(key => {
                const colorPicker = document.getElementById(key);
                if (!colorPicker) return;
                const hexInput = document.getElementById(`${key}Hex`);

                const updateColorSetting = (value) => {
                    localStorage.setItem(key, value);
                    injectStyle();
                };

                colorPicker.addEventListener('input', () => {
                    const newColor = colorPicker.value;
                    hexInput.value = newColor.toUpperCase();
                    updateColorSetting(newColor);
                });

                hexInput.addEventListener('input', () => {
                    let value = hexInput.value.trim();
                    if (!value.startsWith('#')) value = '#' + value;
                    if (/^#[0-9A-F]{6}$/i.test(value)) {
                        colorPicker.value = value;
                        updateColorSetting(value);
                    }
                });
                hexInput.addEventListener('focus', () => hexInput.select());
            });
        };


        const updatePanelValues = () => {
            allSettingKeys.forEach(key => {
                const el = document.getElementById(key);
                if (el) {
                    if (el.type === 'color') {
                        const hexInput = document.getElementById(`${el.id}Hex`);
                        let fallback = defaultColors[key];
                        const value = localStorage.getItem(key) || fallback || '#000000';
                        el.value = value;
                        if (hexInput) hexInput.value = value.toUpperCase();
                    } else if (el.type === 'checkbox') {
                        if (key === removeBottomUiBgKey) {
                            el.checked = localStorage.getItem(key) !== 'false';
                        } else {
                            el.checked = localStorage.getItem(key) === 'true';
                        }
                    } else if (el.type === 'range') {
                        const value = localStorage.getItem(key) || '100';
                        el.value = value;
                        const valueEl = document.getElementById(`${el.id}Value`);
                        if(valueEl) valueEl.textContent = `${value}%`;
                    } else {
                        el.value = localStorage.getItem(key) || '';
                    }
                }
            });

            document.getElementById('bgSizeSelect').value = localStorage.getItem(bgSizeKey) || 'cover';
            document.getElementById('bg-size-slider-container').style.display = (localStorage.getItem(bgSizeKey) === 'custom') ? 'flex' : 'none';
            document.getElementById('bgRepeatSelect').value = localStorage.getItem(bgRepeatKey) || 'no-repeat';

            const bgPos = (localStorage.getItem(bgPositionKey) || '50% 50%').split(' ');
            const bgX = parseFloat(bgPos[0]), bgY = parseFloat(bgPos[1]);
            const bgIndicator = document.getElementById('bgPosIndicator'), bgPad = document.getElementById('bgPosPad');
            if (bgPad) {
                const indicatorX = Math.max(0, Math.min((bgX / 100) * bgPad.offsetWidth, bgPad.offsetWidth));
                const indicatorY = Math.max(0, Math.min((bgY / 100) * bgPad.offsetHeight, bgPad.offsetHeight));
                bgIndicator.style.left = `${indicatorX}px`;
                bgIndicator.style.top = `${indicatorY}px`;
                document.getElementById('bgPosValue').textContent = `(${Math.round(bgX)}%, ${Math.round(bgY)}%)`;
                document.getElementById('bgPosXInput').value = Math.round(bgX);
                document.getElementById('bgPosYInput').value = Math.round(bgY);
            }

            for (let i = 1; i <= 3; i++) {
                 const posX = parseFloat(localStorage.getItem(`decoImage${i}_posX`) || '50');
                 const posY = parseFloat(localStorage.getItem(`decoImage${i}_posY`) || '50');
                 const indicator = document.getElementById(`decoImage${i}_posIndicator`);
                 const pad = document.getElementById(`decoImage${i}_posPad`);
                 if (pad && indicator) {
                    const indicatorX = Math.max(0, Math.min((posX / 100) * pad.offsetWidth, pad.offsetWidth));
                    const indicatorY = Math.max(0, Math.min((posY / 100) * pad.offsetHeight, pad.offsetHeight));
                    indicator.style.left = `${indicatorX}px`;
                    indicator.style.top = `${indicatorY}px`;
                    document.getElementById(`decoImage${i}_posValue`).textContent = `(${Math.round(posX)}%, ${Math.round(posY)}%)`;
                 }
            }

            const slots = JSON.parse(localStorage.getItem(slotsKey) || '{}');
            for (let i = 1; i <= 3; i++) {
                const slotData = slots[`slot${i}`];
                const nameInput = document.querySelector(`.slot-name-input[data-slot="${i}"]`);
                nameInput.value = (slotData && slotData.name) ? slotData.name : '';
                nameInput.placeholder = `슬롯 ${i} 이름`;
            }

            // 폰트 옵션 표시 여부 업데이트
            const fontEnabledCheckbox = document.getElementById(chatFontEnabledKey);
            const customFontOptions = document.getElementById('custom-font-options');
            if (fontEnabledCheckbox && customFontOptions) {
                customFontOptions.style.display = fontEnabledCheckbox.checked ? 'block' : 'none';
            }
        };

        const getCurrentSettings = () => {
            const settings = {};
            allSettingKeys.forEach(key => {
                 const el = document.getElementById(key);
                 if (el) {
                    settings[key] = el.type === 'checkbox' ? String(el.checked) : el.value;
                 } else {
                    settings[key] = localStorage.getItem(key);
                 }
            });
            settings[bgSizeKey] = document.getElementById('bgSizeSelect').value;
            settings[bgRepeatKey] = document.getElementById('bgRepeatSelect').value;
            return settings;
        };

        const applySettings = (settingsObject) => {
            Object.keys(settingsObject).forEach(key => {
                if(allSettingKeys.includes(key)){
                     localStorage.setItem(key, settingsObject[key]);
                }
            });
            applyInitialSettings();
            updateDecoImagesStyle();
            updatePanelValues();
        };

        panel.querySelectorAll('.preset-btn').forEach(btn => {
            btn.onclick = () => {
                const presetData = presets[btn.dataset.preset];
                 Object.keys(presetData).forEach(key => {
                    localStorage.setItem(key, presetData[key]);
                });
                localStorage.setItem(removeBottomUiBgKey, 'true');
                injectStyle();
                updatePanelValues();
            };
        });

        panel.querySelectorAll('.slot-load').forEach(btn => {
            btn.onclick = () => {
                const slotNum = btn.dataset.slot;
                const slots = JSON.parse(localStorage.getItem(slotsKey) || '{}');
                if (slots[`slot${slotNum}`] && slots[`slot${slotNum}`].settings) {
                    applySettings(slots[`slot${slotNum}`].settings);
                    alert(`슬롯 '${slots[`slot${slotNum}`].name || slotNum}'을(를) 불러왔습니다.`);
                } else {
                    alert(`슬롯 ${slotNum}이 비어있습니다.`);
                }
            };
        });

        panel.querySelectorAll('.slot-save').forEach(btn => {
            btn.onclick = () => {
                const slotNum = btn.dataset.slot;
                const slotName = document.querySelector(`.slot-name-input[data-slot="${slotNum}"]`).value || `슬롯 ${slotNum}`;
                const slots = JSON.parse(localStorage.getItem(slotsKey) || '{}');
                slots[`slot${slotNum}`] = { name: slotName, settings: getCurrentSettings() };
                localStorage.setItem(slotsKey, JSON.stringify(slots));
                alert(`현재 설정을 '${slotName}' 이름으로 저장했습니다.`);
            };
        });

        document.getElementById('resetAllSettings').addEventListener('click', () => {
            if (confirm('정말로 모든 스킨 설정을 초기화하시겠습니까? 저장된 슬롯도 모두 삭제됩니다.')) {
                allSettingKeys.forEach(key => localStorage.removeItem(key));
                localStorage.removeItem(slotsKey);
                alert('모든 설정이 초기화되었습니다. 페이지를 새로고침합니다.');
                location.reload();
            }
        });

        document.getElementById(bgImageUrlKey).addEventListener('input', (e) => { localStorage.setItem(bgImageUrlKey, e.target.value); injectStyle(); });
        document.getElementById('bgSizeSelect').addEventListener('change', (e) => {
            const mode = e.target.value;
            localStorage.setItem(bgSizeKey, mode);
            document.getElementById('bg-size-slider-container').style.display = mode === 'custom' ? 'flex' : 'none';
            injectStyle();
        });
        document.getElementById('bgSizeSlider').addEventListener('input', (e) => {
            const value = e.target.value;
            document.getElementById('bgSizeValue').textContent = `${value}%`;
            localStorage.setItem(bgImageCustomSizeKey, value);
            if (localStorage.getItem(bgSizeKey) === 'custom') injectStyle();
        });
        document.getElementById('bgRepeatSelect').addEventListener('change', (e) => { localStorage.setItem(bgRepeatKey, e.target.value); injectStyle(); });
        const updateBgPosFromInputs = () => {
            const x = parseFloat(document.getElementById('bgPosXInput').value) || 50;
            const y = parseFloat(document.getElementById('bgPosYInput').value) || 50;
            const xPercent = Math.max(0, Math.min(100, x));
            const yPercent = Math.max(0, Math.min(100, y));

            localStorage.setItem(bgPositionKey, `${xPercent.toFixed(2)}% ${yPercent.toFixed(2)}%`);

            const bgIndicator = document.getElementById('bgPosIndicator'), bgPad = document.getElementById('bgPosPad');
            if (bgPad) {
                const indicatorX = (xPercent / 100) * bgPad.offsetWidth;
                const indicatorY = (yPercent / 100) * bgPad.offsetHeight;
                bgIndicator.style.left = `${indicatorX}px`;
                bgIndicator.style.top = `${indicatorY}px`;
            }
            document.getElementById('bgPosValue').textContent = `(${Math.round(xPercent)}%, ${Math.round(yPercent)}%)`;
            injectStyle();
        };
        document.getElementById('bgPosXInput').addEventListener('input', updateBgPosFromInputs);
        document.getElementById('bgPosYInput').addEventListener('input', updateBgPosFromInputs);

        const fontEnabledCheckbox = document.getElementById(chatFontEnabledKey);
        const customFontOptions = document.getElementById('custom-font-options');
        fontEnabledCheckbox.addEventListener('change', (e) => {
            localStorage.setItem(chatFontEnabledKey, e.target.checked);
            customFontOptions.style.display = e.target.checked ? 'block' : 'none';
            injectStyle();
        });

        document.getElementById(chatFontCustomCssKey).addEventListener('input', (e) => {
            localStorage.setItem(chatFontCustomCssKey, e.target.value);
            injectStyle();
        });
        document.getElementById(chatFontFamilyNameKey).addEventListener('input', (e) => {
            localStorage.setItem(chatFontFamilyNameKey, e.target.value);
            injectStyle();
        });

        document.getElementById(novelUiModeEnabledKey).addEventListener('change', (e) => {
            localStorage.setItem(novelUiModeEnabledKey, e.target.checked);
            injectStyle();
        });

        document.getElementById(removeBottomUiBgKey).addEventListener('change', (e) => {
            localStorage.setItem(removeBottomUiBgKey, e.target.checked);
            injectStyle();
        });

        document.getElementById(bgImageEnabledKey).addEventListener('change', (e) => {
            localStorage.setItem(bgImageEnabledKey, e.target.checked);
            injectStyle();
        });

        let currentPad = null;
        const setPosition = (e) => {
            if (!currentPad) return;
            const rect = currentPad.getBoundingClientRect();
            const rawX = e.clientX - rect.left;
            const rawY = e.clientY - rect.top;
            const xPercent = (rawX / rect.width) * 100;
            const yPercent = (rawY / rect.height) * 100;
            const indicatorX = Math.max(0, Math.min(rawX, rect.width));
            const indicatorY = Math.max(0, Math.min(rawY, rect.height));
            const indicator = currentPad.querySelector('.pos-indicator');
            indicator.style.left = `${indicatorX}px`;
            indicator.style.top = `${indicatorY}px`;
            const valueEl = currentPad.parentElement.querySelector('.pos-value');
            valueEl.textContent = `(${Math.round(xPercent)}%, ${Math.round(yPercent)}%)`;

            if (currentPad.id === 'bgPosPad') {
                localStorage.setItem(bgPositionKey, `${xPercent.toFixed(2)}% ${yPercent.toFixed(2)}%`);
                document.getElementById('bgPosXInput').value = Math.round(xPercent);
                document.getElementById('bgPosYInput').value = Math.round(yPercent);
                injectStyle();
            } else {
                const index = currentPad.dataset.index;
                localStorage.setItem(`decoImage${index}_posX`, xPercent.toFixed(2));
                localStorage.setItem(`decoImage${index}_posY`, yPercent.toFixed(2));
                updateDecoImagesStyle();
            }
        };
        document.querySelectorAll('.pos-pad').forEach(pad => {
            pad.addEventListener('mousedown', (e) => { currentPad = pad; setPosition(e); });
        });
        document.addEventListener('mousemove', (e) => { if (currentPad) setPosition(e); });
        document.addEventListener('mouseup', () => { currentPad = null; });

        for (let i = 1; i <= 3; i++) {
            document.getElementById(`decoImage${i}_enabled`).addEventListener('change', e => { localStorage.setItem(`decoImage${i}_enabled`, e.target.checked); updateDecoImagesStyle(); });
            document.getElementById(`decoImage${i}_url`).addEventListener('input', e => { localStorage.setItem(`decoImage${i}_url`, e.target.value); updateDecoImagesStyle(); });
            document.getElementById(`decoImage${i}_size`).addEventListener('input', e => {
                document.getElementById(`decoImage${i}_sizeValue`).textContent = `${e.target.value}%`;
                localStorage.setItem(`decoImage${i}_size`, e.target.value);
                updateDecoImagesStyle();
            });
        }

        document.getElementById('closeSkinPanel').onclick = () => panel.style.display = 'none';

        setupColorSync();
        updatePanelValues();
    };

    const insertToggleButton = () => {
        if (document.querySelector('#skinToggleBtnContainer')) return;

        const interval = setInterval(() => {
            const allHeaders = document.querySelectorAll('.css-j7qwjs > p.css-29jwvc');
            let crackerHeader = null;
            for (const header of allHeaders) {
                if (header.textContent.includes('나의 크래커')) {
                    crackerHeader = header;
                    break;
                }
            }

            if (crackerHeader && crackerHeader.parentElement) {
                const crackerSectionContainer = crackerHeader.parentElement;
                if (document.querySelector('#skinToggleBtnContainer')) {
                    clearInterval(interval);
                    return;
                }

                const btnContainer = document.createElement('div');
                btnContainer.id = 'skinToggleBtnContainer';
                btnContainer.className = 'css-1m463z5 eh9908w0';
                Object.assign(btnContainer.style, {
                    display: 'flex', alignItems: 'center', cursor: 'pointer',
                    padding: '8px 12px', borderRadius: '4px'
                });

                btnContainer.addEventListener('mouseover', () => btnContainer.style.backgroundColor = 'rgba(0,0,0,0.05)');
                btnContainer.addEventListener('mouseout', () => btnContainer.style.backgroundColor = 'transparent');
                btnContainer.onclick = () => {
                    const panel = document.getElementById('skinColorPanel');
                    if (panel) panel.style.display = panel.style.display === 'none' ? 'block' : 'none';
                };

                btnContainer.innerHTML = `
                    <svg xmlns="http://www.w3.org/2000/svg" fill="var(--icon_secondary)" viewBox="0 0 24 24" width="20" height="20">
                        <path d="M12 3c-4.97 0-9 4.03-9 9s4.03 9 9 9c.83 0 1.5-.67 1.5-1.5 0-.39-.15-.74-.39-1.01-1.22-1.22-2.01-2.82-2.01-4.59s.79-3.37 2.01-4.59c.24-.27.39-.62.39-1.01 0-.83-.67-1.5-1.5-1.5zM6.5 9c-.83 0-1.5.67-1.5 1.5S5.67 12 6.5 12s1.5-.67 1.5-1.5S7.33 9 6.5 9zm3.5 6.5c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5 1.5-.67 1.5-1.5-.67-1.5-1.5-1.5zm4.5-8.5c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5 1.5-.67 1.5-1.5-.67-1.5-1.5-1.5z"/>
                    </svg>
                    <div class="css-hp68mp eh9908w0" style="flex-grow: 1; padding-left: 12px;">
                        <p class="css-1mybz7d eh9908w0" style="margin:0; color: var(--text_primary);">스킨 설정</p>
                    </div>
                `;
                crackerSectionContainer.insertAdjacentElement('afterend', btnContainer);
                clearInterval(interval);
            }
        }, 500);
    };

    const applyInitialSettings = () => {
        injectStyle();
    };

    const run = () => {
        applyInitialSettings();
        injectDecoImages();
        updateDecoImagesStyle();
        createSettingsPanel();
        insertToggleButton();
    };

    if (document.readyState === 'loading') { window.addEventListener('DOMContentLoaded', run); }
    else { run(); }

    let lastUrl = location.href;
    new MutationObserver(() => {
        const url = location.href;
        if (url !== lastUrl) {
            lastUrl = url;
            setTimeout(() => {
                insertToggleButton();
                applyInitialSettings();
                updateDecoImagesStyle();
            }, 500);
        }
        document.querySelectorAll('.css-1slrwv6, .css-17o8y6z').forEach(spacer => {
            if (spacer.style.display !== 'none') {
                spacer.style.display = 'none';
            }
        });
    }).observe(document.body, { subtree: true, childList: true });

})();
